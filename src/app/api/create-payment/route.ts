import { NextResponse } from "next/server";
import { purplConfig, purplEndpoints } from "@/config/purpl";
import { digitsOnly } from "@/lib/guestlist";
import { validateCheckoutInput } from "@/lib/checkout";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      tickets?: Array<{ typeId?: string; quantity?: number }>;
    };

    const tickets = (body.tickets ?? [])
      .filter(
        (ticket): ticket is { typeId: string; quantity: number } =>
          typeof ticket.typeId === "string" &&
          typeof ticket.quantity === "number",
      )
      .map((ticket) => ({
        typeId: ticket.typeId,
        quantity: ticket.quantity,
      }));

    const validated = validateCheckoutInput({
      name: body.name ?? "",
      email: body.email ?? "",
      phone: body.phone ?? "",
      tickets,
    });

    if (!validated.ok) {
      return NextResponse.json(
        { success: false, message: validated.error },
        { status: 400 },
      );
    }

    const allowedIds = new Set(
      purplConfig.tickets
        .filter((ticket) => ticket.available !== false)
        .map((ticket) => ticket.typeId),
    );
    for (const ticket of tickets) {
      if (!allowedIds.has(ticket.typeId)) {
        return NextResponse.json(
          { success: false, message: "Invalid or unavailable ticket type." },
          { status: 400 },
        );
      }
    }

    const payload = {
      eventId: purplConfig.eventId,
      customer: {
        name: body.name!.trim(),
        email: body.email!.trim().toLowerCase(),
        phone: digitsOnly(body.phone ?? ""),
      },
      tickets: tickets.filter((ticket) => ticket.quantity >= 1),
      insuranceSelected: true,
      customCheckout: {
        orderAnswers: [],
        itemAnswers: [],
      },
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);

    let purplResponse: Response;
    try {
      purplResponse = await fetch(purplEndpoints.createPayment, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    const raw = await purplResponse.text();
    let data: Record<string, unknown> = {};
    try {
      data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: `Unexpected response from PURPL (${purplResponse.status}).`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json(data, {
      status: purplResponse.ok ? 200 : purplResponse.status,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.name === "AbortError"
        ? "The request timed out. Please try again."
        : "Something went wrong. Please try again in a moment.";

    console.error("[create-payment]", error);

    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { purplApprovalConfig, purplEndpoints } from "@/config/purpl";
import { validateGuestListInput } from "@/lib/guestlist";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      phone?: string;
      birthday?: string;
      instagram?: string;
    };

    const validated = validateGuestListInput({
      fullName: body.fullName ?? "",
      email: body.email ?? "",
      phone: body.phone ?? "",
      birthday: body.birthday ?? "",
      instagram: body.instagram ?? "",
    });

    if (!validated.ok) {
      return NextResponse.json(
        { success: false, error: validated.error },
        { status: 400 },
      );
    }

    const payload = {
      eventId: purplApprovalConfig.eventId,
      ticketTypeId: purplApprovalConfig.ticketTypeId,
      companyId: purplApprovalConfig.companyId,
      firstName: validated.data.firstName,
      lastName: validated.data.lastName,
      email: validated.data.email,
      phone: validated.data.phone,
      birthday: validated.data.birthday,
      instagram: validated.data.instagram,
      customCheckoutAnswers: {
        orderAnswers: [],
        itemAnswers: [],
      },
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    let purplResponse: Response;
    try {
      purplResponse = await fetch(purplEndpoints.approvalRequests, {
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
    let purplBody: {
      success?: boolean;
      requestId?: string;
      error?: string;
      message?: string;
    } = {};

    try {
      purplBody = raw ? (JSON.parse(raw) as typeof purplBody) : {};
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: `Unexpected response from PURPL (${purplResponse.status}).`,
        },
        { status: 502 },
      );
    }

    if (purplResponse.status === 201 && purplBody.success) {
      return NextResponse.json(
        {
          success: true,
          requestId: purplBody.requestId,
        },
        { status: 201 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          purplBody.error ||
          purplBody.message ||
          "We couldn't submit your request. Please try again.",
      },
      { status: purplResponse.status >= 400 ? purplResponse.status : 400 },
    );
  } catch (error) {
    const message =
      error instanceof Error && error.name === "AbortError"
        ? "The request timed out. Please try again."
        : error instanceof Error
          ? error.message
          : "Something went wrong. Please try again in a moment.";

    console.error("[approval-requests]", error);

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 },
    );
  }
}

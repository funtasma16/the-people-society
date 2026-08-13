import { purplConfig, type PurplTicketType } from "@/config/purpl";

export interface CheckoutTicketSelection {
  typeId: string;
  quantity: number;
}

export interface CheckoutCustomer {
  name: string;
  email: string;
  phone: string;
}

export interface CreatePaymentSuccessPaid {
  success: true;
  isFreeEvent: false;
  formFields: Array<{ name: string; value: string }>;
  paymentUrl: string;
}

export interface CreatePaymentSuccessFree {
  success: true;
  isFreeEvent: true;
  redirectUrl: string;
}

export interface CreatePaymentError {
  success: false;
  message?: string;
  error?: string;
}

export type CreatePaymentResponse =
  | CreatePaymentSuccessPaid
  | CreatePaymentSuccessFree
  | CreatePaymentError;

export function formatMoney(amount: number, currency = "RD$"): string {
  return `${currency}${amount.toLocaleString("en-US")}`;
}

/** Client fee display: 15% of ticket subtotal + RD$25 per ticket. */
export function calculateServiceFees(subtotal: number, ticketCount: number) {
  const percentFee = Math.round(subtotal * 0.15);
  const flatFee = 25 * ticketCount;
  return percentFee + flatFee;
}

export function getTicketById(typeId: string): PurplTicketType | undefined {
  return purplConfig.tickets.find((ticket) => ticket.typeId === typeId);
}

export function validateCheckoutInput(input: {
  name: string;
  email: string;
  phone: string;
  tickets: CheckoutTicketSelection[];
}): { ok: true } | { ok: false; error: string } {
  const name = input.name.trim();
  if (name.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }

  const email = input.email.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const phoneDigits = input.phone.replace(/\D/g, "");
  if (phoneDigits.length < 6) {
    return { ok: false, error: "Phone must include at least 6 digits." };
  }

  const selected = input.tickets.filter((ticket) => ticket.quantity >= 1);
  if (selected.length === 0) {
    return { ok: false, error: "Select at least one ticket." };
  }

  const typeIds = selected.map((ticket) => ticket.typeId);
  if (new Set(typeIds).size !== typeIds.length) {
    return { ok: false, error: "Duplicate ticket types are not allowed." };
  }

  for (const ticket of selected) {
    const catalog = getTicketById(ticket.typeId);
    if (!catalog) {
      return { ok: false, error: "One of the selected tickets is unavailable." };
    }
    if (catalog.available === false) {
      return {
        ok: false,
        error: `${catalog.name} is not available yet.`,
      };
    }
    if (!Number.isInteger(ticket.quantity) || ticket.quantity < 1) {
      return { ok: false, error: "Ticket quantity must be at least 1." };
    }
    if (ticket.quantity > catalog.maxPerOrder) {
      return {
        ok: false,
        error: `Max ${catalog.maxPerOrder} tickets per type.`,
      };
    }
  }

  return { ok: true };
}

/** Browser-only: redirect free orders or POST formFields to Azul. */
export function continueCheckout(data: CreatePaymentResponse): void {
  if (!data.success) {
    throw new Error(data.message || data.error || "Error al procesar el pago");
  }

  if (data.isFreeEvent) {
    window.location.href = data.redirectUrl;
    return;
  }

  const form = document.createElement("form");
  form.method = "POST";
  form.action = data.paymentUrl;
  form.style.display = "none";

  data.formFields.forEach(({ name, value }) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
}

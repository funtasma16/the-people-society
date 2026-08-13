"use client";

import { FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Minus, Plus, X } from "lucide-react";
import { brand } from "@/config/brand";
import { purplConfig } from "@/config/purpl";
import {
  calculateServiceFees,
  continueCheckout,
  formatMoney,
  type CreatePaymentResponse,
  validateCheckoutInput,
} from "@/lib/checkout";
import { formatPhoneInput } from "@/lib/guestlist";
import { cn } from "@/lib/utils";

const ANIMATION_MS = 280;

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(purplConfig.tickets.map((ticket) => [ticket.typeId, 0])),
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [ticketMotion, setTicketMotion] = useState<
    Record<string, "selecting" | "unselecting" | "bump" | null>
  >({});

  useEffect(() => {
    let enterFrameA = 0;
    let enterFrameB = 0;
    let exitTimer = 0;

    if (open) {
      setMounted(true);
      setVisible(false);
      setSubmitting(false);
      setError(null);
      enterFrameA = window.requestAnimationFrame(() => {
        enterFrameB = window.requestAnimationFrame(() => setVisible(true));
      });
    } else if (mounted) {
      setVisible(false);
      exitTimer = window.setTimeout(() => {
        setMounted(false);
        setQuantities(
          Object.fromEntries(
            purplConfig.tickets.map((ticket) => [ticket.typeId, 0]),
          ),
        );
        setName("");
        setEmail("");
        setPhone("");
        setSubmitting(false);
        setError(null);
        setBreakdownOpen(false);
        setTicketMotion({});
      }, ANIMATION_MS);
    }

    return () => {
      window.cancelAnimationFrame(enterFrameA);
      window.cancelAnimationFrame(enterFrameB);
      window.clearTimeout(exitTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, onClose, submitting]);

  const selectedTickets = useMemo(
    () =>
      purplConfig.tickets
        .map((ticket) => ({
          ...ticket,
          quantity: quantities[ticket.typeId] ?? 0,
        }))
        .filter((ticket) => ticket.quantity > 0),
    [quantities],
  );

  const ticketCount = selectedTickets.reduce(
    (sum, ticket) => sum + ticket.quantity,
    0,
  );
  const subtotal = selectedTickets.reduce(
    (sum, ticket) => sum + ticket.price * ticket.quantity,
    0,
  );
  const serviceFees = calculateServiceFees(subtotal, ticketCount);
  const total = subtotal + serviceFees;

  function updateQuantity(typeId: string, next: number) {
    const ticket = purplConfig.tickets.find((item) => item.typeId === typeId);
    if (!ticket || ticket.available === false) return;
    const previous = quantities[typeId] ?? 0;
    const clamped = Math.max(0, Math.min(ticket.maxPerOrder, next));
    if (clamped === previous) return;

    setQuantities((current) => ({ ...current, [typeId]: clamped }));
    setError(null);

    const motion: "selecting" | "unselecting" | "bump" =
      previous === 0 && clamped > 0
        ? "selecting"
        : previous > 0 && clamped === 0
          ? "unselecting"
          : "bump";

    setTicketMotion((current) => ({ ...current, [typeId]: motion }));
    window.setTimeout(() => {
      setTicketMotion((current) =>
        current[typeId] === motion
          ? { ...current, [typeId]: null }
          : current,
      );
    }, 400);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;

    const tickets = purplConfig.tickets
      .map((ticket) => ({
        typeId: ticket.typeId,
        quantity: quantities[ticket.typeId] ?? 0,
      }))
      .filter((ticket) => ticket.quantity >= 1);

    const validated = validateCheckoutInput({
      name,
      email,
      phone,
      tickets,
    });

    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          tickets,
        }),
      });

      const raw = await response.text();
      let data: CreatePaymentResponse;
      try {
        data = JSON.parse(raw) as CreatePaymentResponse;
      } catch {
        setError(`Unexpected response (${response.status}). Please try again.`);
        return;
      }

      if (!data.success) {
        setError(data.message || data.error || "Error al procesar el pago");
        return;
      }

      continueCheckout(data);
    } catch (err) {
      console.error("[checkout]", err);
      setError(
        "Could not start checkout. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-4 md:p-6">
      <button
        type="button"
        className={cn(
          "policy-backdrop absolute inset-0 bg-background/80 backdrop-blur-sm",
          visible && "is-open",
        )}
        aria-label="Close checkout"
        onClick={() => {
          if (!submitting) onClose();
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "policy-panel relative z-10 flex max-h-[min(920px,92dvh)] w-full max-w-md flex-col overflow-hidden border border-border bg-background sm:max-h-[min(920px,90vh)]",
          visible && "is-open",
        )}
      >
        <div className="custom-scrollbar overflow-y-auto overscroll-contain px-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-6 md:px-8 md:py-8">
          <div className="flex justify-end">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground disabled:opacity-50"
              aria-label="Close"
            >
              Close
              <X size={14} strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-4 flex flex-col items-center text-center">
            <Image
              src={brand.community.logoSrc}
              alt={brand.community.logoAlt}
              width={599}
              height={512}
              className="h-10 w-auto max-w-[10rem] object-contain sm:h-12 md:h-14 md:max-w-none"
            />
            <h2
              id={titleId}
              className="mt-5 font-display text-xl font-semibold uppercase tracking-[0.1em] text-foreground sm:mt-6 sm:text-2xl sm:tracking-[0.12em] md:text-3xl"
            >
              Get Tickets
            </h2>
            <span className="mt-3 h-px w-12 bg-accent" aria-hidden="true" />
            <p className="mt-4 text-sm text-muted">Reserved for the people</p>
          </div>

          <form className="mt-8 space-y-8" onSubmit={handleSubmit} noValidate>
            <section className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Tickets
              </p>
              {purplConfig.tickets.map((ticket) => {
                const quantity = quantities[ticket.typeId] ?? 0;
                const motion = ticketMotion[ticket.typeId];
                const selected = quantity > 0;
                const unavailable = ticket.available === false;
                return (
                  <div
                    key={ticket.typeId}
                    className={cn(
                      "checkout-ticket flex items-center justify-between gap-3 border px-3 py-3.5 sm:gap-4 sm:px-4 sm:py-4",
                      selected && !unavailable && "is-selected",
                      motion === "selecting" && "is-selecting",
                      motion === "unselecting" && "is-unselecting",
                      unavailable && "pointer-events-none opacity-45",
                    )}
                    aria-disabled={unavailable || undefined}
                  >
                    <div className="min-w-0">
                      <p
                        className={cn(
                          "font-display text-base font-medium text-foreground sm:text-lg",
                          unavailable && "text-muted line-through",
                        )}
                      >
                        {ticket.name}
                      </p>
                      <p
                        className={cn(
                          "mt-1 text-sm text-muted",
                          unavailable && "line-through",
                        )}
                      >
                        {formatMoney(ticket.price, ticket.currency)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        aria-label={`Decrease ${ticket.name}`}
                        disabled={unavailable || quantity <= 0 || submitting}
                        onClick={() =>
                          updateQuantity(ticket.typeId, quantity - 1)
                        }
                        className="inline-flex size-9 items-center justify-center border border-border text-muted transition-all duration-200 hover:border-foreground hover:text-foreground active:scale-90 disabled:opacity-40"
                      >
                        <Minus size={14} strokeWidth={1.5} />
                      </button>
                      <span
                        key={`${ticket.typeId}-${quantity}`}
                        className={cn(
                          "checkout-qty w-5 text-center font-mono text-sm text-foreground sm:w-6",
                          unavailable && "text-muted",
                          (motion === "bump" ||
                            motion === "selecting" ||
                            motion === "unselecting") &&
                            "is-bump",
                        )}
                      >
                        {quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${ticket.name}`}
                        disabled={
                          unavailable ||
                          quantity >= ticket.maxPerOrder ||
                          submitting
                        }
                        onClick={() =>
                          updateQuantity(ticket.typeId, quantity + 1)
                        }
                        className="inline-flex size-9 items-center justify-center border border-border text-muted transition-all duration-200 hover:border-foreground hover:text-foreground active:scale-90 disabled:opacity-40"
                      >
                        <Plus size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="space-y-5">
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Full name
                </span>
                <input
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setError(null);
                  }}
                  placeholder="First and last name"
                  autoComplete="name"
                  required
                  className="mt-2 w-full border-0 border-b border-foreground/35 bg-transparent px-0 py-2 text-sm text-foreground outline-none placeholder:text-muted/50 focus:border-accent"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError(null);
                  }}
                  placeholder="you@email.com"
                  autoComplete="email"
                  required
                  className="mt-2 w-full border-0 border-b border-foreground/35 bg-transparent px-0 py-2 text-sm text-foreground outline-none placeholder:text-muted/50 focus:border-accent"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Phone
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(event) => {
                    setPhone(formatPhoneInput(event.target.value));
                    setError(null);
                  }}
                  placeholder="000-000-0000"
                  autoComplete="tel"
                  maxLength={12}
                  required
                  className="mt-2 w-full border-0 border-b border-foreground/35 bg-transparent px-0 py-2 text-sm text-foreground outline-none placeholder:text-muted/50 focus:border-accent"
                />
              </label>
            </section>

            <section className="space-y-4 border border-border px-4 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Order summary
              </p>
              {selectedTickets.length === 0 ? (
                <p
                  key="empty"
                  className="checkout-summary-enter text-sm text-muted"
                >
                  No tickets selected.
                </p>
              ) : (
                <div
                  key="summary"
                  className="checkout-summary-enter space-y-3 text-sm"
                >
                  <div className="flex w-full items-center justify-between gap-3 font-medium text-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      Total
                      <button
                        type="button"
                        onClick={() => setBreakdownOpen((open) => !open)}
                        className="inline-flex p-0.5 text-muted/50 transition-colors hover:text-muted"
                        aria-expanded={breakdownOpen}
                        aria-label={
                          breakdownOpen
                            ? "Hide price breakdown"
                            : "Show price breakdown"
                        }
                      >
                        <ChevronDown
                          size={11}
                          strokeWidth={1.5}
                          className={cn(
                            "transition-transform duration-200",
                            breakdownOpen && "rotate-180",
                          )}
                        />
                      </button>
                    </span>
                    <span key={total}>{formatMoney(total)}</span>
                  </div>

                  {breakdownOpen ? (
                    <div className="space-y-2 border-t border-border pt-3">
                      <ul className="space-y-2">
                        {selectedTickets.map((ticket) => (
                          <li
                            key={ticket.typeId}
                            className="checkout-summary-enter flex justify-between gap-3 text-foreground"
                          >
                            <span>
                              {ticket.quantity}× {ticket.name}
                            </span>
                            <span>
                              {formatMoney(
                                ticket.price * ticket.quantity,
                                ticket.currency,
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Subtotal</span>
                        <span className="text-foreground">
                          {formatMoney(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-muted">Fees & taxes</span>
                        <span className="text-foreground">
                          {formatMoney(serviceFees)}
                        </span>
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </section>

            {error ? (
              <p
                key={error}
                className="guestlist-error border border-accent/40 bg-accent/10 px-3 py-2 text-left text-sm text-accent"
                role="alert"
              >
                {error}
              </p>
            ) : null}

            <div className="space-y-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 bg-accent px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Processing..." : "Pay / Continue"}
              </button>

              <p className="text-center text-xs text-muted">
                Powered by{" "}
                <a
                  href="https://purpl.do"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  PURPL
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { brand } from "@/config/brand";
import { purplApprovalConfig } from "@/config/purpl";
import {
  formatPhoneInput,
  normalizeInstagram,
  validateGuestListInput,
} from "@/lib/guestlist";
import { cn } from "@/lib/utils";

const ANIMATION_MS = 280;

interface GuestListModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  instagram: string;
  email: string;
  phone: string;
  birthday: string;
  consent: boolean;
}

const initialForm: FormState = {
  fullName: "",
  instagram: "",
  email: "",
  phone: "",
  birthday: "",
  consent: false,
};

export function GuestListModal({ open, onClose }: GuestListModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let enterFrameA = 0;
    let enterFrameB = 0;
    let exitTimer = 0;

    if (open) {
      setMounted(true);
      setVisible(false);
      setSubmitted(false);
      setSubmitting(false);
      setError(null);
      enterFrameA = window.requestAnimationFrame(() => {
        enterFrameB = window.requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    } else if (mounted) {
      setVisible(false);
      exitTimer = window.setTimeout(() => {
        setMounted(false);
        setForm(initialForm);
        setSubmitted(false);
        setSubmitting(false);
        setError(null);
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

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, onClose, submitting]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    if (!form.consent) {
      setError("Please accept communications to continue.");
      return;
    }

    const validated = validateGuestListInput({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      birthday: form.birthday,
      instagram: form.instagram,
    });

    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setSubmitting(true);
    setError(null);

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
        orderAnswers: [] as unknown[],
        itemAnswers: [] as unknown[],
      },
    };

    try {
      // Direct browser POST — PURPL allows public CORS
      const response = await fetch(purplApprovalConfig.apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const raw = await response.text();
      let result: {
        success?: boolean;
        error?: string;
        message?: string;
        requestId?: string;
      } = {};

      try {
        result = raw ? (JSON.parse(raw) as typeof result) : {};
      } catch {
        setError(`Unexpected response (${response.status}). Please try again.`);
        return;
      }

      if (response.status === 201 && result.success) {
        setSubmitted(true);
        return;
      }

      setError(
        result.error ||
          result.message ||
          "We couldn't submit your request. Please try again.",
      );
    } catch (err) {
      console.error("[guest-list]", err);
      setError(
        "Could not reach the approval service. Check your connection and try again.",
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
        aria-label="Close guest list form"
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
              Join the List
            </h2>
            <span className="mt-3 h-px w-12 bg-accent" aria-hidden="true" />
          </div>

          {submitted ? (
            <div className="guestlist-success mt-10 text-center">
              <p className="font-display text-2xl font-semibold text-foreground">
                Request received
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Your Guest List request was sent and is pending approval. We’ll
                contact you if you’re selected.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 inline-flex items-center justify-center border border-foreground bg-foreground px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-background transition-colors hover:bg-transparent hover:text-foreground"
              >
                Done
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
              <Field
                label="Full name"
                id="gl-name"
                value={form.fullName}
                placeholder="First and last name"
                autoComplete="name"
                required
                onChange={(value) => updateField("fullName", value)}
              />
              <Field
                label="Email"
                id="gl-email"
                type="email"
                value={form.email}
                placeholder="you@email.com"
                autoComplete="email"
                required
                onChange={(value) => updateField("email", value)}
              />
              <Field
                label="Phone (WhatsApp)"
                id="gl-phone"
                type="tel"
                inputMode="numeric"
                value={form.phone}
                placeholder="000-000-0000"
                autoComplete="tel"
                maxLength={12}
                required
                onChange={(value) =>
                  updateField("phone", formatPhoneInput(value))
                }
              />
              <Field
                label="Birthday"
                id="gl-birthday"
                type="date"
                value={form.birthday}
                placeholder=""
                required
                onChange={(value) => updateField("birthday", value)}
              />
              <Field
                label="Instagram"
                id="gl-instagram"
                value={form.instagram}
                placeholder="@username"
                required
                onChange={(value) => updateField("instagram", value)}
                onBlur={() =>
                  updateField("instagram", normalizeInstagram(form.instagram))
                }
              />

              <label className="flex cursor-pointer items-start gap-3 pt-1">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(event) =>
                    updateField("consent", event.target.checked)
                  }
                  required
                  className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
                />
                <span className="text-left text-xs leading-relaxed text-muted">
                  I agree to receive communications from {brand.brandName} about
                  events, guest list updates, and reservations.
                </span>
              </label>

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
                  {submitting ? "Submitting..." : "Join the List"}
                  {!submitting ? (
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
                  ) : null}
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

              <div className="flex gap-3 border-l border-foreground/25 pl-4 pt-1">
                <p className="text-left font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                  Every Guest List application is carefully reviewed.
                  <br />
                  Joining the list does not guarantee admission.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
}

function Field({
  id,
  label,
  value,
  placeholder,
  onChange,
  onBlur,
  type = "text",
  inputMode,
  required,
  autoComplete,
  maxLength,
}: FieldProps) {
  return (
    <label htmlFor={id} className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        {label}
      </span>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className="mt-2 w-full border-0 border-b border-foreground/35 bg-transparent px-0 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-accent [color-scheme:dark]"
      />
    </label>
  );
}

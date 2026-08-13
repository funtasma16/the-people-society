"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { brand } from "@/config/brand";
import { policies } from "@/config/policies";
import { cn } from "@/lib/utils";

const ANIMATION_MS = 280;

interface PolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PolicyModal({ open, onClose }: PolicyModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let enterFrameA = 0;
    let enterFrameB = 0;
    let exitTimer = 0;

    if (open) {
      setMounted(true);
      setVisible(false);
      // Double rAF ensures the closed styles paint before opening
      enterFrameA = window.requestAnimationFrame(() => {
        enterFrameB = window.requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    } else if (mounted) {
      setVisible(false);
      exitTimer = window.setTimeout(() => {
        setMounted(false);
      }, ANIMATION_MS);
    }

    return () => {
      window.cancelAnimationFrame(enterFrameA);
      window.cancelAnimationFrame(enterFrameB);
      window.clearTimeout(exitTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to `open`
  }, [open]);

  useEffect(() => {
    if (!mounted) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-4 md:p-8">
      <button
        type="button"
        className={cn("policy-backdrop absolute inset-0 bg-background/80 backdrop-blur-sm", visible && "is-open")}
        aria-label="Cerrar políticas"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "policy-panel relative z-10 flex max-h-[min(880px,92dvh)] w-full max-w-lg flex-col overflow-hidden border border-border bg-background shadow-2xl sm:max-h-[min(880px,90vh)]",
          visible && "is-open",
        )}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5 sm:py-4 md:px-6">
          <Image
            src={brand.logoSrc}
            alt={brand.brandName}
            width={599}
            height={512}
            className="h-7 w-auto max-w-[8rem] object-contain object-left sm:h-8 md:h-9 md:max-w-none"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-foreground hover:text-foreground"
            aria-label="Cerrar"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="custom-scrollbar overflow-y-auto overscroll-contain px-4 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-6 md:px-6 md:py-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {policies.eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-3 text-balance font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl"
          >
            {policies.title}
          </h2>

          <div className="mt-10 space-y-10">
            {policies.sections.map((section) => (
              <section key={section.title}>
                <h3 className="font-display text-xl font-semibold text-foreground md:text-2xl">
                  {section.title}
                </h3>
                <div className="mt-5 space-y-6">
                  {section.subsections.map((subsection) => (
                    <div key={subsection.title}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        {subsection.title}
                      </p>
                      {subsection.paragraphs?.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="mt-3 text-sm leading-relaxed text-muted"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {subsection.bullets ? (
                        <ul className="mt-3 space-y-2">
                          {subsection.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-3 text-sm leading-relaxed text-muted"
                            >
                              <span
                                className="mt-2 size-1 shrink-0 rounded-full bg-foreground/70"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 border-t border-border pt-6">
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted">
              {policies.acceptance}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

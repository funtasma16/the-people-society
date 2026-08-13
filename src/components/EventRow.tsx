"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import type { EventItem, EventStatus } from "@/config/brand";
import { BuyTicketsButton } from "@/components/BuyTicketsButton";
import { JoinListButton } from "@/components/JoinListButton";
import { cn } from "@/lib/utils";

const defaultStatusLabel: Record<EventStatus, string> = {
  tickets: "Tickets",
  "sold-out": "Sold Out",
  soon: "Soon",
};

interface EventRowProps {
  event: EventItem;
  index: number;
  total: number;
}

export function EventRow({ event, index, total }: EventRowProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const isSoldOut = event.status === "sold-out";
  const badge = event.statusLabel ?? defaultStatusLabel[event.status];
  const isLast = index === total - 1;

  return (
    <article
      className={cn(
        "relative grid grid-cols-[1.75rem_1fr] gap-3 sm:grid-cols-[2.5rem_1fr] sm:gap-5 md:grid-cols-[3.5rem_1fr] md:gap-8",
        isSoldOut && "opacity-55",
      )}
    >
      {/* Timeline spine */}
      <div className="relative flex flex-col items-center">
        <span
          className={cn(
            "relative z-10 mt-2 flex size-3 shrink-0 rounded-full border transition-colors duration-300",
            open
              ? "border-accent bg-accent"
              : "border-foreground/40 bg-background",
          )}
          aria-hidden="true"
        />
        {!isLast ? (
          <span
            className="mt-2 w-px flex-1 bg-border"
            aria-hidden="true"
          />
        ) : null}
      </div>

      <div
        className={cn(
          "min-w-0 pb-10 md:pb-14",
          isLast && "pb-0 md:pb-0",
        )}
      >
        <button
          type="button"
          className={cn(
            "group w-full text-left outline-none",
            !isSoldOut && "cursor-pointer",
          )}
          aria-expanded={open}
          aria-controls={panelId}
          disabled={isSoldOut}
          onClick={() => setOpen((value) => !value)}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {event.number}
                </span>
                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.18em]",
                    event.status === "tickets"
                      ? "text-accent"
                      : "text-muted",
                  )}
                >
                  {badge}
                </span>
              </div>

              <h3 className="mt-3 flex min-h-10 items-center sm:mt-4 sm:min-h-12 md:min-h-14">
                {event.logoSrc ? (
                  <>
                    <span className="sr-only">{event.name}</span>
                    <Image
                      src={event.logoSrc}
                      alt={event.name}
                      width={1024}
                      height={496}
                      className="h-10 w-auto max-w-[min(100%,11rem)] object-contain object-left transition-opacity duration-300 group-hover:opacity-90 sm:h-12 sm:max-w-[14rem] md:h-14"
                    />
                  </>
                ) : (
                  <span className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-3xl md:text-4xl lg:text-5xl">
                    {event.name}
                  </span>
                )}
              </h3>

              <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-muted sm:text-xs sm:tracking-[0.16em] md:text-[13px]">
                {event.date}
                <span className="mx-1.5 text-border sm:mx-2">/</span>
                {event.location}
              </p>
            </div>

            <span
              className={cn(
                "mt-1 inline-flex size-10 shrink-0 items-center justify-center border border-border text-muted transition-all duration-300",
                open && "border-accent text-accent",
                !isSoldOut && "group-hover:border-foreground/40 group-hover:text-foreground",
              )}
              aria-hidden="true"
            >
              <Plus
                className={cn(
                  "size-4 transition-transform duration-300",
                  open && "rotate-45",
                )}
                strokeWidth={1.5}
              />
            </span>
          </div>
        </button>

        <div
          id={panelId}
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-6 border-l border-accent/50 pl-5 md:pl-6">
              <p className="max-w-xl text-sm leading-relaxed text-muted md:text-base">
                {event.description}
              </p>
              <p className="mt-4 break-words font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-accent sm:text-[11px] sm:tracking-[0.14em] md:text-xs">
                {event.highlight}
              </p>
              {event.status !== "soon" ? (
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <BuyTicketsButton className="w-full gap-2 sm:w-auto" />
                  <JoinListButton
                    variant="secondary"
                    className="w-full sm:w-auto"
                  >
                    Guest List
                  </JoinListButton>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

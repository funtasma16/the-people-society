import Image from "next/image";
import { brand } from "@/config/brand";

export function GuestTicket() {
  return (
    <div
      className="relative w-full max-w-sm overflow-hidden border border-border bg-surface"
      aria-label="Guest list ticket preview"
    >
      <div className="relative px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              Admit one
            </p>
            <p className="mt-2 font-display text-lg font-semibold tracking-tight text-foreground">
              Guest List
            </p>
          </div>
          <Image
            src={brand.logoSrc}
            alt=""
            width={599}
            height={512}
            className="h-7 w-auto shrink-0 object-contain opacity-80 sm:h-8"
            aria-hidden="true"
          />
        </div>

        <div className="mt-5 border-t border-dashed border-border pt-4">
          <div className="grid grid-cols-2 gap-x-3 gap-y-4">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Event
              </p>
              <p className="mt-1 break-words text-sm text-foreground">
                {brand.nextEventName}
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Date
              </p>
              <p className="mt-1 break-words text-sm text-foreground">
                {brand.nextEventDate}
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Location
              </p>
              <p className="mt-1 text-sm text-foreground">Secret Location</p>
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Status
              </p>
              <p
                className={
                  brand.community.guestListSoldOut
                    ? "mt-1 text-sm text-muted"
                    : "mt-1 text-sm text-accent"
                }
              >
                {brand.community.guestListSoldOut ? "Sold Out" : "Open"}
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-5 flex h-4 items-end justify-end gap-[2px]"
          aria-hidden="true"
        >
          {Array.from({ length: 22 }).map((_, i) => (
            <span
              key={i}
              className="w-[2px] bg-foreground/70"
              style={{ height: `${6 + ((i * 7) % 10)}px` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-accent/70" />
    </div>
  );
}

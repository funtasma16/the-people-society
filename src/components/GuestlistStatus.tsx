"use client";

import { useEffect, useMemo, useState } from "react";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeLeft(deadlineMs: number): TimeLeft {
  const diff = Math.max(0, deadlineMs - Date.now());

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, expired: false };
}

function formatCountdown(time: TimeLeft, soldOut: boolean): string {
  if (soldOut) {
    return "Guest list sold out";
  }

  if (time.expired) {
    return "Guest list closed";
  }

  const parts: string[] = [];

  if (time.days > 0) {
    parts.push(`${time.days}d`);
  }
  if (time.days > 0 || time.hours > 0) {
    parts.push(`${time.hours}h`);
  }
  if (time.days > 0 || time.hours > 0 || time.minutes > 0) {
    parts.push(`${time.minutes}m`);
  }
  parts.push(`${time.seconds}s`);

  return `Guest list closing in ${parts.join(" ")}`;
}

interface GuestlistStatusProps {
  className?: string;
}

export function GuestlistStatus({ className }: GuestlistStatusProps) {
  const deadlineMs = useMemo(
    () => new Date(brand.community.guestlistClosesAt).getTime(),
    [],
  );
  const progress = brand.community.ticketProgress;
  const soldOut = brand.community.guestListSoldOut;
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(deadlineMs),
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (soldOut) return;

    setMounted(true);
    setTimeLeft(getTimeLeft(deadlineMs));

    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft(deadlineMs));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [deadlineMs, soldOut]);

  const countdownLabel = soldOut
    ? "Guest list sold out"
    : mounted
      ? formatCountdown(timeLeft, soldOut)
      : "Guest list closing soon";

  return (
    <div className={cn("mt-4 w-full max-w-lg space-y-5", className)}>
      <div>
        <div className="mb-3 flex items-end justify-between gap-3">
          <p className="label min-w-0 leading-snug">Guest list submissions</p>
          <p className="shrink-0 font-display text-sm text-foreground">
            {progress}%
          </p>
        </div>
        <div
          className="h-[0.6rem] w-full overflow-hidden border border-border bg-foreground/5"
          role="progressbar"
          aria-label="Guest list submissions"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="h-full bg-accent transition-[width] duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p
        className="text-sm leading-snug text-muted tabular-nums sm:text-base"
        aria-live="polite"
      >
        {countdownLabel}
      </p>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { BuyTicketsButton } from "@/components/BuyTicketsButton";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:h-20 md:px-8"
        aria-label="Primary"
      >
        <Link
          href="#top"
          className="min-w-0 shrink"
          aria-label={brand.brandName}
        >
          <Image
            src={brand.logoSrc}
            alt={brand.brandName}
            width={599}
            height={512}
            priority
            className="h-8 w-auto max-w-[40vw] object-contain object-left md:h-11"
          />
        </Link>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <Button
            href="#about"
            variant="secondary"
            className="px-3.5 py-2 text-[10px] tracking-[0.14em] md:px-5 md:py-2.5 md:text-[12px] md:tracking-[0.18em]"
          >
            Join
          </Button>
          <BuyTicketsButton
            showIcon={false}
            className="px-3.5 py-2 text-[10px] tracking-[0.14em] md:px-5 md:py-2.5 md:text-[12px] md:tracking-[0.18em]"
          >
            Tickets
          </BuyTicketsButton>
        </div>
      </nav>
    </header>
  );
}

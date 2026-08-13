"use client";

import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCheckout } from "@/components/CheckoutProvider";
import { cn } from "@/lib/utils";

/** Flip to false to hide ticket CTAs sitewide. */
const TICKETS_BUTTONS_VISIBLE = true;

interface BuyTicketsButtonProps {
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  showIcon?: boolean;
  onClick?: () => void;
}

export function BuyTicketsButton({
  children = "Buy Tickets",
  className,
  variant = "primary",
  showIcon = true,
  onClick,
}: BuyTicketsButtonProps) {
  const { openCheckout } = useCheckout();

  return (
    <Button
      variant={variant}
      className={cn(!TICKETS_BUTTONS_VISIBLE && "hidden", className)}
      onClick={() => {
        onClick?.();
        openCheckout();
      }}
    >
      {children}
      {showIcon ? (
        <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
      ) : null}
    </Button>
  );
}

"use client";

import { Button } from "@/components/ui/Button";
import { useGuestList } from "@/components/GuestListProvider";
import { brand } from "@/config/brand";

interface JoinListButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function JoinListButton({
  children,
  variant = "primary",
  className,
}: JoinListButtonProps) {
  const { openGuestList } = useGuestList();
  const soldOut = brand.community.guestListSoldOut;

  return (
    <Button
      variant={variant}
      className={className}
      disabled={soldOut}
      onClick={soldOut ? undefined : openGuestList}
    >
      {soldOut ? "Sold Out" : children}
    </Button>
  );
}

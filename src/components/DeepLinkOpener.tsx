"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCheckout } from "@/components/CheckoutProvider";
import { useGuestList } from "@/components/GuestListProvider";
import { brand } from "@/config/brand";

type DeepLinkIntent = "checkout" | "guestlist";

const PATH_INTENT: Record<string, DeepLinkIntent> = {
  "/tickets": "checkout",
  "/guestlist": "guestlist",
};

interface DeepLinkOpenerProps {
  intent?: DeepLinkIntent;
}

export function DeepLinkOpener({ intent }: DeepLinkOpenerProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { openCheckout } = useCheckout();
  const { openGuestList } = useGuestList();
  const openedFor = useRef<string | null>(null);

  useEffect(() => {
    const resolved = intent ?? PATH_INTENT[pathname];
    if (!resolved) return;
    if (openedFor.current === pathname) return;
    openedFor.current = pathname;

    if (resolved === "checkout") {
      openCheckout();
    } else if (!brand.community.guestListSoldOut) {
      openGuestList();
    }

    // After opening, normalize to `/` so closing the modal doesn't leave
    // a deep-link URL that would reopen it on refresh.
    if (PATH_INTENT[pathname]) {
      const timer = window.setTimeout(() => {
        router.replace("/", { scroll: false });
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [intent, pathname, openCheckout, openGuestList, router]);

  return null;
}

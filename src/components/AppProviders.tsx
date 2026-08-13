"use client";

import { CheckoutProvider } from "@/components/CheckoutProvider";
import { DeepLinkOpener } from "@/components/DeepLinkOpener";
import { GuestListProvider } from "@/components/GuestListProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <GuestListProvider>
      <CheckoutProvider>
        <DeepLinkOpener />
        {children}
      </CheckoutProvider>
    </GuestListProvider>
  );
}

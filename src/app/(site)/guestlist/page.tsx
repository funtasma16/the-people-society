import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: `Guest List — ${brand.brandName}`,
  description: `Join the guest list for ${brand.nextEventName}.`,
};

export default function GuestListPage() {
  return <SiteShell />;
}

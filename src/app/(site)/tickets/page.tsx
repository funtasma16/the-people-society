import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: `Tickets — ${brand.brandName}`,
  description: `Buy tickets for ${brand.nextEventName}.`,
};

export default function TicketsPage() {
  return <SiteShell />;
}

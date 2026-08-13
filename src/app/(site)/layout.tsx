import { AppProviders } from "@/components/AppProviders";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppProviders>{children}</AppProviders>;
}

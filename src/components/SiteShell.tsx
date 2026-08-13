import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EventsSection } from "@/components/EventsSection";
import { CommunitySection } from "@/components/CommunitySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export function SiteShell() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CommunitySection />
        <EventsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

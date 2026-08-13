import Image from "next/image";
import { brand } from "@/config/brand";
import { Button } from "@/components/ui/Button";
import { HeroVideo } from "@/components/HeroVideo";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <HeroVideo />

      {/* Dark overlays for readable text contrast */}
      <div className="absolute inset-0 bg-background/65" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(10,10,10,0.85)_100%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-24 pt-[calc(var(--navbar-height)+1rem)] text-center">
        <h1 className="flex w-full justify-center">
          <span className="sr-only">{brand.community.logoAlt}</span>
          <Image
            src={brand.community.logoSrc}
            alt={brand.community.logoAlt}
            width={1024}
            height={496}
            priority
            className="h-auto w-full max-w-[16rem] object-contain sm:max-w-[20rem] md:max-w-[26rem] lg:max-w-[30rem]"
          />
        </h1>
        <p className="mt-5 max-w-xl font-mono text-[11px] uppercase leading-snug tracking-[0.08em] text-foreground sm:mt-6 sm:text-xs sm:tracking-[0.12em] md:tracking-[0.16em]">
          <span className="block">{brand.tagline.primary}</span>
          <span className="mt-1 block sm:mt-0.5">{brand.tagline.secondary}</span>
        </p>
        <div className="mt-8 sm:mt-10">
          <Button href="#about">Join</Button>
        </div>
      </div>

      <div className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-8 sm:gap-3">
        <span className="label">Scroll</span>
        <span
          className="h-8 w-px bg-foreground/40 motion-safe:animate-pulse sm:h-10"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

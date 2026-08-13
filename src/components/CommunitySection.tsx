import Image from "next/image";
import { brand } from "@/config/brand";
import { GuestlistStatus } from "@/components/GuestlistStatus";
import { GuestTicket } from "@/components/GuestTicket";
import { BuyTicketsButton } from "@/components/BuyTicketsButton";
import { JoinListButton } from "@/components/JoinListButton";
import { Reveal } from "@/components/ui/Reveal";

export function CommunitySection() {
  return (
    <section
      id="about"
      className="border-y border-border"
      aria-labelledby="community-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-8 md:pb-32 md:pt-16 lg:gap-24">
        <Reveal>
          <div className="max-w-xl min-w-0">
            <p className="label mb-8 md:mb-10">Upcoming next</p>
            <h2 id="community-heading" className="max-w-md">
              <span className="sr-only">{brand.community.logoAlt}</span>
              <Image
                src={brand.community.logoSrc}
                alt={brand.community.logoAlt}
                width={1024}
                height={496}
                priority
                className="h-auto w-full max-w-[14rem] object-contain object-left md:max-w-[18rem] lg:max-w-[22rem]"
              />
            </h2>
            <GuestlistStatus />
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
              <JoinListButton className="w-full sm:w-auto">
                Join the list
              </JoinListButton>
              <BuyTicketsButton
                variant="secondary"
                showIcon={false}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="flex w-full min-w-0 flex-col items-start gap-5 md:ml-auto md:max-w-md md:items-end md:gap-6 md:pt-10">
            <GuestTicket />
            <p className="w-full text-sm leading-relaxed text-muted md:text-right md:text-[0.95rem]">
              <span className="block">{brand.community.secondary[0]}</span>
              <span className="mt-1 block">{brand.community.secondary[1]}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

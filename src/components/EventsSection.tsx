import { brand } from "@/config/brand";
import { EventRow } from "@/components/EventRow";
import { Reveal } from "@/components/ui/Reveal";

export function EventsSection() {
  return (
    <section
      id="events"
      className="border-t border-border"
      aria-labelledby="events-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:gap-16 md:px-8 md:py-32 lg:gap-24">
        <Reveal>
          <div className="md:sticky md:top-28 md:self-start">
            <p className="label mb-5">Calendar</p>
            <h2
              id="events-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Society
              <br />
              Schedule
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted md:mt-6 md:text-base">
              One society. Tap a night to reveal access details.
            </p>
            <div className="mt-8 hidden items-center gap-3 md:flex">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Reserved for the people
              </span>
            </div>
          </div>
        </Reveal>

        <div className="min-w-0">
          {brand.events.map((event, index) => (
            <Reveal key={event.id} delayMs={index * 90}>
              <EventRow
                event={event}
                index={index}
                total={brand.events.length}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

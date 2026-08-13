import { brand } from "@/config/brand";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

function renderAccentHeading(heading: string, accentWord: string) {
  if (!accentWord || !heading.includes(accentWord)) {
    return heading;
  }

  const [before, after] = heading.split(accentWord);
  return (
    <>
      {before}
      <span className="text-accent">{accentWord}</span>
      {after}
    </>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-border"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto flex max-w-7xl justify-center px-5 py-20 md:px-8 md:py-32">
        <Reveal>
          <div className="mx-auto w-full max-w-4xl text-center">
            <p className="label mb-6">Contact</p>
            <h2
              id="contact-heading"
              className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
            >
              {renderAccentHeading(
                brand.contact.heading,
                brand.contact.accentWord,
              )}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:mt-8 sm:text-base">
              <span className="block">{brand.contact.body[0]}</span>
              <span className="mt-1 block">{brand.contact.body[1]}</span>
            </p>
            <div className="mt-8 flex justify-center sm:mt-10">
              <Button href={brand.whatsappUrl} className="w-full max-w-xs sm:w-auto">
                Book your table
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

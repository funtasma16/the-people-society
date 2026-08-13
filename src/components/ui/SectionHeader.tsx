import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  className?: string;
  align?: "left" | "center";
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  className,
  align = "left",
  id,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        className,
      )}
    >
      {eyebrow ? <p className="label mb-4">{eyebrow}</p> : null}
      <h2
        id={id}
        className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
    </header>
  );
}

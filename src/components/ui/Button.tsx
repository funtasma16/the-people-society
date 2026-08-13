import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonBaseProps {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
}

interface ButtonProps extends ButtonBaseProps {
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground",
  secondary:
    "border border-border bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  ghost:
    "border border-transparent bg-transparent text-foreground hover:text-accent",
};

export function Button({
  children,
  className,
  variant = "primary",
  href,
  type = "button",
  onClick,
  disabled = false,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 sm:text-[12px] sm:tracking-[0.18em]",
    variants[variant],
    disabled && "pointer-events-none cursor-not-allowed opacity-45",
    className,
  );

  if (href) {
    if (disabled) {
      return (
        <span className={classes} aria-label={ariaLabel} aria-disabled="true">
          {children}
        </span>
      );
    }

    const external = href.startsWith("http");

    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

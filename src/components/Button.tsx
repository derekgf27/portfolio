import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  /** Smaller on phones so a row of three buttons fits on one line */
  compact?: boolean;
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external,
  compact,
  className,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    compact
      ? "gap-1.5 px-3 py-2 text-[13px] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
      : "gap-2 px-5 py-2.5 text-sm",
    variant === "primary" &&
      "bg-foreground text-background hover:bg-foreground/90 hover:shadow-lg hover:shadow-foreground/10",
    variant === "secondary" &&
      "border border-border bg-surface-elevated text-foreground hover:border-foreground/20 hover:bg-surface",
    variant === "ghost" && "text-muted hover:text-foreground",
    className
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );
}

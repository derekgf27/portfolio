import type { CSSProperties } from "react";

export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Pairs with the .project-accent class, which keeps the color readable in both themes */
export function accentStyle(accent: string) {
  return { "--project-accent": accent } as CSSProperties;
}

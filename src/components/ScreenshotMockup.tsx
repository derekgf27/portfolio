import Image from "next/image";
import type { ProjectScreenshot } from "@/lib/projects";
import { cn } from "@/lib/utils";

type ScreenshotMockupProps = ProjectScreenshot & {
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Project screenshot in a simple browser frame */
export function ScreenshotMockup({
  label,
  alt,
  src,
  className,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 560px",
}: ScreenshotMockupProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl border border-border bg-surface-elevated",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
        </div>
        <span className="ml-2 truncate text-xs text-muted">{label}</span>
      </div>

      <div className="relative aspect-[16/10] w-full bg-zinc-950">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover object-top"
          sizes={sizes}
        />
      </div>
    </div>
  );
}

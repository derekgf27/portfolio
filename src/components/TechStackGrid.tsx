"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/site";
import { useMotionSafe } from "@/lib/motion";

const categories = [
  { key: "frontend" as const, label: "Frontend" },
  { key: "backend" as const, label: "Backend" },
  { key: "databases" as const, label: "Databases" },
  { key: "cloud" as const, label: "Hosting & deploys" },
  { key: "tools" as const, label: "Developer tools" },
  { key: "languages" as const, label: "Languages" },
];

export function TechStackGrid() {
  const { fadeInView } = useMotionSafe();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.key}
          {...fadeInView(i * 0.06)}
          className="rounded-2xl border border-border bg-surface-elevated/40 p-5"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            {cat.label}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {techStack[cat.key].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

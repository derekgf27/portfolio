"use client";

import { motion } from "framer-motion";
import { Download, Github } from "lucide-react";
import { Button } from "@/components/Button";
import { useMotionSafe } from "@/lib/motion";
import { siteConfig } from "@/lib/site";

export function HomeHero() {
  const { fadeUp } = useMotionSafe();

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-16 md:pb-20 md:pt-20">
        <motion.div {...fadeUp(0)} className="max-w-3xl">
          <h1 className="text-5xl font-semibold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Derek <span className="gradient-accent">Garcia</span>
          </h1>

          <p className="mt-5 text-lg font-medium text-foreground md:text-xl">
            Software Engineer
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
            I build full-stack web apps from Ponce, Puerto Rico, including a
            baseball analytics platform with live pitch tracking and the
            reservation system a local restaurant uses for events of up to 500
            guests.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/projects" variant="primary">
              View Projects
            </Button>
            <Button href={siteConfig.resumePath} variant="secondary" external>
              <Download size={16} />
              Download Resume
            </Button>
            <span className="hidden sm:inline-flex">
              <Button
                href={siteConfig.links.github}
                variant="secondary"
                external
              >
                <Github size={16} />
                GitHub
              </Button>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

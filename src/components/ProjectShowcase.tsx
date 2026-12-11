"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectCaseStudy } from "@/lib/projects";
import { useMotionSafe } from "@/lib/motion";
import { accentStyle } from "@/lib/utils";
import { ScreenshotMockup } from "./ScreenshotMockup";
import { Button } from "./Button";

type ProjectShowcaseProps = {
  project: ProjectCaseStudy;
  index: number;
  /** h2 directly under a page title, h3 inside a titled section */
  headingLevel?: "h2" | "h3";
};

export function ProjectShowcase({ project, index, headingLevel: Heading = "h3" }: ProjectShowcaseProps) {
  const reversed = index % 2 === 1;
  const { fadeInView } = useMotionSafe();

  return (
    <motion.article {...fadeInView(0)} className="group">
      <div
        className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
          reversed ? "lg:[direction:rtl]" : ""
        }`}
      >
        <div className={`${reversed ? "lg:[direction:ltr]" : ""}`}>
          <Link
            href={`/projects/${project.slug}`}
            className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ScreenshotMockup
              {...project.screenshot}
              priority={index === 0}
              className="transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </Link>
        </div>

        <div className={`${reversed ? "lg:[direction:ltr]" : ""}`}>
          <p
            className="project-accent text-xs font-medium uppercase tracking-widest"
            style={accentStyle(project.accent)}
          >
            {project.subtitle}
          </p>
          <Heading className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            <Link href={`/projects/${project.slug}`} className="hover:opacity-90">
              {project.title}
            </Link>
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            {project.description}
          </p>

          <ul className="mt-6 space-y-2">
            {project.accomplishments.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-2 text-[15px] leading-relaxed text-foreground/75">
                <span className="project-accent" style={accentStyle(project.accent)}>—</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            {project.liveUrl && (
              <Button href={project.liveUrl} variant="primary" external compact>
                {project.liveLabel ?? "Live Demo"}
                <ArrowUpRight size={16} />
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} variant="secondary" external compact>
                <Github size={16} />
                GitHub
              </Button>
            )}
            <Button href={`/projects/${project.slug}`} variant="secondary" compact>
              Case Study
            </Button>
          </div>
          {!project.liveUrl && project.liveNote && (
            <p className="mt-4 text-sm text-muted">{project.liveNote}</p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

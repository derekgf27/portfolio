import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { HomeHero } from "@/components/HomeHero";
import { PhilosophyCards } from "@/components/PhilosophyCards";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

const featuredProjects = projects.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Products"
            title="Software that solves real problems"
            description="Operational platforms, analytics systems, and custom client websites — built for production, not prototypes."
          />

          <div className="mt-20 space-y-28">
            {featuredProjects.map((project, i) => (
              <ProjectShowcase
                key={project.slug}
                project={project}
                index={i}
                featured={i === 0}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-dim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
            >
              View all projects
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Approach"
            title="Engineering philosophy"
            description="How I think about building software that organizations depend on."
          />
          <div className="mt-12">
            <PhilosophyCards />
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Ready to build something that matters?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            I&apos;m open to software engineering roles and client projects where
            shipping reliable software is the goal.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="primary">
              Get in Touch
            </Button>
            <Button href={siteConfig.resumePath} variant="secondary" external>
              Download Resume
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

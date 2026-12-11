import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { HomeHero } from "@/components/HomeHero";
import { PhilosophyCards } from "@/components/PhilosophyCards";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const featuredProjects = projects.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Projects"
            title="What I've built"
            description="A baseball analytics platform, a restaurant reservation system, and websites for local businesses."
          />

          <div className="mt-20 space-y-28">
            {featuredProjects.map((project, i) => (
              <ProjectShowcase
                key={project.slug}
                project={project}
                index={i}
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
            title="How I work"
            description="Three habits behind the projects above."
          />
          <div className="mt-12">
            <PhilosophyCards />
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Have a role or a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            I&apos;m open to software engineering roles and client projects, in
            English or Spanish.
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

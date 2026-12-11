import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Metrics } from "@/components/Metrics";
import { ScreenshotMockup } from "@/components/ScreenshotMockup";
import { pageMetadata } from "@/lib/metadata";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import { accentStyle } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.screenshot.src,
  });
}

function CaseStudySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border py-12 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
        {title}
      </h2>
      <div className="mt-4 text-muted">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article>
      {/* Hero */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>

          <p
            className="project-accent mt-8 text-xs font-medium uppercase tracking-widest"
            style={accentStyle(project.accent)}
          >
            {project.subtitle}
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{project.tagline}</p>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} variant="primary" external>
                  {project.liveLabel ?? "Live Demo"}
                  <ArrowUpRight size={16} />
                </Button>
              )}
              {project.githubUrl && (
                <Button href={project.githubUrl} variant="secondary" external>
                  <Github size={16} />
                  GitHub
                </Button>
              )}
            </div>
          )}
          {project.liveNote && (
            <p
              className={`${project.liveUrl || project.githubUrl ? "mt-4" : "mt-8"} text-sm text-muted`}
            >
              {project.liveNote}
            </p>
          )}

          {project.metrics && (
            <div className="mt-12">
              <Metrics items={project.metrics} />
            </div>
          )}
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-16">
          <ScreenshotMockup
            {...project.screenshot}
            sizes="(max-width: 1152px) 100vw, 1104px"
            priority
            className="glow"
          />
          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {project.gallery.map((shot) => (
                <ScreenshotMockup
                  key={shot.src}
                  {...shot}
                  sizes="(max-width: 768px) 100vw, 540px"
                />
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Case study body */}
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <CaseStudySection title="Overview">
          <p className="leading-relaxed">{project.longDescription}</p>
        </CaseStudySection>

        <CaseStudySection title="The Problem">
          <p className="leading-relaxed">{project.problem}</p>
        </CaseStudySection>

        <CaseStudySection title="The Solution">
          <p className="leading-relaxed">{project.solution}</p>
        </CaseStudySection>

        <CaseStudySection title="Key Features">
          <ul className="space-y-2">
            {project.keyFeatures.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="project-accent" style={accentStyle(project.accent)}>—</span>
                {f}
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {project.architecture && (
          <CaseStudySection title="Architecture">
            <p className="leading-relaxed">{project.architecture}</p>
          </CaseStudySection>
        )}

        <CaseStudySection title="Tech Stack">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </CaseStudySection>

        {project.databaseDesign && (
          <CaseStudySection title="Database Design">
            <p className="leading-relaxed">{project.databaseDesign}</p>
          </CaseStudySection>
        )}

        {project.technicalChallenges && (
          <CaseStudySection title="Technical Challenges">
            <ul className="space-y-3">
              {project.technicalChallenges.map((c) => (
                <li key={c} className="rounded-xl border border-border bg-surface-elevated/50 p-4 text-sm leading-relaxed">
                  {c}
                </li>
              ))}
            </ul>
          </CaseStudySection>
        )}

        {project.lessonsLearned && (
          <CaseStudySection title="Lessons Learned">
            <ul className="space-y-2">
              {project.lessonsLearned.map((l) => (
                <li key={l} className="flex gap-2">
                  <span className="project-accent" style={accentStyle(project.accent)}>→</span>
                  {l}
                </li>
              ))}
            </ul>
          </CaseStudySection>
        )}

        {project.futureImprovements && (
          <CaseStudySection title="Future Improvements">
            <ul className="space-y-2">
              {project.futureImprovements.map((f) => (
                <li key={f} className="text-sm">
                  • {f}
                </li>
              ))}
            </ul>
          </CaseStudySection>
        )}
      </div>
    </article>
  );
}

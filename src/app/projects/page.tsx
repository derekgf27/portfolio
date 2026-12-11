import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "27Outs baseball analytics, Antesala event reservations, and websites for businesses in Puerto Rico.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Portfolio"
          as="h1"
          title="Projects"
          description="Two web apps and three client websites, each designed and built end to end."
        />

        <div className="mt-20 space-y-32">
          {projects.map((project, i) => (
            <ProjectShowcase key={project.slug} project={project} index={i} headingLevel="h2" />
          ))}
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/Button";
import { PhilosophyCards } from "@/components/PhilosophyCards";
import { SectionHeader } from "@/components/SectionHeader";
import { TechStackGrid } from "@/components/TechStackGrid";
import { pageMetadata } from "@/lib/metadata";
import { careerPath, siteConfig, spokenLanguages } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Computer Science graduate from the Universidad de Puerto Rico, Ponce, building full-stack web apps and client websites in English and Spanish.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="About"
          as="h1"
          title="Software engineer from Ponce, Puerto Rico"
          description="I build web apps for teams and websites for local businesses."
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="space-y-6 text-base leading-relaxed text-muted md:text-lg">
              <p>
                I&apos;m a software engineer in Ponce, Puerto Rico, with a
                Computer Science degree from the Universidad de Puerto Rico,
                Ponce. I build full-stack web apps and websites, and I work in
                both English and Spanish.
              </p>
              <p>
                My main project is 27Outs, a baseball analytics app. One person
                scores the game pitch by pitch, and the coaching staff gets
                stats, matchups, and reports from it. I also built the system La
                Antesala uses to quote, book, and track private events for up to
                500 guests.
              </p>
              <p>
                I build websites for local clients too. The new site for the
                Leones de Ponce basketball team pulls its scores and stats from
                the league and launches soon. Ponce Floor and RIR Elevate Group
                are live on their own domains, with contact forms that reach the
                owner by email.
              </p>
            </div>

            <div className="mt-10">
              <Button href={siteConfig.resumePath} variant="primary" external>
                Download Resume
              </Button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-surface-elevated/50 p-6">
              <p className="text-xs font-medium uppercase tracking-widest text-accent">
                Experience & Education
              </p>
              <div className="mt-6 space-y-0">
                {careerPath.map((step, i) => (
                  <div key={step.stage} className="relative flex gap-4 pb-8 last:pb-0">
                    {i < careerPath.length - 1 && (
                      <div className="absolute left-[7px] top-4 h-full w-px bg-border" />
                    )}
                    <div className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-accent bg-background" />
                    <div>
                      <p className="font-medium text-foreground">{step.stage}</p>
                      <p className="mt-0.5 text-xs text-muted">{step.period}</p>
                      <p className="mt-1 text-sm text-muted">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-t border-border pt-6 text-sm text-muted">
                <span className="font-medium text-foreground">Languages: </span>
                {spokenLanguages}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-28">
          <SectionHeader
            eyebrow="Approach"
            title="How I work"
          />
          <div className="mt-10">
            <PhilosophyCards />
          </div>
        </div>

        <div className="mt-28">
          <SectionHeader
            eyebrow="Technologies"
            title="Tools I build with"
            description="Organized by layer, from interface to infrastructure."
          />
          <div className="mt-10">
            <TechStackGrid />
          </div>
        </div>
      </div>
    </div>
  );
}

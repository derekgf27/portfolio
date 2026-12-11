import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Derek Garcia for software engineering roles and client projects.",
  path: "/contact",
});

const linkClass =
  "flex items-center gap-3 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg";

const iconBtnClass =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-foreground/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function ContactPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Contact"
          as="h1"
          title="Let's connect"
          description="I'm open to software engineering roles and client projects, in English or Spanish."
          align="center"
        />

        <div className="mx-auto mt-16 grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-elevated/50 p-8">
            <h2 className="text-lg font-semibold">Direct contact</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                  <Mail size={18} className="shrink-0 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                  className={linkClass}
                >
                  <Phone size={18} className="shrink-0 text-accent" />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <MapPin size={18} className="shrink-0 text-accent" />
                {siteConfig.location}
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={iconBtnClass}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={iconBtnClass}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>

            <div className="mt-8">
              <Button href={siteConfig.resumePath} variant="secondary" external>
                Download Resume
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface-elevated/50 p-8">
            <h2 className="text-lg font-semibold">Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}

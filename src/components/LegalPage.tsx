import type { ReactNode } from "react";
import { SpyNavbar } from "@/components/SpyNavbar";
import { SiteFooter } from "@/components/SiteFooter";

export type LegalLink = {
  label: string;
  href: string;
};

export type LegalSection = {
  title: string;
  paragraphs: string[];
  links?: LegalLink[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  children?: ReactNode;
};

export const LegalPage = ({ eyebrow, title, intro, sections, children }: LegalPageProps) => (
  <div className="min-h-screen bg-background flex flex-col">
    <SpyNavbar />
    <main className="flex-1">
      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20">
        <article className="mx-auto max-w-3xl">
          <header className="mb-10 sm:mb-12">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
          </header>

          <div className="space-y-8 sm:space-y-10">
            {sections.map((section) => (
              <section key={section.title} className="glass-card rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">{section.title}</h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-muted-foreground sm:text-base">{paragraph}</p>
                  ))}
                </div>
                {section.links && section.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                    {section.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
          {children}
        </article>
      </div>
    </main>
    <SiteFooter />
  </div>
);

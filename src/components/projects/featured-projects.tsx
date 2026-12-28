import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";
import { GitHubIcon } from "@/components/layout/social-icons";

const placeholders = ["Featured project", "Supporting project", "Supporting project"];

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section className="section-space" id="projects">
      <Container>
        <Reveal className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4">Selected work / 01</p>
            <h2 className="section-heading">Featured projects</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">Selected products built with care for their users, systems, and security.</p>
        </Reveal>
        {featured.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((project, index) => (
              <article className={`group ${index === 0 ? "md:col-span-2" : ""}`} key={project.slug}>
                <Link aria-label={`Open ${project.title} case study`} className="block" href={`/projects/${project.slug}`}>
                  <div className="relative aspect-[1.75] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
                    {project.image && <Image alt={`${project.title} screenshot`} className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" fill sizes="(max-width: 768px) 100vw, 1180px" src={project.image} />}
                  </div>
                </Link>
                <div className="mt-4 flex items-end justify-between gap-5">
                  <Link className="min-w-0" href={`/projects/${project.slug}`}>
                    <p className="eyebrow mb-2">{project.category}</p>
                    <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
                    <p className="mt-1 text-sm text-muted">{project.summary}</p>
                  </Link>
                  <div className="flex shrink-0 items-center gap-2 pb-0.5">
                    {project.liveUrl && (
                      <a
                        aria-label={`Visit ${project.title} live site`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 text-xs font-medium text-foreground transition hover:bg-accent/20"
                        href={project.liveUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span className="hidden sm:inline">Live site</span>
                        <ExternalLink aria-hidden="true" size={13} />
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        aria-label={`View ${project.title} source on GitHub`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3 text-xs font-medium text-foreground transition hover:border-accent/50 hover:bg-surface"
                        href={project.sourceUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <GitHubIcon className="size-3.5" />
                        <span className="hidden sm:inline">GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {placeholders.map((title, index) => (
              <div className={`group ${index === 0 ? "md:col-span-2" : ""}`} key={`${title}-${index}`}>
                <div className={`relative overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface ${index === 0 ? "aspect-[1.9]" : "aspect-[1.35]"}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(37,99,235,0.08),transparent_60%)]" />
                  <span className="absolute bottom-5 left-5 font-mono text-xs uppercase tracking-widest text-subtle">Project image placeholder</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-muted"><span>[Add {title.toLowerCase()}]</span><span>—</span></div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

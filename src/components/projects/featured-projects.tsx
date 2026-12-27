import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/lib/projects";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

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
          <p className="max-w-sm text-sm leading-6 text-muted">A selection of work will live here. Add project details in the local portfolio data.</p>
        </Reveal>
        {featured.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((project, index) => (
              <a className={`group ${index === 0 ? "md:col-span-2" : ""}`} href={`/projects/${project.slug}`} key={project.slug}>
                <div className="relative aspect-[1.75] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
                  {project.image ? <Image alt={`${project.title} screenshot`} className="object-cover" fill sizes="(max-width: 768px) 100vw, 1180px" src={project.image} unoptimized /> : <div className="size-full" />}
                  <span className="absolute bottom-5 left-5 font-mono text-xs uppercase tracking-widest text-subtle">Project image</span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div><h3 className="text-lg font-medium tracking-tight">{project.title}</h3><p className="mt-1 text-sm text-muted">{project.summary}</p></div>
                  <ArrowUpRight aria-hidden="true" className="shrink-0 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={18} />
                </div>
              </a>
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

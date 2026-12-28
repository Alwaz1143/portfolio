import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { ProjectReadme } from "@/components/projects/project-readme";
import { projects } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} — Alwaz`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main className="min-h-screen">
      <Container className="py-10 sm:py-16">
        <Link className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground" href="/#projects">
          <ArrowLeft aria-hidden="true" size={15} /> Back to projects
        </Link>
        <p className="eyebrow mt-20">{project.category} / {project.year}</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-medium tracking-[-0.07em] sm:text-7xl">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p>
        <div className="mt-10 flex flex-wrap gap-2">{project.technologies.map((technology) => <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted" key={technology}>{technology}</span>)}</div>
        {(project.liveUrl || project.sourceUrl) && <div className="mt-8 flex flex-wrap gap-3">{project.liveUrl && <a className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-accent/85" href={project.liveUrl} rel="noreferrer" target="_blank">Visit live project</a>}{project.sourceUrl && <a className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition hover:border-accent/50" href={project.sourceUrl} rel="noreferrer" target="_blank">View source on GitHub</a>}</div>}
        <section className="mt-16 max-w-3xl"><h2 className="section-heading text-3xl sm:text-4xl">What it does</h2><ul className="mt-8 space-y-5">{project.details.map((detail) => <li className="border-l border-accent/70 pl-5 text-base leading-7 text-muted" key={detail}>{detail}</li>)}</ul></section>
        {project.slug === "securevault" && <section className="mt-16 max-w-3xl"><h2 className="section-heading text-3xl sm:text-4xl">Security approach</h2><p className="mt-5 text-base leading-7 text-muted">Authentication and vault encryption are separate. After signing in, the browser derives an encryption key from the master password with PBKDF2. Vault fields are encrypted with AES-GCM before requests are sent; PostgreSQL stores encrypted records and IVs, while decryption happens in the browser when the vault is unlocked.</p><p className="mt-4 text-sm leading-6 text-subtle">SecureVault is an educational portfolio project, not a production-ready password manager. It has not had an independent security audit or formal penetration test.</p></section>}
        {project.screenshots && <section className="mt-16"><p className="eyebrow mb-4">Product showcase</p><h2 className="section-heading text-3xl sm:text-4xl">Inside the experience</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{project.screenshots.map((shot) => <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface" key={shot.src}><div className="relative aspect-[1.55]"><Image alt={shot.alt} className="object-cover object-top" fill sizes="(max-width: 768px) 100vw, 50vw" src={shot.src} /></div><figcaption className="px-4 py-3 text-sm text-muted">{shot.caption}</figcaption></figure>)}</div></section>}
        <ProjectReadme project={project} />
      </Container>
    </main>
  );
}

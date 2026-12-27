import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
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
        <div className="mt-14 aspect-[1.8] rounded-[var(--radius-lg)] border border-border bg-surface" />
      </Container>
    </main>
  );
}

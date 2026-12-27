import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

export function HeroSection() {
  return (
    <section className="ambient-glow overflow-hidden border-b border-border" id="top">
      <Container className="grid min-h-[calc(100svh-4.5rem)] items-center gap-14 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-24">
        <Reveal className="relative z-10">
          <p className="eyebrow mb-7">[Your role / focus]</p>
          <h1 className="max-w-[12ch] text-[clamp(3.4rem,8vw,7.5rem)] font-medium leading-[0.91] tracking-[-0.085em]">
            Building digital experiences that matter.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            A short introduction will go here. Add a few sentences about the kind of products you build and the problems you love solving.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium transition-colors hover:bg-blue-500" href="#projects">
              View projects <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="inline-flex h-12 items-center rounded-full border border-border-strong px-6 text-sm font-medium text-foreground transition-colors hover:bg-white/5" href="#contact">
              Contact me
            </a>
          </div>
        </Reveal>
        <div aria-label="Reserved space for a future interactive 3D hero experience" className="relative aspect-[1.2] min-h-64 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface/35 lg:aspect-square">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(37,99,235,0.09),transparent_62%)]" />
          <div className="absolute bottom-5 left-5 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-subtle sm:bottom-7 sm:left-7">
            <span className="size-1.5 rounded-full bg-accent" /> 3D experience reserved
          </div>
        </div>
      </Container>
      <Container className="pb-5">
        <a className="inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-subtle" href="#projects">
          Scroll to explore <ArrowDown aria-hidden="true" size={13} />
        </a>
      </Container>
    </section>
  );
}

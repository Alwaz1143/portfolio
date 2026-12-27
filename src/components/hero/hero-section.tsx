import { ArrowDown, ArrowRight } from "lucide-react";
import { BlackHoleVisual } from "@/components/hero/black-hole-visual";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

export function HeroSection() {
  return (
    <section
      className="ambient-glow relative isolate -mt-[4.5rem] min-h-svh overflow-hidden border-b border-border pt-[4.5rem]"
      id="top"
    >
      <BlackHoleVisual />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-background/5" />
      <Container className="relative z-10 flex min-h-[calc(100svh-4.5rem)] items-end pb-14 pt-28 sm:pb-16 lg:pb-20">
        <Reveal className="max-w-4xl">
          <p className="eyebrow mb-5 sm:mb-6">Developer · Cybersecurity</p>
          <h1 className="max-w-[18ch] text-[clamp(2.8rem,5.8vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.075em]">
            Building digital experiences that matter.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-6 text-muted sm:mt-6 sm:text-base sm:leading-7">
            Computer science and cybersecurity student building secure web and mobile products, from encrypted credential tools to cross-platform booking systems.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            <a className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium transition-colors hover:bg-blue-500" href="#projects">
              View projects <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a className="inline-flex h-12 items-center rounded-full border border-border-strong bg-background/30 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-white/5" href="#contact">
              Contact me
            </a>
          </div>
          <a className="mt-9 inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-subtle sm:mt-12" href="#projects">
            Scroll to explore <ArrowDown aria-hidden="true" size={13} />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

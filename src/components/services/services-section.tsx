import { ArrowUpRight, Code2, Layers3, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

const services = [
  { number: "01", title: "Full-stack Web Development", icon: Code2 },
  { number: "02", title: "MVP & Product Development", icon: Layers3 },
  { number: "03", title: "Security-focused Development", icon: ShieldCheck },
];

export function ServicesSection() {
  return (
    <section className="section-space border-y border-border bg-surface/30" id="services">
      <Container>
        <Reveal className="mb-12 sm:mb-16"><p className="eyebrow mb-4">What I do / 02</p><h2 className="section-heading">Thoughtful work, built end to end.</h2></Reveal>
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-border bg-border md:grid-cols-3">
          {services.map(({ number, title, icon: Icon }, index) => (
            <Reveal className="flex min-h-64 flex-col bg-background p-6 sm:p-8" delay={index * 0.08} key={number}>
              <div className="flex items-center justify-between"><span className="font-mono text-xs text-subtle">{number}</span><Icon aria-hidden="true" className="text-muted" size={19} strokeWidth={1.5} /></div>
              <div className="mt-auto pt-16"><h3 className="max-w-[16ch] text-xl font-medium leading-snug tracking-tight">{title}</h3><ArrowUpRight aria-hidden="true" className="mt-4 text-subtle" size={16} /></div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

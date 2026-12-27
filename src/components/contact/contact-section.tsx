import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

const socials = ["Email", "LinkedIn", "GitHub"];

export function ContactSection() {
  return (
    <section className="section-space border-t border-border bg-surface/30" id="contact">
      <Container>
        <Reveal className="mb-12"><p className="eyebrow mb-4">Start a conversation / 06</p><h2 className="section-heading">Have something in mind?</h2></Reveal>
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-border bg-border md:grid-cols-2">
          {[{ title: "Hiring me?", description: "[Add a note about the roles and opportunities you’re open to.]" }, { title: "Building something?", description: "[Add a note about the kinds of projects you’d like to collaborate on.]" }].map((item) => (
            <a className="group flex min-h-52 flex-col justify-between bg-background p-6 sm:p-8" href="#contact-links" key={item.title}>
              <ArrowUpRight aria-hidden="true" className="self-end text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={18} />
              <div><h3 className="text-xl font-medium tracking-tight">{item.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-muted">{item.description}</p></div>
            </a>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3" id="contact-links">
          {socials.map((item) => <span className="text-sm text-subtle" key={item}>{item}: [Add link]</span>)}
        </div>
      </Container>
    </section>
  );
}

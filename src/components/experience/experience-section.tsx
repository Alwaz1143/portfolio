import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

export function ExperienceSection() {
  return (
    <section className="section-space" id="experience">
      <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <Reveal><p className="eyebrow mb-4">Selected experience / 05</p><h2 className="section-heading">The path so far.</h2></Reveal>
        <div className="border-l border-border pl-6 sm:pl-8">
          <Reveal><div className="relative py-1"><span className="absolute -left-[1.94rem] top-2 size-2 rounded-full border border-accent bg-background sm:-left-[2.44rem]" /><p className="font-mono text-xs uppercase tracking-wider text-subtle">[Dates]</p><h3 className="mt-3 text-lg font-medium">[Role or milestone]</h3><p className="mt-1 text-sm text-muted">[Company or context]</p><p className="mt-4 max-w-lg text-sm leading-6 text-muted">Add a concise description of the work and impact.</p></div></Reveal>
        </div>
      </Container>
    </section>
  );
}

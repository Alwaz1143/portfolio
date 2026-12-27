import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

export function AboutSection() {
  return (
    <section className="section-space border-y border-border bg-surface/30" id="about">
      <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <Reveal><p className="eyebrow">A little about me / 04</p></Reveal>
        <Reveal><h2 className="max-w-[22ch] text-2xl font-normal leading-relaxed tracking-[-0.04em] text-foreground sm:text-3xl sm:leading-relaxed">[Add a short, personal introduction about your approach, interests, and the work you want to do.]</h2><p className="mt-8 max-w-2xl text-base leading-7 text-muted">Keep it concise and in your own voice. No portrait needed — this section is designed to let the writing take focus.</p></Reveal>
      </Container>
    </section>
  );
}

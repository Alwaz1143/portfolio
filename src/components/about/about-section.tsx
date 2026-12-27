import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

export function AboutSection() {
  return (
    <section className="section-space border-y border-border bg-surface/30" id="about">
      <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <Reveal><p className="eyebrow">A little about me / 04</p></Reveal>
        <Reveal><h2 className="max-w-[22ch] text-3xl font-medium leading-tight tracking-[-0.055em] text-foreground sm:text-4xl">Saiyed Alwaz Hussain</h2><p className="mt-5 max-w-2xl text-base leading-7 text-muted">Integrated M.Tech student in Computer Science (Cybersecurity) at Vellore Institute of Technology, expected to graduate in 2027. </p><p className="mt-3 text-sm text-subtle">Bilaspur, Chhattisgarh, India</p></Reveal>
      </Container>
    </section>
  );
}

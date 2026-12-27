import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

export function ExperienceSection() {
  return (
    <section className="section-space" id="experience">
      <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <Reveal><p className="eyebrow mb-4">Selected experience / 05</p><h2 className="section-heading">The path so far.</h2></Reveal>
        <div className="border-l border-border pl-6 sm:pl-8">
          <Reveal><div className="relative py-1"><span className="absolute -left-[1.94rem] top-2 size-2 rounded-full border border-accent bg-background sm:-left-[2.44rem]" /><p className="font-mono text-xs uppercase tracking-wider text-subtle">Dec 2026 — Present</p><h3 className="mt-3 text-lg font-medium">QA &amp; Testing Intern</h3><p className="mt-1 text-sm text-muted">Edtechgamify (Duoing) · Remote</p><ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm leading-6 text-muted"><li>Conducting functional and exploratory testing of a pre-release Android application across multiple modules.</li><li>Identified and documented 15+ defects across authentication, lessons, quizzes, code editor, and settings, with screenshots and detailed reports.</li><li>Performing regression testing and collaborating with the team on product usability improvements.</li></ul></div></Reveal>
          <Reveal className="relative mt-12 border-t border-border pt-8"><p className="eyebrow mb-5">Certifications &amp; courses</p><ul className="space-y-4"><li><p className="font-medium">ServiceNow University Virtual Internship Program (FY26 Cohort 4)</p><p className="mt-1 text-sm text-muted">ServiceNow · May 2026</p></li><li><p className="font-medium">The Bits and Bytes of Computer Networking</p><p className="mt-1 text-sm text-muted">Google / Coursera · Jan 2024</p></li></ul></Reveal>
        </div>
      </Container>
    </section>
  );
}

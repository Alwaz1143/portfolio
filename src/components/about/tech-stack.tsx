import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";

const categories = [
  { name: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java"] },
  { name: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "Express.js", "FastAPI"] },
  { name: "Databases & ORM", items: ["PostgreSQL", "SQLite", "Redis", "Prisma ORM"] },
  { name: "Tools & Platforms", items: ["Git", "GitHub", "Linux"] },
];

export function TechStack() {
  return (
    <section className="section-space" id="stack">
      <Container>
        <Reveal className="mb-12 sm:mb-16"><p className="eyebrow mb-4">Tools of the trade / 03</p><h2 className="section-heading">A considered toolkit.</h2></Reveal>
        <div className="grid divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
          {categories.map((category, index) => (
            <Reveal className={`py-6 sm:px-5 sm:first:pl-0 ${index < 2 ? "lg:border-r lg:border-border" : ""}`} delay={index * 0.04} key={category.name}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-wider text-muted">{category.name}</h3>
              <p className="text-sm leading-7 text-subtle">{category.items.join(" · ")}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

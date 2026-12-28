import type { Project } from "@/lib/projects";

type ProjectReadmeProps = { project: Project };

export function ProjectReadme({ project }: ProjectReadmeProps) {
  const readme = project.readme;

  if (!readme) return null;

  return (
    <div className="mt-20 border-t border-border pt-16 sm:mt-28 sm:pt-24">
      {readme.featureGroups && (
        <section>
          <p className="eyebrow mb-4">Capabilities</p>
          <h2 className="section-heading text-3xl sm:text-4xl">Features</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {readme.featureGroups.map((group) => (
              <article className="rounded-[var(--radius-lg)] border border-border bg-surface/60 p-6 sm:p-8" key={group.title}>
                <h3 className="text-xl font-medium tracking-tight">{group.title}</h3>
                <ul className="mt-6 space-y-4">
                  {group.items.map((item) => (
                    <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}

      {readme.stack && (
        <section className="mt-20 sm:mt-28">
          <p className="eyebrow mb-4">Under the hood</p>
          <h2 className="section-heading text-3xl sm:text-4xl">Tech stack</h2>
          <div className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-border">
            <div className="grid grid-cols-[minmax(9rem,0.35fr)_1fr] border-b border-border bg-surface px-4 py-3 text-xs font-mono uppercase tracking-[0.12em] text-subtle sm:px-6">
              <span>Layer</span>
              <span>Stack</span>
            </div>
            {readme.stack.map((row) => (
              <div className="grid grid-cols-[minmax(9rem,0.35fr)_1fr] gap-4 border-b border-border px-4 py-4 text-sm last:border-b-0 sm:px-6" key={row.layer}>
                <span className="text-foreground">{row.layer}</span>
                <span className="leading-6 text-muted">{row.technologies}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {readme.architecture && (
        <section className="mt-20 sm:mt-28">
          <p className="eyebrow mb-4">How it is organized</p>
          <h2 className="section-heading text-3xl sm:text-4xl">Architecture</h2>
          <pre className="mt-8 overflow-x-auto rounded-[var(--radius-lg)] border border-border bg-[#070a10] p-5 font-mono text-xs leading-6 text-muted sm:p-7 sm:text-sm">
            <code>{readme.architecture}</code>
          </pre>
        </section>
      )}

      {readme.setupSections && (
        <section className="mt-20 sm:mt-28">
          <p className="eyebrow mb-4">Getting started</p>
          <h2 className="section-heading text-3xl sm:text-4xl">Local setup</h2>
          <div className="mt-10 space-y-5">
            {readme.setupSections.map((section, index) => (
              <article className="rounded-[var(--radius-lg)] border border-border bg-surface/40 p-6 sm:p-8" key={section.title}>
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-medium tracking-tight">{section.title}</h3>
                    {section.body && <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{section.body}</p>}
                    {section.steps && (
                      <ol className="mt-5 space-y-3 text-sm leading-6 text-muted">
                        {section.steps.map((step) => (
                          <li className="flex gap-3" key={step}>
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/80" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                    {section.code && (
                      <pre className="mt-5 overflow-x-auto rounded-[var(--radius-md)] border border-border bg-[#070a10] p-4 font-mono text-xs leading-6 text-muted">
                        <code>{section.code}</code>
                      </pre>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {readme.scripts && (
        <section className="mt-20 sm:mt-28">
          <p className="eyebrow mb-4">Command reference</p>
          <h2 className="section-heading text-3xl sm:text-4xl">Scripts</h2>
          <div className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-border">
            {readme.scripts.map((script) => (
              <div className="grid gap-2 border-b border-border px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(12rem,0.4fr)_1fr] sm:gap-6 sm:px-6" key={script.command}>
                <code className="font-mono text-xs text-accent">{script.command}</code>
                <span className="text-sm leading-6 text-muted">{script.purpose}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {readme.deployment && (
        <section className="mt-20 sm:mt-28">
          <p className="eyebrow mb-4">Shipping</p>
          <h2 className="section-heading text-3xl sm:text-4xl">Deployment</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {readme.deployment.map((item) => (
              <article className="rounded-[var(--radius-lg)] border border-border bg-surface/40 p-6 sm:p-8" key={item.title}>
                <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
                {item.code && (
                  <pre className="mt-5 overflow-x-auto rounded-[var(--radius-md)] border border-border bg-[#070a10] p-4 font-mono text-xs leading-6 text-muted">
                    <code>{item.code}</code>
                  </pre>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

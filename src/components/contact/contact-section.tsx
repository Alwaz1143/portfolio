import { ArrowUpRight, Coffee, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/layout/social-icons";

const contactLinks = [
  { label: "Email", value: "alwaz.hussain1143@gmail.com", href: "mailto:alwaz.hussain1143@gmail.com", icon: Mail },
  { label: "Phone", value: "+91 9893016340", href: "tel:+919893016340", icon: Phone },
  { label: "LinkedIn", value: "linkedin.com/in/alwaz04", href: "https://www.linkedin.com/in/alwaz04", icon: LinkedInIcon },
  { label: "GitHub", value: "github.com/Alwaz1143", href: "https://github.com/Alwaz1143", icon: GitHubIcon },
  { label: "Buy Me a Chai", value: "buymeachai.in/alwaz", href: "https://www.buymeachai.in/alwaz", icon: Coffee },
];

export function ContactSection() {
  return (
    <section className="section-space border-t border-border bg-surface/30" id="contact">
      <Container>
        <Reveal className="mb-12"><p className="eyebrow mb-4">Start a conversation / 06</p><h2 className="section-heading">Have something in mind?</h2></Reveal>
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-border bg-border md:grid-cols-2">
          {[{ title: "Hiring me?", description: "Get in touch by email.", href: "mailto:alwaz.hussain1143@gmail.com?subject=Hiring%20inquiry" }, { title: "Building something?", description: "Let’s talk about your project.", href: "mailto:alwaz.hussain1143@gmail.com?subject=Project%20inquiry" }].map((item) => (
            <a className="group flex min-h-52 flex-col justify-between bg-background p-6 sm:p-8" href={item.href} key={item.title}>
              <ArrowUpRight aria-hidden="true" className="self-end text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={18} />
              <div><h3 className="text-xl font-medium tracking-tight">{item.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-muted">{item.description}</p></div>
            </a>
          ))}
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" id="contact-links">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            const isExternal = item.href.startsWith("https://");

            return (
              <a className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background/70 px-4 py-3.5 text-sm text-muted shadow-sm shadow-black/10 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface/70 hover:text-foreground hover:shadow-md hover:shadow-accent/5" href={item.href} key={item.label} rel={isExternal ? "noreferrer" : undefined} target={isExternal ? "_blank" : undefined}>
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/10 text-accent transition-colors group-hover:bg-accent/15"><Icon aria-hidden="true" className="size-[18px]" /></span>
                <span className="min-w-0"><span className="block text-xs text-subtle">{item.label}</span><span className="block truncate">{item.value}</span></span>
                {isExternal && <ArrowUpRight aria-hidden="true" className="ml-auto shrink-0 opacity-60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={14} />}
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

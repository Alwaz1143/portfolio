import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Container } from "@/components/layout/container";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 sm:py-10">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div><a className="text-lg font-semibold tracking-[-0.08em]" href="#top">ALWAZ<span className="text-accent">.</span></a><p className="mt-2 text-sm text-muted">[Add a short closing statement.]</p></div>
          <div className="flex items-center gap-5 text-sm text-muted"><a className="inline-flex items-center gap-1 hover:text-foreground" href="#contact-links">Socials <ArrowUpRight aria-hidden="true" size={14} /></a><a className="inline-flex items-center gap-1 hover:text-foreground" href="#top">Back to top <ArrowUp aria-hidden="true" size={14} /></a></div>
        </div>
        <div className="mt-8 border-t border-border pt-5 font-mono text-[0.65rem] uppercase tracking-wider text-subtle">© 2026 Alwaz. All rights reserved.</div>
      </Container>
    </footer>
  );
}

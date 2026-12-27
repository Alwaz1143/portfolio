import { ArrowUp, Coffee, Mail } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/layout/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 sm:py-10">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div><a className="text-lg font-semibold tracking-[-0.08em]" href="#top">ALWAZ<span className="text-accent">.</span></a><p className="mt-2 text-sm text-muted">Secure, useful digital products.</p></div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
            <a aria-label="Email Alwaz" className="hover:text-foreground" href="mailto:alwaz.hussain1143@gmail.com"><Mail aria-hidden="true" size={17} /></a>
            <a aria-label="LinkedIn profile" className="hover:text-foreground" href="https://www.linkedin.com/in/alwaz04" rel="noreferrer" target="_blank"><LinkedInIcon className="size-[17px]" /></a>
            <a aria-label="GitHub profile" className="hover:text-foreground" href="https://github.com/Alwaz1143" rel="noreferrer" target="_blank"><GitHubIcon className="size-[17px]" /></a>
            <a aria-label="Buy me a chai" className="hover:text-foreground" href="https://www.buymeachai.in/alwaz" rel="noreferrer" target="_blank"><Coffee aria-hidden="true" size={17} /></a>
            <a className="inline-flex items-center gap-1 hover:text-foreground" href="#top">Back to top <ArrowUp aria-hidden="true" size={14} /></a>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-5 font-mono text-[0.65rem] uppercase tracking-wider text-subtle">© 2026 Alwaz. All rights reserved.</div>
      </Container>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Coffee, Download, Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GitHubIcon } from "@/components/layout/social-icons";

const links = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border bg-background/85 shadow-lg shadow-black/10 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
      <Container className="relative flex h-[4.5rem] items-center justify-between">
        <a aria-label="Alwaz home" className="text-lg font-semibold tracking-[-0.08em]" href="#top">
          ALWAZ<span className="text-accent">.</span>
        </a>
        <nav aria-label="Main navigation" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {links.map((link) => (
            <a className="text-sm text-muted transition-colors hover:text-foreground" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface/70 px-3 text-xs font-medium text-foreground transition hover:border-accent/50 hover:bg-surface" download href="/resume/Saiyed_Alwaz_Hussain.pdf">
            Resume <Download aria-hidden="true" size={14} />
          </a>
          <a aria-label="GitHub profile" className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface/70 px-3 text-xs font-medium text-foreground transition hover:border-accent/50 hover:bg-surface" href="https://github.com/Alwaz1143" rel="noreferrer" target="_blank">
            <GitHubIcon className="size-4" /> GitHub
          </a>
          <a className="inline-flex h-9 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 text-xs font-medium text-foreground transition hover:bg-accent/20" href="https://www.buymeachai.in/alwaz" rel="noreferrer" target="_blank">
            <Coffee aria-hidden="true" size={15} /> Buy me a chai
          </a>
        </div>
        <button
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="grid size-10 place-items-center rounded-full border border-border text-foreground md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-content flex-col">
            {links.map((link) => (
              <a className="border-b border-border py-3 text-sm text-muted" href={link.href} key={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="flex items-center gap-2 border-b border-border py-3 text-sm" download href="/resume/Saiyed_Alwaz_Hussain.pdf" onClick={() => setOpen(false)}>
              <Download aria-hidden="true" size={15} /> Resume
            </a>
            <a className="flex items-center gap-2 py-3 text-sm text-muted" href="https://github.com/Alwaz1143" rel="noreferrer" target="_blank" onClick={() => setOpen(false)}>
              <GitHubIcon className="size-4" /> GitHub
            </a>
            <a className="flex items-center gap-2 py-3 text-sm text-muted" href="https://www.buymeachai.in/alwaz" rel="noreferrer" target="_blank" onClick={() => setOpen(false)}>
              <Coffee aria-hidden="true" size={16} /> Buy me a chai
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

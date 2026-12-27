"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Container } from "@/components/layout/container";

const links = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <Container className="flex h-[4.5rem] items-center justify-between">
        <a aria-label="Alwaz home" className="text-lg font-semibold tracking-[-0.08em]" href="#top">
          ALWAZ<span className="text-accent">.</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a className="text-sm text-muted transition-colors hover:text-foreground" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <a className="inline-flex items-center gap-1 text-sm text-foreground" href="#resume">
            Resume <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </nav>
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
            <a className="py-3 text-sm" href="#resume" onClick={() => setOpen(false)}>Resume</a>
          </div>
        </nav>
      )}
    </header>
  );
}

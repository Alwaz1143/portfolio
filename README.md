# Alwaz Portfolio

A personal portfolio foundation for [alwaz.tech](https://alwaz.tech), built with the Next.js App Router, TypeScript, and Tailwind CSS. The homepage establishes the visual system and section architecture; personal content and project work remain placeholders until supplied.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful commands:

```bash
npm run lint
npm run typecheck
npm run build
```

## Structure

- `src/app/` — App Router layouts, homepage, and project case-study route.
- `src/components/` — focused feature sections and shared layout components.
- `src/lib/projects.ts` — typed local project content and case-study data source.
- `public/images/` and `public/icons/` — portfolio media and icon assets.

## Add portfolio content

1. Edit `src/lib/projects.ts` to add project summaries, metadata, slugs, and image paths. Place screenshots in `public/images/`.
2. Replace the bracketed placeholders in `src/components/hero/hero-section.tsx`, `src/components/about/`, `src/components/experience/`, and `src/components/contact/` with supplied personal content and links.
3. Add technology names in `src/components/about/tech-stack.tsx` and a resume asset/link in `src/components/layout/navbar.tsx`.

The hero’s right-hand panel is intentionally reserved for a future 3D experience and is not a simulated effect.

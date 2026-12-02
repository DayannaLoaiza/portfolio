# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build (SSG — pre-renders all HTML)
npm run start    # Start production server
npm run lint     # ESLint (flat config: core-web-vitals + typescript)
```

## Architecture

Portfolio web de Linda Loaiza (Full Stack Developer & Tech Lead). Next.js 16 App Router con SSG, TypeScript strict, React 19. Dark theme estilo terminal/GitHub.

Rutas:
- `/` — home single-page (`src/app/page.tsx`).
- `/proyectos/[slug]` — caso de estudio por proyecto (`src/app/proyectos/[slug]/page.tsx`), pre-renderizado con `generateStaticParams` y `dynamicParams = false`.
- `/proyectos` redirige a `/#projects` (`next.config.ts`).

### Principios de Desarrollo

- **SOLID, DRY, Clean Code** — cada componente tiene responsabilidad unica; los datos se inyectan via props, no se importan directamente en molecules/atoms
- **No Tailwind, no CSS-in-JS, no Framer Motion** — CSS puro con BEM es requisito explícito
- **No CMS** — contenido estatico en archivos TypeScript tipados (`src/data/`)
- **Server Components por defecto** — minimizar JS al cliente (< 100KB gzipped)

### Component Structure — Atomic Design

Componentes en `src/components/` con archivos `.css` BEM co-ubicados:

- **atoms/** — Badge, Button, Tag, SocialIcon, SectionTitle, StatusPill, JsonLd
- **molecules/** — ProjectRow, ProjectDrawer, ProjectMetrics, TechStack, Breadcrumb, ProjectNav, TerminalBlock, ExperienceEntry, CertCard, FeaturedCertCard, LogoChip, ConstellationStrip, TechMarquee, NavLinks, PhotoHex
- **organisms/** — HeroSection, ProjectsSection, SkillsSection, ExperienceSection, CertsSection, ContactSection, ProjectCaseStudy, Header, Sidebar, Footer

`src/app/page.tsx` compone todos los organisms en el portfolio single-page.

### CSS — BEM + Design Tokens

- **Nomenclatura BEM**: `.block__element--modifier`, estados con `.block.is-state`
- **Design tokens** centralizados en `src/styles/tokens.css` (colores, tipografia, spacing, shadows)
- **Orden de imports** en `layout.tsx`: reset → tokens → global → utilities → animations
- **Palette**: bg `#0D1117`, card `#161B22`, border `#30363D`, text `#E6EDF3`, accent `#00FFC8`, purple `#7B61FF`
- **Fuentes**: JetBrains Mono (mono) + Inter (sans) via `next/font` (self-hosted, zero CLS)
- **Animaciones**: CSS keyframes + IntersectionObserver, respeta `prefers-reduced-motion`

### Data Layer

Datos estaticos tipados en `src/data/` — projects, skills, experience, certifications, social. Para modificar contenido, editar directamente estos archivos.

- Cada proyecto lleva `seoTitle`, `summary` (meta description) y `caseStudy` (reto, solucion, rol, arquitectura, resultados y, opcional, `infrastructure`: la seccion "Infraestructura cloud y buenas prácticas", con servicios y practicas genericas, sin nombres de recursos del cliente). Un proyecto nuevo genera su pagina y su entrada en el sitemap automaticamente.
- `src/lib/site.ts` centraliza `SITE_URL`, nombre, `baseOpenGraph`/`baseTwitter` y `SITE_UPDATED_AT` (actualizarla al editar contenido: alimenta `dateModified` y el sitemap).
- `src/lib/projects.ts` — `getProjectBySlug`, `getAdjacentProjects`, `getProjectPath`, `stripHtml`.
- `CV_URL` y `CONTACT_EMAIL` viven en `src/data/social.ts`.

### Types

Interfaces en `src/types/` — Project, ProjectCaseStudy, ProjectInfrastructureItem, ProjectLink, ProjectMetric, ProjectStatus, Skill, SkillCategory, Experience, ExperienceBadge, ExperienceProjectLink, Certification, FeaturedCertification, SocialLink, TerminalLine.

### Client vs Server Components

Componentes con `'use client'`:
- **TerminalBlock** — animacion de typing (`useTypewriter` hook)
- **ExperienceEntry** — scroll reveal (`useInView` hook)
- **NavLinks** — estado de link activo
- **Sidebar** — indicador de seccion activa (IntersectionObserver)
- **ProjectsSection** — estado del drawer de proyectos
- **ConstellationStrip** — interaccion de la constelacion de skills

Todo lo demas es Server Component (zero JS al cliente).

### SEO

- Metadata global en `layout.tsx`; **cada pagina declara su `alternates.canonical`, `openGraph` y `twitter`**. Next fusiona la metadata de forma superficial: si el layout tuviera canonical, todas las subpaginas lo heredarian; si una pagina define `openGraph`, pierde las imagenes del layout (por eso se hace spread de `baseOpenGraph`).
- JSON-LD con tipos de `schema-dts` en `src/lib/structured-data.ts`, renderizado con el atomo `JsonLd` (escapa `<`). Layout: Person + WebSite (`@id`). Los empleos anteriores van en `Person.alumniOf` como `OrganizationRole`; las `responsibilities` de `experience.ts` solo viven ahí (no se muestran ni se pasan a `ExperienceEntry`). Home: ProfilePage + ItemList. Proyecto: CreativeWork + BreadcrumbList.
- Sitemap y robots.txt generados en `src/app/sitemap.ts` y `src/app/robots.ts` desde los datos.
- HTML semantico: `<section aria-labelledby>`, `<article>`, `<time datetime>`, skip-to-content link.
- Heading hierarchy: un solo `<h1>` por pagina, `<h2>` por seccion, `<h3>` en cards.
- Todo el contenido visible y los aria-labels en espanol (`lang="es"`).

### Path Alias

`@/*` → `./src/*` (tsconfig.json).

## Verificacion

- `npm run build` debe completar sin errores
- `view-source:` debe mostrar todo el contenido pre-renderizado (no depender de JS)
- Responsive: 320px, 768px, 1024px, 1440px
- `prefers-reduced-motion` debe desactivar animaciones
- Lighthouse target: 95+ en Performance, Accessibility, SEO, Best Practices

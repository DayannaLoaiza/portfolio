# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build (SSG — pre-renders all HTML)
npm run start    # Start production server
npm run lint     # ESLint (flat config: core-web-vitals + typescript)
npm run indexnow # Avisa a IndexNow (Bing…) las URLs del sitemap en producción; a mano tras cada deploy con cambios
```

## Architecture

Portfolio web de Linda Loaiza (Full Stack Developer & Tech Lead). Next.js 16 App Router con SSG, TypeScript strict, React 19. Tema oscuro azul del diseño L (canvas de diseño, ronda 5): barra lateral, consola, constelación de skills, experiencia por carriles de sector y casos de estudio tematizados por sector.

Sitio bilingüe (español por defecto, inglés). Rutas públicas:
- `/` y `/en` — home single-page (`src/app/[lang]/page.tsx`).
- `/proyectos/[slug]` y `/en/projects/[slug]` — caso de estudio (`src/app/[lang]/projects/[slug]/page.tsx`), con slug traducido por idioma, `generateStaticParams` y `dynamicParams = false`.
- `/proyectos` → `/#projects` y `/en/projects` → `/en#projects` (307).
- `src/app/global-not-found.tsx` — 404 bilingüe para URLs sin ruta (`experimental.globalNotFound`).

### i18n

- **Estructura**: un solo árbol `app/[lang]` (root layout con `<html lang>`). El idioma por defecto (`es`) va **sin prefijo** para conservar las URLs indexadas: `next.config.ts` hace rewrite `/` → `/es` y `/proyectos/:slug` → `/es/projects/:slug`, y redirige 308 `/es/...` a la URL sin prefijo para evitar duplicados. Todo sale de `src/i18n/routing.ts`; verificado con `next start` (sin bucles).
- **`src/i18n/`**: `config.ts` (`LOCALES`, `DEFAULT_LOCALE`, `X_DEFAULT_LOCALE = "en"`, `LOCALE_META`; sin imports porque lo carga `next.config.ts`), `routing.ts` (`homePath`, `projectPath`, `getAlternates`, `getLanguageLinks`, reglas de rewrites/redirects), `localize.ts` (`localize`, `formatMessage` con `{variables}`), `dictionaries/{es,en}.ts` (textos de interfaz tipados con `Dictionary`) y `get-dictionary.ts` (solo servidor).
- **Datos**: los textos de `src/data/` llevan `{ es, en }` lado a lado (`Localized<T>`); un `string` simple es igual en todos los idiomas (`Text`). Los resolvers de `src/lib/projects.ts` y `src/lib/content.ts` devuelven los tipos de vista ya resueltos a un idioma. `id` de un proyecto es la clave estable entre idiomas; `slug` es por idioma.
- **Componentes**: ningún componente importa diccionarios; la página resuelve textos y datos y los pasa por props. Los Client Components reciben strings ya interpolados (así el bundle no lleva los dos idiomas). El selector `LanguageSwitcher` enlaza la misma página en el otro idioma con `<a hrefLang lang>` (no `<Link>`, para recargar `<html lang>`).
- **SEO**: cada página declara `alternates: getAlternates(...)` (canonical propio + hreflang `es`/`en`/`x-default`); `baseOpenGraph(locale)` da `og:locale` y `og:locale:alternate`; el sitemap lista cada URL con todas sus alternativas. Sin redirección automática por idioma (pauta de Google).
- **CV**: `CV_URLS` por idioma en `src/data/social.ts`. Si el PDF en inglés (`/files/Linda-Loaiza-CV-EN.pdf`) no existe, `src/lib/cv.ts` enlaza el español con "Download CV (Spanish)".
- **Agregar un idioma**: sumarlo a `LOCALES`/`LOCALE_META`, crear su diccionario y completar los `Localized` que `tsc` marque.
- **Traducción al inglés**: inglés de EE. UU., voz activa, coma serial, `80%` sin espacio; traducción fiel (sin agregar cifras ni cambiar alcance). Títulos SEO ≤ 60 caracteres y summaries ≤ 160. Glosario: presupuesto de obra → construction budget; medición de cantidades → quantity takeoff; APU → unit price analysis; incidencias → issues; especialidades → disciplines; planos → drawings; fichas técnicas → data sheets; memorias de cálculo → calculation reports; conciliación → reconciliation; corrida → run; lote → batch; bitácora de rechazos → rejection log; modelo de homologación → standardization model; ambiente → environment; identidad administrada → managed identity; Diplomado → Diploma program; roles Contratista/Entidades/Obras → Contractor/Entities/Job Sites.

### Principios de Desarrollo

- **SOLID, DRY, Clean Code** — cada componente tiene responsabilidad unica; los datos se inyectan via props, no se importan directamente en molecules/atoms
- **No Tailwind, no CSS-in-JS, no Framer Motion** — CSS puro con BEM es requisito explícito
- **No CMS** — contenido estatico en archivos TypeScript tipados (`src/data/`)
- **Server Components por defecto** — minimizar JS al cliente (< 100KB gzipped)

### Component Structure — Atomic Design

Componentes en `src/components/` con archivos `.css` BEM co-ubicados:

- **atoms/** — Badge, Button, Tag, SocialIcon (también exporta `SocialGlyph`), SectionTitle (`size="sm"` en el caso), StatusPill, JsonLd, RichText (segmentos con resaltado), CertCorners
- **molecules/** — ProjectRow, ProjectDrawer (riel de cifras + ficha), ProjectMetrics (`rail` | `display`, conteo solo CSS), TechStack (`chips` | `grid` | `tiles`), Breadcrumb, ProjectNav, TerminalBlock, ExperienceEntry, ExperienceLaneGraph, CertCard, FeaturedCertCard, LogoChip, ConstellationStrip, TechMarquee, NavLinks, PhotoHex, LanguageSwitcher, CaseHeader, CaseToc, CaseCta, ResultsComparison, CaseFigure, ChatMessage (texto de la respuesta: párrafos, listas y solo enlaces del sitio o `mailto:`, nunca HTML)
- **organisms/** — HeroSection, ProjectsSection, SkillsSection, ExperienceSection, CertsSection, ContactSection, ProjectCaseStudy (+ `case-sections.ts`: una sola lista de secciones para encabezados, índice y barra), Header, Sidebar (recibe `sections` por props: home o caso), Footer, NotFoundView, ChatWidget (botón flotante; carga ChatPanel con `next/dynamic` al abrirlo), ChatPanel (`<dialog>` modal nativo)

`src/app/[lang]/page.tsx` compone todos los organisms en el portfolio single-page.

### CSS — BEM + Design Tokens

- **Nomenclatura BEM**: `.block__element--modifier`, estados con `.block.is-state`
- **Design tokens** centralizados en `src/styles/tokens.css` (colores, tipografia, spacing, shadows)
- **Orden de imports** en `[lang]/layout.tsx` y `global-not-found.tsx`: reset → tokens → global → utilities → animations
- **Palette (diseño L)**: bg `#123552`, barra `#0F2D47`, superficie `#17406A`, pozo `#0D2740`, border `#2B5682`, text `#EAF2FB`, muted `#A9C4E0` (7:1), rest `#6D8FB5` (solo texto grande/decorativo), accent `#5EEAD4`, purple `#A78BFA`. Colores de sector `--sector-{construction|consulting|logistics|finance|it}` (r,g,b): solo en la experiencia y en los casos de estudio (la home es multisector).
- **Colores de los datos**: `src/data/` conserva los colores de marca anteriores; `src/lib/theme-colors.ts` (`toThemeColor`, `toThemeRgb`) los traduce a la paleta L con contraste ≥3:1 en cifras grandes. No cambiar los datos para recolorear.
- **Fuentes**: IBM Plex Mono (mono) + Inter Tight (sans) via `next/font` (self-hosted, zero CLS), declaradas una vez en `src/styles/fonts.ts` (variables `--font-plex-mono`/`--font-inter-tight`, que `tokens.css` expone como `--font-mono`/`--font-sans`)
- **Utilidades**: `.u-container` (ancho de contenido 1180px + margen lateral), `.u-sweep-text`/`.u-sweep-host` (barrido de color, `@property --sweep-pct` en animations.css)
- **Animaciones**: CSS keyframes + IntersectionObserver, respeta `prefers-reduced-motion`

### Data Layer

Datos estaticos tipados en `src/data/` — projects, skills, experience, certifications, social. Para modificar contenido, editar directamente estos archivos (siempre las dos versiones, `es` y `en`).

- Cada proyecto lleva `seoTitle`, `summary` (meta description) y `caseStudy` (reto, solucion, rol, arquitectura, resultados y, opcional, `infrastructure`: la seccion "Infraestructura cloud y buenas prácticas", con servicios y practicas genericas, sin nombres de recursos del cliente; y opcional `comparison`: antes/despues que ya aparece escrito en un resultado, para la grafica decorativa de Resultados; y opcional `figure`: figura propia del hero). Un proyecto nuevo genera su pagina y su entrada en el sitemap automaticamente.
- El desarrollo asistido por IA solo se dio en Amarilo: insignia `IA`/`AI` (variante `ai`) en esa experiencia, un bullet en `responsibilities` de Visor BIM (con SDD) y Plataforma Presupuestos (sin SDD), y los skills `Spec-Driven Dev` y `AI` con íconos genéricos. Sin marcas de herramientas (decisión de la dueña). Las insignias de la experiencia también salen en el `.md` de la home.
- Cada experiencia lleva `sectorKey` (clave no visible del sector). El sector de un proyecto sale de la experiencia que lo enlaza en `projectIds` (`getProjectSector` en `src/lib/content.ts`): define el color del caso y su figura generica (`CaseFigure`).
- Cada caso puede llevar su figura propia en `caseStudy.figure` (`variant` + rotulos con las mismas palabras de su texto, `es`/`en`); sin ella usa la figura generica de su sector, sin textos. Variantes: `bim-layers` (Visor BIM), `budget-flow` (Presupuestos, con reticula de hoja de calculo), `identity-roles` (Cloud & Auth, sin reticula), `atomic-layers` (Design System, con el encuadre de Visor BIM), `run-trace` (Migración ETL, con matriz de puntos), `offset-cycle` (CO₂ Offset, con curvas de nivel) y `route-perspective` (Geo Normalizer: plano en perspectiva con pines de pie, encuadre de esquinas en el color del sector y fondo de manzanas).
- `src/lib/site.ts` centraliza `SITE_URL`, nombre, `HOME_TITLE`, `baseOpenGraph(locale)`/`baseTwitter` y `SITE_UPDATED_AT` (actualizarla al editar contenido: alimenta `dateModified` y el sitemap).
- `src/lib/projects.ts` — `getProjects`, `getProjectBySlug`, `getProjectById`, `getProjectPathResolver`, `getAdjacentProjects`, `toProjectSummary`, `stripHtml` (todas por idioma).
- `src/lib/content.ts` — experiencia (periodo con los meses del diccionario), certificaciones, terminal, nav y textos del 404.
- `CV_URLS` y `CONTACT_EMAIL` viven en `src/data/social.ts`.

### Types

Interfaces en `src/types/` — Project, ProjectSummary, ProjectCaseStudy, ProjectInfrastructureItem, ProjectComparison, Sector, SectorKey, ProjectLink, ProjectMetric, ProjectStatus, Skill, SkillCategory, Experience, ExperienceEntryData, ExperienceBadge, ExperienceProjectLink, Certification, FeaturedCertification, SocialLink, TerminalLine, NavLink, NotFoundMessage. Fuentes localizadas: `*Source` (ProjectSource, ExperienceSource, CertificationSource…). i18n: `Locale`, `Localized<T>`, `Text`, `Dictionary` (`src/types/i18n.ts`). `Crawler` vive junto a su lista en `src/lib/crawlers.ts`. Chat: `ChatMessage`, `ChatErrorCode` (`src/types/chat.ts`).

### Client vs Server Components

Componentes con `'use client'`:
- **TerminalBlock** — animacion de typing (`useTypewriter` hook)
- **ExperienceEntry** — scroll reveal (`useInView` hook); el grafico de carriles es un Server Component que recibe como prop
- **NavLinks** — estado de link activo
- **Sidebar** — indicador de seccion activa (`useActiveSection`)
- **CaseToc** — indice del caso de estudio con la seccion activa (`useActiveSection`)
- **ChatWidget** / **ChatPanel** — chat con IA (`useChatStream`); el panel se descarga solo al abrirlo
- **ProjectsSection** — estado del drawer de proyectos
- **ConstellationStrip** — interaccion de la constelacion de skills

Todo lo demas es Server Component (zero JS al cliente).

### SEO

- Metadata por idioma en `[lang]/layout.tsx`; **cada pagina declara sus `alternates` (canonical + hreflang), `openGraph` y `twitter`**. Next fusiona la metadata de forma superficial: si el layout tuviera canonical, todas las subpaginas lo heredarian; si una pagina define `openGraph`, pierde las imagenes del layout (por eso se hace spread de `baseOpenGraph`).
- JSON-LD con tipos de `schema-dts` en `src/lib/structured-data.ts`, renderizado con el atomo `JsonLd` (escapa `<`). Layout: Person + WebSite (`@id` unico para todos los idiomas, textos localizados). Los empleos anteriores van en `Person.alumniOf` como `OrganizationRole`; las `responsibilities` de `experience.ts` no se muestran ni se pasan a `ExperienceEntry`: solo viven ahí y en el contexto del chat con IA. Home: ProfilePage + ItemList (`@id` por idioma). Proyecto: CreativeWork (con `workTranslation`/`translationOfWork`) + BreadcrumbList.
- Sitemap (con `alternates.languages` por URL) y robots.txt generados en `src/app/sitemap.ts` y `src/app/robots.ts` desde los datos.
- HTML semantico: `<section aria-labelledby>`, `<article>`, `<time datetime>`, skip-to-content link.
- Heading hierarchy: un solo `<h1>` por pagina, `<h2>` por seccion, `<h3>` en cards.
- Todo el contenido visible y los aria-labels localizados (`<html lang>` del idioma); ningun texto de interfaz escrito directamente en los componentes.

### Visibilidad en buscadores con IA

Para ChatGPT, Claude, Gemini, Perplexity y Copilot no hace falta nada especial más allá del SEO (Google lo dice explícitamente). Lo que sigue facilita la lectura a los agentes:
- **robots.txt** (`src/app/robots.ts`): grupo `*` + un grupo explícito con `AI_CRAWLERS` (`src/lib/crawlers.ts`, única lista: token, proveedor y propósito `search`/`user`/`training`, con enlace a la documentación de cada uno). Se permite también el entrenamiento (decisión de la dueña). Un bot con grupo propio **ignora** el grupo `*`: cualquier `disallow` nuevo en `*` hay que repetirlo en el grupo de IA.
- **Versión Markdown de cada página**: la URL pública + `.md` (`/proyectos/visor-bim.md`; las homes son `/index.md` y `/en/index.md`), o la misma URL con `Accept: text/markdown`. La sirven Route Handlers estáticos (`app/[lang]/md/route.ts`, `app/[lang]/md/projects/[slug]/route.ts`) a través de los rewrites de `src/i18n/routing.ts` (`toMarkdownPath`, `getMarkdownRewrites`, `getMarkdownHeaders`, que pone `Vary: Accept`). El contenido sale de `src/lib/markdown.ts` con los mismos resolvers y textos que la interfaz (`dict.markdown` para las etiquetas propias) y muestra solo lo visible en las páginas o en su meta description (sin `responsibilities` de la experiencia ni textos que solo están en el JSON-LD; el correo va como enlace `mailto:`, igual que en la interfaz). Las respuestas llevan `Link: <html>; rel="canonical"` (`src/lib/text-response.ts`). `getAlternates` añade `<link rel="alternate" type="text/markdown">`. Los `.md` no van en el sitemap.
- **`/llms.txt`** (`src/app/llms.txt/route.ts`, `getLlmsTxt`): índice con formato llmstxt.org, generado de los datos (un proyecto nuevo aparece solo). Es especulativo: ningún proveedor confirma que lo lea.
- **IndexNow**: clave pública en `public/<32 hex>.txt` (un solo archivo; el script la encuentra solo) y `scripts/indexnow.mjs`.

### Chat con IA

Botón flotante en la home y los casos (`ChatWidget` en `[lang]/layout.tsx`) para preguntar sobre el contenido del sitio, incluidas preguntas abiertas (resúmenes, comparaciones, encaje con un rol). Proveedor: **Cloudflare Workers AI, plan gratis** (10.000 neuronas/día; al pasarse falla sin cobrar; no entrena ni guarda los datos). Se eligió frente a Gemini gratis (prohíbe atender usuarios del EEE/UK/CH y usa los datos para entrenar), OpenAI (solo regala tokens si se comparten los datos para entrenar) y Claude API (sin plan gratis; Haiku 5.5 sería la mejora de calidad por unos $5 prepagados).
- **Flujo**: `useChatStream` → `POST /api/chat` (`src/app/api/chat/route.ts`: mismo origen, validación de `src/lib/chat/validate.ts`, historial de 6 turnos con roles alternados) → `streamChat` (`src/lib/chat/provider.ts`: endpoint compatible con OpenAI, `stream: true`, ignora `reasoning_content`) → texto plano en streaming. Errores al panel solo como `quota` / `unavailable`. **No registrar el contenido** de preguntas ni respuestas (solo códigos de estado).
- **Contexto** (`src/lib/chat/context.ts`, sin RAG: cabe entero, ~12k tokens por idioma): hechos calculados (`facts.ts`: conteos por tecnología, empresas, credenciales; los años y el total de proyectos se citan de la página, no se calculan), lista de páginas enlazables, el Markdown de la home y de cada caso con `getHomeMarkdown`/`getProjectMarkdown` en modo `{ links: "html" }` y las `responsibilities` de la experiencia. Las reglas del modelo están en `prompt.ts` (en inglés; responde en el idioma del visitante). Un proyecto nuevo entra solo.
- **Configuración** (`src/lib/chat/config.ts`, `.env.example`): `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_AI_API_TOKEN` (permisos Workers AI Read/Edit, nunca `NEXT_PUBLIC_`); opcionales `CHAT_MODEL` (por defecto `@cf/google/gemma-4-26b-a4b-it`), `CHAT_BASE_URL` y `CHAT_ENABLED=false`. Sin credenciales el widget no se renderiza; como el layout es estático, cambiar estas variables pide un nuevo deploy. Límites compartidos cliente/servidor en `src/lib/chat/limits.ts`.
- **Seguridad**: cuenta de Cloudflare en Workers Free sin método de pago; regla de rate limit del firewall de Vercel sobre `/api/chat` (Hobby permite 1); `robots.ts` hace `disallow: /api/` en los dos grupos. `next.config.ts` incluye `public/files` en la función del chat porque `getCvLink` comprueba el PDF en tiempo de ejecución.
- **Razonamiento** (`provider.ts`): Gemma 4 razona por defecto y se deja encendido a propósito (`chat_template_kwargs.enable_thinking: true`, solo para modelos `@cf/`) por la calidad en preguntas abiertas. El razonamiento llega en `reasoning_content` (se ignora, nunca se muestra ni se reenvía en el historial) y **cuenta como tokens de salida**: por eso `max_completion_tokens: 4096` (con 800 el razonamiento lo agotaba y la respuesta llegaba vacía). Muestreo recomendado por Google: `temperature: 1.0`, `top_p: 0.95`. Timeouts: 110 s hacia el proveedor y `maxDuration = 120` (Hobby con Fluid compute permite 300). El panel muestra "Pensando…" hasta el primer fragmento de texto.
- **Registro** (solo números y códigos): `[chat] neuronas=… tokens_salida=… finish=…` por respuesta (`stream_options.include_usage`), `[chat] Respuesta sin texto (finish_reason=…)` si no llegó texto y el estado y código de error del proveedor. Un 429 con código `3036` (cuota diaria) → `quota`; otros 429 (`3040`, saturación) → `unavailable`.
- **Cambiar de proveedor**: otra implementación de `streamChat` con la misma firma (para Claude, con el SDK oficial `@anthropic-ai/sdk`, no el endpoint compatible con OpenAI).

### Path Alias

`@/*` → `./src/*` (tsconfig.json).

## Verificacion

- `npm run build` debe completar sin errores (lista `/es`, `/en`, 7 casos de estudio por idioma, sus versiones `md` y `/llms.txt`)
- Con `npm run start`: `/es` → 308 `/`, `/es/projects/x` → 308 `/proyectos/x`, URLs desconocidas → 404 bilingüe
- `view-source:` debe mostrar todo el contenido pre-renderizado (no depender de JS)
- `/index.md`, `/en/index.md`, `/proyectos/<slug>.md` y la home o un caso con `Accept: text/markdown` → 200 `text/markdown` con `Link rel="canonical"`; sin el header → HTML. `/llms.txt` → 200 `text/plain`
- Chat (con `.env.local`, o `CHAT_BASE_URL` apuntando a un mock compatible con OpenAI): `/api/chat` figura como dinámica (ƒ); POST válido → texto en streaming; `Origin` ajeno → 403; pregunta de más de 500 caracteres, rol `system` o `locale` desconocido → 400; GET → 405; 429 del proveedor → `{"error":"quota"}`. Sin credenciales no hay botón en el HTML. Probar preguntas de conteo, abiertas, fuera de tema y de datos ausentes (salario, inglés) en es y en
- Responsive: 320px, 768px, 1024px, 1440px
- `prefers-reduced-motion` debe desactivar animaciones
- Lighthouse target: 95+ en Performance, Accessibility, SEO, Best Practices

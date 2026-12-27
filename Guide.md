# Portfolio Website — Guide

Personal portfolio for **Jhaycee Anthony P. Acain**. It is a single-page Next.js site (Home, Work, About) with a desktop sidebar, a mobile menu, light/dark theme, and all copy stored in one content file.

This is **not** a multi-page site. There is one route (`/`). Navigation jumps between `#home`, `#work`, and `#about` on that page.

Keep this file in sync when source code, content, assets, scripts, or deploy setup change.

For demo JavaScript changes, keep each working file in `Demo/` byte-for-byte identical to its served copy in `public/demo/`. The POS files map from `Demo/POS Sysyem template/` to `public/demo/pos/`. Run `npm run lint` on both copies. Test theme changes, generator-to-scope updates, scope stop/resume and a POS checkout in a fresh browser profile.

---

## Tech stack

| Piece | Version / role |
| --- | --- |
| Next.js (App Router) | `^16.3.4` |
| React | `19.2.8` |
| TypeScript | `^5` (strict) |
| Tailwind CSS | `^4` via `@tailwindcss/postcss` |
| three.js + Vanta.js NET | Animated full-page background (`vanta`, `three`) |
| Fonts | Google fonts **Syne** (display) and **Outfit** (body), loaded in `app/layout.tsx` |
| Mermaid | `mermaid` ^13.0.0 renders SVG at build time on the server. Visitors download no Mermaid JavaScript. |
| Hosting target | Vercel (Next.js default) |

**Node.js:** Next.js 16 needs **Node 20.9+**. Check with `node -v`.

There is **no database and no auth**. Copy lives in `content/site.ts`. Chat send posts from the browser to **Web3Forms** (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` / Vercel). Web3Forms free keys only accept client-side submits.

---

## How the site works

1. The browser requests `/`.
2. Next.js renders `app/layout.tsx` (shell: fonts, theme script, skip link, chrome).
3. `app/page.tsx` fills the main column with three sections.
4. All names, bios, jobs, and project text come from `content/site.ts`.
5. Client components handle theme, the mobile drawer, and which section is active.
6. Nav links do **not** change routes. They scroll to an element `id` and update the URL hash (`#work`).

---

## Flowcharts

### Request and render

```mermaid
flowchart TD
  A[Browser: localhost:3000 or Vercel URL] --> B[Next.js App Router]
  B --> C[app/layout.tsx]
  C --> VB[VantaBackground NET canvas]
  C --> D[Theme init script before paint]
  C --> E[Skip to content link]
  C --> F[SiteChrome]
  F --> G[Sidebar desktop]
  F --> H[MobileNav phone/tablet]
  F --> I[ThemeToggle desktop]
  F --> Chat[ContactChat bottom-right]
  F --> J[main#content]
  J --> K[app/page.tsx]
  K --> L[HomeSection #home]
  K --> M[WorkSection #work]
  K --> N[AboutSection #about]
  L & M & N --> O[content/site.ts]
  M --> P[FeaturedProject + CaseStudy grid + ExperienceList]
```

### Component tree

```mermaid
flowchart TB
  Layout["app/layout.tsx — Server"]
  Chrome["SiteChrome — Client"]
  Page["app/page.tsx — Server"]
  Layout --> Chrome
  Chrome --> Sidebar
  Chrome --> MobileNav
  Chrome --> ThemeToggle
  Chrome --> ContactChat
  ContactChat --> Web3Forms
  Chrome --> Page
  Sidebar --> Photo1[ProfilePhoto rail]
  Sidebar --> Wordmark
  Sidebar --> NavLinks
  Sidebar --> Resume1[ResumeLink]
  MobileNav --> Photo2[ProfilePhoto header]
  MobileNav --> NavLinks
  MobileNav --> ThemeToggle
  MobileNav --> Resume2[ResumeLink]
  Page --> HomeSection
  Page --> WorkSection
  Page --> AboutSection
  HomeSection --> Resume3[ResumeLink]
  HomeSection --> Reveal
  WorkSection --> SectionHeader
  WorkSection --> FeaturedProject
  WorkSection --> CaseStudy
  WorkSection --> AutomationCard
  FeaturedProject --> DetailsDisclosure
  FeaturedProject --> BoardRow
  BoardRow --> BoardCard
  BoardCard --> ViewerDialog
  AutomationCard --> MermaidDiagram
  MermaidDiagram --> DiagramViewer
  DiagramViewer --> ViewerDialog
  AutomationCard --> ExpandableCard
  CaseStudy --> DetailsDisclosure
  WorkSection --> ExperienceList
  AboutSection --> SectionHeader
  AboutSection --> Photo3[ProfilePhoto about]
  AboutSection --> Resume4[ResumeLink]
```

`"use client"` means that file (and anything it imports that needs the browser) runs in the browser. Sections like `HomeSection`, `WorkSection`, `CaseStudy`, and `FeaturedProject` stay **Server Components**: they only display data. Client pieces are small leaves: `Reveal` (scroll fade-in), `DetailsDisclosure` and `ExpandableCard` (open/close state), `DiagramViewer` (full-size diagram dialog), `BoardCard` (board column and its dialog), and the chrome.

### Content to UI

```mermaid
flowchart LR
  S[content/site.ts]
  S --> site[site name, role, email, lastUpdated, url, resume, portrait]
  S --> nav[nav labels + section ids]
  S --> home[home availability, headline, metrics, highlights]
  S --> featured[featuredStudy]
  S --> cases[caseStudies]
  S --> exp[experience]
  S --> about[bio, facts, education, awards, scholarships, presentations, skills]
  site --> Sidebar
  site --> AboutSection
  site --> Layout[app/layout.tsx metadata]
  nav --> NavLinks
  home --> HomeSection
  featured --> FeaturedProject
  cases --> CaseStudy
  cases -->|n8n projects| AutomationCard
  AutomationCard -->|diagram| MermaidDiagram
  exp --> ExperienceList
  about --> AboutSection
```

**Edit copy here first:** `content/site.ts`. You usually do not need to touch React files to change text.

### Navigation and active section

```mermaid
flowchart TD
  Click[User clicks Home / Work / About] --> Lock[navigateTo locks activeId]
  Lock --> Highlight[Accent bar moves immediately]
  Lock --> Scroll[scrollToSection pins heading to top]
  Scroll --> Hash[history.replaceState #id]
  Position[Scroll position picker] --> Active[activeId]
  Active --> Highlight
  Bottom[Near page bottom] --> Last[Force active = about]
```

`useActiveSection` sets the clicked section immediately, then ignores scroll-spy until the smooth scroll ends. After that it picks the last section whose top has crossed ~28% of the viewport. Near the bottom of the page it forces **About**. This avoids Home staying highlighted when you jump down to Work.

### Theme (no flash of wrong theme)

```mermaid
flowchart TD
  Load[Page load] --> Script["layout.tsx Script beforeInteractive"]
  Script --> LS[Read localStorage key theme]
  LS --> Class[html.light or html.dark]
  Class --> CSS[app/globals.css variables]
  Toggle[ThemeToggle click] --> Apply[applyTheme]
  Apply --> Class
  Apply --> Notify[themechange event]
  Notify --> Buttons[Desktop and mobile theme buttons]
  Apply --> Store[localStorage.setItem]
```

Default is **dark** if nothing is stored. `suppressHydrationWarning` on `<html>` avoids a React warning when the script changes the class before hydration.

`ThemeToggle` fades the previous page over the new theme for 420 ms with the View Transitions API. Browsers without it use temporary `data-theme-fade` color transitions in `app/globals.css`. Reduced motion skips both paths.

### Local run vs production

```mermaid
flowchart LR
  subgraph local [Local]
    Dev["npm run dev → http://localhost:3000"]
    Build["npm run build"]
    Start["npm run start → localhost:3000 production mode"]
  end
  subgraph vercel [Vercel]
    Push[git push]
    CI[Vercel runs npm install + next build]
    CDN[Live URL]
  end
  Dev --> Edit[Edit files, hot reload]
  Build --> Start
  Push --> CI --> CDN
```

---

## File map: edit vs build vs ignore

### Edit these (your source)

| Path | What it is | When to edit |
| --- | --- | --- |
| `content/site.ts` | **All portfolio text and data** | Name, role, email, last-updated date, hero metrics, featured project, jobs, projects, awards, skills, nav labels |
| `app/page.tsx` | Page composition | Add/remove/reorder sections |
| `app/layout.tsx` | Root HTML, metadata (title, description, Open Graph + Twitter card using the LAB image, `metadataBase` from `site.url`), fonts, theme script, Vanta background | Title/description in Google, link previews, fonts |
| `app/globals.css` | Colors, fonts in Tailwind theme, skip-link, motion, `.reveal` scroll fade-in, `.accent-gradient-text` (hero headline) | Colors, accent, reduced-motion |
| `lib/ui.ts` | Shared button class strings (`buttonPrimary`, `buttonSecondary`, `buttonGhost`) and `focusRing` | Button look across the site |
| `components/Reveal.tsx` | Client wrapper that fades/slides content in once it scrolls into view (`IntersectionObserver`; optional `delay`) | Scroll animation timing |
| `components/ResumeLink.tsx` | “View résumé” link (icon + label) to `site.resume.href`, opens the PDF in a new tab | Résumé link label/icon |
| `components/GitHubLink.tsx` | Link to the GitHub profile (`site.github.href`) with the GitHub logo; used in the sidebar, mobile menu, hero, and About | Profile link label/icon |
| `public/Acain_Resume.pdf` | Résumé served at `/Acain_Resume.pdf` (copy of the root `Acain_Resume.pdf`) | Replace when the résumé changes |
| `public/projects/lab-in-a-box.png` | LAB 3D render with the LABSoft v2 laptop (featured card + Open Graph image) | Replace the project preview |
| `public/projects/retinoscopy-eye-assembly.gif` | Animated assembly of the Retinoscopy Training Eye v5.2 (640×465, wide project card) | Replace the Retinoscopy preview |
| `public/projects/pos-system-demo.gif` | Walkthrough of the POS demo (800×475, wide project card); recorded from `public/demo/pos/` | Replace the POS preview |
| `public/projects/n8n-*` | n8n series card images, copied from each project's folder in `Work Files/Projects/n8n/` (demo GIFs from `<repo>/demo/`; Project 1's `demo/demo.gif` is a replay of its `test-evidence/` files built by `demo/make_demo.py`, since that stack can't be screen-recorded without Docker): `n8n-self-hosted-demo.gif` (880×495), `n8n-ai-agent-mcp-demo.gif` (960×540), `n8n-rag-chatbot-demo.gif` (880×495), `n8n-doc-grounding-demo.gif` (800×450), `n8n-lead-qualifier-demo.gif` (880×495), `n8n-ops-monitor-demo.gif` (880×495), `n8n-research-report-demo.gif` (880×495), `n8n-invoice-extraction-demo.gif` (896×504, from `demo/Replay.gif`), `n8n-log-analyzer-demo.gif` (960×540), `n8n-cicd-notifier-demo.gif` (960×540, from `demo/demo.gif` without the scene at 3–6 s, where the workflow diagram is cropped), `n8n-pr-review-summaries-demo.gif` (960×540), `n8n-ssh-server-monitor-demo.gif` (860×484, from `demo/demo.gif` without its sign-in, loading and pop-up scenes), `n8n-docker-k8s-monitor-demo.gif` and `n8n-db-backup-restore-demo.gif` (960×540, trimmed the same way) | Replace an n8n card image (keep `width`/`height` in `content/site.ts` matching) |
| `components/VantaBackground.tsx` | [Vanta.js NET](https://www.vantajs.com/?effect=net) full-page WebGL background | Effect settings, theme colors |
| `app/icon.svg` | Favicon (“JA”) | Branding |
| `components/SiteChrome.tsx` | Shell: sidebar + mobile nav + contact chat + main offset; desktop theme toggle sits in a `hidden lg:block` wrapper so it never doubles up with the mobile header toggle | Overall layout |
| `components/ContactChat.tsx` | Bottom-right chat icon (accent outline by default, white on hover in dark mode) + dialog; browser POST to Web3Forms | Contact UI |
| `.env.example` | Template for `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Copy to `.env.local` |
| `components/Sidebar.tsx` | Desktop left rail (photo, name, `site.role`, nav, résumé button, email, last updated) | Desktop chrome |
| `components/MobileNav.tsx` | Top bar + overlay menu (nav, résumé button, email) | Mobile chrome |
| `components/NavLinks.tsx` | Wordmark + section links; desktop rail links are left-aligned with equal horizontal padding | Nav look/behavior |
| `components/ThemeToggle.tsx` | Both sun/moon buttons use `useSyncExternalStore` to read the root theme class after hydration and on `themechange`. | Theme UI |
| `components/ProfilePhoto.tsx` | Next.js `<Image>` sizes/crop; uses `preload` (Next 16 replacement for the deprecated `priority`) on the rail photo | Portrait crop (`object-[center_18%]`) |
| `components/sections/SectionHeader.tsx` | Shared section title and short intro (left-aligned); `id` is the scroll target (`work`, `about`). `SubsectionHeading` accepts extra `className` (e.g. `text-center`) | Section headings |
| `components/sections/HomeSection.tsx` | Hero: availability pill, greeting + gradient headline, role line, positioning, CTAs (View my work, View résumé, Get in touch), impact metric tiles, highlight chips | Hero layout |
| `components/sections/WorkSection.tsx` | Work section: header, featured Lab in A Box card, then three project groups (n8n automation series, Products, More projects) and the Experience timeline | Work layout |
| `components/SkillChip.tsx` | Rounded skill chip used in About skills and project tech tags (`small` variant); maps skill names to brand logos from the `simple-icons` package (unmapped skills are text-only) | Add or change a skill logo |
| `components/sections/AboutSection.tsx` | Photo + bio paragraphs + quick facts, education cards, awards, scholarships, conferences and events, skill cards, contact CTA band | About layout |
| `components/work/FeaturedProject.tsx` | Large featured card: framed project image, eyebrow, summary, result metrics, roles, live demo GIF links, tech chips, source link, “How I built it” disclosure, then the Lab in A Box boards (`BoardRow`) | Featured project UI |
| `components/work/BoardRow.tsx` | “The boards inside” heading (`eyebrow`, `title`, `summary`) and the four board columns (two columns below `xl`), plus the details shown in each board's viewer | Board row layout and viewer details |
| `components/work/BoardCard.tsx` | One board column: render, name, tagline and first metric. Clicking it opens the viewer with the 3D model (`ModelMedia`) | Board card and viewer UI |
| `components/work/ModelMedia.tsx` / `BoardViewer.tsx` | 3D board with a **3D / Render** toggle; three.js and the `.glb` load only when a viewer opens | 3D board view |
| `components/work/CaseStudy.tsx` | Grid project card plus shared `RoleList`, `TechList`, `BulletList`; a plain card shows its optional `eyebrow` above the title and a `SourceLink` button for each `links` entry under the tech chips; a study with `image` renders as a wide media card (image beside eyebrow, summary, metrics, roles, a **Try the live demo** button for each `demos` entry, and a `SourceLink` for each `links` entry). A footer with tech chips and “How I built it” follows that row. Details opens on click/tap only | Project card UI |
| `components/work/MermaidDiagram.tsx` | Async Server Component that renders trusted Mermaid code as inline SVG. It passes the SVG to `DiagramViewer`. Theme colors come from `.mermaid-diagram` in `app/globals.css`. | Diagram rendering and layout |
| `components/work/SourceLink.tsx` | GitHub-icon button for a `links` entry (opens in a new tab); used by the featured card and plain project cards | Source button look |
| `components/work/DetailsDisclosure.tsx` | Animated disclosure that owns its open state; `label` / `openLabel` props; closed panel is `inert` so hidden links are not tabbable | Open/close transition |
| `components/work/AutomationCard.tsx` | n8n project card: demo GIF, title, summary, clickable block diagram, metrics, tech chips, source link, and “How I built it” | n8n card UI |
| `components/work/DiagramViewer.tsx` | Diagram preview that opens full size over the page in `ViewerDialog`. Phones get a **Zoom in** button | Diagram preview and viewer |
| `components/work/ViewerDialog.tsx` | Full-screen native `<dialog>` shared by the diagram and board viewers. Close with the button at the top left, Escape, or a click outside the content | Viewer shell |
| `components/work/ExperienceList.tsx` | Timeline: date (left column on desktop) + “Current” badge for roles ending in “present”, title, org (`text-label`), detail | Experience UI |
| `lib/theme.ts` | Reads and applies the root theme class, notifies subscribers and defines the `localStorage` key. | Theme logic |
| `lib/scrollToSection.ts` | Scrolls the target heading to the top of the main page (clears the 56px mobile header) | Scroll behavior |
| `lib/cssColorToInt.ts` | Converts CSS `--background` / `--foreground` to Vanta hex ints | Theme-aware Vanta colors |
| `lib/useActiveSection.ts` | Reads the initial URL hash or scroll position on the first animation frame, then tracks scrolling and locks the selection during `navigateTo`. | Active nav highlighting |
| `types/vanta.d.ts` | TypeScript types for `vanta/dist/vanta.net.min` | Vanta import typing |
| `public/profile.jpg`, `public/profile-headshot.jpg` | Profile photo: 4:5 crop for About (`site.portrait.src`) and square face crop for the round avatars (`site.portrait.headshot`) | Replace both crops, keeping the filenames, **or** update `site.portrait` |
| `public/demo/` | Live LABSoft demo pages (copy from `Demo/` after edits) | Served at `/demo/...` |
| `public/demo/ui-theme.css` / `ui-theme.js` | Shared light/dark tokens + sun/moon toggle | Demo theme look and sync |
| `public/demo/labsoft-viewport-scale.js` | Sets `--labsoft-ui-scale` from viewport (1920×1080 ref @ 1.1; a page can override `boost` / `min` / `max` with `LABSOFT_VIEWPORT_SCALE_CONFIG`) | Demo responsive layout |
| `public/demo/labsoft-demo-bus.js` | Shared FG state (`LABSOFT_DEMO_FG_STATE` + BroadcastChannel) | FG ↔ scope linking |
| `public/demo/labsoft-demo-preview.js` | Emits ADCS packets into Oscilloscope.js at the capture period (`N / Fs`); stopped FG channels output 0 V | Scope traces in the demo |
| `public/demo/Oscilloscope.html` (+ `.css` / `.js`) | Oscilloscope frontend demo | Scope UI |
| `public/demo/Function Generator.html` (+ `.css` / `FunctionGenerator.js`) | Two-channel FG demo: stacked Ch1/Ch2 previews, then channel controls | FG UI |
| `public/demo/pos/` (`index.html`, `pos-demo.css`, `pos-demo.js`, `theme-init.js`) | POS System Template demo: a stand-alone front-end simulation with sample data (copy from `Demo/POS Sysyem template/` after edits) | Served at `/demo/pos/index.html` |
| `public/projects/` | Project images (`lab-in-a-box.png`, `retinoscopy-eye-assembly.gif`, `pos-system-demo.gif`, and the `n8n-*` series images) | Add project screenshots (set `image` on a case study) |
| `package.json` | Scripts and dependencies | Adding packages |
| `next.config.ts` | Next.js config (currently empty) | Images, redirects, etc. |
| `tsconfig.json` | TypeScript; `@/*` → repo root | Path aliases |
| `postcss.config.mjs` | Tailwind 4 PostCSS plugin | CSS pipeline |
| `eslint.config.mjs` | Lint rules | Linting |
| `.gitignore` | What git should skip | Rarely |
| `Guide.md` | This document | Update when the code above changes |

Path alias: `@/content/site` means `content/site.ts` at the repo root (`tsconfig.json` `"@/*": ["./*"]`).

### Config you usually leave alone

| Path | Notes |
| --- | --- |
| `package-lock.json` | Lockfile. Commit it. Do not hand-edit. |
| `Portfolio Website.code-workspace` | VS Code/Cursor workspace file |
| `README.md` | Still the default create-next-app README |
| `AGENTS.md` / `CLAUDE.md` | Auto notes for AI agents from `next dev`. Do not treat as product docs. |
| `.cursor/rules/` | Cursor rules, including “keep Guide.md updated” |

### Build / generated — do **not** edit

These are outputs. Delete them if you want a clean rebuild; they come back on the next `dev`/`build`.

| Path | What it is |
| --- | --- |
| `.next/` | **Next.js build cache and production output.** Bundles, HTML, image optimizer cache, manifests. Never commit (already in `.gitignore`). |
| `node_modules/` | Installed packages from `npm install`. Never commit. |
| `next-env.d.ts` | Auto TypeScript types for Next. Gitignored. Header says do not edit. |
| `out/` | Only if you used static export. Not used here. |
| `build/` | Generic production folder; unused here. |
| `.vercel/` | Created if you use Vercel CLI locally. Gitignored. |
| `*.tsbuildinfo` | TypeScript incremental cache. Gitignored. |

If you “broke” the site after a bad cache: stop the server, delete `.next`, run `npm run dev` again.

### Present on disk but unused by the app

| Path | Issue |
| --- | --- |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Leftover create-next-app assets. Not imported. |
| `Acain_Resume.pdf` (repo root) | Source copy of the résumé. The site serves `public/Acain_Resume.pdf`; copy the root file there after updating it. |
| `Demo/` (repo root) | Working copy of the LABSoft HTML/CSS/JS and of the POS demo (`Demo/POS Sysyem template/`, plus its source GIF `POS_Demo.gif`). The live site serves `public/demo/`. |

---

## What each source file does

### `app/layout.tsx`

- Sets `<html lang="en">` and metadata: tab title `{site.name} — {site.role}`, description, Open Graph and Twitter card (image `/projects/lab-in-a-box.png`), `metadataBase` from `site.url`.
- Loads Syne and Outfit as CSS variables `--font-syne` / `--font-outfit`.
- Injects a tiny **beforeInteractive** script so the saved theme applies before first paint.
- Renders skip link + `SiteChrome`.

### `app/page.tsx`

Renders three sections in order: Home → Work → About. Home is vertically centered in the first viewport (`min-h-svh` + `justify-center`, mobile `pt-28`, desktop `lg:py-20`). All sections use `px-6 sm:px-10 lg:px-16`; content columns are `max-w-5xl` (Experience text stays within `max-w-3xl` for readable line length).

### `app/globals.css`

- Tailwind 4: `@import "tailwindcss"` and `@theme inline` mapping CSS variables to utility classes (`bg-background`, `text-accent`, `font-display`, …).
- Shared button classes in `lib/ui.ts` expose `action-primary`, `action-secondary` and `action-ghost`. Light primary actions deepen on hover and press. The active navigation item uses `aria-current` with a champagne tint and a darker gold indicator. Keyboard focus rings use deep bronze.
- Light mode adds champagne marks to the home metrics, tinted project metrics, bronze skill icons and outlined status badges. Mermaid uses white nodes, darker gold outlines, deep bronze arrows and champagne edge labels. Keep Mermaid’s measured font and adjust the SVG colors in `app/globals.css`.
- The palettes live under `html.dark` and `html.light` in `app/globals.css`. Dark mode steps from a `#09090b` page to a `#111114` sidebar and `#17171a` cards, with metric tiles and boards as darker wells inside the cards. `--accent` is for links, buttons, key numbers and the **Current** badge; `--label` (`text-label`) is the quieter tone for eyebrows, roles, organizations and bullets. In light mode `--label` equals `--accent`. Light mode pairs a `#f8f9fb` background with white surfaces and slate secondary text. The headline blends charcoal into `#96651f` bronze. The role and timeline use a deeper shade over the animated background. Reserve decorative gold, champagne and pale borders for nonessential details.
- Smooth scroll, skip-link, `section-enter` fade (hero), `.reveal` scroll fade-in (driven by `Reveal`; visible without JS via `@media (scripting: none)`), `prefers-reduced-motion`.
- `body` keeps `--background` as fallback when Vanta is disabled (reduced motion).

### `VantaBackground`

The full-viewport [Vanta.js NET](https://www.vantajs.com/?effect=net) animation in `components/VantaBackground.tsx` sits behind the content in `app/layout.tsx`. It uses a transparent canvas and remounts on theme changes. Dark mode uses layer opacity 0.3 and scrim opacity 0.84. Light mode uses champagne lines, multiply blending, layer opacity 0.48 and scrim opacity 0.72. Adjust these variables in `app/globals.css`.

### `content/site.ts`

Single source of truth:

- `sectionIds` / `nav` — must stay in sync with section `id`s in the section components.
- `site` — name, `role` (résumé headline), title, email, lastUpdated, location, `url` (live Vercel URL, used for metadata), `resume` (PDF path), portrait path.
- `home` — `availability` pill text, `greeting`, `headline`, `positioning`, `metrics` (impact tiles: value, label, detail), `highlights` chips.
- `featuredStudy` — Lab in A Box / LABSoft v2, shown as the large featured card.
- `caseStudies`, `experience`, `about` (`about` has `bio` paragraphs, `facts`, `education`, `awards`, `scholarships`, `presentations`, and `skills` groups that mirror the résumé).

`CaseStudy` type: `id`, `title`, optional `eyebrow`, `summary`, `roles` (`title` + `dates` per line), optional `image` (`src`, `alt`, `width`, `height`), optional `diagram` (Mermaid `code` and descriptive `alt`), optional `metrics`, optional `demos` (`label` + `href`, optional `preview` GIF), optional `links` (e.g. source code), `bullets`, `tech`, optional `recognition`. `diagram` is shown on n8n cards (ids that start with `n8n-`), which use `AutomationCard`; plain grid cards use `eyebrow`, `title`, `summary`, `roles`, `tech`, `links`, `bullets`, `recognition`; a grid card with `image` also shows `eyebrow` and `metrics` and spans both columns. LAB numbers (CPU 98.6% → ~25% of one core, 3.7 → 96.7 FPS at 200 kHz, 6× steadier trigger, 4.3× faster generator updates, ±0.06% rate agreement with an Analog Discovery 2) come from the thesis manuscript in `LABSoft-v2/Docs/Latex Manuscript` (Section 6, Table “LABSoft v1 Against v2”). `WorkSection` groups `caseStudies`: ids starting with `n8n-` go to **n8n automation series**, others with an `image` to **Products**, and the rest to **More projects**. Entry order sets the order within each group. `labHardware` holds the Lab in A Box boards shown inside the featured card (Oscilloscope, Function Generator, Automated Digital Circuit Checker, Power Supply): each has `title`, `tagline`, `summary`, `model` (`.glb` plus a still `render`), `metrics` (the first one shows in the column), `bullets` and `tech`. Project sources include POS System Template (facts from the `POS System/Template` project and its README), Retinoscopy Training Eye (facts from the client build guides in `USC BS CPE-A3/3D Print/[Client]/9. Retinoscopy`, v1 through v5.5), the n8n automation series (facts and numbers from each repo's README on GitHub, `KatsuTeishoku/n8n-*`; each card links to its repo): Self-hosted n8n Stack, AI Agent with Tools over MCP, RAG Knowledge-Base Chatbot, Doc Grounding Custom n8n Node, AI Lead Qualifier and CRM Router, Error Handling and Monitoring, Multi-agent Research Report, Invoice and Receipt Extraction, Log Analyzer and Incident Summaries, CI/CD Pipeline Notifier, AI Pull Request Review Summaries, Server Health Monitor over SSH, Docker and Kubernetes Status Monitor, Database Backups and Restore Test (Projects 9 to 14 were tested against local stand-ins, so keep that note on their cards), Machine-status Perceptron, PrintWorks 3D, Invoice and Sales Automation, Automated Laundry Service, Water-refilling POS. `experience` lists current roles first, then past roles newest-first.

### Client chrome (`SiteChrome` and children)

`SiteChrome` calls `useActiveSection()` once and passes `activeId` plus `navigateTo` to sidebar and mobile nav. Main content has `lg:ml-[260px]` so it clears the 260px rail on large screens. The desktop sidebar shows `site.role` under the name, and its footer shows a **View résumé** button, the email, and `Last updated: {site.lastUpdated}`. That line is desktop-only. Store the date in `content/site.ts` as Month Day, Year (for example `October 5, 2026`). Bump `lastUpdated` whenever a user-visible change ships.

`MobileNav` locks body scroll when open, focuses Close, and closes on Escape or overlay click.

### `ProfilePhoto`

Three variants: `rail` (112px circle, `preload`), `header` (36px circle), `about` (up to 18rem wide, 4:5 rounded card, lazy). Uses `next/image` with `fill`.

### Work UI

Work and About share `SectionHeader` (title and short intro, left-aligned) and `SubsectionHeading` (`text-2xl` / `sm:text-[1.75rem]`, foreground). The `work` and `about` ids live on those headers so nav clicks pin **Work** / **About Me** to the top of the main column. Work shows the **featured Lab in A Box card** (`FeaturedProject`, `max-w-5xl`): on `xl` screens the framed image sits left of the eyebrow, title, summary, 2×2 result metrics, and roles; below are the live demo GIF links, tech chips, a GitHub source button, and a **How I built it** disclosure with the detailed bullets and recognition. The same card ends with **The boards inside**, the four undergraduate-thesis boards in equal columns (two columns below 1280 px); **View board** opens the 3D model, metrics and bullets over the page. **n8n automation series** shows all fourteen n8n projects in series order in two columns (one column on phones and between 1024 and 1279 px, where the sidebar leaves too little room). Each card has a demo GIF, the description, a clickable **Block diagram** preview, metrics, tech chips, a **Source on GitHub** link, and **How I built it**. Clicking a diagram opens it full size over the page, with the close button at the top left. **Products** follows with full-width cards for the POS System Template and Retinoscopy Training Eye. The POS System Template and Retinoscopy Training Eye cards pair animated GIFs with specifications. The POS card includes a **Try the live demo** button. **More projects** is a two-column grid of equal-height `CaseStudy` cards, followed by the **Experience** timeline. **About Me** has the photo beside the name, role, bio, and three quick-fact tiles; then two education cards; Awards and Scholarships side by side; Conferences and events as role-tagged cards; Skills as grouped cards; and a **Contact** CTA band (gradient card, headline, **Send a message** primary button, **View résumé**, and the email link). Sections fade in on scroll through `Reveal` (disabled under `prefers-reduced-motion`). Clicking the email (sidebar, mobile menu, or About contact) or the floating chat icon button opens a bottom-right dialog. The visitor enters their email and a message; the browser posts to **Web3Forms** with `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (inbox is the address used when creating the key: `site.email`). Success copy in the dialog is **Email sent successfully.** Failed sends show **Email sent failed.** `CaseStudy` shows title, summary, then role and dates on one row (stacked on small screens) and tech chips. Lab in A Box `demos` render as GIF previews with labels that open `/demo/` HTML pages in a new tab. Extra bullets live in `DetailsDisclosure` (300ms height-and-fade, click/tap only so cards never jump on hover). `ExperienceList` is a left-rail timeline: current roles get an accent dot and a **Current** badge, past roles a muted dot.

LABSoft demos are static files in `public/demo/` (keep in sync with the repo-root `Demo/` folder). Next.js serves them at `/demo/Oscilloscope.html` and `/demo/Function Generator.html`. Each demo top bar starts with a **Home** button (`href="/"`) back to the portfolio. Shared `ui-theme.js` / `ui-theme.css` sync light/dark mode and the sun/moon icon across both pages (`localStorage` key `LABSOFT_UI_THEME`, plus `BroadcastChannel`). The Function Generator keeps the three-column layout (70% / 15% / 15% via `14fr 3fr 3fr` on `.fg_main`): stacked Channel 1 / Channel 2 previews on the left, then Channel 1 controls, then Channel 2 controls. Both demo pages fill the browser viewport (`height: 100vh`) and scale with monitor resolution via `labsoft-viewport-scale.js` (`--labsoft-ui-scale`, reference 1920×1080 @ 1.1, clamped 0.72–1.35; the Oscilloscope page sets its own 1.0, clamped 0.55–1.25). The Function Generator applies that scale through `--fg-scale`, with extra multipliers `--fg-font-scale` (text) and `--fg-wave-scale` (waveform SVG icons) on `.fg_parent`; the Oscilloscope scales control chrome with `--scope-scale` while the plot grows to fill leftover height. The Oscilloscope layout and controls follow the LABSoft-v2 `WebClient/Oscilloscope` page (`Oscilloscope.css` is a copy of its stylesheet): **AC Coupling** toggles (state only, since the demo waves have no DC part), **Scaling** x2 / x0.5 / x0.25 / x0.125, **SPI clock** (12.5–41.667 MHz, which sets the maximum Sampling Rate, 282.087 kHz at 12.5 MHz), and up to 16383 Samples. `labsoft-demo-bus.js` links Function Generator Channel 1 → Oscilloscope Channel 1 and Channel 2 → Channel 2. Each FG channel has Frequency, Period, and Amplitude (peak volts, default 1 V, 0 V to 5 V in 100 mV steps, 0 V offset). The Oscilloscope demo feeds those waves through the same `ingestWebSocketFrame` path as LABSoft. `labsoft-demo-preview.js` emits ADCS packets on a capture-period timer (`N / Fs`, at most 20 Hz), not on every display frame. Stopped Function Generator channels output 0 V; press Run to drive live waveforms. Trigger Mode defaults to Auto. Dragging Trigger Level re-locks the last capture immediately. Vertical Offset redraws the traces as you step or commit the field. The scope redraws WebGL when a new packet, a resize, a zoom animation, or a live trigger-level or offset change happens. Open both pages (same browser, same origin) and press Run on a Function Generator channel to drive waveforms onto the scope. There is no hardware WebSocket or WASM in this preview.

The POS demo (`public/demo/pos/index.html`, working copy in `Demo/POS Sysyem template/`) is a separate, stand-alone simulation, not the real POS code: sample products and sales are generated in the browser and saved in `localStorage` (`posDemo.v1`, regenerated after 3 days or with **Reset demo**). A Content-Security-Policy meta tag blocks all network requests, so it has no server, keys, or real data. A purple demo bar has **Home** (`/`), **View as** (Manager / Cashier, which locks the manager pages), **Subscription** (Active, Overdue, Read-only, Suspended, which show the real system's banners and lock screen), and **Reset demo**. It covers the POS screen (product tiles and cart lines carry minimal line icons, set per product in `ICONS` / `ICON_BY_SKU` in `pos-demo.js` and colored by category through `.cat-1`…`.cat-7` in `pos-demo.css` (a validated categorical palette with light and dark steps; the category chips show the matching color dot); scan or search, discounts with demo manager PIN `1234` above 10%, cash / GCash / Maya / card, receipt), dashboard (7-day chart with hover tooltips and table view), transactions (void, CSV export), products (stock adjustments), and the audit log. Light/dark uses the portfolio's own `theme` key (dark by default), so the demo matches the site.

```mermaid
flowchart LR
  FG[Function Generator demo]
  Bus[labsoft-demo-bus.js]
  Scope[Oscilloscope demo]
  Theme[ui-theme.js]
  FG -->|Ch1 / Ch2 state| Bus
  Bus -->|CH1 / CH2 voltages| Scope
  Theme -.->|LABSOFT_UI_THEME| FG
  Theme -.->|LABSOFT_UI_THEME| Scope
```

---

## Prerequisites

1. **Node.js 20.9+** (`node -v`). This PC has **Node.js LTS 26.15.0** at `C:\Program Files\nodejs`, and that folder plus `%AppData%\npm` are on the user PATH. Next.js 16 is already a project dependency (`next` in `package.json`); `npm install` puts its `next` command in `node_modules`.
2. **npm** (comes with Node). Yarn/pnpm/bun also work if you prefer.
3. This folder as the working directory (where `package.json` lives).

Node is on the system PATH (`C:\Program Files\nodejs`). A terminal opened before that change, including a new tab inside a Cursor window that was already running, still has the old PATH. Quit Cursor completely and open it again, then `node -v` and `npm -v` should both print a version. In a terminal that is already open, this makes npm work for that window only:

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
```

In Command Prompt:

```bat
set PATH=C:\Program Files\nodejs;%PATH%
```

---

## Install dependencies (first time, and after pulling)

In PowerShell:

```powershell
cd "F:\Lenovo Slim 5i Pro - Jhaycee\USC MS CPE-A2\Work Files\Portfolio Website"
npm install
```

This creates/updates `node_modules/` from `package-lock.json`.

---

## Run on localhost (development)

```powershell
npm run dev
```

Then open **http://localhost:3000**.

Chat send needs **Web3Forms**. Copy `.env.example` to `.env.local`, paste the access key from [https://web3forms.com](https://web3forms.com) (create it with `jhayceeworkfiles@gmail.com`) as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, then **stop and restart** `npm run dev`.

- Hot reload: save a file and the browser updates.
- Default port **3000**. If it is taken, Next prints another port (e.g. 3001).
- Stop with `Ctrl+C`.

`npm run dev` is the command you want while designing and writing copy.

---

## Build (production bundle on your machine)

```powershell
npm run build
```

This compiles the app into `.next/`. Use it to catch TypeScript/build errors **before** Vercel.

Optional checks:

```powershell
npm run lint
```

---

## Run the production build on localhost

After a successful `npm run build`:

```powershell
npm run start
```

This serves the **production** build at **http://localhost:3000** (no hot reload). This is closer to what Vercel ships than `npm run dev`.

| Script | Command | Use |
| --- | --- | --- |
| `dev` | `next dev` | Daily work, localhost, hot reload |
| `build` | `next build` | Compile for production |
| `start` | `next start` | Serve that build locally |
| `lint` | `eslint` | Lint |

---

## Git versioning (local)

This folder **is already a Git repository**. You do not need `git init` again. There is one older commit from Create Next App (`55daa94`); your portfolio work is ready to save as new commits.

### What Git tracks vs ignores

| Tracked (safe to commit) | Ignored automatically (`.gitignore`) |
| --- | --- |
| `app/`, `components/`, `content/`, `lib/`, `types/` | `.next/` build output |
| `public/profile.jpg`, `public/profile-headshot.jpg`, `Guide.md`, `package.json` | `node_modules/` |
| `package-lock.json`, config files | `.env*` secrets |
| `.cursor/rules/` (optional project rules) | `.vercel/` |

Large files at the repo root (`Grad Pic*.jpg/png`, `Acain_Resume.pdf`) are **not** ignored — Git will include them if you run `git add .`. Remove them from the commit with `git restore --staged <file>` if you only want the live site files.

### Daily workflow

Open PowerShell in this folder:

```powershell
cd "F:\Lenovo Slim 5i Pro - Jhaycee\USC MS CPE-A2\Work Files\Portfolio Website"
git status
git add .
git commit -m "Describe what you changed."
git log --oneline -5
```

Example messages:

```text
Add Vanta NET background and About section updates.
Update Work section layout and case study roles.
Fix light mode card contrast.
```

### First portfolio commit (when you are ready)

Your working tree currently has many new and modified files. When you want to save everything:

```powershell
git add .
git status
git commit -m "Build personal portfolio: sections, content, Vanta background, and Guide."
```

Review `git status` before committing. Do **not** commit `.env` files if you add secrets later.

### Optional: GitHub remote

Local Git works without GitHub. To back up online or deploy with Vercel, create a repo on GitHub, then:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

Check remotes: `git remote -v`.

---

## Deploy to Vercel (recommended: Git)

This app needs **`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`** for the contact chat. Add it in Vercel → Project → **Settings → Environment Variables** (Production and Preview), then redeploy. Do not commit `.env.local`.

### A. Put the project on GitHub

1. Confirm you are in the project folder (`package.json` visible).
2. Commit source (not `.next/` or `node_modules/` — `.gitignore` already excludes them).
3. Create a GitHub repo and push `main` (or `master`).

Example after you have a GitHub repo URL:

```powershell
git add .
git status
git commit -m "Add portfolio site."
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

Do **not** commit secrets. Keep `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` and Vercel env only. Web3Forms documents this key as usable in the browser.

Include `public/profile.jpg` and `public/profile-headshot.jpg` in the commit or the live site will have a broken portrait.

### B. Import in Vercel

1. Sign up / log in at [https://vercel.com](https://vercel.com) with the same Git account.
2. **Add New → Project**.
3. Import the repository.
4. Confirm auto-detected settings:

   | Setting | Expected value |
   | --- | --- |
   | Framework Preset | Next.js |
   | Root Directory | `./` (repo root) |
   | Build Command | `next build` (or `npm run build`) |
   | Install Command | `npm install` |
   | Output | leave default (Vercel handles `.next`) |
   | Node.js | 20.x or 22.x |

5. Environment variables: **`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`** (from [web3forms.com](https://web3forms.com), inbox `jhayceeworkfiles@gmail.com`).
6. Click **Deploy**.
7. Open the `*.vercel.app` URL. Check Home / Work / About, theme toggle, mobile menu, and the portrait.

Later pushes to the production branch auto-deploy. Pull requests get preview URLs.

### December 23, 2026 commit maintenance

`.github/workflows/n8n-dec23.yml` schedules a GitHub-hosted run at 11:27 AM Philippine time on December 23, 2026. Manual runs only test the push. The scheduled run changes the dates of the eight n8n card moves and replays the workflow and theme commits with their original dates and file trees. It checks that the guard follows the approved champagne accent commit (`b90afac`), verifies the new history and pushes with a lease. Any additional commit on `main` stops publication. The date check prevents publication in later years. After the rewrite, fetch and inspect the updated history before making further local changes.

### C. Custom domain (optional)

Vercel → Project → **Settings → Domains** → add `yourdomain.com` → follow DNS instructions.

### D. Alternative: Vercel CLI (no Git)

```powershell
npm i -g vercel
vercel login
vercel
```

Follow the prompts. Git-connected deploys are easier for ongoing updates.

---

## What you might be missing

### Content and assets

- **Résumé PDF** is served from `public/Acain_Resume.pdf` and linked from the hero, sidebar, mobile menu, and Contact band. When you update the root `Acain_Resume.pdf`, copy it into `public/` too. The PDF includes your phone number, so it is public once deployed.
- **LABSoft demos** are served from `public/demo/`. Keep that folder in sync with edits in the root `Demo/` folder. Theme is shared via `LABSOFT_UI_THEME`. Function Generator has two channels with stacked left-column previews and per-channel Amplitude; they drive Oscilloscope CH1/CH2 through `labsoft-demo-bus.js`. Both demo pages fill the browser viewport and have a **Home** link back to `/`. The Oscilloscope software trigger (Auto by default) keeps those traces stable; dragging Trigger Level re-locks the last capture immediately, and Vertical Offset redraws the traces as you adjust it. The preview stream keeps the Oscilloscope display alive at all times; stopped FG channels show 0 V until you press Run.
- **Projects with images:** Lab in A Box, the POS System Template, the Retinoscopy eye, and the n8n series cards that have an `image`. Other projects are text cards. To add one, put the image in `public/projects/` and set `image` (with matching `width`/`height`) on the case study; it becomes a wide media card automatically.
- **No LinkedIn or other social links** in `content/site.ts`. External links are the GitHub profile (`site.github`, via `GitHubLink` in the sidebar, mobile menu, hero, and About), the LABSoft v2 ADC module repo on the featured card, and the GitHub repo on each n8n series card.
- **Availability pill** (“Open to engineering roles · Cebu or remote”) is `home.availability`; change or empty it when your job search status changes.
- **Leftover starter SVGs** in `public/` can be deleted once you confirm nothing references them.

### SEO and sharing

- Metadata has title, description, Open Graph, and Twitter card (LAB image). There is no `sitemap.ts` or `robots.ts`.
- `metadataBase` uses `site.url` (`portfolio-website-zeta-six-27.vercel.app`). Update it if you add a custom domain.

### Git / deploy readiness

- Uncommitted local files are **not** on Vercel. Commit and push source (including `public/profile.jpg` and `public/profile-headshot.jpg`).
- Confirm a **remote** exists (`git remote -v`) before the Vercel Git import.
- Commit `package-lock.json` so Vercel installs the same versions you tested.

### Product gaps (optional, not bugs)

- Single page only — no `/blog`, no per-project routes.
- No tests.
- `next.config.ts` is empty — fine until you need image domains, redirects, or `output: "export"`.
- Accessibility is started (skip link, `aria-*`, focus rings, reduced motion) but the mobile menu is not a full focus trap.

### Local/dev gotchas

- Portrait paths are `/profile.jpg` and `/profile-headshot.jpg` → files must be in `public/`.
- If you add a nav item, update **all** of: `sectionIds`, `nav` in `content/site.ts`, a section component with matching `id`, and `app/page.tsx`.
- `npm run start` without `npm run build` first will fail or serve a stale build.
- Do not commit `.next/`. If it was committed by mistake, remove it from git and keep it gitignored.

### Windows

- Prefer `npm run dev` from the folder that contains `package.json`.
- If `next` is not found, run `npm install` again.

---

## Quick “I want to change X”

| Goal | Where |
| --- | --- |
| Change name, role, email, location, last-updated date | `content/site.ts` → `site` (bump `lastUpdated` on user-visible edits) |
| Replace the résumé PDF | Overwrite `public/Acain_Resume.pdf` (keep the name or update `site.resume`) |
| Button styles | `lib/ui.ts` (`buttonPrimary`, `buttonSecondary`, `buttonGhost`) |
| Scroll fade-in animation | `components/Reveal.tsx` (trigger margin) and `.reveal` in `app/globals.css` (distance, duration) |
| Subsection headings (More projects, Experience, Education, …) | `components/sections/SectionHeader.tsx` `SubsectionHeading` |
| Experience timeline look | `components/work/ExperienceList.tsx` (dot, Current badge, text sizes) |
| Work / About Me section headers | `components/sections/SectionHeader.tsx` (title, description) |
| About Contact block | `components/sections/AboutSection.tsx` CTA band; `ContactMessageButton` (accepts custom label) in `ContactChat.tsx` |
| Contact chat / email dialog | `components/ContactChat.tsx` → Web3Forms (browser). Key: `.env.local` / Vercel `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (see `.env.example`) |
| Change hero greeting / headline | `content/site.ts` → `home.greeting`, `home.headline` |
| Change hero positioning paragraph | `content/site.ts` → `home.positioning` |
| Change hero impact numbers | `content/site.ts` → `home.metrics` |
| Change availability pill | `content/site.ts` → `home.availability` |
| Change a workflow diagram | Edit `caseStudies[].diagram.code` and `diagram.alt` together in `content/site.ts` on an `n8n-` card. Check labels against the project README, workflow JSON or test evidence. Project 8 uses `workflows/invoices.json`. |
| Add a project | `content/site.ts` → `caseStudies` (grid card); add `links` for a GitHub source button and `eyebrow` for the small label above the title |
| Change the featured project | `content/site.ts` → `featuredStudy` (image, metrics, demos, links, bullets); layout in `components/work/FeaturedProject.tsx` |
| Change the Lab in A Box boards | `content/site.ts` → `labHardware.boards` (array order = column order); models and renders in `public/models/` |
| Update from a new resume | `content/site.ts` → `site.role`, `experience`, `featuredStudy`, `caseStudies`, `about` (`bio`, `education`, `awards`, `scholarships`, `presentations`, `skills`), `home`; copy the PDF to `public/`; bump `site.lastUpdated` |
| Change Lab in a Box demo links | `content/site.ts` → `featuredStudy.demos` (`preview` GIF above each label); HTML/CSS/JS/GIFs in `public/demo/` (source copies in `Demo/`: `Osciolloscope_Demo.gif`, `Function_Generator_Demo.gif`). After replacing a GIF, bump the `?v=` number on its `preview` so browsers load the new one |
| Change the Lab in A Box image | `public/projects/lab-in-a-box.png` + `featuredStudy.image` (`width`/`height` must match the file) |
| Edit Oscilloscope / Function Generator demos | Edit `Demo/`, then copy into `public/demo/` |
| Edit the POS demo | Edit `Demo/POS Sysyem template/`, then copy `index.html`, `pos-demo.css`, `pos-demo.js`, `theme-init.js` into `public/demo/pos/`; card text and the demo link are in `content/site.ts` (`pos-system-template`). After replacing `public/projects/pos-system-demo.gif`, bump the `?v=` number on its `image.src` there so browsers and Vercel's cache load the new GIF |
| Demo viewport scale (both pages) | `public/demo/labsoft-viewport-scale.js`; `--labsoft-ui-scale` in `ui-theme.css` |
| Function Generator layout scale | `public/demo/Function Generator.css` → `--fg-scale: var(--labsoft-ui-scale)` |
| Function Generator column widths | `public/demo/Function Generator.css` → `.fg_main` `grid-template-columns: minmax(0, 14fr) minmax(0, 3fr) minmax(0, 3fr)` (preview / Ch1 / Ch2) |
| Function Generator text / wave icons | `public/demo/Function Generator.css` → `.fg_parent` `--fg-font-scale`, `--fg-wave-scale`; wave SVGs use Ch1 gold / Ch2 teal (matches preview traces) |
| Oscilloscope viewport fill + scale | `public/demo/Oscilloscope.css` → `.parent` `100dvh` grid; `--scope-scale` on side-panel chrome; desktop sizes are in the `min-width: 961px` block, small screens in the `max-width: 960px` block |
| Function Generator amplitude | `Demo/Function Generator.html` Amplitude fields (0 V–5 V, 100 mV steps); `FunctionGenerator.js` |
| Function Generator preview window | `Demo/FunctionGenerator.js` → `PREVIEW_WINDOW_MIN_SEC` (default 35 ms) |
| Demo light/dark or sun/moon icon | `public/demo/ui-theme.css` and `ui-theme.js` |
| FG → scope channel linking | `public/demo/labsoft-demo-bus.js` and `labsoft-demo-preview.js` |
| Oscilloscope software trigger | `public/demo/Oscilloscope.html` Trigger Mode (default Auto); preview packets go through `ingestWebSocketFrame` |
| Oscilloscope Trigger Level drag | `Demo/Oscilloscope.js` `applyLiveTriggerLevel` re-ingests the last frame while dragging |
| Oscilloscope Vertical Offset | `Demo/Oscilloscope.js` `applyLiveVerticalOffset` remaps and redraws the last traces immediately |
| Oscilloscope Stop + 0 s offset | `Demo/Oscilloscope.js` `getDisplayedMarkerFraction` keeps the time-0 marker centered when Horizontal Offset is 0 s |
| Oscilloscope demo sampling rate | `Demo/Oscilloscope.js` `applyStreamAcquisition` calls `LABSOFT_restartDemoStream` (from `labsoft-demo-preview.js`) instead of `location.reload`, so offsets persist |
| Oscilloscope SPI clock / maximum rate | `Demo/Oscilloscope.html` `spi_clock_select`; `Demo/Oscilloscope.js` `getSpiMaxRateHz` |
| Demo Home button | `Demo/Oscilloscope.html` and `Demo/Function Generator.html` first `.menu1` link (`href="/"`); same style as Oscilloscope / Function Generator |
| Add a job | `content/site.ts` → `experience` |
| Change bio / facts / education / awards / skills | `content/site.ts` → `about` |
| Rename a nav tab | `content/site.ts` → `nav` (keep `id` in sync with the section); desktop alignment in `components/NavLinks.tsx` |
| Replace portrait | `public/profile.jpg`, `public/profile-headshot.jpg`, or `site.portrait` |
| Colors | `app/globals.css` (`--accent`, `--label`, `--card`, `--background`, …) |
| Tab title | `app/layout.tsx` → `metadata` |
| Favicon | `app/icon.svg` |
| Change Vanta NET settings | `components/VantaBackground.tsx` → `VANTA_NET` |
| Change Vanta visibility | `app/globals.css` → `--vanta-layer-opacity`, `--vanta-scrim-opacity`, `--vanta-net` |
| Crop of the photo | `components/ProfilePhoto.tsx` `object-[...]` classes |

---

## Architecture summary

```
Portfolio Website/
├── app/                    ← Next.js routes (edit)
│   ├── layout.tsx          ← HTML shell
│   ├── page.tsx            ← /
│   ├── globals.css         ← theme + Tailwind
│   └── icon.svg            ← favicon
├── components/             ← UI + VantaBackground (edit)
├── content/site.ts         ← ALL COPY (edit first)
├── lib/                    ← theme, scroll, scroll-spy, cssColorToInt, ui button classes (edit)
├── types/vanta.d.ts        ← Vanta TypeScript types
├── public/                 ← static files at site root (edit assets)
│   ├── Acain_Resume.pdf    ← résumé linked from the site
│   ├── projects/           ← project images (lab-in-a-box.png, retinoscopy-eye-assembly.gif, pos-system-demo.gif, n8n-*)
│   └── demo/               ← LABSoft Oscilloscope + Function Generator demos
├── Demo/                   ← working copy of the demos (copy into public/demo/)
├── .next/                  ← BUILD OUTPUT (do not edit)
├── node_modules/           ← dependencies (do not edit)
├── package.json            ← scripts + deps
├── next.config.ts          ← Next config
└── Guide.md                ← this guide (keep in sync with code)
```

That is the whole app: one layout (with Vanta NET background), one page, three sections, chrome around them, and a content module feeding every string.

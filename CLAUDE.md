# Project guide for Claude Code

## What this project is

A personal portfolio website for a product designer, rebuilt from a design sketch into React + TypeScript + Vite.
Goal: same look, content and behaviour as the sketch, but with a clean, scalable, easy-to-maintain codebase.

Do not redesign. If something in the sketch looks like a mistake, ask before changing it.

Use the following contact information: 
Mail: kontakt@marius-lassl.com
Phone: +43 664 5859370
Name: Marius Lassl
Place of Origin: Austria


## The sketch in `reference/`

The sketch is the source of truth for layout, visual design and behaviour. It is read-only.

- `home.html` the one-page home: Projects, Skills, About and Contact
- `project-vellap.html` a project detail page (case study)
- `components/sidebar.html` the sidebar navigation
- `components/mock.html` media placeholder with kinds `web`, `mobile`, `app`
- `components/wire.html` wireframe media with kinds `hero`, `flow`, `notice`, `shop`, `flows`
- `original-bundle.html` the original export. Open it in a browser to compare visually. Do not read it as text, it is a packed 3 MB bundle.

The sketch files are not plain HTML. They come from a design tool and use its template syntax. Translate it, never copy it:

- `{{ value }}` is a binding to a value computed in the script at the bottom of the file
- `<sc-for list="{{ items }}" as="item">` is a loop, becomes `.map()`
- `<sc-if value="{{ flag }}">` is conditional rendering
- `<dc-import name="Sidebar" ...>` is a child component with props
- `sc-camel-on-click` and similar attributes are event handlers (`onClick`)
- `sc-camel-view-box` is the SVG `viewBox` attribute
- `<helmet>` holds the page's CSS: hover, focus and active states, keyframes and media queries
- The `class Component extends DCLogic` script holds state and behaviour. `renderVals()` returns everything the template binds to. Rebuild this logic with React state, props and hooks.
- All styling is inline `style="..."`. Convert it to Tailwind utilities based on theme tokens.
- Where the script manipulates the DOM directly (`querySelector`, `style.transform`, `setAttribute`, `appendChild`), use refs and state instead.

## Pages and routes

- `/` home, one page with the sections `#projects`, `#skills` (containing `#toolkit`, `#education`, `#courses`), `#about` and `#contact`
- `/projects/<slug>/` one page per project that has a case study. All of them are rendered by one shared template from project data. `project-vellap.html` shows that template filled with one project.
- `404` page in the same shell

The list of project routes to prerender is generated from the project data, never written by hand.

## Layout

- Dark outer shell with the sidebar on the left and a light rounded "paper" panel as the main area.
- On desktop the shell fills the viewport and the main panel scrolls internally. At 860px and below the layout becomes a normal scrolling page and the sidebar is no longer sticky.
- The shell (sidebar, custom cursor, confetti layer, contact sheet) is one shared layout route wrapped around every page.

## Components found in the sketch

Use this as the starting point for the plan and adjust it if reading the sketch shows a better split.

- `layout/` AppShell, Sidebar (expanded tree and collapsed icon rail), SidebarNavItem
- `ui/` Button (variants `dark`, `light`, `line`, rendered as `button` or `a`), FilterChip, Badge, SectionTab (the coloured marker beside each section), Eyebrow (small uppercase mono label), CardFrame (the double-bordered card used for projects, media and the portrait), DataRow, TableHeader
- `media/` MockMedia, WireMedia. These are placeholders drawn with CSS. Build them behind one `ProjectMedia` component so real images or video loops can replace them later without touching the cards.
- `sections/` ProjectsSection (filter chips, grid, "Load more"), ProjectCard, SkillsSection (three tables from one row component), SkillPreviewTooltip, AboutSection, FactList, PortraitCard, ContactBlock
- `project/` Breadcrumbs with previous and next, ProjectHeader, ProjectMeta (Year, Role, Scope, Tools), ProblemSolution, CaseStudySection (numbered text block plus media), DecisionList (Considered, Chosen, Why), OutcomeList, NextProjects
- `contact/` ContactSheet (business card that flips to show the email address on its back)
- `effects/` CustomCursor, ConfettiBurst

## Behaviour to rebuild

- Project filter chips (All, Product, Web, Experiments) with `aria-pressed`
- "Load 6 more" and the "Showing x of y" counter
- Sidebar: collapse to icon rail, expandable tree, active item follows scroll position on the home page (scroll spy), smooth scroll to sections
- Skills rows: a preview card follows the pointer on hover, with a slight random rotation
- Project cards: custom "View" cursor on devices with a fine pointer, lift on hover, media badge switches from "Loop 0:12" to "Playing"
- Buttons: pressed state and a confetti burst on press
- Contact sheet: opens from "Get in touch" and flips from the front of the card to the back. The back shows only the email address as a `mailto:` link, with the same back and close buttons as in the sketch.
- Respect `prefers-reduced-motion` for every animation, as the sketch does

Each behaviour lives in its own hook or component (`useScrollSpy`, `useProjectFilter`, `usePointerPosition`), not in page components.
Random values (tooltip rotation, confetti) are generated in event handlers only, never during render.

## Stack

- React (function components and hooks only) with TypeScript in `strict` mode
- Vite for dev server and build
- React Router in framework mode with prerendering enabled for all routes. Every page must be output as static HTML at build time.
- Tailwind CSS (current major version, installed through its official Vite plugin)
- ESLint + Prettier with recommended configs, plus the official Prettier plugin for Tailwind class sorting

Before setting up, check the installed versions' documentation for React Router prerendering and Tailwind configuration. Do not rely on older setup patterns.

Do not add any other dependency without asking first and explaining why it is needed.

## Deployment

- Hosted on GitHub Pages as a fully prerendered static site.
- Custom domain: `www.marius-lassl.com`. The site is served from the domain root, so Vite `base` is `/` and no router basename is needed.
- `public/CNAME` contains exactly one line: `www.marius-lassl.com`
- `public/.nojekyll` exists (empty file).
- Use the normal browser-history router. Never use HashRouter.
- The build generates a `404.html` in the output folder.
- Use one consistent trailing-slash form in internal links, canonical tags and the sitemap, matching how GitHub Pages serves the prerendered files.
- Canonical URLs, sitemap and Open Graph URLs use `https://www.marius-lassl.com`. Keep this in one constant (`SITE_URL`), never repeated as a string.
- Deploy with a GitHub Actions workflow in `.github/workflows/deploy.yml` that runs on push to `main`: install with `npm ci`, lint, build, then publish the build output folder using the official GitHub Pages actions. Check which folder the build actually writes to and publish that one.
- `.gitignore` covers `node_modules`, build output and local env files.

## Folder structure

If the router's framework mode expects a different root folder name than `src/` (for example `app/`), use that name and keep the same subfolders.

```
reference/            the sketch (read-only, never edit)
public/               static files served as-is (CNAME, .nojekyll, favicon, robots.txt)
src/
  assets/             images, video loops, icons imported by components
  components/
    ui/               small reusable building blocks
    layout/           AppShell, Sidebar
    media/            project media and placeholders
    sections/         home page sections
    project/          project detail page blocks
    contact/          contact sheet
    effects/          custom cursor, confetti
  content/            all text and structured content as typed TS files
  hooks/              custom hooks
  routes/             home, project detail, 404
  styles/             global.css (Tailwind import, theme tokens, base styles)
  types/              shared TypeScript types
  utils/              small pure helper functions and constants
```

Each component gets its own folder: `Button/Button.tsx`, `Button/index.ts`.

## When to create a component

Create a new component when at least one of these is true:

1. The same markup pattern appears two or more times in the sketch (cards, buttons, list items).
2. A block is a distinct section of the page with its own purpose (hero, footer, contact sheet).
3. A piece has its own state or behaviour (mobile menu, accordion, form).
4. A file grows beyond roughly 150 lines.
5. The same long list of Tailwind classes would otherwise be repeated.

Do not create a component for something used once that is only a few lines of markup.
Prefer composition (`children`, small props) over components with many boolean flags.
Repeated items are rendered with `.map()` over data, never copy-pasted.

## Content

- No hard-coded copy inside components. All text, links and lists live in `src/content/`.
- `site.ts` owner name, initials, job title, email, phone, location, CV link, social links, `SITE_URL`. The name appears in the sidebar, the About heading, the contact card and the page titles. It is defined once.
- `projects.ts` one typed array of all projects. Each project has: `slug`, `title`, `category` (`'product' | 'web' | 'experiment'`), `year`, `summary`, `media`, and an optional `caseStudy` (intro, meta, problem, solution, numbered sections, outcome rows, live URL).
- `skills.ts` toolkit, education and courses rows, each with its hover preview.
- `about.ts` intro text and the fact list.
- Everything that can be derived is derived, never typed in: project numbers (01, 02), category counts on chips and in the sidebar, "Showing 6 of 12", "01 of 12", previous and next project, the sidebar tree, table counts ("5 areas", "4 courses").
- A project without `caseStudy` has no detail page and its card is not a link.
- Adding a project must only require adding one entry to `projects.ts` plus its media files.

## Placeholders and open decisions

The sketch contains placeholder content. Copy it into the content files as it is and mark each item with a `// TODO(content)` comment. Never invent real data.

- Owner identity: the sketch uses a sample persona ("Sandra Solberg", initials "SS", "Mira Solberg" in the file title) and a sample address ending in `.example`. Real name and contact details will be supplied.
- `[Your phone number]`, `[Your portrait]`, `[ADD ONE NUMBER, ...]` in the VELLAP outcome
- The CV link and five of the six project cards point to `#`
- Only 6 of the 12 projects exist, and only VELLAP has a case study
- All media are CSS placeholders. Real images and video loops come later.
- No contact form for now. The sketch's three-step form on the back of the contact card (name, email, project, confirmation, step indicator) is not built. Do not add a form, a form service or any submit logic. Build the back of the card as its own component so a form can replace it later without changing the rest of the sheet.
- Internal ids in the sketch are inconsistent (the VELLAP nav item is called `ledger`). Use the project slug everywhere.

## Styling with Tailwind and design tokens

- Before writing any component, collect every colour, font size, spacing value, radius, shadow, easing curve and duration used in the sketch's inline styles and define them as Tailwind theme variables in `src/styles/global.css`. Merge near-duplicates and list them in the plan.
- Starting palette from the sketch: shell `#12100E`, shell raised `#2B2622`, paper `#FDFAF2`, card `#FFFEFA`, surface `#F8F3E7`, surface alt `#F9F5EC`, border `#DED4BF`, border soft `#F0E9D9`, ink `#1A1715`, text muted `#57504A`, text subtle `#655D55`, accent `#E2581B`, accent dark `#A8400F`, and the section colours orange `#E2581B`, peach `#F2A46F`, sand `#EDE2CB`, green `#7FB58A`.
- Fonts: Geist (sans) and Geist Mono, weights 400, 500 and 600. Install them as self-hosted npm font packages. Do not copy font files out of the sketch.
- One breakpoint at 860px, content max width 1088px.
- Recurring text styles (mono label, mono caption, section heading) become named components or theme utilities, not repeated class lists.
- Name tokens by role, not by value: `primary`, `surface`, `text-muted`, `accent`. Never `blue` or `gray-2`.
- Components only use theme-based utilities (`bg-primary`, `text-muted`). No arbitrary values like `bg-[#1a2b3c]` or `mt-[37px]`. If a value is missing, add a token.
- Repetition is solved by extracting a component, not with `@apply`.
- Component variants are defined as a typed object that maps each variant to its classes (`const variantClasses: Record<ButtonVariant, string>`). Never build class names by string concatenation, because Tailwind cannot detect them.
- Mobile first: unprefixed utilities are the mobile layout, breakpoint prefixes add larger layouts.
- No inline styles except for values that are truly dynamic.
- No external font or script requests at runtime.

## TypeScript

- `strict: true`. No `any`. No `@ts-ignore`.
- Every component has an explicit props type named `<Component>Props`.
- Use union types for variants (`variant: 'primary' | 'secondary'`) instead of free strings.
- Use the `@/` path alias for imports from the source folder.

## Prerender safety

- Code also runs at build time, where there is no browser. Use `window`, `document` and `localStorage` only inside `useEffect` or event handlers.
- The first render must produce the same HTML at build time and in the browser. No random values, dates or viewport checks during render.

## Naming

- Components and their files: PascalCase (`ServiceCard.tsx`)
- Hooks: `useSomething`
- Variables and functions: camelCase, descriptive, no abbreviations (`isMenuOpen`, not `mo`)
- Booleans start with `is`, `has` or `should`
- Event handler props `onSomething`, handler functions `handleSomething`
- Constants: UPPER_SNAKE_CASE

## HTML, accessibility and SEO

- Semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`. Exactly one `h1` per page and heading levels in order. The sketch's home page has no `h1` and nests `h2` inside `h2` sections: keep the visual sizes, fix the levels, and propose where the `h1` goes.
- The contact sheet is a real dialog: focus moves into it, Escape closes it, focus returns to the trigger.
- The custom cursor is decorative only. Keyboard and touch users must get every function without it.
- Every image has meaningful `alt` text (empty `alt=""` for decorative images), plus `width` and `height`.
- Interactive elements are real `button` or `a` elements, keyboard accessible, with visible focus states.
- Each route defines its own title, meta description, canonical URL and Open Graph tags.
- Generate `sitemap.xml` and `robots.txt` in the build output.
- Lazy-load images below the fold. Optimise large images.

## Working method

1. Read every file in `reference/` except `original-bundle.html` first.
2. Propose a plan before writing code: component list, folder tree, token list, content files. Wait for approval.
3. Build in small steps: theme tokens and global styles, then `ui` components, then layout, then sections, then pages, then the deploy workflow.
4. After each step run the build and the linter and fix all errors before continuing.
5. After building, open the generated HTML files and confirm the page text is present in them.
6. Compare the result against `reference/original-bundle.html` in a browser at 1440px and at a mobile width, and list any visual differences.
7. Keep changes focused. Do not refactor unrelated files while working on a task.
8. If a requirement is unclear or the sketch is ambiguous, ask instead of guessing.

## Commands

- `npm run dev` start the dev server
- `npm run build` type-check and build for production
- `npm run lint` run ESLint
- `npm run preview` preview the production build

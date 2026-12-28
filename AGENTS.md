# AGENTS.md

A quick-start guide for AI agents working in this repository. Read this end-to-end before touching code so you can get productive on your first turn.

---

## Workflow rules (read first)

**When you finish a task, commit and push to the current working branch in small, gradual commits.**

- **Small, gradual commits** — split the work into logically scoped commits (e.g. one commit per concern: data change, component change, test change). Avoid a single mega-commit at the end.
- **Subject line only** — no commit body / message detail. Pass `-m "..."` once; do not include a HEREDOC body or a second `-m`.
- **No co-author trailer** — do not append `Co-Authored-By:` or any "Generated with Claude Code" footer.
- **Push to the current branch** — `git push` (no force). Do not switch branches, open PRs, or push to `main` from a feature branch unless explicitly asked.
- Use the result of `git branch --show-current` if you need to confirm the branch.

Example of an acceptable commit invocation:

```sh
git add path/to/changed-file.tsx
git commit -m "Refactor Intro CTA spacing"
git push
```

That's it. No body. No trailer. No `--amend` on already-pushed commits.

---

## Project at a glance

- **What it is:** Rain Zhang's personal portfolio website (live at https://rainzhang.me).
- **Four routes, two pages:** `/` and `/ja` are the same single scrolling page in two languages; `/resume` and `/ja/resume` are the resume, also the same page in two languages. There is no fifth route.
- **Framework:** Next.js 16 App Router (built with Turbopack) + React + TypeScript (strict) + Tailwind CSS 3. The App Router runs on the React 19 that Next bundles; the `react` 18.3.1 pinned in `package.json` is what Vitest and the type definitions use, so a behaviour that differs between the two majors shows up in the browser, not in a unit test.
- **Browsers:** Next 16 compiles for Safari 16.4 and Chrome, Edge and Firefox 111, and a browser older than that may get the page a missing bundle leaves: readable once the boot gate's own timer lifts the sheet, with nothing interactive.
- **Deployed on:** Vercel (`vercel.json` pins `framework: nextjs`).
- **Forms:** Contact form posts to Formspree. The endpoint lives in [lib/site.ts](lib/site.ts) and can be overridden with `NEXT_PUBLIC_FORMSPREE_ENDPOINT`.
- **Node:** `>=22.12` (`engines` in `package.json`). [.nvmrc](.nvmrc) says which version CI installs; change it there and nowhere else.

The design is deliberately quiet: one palette, one typeface, one accent, no filled panels, no shadow on the page but the soft one under a project's picture, and two interactions — details that open in place, and the section dock down the left edge. If a change adds a third interaction pattern or a second accent, it is working against the design, not with it.

**The work comes first, and it is shown.** Six projects right under the first screen, two to a line, each with its picture, its name, a sentence and its links; nothing has to be opened to see what was built. Rain chose this over a version that only polished the old order, where a visitor read text until they scrolled to a list and opened a row. It is the one place the page uses its full width. The boldness is in what is shown: the palette, the type scale and the quiet are the same as everywhere else.

**Nothing stands on a block of colour, or in a box.** Text and pictures sit on the page itself. The project pictures were once on a beige ground and then in a hairline frame, and for a day the roles, the school and the contact form were on beige panels as well. Rain turned all of it down: the panels because they made the page complicated, the ground for its colour, and the frame because it was stiff. A picture now is a sheet turned a little away from the reader, with a soft light under it and nothing around it, and the corner it comes out of is left empty. Rain picked it over the same sheet lying straight, slanted, or fading into the page. The turn and the empty corner are the point of it, so do not straighten a sheet, centre it, or draw a line round it. Everything under the projects stays as plain as it is.

**Everything else stands on two lines.** Labels on the first, what they label on the second, 200px in — the wordmark and the header's links, who-and-where and the headline, a date and its title, "How it works" and its paragraph, a skill group and its technologies, "Email" and the address, "Navigate" and the footer's links. A project's details stand on them too, under its picture. The two lines are two tokens (`--label-col`, `--label-gap`), a row on them is [LabelRow](components/site/LabelRow.tsx), and they fold into one column below 768px, all together. A new part of the page goes on them; do not give it columns of its own. The resume keeps the printed document's two columns, and shares the header's and footer's outer edges. [tests/e2e/layout.spec.ts](tests/e2e/layout.spec.ts) measures all of it in both languages.

**The one accent on the first screen is a full stop.** The headline ends on a sage dot, "." or "。", which is the dot the favicon has always carried beside its R ([Headline](components/ui/Headline.tsx)). It is the text's own punctuation in another colour; no word of a headline is ever coloured.

There is no uppercase type on the home page. Sections are headed in plain title type and labels are sentence case, because Japanese has no capitals: a small tracked label that reads as a heading in English was two grey characters the size of a caption on `/ja`. The resume page keeps the tracked label, on a rule, because its PDF is set that way.

Below the intro the home page draws no rules: sections and rows are held apart by space alone, the way the intro is, and the only hairlines left on the page are the footer's two. (The phone menu's sheet is a surface of its own and keeps the rules between its links.) Do not add a divider back to separate two things; widen the gap between them instead. The resume page keeps its rules, because it is set like the printed document — `SectionHeading` draws one only when passed `rule`.

The palette has two grounds — warm ivory, and the same palette laid on warm charcoal — and a System / Light / Dark switch in the top-right corner of the header picks between them (System, the default, follows the device). Dark is not a second design: same hue, same low chroma, same sage, each colour placed so its contrast on charcoal is what its light counterpart's is on ivory. The switch is the language switch's twin — same pill, same sliding indicator — so it adds a control, not a kind of control.

The dock was added deliberately and against the grain of that rule: the page had no persistent navigation at all below the fold. It is held to the same quiet standard — no new colour, no new shadow, no icon language, and it borrows the pill shape the technology tags already use. Do not treat it as licence for a third pattern.

---

## Directory layout

```
app/
  globals.css              Design tokens (colour, type, spacing, radius, motion) + base rules.
                           The only file in the repo with raw values.
  global-not-found.tsx     Full-document 404 for unmatched paths, outside the locale layout
  global-error.tsx         Full-document error page, for a throw in the layout itself
  robots.ts / sitemap.ts   /robots.txt and /sitemap.xml
  fonts.ts                 Albert Sans, self-hosted through next/font/local
  fonts/*.woff2            The two font files (upright; latin and latin-ext)
  icon.svg                 Favicon, applied to every route: an R and the sage dot, in both grounds
  favicon.ico              The same mark at 16/32/48px, for whatever asks for /favicon.ico
  apple-icon.png           Home-screen icon, 180px. Both are printed from icon.svg
  [locale]/
    layout.tsx             Root layout: <html lang>, fonts, metadata, generateStaticParams
    page.tsx               Renders <PortfolioPage> with that language's content
    error.tsx              What a reader sees if a page throws; keeps the layout
    resume/page.tsx        Renders <ResumePage> with that language's resume

components/
  ui/                      Primitives with no knowledge of the site: Icon, Eyebrow, TechTag,
                           Badge, TextLink, Button, Toast, Field, BulletList, and three that set
                           type: Headline (the line that ends on the sage dot), DotLine ("A · B",
                           breaking only between its parts and leaving no dot at the break)
                           and Prose (keeps ML-DSA and post-quantum in one piece)
  site/                    The page itself:
    PortfolioPage.tsx      The shell — all interactive state lives here and nowhere else
    SiteHeader.tsx         Static header, menu sheet under 768px, EN / 日本語 switch, theme switch
    ThemeSwitch.tsx        System / Light / Dark, top-right at every width
    ThemeMemory.tsx        Renders nothing; puts the chosen theme back on <html> after a locale swap
    SectionDock.tsx        The left rail that appears once the header has scrolled away
    SkipLink.tsx           The first tab stop on both pages: straight to the content
    Intro.tsx              Hero: who and where, headline, body; resume, copy email, GitHub, LinkedIn
    ResumePage.tsx         The resume page: masthead, download, two columns
    ResumeEntry.tsx        One role or project on the resume, and its meta line
    WorkSection.tsx        The projects: a card each, two to a line, details under the pair
    ProjectTile.tsx        A project's picture: a screenshot or a drawing, on a sheet turned in an open corner
    ExperienceSection.tsx  The roles, one DisclosureRow each
    DisclosureRow.tsx      One row that opens: dates, title, summary, toggle, panel
    DisclosureToggle.tsx   "Show details", the one control that opens a row or a project
    DisclosurePanel.tsx    What it opens, and all of the motion
    LabelRow.tsx           One row on the page's two lines: a label and what it labels. Every row is one
    BackgroundSection.tsx / ContactSection.tsx / ContactForm.tsx
    SectionHeading.tsx / CompanyMark.tsx / LocaleSwitch.tsx / SiteFooter.tsx
    LocaleMemory.tsx       Renders nothing; records the language being read in the cookie
    BootGate.tsx           Renders nothing; waits for fonts and images, then lifts the boot sheet
    EntranceRouter.tsx     Renders nothing; keeps data-entrance right across client navigations
    FullPageMessage.tsx    One message on a whole screen: the 404 and the two error pages
    NotFound.tsx           The 404's own words

lib/
  dockMotion.ts            The dock's maths: the lens's falloff, the pointer's distance and
                           band, and the tokens it reads
  sectionLinks.ts          The five in-page sections, shared by the footer and the dock
  boot.ts                  The boot gate's inline script and its timings
  entrance.ts              Which section a navigation arrives at
  jsonLd.ts                The Person structured data
  viewport.ts              The one viewport the layout and the 404 export (theme-color pair)
  site.ts                  Email, links, resume routes and PDFs, Formspree endpoint, locales,
                           the language cookie and the one function that writes it
  types.ts                 The content model (Copy, Experience, Project, SkillGroup, …)
  tech.ts                  Technology name -> mark file in public/tech
  content/en.ts            All English copy and content
  content/ja.ts            All Japanese copy and content
  content/resume.en.ts     The English resume, transcribed verbatim from its PDF
  content/resume.ja.ts     The Japanese resume, transcribed verbatim from its PDF
  content/index.ts         Assembles both into Record<Locale, Copy>, and the resumes
  content/error.ts         The error page's five strings, in both languages, outside Copy
  reducedMotion.ts         One function: has the reader asked for less motion
  useBeforePaint.ts        A layout effect in the browser, an effect on the server
  panelMotion.ts           Expand/collapse duration and linear() easing from content height,
                           --panel-speed and --panel-settle; the same curve read both ways
  theme.ts                 System / Light / Dark: the inline script, readTheme, showTheme, chooseTheme

middleware.ts              Sends an arrival to the remembered language, or to Japanese if the
                           first visit is from Japan

resume/                    The source the two PDFs in public/ are printed from. Reconstructed
                           from the shipped files' own measured geometry after the original was
                           lost, and verified against them line by line.
  resume.css               Page geometry and type. The only file here with raw values.
  resume.en.html           The English resume's markup
  resume.ja.html           The Japanese resume's markup
  build.mjs                Prints both PDFs with Playwright's Chromium (npm run resume)
  printed.json             What each PDF was printed from and what was written, by sha256
  solve.mjs                Solves the vertical offsets against targets.*.json
  measure.mjs              Line counts and remaining slack per block, without printing
  compare.py               Line-by-line diff of a printed PDF against the shipped one
  targets.en.json          The shipped PDFs' own baselines, in px — the solver's contract
  targets.ja.json

icon/
  build.mjs                Prints app/favicon.ico and app/apple-icon.png from app/icon.svg
                           with Playwright's Chromium (npm run icon)

share/
  card.html                The share card, set with the site's own stylesheet and typeface
  build.mjs                Prints it into public/og.png (npm run card)

public/
  rain-zhang-resume.pdf    English resume; printed from resume/, downloaded from /resume
  rain-zhang-resume-ja.pdf Japanese resume; printed from resume/, downloaded from /ja/resume
  og.png                   The share card, 1200x630; printed from share/
  logos/                   Company and school marks (feitian.png, mnt-realty.svg, sfu.png)
  projects/                Project screenshots
  tech/                    Technology marks, looked up by lib/tech.ts

tests/
  setup/vitest.setup.ts    jest-dom matchers + cleanup between tests
  setup/dom-mocks.ts       Reusable mocks: matchMedia, clipboard, rAF, scroll, location
  unit/*.test.ts(x)        Vitest + React Testing Library
  e2e/*.spec.ts            Playwright (its own tsconfig; excluded from the root one and vitest)
  e2e/fixtures.ts          Playwright's `test` with the boot gate already satisfied
  e2e/images.setup.ts      Warms every optimised image size before the browsers start

.github/workflows/ci.yml   CI: lint + typecheck + unit + E2E matrix (chromium/firefox/safari/mobile)
```

---

## Path aliases

`@/*` → repo root, configured in [tsconfig.json](tsconfig.json) and mirrored in [vitest.config.ts](vitest.config.ts).

Always import via the alias, e.g.:

```ts
import { TechTag } from '@/components/ui/TechTag';
import { en } from '@/lib/content';
import type { Project } from '@/lib/types';
```

That includes a sibling: `./Icon` is `@/components/ui/Icon`. ESLint fails a relative import anywhere in `app`, `components`, `lib`, `tests/unit`, `tests/setup` and `middleware.ts`. The two exceptions are not imports: the font files' `path` in [app/fonts.ts](app/fonts.ts), which `next/font` resolves from that file, and the E2E specs' `./fixtures`.

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server on `http://localhost:3000`. It writes to `.next/dev`, so it leaves a production build in `.next/` alone |
| `npm run build` | Production build (used in CI before E2E). It does not lint: CI's lint step is the only one |
| `npm run start` | Production server (used by Playwright in CI) |
| `npm run lint` | ESLint (`next/core-web-vitals` + `next/typescript`) over `app`, `components`, `lib`, `tests`, `middleware.ts` and the three TypeScript config files — the ESLint CLI itself, since Next 16 has no `next lint` |
| `npm run format` | Prettier over everything it formats (see Conventions for what it leaves alone) |
| `npm run format:check` | The same without writing; CI runs it |
| `npm run typecheck` | `tsc --noEmit` for the app and unit tests, then again for `tests/e2e` through its own tsconfig |
| `npm run test` | Vitest unit tests (one-shot) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run test:coverage` | Vitest with v8 coverage (`coverage/` output) |
| `npm run test:e2e` | Playwright across all configured projects |
| `npm run test:e2e:ui` | Playwright UI mode |
| `npm run resume` | Print both resume PDFs into `public/` from `resume/` (on a Mac: the Japanese one is drawn in Hiragino Sans there, and in Noto Sans CJK JP anywhere else) |
| `npm run resume:measure` | How many lines every block of the resume sets to, and the room left on its last line. English unless told otherwise: `npm run resume:measure -- ja` |
| `npm run resume:solve` | Re-solve the resume's vertical offsets against the shipped PDFs' baselines, and write them into `resume.css`. One language a run, English by default: `-- ja` for the other |
| `npm run icon` | Print `app/favicon.ico` and `app/apple-icon.png` from `app/icon.svg` |
| `npm run card` | Print `public/og.png` from `share/card.html` |

**Before claiming a task is done**, run at minimum: `npm run lint && npm run format:check && npm run typecheck && npm run test`. Add `npm run test:e2e` if your change is observable in the browser (DOM, routing, interactions, layout).

---

## Design tokens

[app/globals.css](app/globals.css) is where values live — colours, type sizes, spacing, radii and motion. [tailwind.config.ts](tailwind.config.ts) gives the tokens Tailwind names, so components write `text-ink-2`, `border-rule`, `duration-base`, `pt-section` — never a hex code, a type size or a millisecond count.

**What has to be a token, and what need not be.** A colour, anything on the type scale (size, tracking, leading, family) and anything that times motion is always a token: [tests/unit/styles.test.ts](tests/unit/styles.test.ts) scans `app`, `components` and `lib` and fails on an arbitrary one (`text-[13px]`, `bg-[#fff]`, `duration-200`). So is a length used in more than one place — the switches' height, a row's minimum, the bullet indent, the header's top padding. A length used once, by the one component that owns it (a pill's padding, the toast's widest, the hero's own measures), may be written where it is used as an arbitrary utility; it would only be a name with one reader. The same test checks the other direction: every `var(--…)` in the Tailwind config is declared in the stylesheet.

A value the stylesheet cannot hand over is copied out where it has to be, with its reason beside it: the two theme colours in [lib/site.ts](lib/site.ts) (a meta tag cannot read a custom property), the favicon's fills, `bootFadeMs` in [lib/boot.ts](lib/boot.ts) (an inline script), the dock's `BASE` and `SPREAD` in [lib/dockMotion.ts](lib/dockMotion.ts) (tuned to `--dock-pitch`), and the print source in `resume/`. The share card copies nothing: `share/card.html` links the stylesheet itself.

- **Dock:** `--dock-pitch` (40 — centre to centre, and the button's own height, so n bubbles are exactly n x pitch tall; `SPREAD` in [lib/dockMotion.ts](lib/dockMotion.ts) is 0.95 x this, so retuning one means retuning the other), `--dock-dot` (10 — the nominal diameter, scaled between 0.7 and 1.5 by the lens), `--dock-rise` (10 — the travel on the way in, the same distance the first screen rises) and `--dock-reach` (120 — how far right of the rail a pointer is felt, clamped at runtime to the gutter that actually exists). `--dock-hit` and `--dock-inset` **step at 1176px**: 36/12 below it — the container is 1080px with its gutters inside it, so up to a 1080px window the content column starts at exactly 48px and the rail's box has to end there — and 44/16 above it, by which point the space beside the column has grown to 96px. That step is a media query, not a width read in JavaScript, for the same reason the 640px gate is one.
- **Colour:** `--paper`, `--sheet`, `--surface`, `--surface-2`; ink scale `--ink`, `--ink-hover`, `--ink-2`, `--ink-3`; rules `--rule`, `--rule-strong`; accent `--sage`, `--sage-strong`, `--sage-tint`; `--selection`; and two semantic colours, `--clay` (errors) and `--ochre`. Every one has a dark value too (below), as do `--shadow-toast`, `--shadow-sheet` (the light under a project's sheet), the two mark filters `--mark-invert` / `--mark-outline`, and `--shot-dim`, which takes a tenth off the brightness of a screenshot on charcoal; all three filters are `none` on ivory.
- **Type:** one family. `--font-sans` is Albert Sans from [app/fonts.ts](app/fonts.ts); `--font-sans-jp` is the same stack with the reader's Japanese face in it, and `html[data-locale='ja']` swaps it in. The size scale runs `--text-label` (12) through `--text-hero`, with `--text-pill` (12.5) for the words inside a tag or the language switch.
- **The order of a type stack is load-bearing.** A font-family list is read left to right, per character, and stops at the first family that has the glyph. `--font-albert` is two families — the face, and the metric-matched fallback `next/font` cuts from local Arial, which has every Latin glyph — so the latin-ext family is listed *before* it (its `unicode-range` keeps it to the characters the main file lacks), and the generic families come last, in the stylesheet and nowhere else. `app/fonts.ts` passes no `fallback` list for the same reason: `next/font` would write it into `--font-albert`, and a generic family in the middle of a stack ends it. For years the latin-ext file could not be reached at all.
- **Japanese is pinned on Apple devices.** Left to the browser it came out differently in each: Chrome and Firefox drew regular and medium with one face, Safari used the system's tighter interface variant. Three `@font-face` rules in `globals.css` define `'Hiragino Sans Pinned'` from `local()` faces — 400 → W3, 500 → W4, 600 → W5, the printed resume's ladder — and the Japanese stack names it ahead of `system-ui`. Each `src` ends on a face every Apple device has (W3 or W6), because a face that cannot load sends its text to the *next family*, not to a neighbouring weight, and older iOS ships only some of the weights. Nothing is fetched. Where there is no Hiragino — Windows, Android, Linux — the family does not exist and the system's own Japanese face is used, as before. This could not be checked on a real iPhone when it was written.
- **Japanese is set, not only translated.** On `/ja`, `line-break: strict` keeps ー and the small kana with the character before them, and `text-spacing-trim` takes the blank half off an opening bracket that starts a line. Headings and the words in the label column (`.label`) use the face's own proportional widths (`palt`) with no Latin tracking on top. All of it is progressive: a browser or a face without the feature draws what it always drew. To see it, the test machine needs a Japanese face that has these tables, Hiragino or Noto Sans CJK JP.
- **Spacing and layout:** `--container` (1080), `--gutter` / `--gutter-mobile`, `--label-col` (176 — as wide as the longest label in either language needs on one line, which is the education dates in Japanese) and `--label-gap` (24), which together are the page's two lines and reach the components as `md:grid-cols-lines` and `gap-x-lines`, `--reading-col`, `--measure` (37.74em, sixty of Albert Sans's own 0) and `--measure-wide` (39em — the measure with a bullet's indent added), never in `ch`, which Safari may read off the latin-ext file, where there is no 0, `--bullet-indent` (18), `--dot-gap` (0.9em — the space a middle dot hangs in, see [DotLine](components/ui/DotLine.tsx)), `--section-gap` and `--resume-aside` (the resume's: the air between its sections, and its second column, which narrows with the page so the first keeps its line length), `--hero-pad` (80, 64 on phones), and `--header-pad` (36 — the air above the header's row, and above the phone menu's, so opening the menu moves nothing). `--switch-height` (22) is an option of either header switch. `--hit-min` (44) is the least a control should be to a finger; see `.hit-y` under Accessibility.
- **Home page spacing.** With no rules, five gaps carry the structure: `--section-space` (144, 104 on phones) into each section after the first, `--section-space-first` (32 / 48) into the projects, short enough that the first screen shows two of them, `--heading-space` (36 / 24) from a section's heading to its first row, `--row-space` (56 / 48) between rows, and `--card-space` (72 / 56) between one line of projects and the next. The phone values are on `:root` and the wider ones in a `min-width: 640px` block.
- **Two grounds, one palette.** The light tokens live on `:root`. The dark ones are written **twice, identically**: once under `@media screen and (prefers-color-scheme: dark)` for `:root:not([data-theme='light'])` (System), once under `@media screen` for `:root[data-theme='dark']` (an explicit Dark). CSS cannot share one block between a media query and a selector; [tests/unit/theme.test.ts](tests/unit/theme.test.ts) fails if the two drift apart or a light colour token has no dark value. Change a colour in one, change it in both. `screen` on both is what keeps a printed resume on ivory. In the dark blocks the surfaces step *up* from the paper, because a fill darker than the ground cannot be seen. `color-scheme` is declared with the palette, so form controls and scrollbars follow the ground.
- **More contrast, for whoever asks for it.** The palette is quiet on purpose — a field's border is 1.5:1 against the page. A reader who has turned on their system's "increase contrast" setting gets a second set of the same hues, in three `prefers-contrast: more` blocks after the dark ones: text past 7:1 and every line past 3:1, on both grounds. Nobody else sees any of it, and it is the answer to a request for stronger lines — do not raise them for everyone. [tests/unit/theme.test.ts](tests/unit/theme.test.ts) computes the ratios.
- **How the theme reaches the page** ([lib/theme.ts](lib/theme.ts)). System is the *absence* of `data-theme` and needs no JavaScript, so a reader with scripts off still gets their device's theme. Only an explicit Light or Dark is written — to `localStorage` under `portfolio.theme`, and to `<html>` by an inline script placed beside the boot script as the first thing in `<body>`, so the first paint is already right (the pages are prerendered; the server never knows the choice). A locale change remounts `<html>` and drops the attribute, exactly as it drops `data-boot`; [ThemeMemory](components/site/ThemeMemory.tsx), in the layout, puts it back in a layout effect before that commit paints. `chooseTheme` withdraws transitions for one flushed frame (`data-theme-switching`) so nothing fades its colour behind a ground that has already changed; the theme pill is the one exemption. The theme pill's position and the selected icon are styled from `<html>`'s attribute, not React state, so they are right on the first paint; `aria-checked` alone comes from state. The script touches nothing but the attribute: the `theme-color` metas are React's, so `showTheme` repoints them after hydration.

### Motion

The motion tokens in the `:root` block of `app/globals.css` drive every transition on the site:

| Token | Value | Used by |
| --- | --- | --- |
| `--duration-fast` | 150ms | colour, border and background changes on links, buttons and fields |
| `--duration-base` | 220ms | the two header pills and their options, the toast, the dock's label, the boot sheet; the fallback before a panel is measured |
| `--duration-slow` | 320ms | the section dock's active fill, closing a ring into a disc; a project's sheet turning toward a pointer |
| `--ease-out` | `cubic-bezier(.2,.6,.2,1)` | all of the above but the dock's fill, which takes `--ease-panel` |
| `--panel-speed` | 2435 | expand / collapse: the glide, in **pixels per second** — not a duration |
| `--panel-settle` | 460ms | expand / collapse: the one landing every panel shares, decelerating from `--panel-speed` |
| `--panel-fade` | 370ms | expand / collapse: every panel's fade, its content settling `--panel-rise`, and its chevron turning. The three panel tokens were 2800, 400ms and 320ms; each moved about 15% slower together, which slows the whole motion by that much without changing its shape |
| `--panel-rise` | 8px | how far a panel's content settles down into place as it fades in, over `--panel-fade`, so it unfolds out of the row rather than appearing under it |
| `--ease-panel` | `cubic-bezier(.3,.45,.15,1)` | a panel in a browser without `linear()`; the dock's ring |
| `--duration-enter` | 620ms | the first-screen entrance, and a section's arrival |
| `--duration-dock` | 420ms | one section-dock bubble's rise and fade |
| `--dock-step` | 90ms | the dock's stagger. **Not `--enter-step`:** at 60ms against a 420ms travel on a curve as front-loaded as `--ease-enter`, all five beats overlap and the column reads as one fade rather than a cascade |
| `--duration-dock-all` | 600ms | `--duration-dock` + 2 x `--dock-step` — the spine's own draw, and the delay on the rail's `visibility` so the exit is never cut short |
| `--enter-step` | 60ms | one beat of the entrance stagger (`.enter-1` … `.enter-5`). A unit test fails if a beat is declared and not used, or skipped |
| `--ease-enter` | `cubic-bezier(.16,1,.3,1)` | the entrance, and the dock's rise and spine; most of the movement is over early |

Change one number there and the whole site changes with it. A `prefers-reduced-motion: reduce` block at the bottom of the same file zeroes every duration **and delay**, and what scrolls the page from a script in [PortfolioPage.tsx](components/site/PortfolioPage.tsx) asks `prefersReducedMotion()` first.

`.enter` (rise and fade) and `.enter-fade` (fade only) are the two entrance classes, both declared in `globals.css` so no component carries a millisecond count. Use `.enter-fade` on anything with a `position: fixed` descendant — a transformed ancestor would become its containing block for the length of the animation, which is why the header uses it and the menu sheet does not move.

---

## Information architecture

`/` (English) and `/ja` (Japanese) are the same single page:

intro → Projects → Experience → Background (education and skills) → Contact → footer.

`/resume` and `/ja/resume` are the second page: masthead → Download PDF → Experience and Projects beside Skills and Education. It carries the site's header and footer but no section dock, and its in-page links point back at the home page — `SiteHeader` takes a `homeHref` and `SiteFooter` a `sectionBase` for exactly that, empty on the home page and `localeHome[locale]` on the resume.

Section `id`s are English in both locales (`experience`, `work`, `background`, `contact`, plus `top`) because hash links and the footer nav depend on them. Only the labels are translated. A unit test asserts every in-page `href` — the header nav plus [sectionLinks](lib/sectionLinks.ts), which the footer and the dock share — points at a section the page actually renders.

In `sectionLinks`, **`id` is the element the dock watches and `href` is where the link goes**, and for Introduction they differ: it watches `#intro` (a real section an `IntersectionObserver` can answer for) and goes to `#top` (the document top, where the wordmark and the footer's "Back to top" also go). `#top` can never be the watched element — it wraps the whole page, so it always intersects and would pin the active section to the first one forever. Use `targetId(link)` to navigate, never `link.id`.

`copy.nav` is the header's list and includes the resume page but not Background; `sectionLinks(copy)` is the five real sections. They are different sets on purpose, and no filter of one produces the other.

---

## Routing and localization

Both languages come from one `app/[locale]` tree:

- `generateStaticParams` prerenders `en` and `ja`; `dynamicParams = false`, so anything else 404s.
- There is no `app/layout.tsx`. `app/[locale]/layout.tsx` owns `<html lang>` and `data-locale` for the four valid routes. `experimental.globalNotFound` makes `app/global-not-found.tsx` answer unmatched paths at the routing level in both development and production; it supplies its own document, global CSS, fonts and theme script because no locale layout wraps it. Keep this boundary when changing the 404 page: a root `app/not-found.tsx` without `app/layout.tsx` causes a persistent build error in `next dev` after an unknown URL. It also exports its own `metadata` and `viewport`: with no layout above it nothing else supplies a title or a theme-color, and the tab read as the raw address. [app/global-error.tsx](app/global-error.tsx) is its twin for a throw in the layout itself, and [app/[locale]/error.tsx](app/[locale]/error.tsx) catches a throw in a page while keeping the layout — without them a client error replaces the document with Next's bare "This page couldn’t load". All three are one [FullPageMessage](components/site/FullPageMessage.tsx).
- `/` is rewritten to `/en` internally and `/en` redirects to `/`, and `/resume` and `/en/resume` are the same pair (both in [next.config.mjs](next.config.mjs)), so each language has exactly one canonical URL per page. Redirects are evaluated before rewrites and a rewrite does not re-enter them, so there is no loop. The rewrite is also what stops `/resume` being read as the `[locale]` segment and 404ing under `dynamicParams: false` — add a route here and it needs its own pair.
- **Addresses the site used to answer at still do.** The resume was `/Rain Zhang Resume.pdf` until May 2026 and `/Resume.pdf` before that, and both went out in applications, so `formerAddresses` in [next.config.mjs](next.config.mjs) sends them — and `/index.html` — where they now live, permanently. `guessedAddresses` (`/cv`, `/cv.pdf`, `/ja/resume.pdf`, `/ja/cv`) were never addresses at all, only the obvious thing to type, so those are temporary. A redirect's `source` is matched percent-encoded (`%20`, never a space) and without regard to case, which is why there is no separate `/resume.pdf` entry. Rename a PDF and its old name goes in the first list.
- **hreflang names three things:** `en-CA`, `ja`, and `x-default` at the English URL — the page for a reader neither language was aimed at, and what a page that picks a language for its reader is expected to declare. The layout, the resume page and [app/sitemap.ts](app/sitemap.ts) all state it; change one and change all three.
- **A nested page's metadata replaces the layout's one key at a time.** `app/[locale]/resume/page.tsx` restates `alternates`, `openGraph` and `twitter` in full; drop one and the resume page silently advertises the home page's canonical URL and `og:url`.
- **Which language an arrival gets, in order:** the `portfolio.locale` cookie if it holds a language this site has; otherwise `x-vercel-ip-country` — `JP` gets Japanese, everyone else English. Location decides the first visit of all and is never consulted again. [middleware.ts](middleware.ts) is where this lives; it 307s `/` to `/ja` and `/resume` to `/ja/resume`, and its matcher is an explicit list of the English routes, never a pattern: a catch-all would match `/ja` and redirect it to itself. It only ever redirects *into* Japanese, so a link to `/ja` is never bounced back to `/`. Local `next dev` has no country header, so an unremembered `/` stays English.
- **Two things write the cookie, both in the browser.** [LocaleSwitch](components/site/LocaleSwitch.tsx) writes it on a click, and [LocaleMemory](components/site/LocaleMemory.tsx) — mounted in the layout, renders nothing — writes the language of the page being read, so a reader who arrived at `/ja` from a link or from the geo redirect is opened in Japanese next time too. Both go through `rememberLocale` in [lib/site.ts](lib/site.ts); do not write `document.cookie` for this anywhere else. A deliberate choice always wins, because the switch writes the cookie before it navigates.
- **The middleware steers arrivals only, and tells them apart by `Accept: text/html`.** Next strips the `RSC` and prefetch headers — and the `_rsc` query it appends — before middleware sees the request, so what the request asks for is the only thing left to go on. This matters: the switch prefetches the other language through `next/link`, and a prefetch of `/` answered with a redirect back to `/ja` is cached as the answer for `/`, after which clicking EN lands back on Japanese. E2E requests that mean to test the redirect must send a browser-like `Accept` header (`ARRIVING` in [tests/e2e/i18n.spec.ts](tests/e2e/i18n.spec.ts)).
- The switch uses `next/link`, so the other language is prefetched and both routes stay crawlable.

There is **no `app/layout.tsx`** and no locale React context. `app/[locale]/layout.tsx` is the root layout, which is what makes `<html lang>` and `data-locale` actually change per route. Content is passed down as a plain `copy` prop from the page — no `locale === "ja" ? … : …` anywhere in JSX.

---

## Content

Everything a recruiter reads is in [lib/content/en.ts](lib/content/en.ts) and [lib/content/ja.ts](lib/content/ja.ts), typed by [lib/types.ts](lib/types.ts). Updating site content means editing a content file, **not** the JSX.

- **Adding a project** is one object in `projects`, in the order it should appear, which is also how they pair up: first beside second, third beside fourth. The card, the panel, the pills and the links all follow. `maintained: true` adds the "Actively maintained" badge beside the dates. Pills are facts and have a line to themselves; `links` (live site, repository) are actions and render on the line under them, beside the toggle, never inside the panel. `links` may be `[]`, and that line is then the toggle alone. A project carries an `image` or a `diagram`, one and not both ([tests/unit/WorkSection.test.tsx](tests/unit/WorkSection.test.tsx) holds it to that).
- **A project's picture** is a screenshot on a sheet, turned 15 degrees in a corner left open beside it ([ProjectTile](components/site/ProjectTile.tsx), and `.work-tile` and `.work-sheet` in `globals.css`). Turned any less it looks crooked, not turned. The sheet shows the whole width of the window, so a screenshot has to be a complete one: no button or panel cut by its right edge. A fade into the page was tried as well and turned light screenshots to smoke on charcoal. Screenshots go in `/public/projects/` as WebP, 1760px wide, which is what the largest sheet asks for on a 2x desktop with a little over. `image` is `src`, `alt` and, if the product is all small type, a `scale`: at the shared size the WebAuthn platform's 14px labels came out at 4px and the picture was a grey field, so it is drawn 1.765 times larger. That number is where the sheet's right edge falls between the page's two columns and its bottom edge between two rows of the form; change one and look at both edges. The alt text describes what the sheet shows of the picture, not what was cropped off. `work-site` is a picture of this site: retake it when the first screen changes, on ivory, at 1056×560 and 5/3x, cut to 1760×932. At that size the sheet's lower edge falls between the projects' heading and their pictures.
- **A project with nothing to photograph** has a `diagram`: up to three steps, each a `part` and a `note`, drawn as rings on a hairline with the sage disc on the last, which is the project itself. It is on a sheet too, of `--sheet`, so that the six belong together. Say nothing in it the write-up does not.
- **Adding an experience** is one object in `experiences`. `mark` is optional — omit it and no logo renders. `related` may be `[]`, which drops the related-work block. `current: true` marks a role that is still held: the structured data in [lib/jsonLd.ts](lib/jsonLd.ts) names that role and its organisation as the present job, and names neither when no role carries it — the first row is the most recent role, not necessarily a current one.
- **Technology pills** are looked up by name in [lib/tech.ts](lib/tech.ts). A name mapped to `null` still renders as a plain pill, so nothing breaks if a mark is missing. Trim a mark to its ink before adding it: every one is drawn in a 12px box, and padding in the file makes it look undersized beside its neighbours. A mark that is a word rather than a glyph (FIDO's) gets a wider box from `WORD_MARK`. Adding one: drop the file in `/public/tech/` and add a line to `TECH_ICONS`.
- **The wording is as quiet as the design.** Plain, short sentences that say what was built and how, in the first person where there is one. No claims about it: "the company's first", "from scratch" and "production" were all true and all came out. One comma style in English, with the comma before the last "and". Japanese is です・ます throughout and written as Japanese rather than translated: places go from large to small (カナダ・バンクーバー), a strata is a マンション, a credential is 認証情報, the job is エンジニア (デベロッパー on its own is a property developer), and a student has a 専攻, not a 学士. The two languages say the same thing, and so do the page and the resume.
- **Edit both locales.** [tests/unit/content.test.ts](tests/unit/content.test.ts) fails if ids, hrefs, technology arrays, marks or skill items drift apart between `en` and `ja`, so you cannot forget one. Only prose differs. A resume href is the one exception: `/resume` and `/ja/resume` legitimately differ, so `shape()` strips the `/ja` prefix before comparing and a separate test pins the prefix itself.
- **The resume is a transcription, not content you write.** [lib/content/resume.en.ts](lib/content/resume.en.ts) and [resume.ja.ts](lib/content/resume.ja.ts) are the two PDFs in `public/`, word for word and in their own order — nothing added, reworded or left out. They are deliberately *not* derived from `copy.experiences` / `projects` / `skills` / `education`, which say different things, and they are outside `Copy` so the home page does not ship them. The PDF is now generated from [resume/](resume/) rather than being the thing you replace: reword `resume/resume.en.html` or `resume.ja.html`, run `npm run resume`, then carry the same words into the content file. [tests/unit/resumeSource.test.ts](tests/unit/resumeSource.test.ts) fails if the two say different things. [tests/unit/resumePrinted.test.ts](tests/unit/resumePrinted.test.ts) fails if a PDF is not the one `npm run resume` last printed from the source as it stands, or is more than one page. The two were written separately rather than translated, so they match in structure but not in line count; [tests/unit/resume.test.ts](tests/unit/resume.test.ts) checks what they share and deliberately not what they do not.
- **Never add claims the English page does not make** — JLPT levels, language proficiency, visa or residency status. The same test guards a blocklist of these in *both* locales, and over the resume as well as the page.

---

## Images

Two rules, and the ESLint config depends on them:

- **`next/image`** for project screenshots, drawn with `fill` on a sheet of a fixed ratio, so space is reserved before they load, with `loading="eager"`. The hero is type only — it carries no image. `sizes` in [ProjectTile](components/site/ProjectTile.tsx) is the width a screenshot is really drawn at, per breakpoint, and on a phone seven tenths of it: a phone draws three pixels to the unit, and a picture this small looks the same at two.
- **Nothing on the page is lazy.** The screenshots and the technology marks load eagerly, because the boot gate can only wait for a request that exists. A lazy image below the fold would come in one at a time under a reader who scrolls, which is what the gate is there to prevent. The marks are two or three kilobytes each and about 80KB for the set.
- **Keep the source files the size they are drawn.** The technology marks are 48px on their longer side, four times the 12px they render at, which is more than a 3x phone can show; the company and school marks are 72px tall, four times their 18px; the screenshots are 1760px. At eight times, which is what they were, the marks alone were 117KB of every first visit and are now 44KB. `public/` was 9.7MB and is now 1.2MB, and almost all of the difference was a 2048px PNG being downloaded to draw a pill glyph. Before adding an asset, check its pixel dimensions against the box it goes in.
- **Plain `<img>` with explicit `width`/`height`** for technology marks and company logos — they are 12–26px tall, several are SVG, and this avoids turning on SVG handling in `next/image`. [.eslintrc.json](.eslintrc.json) therefore keeps `@next/next/no-img-element` **off**; do not turn it back on.
- A company `mark` in the content files carries the file's own dimensions; [CompanyMark](components/site/CompanyMark.tsx) renders every one at a shared 18px height and derives the width from that ratio. A square logo and a wordmark four times as wide have to weigh the same. They stand in the label column under the dates — at the end of the date's line on a phone — and never in front of a title: they are 26, 36 and 74px wide, and there they gave every title a left edge of its own.
- A mark may also declare `scale`, an optical adjustment against that shared height for when equal ink still does not read as equal weight — MNT's compact square carries `1.45`, since a single glyph needs noticeably more height than a wide wordmark to carry the same weight.
- **That height is ink, not canvas.** `mnt-realty.svg`'s `viewBox` is cropped to its drawn pixels and `feitian.png` is trimmed to its ink — the wordmark and the line under it — with no padding, so 18px of box is 18px of visible mark. Before adding a logo, check its file for padding and crop it: the `viewBox` of an SVG, never its path data or its `<style>` block.

Images, technology badges and every control carry `.no-copy` (see `globals.css`), so a click or a double-click on one leaves no text selection and images cannot be dragged out. Prose, panel bodies and the contact links are deliberately left selectable — copying those is the point. A browser's own "copy image" is not blocked; suppressing the context menu to do that is not worth what it breaks.

The favicon is the site's own mark, and it is held to the page's rules rather than a logo's:

- **It is the first screen in one character.** A capital R in Albert Sans and the sage dot, set as the full stop that "Hello, I'm Rain Zhang." ends on, on a tile of the paper — one typeface, one accent, no shadow. It replaced a traced R standing on a sage drop shadow, and a coloured shadow is the one thing the page never draws. Keep the tile a rounded square: an R in a circle is the registered-trademark sign.
- **[app/icon.svg](app/icon.svg) is the mark; the other two are printed from it.** `npm run icon` ([icon/build.mjs](icon/build.mjs)) draws `favicon.ico` (16, 32 and 48px) and `apple-icon.png` (180px and opaque, the mark at 160 on a full sheet of its own paper) in Chromium. Never edit a raster.
- **The R is the font's own outline at weight 528, not a tracing** — fontTools' instancer over `app/fonts/AlbertSans-Upright-latin.woff2`, scaled so the 700-unit cap height is 40 of the canvas's 64. 528 is the weight whose stem is exactly 6 units: 1.5px in a tab, three whole pixels on a 2x screen. The stem's two sides, the cap line, the baseline and the dot's whole box sit on even units for the same reason. Move one off and the mark goes soft at 16px, which is the only size most readers ever see it at.
- **It carries both grounds, and asks the browser which.** The fills are attributes, in the light palette, and a `prefers-color-scheme: dark` block repaints the three for charcoal. It answers to the browser and not to the site's own switch on purpose: the strip the icon sits on is the browser's. Attributes and not classes alone, so that stripping the `<style>` block costs the dark ground and never the mark. The six values are raw because an image in a tab cannot read a custom property; [tests/unit/favicon.test.ts](tests/unit/favicon.test.ts) fails if they part from the tokens.

Marks are shown in their original colours and are never tinted or greyscaled — with one deliberate exception, on the dark ground only. Eight technology marks have black that vanishes on charcoal; `MARK_ON_DARK` in [lib/tech.ts](lib/tech.ts) inverts the ones that are black-and-white and nothing else (which is the brand's own reversed mark) and traces the ones with real colour in a hairline of ink. Both filters are tokens that are `none` on ivory. Company logos are never touched. `mnt-realty.svg` carries its own `<style>` block — that block is what makes it blue, so an "optimisation" pass that strips it will silently turn the logo black. `feitian.png` was a JPEG of blue on white: it is trimmed to its ink and matted to alpha, because the page background is cream and a surviving white field reads as a card behind the mark. [tests/e2e/assets.spec.ts](tests/e2e/assets.spec.ts) guards both.

---

## Loading and performance

- **The boot gate.** The first load of a session is covered by a sheet of paper — the wordmark and one filling hairline on `--paper` — until every image and font the page needs has arrived. It exists because the marks and screenshots used to appear one at a time on a slow machine, and a screenshot inside a closed panel did not begin loading until the row was clicked, so it drew in half under the reader. [lib/boot.ts](lib/boot.ts) holds the timings and the reasoning; [BootGate](components/site/BootGate.tsx) does the waiting; the CSS is at the foot of [globals.css](app/globals.css).
- **Everything about the gate is off until a script turns it on**, and that is the whole safety argument. `#boot` is `display: none` and the entrance animations are untouched until the inline script — the first thing in `<body>`, before `#boot` is parsed, so there is no frame of page underneath — raises one and holds the other. A sheet that only a script can raise cannot be left up by a script that never ran, so **the page is still readable and navigable with JavaScript off**, exactly as it was before the gate existed. Do not invert this. In particular `data-boot` lives on `<html>`, which React owns too: a locale change replaces the tree and takes the attribute with it, and losing it has to lower the sheet rather than raise it.
- **Three states, not two.** `pending` → the sheet is opaque and the entrance is held. `leaving` → the sheet is fading and the entrance is let go in the same moment, so the first screen comes up through the last of the sheet (see "The hold is released at `leaving`" below). `done` → the sheet is out of the page. The handoff out of `leaving` is a `transitionend` with a timer behind it, because a backgrounded tab never fires one.
- **The entrance is withdrawn, not paused — and held at its own `from`.** `animation-play-state: paused` is the obvious way to hold `.enter` and it does not work: an animation held from before it ever started never resumes in Chrome — the play state goes back to `running` and the current time stays at zero for good. So the rule at the foot of `globals.css` uses `animation: none`. But that alone leaves the element at its *finished* state, which is the bug that shipped: the sheet faded away over a page that was already drawn, and the moment the animation came back the whole first screen blinked out and arrived a second time. The held state therefore restates the keyframe's `from` by hand — invisible, plus the 10px rise for `.enter` but not for `.enter-fade`, whose whole reason for existing is to keep a transform off the header. `animation-fill-mode: both` then puts the restored animation on that exact state for the length of its delay, so nothing moves at the handover. [boot.spec.ts](tests/e2e/boot.spec.ts) samples the heading's opacity every frame and fails if it ever drops.
- **The entrance starts from 0.01, and must not start from 0.** Nobody can see the difference. Chrome, though, keeps no record of what it paints at an opacity of exactly 0 and does not go back for it as the opacity rises, and the whole page arrives that way: there was no largest contentful paint at all, so Lighthouse and PageSpeed reported an error where the performance score should be. With it, the page scores 100 on a desktop and about 90 on a throttled phone, where what is left is the gate's own wait. [boot.spec.ts](tests/e2e/boot.spec.ts) fails if the record goes missing again.
- **One thing arrives per navigation.** `data-entrance` on `<html>` says what: the first screen, or the section the reader came for. Every link in the resume page's header and footer goes to a section of the home page, so arriving part-way down it is ordinary — and the first screen's cascade is wrong there twice over. `#experience` carries the last beat of that cascade, so arriving at it meant waiting out every beat of an intro nobody could see; `#work` and `#contact` were not in the cascade at all, so they simply appeared. Each of the four sections now has its own single-beat arrival, and it is the only thing that moves — see [lib/entrance.ts](lib/entrance.ts) and the arrival block in [globals.css](app/globals.css).
- **The attribute is set by the inline script first, and by the router after.** The server never sees a fragment, so a React prop would render the settled page, paint it, and only then hide the deep-linked section to animate it in — the same flash the boot gate had. The script in `<body>` sets it before anything is parsed; `EntranceRouter` keeps it right across client navigations, and it lives on the shared layout so that leaving the home page clears it, otherwise a stale value silences the resume page's own entrance. Nothing after the attribute needs JavaScript: the arrival is a CSS animation with `animation-fill-mode: both`.
- **The id in those selectors is load-bearing.** `html[data-entrance='work'] #work` has to outrank the blanket that settles `.enter` and `.enter-fade` beside it, and the boot hold has to outrank both — which is why the hold lists the four section ids as well as `.enter`. Rewrite any of the three with a different specificity and the wrong thing animates.
- **The hold is released at `leaving`, not at `done`,** so the first screen arrives through the sheet's last 220ms instead of waiting for it. Holding to the end left a third of a second of paper on paper with nothing in it. The overlap is free: the sheet is `--paper` over a `--paper` page, so all it dims is text that is fading up anyway.
- **The sheet stays blank for `--boot-reveal`** before the wordmark fades in, because most boots are over well inside it and a wordmark that appears and immediately leaves is its own kind of flash. Under `prefers-reduced-motion` the mark is not rendered at all: the global reduced-motion block forces every delay to 0.01ms, so nothing can hold it back there.
- **Nothing waits on a frame that may never come.** A backgrounded tab paints none, so `requestAnimationFrame` is raced against a 50ms timer, and every image carries its own budget for the stall that fires neither `load` nor `error`. `img.complete` is true for a 404 as well as for a cached hit, which is why a missing file cannot hang the gate. The image scan is two passes and never a loop: `document.images` is live, and iterating it until it comes back clean is how a gate hangs forever.
- **No content is hidden waiting for JavaScript below the fold.** There is no scroll-reveal. The first screen fades and rises in once, through a CSS animation with `animation-fill-mode: both` — no *content* below the fold waits on a scroll position. The section dock is the one scroll-driven thing on the page, and it is an additional control rather than content: with JavaScript off it never appears and the header and footer navigation still work. Changing language replaces the tree, so the same animation replays and the new language settles in rather than snapping in.
- **With scripting off, every panel is open.** A row is opened by a script, so without one nothing could ever show what its panel holds — and that is the detail the page exists for. `@media (scripting: none)` in `globals.css` opens every panel the way the print rules do, and gives the second panel of a pair of projects a grid row of its own, since the place they normally share would show one on top of the other. One hook class goes with it: `.needs-script` is `display: none` there and on paper, and it is on the controls only a script can answer — the row toggle, the "Related work" block, both copy buttons, the theme switch and the phone menu button. The contact form posts natively and the footer navigation is plain anchors, so those stay. A new control that does nothing without JavaScript takes the class; [tests/unit/styles.test.ts](tests/unit/styles.test.ts) lists the files that carry it. Both rules are unlayered on purpose: inside a Tailwind layer they would lose to the `flex` or `inline-grid` on the same element.
- **Fonts** are self-hosted through `next/font/local` with `display: swap`, a preloaded latin subset, a latin-ext subset fetched only when a character asks for it, and a metric-adjusted fallback — no flash of default text and no reflow. (That lazy fetch depends on the order of the stack; see "The order of a type stack is load-bearing" under Design tokens.) **Upright only.** Nothing on the site is italic, and a face declared in [app/fonts.ts](app/fonts.ts) is preloaded whether or not a glyph of it is drawn; the italic one cost 34KB on every first visit, which the boot gate then waited for. Add it back there if italic text is ever wanted. Japanese has no face in the design system: `/ja` uses the reader's own Japanese font rather than downloading one — Hiragino Sans, pinned by weight, on an Apple device, and the system's face anywhere else.
- **Expand/collapse** keeps panel content in the DOM at all times, so opening is instant; the row animates `grid-template-rows` and `opacity`, and its content settles `--panel-rise` on a transform, which the measured height never sees. The transition delay in `.disclosure-panel` applies to `visibility` alone, which is what keeps a closed panel's links out of the tab order without also holding up the collapse.
- **Panels share one motion, not one duration.** Content heights run from about 430px to nearly 1200px on a phone. Every panel moves off at `--panel-speed` at once, glides at it, and comes to rest over the same `--panel-settle`; a panel of height H rides the last H pixels of that one motion, so a taller row only glides for longer, and one shorter than the settle joins it part-way. [DisclosurePanel](components/site/DisclosurePanel.tsx) measures its own content with a `ResizeObserver` and sets `--panel-duration` and `--panel-ease` — a CSS `linear()` easing — from the two tokens (see [lib/panelMotion.ts](lib/panelMotion.ts)). The transition is still CSS, so an interrupted one reverses itself. Change the tokens to retune every row at once — never hard-code a duration or an easing on a panel.
- **A duration in proportion to height is not one speed.** That is what the panels had before, and it matched only the *average* speed: it stretched one easing curve over a longer time, and stretching a curve stretches its shape. The tall rows took twice as long to get up to speed and twice as long to settle, so in the part anyone sees — the first few hundred pixels under the row — they were visibly the slow ones: 60ms in, the MNT project had opened 24px less than the FEITIAN entry. Now every row is 122px open after 50ms and 243px after 100ms, in both directions, and every one has the same distance left 100, 200 and 300ms before it stops. [disclosure.spec.ts](tests/e2e/disclosure.spec.ts) seeks the paused transitions of a short and a tall row and fails if they part by 2px.
- **The fade is a time, not a distance.** Opacity runs over `--panel-fade` on every panel, whatever its height. Tied to the panel's duration, a tall row faded in at half the rate of a short one and read as slower for that alone.
- **What the reader cannot see is not waited for.** One motion per pixel was still not one speed to the eye. Closing, a panel's bottom edge rises from below it, and a project's panel shut from near the top of the screen starts that edge 600px below the fold; for a quarter of a second nothing visible moved but the fade, then the next row rose in late — 667ms in all against 450 for an experience entry. So [DisclosurePanel](components/site/DisclosurePanel.tsx) winds a closing transition forward past the travel below the fold (`unseenCloseMs` in [lib/panelMotion.ts](lib/panelMotion.ts)), in a layout effect, before the first frame is painted. What is left is the tail of the same motion, so every row now closes in about 500ms and moves on its first frame. Only from fully open and only on the `linear()` curve: an interrupted opening reverses over a rescaled transition the maths does not describe. Opening needs nothing: the edge leaves the screen at full speed, and what it does after that nobody sees.
- **A pair of projects swaps its details in place.** From 768px both panels of a pair open into the same grid row, under the pair. Opening one while the other is open would otherwise start from nothing: everything below rose 300px to meet the pair and was pushed back down, and before they shared a row the new words came in half a screen down and slid up through a blank. So the incoming panel's height starts from the one already there (`beside` on [DisclosurePanel](components/site/DisclosurePanel.tsx)), the outgoing words go in `--duration-fast`, and the new ones wait for them. What is below moves once, by the difference. Panels are `align-self: start`, or the shorter would be stretched to the taller and measure as tall. On a phone each panel follows its own card and none of this applies.
- **A row that is clicked stays where it was clicked.** Opening a row closes the one open in its list, and when that one is above, its collapse drags the clicked row up the page — 900px for a project's panel on a phone, clean off the top of the screen. Native scroll anchoring cannot help: it anchors to the closing panel's own content, which never moves, and `overflow-anchor: none` on the panel only moves the anchor to the closing row. `follow` in [PortfolioPage](components/site/PortfolioPage.tsx) gives the page back the height the panel loses, every frame, as a running balance — Safari and Firefox round each scroll to the pixel grid, and dropping the fractions left the row 20px off. It compensates the panel's change in height, never the row's position, so a reader scrolling at the same moment is not fought. For the length of the hold it switches anchoring off (`suspendAnchoring`), on `body` as well as `html` — Chrome keeps anchoring with `html` alone — because while the closing panel is above the screen the browser gives the same height back too, and the row slid down by both. It replaced a nudge that checked the row 80ms after the click, while it was still on screen, and so never fired.
- **A picture that is clicked brings its details to the reader.** The toggle is right above what it opens; the picture is a screenful away, so on a laptop and on a phone the details unfolded below the fold and the click looked as though it had done nothing. `showProject` asks `follow` for a lead as well: the page rises along the panels' own curve (`panelDistanceAt`) until the details start half-way down the screen, less if that would take the project's title off the top, and not at all if they are already in view. Both reasons to scroll go through the one balance, so there is only ever one thing scrolling the page. The toggle keeps the older promise and moves nothing. [projects.spec.ts](tests/e2e/projects.spec.ts) covers the picture, the swap, and both at once.
- **`linear()` has a fallback.** Where `CSS.supports` says no, `--panel-ease` is left unset and the row keeps its computed duration under `--ease-panel`. Never write an easing the browser cannot parse: it voids the whole `transition` declaration and the panel snaps.
- **Measure with `scrollHeight`.** A shut row is a grid track at `0fr` with its overflow hidden, and both `getBoundingClientRect()` and `offsetHeight` of the content inside it report **0** there; only `scrollHeight` reports the real height in either state. Measuring the rect happens to work because the effect runs before the row collapses, which is a figure that is right by timing rather than right. A zero measurement computes no motion, and the row falls back to `--duration-base`, far faster than its neighbours. It also counts whatever hangs out of the content, which is why the last row keeps 6px under it: that is how far `.hit-y` reaches below a small button on a touchscreen.
- **Navigation within a page** — the header and the footer on the home page — is plain anchors with CSS smooth scrolling, so it works before hydration. Such a jump leaves a history entry without state, and Next's router ignores a Back or Forward onto one, so from another page [EntranceRouter](components/site/EntranceRouter.tsx) announces the step again with the state it remembers for that page, or calls `router.replace` if the page has not been shown since the document loaded. **Navigation that crosses a route is `next/link`**, and that is what `homeHref` on [SiteHeader](components/site/SiteHeader.tsx) and `sectionBase` on [SiteFooter](components/site/SiteFooter.tsx) actually select: empty means this page, so a hash is an anchor; anything else means the link leaves this route, where an anchor is a whole document load. That is what made returning from the resume slow — and why the hero's Resume button takes `internal` on `ButtonLink`. The resume page now prefetches the home page while it is being read, and the trip back is a transition. `<html>` carries `data-scroll-behavior="smooth"` so the router turns the smooth scrolling off for the length of that transition and a cross-route jump to a section lands rather than flies. `scroll-padding-top` is `0` and no section carries a `scroll-mt-*`, so a jump lands on the section's own top edge; give either one a value and the tail of the previous section stays on screen. The dock's buttons go through `scrollToSection` in [PortfolioPage](components/site/PortfolioPage.tsx), which uses the same `window.scrollTo` idiom at offset 0 and then moves focus into the section — a button, unlike an anchor, does not move the focus starting point by itself.
- **The dock's entrance is CSS, not JavaScript.** Crossing the threshold flips one attribute and the transitions in `globals.css` unfurl the spine and lift the bubbles in from the middle outward; scrolling back up flips it again and an interrupted transition reverses itself, outside-in. Nothing is scroll-scrubbed, which is what keeps the motion at its own speed rather than the trackpad's. Frame by frame, JavaScript writes exactly five things — `data-shown` on the rail, `data-active`, `aria-current` and `data-open` on each button, and the lens `scale()` on each dot — and owns none of the properties those drive. (Two more are set outside the loop, once each: the stagger order, `--dock-d` and `--dock-d-out`, when the dock renders, and `data-immediate` for its first frame.) `aria-current` drives no style at all: it is the dot, said aloud.
- **Two things about the dock will silently break if you change them.** It is hidden with `visibility`, never `display`: a `display` flip has no before-change style, so the whole entrance would snap (`display: none` is only the sub-640px gate). And the first paint after hydration carries `data-immediate`, which sets `transition: none` — because `measure()` calls `getComputedStyle` for the dock tokens *before* the attribute flips, and that resolution is a before-change style a deep-linked load would otherwise animate from.
- **The dock reads landmarks with `offsetTop`**, never `getBoundingClientRect`, because `#experience` carries `.enter` and is transform-offset by 10px for the first second after paint. Under `prefers-reduced-motion` the lens is skipped — the loop still writes which section is current and whether the rail is shown: the CSS `!important` duration reset cannot touch a transform written from JavaScript, so the lens has to opt out in JavaScript too.

---

## Accessibility

- Semantic sections and exactly one `h1`.
- A project's card is read name first. Its heading comes before its picture in the document and the picture is raised above it by its grid row, so a screen reader hears what a thing is called before what it looks like, and no image is left hanging at the end of the section before. The two cards of a pair share six rows through `subgrid`, so a longer title or summary on one side moves what is under it on both; a browser without subgrid only loses the levelling.
- Rows are opened by real `<button>`s with `aria-expanded` and `aria-controls` pointing at a `role="region"` panel. Closed panels are `visibility: hidden`, so their links leave the tab order.
- One control opens a row or a project, its toggle: the words "Show details" and a chevron, quiet and unfilled, first on the row's last line, on the content line where the panel unfolds; while the row is open the chevron turns over, the words become "Hide details" and both darken. Both labels are drawn in one place and the hidden one is `aria-hidden`, so the toggle is as wide open as shut and the links beside it do not move; keep the two close in length in each language. It is the `button-<id>` element and carries `aria-expanded` and `aria-controls`. Its accessible name is the words it shows followed by the row's title in a visually hidden span, so it meets label-in-name and the rows stay distinct in a list of controls. The panel region is labelled by the row's heading (`title-<id>`), not by the button. The title, summary and the rest are plain, selectable text — clicking them does nothing. A project's picture is the one exception, a shortcut for a pointer: it is not a button and not a tab stop, because the toggle under it already is, and while the pointer is on it the toggle darkens to say the two are one. Inside the panel, block labels stand in the label column; on a phone, where they head their text instead, LabelRow sets them as subheads.
- A project's links are named for the project as well, in the same hidden span the toggle uses: four links called "Repository" in a list of links are four of the same.
- Focus rings are the design system's 2px sage ring on `:focus-visible`. A form field is the one exception, on purpose: it draws no ring. Its frame's hairline turns sage while the field is in use (`focus-within:!border-sage` in [Field](components/ui/Field.tsx)) — in the error state too, which is where a failed submit sends focus, and marked important so neither the error colour nor a hover takes it back. Do not add a ring or an outline to the frame.
- **A field is its whole box.** The padding is on the control, not the frame, so the control fills the outline and a press anywhere inside it lands. With the padding on the frame, half the box was a dead `div` around a 23px input.
- **Fields are 16px on a phone** (`text-body sm:text-body-15`). iOS zooms into any control under 16px. The base rule in `globals.css` says the same, but a utility out-ranks an element selector, so a control with a size class has to say it for itself.
- The copy confirmation and the form's sent state are live regions. The toast's region is always mounted and empty until there is something to say: a region that arrives already holding its text is a new node, not a change, and is often not announced.
- **Focus follows a swap.** Sending a message unmounts the form and starting another unmounts the confirmation, each taking the focused button with it; the confirmation's heading and then the first field take the focus instead. A "Related work" button moves focus to the project it opens, as the dock moves it to a section. A link from the resume to a home section moves focus into that section, through [EntranceRouter](components/site/EntranceRouter.tsx), because Next's router leaves it on the body and the next Tab in Safari and Firefox would go back to the top; Back and Forward move none, unless the router has to navigate for them.
- **The two header switches keep a radio's keyboard.** The theme switch is one tab stop with the arrow keys, Home and End moving the choice. The language switch is links announced as radios, so it answers Space as well as Enter; it is not roved, because each option navigates.
- **Names are in the page's language.** The language switch and the footer nav are named from `copy.labels.navigation`, like every other label; a hard-coded English `aria-label` is read out in English on `/ja`.
- Each home section below the intro is named by its heading (`aria-labelledby`), so the focus the dock moves there announces where it landed, and the dock's current button carries `aria-current`.
- **Small on purpose, but not to a finger.** `.hit-y` stretches a control's target to `--hit-min` (44px) with a pseudo-element, up and down only and only under `pointer: coarse`. The header's two switches, its menu buttons and every row's toggle carry it. So do the links in a row's last line, in the contact list and in the footer, and every `Button`. It is vertical because a switch's options sit side by side, and because a target wider than its button, flush with the header's edge, makes the header overflow. Where such controls can wrap, set their lines 44px apart: closer than that, the second line's target reaches into the first, and a press just under "Show details" opened the repository. [tests/e2e/layout.spec.ts](tests/e2e/layout.spec.ts) fails if any two overlap.
- **Hover is for a pointer that can hover.** Tailwind's `future.hoverOnlyWhenSupported` wraps every `hover:` class in `(hover: hover) and (pointer: fine)`, and the hover rules written by hand in `globals.css` carry the same query. A touchscreen keeps `:hover` on the last thing tapped, so a row's toggle stayed in its "open" colour after it was tapped shut. The two must agree — [tests/unit/styles.test.ts](tests/unit/styles.test.ts) fails on a hand-written `:hover` outside the query.
- **On paper** the fixed pieces, the header's links and switches, the contact form and every control that needs a script are gone, panels are open, and `@page` gives the margin in place of the gutters. The projects go one after another, each with its picture beside its words and its details straight after it, and none is split between two sheets. Their pictures lie flat, each in a hairline, because paper is as white as a screenshot. The resume page also drops its header, its footer and the download button, and prints as two sheets of Letter or A4 in either language, a fifth smaller than it is drawn, with no heading stranded at the foot of a sheet; the PDF is the one-page version. An override of an `md:` utility in the print block needs `!important`: Tailwind writes its variants after everything in `globals.css`, and a sheet of Letter can be wider than 768px.
- **Forced colours.** A forced palette replaces every background and drops every box-shadow, which erased the pill behind the chosen language and theme, the fill of the dock's current dot, the toast's edge and the line that fills across the boot sheet. A `forced-colors` block at the foot of `globals.css` redraws those in system colours. Anything newer is drawn so that it needs no rule there: a stroke or a dot is a border and not a fill (the drawn project, the "Actively maintained" dot), and a project's sheet has a transparent outline, which a forced palette draws and `prefers-contrast: more` colours in. Borders are printed where fills are not, so the same choice keeps them on paper.
- The contact form validates on submit, not on blur: nothing is marked wrong until Send has been pressed, after which the errors track every keystroke. [Field](components/ui/Field.tsx) still accepts an `onBlur` for anything that wants the older behaviour.
- The message field cannot be dragged to a new size. It starts at five lines and grows with what is typed, measured before paint and again on resize; its scrollbar is hidden by the script that sizes it, so with JavaScript off it is a plain five-line field that scrolls.
- The ink scale is ≥ 4.5:1 on ivory.

---

## Testing

### Unit tests — Vitest + React Testing Library

- Live in `tests/unit/`, run with `npm run test`.
- Environment: `happy-dom`. [tests/setup/vitest.setup.ts](tests/setup/vitest.setup.ts) installs jest-dom matchers and runs `cleanup()` between tests.
- [tests/setup/dom-mocks.ts](tests/setup/dom-mocks.ts) holds reusable mocks — `mockMatchMedia`, `mockClipboard`, `mockRaf`, `mockScrollIntoView`, `mockWindowScrollTo`, `mockWindowLocation`. Each returns a controller with a `restore()`; call it in `afterEach`.
- **`userEvent.setup()` installs its own `navigator.clipboard` stub.** If a test needs `mockClipboard`, install it *after* `userEvent.setup()`, not in `beforeEach` — otherwise userEvent overwrites it and the spy is never called.
- **Address a disclosure row by id**, `document.getElementById("button-<id>")`, not by its accessible name. A project title appears both as its own row button and as a "Related work" button inside an experience panel, so a role query matches two elements.
- Coverage scope: `components/**`, `lib/**`, `app/**`, less the layouts (configured in [vitest.config.ts](vitest.config.ts)).

### E2E tests — Playwright

- Live in `tests/e2e/`, run with `npm run test:e2e`.
- Four browser projects — `chromium`, `firefox`, `safari` (WebKit), `mobile` (iPhone 13 WebKit) — and an `images` setup project each of them depends on. `webServer` starts `npm run dev` locally and `npm run start` in CI.
- **`tsconfig.json` excludes `tests/e2e`**, which has [its own](tests/e2e/tsconfig.json), extending the root one. `npm run typecheck` runs both, so the specs are type-checked too.
- **A smooth scroll already under way wins in WebKit.** A `scrollTo` issued while the page is still gliding is dropped, and nothing cancels the glide. Playwright scrolls a target into view before clicking it and the page's `scroll-behavior: smooth` makes that a glide, so a handler that scrolls must wait for the page to be at rest — `revealProject` does. The same holds for a reader who tabs to a control and presses it at once.
- **With scripts off, no frame ever comes.** Playwright decides that a target has stopped moving by counting animation frames, and a page with `javaScriptEnabled: false` runs none, so a press made while the page is gliding waits until the test times out. A spec that turns scripts off and presses something asks for reduced motion as well, which makes the page jump.
- **A frame is not a length of time.** On a ProMotion Mac headless Chromium and Firefox draw at 120Hz and WebKit at 60, so "identical for six frames" is 50ms in two of the browsers and 100ms in the third. Counting frames is right for a CSS transition, whose computed value changes on every frame until it ends, and wrong for anything written at a rounded precision, which can hold still while it is still moving: the dock's lens is drawn to three decimals and holds for 40 to 60ms at a time over its last third of a pixel. `settleAt` in [tests/e2e/dock.spec.ts](tests/e2e/dock.spec.ts) therefore waits for the lens's exact rest state as well, and returns `rested` so that a test comparing two arrivals can say both had landed. Before that, the comparison failed about one run in eight on Chromium at 120Hz; at 60Hz the same hold is three or four frames, which six outlast.
- **Don't rely on `window.scrollY` checks** — they're flaky in headless browsers. Use `expect(locator).toBeInViewport()`.
- **The page is narrower than the viewport in CI.** `html` carries `scrollbar-gutter: stable`, and Chromium on Linux keeps that 15px gutter even with the scrollbar hidden, so a 375px viewport lays out in 360. `document.documentElement.clientWidth` still says 375; `document.body`'s box says 360, and that is where fixed elements are placed. A Mac has no gutter, so a check against the viewport width passes locally and fails only in CI — measure against `body`.
- **Sweep widths by resizing, not by reloading.** Layout is CSS, so one navigation and three `setViewportSize` calls prove exactly what four navigations do, in a fraction of the time. This has timed out CI twice. Since the page began loading its images up front there is a second reason: each viewport asks `next/image` for a different variant, and `next start`'s own optimizer stalls the browser on the first cold request for a second variant. Vercel's does not — the live site was checked at every one of those widths — so this is a CI-only trap, not something to design the page around.
- **Mind the `mobile` project.** Below 768px the header links and the language switch move into the menu sheet (the theme switch stays in the header at every width). 768 is also where the page's two lines fold into one, so the header, the first screen and every row change together; at 640 the full header would not fit. A test that drives the wide header must set an explicit desktop viewport; a test that drives the switch should reach whichever copy is visible (see the `languageSwitch` helper in [tests/e2e/i18n.spec.ts](tests/e2e/i18n.spec.ts)).
- **Scope `role="alert"` queries to the form.** Next.js renders its own route announcer with `role="alert"`, which otherwise trips strict mode.
- The honeypot is parked off-screen, not `display: none`, so it is "visible" to a browser. Assert its position, not `toBeHidden()`.

---

## CI/CD

[.github/workflows/ci.yml](.github/workflows/ci.yml) runs on every PR and push to `main`:

1. **`quick-checks` job:** `npm ci` → `npm run lint` → `npm run typecheck` → `npm run test`.
2. **`e2e` matrix:** four parallel runs (chromium / firefox / safari / mobile), each does `npm run build`, installs the matching Playwright browser, runs `npx playwright test --project=<name>`. The report uploads unless the run was cancelled, so a test that failed and then passed on a retry still leaves its trace.

Both jobs install the Node version in [.nvmrc](.nvmrc). The workflow asks for read-only permissions, and a newer push to a pull request cancels the run before it; a push to `main` always runs to the end.

A change that breaks CI on one matrix entry will block the whole PR. Don't disable a project to make CI green; fix the test or the underlying code.

The `e2e` jobs run on `ubuntu-24.04`, not `ubuntu-latest`. `ubuntu-latest` is Ubuntu 26.04, where the locked Playwright (1.60) cannot install its browser dependencies, so every matrix entry failed at the install step before a single test had run. The pin comes off when Playwright is upgraded to a release that supports 26.04 — change the two together.

---

## Deployment

- Vercel auto-deploys from `main` (production) and creates preview deployments for branches.
- Project config: [vercel.json](vercel.json) → `{ "framework": "nextjs" }`.
- The `.vercel/` directory is gitignored.
- No environment variables are required for the build. `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is optional and falls back to the hardcoded form id.

---

## Conventions and gotchas

- **Strict TypeScript** — no `any`. Prefer importing types from [lib/types.ts](lib/types.ts).
- **Prettier:** single quotes, semicolons, trailing commas (`es5`), `printWidth: 100`, 2-space indent. See [.prettierrc.json](.prettierrc.json). The E2E specs are the exception — `tests/e2e` is written in double quotes, matching Playwright's own style, and an override in that file says so; everything else, the unit tests included, is single-quoted. [.prettierignore](.prettierignore) keeps it off two things: `resume/*.html`, whose markup is set against the shipped PDFs' measured geometry and must never be re-wrapped, and Markdown, where it would re-pad every row of a table whenever one cell changed. `npm run format` before a commit; CI fails on `npm run format:check`.
- **ESLint:** `@typescript-eslint/no-unused-vars` is warn-only with `argsIgnorePattern: "^_"`. `@next/next/no-img-element` is **off** on purpose (see Images above). Two overrides: `react-hooks/rules-of-hooks` is off in `tests/e2e`, where Playwright's fixtures call a function named `use`, and `no-restricted-imports` fails a relative import in the source and unit-test directories (see Path aliases).
- **`next dev` leaves this file alone** because `agentRules` and `experimental.agentUpgrade` are off in [next.config.mjs](next.config.mjs). Turn either on and every dev start writes a managed block into `AGENTS.md`, and under a coding agent an upgrade reminder stops `next dev` and `next build`. `allowedDevOrigins` is there for Playwright, which browses `127.0.0.1`: without it `next dev` refuses that origin its own scripts and the page never hydrates.
- **Client vs server components:** server by default; add `"use client"` only when the file uses hooks, browser APIs, or event handlers. `PortfolioPage`, `SiteHeader`, `SectionDock`, `LocaleSwitch`, `LocaleMemory`, `ThemeSwitch`, `ThemeMemory`, `BootGate`, `EntranceRouter`, `ContactForm`, `ContactSection`, `ExperienceSection`, `WorkSection`, `DisclosureRow`, `DisclosurePanel`, `Field` and the two error boundaries are client; the rest are server.
- **All interactive state lives in [PortfolioPage.tsx](components/site/PortfolioPage.tsx)** — which experience row is open, which project row is open, and the toast. Sections receive `openId` and `onToggle`, and the projects `onShow` for the picture. Don't push state down into a section.
- **No hardcoded UI strings in components** — `aria-label`s included. Add a key to `Copy` in [lib/types.ts](lib/types.ts) and implement it in both content files — TypeScript will fail the build until you do. Three places stand outside `Copy`, each because it cannot be handed one. The 404 has no locale to read, so its words are English and its own. The two error pages take their five strings from [lib/content/error.ts](lib/content/error.ts) — the page-level boundary in the reader's language, the last-resort one in English, since the layout that knew the language is what failed — because importing the content files into a client boundary would ship all of the site's text.
- **No emojis in source** unless explicitly asked.
- **No new docs files** (READMEs, NOTES, etc.) unless explicitly asked.

---

## Common tasks — where to look

- **Add or edit a project:** [lib/content/en.ts](lib/content/en.ts) + [lib/content/ja.ts](lib/content/ja.ts) (screenshot in `/public/projects/`; see "A project's picture" under Content).
- **Add or edit an experience:** the same two files (logo in `/public/logos/`).
- **Add a technology pill:** the two content files + a line in [lib/tech.ts](lib/tech.ts) + the mark in `/public/tech/`.
- **Change a UI string:** the `nav`, `sections`, `labels`, `contact` or `footer` blocks of both content files.
- **Update the resume:** reword [resume/resume.en.html](resume/resume.en.html) or [resume.ja.html](resume/resume.ja.html), check `npm run resume:measure` still reports the same line counts (both PDFs are full to the bottom edge — one extra line spills onto a second page), run `npm run resume` to reprint into `/public/` and commit `resume/printed.json` with the PDFs, then carry the same words into [lib/content/resume.en.ts](lib/content/resume.en.ts) or [resume.ja.ts](lib/content/resume.ja.ts). The page has no content of its own.
- **Change the page title, description or hreflang:** `meta` in both content files, and `generateMetadata` in [app/[locale]/layout.tsx](app/[locale]/layout.tsx). hreflang is stated in three places — that layout, the resume page and [app/sitemap.ts](app/sitemap.ts) — and all three change together.
- **Change a token (colour, type, spacing, radius, motion):** the `:root` block of [app/globals.css](app/globals.css), and its Tailwind name in [tailwind.config.ts](tailwind.config.ts) if it is new. A colour also has a dark value in **both** dark blocks below it. `--paper`, `--ink` and `--sage` are copied into the favicon as well.
- **Change the favicon:** [app/icon.svg](app/icon.svg), then `npm run icon` to reprint `favicon.ico` and `apple-icon.png` from it.
- **Change the share card:** [share/card.html](share/card.html), then `npm run card`. Its alt text is `meta.ogAlt` in both content files, and [tests/unit/shareCard.test.ts](tests/unit/shareCard.test.ts) holds its words to the site's. The card before it said "Software engineer" long after the site had stopped.
- **Rename or move a public file:** add its old address to `formerAddresses` in [next.config.mjs](next.config.mjs) and a case to the list in [tests/e2e/resume.spec.ts](tests/e2e/resume.spec.ts).
- **Change contact form behaviour:** [components/site/ContactForm.tsx](components/site/ContactForm.tsx); the endpoint and timeout are in [lib/site.ts](lib/site.ts).
- **Add an icon glyph:** extend the `PATHS` map in [components/ui/Icon.tsx](components/ui/Icon.tsx) — the `IconName` type is derived from it, so there is nothing else to keep in sync.

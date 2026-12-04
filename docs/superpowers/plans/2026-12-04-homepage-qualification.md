# Homepage Qualification Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The three homepages (`/`, `/sl/`, `/hr/`) state what Gradvera is in the hero, show a "who it is for" fit ledger, and end with a five-question FAQ backed by FAQPage structured data.

**Architecture:** Two new section components keyed by their own i18n namespaces, inserted into `HomeSections.astro`; the hero subtitle key changes copy only; each homepage passes one extra JSON-LD node through the existing `jsonLd` prop. No landing-page, footer, nav or route changes.

**Tech Stack:** Astro 5 (static), TypeScript strict, plain CSS with the repo's design tokens, Playwright e2e against the built site.

**Spec:** `docs/superpowers/specs/2026-12-04-homepage-qualification-design.md` — read it first. It holds the exact copy for all three locales, the visual direction and the acceptance criteria. Also read `PRODUCT.md`, `DESIGN.md` and, immediately before editing UI, `/Users/katarov/.claude/plugins/cache/impeccable/impeccable/4.1.2/skills/impeccable/reference/craft-floor.md`.

## Global Constraints

- Copy is fixed by the spec. Transcribe it exactly (EN, SL, HR); do not rephrase, translate or "improve" any string. If a string looks wrong, report it — do not change it.
- All three locales change together. Every new key exists in `src/i18n/en.json`, `sl.json` and `hr.json`; EN keys are mirrored in the matching `src/i18n/_parts/*.en.json` file (the one that already holds `hero.lede` for the hero key; the part that holds the homepage section keys for the new ones).
- Tokens only (`src/styles/gradvera-tokens.css`). Amber-toned text on a light surface is `var(--brand-primary-soft-text)` (Amber Ink), never `var(--amber)`. No shadows, no entrance animation, content visible by default.
- Headings are sentence case. IBM Plex Mono is for labels and indices only.
- Do not touch: the landing page (`src/pages/construction-estimating-software/`, `src/components/landing/`), `Footer.astro`, navigation, titles and meta descriptions, `graphify-out/`, `astro.config.mjs`, `package.json`.
- Never run `npm run dev` or `npm run preview` and never submit a form: the local `.env` points at the production lead receiver. Port 4321 must be free before an e2e run (`lsof -iTCP:4321 -sTCP:LISTEN`), or Playwright tests a stale build.
- No `any`. `npm run check` must stay at 0 errors.

## Review Focus

1. **Longest strings at 375px** — SL/HR headings and ledger rows wrap; nothing overflows. Pinned by the 375px no-horizontal-scroll test on all three homepages (Step 1).
2. **Visible text and structured data drift apart** — pinned by the FAQPage equality test (Step 1).
3. **Amber text on white under-contrasts** — pinned by the Amber-Ink colour test on the heading highlight and the FAQ marker (Step 1).
4. **A locale silently falls back to English** — pinned by the key-parity test (Step 1).
5. **Keyboard users cannot open the FAQ or see focus** — pinned by the keyboard test (Step 1).

Known, accepted, NOT to be tested: on a 375×667 viewport the HR primary CTA's bottom edge sits about 11px below the fold.

---

### Task 1: Hero definition, fit ledger, FAQ and schema

**Files:**
- Create: `src/components/sections/WhoFor.astro`
- Create: `src/components/sections/HomeFaq.astro`
- Modify: `src/components/pages/HomeSections.astro`
- Modify: `src/i18n/en.json`, `src/i18n/sl.json`, `src/i18n/hr.json`, the matching `src/i18n/_parts/*.en.json`
- Modify: `src/i18n/utils.ts` (one helper)
- Modify: `src/pages/index.astro`, `src/pages/sl/index.astro`, `src/pages/hr/index.astro`
- Modify: `docs/acquisition-readiness.md`, `CLAUDE.md` (Layout → sections list), `tests/e2e/README.md`
- Test: `tests/e2e/home-qualify.spec.mjs` (new)

**Interfaces:**
- i18n keys (all three locales):
  - `hero.lede` — replaced with the spec's hero subtitle.
  - `who.eyebrow`, `who.h2` (heading without its last word), `who.h2em` (the highlighted last word: `Excel` / `Excelu` / `Excelu`), `who.p`, `who.fit.title`, `who.fit.items` (string[3]), `who.notfit.title`, `who.notfit.items` (string[3]).
  - `homefaq.eyebrow`, `homefaq.h2`, `homefaq.items` (`{ q: string; a: string }[5]`). Item 2 is copied verbatim from that locale's `guide.est.faq` "who is Gradvera for" entry.
- `export function faqPageLd(items: { q: string; a: string }[])` in `src/i18n/utils.ts` → a schema.org `FAQPage` node (`@context`, `@type`, `mainEntity` of `Question` / `acceptedAnswer`), same shape the guide pages build inline. Used by the three homepages only; do not refactor the guides or the landing page onto it.
- `WhoFor.astro`: `<section class="who" id="who-for">`; props `{ lang: Locale }`. Lists are `<ul class="who-list who-fit">` and `<ul class="who-list who-notfit">`, each under a mono label. The heading renders `who.h2` + the highlighted `who.h2em` using the same markup mechanism `HelpsIntro.astro` uses for its highlighted phrase.
- `HomeFaq.astro`: `<section class="home-faq" id="faq">`; props `{ lang: Locale }`; one `<details>` per item with `<summary>` holding a mono index (`01`…`05`, `aria-hidden="true"`) and the question, and a `<p>` answer.
- Section order in `HomeSections.astro`: `Hero, Problem, WhoFor, HelpsIntro, Capability1–4, Cta1, HowItWorks, Outcomes, HomeFaq, Cta2`.
- Each homepage: `jsonLd = [softwareAppLd(lang, Astro.site), faqPageLd(t('homefaq.items'))]`.

- [ ] **Step 1: Write the failing tests** in `tests/e2e/home-qualify.spec.mjs`, using `gotoClean` from `./helpers.mjs` and looping over `[{ path: '/', lang: 'en' }, { path: '/sl/', lang: 'sl' }, { path: '/hr/', lang: 'hr' }]`. Load the three locale JSON files with `readFileSync` for expected strings.
  - `hero subtitle is the definition`: `.hero .lede` text equals that locale's `hero.lede`, contains `Excel`, and `h1` count is 1.
  - `fit ledger sits between Problem and Helps`: `section.who` exists; its `compareDocumentPosition` is after `.problem` and before `.helps`; it has one `h2`, one paragraph equal to `who.p`, `.who-fit li` count 3 and `.who-notfit li` count 3 with texts equal to the JSON arrays.
  - `FAQ has five rows before the final CTA`: `section.home-faq details` count 5; the section precedes `.cta2`; clicking the first `summary` reveals an answer equal to `homefaq.items[0].a`.
  - `FAQPage JSON-LD equals the visible FAQ`: exactly one `FAQPage` block; 5 `mainEntity` entries; each `name` / `acceptedAnswer.text` equals the JSON item and the visible question text.
  - `no English fallback` (no browser): every key starting `who.` or `homefaq.`, plus `hero.lede`, exists in all three files; for string and array values the SL and HR values differ from EN — except `homefaq.eyebrow`, which is `FAQ` in all three.
  - `no horizontal scroll at 375px` and `primary CTA on the first screen at 375×812`: `document.documentElement.scrollWidth - clientWidth <= 1`; `.hero-actions .btn-primary` bounding-box bottom ≤ 812.
  - `amber text on white is Amber Ink`: computed `color` of the heading highlight and of the first `summary`'s marker (`::after`) is not `rgb(232, 144, 28)`.
  - `FAQ is keyboard-operable`: focus the first `summary` with `.focus()`, press `Enter`, the parent `details` has `open`; the focused summary's computed `outline-style` is not `none`.
- [ ] **Step 2: Run them and watch them fail**

  Run: `npx playwright test -c tests/e2e/playwright.config.mjs home-qualify.spec.mjs` (timeout 300000)
  Expected: every test fails on a missing selector or key; none fails on a typo in the test itself.
- [ ] **Step 3: Add the copy** — transcribe every string from the spec into the three locale files and the EN `_parts` mirror.
- [ ] **Step 4: Add `faqPageLd` to `src/i18n/utils.ts`** and pass it from the three homepages.
- [ ] **Step 5: Build `WhoFor.astro` and `HomeFaq.astro`** per the spec's "Visual direction" section, with their rules in a component-level `<style is:global>` block scoped under `.who` / `.home-faq` (the pattern `LpFaq.astro` uses). Reuse the existing `eyebrow`, `h-section` and `lede` classes. Mirror the FAQ disclosure rules from `GuideArticle.astro` (`.guide-faq`) under `.home-faq`; add the mono index and a visible `:focus-visible` outline on `summary`.
- [ ] **Step 6: Wire both into `HomeSections.astro`** in the order above.
- [ ] **Step 7: Run the focused spec until green**, then the three gates once:

  Run: `npm run check` (timeout 300000) → `0 errors`
  Run: `npm run test:unit` (timeout 300000) → all passed
  Run: `npm run test:e2e 2>&1 | tail -20` (timeout 600000) → all passed, none failed
- [ ] **Step 8: Docs** — add a row to `docs/acquisition-readiness.md` for "homepage states product definition, fit and Excel-only input (model §7.1 items 5–6 applied to the homepages)", leaving the PR number as `PR pending`; add `WhoFor` and `HomeFaq` to the sections list in `CLAUDE.md`; add the new spec's row to `tests/e2e/README.md`.
- [ ] **Step 9: Commit**

  ```bash
  git add src tests docs CLAUDE.md
  git commit -m "feat(home): state what Gradvera is, who it fits, and answer first questions"
  ```

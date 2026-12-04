# Graph Report - gradvera-web-site  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 846 nodes · 1524 edges · 74 communities (53 shown, 21 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 127 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6a25a23`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Lead Capture & Receiver Pipeline
- Localized Slugs & Content Plan
- Lead Scoring Enums & Signals
- Design System & Brand Tokens
- Claims Policy & Guard Spec
- NPM Dependencies
- CI Workflow & Project Guidance
- Guide Articles & Structured Data
- Translations, Demo & Privacy Pages
- Landing Page Sections
- Homepage Sections
- Social Listening & Keyword Research
- Site Interactions Script
- Acquisition Model Core
- E2E Harness Docs
- Readiness Checklist Rows
- Shared E2E Helpers & Specs
- Base Layout, Fonts & Styles
- E2E Helpers & Contract Checks
- Demo Form E2E Specs
- Bookings Calendar Flow
- First-Touch Attribution Script
- Lead Response & Conversion Events
- SEO Component & JSON-LD Graph
- Ads Conversion & GTM Setup
- OG Images (HR/SL)
- Bookings Embed Plan
- TypeScript Config
- Launch Runbook & Evidence Log
- Routing, Slugs & Astro Config
- Brand Mark Icons
- i18n Parity Spec
- Static Test Server
- OG Image (EN)
- Funnel Controls
- Monogram Assets
- Brand Identity
- robots.txt Route
- Lead API Route & Tests
- Localized Slugs Spec
- Playwright Config
- Elevation & Glow Rules
- Vitest Harness
- Acquisition Model Doc
- English-First Sales
- Go/No-Go Gates
- Netherlands First Market
- Phase 0 Foundation
- Phase 2 Conversion Validation
- Phase 3 Message Optimization
- Phase 4 Scale
- Pricing Review Value
- BookingEmbed Component
- Decision B1 Required Fields
- Decision B6 Contract v2
- Decision C1 RefID Sanitization
- Decision D2 Score to dataLayer
- parseLeadBody Function
- scoreLead Function
- Hero Banner Design Critique
- Homepage Qualification Design Spec
- Lead Payload Types & Labels
- Lead Body Parsing & Validation
- Analytics & Cookie Consent
- Lead Contract v2 & Receiver
- Google Ads Campaign Launch
- Lead Schema & Analytics Workstreams
- Qualification Form Plan & Scoring
- Site Constants & Integration IDs
- Microsoft Bookings Configuration
- SEO & Preload E2E Spec
- Lead Score Unit Tests
- Product Evidence Reproductions
- Homepage Qualification Plan

## God Nodes (most connected - your core abstractions)
1. `[]` - 31 edges
2. `useTranslations()` - 25 edges
3. `Playwright E2E Browser Harness` - 25 edges
4. `End-to-end / browser checks (Playwright) README` - 21 edges
5. `Section 19 Readiness Checklist (17 rows)` - 21 edges
6. `localizePath()` - 18 edges
7. `CLAUDE.md (project guidance doc)` - 18 edges
8. `Locale` - 17 edges
9. `gotoClean()` - 16 edges
10. `absoluteUrl()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Account matching by company name only (no domain fallback)` --semantically_similar_to--> `isFreemail()`  [INFERRED] [semantically similar]
  docs/lead-integration.md → src/lib/leadScore.ts
- `landing_page_view (GTM page-view trigger, no site code)` --conceptually_related_to--> `[]`  [INFERRED]
  docs/lead-tracking-ga4.md → src/pages/construction-estimating-software/index.astro
- `Synthesized qualification message digest` --references--> `synthesizeMessage()`  [INFERRED]
  docs/lead-integration.md → src/lib/leadPayload.ts
- `useTranslations(lang) helper` --references--> `useTranslations()`  [EXTRACTED]
  README.md → src/i18n/utils.ts
- `Campaign settings (section 12.1: Search only, NL present-in, exact+phrase)` --references--> `[]`  [EXTRACTED]
  docs/next-steps-to-launch.md → src/pages/construction-estimating-software/index.astro

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Workstream B Tasks Implementing Spec** — docs_superpowers_plans_2026_08_19_ws_b_qualification_form_task_1, docs_superpowers_plans_2026_08_19_ws_b_qualification_form_task_2, docs_superpowers_plans_2026_08_19_ws_b_qualification_form_task_3, docs_superpowers_plans_2026_08_19_ws_b_qualification_form_task_4 [EXTRACTED 1.00]
- **Phase-1 launch tracks gating the first campaign** — docs_next_steps_to_launch_track_a, docs_next_steps_to_launch_track_b, docs_next_steps_to_launch_track_c, docs_next_steps_to_launch_track_d, docs_next_steps_to_launch_track_e, docs_next_steps_to_launch_launch_gate, docs_acquisition_readiness_19_checklist [EXTRACTED 1.00]
- **Slug map as single source of truth for localized routing, sitemap alternates, and legacy 308 redirects** — docs_superpowers_plans_2026_08_05_seo_growth_slug_map, docs_superpowers_plans_2026_08_05_seo_growth_localizepath_rework, docs_superpowers_plans_2026_08_05_seo_growth_sitemap_serialize, docs_superpowers_plans_2026_08_05_seo_growth_patch_vercel_redirects, docs_superpowers_plans_2026_08_05_seo_growth_legacy_redirects, astro_config [EXTRACTED 1.00]
- **Website lead pipeline (/api/lead -> gtm-toolkit Lambda -> D365)** — docs_lead_integration_api_lead, docs_lead_integration_forwarded_lead, docs_lead_integration_api_gateway, docs_lead_integration_receiver_lambda, docs_lead_integration_sqs_fifo, docs_lead_integration_consumer_lambda, docs_lead_integration_d365_lead [EXTRACTED 1.00]
- **Claims Policy Enforcement Chain (task → regression spec → README catalog → policy doc)** — docs_superpowers_plans_2026_08_18_ws_a_claims_sweep_task_1_remove_results_section, tests_e2e_claims_spec_mjs, tests_e2e_readme_doc, docs_confirmed_acquisition_model_claims_policy [INFERRED 0.75]
- **Landing page verification (implementation task, e2e spec, unit test)** — docs_superpowers_plans_2026_08_19_ws_e_landing_page_task2_landing_copy_components, tests_e2e_readme_landing_spec, tests_unit_readme_i18n_test [INFERRED 0.75]
- **Bookings reveal + dataLayer events mechanism** — claude_lead_capture, docs_lead_tracking_ga4_doc, docs_superpowers_plans_2026_08_19_ws_cd_bookings_events_task_2 [INFERRED 0.85]
- **CI's two jobs (check, e2e) enforce the documented verification gates** — _github_workflows_ci_check_job, _github_workflows_ci_e2e_job [INFERRED 0.85]
- **hp_field honeypot defense across docs, code and tests** — docs_lead_integration_honeypot, src_lib_leadpayload_trippedhoneypot, src_lib_leadpayload_honeypotdroplog, docs_lead_tracking_ga4_honeypot_reply_handling, tests_e2e_readme_honeypot_checks, tests_unit_readme_lead_test, docs_acquisition_readiness_row_7 [INFERRED 0.95]

## Communities (74 total, 21 thin omitted)

### Community 0 - "Lead Capture & Receiver Pipeline"
Cohesion: 0.06
Nodes (36): gtm-toolkit v2 receiver (PR #145; v9 Fargate, Lambda since 2026-09-27), Row 8 - Test lead stored with UTM + click identifiers, Account matching by company name only (no domain fallback), API Gateway HTTP API (10 s timeout, 5 req/s throttle), Consumer Lambda (_ingest_lead), D365 Account + Lead write path and field mapping, English role label mapping (role -> jobtitle), GTM_LEAD_ENDPOINT / GTM_LEAD_SECRET env vars (+28 more)

### Community 1 - "Localized Slugs & Content Plan"
Cohesion: 0.13
Nodes (21): SEO Growth Implementation Plan (doc), Footer guide links (footer.explore.estGuide/bidGuide), guide.bid.* content brief (construction bid estimate), guide.est.* content brief (construction cost estimation), GuideArticle.astro component (planned), HR 'stavke/stavaka' native-speaker open item, 308 redirects for legacy canonical-slug SL/HR URLs, localizePath/stripLocale slug-aware rework (src/i18n/utils.ts) (+13 more)

### Community 2 - "Lead Scoring Enums & Signals"
Cohesion: 0.11
Nodes (20): BID_FREQUENCIES, BidFrequency, COMPANY_SIZES, CompanySize, CORE_PAINS, Country, DECISION_ROLES, ESTIMATING_METHODS (+12 more)

### Community 3 - "Design System & Brand Tokens"
Cohesion: 0.07
Nodes (35): Design context (impeccable: PRODUCT.md/DESIGN.md), Five UI design principles (restraint, show the work, credibility, trilingual parity, speed), The Amber-Never-As-Body-Text Rule, Blueprint Navy (#1E3A8A) link/info accent, Burnished Amber accent (#E8901C), Hero Blueprint + Estimate HUD (signature object), IBM Plex Sans/Mono typography system, The Lit Blueprint (Creative North Star) (+27 more)

### Community 4 - "Claims Policy & Guard Spec"
Cohesion: 0.12
Nodes (23): Row 1 - Unsupported proof claims removed or reframed, Positioning & prohibited-claims policy (§6.2), Ad copy rules (section 12.4), Workstream A Claims Sweep Implementation Plan, Global Constraints (Workstream A Plan), Parts-Sync Helper, Task 0 — Branch, Baseline, Parts-Sync Helper, Task 1 — Remove 'Measured in Practice' Results Section (+15 more)

### Community 5 - "NPM Dependencies"
Cohesion: 0.06
Nodes (35): astro, @astrojs/check, @astrojs/sitemap, @astrojs/vercel, @fontsource/ibm-plex-mono, @fontsource/ibm-plex-sans, dependencies, astro (+27 more)

### Community 6 - "CI Workflow & Project Guidance"
Cohesion: 0.06
Nodes (45): System deps install is best-effort (continue-on-error), bounded to 3 minutes, check job: astro check + npm run test:unit on ubuntu-latest, Chromium install bounded/retried, not via apt --with-deps, concurrency group ci-${{ github.ref }} cancels superseded runs, .github/workflows/ci.yml — CI workflow, e2e job: Playwright browser checks, 20-minute timeout, e2e job capped at timeout-minutes: 20, LEGACY_SLUG_PATHS (+37 more)

### Community 7 - "Guide Articles & Structured Data"
Cohesion: 0.10
Nodes (23): absoluteUrl(), guideArticleLd(), ldId(), organizationRef(), softwareAppLd(), breadcrumbLd, faqLd, t (+15 more)

### Community 8 - "Translations, Demo & Privacy Pages"
Cohesion: 0.12
Nodes (16): Task 5: Privacy Policy - Form Data + Attribution Disclosure, isEmpty(), Locale, useTranslations(), l10n, strings(), t, breadcrumbLd (+8 more)

### Community 9 - "Landing Page Sections"
Cohesion: 0.12
Nodes (9): t, t, t, [], breadcrumbLd, faqLd, softwareLd, t (+1 more)

### Community 10 - "Homepage Sections"
Cohesion: 0.12
Nodes (9): t, t, t, DEFAULT_LOCALE, DICTS, getLocaleFromPath(), isLocale(), LOCALES (+1 more)

### Community 11 - "Social Listening & Keyword Research"
Cohesion: 0.31
Nodes (13): ICP hypothesis (§4), Negative-keyword themes (§12.3), Negative keywords (section 12.3), Marked-for-Brainstorm Session (superpowers:brainstorming), Buying Triggers & Audience (Small Subs vs ENR Heavy-Civil), Competitor Mentions, Social Listening — SEO & Sales-Strategy Brainstorm Input, ENR Top-50 Heavy-Civil Contractors Software Usage (+5 more)

### Community 12 - "Site Interactions Script"
Cohesion: 0.11
Nodes (31): applyScroll(), buildHero(), farTower(), lp(), yL(), yN(), yR(), cross() (+23 more)

### Community 13 - "Acquisition Model Core"
Cohesion: 0.14
Nodes (19): Row 7 - Qualification form collects fit + attribution data (incl. 2026-09-28 honeypot fix), Confirmed acquisition journey (§5), Required analytics events & conversion hierarchy (§11.1/§11.2), Lead attribution capture (§8.3), Consent & verification requirement (§11.3), Confirmed Acquisition Model (doc, v1.1), Microsoft Bookings booking spec (§9), Phase-0 foundation & gate (§13) (+11 more)

### Community 14 - "E2E Harness Docs"
Cohesion: 0.20
Nodes (23): Playwright e2e harness (tests/e2e/), astro check type-safety gate, CI `e2e` job (.github/workflows/ci.yml), claims.spec.mjs, content-pages.spec.mjs, Header CTA scrolls to #demo-form-col (book-a-demo pages), demo-form-layout.spec.mjs, End-to-end / browser checks (Playwright) README (+15 more)

### Community 15 - "Readiness Checklist Rows"
Cohesion: 0.17
Nodes (17): Section 19 Readiness Checklist (17 rows), Row 13 - Sample-tenant demo stable and rehearsed, Row 14 - NDA handling + 20-file preview process ready, Row 15 - Annual-agreement requirement in sales materials, Row 16 - Lead stages, owner, response standard, weekly review, Row 2 - Free-trial messaging removed, Row 4 - Excel support + guided evaluation route explained, Row 6 - Gradvera / DIGITAL SOLUTIONS relationship clear (+9 more)

### Community 16 - "Shared E2E Helpers & Specs"
Cohesion: 0.13
Nodes (18): PAGES, DISCLOSURE_PAGES, FORM_PAGES, DEMO_PAGES, LOCALES, armLeadCapture(), BOOKING_URL, boxOf() (+10 more)

### Community 17 - "Base Layout, Fonts & Styles"
Cohesion: 0.09
Nodes (12): faqPageLd(), t, jsonLd, t, jsonLd, t, jsonLd, t (+4 more)

### Community 18 - "E2E Helpers & Contract Checks"
Cohesion: 0.20
Nodes (14): Adding a check (spec authoring convention), armLeadCapture, BOOKING_URL, boxOf, checkChip, fillRequired, gotoClean, helpers.mjs (shared e2e helpers) (+6 more)

### Community 19 - "Demo Form E2E Specs"
Cohesion: 0.22
Nodes (7): openOptional(), AUTOFILL_ADDRESS, AUTOFILL_PAGES, CONTACT, DEMO, TRAP_BANNED, openOptional

### Community 20 - "Bookings Calendar Flow"
Cohesion: 0.36
Nodes (8): Microsoft Bookings calendar reveal (BookingEmbed), hp_field honeypot (server-side drop, PII-free log), Lead capture (/api/lead), Lead integration (website -> gtm-toolkit -> D365), Lead events & conversion tracking (GA4 / Google Ads via GTM), Workstream B Implementation Plan (2026-08-19), Task 6: Contract v2 Docs, Gates, Graphify, PR, Task 3: Docs, README, CLAUDE.md, graphify, PR

### Community 21 - "First-Touch Attribution Script"
Cohesion: 0.31
Nodes (7): First-touch attribution (sessionStorage gv_attr), capture(), hasClickId(), read(), write(), Bookings embed + RefID contract, First-touch attribution (gclid/utm)

### Community 22 - "Lead Response & Conversion Events"
Cohesion: 0.23
Nodes (14): Client handling of drop reply (ok:true without boolean qualified), forwarded soft flag (monitoring only), Honeypot hp_field (hidden trap; server decides), POST /api/lead response matrix (qualified + score), booking_widget_open event, Bookings embed measurement limit (section 9.4, manual reconciliation), Client dataLayer conversion events (section 11.1), Honeypot reply: success + calendar, no conversion push (+6 more)

### Community 23 - "SEO Component & JSON-LD Graph"
Cohesion: 0.17
Nodes (11): altLocales, alts, canonical, ogAltLocales, ogImage, organizationLd, string, structuredData (+3 more)

### Community 24 - "Ads Conversion & GTM Setup"
Cohesion: 0.44
Nodes (9): Row 11 - Consent + analytics verified (accept & reject), Row 12 - Google Ads records one valid conversion exactly once, Conversion Hierarchy, Google Ads primary conversion rule (qualification_form_submit only), generate_lead (2026-08-05 event, retired 2026-08-19), GTM container setup steps (1-7), Interim measurement gap, Consent & verification matrix (section 11.3, 7 rows) (+1 more)

### Community 25 - "OG Images (HR/SL)"
Cohesion: 0.22
Nodes (10): Slovenian Tagline: Programska oprema za gradbeno ocenjevanje, Lit Blueprint Brand Identity (navy chrome + amber G monogram), Gradvera OG Image (Croatian), Gradvera Brand Wordmark & Amber G Monogram, Open Graph Social-Share Preview (HR locale), Gradvera OG Image Source (HR), Croatian Tagline — Softver za izradu građevinskih troškovnika, Gradvera OG Image (Slovenian) (+2 more)

### Community 26 - "Bookings Embed Plan"
Cohesion: 0.25
Nodes (9): Microsoft Bookings embed spec (§9), BookingEmbed.astro component (plan spec), Workstreams C+D plan — Bookings Embed & dataLayer Events, RefID sanitizer spec (lowercase, [a-z0-9_-], ≤40), DemoForm reveal logic (iframe src once, scrollIntoView), Task 0: Worktree, baseline, Task 1: Booking URL const, i18n, BookingEmbed markup, Task 2: Reveal + dataLayer events script (+1 more)

### Community 27 - "TypeScript Config"
Cohesion: 0.13
Nodes (14): **/*, astro/tsconfigs/strict, .astro/types.d.ts, dist, tests, .vercel, compilerOptions, allowJs (+6 more)

### Community 28 - "Launch Runbook & Evidence Log"
Cohesion: 0.21
Nodes (12): Acquisition model section (source-of-truth rule), Acquisition Readiness - Evidence Log (section 19), Open decisions carried from the model (section 18), Website deliverables shipped (Phase 0, WS A-F), gradvera.app Booking Domain Deferred, Source-of-truth rule (§20), gradvera.com SURBL Listing Risk, Next Steps to Phase-1 Launch (runbook) (+4 more)

### Community 29 - "Routing, Slugs & Astro Config"
Cohesion: 0.14
Nodes (17): redirects, Task 1: EN-only route plumbing, i18n helpers (src/i18n/utils.ts), localizePath(path, lang) helper, Localized slug map (src/i18n/slugs.ts), useTranslations(lang) helper, localizePath(), string (+9 more)

### Community 30 - "Brand Mark Icons"
Cohesion: 0.52
Nodes (7): Gradvera 'G' brand mark, Android Chrome icon 192x192, Gradvera 'G' brand mark, Android Chrome icon 512x512, Gradvera 'G' brand mark, Apple touch icon, Gradvera 'G' brand mark, browser favicon 16x16, Gradvera 'G' brand mark, browser favicon 32x32, Gradvera 'G' brand mark, browser favicon 48x48, Gradvera 'G' brand mark: angular amber square-spiral G on dark charcoal with orange corner accent

### Community 31 - "i18n Parity Spec"
Cohesion: 0.29
Nodes (5): HR_PAGES, LOCAL_PROOF, LOCALIZED_COMPONENTS, ROOT, SENTINELS

### Community 32 - "Static Test Server"
Cohesion: 0.40
Nodes (3): PORT, ROOT, TYPES

### Community 33 - "OG Image (EN)"
Cohesion: 0.67
Nodes (4): Gradvera Open Graph Image, Gradvera G Monogram (amber blueprint mark), Construction Estimating Software Tagline, Gradvera Wordmark

### Community 34 - "Funnel Controls"
Cohesion: 0.67
Nodes (3): 20-file NDA customer-specific preview cap (§10.2), Provisional funnel controls (§14), Qualified demo → booking as primary conversion (§2.5, §11.2)

### Community 35 - "Monogram Assets"
Cohesion: 1.00
Nodes (3): Gradvera monogram (on dark tile), Gradvera monogram (plain, transparent), Gradvera favicon

### Community 36 - "Brand Identity"
Cohesion: 1.00
Nodes (3): Construction estimating software (Gradvera product tagline), Gradvera brand / product identity, Gradvera OG social-share card (SVG source)

### Community 38 - "Lead API Route & Tests"
Cohesion: 0.19
Nodes (13): Honeypot drop log line (field, wouldParse, no PII), trippedHoneypot(), GET(), json(), POST(), prerender, call(), Ctx (+5 more)

### Community 59 - "Hero Banner Design Critique"
Cohesion: 0.20
Nodes (9): Anti-patterns verdict — NOT AI-generated, Critique — Gradvera hero banner, Design Health Score, Minor observations, Overall impression, Persona red flags (read → book a demo), Priority issues, Questions to consider (+1 more)

### Community 60 - "Homepage Qualification Design Spec"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Anti-goals, Approaches considered, Constraints, Copy, FAQ, Goals, Hero subtitle (replaces `hero.lede`) (+8 more)

### Community 61 - "Lead Payload Types & Labels"
Cohesion: 0.15
Nodes (11): RFC-3986, Attribution, CHALLENGE_LABELS_EN, DROP_LOG_LOCALES, DROP_LOG_PAGES, FREQUENCY_LABELS_EN, HONEYPOT_FIELDS, HoneypotField (+3 more)

### Community 62 - "Lead Body Parsing & Validation"
Cohesion: 0.33
Nodes (9): Lead payload validation (parseLeadBody), attr(), honeypotDropLog, optEnum(), parseLeadBody(), synthesizeMessage(), isOneOf(), NOW (+1 more)

### Community 63 - "Analytics & Cookie Consent"
Cohesion: 0.29
Nodes (6): Analytics / consent (GTM + Consent Mode), Analytics.astro component, Google Consent Mode v2, CookieConsent banner, Google Tag Manager (GA4 inside GTM), Async main-thread GTM loader

### Community 64 - "Lead Contract v2 & Receiver"
Cohesion: 0.25
Nodes (8): POST /api/lead endpoint, Browser request body, contract v2 (section 8.1/8.3), /api/lead lead-capture endpoint, DemoForm.astro demo/contact form, gv-consent cookie, hp_field honeypot (legacy company_website honoured), docs/lead-integration.md, Qualification-form dataLayer events (README)

### Community 65 - "Google Ads Campaign Launch"
Cohesion: 0.25
Nodes (9): Row 17 - Keywords, negatives, ads, budget cap, stop conditions approved, Google Search Ads launch model (§12), Paid-Acquisition Economic Ceiling (15–20%), Phase 1 — Search-Quality Smoke Test, Campaign settings (section 12.1: Search only, NL present-in, exact+phrase), Economic ceiling (section 14), Keyword themes (section 12.2), Phase-1 budget cap + stop conditions (section 13) (+1 more)

### Community 66 - "Lead Schema & Analytics Workstreams"
Cohesion: 0.28
Nodes (9): Row 3 - Netherlands landing page live and quality-checked, Attribution fields captured with every lead (§8.3), EU hosting confirmed (§7.2.8), Operational lead score (§8.2), Netherlands landing-page structure (§7.2), v1.1 changelog (as-built amendments), Task 4: Attribution Capture (attribution.js), Workstream B — qualification form, lead schema, scoring, attribution (+1 more)

### Community 67 - "Qualification Form Plan & Scoring"
Cohesion: 0.33
Nodes (6): Wire Enum Values (country/role/companySize/...), Global Constraints (i18n parity, enums, scoring, response shape), Scoring Table (+2/-2 signals, threshold 7), Task 1: leadScore.ts - Enums + scoreLead(), Task 2: leadPayload.ts + lead.ts Refactor, Task 3: DemoForm Qualification Fields

### Community 68 - "Site Constants & Integration IDs"
Cohesion: 0.20
Nodes (10): RefID Booking Attribution, BookingEmbed (lazy iframe + RefID), RefID (sanitized utm_campaign or website-demo-<locale>), consts.ts (brand facts, integration ids), COMPANY, GA4_ID, GTM_ID, GUIDE_DATES (+2 more)

### Community 69 - "Microsoft Bookings Configuration"
Cohesion: 0.60
Nodes (5): Row 10 - Test booking matched to originating lead, Row 9 - Microsoft Bookings configured (branded, embedded, fallback), Microsoft Bookings page configuration checklist (section 9.2), Microsoft Bookings page configuration (section 9.2, 8 rows), Track C - Microsoft Bookings (rows 9-10)

### Community 70 - "SEO & Preload E2E Spec"
Cohesion: 0.50
Nodes (3): bundledCss(), expectPreloadsResolveAndMatchCss(), SOFTWARE_PAGES

### Community 71 - "Lead Score Unit Tests"
Cohesion: 0.33
Nodes (5): COUNTRIES, isFreemail(), ScoreInput, scoreLead(), base

### Community 72 - "Product Evidence Reproductions"
Cohesion: 0.60
Nodes (4): landing/ components (LpHero...LpBook, ProductEvidence), Row 5 - Illustrative product-UI reproductions on the LP, Illustrative product-UI reproductions approach (v1.2), Track A - LP Reproductions (row 5)

### Community 73 - "Homepage Qualification Plan"
Cohesion: 0.40
Nodes (4): Global Constraints, Homepage Qualification Content Implementation Plan, Review Focus, Task 1: Hero definition, fit ledger, FAQ and schema

## Knowledge Gaps
- **243 isolated node(s):** `CompanySize`, `Country`, `NdaWilling`, `ScoreResult`, `Ctx` (+238 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 303 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `[]` connect `Landing Page Sections` to `Google Ads Campaign Launch`, `Lead Schema & Analytics Workstreams`, `CI Workflow & Project Guidance`, `Guide Articles & Structured Data`, `Product Evidence Reproductions`, `Translations, Demo & Privacy Pages`, `Homepage Sections`, `E2E Harness Docs`, `Base Layout, Fonts & Styles`, `Lead Response & Conversion Events`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project guidance doc)` connect `CI Workflow & Project Guidance` to `Design System & Brand Tokens`, `Product Evidence Reproductions`, `E2E Harness Docs`, `Bookings Calendar Flow`, `Launch Runbook & Evidence Log`, `Analytics & Cookie Consent`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Why does `Playwright E2E Browser Harness` connect `E2E Harness Docs` to `E2E Helpers & Contract Checks`, `CI Workflow & Project Guidance`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **What connects `CompanySize`, `Country`, `NdaWilling` to the rest of the system?**
  _243 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lead Capture & Receiver Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.06258890469416785 - nodes in this community are weakly interconnected._
- **Should `Localized Slugs & Content Plan` be split into smaller, more focused modules?**
  _Cohesion score 0.12554112554112554 - nodes in this community are weakly interconnected._
- **Should `Lead Scoring Enums & Signals` be split into smaller, more focused modules?**
  _Cohesion score 0.11067193675889328 - nodes in this community are weakly interconnected._
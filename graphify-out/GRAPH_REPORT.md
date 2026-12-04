# Graph Report - gradvera-web-site  (2026-12-04)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 817 nodes · 1489 edges · 71 communities (50 shown, 21 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 127 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `83e6b150`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Lead Capture & Receiver Pipeline
- Localized Slugs & Content Plan
- Qualification Form Plan & Scoring
- Design System & Brand Tokens
- Landing Page & Claims Policy
- NPM Dependencies
- CI Workflow & Project Guidance
- Guide Articles & Structured Data
- Book-a-Demo Pages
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
- OG Rendering & Launch Checklist
- Product Purpose & UI Principles
- Claims Guard E2E Spec
- Analytics & Cookie Consent
- Lead Contract v2 & Receiver
- Typography & Brand Voice
- Lead Schema & Analytics Workstreams
- Astro Stack & Hosting
- Site Constants & Integration IDs
- Microsoft Bookings Configuration
- SEO & Preload E2E Spec

## God Nodes (most connected - your core abstractions)
1. `[]` - 31 edges
2. `useTranslations()` - 25 edges
3. `Playwright E2E Browser Harness` - 25 edges
4. `End-to-end / browser checks (Playwright) README` - 21 edges
5. `Section 19 Readiness Checklist (17 rows)` - 21 edges
6. `localizePath()` - 18 edges
7. `CLAUDE.md (project guidance doc)` - 18 edges
8. `Locale` - 17 edges
9. `absoluteUrl()` - 16 edges
10. `Confirmed Acquisition Model (doc, v1.1)` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Account matching by company name only (no domain fallback)` --semantically_similar_to--> `isFreemail()`  [INFERRED] [semantically similar]
  docs/lead-integration.md → src/lib/leadScore.ts
- `landing_page_view (GTM page-view trigger, no site code)` --conceptually_related_to--> `[]`  [INFERRED]
  docs/lead-tracking-ga4.md → src/pages/construction-estimating-software/index.astro
- `useTranslations(lang) helper` --references--> `useTranslations()`  [EXTRACTED]
  README.md → src/i18n/utils.ts
- `Campaign settings (section 12.1: Search only, NL present-in, exact+phrase)` --references--> `[]`  [EXTRACTED]
  docs/next-steps-to-launch.md → src/pages/construction-estimating-software/index.astro
- `The Lit Blueprint (Creative North Star)` --semantically_similar_to--> `Brand personality: calm / precise / anti-hype`  [INFERRED] [semantically similar]
  DESIGN.md → PRODUCT.md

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

## Communities (71 total, 21 thin omitted)

### Community 0 - "Lead Capture & Receiver Pipeline"
Cohesion: 0.12
Nodes (21): API Gateway HTTP API (10 s timeout, 5 req/s throttle), GTM_LEAD_ENDPOINT / GTM_LEAD_SECRET env vars, 9 s forward timeout (FORWARD_TIMEOUT_MS), forwarded soft flag (monitoring only), gtm-toolkit receiver (AWS Lambda since 2026-09-27), HMAC-SHA256 signature (x-gradvera-signature), Local/manual path (uvicorn receiver + gtm website consume), Vercel function maxDuration 15 s (+13 more)

### Community 1 - "Localized Slugs & Content Plan"
Cohesion: 0.13
Nodes (21): SEO Growth Implementation Plan (doc), Footer guide links (footer.explore.estGuide/bidGuide), guide.bid.* content brief (construction bid estimate), guide.est.* content brief (construction cost estimation), GuideArticle.astro component (planned), HR 'stavke/stavaka' native-speaker open item, 308 redirects for legacy canonical-slug SL/HR URLs, localizePath/stripLocale slug-aware rework (src/i18n/utils.ts) (+13 more)

### Community 2 - "Qualification Form Plan & Scoring"
Cohesion: 0.05
Nodes (59): RFC-3986, Account matching by company name only (no domain fallback), Consumer Lambda (_ingest_lead), D365 Account + Lead write path and field mapping, English role label mapping (role -> jobtitle), Idempotency on (email, receivedAt) - DynamoDB ledger, Known-person rule (open Lead -> dso_handraise; active Contact skipped), Synthesized qualification message digest (+51 more)

### Community 3 - "Design System & Brand Tokens"
Cohesion: 0.23
Nodes (12): Design context (impeccable: PRODUCT.md/DESIGN.md), The Amber-Never-As-Body-Text Rule, Blueprint Navy (#1E3A8A) link/info accent, Burnished Amber accent (#E8901C), Hero Blueprint + Estimate HUD (signature object), The Lit Blueprint (Creative North Star), The One Light Rule, Design tokens (gradvera-tokens) (+4 more)

### Community 4 - "Landing Page & Claims Policy"
Cohesion: 0.07
Nodes (42): Knowledge graph / graphify update policy, landing/ components (LpHero...LpBook, ProductEvidence), Row 17 - Keywords, negatives, ads, budget cap, stop conditions approved, Row 3 - Netherlands landing page live and quality-checked, Row 5 - Illustrative product-UI reproductions on the LP, Google Search Ads launch model (§12), Positioning & prohibited-claims policy (§6.2), Paid-Acquisition Economic Ceiling (15–20%) (+34 more)

### Community 5 - "NPM Dependencies"
Cohesion: 0.06
Nodes (35): astro, @astrojs/check, @astrojs/sitemap, @astrojs/vercel, @fontsource/ibm-plex-mono, @fontsource/ibm-plex-sans, dependencies, astro (+27 more)

### Community 6 - "CI Workflow & Project Guidance"
Cohesion: 0.08
Nodes (34): System deps install is best-effort (continue-on-error), bounded to 3 minutes, check job: astro check + npm run test:unit on ubuntu-latest, Chromium install bounded/retried, not via apt --with-deps, concurrency group ci-${{ github.ref }} cancels superseded runs, .github/workflows/ci.yml — CI workflow, e2e job: Playwright browser checks, 20-minute timeout, e2e job capped at timeout-minutes: 20, LEGACY_SLUG_PATHS (+26 more)

### Community 7 - "Guide Articles & Structured Data"
Cohesion: 0.08
Nodes (25): Task 5: Privacy Policy - Form Data + Attribution Disclosure, isEmpty(), Locale, useTranslations(), l10n, strings(), t, breadcrumbLd (+17 more)

### Community 8 - "Book-a-Demo Pages"
Cohesion: 0.20
Nodes (6): breadcrumbLd, t, breadcrumbLd, t, breadcrumbLd, t

### Community 9 - "Landing Page Sections"
Cohesion: 0.12
Nodes (9): t, t, t, [], breadcrumbLd, faqLd, softwareLd, t (+1 more)

### Community 10 - "Homepage Sections"
Cohesion: 0.11
Nodes (11): t, t, t, DEFAULT_LOCALE, DICTS, getLocaleFromPath(), isLocale(), LOCALES (+3 more)

### Community 11 - "Social Listening & Keyword Research"
Cohesion: 0.31
Nodes (13): ICP hypothesis (§4), Negative-keyword themes (§12.3), Negative keywords (section 12.3), Marked-for-Brainstorm Session (superpowers:brainstorming), Buying Triggers & Audience (Small Subs vs ENR Heavy-Civil), Competitor Mentions, Social Listening — SEO & Sales-Strategy Brainstorm Input, ENR Top-50 Heavy-Civil Contractors Software Usage (+5 more)

### Community 12 - "Site Interactions Script"
Cohesion: 0.11
Nodes (31): applyScroll(), buildHero(), farTower(), lp(), yL(), yN(), yR(), cross() (+23 more)

### Community 13 - "Acquisition Model Core"
Cohesion: 0.14
Nodes (18): Row 7 - Qualification form collects fit + attribution data (incl. 2026-09-28 honeypot fix), Confirmed acquisition journey (§5), Lead attribution capture (§8.3), Consent & verification requirement (§11.3), Confirmed Acquisition Model (doc, v1.1), Microsoft Bookings booking spec (§9), Phase-0 foundation & gate (§13), Qualification form & required fields (§8.1) (+10 more)

### Community 14 - "E2E Harness Docs"
Cohesion: 0.20
Nodes (23): Playwright e2e harness (tests/e2e/), astro check type-safety gate, CI `e2e` job (.github/workflows/ci.yml), claims.spec.mjs, content-pages.spec.mjs, Header CTA scrolls to #demo-form-col (book-a-demo pages), demo-form-layout.spec.mjs, End-to-end / browser checks (Playwright) README (+15 more)

### Community 15 - "Readiness Checklist Rows"
Cohesion: 0.18
Nodes (16): Section 19 Readiness Checklist (17 rows), Row 13 - Sample-tenant demo stable and rehearsed, Row 14 - NDA handling + 20-file preview process ready, Row 15 - Annual-agreement requirement in sales materials, Row 16 - Lead stages, owner, response standard, weekly review, Row 2 - Free-trial messaging removed, Row 4 - Excel support + guided evaluation route explained, Row 6 - Gradvera / DIGITAL SOLUTIONS relationship clear (+8 more)

### Community 16 - "Shared E2E Helpers & Specs"
Cohesion: 0.14
Nodes (15): PAGES, DISCLOSURE_PAGES, FORM_PAGES, DEMO_PAGES, LOCALES, armLeadCapture(), BOOKING_URL, boxOf() (+7 more)

### Community 17 - "Base Layout, Fonts & Styles"
Cohesion: 0.10
Nodes (9): t, jsonLd, t, jsonLd, t, ../styles/cap1-screens.css, ../styles/cap-screens.css, ../styles/gradvera-tokens.css (+1 more)

### Community 18 - "E2E Helpers & Contract Checks"
Cohesion: 0.18
Nodes (13): First-touch attribution (sessionStorage gv_attr), Adding a check (spec authoring convention), BOOKING_URL, Bookings embed + RefID contract, boxOf, First-touch attribution (gclid/utm), gotoClean, helpers.mjs (shared e2e helpers) (+5 more)

### Community 19 - "Demo Form E2E Specs"
Cohesion: 0.18
Nodes (12): checkChip(), fillRequired(), AUTOFILL_ADDRESS, AUTOFILL_PAGES, CONTACT, DEMO, TRAP_BANNED, armLeadCapture (+4 more)

### Community 20 - "Bookings Calendar Flow"
Cohesion: 0.22
Nodes (13): Microsoft Bookings calendar reveal (BookingEmbed), hp_field honeypot (server-side drop, PII-free log), Lead capture (/api/lead), Website deliverables shipped (Phase 0, WS A-F), RefID Booking Attribution, Lead integration (website -> gtm-toolkit -> D365), BookingEmbed (lazy iframe + RefID), Lead events & conversion tracking (GA4 / Google Ads via GTM) (+5 more)

### Community 21 - "First-Touch Attribution Script"
Cohesion: 0.53
Nodes (4): capture(), hasClickId(), read(), write()

### Community 22 - "Lead Response & Conversion Events"
Cohesion: 0.21
Nodes (15): Client handling of drop reply (ok:true without boolean qualified), Honeypot hp_field (hidden trap; server decides), POST /api/lead response matrix (qualified + score), booking_widget_open event, Bookings embed measurement limit (section 9.4, manual reconciliation), CRM-side events (demo_booked ... onboarding_accepted), Client dataLayer conversion events (section 11.1), Honeypot reply: success + calendar, no conversion push (+7 more)

### Community 23 - "SEO Component & JSON-LD Graph"
Cohesion: 0.13
Nodes (19): altLocales, alts, canonical, ogAltLocales, ogImage, organizationLd, string, structuredData (+11 more)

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
Cohesion: 0.24
Nodes (11): Acquisition model section (source-of-truth rule), Acquisition Readiness - Evidence Log (section 19), Open decisions carried from the model (section 18), gradvera.app Booking Domain Deferred, Source-of-truth rule (§20), gradvera.com SURBL Listing Risk, Next Steps to Phase-1 Launch (runbook), After launch (GSC indexing, cannibalization check, open decisions) (+3 more)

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

### Community 60 - "OG Rendering & Launch Checklist"
Cohesion: 0.20
Nodes (8): Launch checklist (site live at gradvera.com), Open Graph images / render-og.mjs, SEO.astro component, www -> apex permanent redirect (308), FONT_PKG, OG_DIR, ROOT, svgs

### Community 61 - "Product Purpose & UI Principles"
Cohesion: 0.22
Nodes (9): Five UI design principles (restraint, show the work, credibility, trilingual parity, speed), Principle 3: Credibility is the conversion, Principle 1: Earn trust through restraint, Principle 5: Speed is part of the promise, Principle 4: Trilingual parity (EN/SL/HR), Product purpose: convert qualified interest into a booked demo (to D365), Users: construction estimators / quantity surveyors / bid teams, i18n model (flat-keyed JSON dictionaries) (+1 more)

### Community 62 - "Claims Guard E2E Spec"
Cohesion: 0.22
Nodes (7): Row 1 - Unsupported proof claims removed or reframed, DEMO_PAGES, GUARANTEE_PHRASES, GUIDE_PAGES, HOME, PRIVACY, PRODUCT_LINE

### Community 63 - "Analytics & Cookie Consent"
Cohesion: 0.29
Nodes (6): Analytics / consent (GTM + Consent Mode), Analytics.astro component, Google Consent Mode v2, CookieConsent banner, Google Tag Manager (GA4 inside GTM), Async main-thread GTM loader

### Community 64 - "Lead Contract v2 & Receiver"
Cohesion: 0.32
Nodes (8): gtm-toolkit v2 receiver (PR #145; v9 Fargate, Lambda since 2026-09-27), Row 8 - Test lead stored with UTM + click identifiers, POST /api/lead endpoint, Browser request body, contract v2 (section 8.1/8.3), Forwarded lead payload (website -> gtm-toolkit, contract v2), Receiver compatibility (gtm-toolkit PR #145, v2 accepted), gv-consent cookie, Lead

### Community 65 - "Typography & Brand Voice"
Cohesion: 0.33
Nodes (7): IBM Plex Sans/Mono typography system, The Mono-Is-Annotation Rule, The Sentence-Case Rule, Anti-reference: Generic SaaS template, Brand personality: calm / precise / anti-hype, Self-hosted IBM Plex fonts, Calm anti-hype voice (sentence case, Gradvera never translated)

### Community 66 - "Lead Schema & Analytics Workstreams"
Cohesion: 0.38
Nodes (7): Required analytics events & conversion hierarchy (§11.1/§11.2), Attribution fields captured with every lead (§8.3), Operational lead score (§8.2), v1.1 changelog (as-built amendments), Task 4: Attribution Capture (attribution.js), Workstream B — qualification form, lead schema, scoring, attribution, Workstream D — analytics events + docs + e2e

### Community 67 - "Astro Stack & Hosting"
Cohesion: 0.29
Nodes (7): Astro 5 framework, Gradvera marketing website, Astro i18n routing (EN/SL/HR), @astrojs/sitemap (i18n-aware), Static-first / prerender rationale, TypeScript (astro/tsconfigs/strict), Vercel hosting (@astrojs/vercel)

### Community 68 - "Site Constants & Integration IDs"
Cohesion: 0.29
Nodes (6): consts.ts (brand facts, integration ids), COMPANY, GA4_ID, GTM_ID, GUIDE_DATES, NAV_ITEMS

### Community 69 - "Microsoft Bookings Configuration"
Cohesion: 0.60
Nodes (5): Row 10 - Test booking matched to originating lead, Row 9 - Microsoft Bookings configured (branded, embedded, fallback), Microsoft Bookings page configuration checklist (section 9.2), Microsoft Bookings page configuration (section 9.2, 8 rows), Track C - Microsoft Bookings (rows 9-10)

### Community 70 - "SEO & Preload E2E Spec"
Cohesion: 0.50
Nodes (3): bundledCss(), expectPreloadsResolveAndMatchCss(), SOFTWARE_PAGES

## Knowledge Gaps
- **225 isolated node(s):** `Attribution`, `HoneypotField`, `ParseResult`, `Qualification`, `CompanySize` (+220 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 282 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `[]` connect `Landing Page Sections` to `Landing Page & Claims Policy`, `CI Workflow & Project Guidance`, `Guide Articles & Structured Data`, `Homepage Sections`, `E2E Harness Docs`, `Base Layout, Fonts & Styles`, `Lead Response & Conversion Events`, `SEO Component & JSON-LD Graph`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project guidance doc)` connect `CI Workflow & Project Guidance` to `Design System & Brand Tokens`, `Landing Page & Claims Policy`, `E2E Harness Docs`, `Bookings Calendar Flow`, `Launch Runbook & Evidence Log`, `Analytics & Cookie Consent`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Why does `Playwright E2E Browser Harness` connect `E2E Harness Docs` to `E2E Helpers & Contract Checks`, `Demo Form E2E Specs`, `CI Workflow & Project Guidance`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `Attribution`, `HoneypotField`, `ParseResult` to the rest of the system?**
  _225 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lead Capture & Receiver Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Should `Localized Slugs & Content Plan` be split into smaller, more focused modules?**
  _Cohesion score 0.12554112554112554 - nodes in this community are weakly interconnected._
- **Should `Qualification Form Plan & Scoring` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
# Homepage qualification content — design

Date: 2026-12-04 · Status: **approved by the owner 2026-12-04** (copy + criteria, then visual direction) · Pages: `/`, `/sl/`, `/hr/`

## Intent

A visitor — or an AI answer engine reading the page — should learn from the
homepage alone what Gradvera is, who it suits and who it does not. Today the
hero never says what the product is, "Excel" never appears on the EN homepage,
and fit criteria plus an FAQ exist only on the EN-only landing page. The owner
confirmed (2026-12-04) that the same terms apply in every market: Excel-only
input, roughly 100 past bills of quantities, a guided demo rather than a trial,
annual licences.

## Goals

- The first screen states what Gradvera is, for whom, and from what input.
- A visible "who it is for / probably not for" block lets unqualified visitors
  self-select out and qualified ones recognise themselves.
- A short FAQ answers the five questions buyers and answer engines ask first,
  with matching FAQPage structured data.
- Identical facts in EN, SL and HR (trilingual parity).

## Non-goals

Landing page (`/construction-estimating-software/`) — untouched. Footer copy,
navigation, titles and meta descriptions — untouched. No pricing or licence
figures. No new routes.

## Anti-goals

- Copy that implies customers or measured results (model §6.2).
- SL/HR text that reads translated. New SL/HR strings reuse wording already
  approved on the site; everything new is flagged for native review.
- A hero that grows so long it pushes the call to action off a phone screen.

## Approaches considered

1. **Two new homepage sections with their own copy (chosen).** New `WhoFor` and
   `HomeFaq` section components with `who.*` / `homefaq.*` keys in all three
   locales. Leaves the paid-traffic landing page alone; costs ~40 lines of
   markup and styling similar to the landing page's.
2. Share the landing page's components via a key prefix. Less duplication, but
   edits the page the ads point at and depends on styling that lives in that
   route.
3. No new sections: rewrite the hero subtitle and fold the fit statement into
   existing intro text. Smallest change; fit ends up buried in a paragraph.

Chosen by the builder (the owner steers by outcome): approach 1.

## Page order after the change

```
Hero            eyebrow · H1 (unchanged) · NEW subtitle = the definition · CTAs
Problem         unchanged (dark)
WHO IT IS FOR   NEW · light surface · heading + one paragraph
                + two short lists side by side (stacked on phones):
                "A good fit" | "Probably not a fit"
How Gradvera helps · four capability sections · CTA · How it works · Outcomes
FAQ             NEW · light surface · five questions as expandable rows
Final CTA       unchanged (dark)
```

Both new sections reuse existing patterns: `eyebrow`, `h-section`, `lede`, the
`<details>` disclosure used on the guides and the landing page, tokens only.
They sit on light surfaces (`--bg1` / `--bg2`), so the dark-surface colour
hazard does not apply; any text placed on a dark surface must declare its
colour explicitly.

## Copy

> **Superseded by the native pass (PR #98).** The strings below are the pre-review drafts,
> kept as the record of what was approved for the build. The live wording is in
> `src/i18n/{en,sl,hr}.json`.

EN is final wording for approval. SL and HR are drafts built from wording
already live on the site; **both need a native read before merge** (SL: owner;
HR: proofreader).

### Hero subtitle (replaces `hero.lede`)

- **EN:** Gradvera is construction cost estimating software for contractors who
  bid regularly. It reuses the prices in your past Excel bills of quantities and
  shows which items still need a pricing review before the offer goes out.
- **SL:** Gradvera je programska oprema za gradbene kalkulacije, namenjena
  izvajalcem, ki redno pripravljajo ponudbe. Uporabi cene iz vaših preteklih
  popisov del v Excelu in pokaže, katere postavke je treba pred oddajo ponudbe
  še cenovno pregledati.
- **HR:** Gradvera je softver za građevinske kalkulacije namijenjen izvođačima
  koji redovito pripremaju ponude. Koristi cijene iz vaših povijesnih
  troškovnika u Excelu i pokazuje koje stavke prije slanja ponude još treba
  cjenovno provjeriti.

The current subtitle ("Every offer involves costs, subcontractors, and
deadlines…") is dropped; the Problem section directly below makes that point.

### Who it is for

| | EN | SL | HR |
|---|---|---|---|
| Eyebrow | Who it is for | Komu je namenjena | Kome je namijenjena |
| Heading | For teams that bid often and keep their history in Excel | Za ekipe, ki pogosto pripravljajo ponudbe in hranijo zgodovino v Excelu | Za timove koji često pripremaju ponude i povijest čuvaju u Excelu |

Paragraph
- **EN:** Gradvera is built for construction companies with recurring tender
  and bid work and an archive of past estimates. It helps estimators, heads of
  estimating, commercial managers and directors price new work from what the
  company already knows.
- **SL:** Gradvera je namenjena gradbenim podjetjem, ki redno sodelujejo na
  razpisih in pripravljajo ponudbe ter imajo arhiv preteklih kalkulacij.
  Kalkulantom, vodjem kalkulacij, komercialnim vodjem in direktorjem pomaga nova
  dela ovrednotiti na podlagi tega, kar podjetje že ve.
- **HR:** Gradvera je namijenjena građevinskim tvrtkama koje redovito sudjeluju
  na natječajima i pripremaju ponude te imaju arhivu prijašnjih troškovnika.
  Kalkulantima, voditeljima kalkulacija, komercijalnim voditeljima i direktorima
  pomaže nove radove vrednovati na temelju onoga što tvrtka već zna.

"A good fit"
- **EN** (title: *A good fit*): You price tenders, bids or cost estimates
  regularly · Your past bills of quantities are kept mainly in Excel · You have
  around 100 or more past estimates to build on
- **SL** (*Primerna je, če*): redno pripravljate ponudbe, razpisne ponudbe ali
  kalkulacije stroškov · pretekle popise del hranite pretežno v Excelu · imate
  približno 100 ali več preteklih kalkulacij, na katerih lahko gradite
- **HR** (*Odgovara vam ako*): redovito pripremate ponude, natječajne ponude
  ili procjene troškova · povijesne troškovnike čuvate uglavnom u Excelu · imate
  oko 100 ili više prijašnjih troškovnika na kojima možete graditi

"Probably not a fit"
- **EN** (*Probably not a fit*): You estimate only occasionally · Your past
  estimates exist only as PDFs or scans — Excel is the supported input today ·
  You want a ready-made template, a cost calculator or an instant sign-up
- **SL** (*Verjetno ni prava izbira, če*): kalkulacije pripravljate le občasno ·
  imate pretekle kalkulacije samo v PDF-jih ali skeniranih dokumentih — podprt
  vhod so danes popisi del v Excelu · iščete pripravljeno predlogo, kalkulator
  stroškov ali takojšnjo registracijo
- **HR** (*Vjerojatno nije pravi izbor ako*): troškovnike izrađujete samo
  povremeno · prijašnje troškovnike imate samo u PDF-u ili skenirane — podržani
  ulaz danas su troškovnici u Excelu · tražite gotov predložak, kalkulator
  troškova ili trenutačnu registraciju

### FAQ

Eyebrow "FAQ" (all locales). Heading — EN: *Questions teams ask first* · SL:
*Vprašanja, ki jih ekipe zastavijo najprej* · HR: *Pitanja koja timovi najprije
postave*.

1. **What is Gradvera?** Gradvera is construction cost estimating software. It
   imports your past bills of quantities from Excel, connects line items that
   describe the same work, and uses that history to suggest prices, flag items
   that need a pricing review and keep subcontractor requests and quotations in
   one place.
   - SL — *Kaj je Gradvera?* Gradvera je programska oprema za gradbene
     kalkulacije. Uvozi vaše pretekle popise del iz Excela, poveže postavke, ki
     opisujejo isto delo, in na podlagi te zgodovine predlaga cene, označi
     postavke, ki jih je treba cenovno pregledati, ter na enem mestu zbere
     povpraševanja in ponudbe podizvajalcev.
   - HR — *Što je Gradvera?* Gradvera je softver za građevinske kalkulacije.
     Uvozi vaše povijesne troškovnike iz Excela, povezuje stavke koje opisuju
     isti rad i na temelju te povijesti predlaže cijene, označava stavke koje
     treba cjenovno provjeriti te na jednom mjestu okuplja upite i ponude
     podizvođača.
2. **Who is Gradvera for?** Reuses the existing, already native-reviewed answer
   from the estimation guide FAQ in each locale (`guide.est.faq`, the "Who is
   Gradvera for?" item) — same string, no new copy.
3. **What do we need to get started?** Your past bills of quantities as Excel
   files. About 100 documents give a useful knowledge base, and they do not have
   to come from one project type. PDF and scanned documents are not supported
   today.
   - SL — *Kaj potrebujemo za začetek?* Pretekle popise del v Excelu. Približno
     100 dokumentov zadostuje za uporabno bazo znanja, pri čemer ni treba, da so
     vsi iz iste vrste projektov. PDF-ji in skenirani dokumenti danes niso
     podprti.
   - HR — *Što nam je potrebno za početak?* Povijesni troškovnici u Excelu. Oko
     100 dokumenata dovoljno je za korisnu bazu znanja, a ne moraju biti iz iste
     vrste projekata. PDF i skenirani dokumenti danas nisu podržani.
4. **Can we see it on our own data first?** The first step is a 30-minute guided
   demo on sample data. After that, under an NDA, we can prepare an indicative
   preview on up to 20 of your Excel bills of quantities. Full onboarding
   follows an annual agreement and includes a 14-day acceptance period.
   - SL — *Ali jo lahko najprej vidimo na svojih podatkih?* Prvi korak je
     30-minutna vodena predstavitev na vzorčnih podatkih. Nato lahko pod NDA
     pripravimo okvirni predogled na do 20 vaših popisih del v Excelu. Sledi
     letna uvedba s 14-dnevnim prevzemnim obdobjem.
   - HR — *Možemo li je prvo vidjeti na vlastitim podacima?* Prvi je korak
     30-minutna vođena prezentacija na oglednim podacima. Zatim pod NDA-om
     možemo pripremiti okvirni pregled na do 20 vaših troškovnika u Excelu.
     Slijedi godišnje uvođenje s 14-dnevnim razdobljem prihvaćanja.
5. **How is our data protected?** Each company runs in its own tenant. Your data
   is never shared with other companies and is processed in the EU under the
   GDPR. An NDA is available before any preview.
   - SL — *Kako so zaščiteni naši podatki?* Vsako podjetje deluje v svojem
     ločenem okolju. Vaših podatkov nikoli ne delimo z drugimi podjetji,
     obdelujemo pa jih v EU v skladu z GDPR. Pred predogledom lahko sklenemo NDA.
   - HR — *Kako su zaštićeni naši podaci?* Svaka tvrtka radi u vlastitom
     odvojenom okruženju. Vaši se podaci nikada ne dijele s drugim tvrtkama i
     obrađuju se u EU-u u skladu s GDPR-om. Prije pregleda možemo potpisati NDA.

Deliberately absent: price, licence types, "free trial" wording, the sales
language, the Netherlands, AI as a headline claim.

## Visual direction (impeccable `shape`, confirmed by the owner 2026-12-04)

Grounded in `PRODUCT.md`, `DESIGN.md` ("The Lit Blueprint") and the live homepage.
Mode: Persuade. Established world — no new visual language.

**Who it is for — a fit ledger, not cards.**
- Light reading surface (`--bg1`), section padding `var(--sec)`.
- Eyebrow + heading + paragraph, then two ruled columns side by side (stacked
  below ~720px): "A good fit" and "Probably not a fit". Rows separated by 1px
  hairlines (`--border2`), like line items in a bill of quantities. It mirrors
  the Problem section above it (dark pair → light pair).
- Column labels: uppercase IBM Plex Mono annotation (12px, 0.12–0.18em tracking).
- Good-fit rows: full-strength text (`--fg1`) with a small amber-ink tick.
  Not-fit rows: quieter text (`--fg2`) with a neutral slate dash. No red, no
  crosses, no icons-in-circles.
- Heading in sentence case; its last word ("Excel" / "Excelu") is the one
  amber-ink highlight in this fold, using the same mechanism as the other
  section headings (One Light Rule).
- No cards, no shadows: the Outcomes section already owns the card grid and
  `PRODUCT.md` lists repeated icon-card grids as an anti-reference.

**FAQ.**
- White surface (`--bg1`) with a top hairline, between the grey Outcomes
  section and the dark final CTA.
- Two columns from ~900px: eyebrow + heading on the left, the questions on the
  right (max ~62ch answers); stacked on phones.
- Rows are native `<details>` (keyboard-operable, no script), hairline-ruled,
  numbered 01–05 in mono (echoing the Problem section's numbered rows), with
  the `+` / `−` marker in amber ink — same behaviour as the guide pages.

**Hard constraints.** Tokens only. Amber-toned text on light surfaces is Amber
Ink (`#7A4708`, `--brand-primary-soft-text`), never `#E8901C`. Body text ≥4.5:1.
Visible `:focus-visible` on every `<summary>`. No entrance animation; content
visible by default. Headings and rows must hold in EN, SL and HR at 375px.

**Measured before build (live site, new subtitle injected, 375×812):** primary
CTA bottom edge at 585px (EN), 646px (SL), 678px (HR) — inside the first screen
in all three. Known limit, accepted: on a 667px-tall phone the HR button's
bottom edge sits ~11px below the fold.

## Structured data

Each homepage adds one `FAQPage` node through the existing `jsonLd` prop
(SEO.astro stays the sole emitter). Its questions and answers are the same
strings shown on the page.

## Acceptance criteria

1. On `/`, `/sl/`, `/hr/` the hero subtitle is the definition for that locale
   and contains "Excel"; the page still has exactly one `<h1>`.
2. Each homepage shows the "who it is for" section between Problem and "How
   Gradvera helps", with a heading, a paragraph and two lists of three items.
3. Each homepage shows five FAQ rows before the final CTA; each opens to its
   answer.
4. Each homepage emits exactly one `FAQPage` node with five questions whose
   text equals the visible questions and answers.
5. No SL or HR string in the new sections falls back to English (every new key
   exists in all three locale files, and SL/HR values differ from EN).
6. No horizontal scroll at 375 px on any of the three homepages; the hero's
   primary call to action is still visible without scrolling at 375 × 812.
7. Existing guards still pass (banned claims, profit-guarantee phrases, HR demo
   wording, one SoftwareApplication node per page).
8. `npm run check`, `npm run test:unit`, `npm run test:e2e` green.

## Constraints

- Marketing copy lives in `src/i18n/{en,sl,hr}.json`; EN is mirrored in
  `src/i18n/_parts/`.
- `docs/acquisition-readiness.md` gets a row for this change in the same PR
  (model §20). The model itself does not change: the copy applies §6.1 and
  §7.1 items 5–6 to the homepage.
- CLAUDE.md's section list and the knowledge graph are updated in the same PR.
- Merge deploys to production: owner's go required, after the native read of
  the SL and HR strings.

## Left to the builder

Component and class names, exact spacing, whether the two lists use a grid or
flex, the FAQ's expand/collapse styling (match the guides), test file layout.

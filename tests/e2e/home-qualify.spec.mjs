// Homepage qualification content (spec 2026-12-04-homepage-qualification-design.md):
// the hero subtitle defines the product, a "who it is for" fit ledger sits between
// Problem and Helps, and a five-question FAQ (with matching FAQPage JSON-LD) closes
// the page before the final CTA — on all three homepages.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';
import { gotoClean, boxOf, VIEWPORTS } from './helpers.mjs';

const load = (lang) =>
  JSON.parse(readFileSync(fileURLToPath(new URL(`../../src/i18n/${lang}.json`, import.meta.url)), 'utf8'));
const DICT = { en: load('en'), sl: load('sl'), hr: load('hr') };

const PAGES = [
  { path: '/', lang: 'en' },
  { path: '/sl/', lang: 'sl' },
  { path: '/hr/', lang: 'hr' },
];

const AMBER = 'rgb(232, 144, 28)'; // --amber: fails AA as text on white
const AMBER_INK = 'rgb(122, 71, 8)'; // --brand-primary-soft-text
const SLATE_LABEL = 'rgb(100, 116, 139)'; // --fg-label: eyebrows on light (DESIGN.md)

test.use({ viewport: VIEWPORTS.desktop });

for (const { path, lang } of PAGES) {
  const d = DICT[lang];

  test.describe(`${path} qualification content`, () => {
    test('hero subtitle is the definition', async ({ page }) => {
      await gotoClean(page, path);
      await expect(page.locator('.hero .lede')).toHaveText(d['hero.lede']);
      expect(d['hero.lede']).toContain('Excel');
      expect(await page.locator('h1').count()).toBe(1);
    });

    test('fit ledger sits between Problem and Helps', async ({ page }) => {
      await gotoClean(page, path);
      const who = page.locator('section.who');
      await expect(who).toHaveCount(1);
      const order = await page.evaluate(() => {
        const w = document.querySelector('section.who');
        const p = document.querySelector('.problem');
        const h = document.querySelector('.helps');
        return {
          afterProblem: !!(p.compareDocumentPosition(w) & Node.DOCUMENT_POSITION_FOLLOWING),
          beforeHelps: !!(h.compareDocumentPosition(w) & Node.DOCUMENT_POSITION_PRECEDING),
        };
      });
      expect(order).toEqual({ afterProblem: true, beforeHelps: true });
      await expect(who.locator('h2')).toHaveCount(1);
      await expect(who.locator('p.lede')).toHaveText(d['who.p']);
      await expect(who.locator('.who-fit li')).toHaveText(d['who.fit.items']);
      await expect(who.locator('.who-notfit li')).toHaveText(d['who.notfit.items']);
      await expect(who).toContainText(d['who.fit.title']);
      await expect(who).toContainText(d['who.notfit.title']);
    });

    test('FAQ has five rows before the final CTA', async ({ page }) => {
      await gotoClean(page, path);
      const rows = page.locator('section.home-faq details');
      await expect(rows).toHaveCount(5);
      const before = await page.evaluate(() => {
        const f = document.querySelector('section.home-faq');
        const c = document.querySelector('.cta2');
        return !!(c.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_PRECEDING);
      });
      expect(before, 'FAQ precedes the final CTA').toBe(true);
      const items = d['homefaq.items'];
      for (let i = 0; i < 5; i++) {
        const answer = rows.nth(i).locator('p');
        await expect(answer).toBeHidden();
        const summary = rows.nth(i).locator('summary');
        await summary.evaluate((el) => el.scrollIntoView({ block: 'center' }));
        await summary.click();
        await expect(answer).toBeVisible();
        await expect(answer).toHaveText(items[i].a);
      }
    });

    test('FAQPage JSON-LD equals the visible FAQ', async ({ page }) => {
      await gotoClean(page, path);
      const blocks = await page.$$eval('script[type="application/ld+json"]', (els) =>
        els.map((e) => JSON.parse(e.textContent || '{}')));
      const faqs = blocks.filter((b) => b['@type'] === 'FAQPage');
      expect(faqs.length, 'exactly one FAQPage node').toBe(1);
      const entities = faqs[0].mainEntity;
      expect(entities.length).toBe(5);
      const visibleQs = await page.locator('section.home-faq summary .hf-q').allTextContents();
      const visibleAs = await page.locator('section.home-faq details > p').allTextContents();
      d['homefaq.items'].forEach((it, i) => {
        expect(entities[i]['@type']).toBe('Question');
        expect(entities[i].name).toBe(it.q);
        expect(entities[i].acceptedAnswer['@type']).toBe('Answer');
        expect(entities[i].acceptedAnswer.text).toBe(it.a);
        expect(visibleQs[i]?.trim()).toBe(entities[i].name);
        expect(visibleAs[i]?.trim()).toBe(entities[i].acceptedAnswer.text);
      });
    });

    test('no horizontal scroll at 375px', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await gotoClean(page, path);
      // The new sections must be on the page, or this passes vacuously.
      await expect(page.locator('section.who')).toHaveCount(1);
      await expect(page.locator('section.home-faq')).toHaveCount(1);
      await page.locator('section.home-faq details').evaluateAll((els) => els.forEach((el) => { el.open = true; }));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });

    test('primary CTA on the first screen at 375x812', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await gotoClean(page, path);
      // Measured with the definition subtitle in place, not the old one.
      await expect(page.locator('.hero .lede')).toContainText('Excel');
      const box = await boxOf(page, '.hero-actions .btn-primary');
      expect(box, 'hero primary CTA present').not.toBeNull();
      expect(box.bottom).toBeLessThanOrEqual(812);
    });

    test('amber text on white is Amber Ink', async ({ page }) => {
      await gotoClean(page, path);
      const colors = await page.evaluate(() => {
        const c = (sel, pseudo) => {
          const el = document.querySelector(sel);
          return el ? getComputedStyle(el, pseudo).color : null;
        };
        return {
          highlight: c('section.who h2 .amber'),
          marker: c('section.home-faq summary', '::after'),
          whoEyebrow: c('section.who .eyebrow'),
          faqEyebrow: c('section.home-faq .eyebrow'),
        };
      });
      for (const name of ['highlight', 'marker']) {
        expect(colors[name], `${name} colour`).not.toBe(AMBER);
        expect(colors[name], `${name} colour`).toBe(AMBER_INK);
      }
      // Eyebrows are Slate Label on light, so "Excel" stays the one amber highlight.
      for (const name of ['whoEyebrow', 'faqEyebrow']) expect(colors[name], `${name} colour`).toBe(SLATE_LABEL);
    });

    test('fit lists keep list semantics (role="list")', async ({ page }) => {
      await gotoClean(page, path);
      await expect(page.locator('section.who ul.who-fit')).toHaveAttribute('role', 'list');
      await expect(page.locator('section.who ul.who-notfit')).toHaveAttribute('role', 'list');
    });

    test('FAQ is keyboard-operable', async ({ page }) => {
      await gotoClean(page, path);
      await expect(page.locator('section.home-faq summary')).toHaveCount(5);
      const summary = page.locator('section.home-faq summary').first();
      await summary.focus();
      await page.keyboard.press('Enter');
      expect(await summary.evaluate((el) => el.parentElement.open)).toBe(true);
      const outline = await page.evaluate(() => {
        const cs = getComputedStyle(document.activeElement);
        return { style: cs.outlineStyle, color: cs.outlineColor };
      });
      expect(await summary.evaluate((el) => el === document.activeElement)).toBe(true);
      expect(outline.style).not.toBe('none');
      expect(outline.color, 'focus ring is Amber Ink (>=3:1 on white)').toBe(AMBER_INK);
    });
  });
}

// Desktop: a two-line row in one column must not push the other column's hairlines
// out of step (subgrid rows shared across both lists).
for (const path of ['/', '/sl/']) {
  test(`${path} ledger rows line up across the two columns at 1280px`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await gotoClean(page, path);
    const rows = await page.evaluate(() => {
      const r = (sel) => [...document.querySelectorAll(sel)].map((el) => {
        const b = el.getBoundingClientRect();
        return { top: b.top, bottom: b.bottom };
      });
      return { fit: r('.who-fit li'), notFit: r('.who-notfit li') };
    });
    expect(rows.fit.length).toBe(3);
    expect(rows.notFit.length).toBe(3);
    for (let i = 0; i < 3; i++) {
      expect(Math.abs(rows.fit[i].top - rows.notFit[i].top), `row ${i + 1} top`).toBeLessThanOrEqual(1);
      expect(Math.abs(rows.fit[i].bottom - rows.notFit[i].bottom), `row ${i + 1} bottom`).toBeLessThanOrEqual(1);
    }
  });
}

test('no English fallback in the new keys', () => {
  const required = [
    'hero.lede',
    'who.eyebrow', 'who.h2', 'who.h2em', 'who.p',
    'who.fit.title', 'who.fit.items', 'who.notfit.title', 'who.notfit.items',
    'homefaq.eyebrow', 'homefaq.h2', 'homefaq.items',
  ];
  const keys = new Set(required);
  for (const dict of Object.values(DICT)) {
    for (const k of Object.keys(dict)) if (k.startsWith('who.') || k.startsWith('homefaq.')) keys.add(k);
  }
  for (const k of keys) {
    for (const lang of ['en', 'sl', 'hr']) expect(DICT[lang][k], `${lang} has ${k}`).toBeDefined();
    if (k === 'homefaq.eyebrow') {
      for (const lang of ['sl', 'hr']) expect(DICT[lang][k]).toBe('FAQ');
      continue;
    }
    const en = DICT.en[k];
    for (const lang of ['sl', 'hr']) {
      const v = DICT[lang][k];
      if (Array.isArray(en)) {
        expect(v.length, `${lang} ${k} length`).toBe(en.length);
        v.forEach((item, i) => expect(JSON.stringify(item), `${lang} ${k}[${i}] differs from EN`).not.toBe(JSON.stringify(en[i])));
      } else {
        expect(v, `${lang} ${k} differs from EN`).not.toBe(en);
      }
    }
  }
  expect(DICT.en['homefaq.items'].length).toBe(5);
  expect(DICT.en['who.fit.items'].length).toBe(3);
  expect(DICT.en['who.notfit.items'].length).toBe(3);
  // FAQ item 2 is the guide's native-reviewed "who is Gradvera for" entry, verbatim.
  for (const lang of ['en', 'sl', 'hr']) {
    const item = DICT[lang]['homefaq.items'][1];
    expect(DICT[lang]['guide.est.faq'], `${lang} guide carries the same entry`).toContainEqual(item);
  }
});

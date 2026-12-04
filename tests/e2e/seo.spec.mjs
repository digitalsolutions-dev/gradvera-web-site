// SEO regressions that a static grep can't prove against the real build:
// the client-localized 404 page, per-locale OG images (content + the files
// actually existing), hero font preloads (the URLs resolving AND matching the
// bundled CSS so nothing double-downloads), the sitemap excluding the 404,
// the canonical host staying apex, the JSON-LD entity graph (@id links, one
// shared SoftwareApplication) and the /_astro immutable cache route ordering.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';
import { gotoClean } from './helpers.mjs';

/** Concatenated text of every bundled stylesheet the current page links. */
async function bundledCss(page) {
  const hrefs = await page
    .locator('link[rel="stylesheet"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  expect(hrefs.length, 'page should link at least one bundled stylesheet').toBeGreaterThan(0);
  let css = '';
  for (const href of hrefs) {
    const res = await page.request.get(href);
    expect(res.status(), `stylesheet ${href} must serve 200`).toBe(200);
    css += await res.text();
  }
  return css;
}

/** Each preload href must serve 200 (a mis-hashed URL fails) and its basename
 *  must appear in the bundled CSS — i.e. the preloaded file is the same asset
 *  the @font-face rules request, so the preload can't double-download. */
async function expectPreloadsResolveAndMatchCss(page, hrefs) {
  const css = await bundledCss(page);
  for (const href of hrefs) {
    const res = await page.request.get(href);
    expect(res.status(), `preload ${href} must serve 200`).toBe(200);
    const basename = href.split('/').pop();
    expect(css.includes(basename), `preloaded ${basename} must be referenced by the bundled CSS`).toBe(true);
  }
}

test.describe('404 page is served with status 404 and localizes client-side', () => {
  test('/this-page-does-not-exist/ -> EN 404 with noindex', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist/', { waitUntil: 'load' });
    expect(res.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveText("This page doesn't exist.");
    expect(await page.locator('meta[name="robots"]').getAttribute('content')).toContain('noindex');
    await expect(page.locator('#nf-cta')).toHaveAttribute('href', '/');
  });

  test('/sl/this-page-does-not-exist/ -> Slovenian copy, lang and CTA', async ({ page }) => {
    const res = await page.goto('/sl/this-page-does-not-exist/', { waitUntil: 'load' });
    expect(res.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'sl');
    await expect(page.locator('h1')).toHaveText('Ta stran ne obstaja.');
    await expect(page.locator('#nf-cta')).toHaveAttribute('href', '/sl/');
  });

  test('/hr/this-page-does-not-exist/ -> Croatian copy, lang and CTA', async ({ page }) => {
    const res = await page.goto('/hr/this-page-does-not-exist/', { waitUntil: 'load' });
    expect(res.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', 'hr');
    await expect(page.locator('h1')).toHaveText('Ova stranica ne postoji.');
    await expect(page.locator('#nf-cta')).toHaveAttribute('href', '/hr/');
  });
});

test.describe('Per-locale OG image', () => {
  for (const [path, suffix] of [
    ['/', '/og/gradvera-og.png'],
    ['/sl/', '/og/gradvera-og-sl.png'],
    ['/hr/', '/og/gradvera-og-hr.png'],
  ]) {
    test(`${path} og:image ends with ${suffix} and the file serves 200`, async ({ page }) => {
      await gotoClean(page, path);
      const content = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(content.endsWith(suffix), `og:image = ${content}`).toBe(true);
      const res = await page.request.get(new URL(content).pathname);
      expect(res.status()).toBe(200);
    });
  }

  test('/sl/ og:image:alt carries the Slovenian tagline', async ({ page }) => {
    await gotoClean(page, '/sl/');
    expect(await page.locator('meta[property="og:image:alt"]').getAttribute('content'))
      .toBe('Gradvera — programska oprema za gradbeno ocenjevanje');
  });
});

test.describe('Hero font preloads (h1 uses sans 500 + 600)', () => {
  test('/ preloads exactly the two latin woff2 weights, with crossorigin', async ({ page }) => {
    await gotoClean(page, '/');
    const links = page.locator('link[rel="preload"][as="font"]');
    expect(await links.count()).toBe(2);
    const hrefs = await links.evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs.some((h) => h.includes('ibm-plex-sans-latin-500'))).toBe(true);
    expect(hrefs.some((h) => h.includes('ibm-plex-sans-latin-600'))).toBe(true);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('type', 'font/woff2');
      expect(await link.getAttribute('crossorigin'), 'font preload needs crossorigin').not.toBeNull();
    }
    await expectPreloadsResolveAndMatchCss(page, hrefs);
  });

  test('/sl/ adds the two latin-ext weights (č š ž glyphs) -> exactly 4', async ({ page }) => {
    await gotoClean(page, '/sl/');
    const hrefs = await page
      .locator('link[rel="preload"][as="font"]')
      .evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    expect(hrefs.length).toBe(4);
    expect(hrefs.some((h) => h.includes('ibm-plex-sans-latin-ext-500'))).toBe(true);
    expect(hrefs.some((h) => h.includes('ibm-plex-sans-latin-ext-600'))).toBe(true);
    await expectPreloadsResolveAndMatchCss(page, hrefs);
  });
});

test.describe('Sitemap', () => {
  test('/sitemap-0.xml serves 200 and does not list the 404 page', async ({ page }) => {
    const res = await page.request.get('/sitemap-0.xml');
    expect(res.status()).toBe(200);
    expect(await res.text()).not.toContain('/404');
  });

  test('sitemap lists the EN-only landing page with priority 0.9 and only en + x-default alternates', async ({ request }) => {
    const xml = await (await request.get('/sitemap-0.xml')).text();
    const entry = xml.split('<url>').find((u) => u.includes('/construction-estimating-software/</loc>'));
    expect(entry).toBeTruthy();
    expect(entry).toContain('<priority>0.9</priority>');
    expect(entry).toContain('hreflang="en"');
    expect(entry).toContain('hreflang="x-default"');
    expect(entry).not.toContain('hreflang="sl"');
    expect(entry).not.toContain('/sl/construction-estimating-software/');
    // Whole-document guard: no SL/HR landing URL may appear in ANY sitemap
    // entry (a stray <url> of its own would slip past the per-entry checks).
    expect(xml).not.toContain('/sl/construction-estimating-software/');
    expect(xml).not.toContain('/hr/construction-estimating-software/');
  });
});

test.describe('Canonical host', () => {
  test('/ canonical is the apex domain (no www)', async ({ page }) => {
    await gotoClean(page, '/');
    expect(await page.locator('link[rel="canonical"]').getAttribute('href'))
      .toBe('https://gradvera.com/');
  });
});

test('Organization JSON-LD names Gradvera as the DIGITAL SOLUTIONS brand', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });
  const blocks = await page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => e.textContent || ''));
  const org = blocks.map((b) => JSON.parse(b)).find((o) => o['@type'] === 'Organization');
  expect(org, 'Organization JSON-LD present').toBeTruthy();
  expect(org.name).toBe('DIGITAL SOLUTIONS d.o.o.');
  expect(org.brand).toEqual({ '@type': 'Brand', name: 'Gradvera' });
});

/** Every JSON-LD block on a page, parsed. */
async function ldBlocks(page, path) {
  await page.goto(path, { waitUntil: 'load' });
  return page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => JSON.parse(e.textContent || '{}')));
}

const ORG_ID = 'https://gradvera.com/#organization';
const SOFTWARE_PAGES = [
  { path: '/', url: 'https://gradvera.com/', lang: 'en' },
  { path: '/sl/', url: 'https://gradvera.com/sl/', lang: 'sl' },
  { path: '/hr/', url: 'https://gradvera.com/hr/', lang: 'hr' },
  { path: '/construction-estimating-software/', url: 'https://gradvera.com/', lang: 'en', landing: true },
];

test.describe('JSON-LD entity graph: one shared SoftwareApplication, linked by @id', () => {
  for (const { path, url, lang, landing } of SOFTWARE_PAGES) {
    test(`${path} has exactly one SoftwareApplication with the shared @id, locale url/inLanguage/description`, async ({ page }) => {
      let homeDesc;
      if (landing) {
        homeDesc = (await ldBlocks(page, '/')).find((b) => b['@type'] === 'SoftwareApplication')?.description;
        expect(homeDesc, '/ SoftwareApplication description').toBeTruthy();
      }
      const blocks = await ldBlocks(page, path);
      const apps = blocks.filter((b) => b['@type'] === 'SoftwareApplication');
      expect(apps.length, 'exactly one SoftwareApplication').toBe(1);
      const [app] = apps;
      expect(app['@id']).toBe('https://gradvera.com/#software');
      expect(app.url).toBe(url);
      expect(app.inLanguage).toBe(lang);
      if (landing) {
        expect(app.description).toBe(homeDesc);
        // The capability list itself (the visible "operational today" items), not a look-alike.
        const en = JSON.parse(readFileSync(fileURLToPath(new URL('../../src/i18n/en.json', import.meta.url)), 'utf8'));
        expect(app.featureList, 'landing featureList is the capability list').toBe(en['lp.caps.items'].join(', '));
      } else {
        expect(app.description).toBe(await page.locator('meta[name="description"]').getAttribute('content'));
        expect(app.featureList, 'homepages emit no featureList').toBeUndefined();
      }
      expect(blocks.some((b) => '@graph' in b), 'no @graph wrapper').toBe(false);
    });
  }

  test('/ Organization @id is referenced by WebSite.publisher and SoftwareApplication.provider', async ({ page }) => {
    const blocks = await ldBlocks(page, '/');
    expect(blocks.find((b) => b['@type'] === 'Organization')['@id']).toBe(ORG_ID);
    const refs = [
      blocks.find((b) => b['@type'] === 'WebSite').publisher,
      blocks.find((b) => b['@type'] === 'SoftwareApplication').provider,
    ];
    for (const ref of refs) {
      expect(ref['@id']).toBe(ORG_ID);
      expect(ref['@type']).toBe('Organization');
      expect(ref.name).toBe('DIGITAL SOLUTIONS d.o.o.');
    }
  });

  for (const path of ['/construction-cost-estimation/', '/sl/gradbene-kalkulacije/']) {
    test(`${path} Article author + publisher reference the Organization @id`, async ({ page }) => {
      const blocks = await ldBlocks(page, path);
      expect(blocks.find((b) => b['@type'] === 'Organization')['@id']).toBe(ORG_ID);
      const article = blocks.find((b) => b['@type'] === 'Article');
      for (const ref of [article.author, article.publisher]) {
        expect(ref['@id']).toBe(ORG_ID);
        expect(ref['@type']).toBe('Organization');
        expect(ref.name).toBe('DIGITAL SOLUTIONS d.o.o.');
      }
      expect(blocks.some((b) => '@graph' in b), 'no @graph wrapper').toBe(false);
    });
  }
});

test('Vercel config: /_astro immutable cache route precedes the filesystem handle', () => {
  const cfgPath = fileURLToPath(new URL('../../.vercel/output/config.json', import.meta.url));
  expect(existsSync(cfgPath), 'vercel build output config missing').toBe(true);
  const routes = JSON.parse(readFileSync(cfgPath, 'utf8')).routes || [];
  const cacheIdx = routes.map((r, i) => (r.src === '^/_astro/(.*)$' ? i : -1)).filter((i) => i >= 0);
  expect(cacheIdx.length, '/_astro cache route appears exactly once').toBe(1);
  const route = routes[cacheIdx[0]];
  expect(route.continue).toBe(true);
  expect(route.headers['cache-control']).toBe('public, max-age=31536000, immutable');
  const fsIdx = routes.findIndex((r) => r.handle === 'filesystem');
  expect(fsIdx, 'filesystem handle present').toBeGreaterThanOrEqual(0);
  expect(cacheIdx[0], 'cache route must run before the filesystem handle').toBeLessThan(fsIdx);
});

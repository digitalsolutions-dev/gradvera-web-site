// A control reached with the keyboard must not stay hidden under the fixed
// header (WCAG 2.2 — 2.4.11 Focus Not Obscured). The header is `position: fixed`
// and 64–74px tall. A row that sits under it is still "inside the viewport" for
// the browser, so focusing it scrolls nothing and the focus ring is invisible.
// (A row fully above the viewport is not the problem: Chromium centres it.)
import { test, expect } from '@playwright/test';
import { gotoClean } from './helpers.mjs';

const CASES = [
  { path: '/', rows: 'section.home-faq summary' },
  { path: '/construction-estimating-software/', rows: 'section.lp-faq summary' },
];

for (const { path, rows } of CASES) {
  test(`${path} Shift+Tab onto a row parked under the header brings it clear of the header`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    // scroll-behavior becomes `auto`, so there is no animated scroll to wait for.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoClean(page, path);
    // Focus the second row, then park the first row at the top of the viewport,
    // i.e. underneath the fixed header.
    const parked = await page.evaluate((sel) => {
      const [first, second] = document.querySelectorAll(sel);
      second.focus({ preventScroll: true });
      window.scrollBy(0, first.getBoundingClientRect().top - 4);
      return {
        rowTop: first.getBoundingClientRect().top,
        headerBottom: document.querySelector('header.hdr').getBoundingClientRect().bottom,
      };
    }, rows);
    expect(parked.rowTop, 'precondition: the row starts under the header').toBeLessThan(parked.headerBottom);
    await page.keyboard.press('Shift+Tab');
    const m = await page.evaluate((sel) => {
      const first = document.querySelector(sel);
      return {
        focused: document.activeElement === first,
        rowTop: first.getBoundingClientRect().top,
        headerBottom: document.querySelector('header.hdr').getBoundingClientRect().bottom,
      };
    }, rows);
    expect(m.focused, 'Shift+Tab moved focus to the first row').toBe(true);
    // +4px: the focus ring (2px outline + 2px offset) must clear the header too.
    expect(m.rowTop, 'focused row and its ring start below the fixed header').toBeGreaterThanOrEqual(m.headerBottom + 4);
  });
}

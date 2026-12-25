#!/usr/bin/env node
// Checks every page of the demo export and captures the screenshots the site uses.
//
//   NODE_PATH=<folder with playwright-core> node scripts/capture-demo-shots.mjs --demo=<export folder>
//     [--only=part,of,path]  only pages whose path contains one of these
//     [--from=/path/]         start at this page, keeping the results before it (after a stop)
//     [--part=1/8]           only a share of the pages (every eighth), to run in short parts
//     [--no-shots]           check only, write no images
//     [--port=8095]
//
// The export (the static demo site) is served by a tiny built-in server and visited in Chrome
// (playwright-core, channel 'chrome') as http://demo.medicalbeforeaftergallery.com:<port>/,
// mapped to 127.0.0.1, so nothing leaves the machine. One browser, one page at a time.
//
// For each page in src/data/demos.ts it checks that the gallery or embed renders, that a case
// window opens and closes (or, for an embed, that its own control responds), that there are no
// console errors and no failed requests, that images load and the page does not scroll sideways.
// Results go to src/data/demo-check.json; the /demo/ page lists only pages that passed. A run in
// parts (--only, --from, --part) reads that file again before each write and changes only the
// pages it has visited; pages that are no longer in demos.ts are dropped.
//
// Images (WebP, encoded by Chrome's canvas — no image library needed):
//   public/images/demos/<slug>.webp      800×450, one per page (the /demo/ cards)
//   public/images/features/<slug>.webp  1600×900, for the pages in FEATURE (home and features)
// (The feature video has its own capture: scripts/video/capture.mjs.)
// Only the demo export is ever captured: its photos are publishable. Never point this at the
// development site.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { serveStatic } from './lib/static-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, fallback = '') => {
  const hit = process.argv.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (!hit) return fallback;
  return hit.includes('=') ? hit.slice(hit.indexOf('=') + 1) : true;
};
const DEMO = path.resolve(String(arg('demo', process.env.DEMO_EXPORT || 'E:/Temp/mba-feature-pass/demo-site/out')));
const ONLY = String(arg('only', '')).split(',').filter(Boolean);
const [PART, PARTS] = String(arg('part', '1/1')).split('/').map(Number);
const SHOTS = !arg('no-shots', false);
const PORT = Number(arg('port', 8095));
const HOST = `demo.medicalbeforeaftergallery.com:${PORT}`;
const BASE = `http://${HOST}`;

const { demos, demoSlug } = await import(pathToFileURL(path.join(ROOT, 'src/data/demos.ts')).href);

const OUT_CARDS = path.join(ROOT, 'public/images/demos');
const OUT_FEATURES = path.join(ROOT, 'public/images/features');
const CHECK_FILE = path.join(ROOT, 'src/data/demo-check.json');

// What state each page is photographed in (default: the gallery in view).
const ACTION = {
  '/free/plain-case-window/': 'open',
  '/pro-demos/doctors/': 'details',
  '/pro-demos/subcategory-pills/': 'subcategories',
  '/pro-demos/window-cinema/': 'cinema-stage',
  '/pro-demos/window-comparison-desk/': 'open',
  '/pro-demos/window-case-story/': 'open',
  '/pro-demos/comparison-labels/': 'open',
  '/pro-demos/case-details-and-booking/': 'open',
  '/pro-demos/automatic-watermarks/': 'open',
  '/pro-demos/shareable-case-links/': 'open',
  '/pro-demos/progress-stages/': 'stage',
  '/pro-demos/story-mode-on-phones/': 'phone-open',
  '/pro-demos/case-viewer-zoom/': 'zoom',
  '/pro-demos/image-annotations/': 'annotated',
  '/pro-demos/compare-two-cases/': 'compare',
  '/pro-demos/find-by-area/': 'area',
  '/pro-demos/body-map-embed/': 'openmap',
  '/pro-demos/large-body-map/': 'openmap',
  '/pro-demos/live-map/': 'livemap',
  '/pro-demos/look-body-map-with-cases/': 'livemap',
  '/pro-demos/look-someone-like-you/': 'match',
  '/pro-demos/look-treatment-list/': 'index',
  '/pro-demos/someone-like-you/': 'match',
  '/pro-demos/open-row/': 'row',
  '/pro-demos/look-open-row/': 'row',
  '/pro-demos/treatment-index/': 'index',
  '/pro-demos/scroll-story/': 'story',
  '/pro-demos/help-me-choose/': 'guide',
  '/pro-demos/single-case-stages/': 'single-stage',
  '/pro-demos/sensitive-photos-notice/': 'notice',
  '/pro-demos/sensitive-content-notice/': 'notice',
};
// Pages also saved at 1600×900 for the home and features pages.
const FEATURE = new Set([
  '/free/', '/pro-demos/masonry-layout/', '/pro-demos/card-slider/', '/pro-demos/icon-chips/', '/pro-demos/window-cinema/',
  '/pro-demos/window-comparison-desk/', '/pro-demos/window-case-story/', '/pro-demos/progress-stages/',
  '/pro-demos/single-case-stages/', '/pro-demos/single-case-embed/', '/pro-demos/category-carousel/', '/pro-demos/doctors/',
  '/pro-demos/doctor-portfolios/', '/pro-demos/treatment-hub/',
  '/pro-demos/compare-two-cases/', '/pro-demos/find-by-area/', '/pro-demos/help-me-choose/',
  '/pro-demos/sensitive-photos-notice/', '/pro-demos/automatic-watermarks/',
  '/pro-demos/story-mode-on-phones/', '/pro-demos/card-extras/',
  '/pro-demos/image-annotations/', '/pro-demos/card-stacked/', // blog covers
  '/pro-demos/live-map/', '/pro-demos/someone-like-you/', '/pro-demos/flip-wall/', '/pro-demos/open-row/',
  '/pro-demos/scroll-story/', '/pro-demos/refined-grid/', '/pro-demos/treatment-index/', '/pro-demos/body-map-embed/',
]);
const DESKTOP = { viewport: { width: 1536, height: 864 }, deviceScaleFactor: 1.25 }; // = 1920×1080 pixels
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };

// ── In-page helpers (run inside the demo pages) ─────────────────────────────────────────────
const visibleCards = () => {
  const seen = new Set();
  document.querySelectorAll('.medbeafgallery-gallery-item, .mba-pro-mcard, .mba-pro-organise-treatment:not(.mba-pro-organise-ghost), .mba-pro-organise-profile, .mba-pro-index-row').forEach((e) => {
    const r = e.getBoundingClientRect();
    if (r.width > 40 && r.height > 40 && getComputedStyle(e).visibility !== 'hidden') seen.add(e);
  });
  return seen.size;
};
const openWindow = () => {
  const found = [...document.querySelectorAll('#medbeafgallery-modal, .mba-pro-mmodal, [role="dialog"]')].filter((d) => {
    const r = d.getBoundingClientRect();
    const s = getComputedStyle(d);
    return r.width > 200 && r.height > 200 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.5
      && d.getAttribute('aria-hidden') !== 'true' && !d.closest('[inert]') && !/consent|cookie/.test(d.id + d.className);
  });
  return found.length ? (found[0].id || String(found[0].className) || 'dialog') : '';
};
const rectOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };

async function settle(page, ms = 300) {
  await page.waitForLoadState('load');
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(ms);
}

async function brokenImages(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, innerHeight * 0.8);
    for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 60; y += step, n++) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  return page.evaluate(async () => {
    const imgs = [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return i.getAttribute('src') && r.width > 4 && r.height > 4; });
    await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.addEventListener('load', r); i.addEventListener('error', r); setTimeout(r, 3000); }))));
    // A lazy photo that has not started loading (an off-screen carousel slide) is not broken.
    return { count: imgs.length, broken: imgs.filter((i) => i.complete && !i.naturalWidth).map((i) => i.getAttribute('src')).slice(0, 4) };
  });
}

/** Opens a case from the first usable card; returns the clicked element's rectangle (or null). */
async function openCase(page) {
  const targets = [
    '.medbeafgallery-gallery-item .medbeafgallery-view-details', '.medbeafgallery-gallery-item .medbeafgallery-view-btn',
    '.mba-pro-caption-foot button', '.medbeafgallery-gallery-item button:has-text("View")', '.mba-pro-mcard .mba-pro-mcard-view',
    '.mba-pro-mcard button:has-text("View")', '.medbeafgallery-gallery-item', '.mba-pro-mcard',
  ];
  for (const sel of targets) {
    const all = page.locator(sel);
    const n = Math.min(await all.count(), 8);
    for (let i = 0; i < n; i++) {
      const el = all.nth(i);
      if (!(await el.isVisible().catch(() => false))) continue;
      await el.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(250);
      const rect = await el.evaluate(rectOf).catch(() => null);
      await el.click({ timeout: 3000 }).catch(() => {});
      // Open row: the case opens in its row, its window is one button further. A closed strip opens first.
      const row = page.locator('.mba-pro-openrow-view');
      if (await row.count()) { await page.waitForTimeout(700); await row.first().click({ timeout: 3000 }).catch(() => {}); }
      else if ((await page.locator('.mba-pro-strip').count()) && !(await page.evaluate(openWindow))) { await page.waitForTimeout(900); await el.click({ timeout: 3000, position: { x: 30, y: 60 } }).catch(() => {}); }
      const opened = await page.waitForFunction(openWindow, null, { timeout: 3000 }).then((h) => h.jsonValue()).catch(() => '');
      if (opened) return rect || { x: 0, y: 0, w: 0, h: 0 };
      break;
    }
  }
  return null;
}
async function closeCase(page) {
  await page.keyboard.press('Escape');
  return page.waitForFunction(`!(${openWindow.toString()})()`, null, { timeout: 4000 }).then(() => true).catch(() => false);
}
async function windowPhotosLoad(page) {
  await page.waitForTimeout(500);
  return page.evaluate(async () => {
    await new Promise((r) => setTimeout(r, 300));
    const root = [...document.querySelectorAll('#medbeafgallery-modal.active, .mba-pro-mmodal, [role="dialog"]')]
      .filter((d) => d.getBoundingClientRect().width > 200 && getComputedStyle(d).visibility !== 'hidden')[0];
    const imgs = root ? [...root.querySelectorAll('img')].filter((i) => i.getAttribute('src') && i.getBoundingClientRect().width > 20) : [];
    await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => { i.addEventListener('load', r); i.addEventListener('error', r); setTimeout(r, 3000); }))));
    return { n: imgs.length, broken: imgs.filter((i) => i.complete && !i.naturalWidth).length };
  });
}

/** A picture of the screen, without the focus ring that opening a window leaves on its close button. */
async function shoot(page) {
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.waitForTimeout(250);
  return page.screenshot({ type: 'png' });
}

/** Scrolls the page's main gallery or embed to the top of the viewport. */
async function scrollToMain(page) {
  // The demo site's own frame (header, previous and next demo) is not part of the picture; its room stays.
  await page.addStyleTag({ content: '.mba-demo-bar, .mba-demo-strip, .mba-demo-pager, .mba-demo-cta, .mba-demo-foot { visibility: hidden !important; } .mba-demo-code, .mba-demo-code ~ h2, .mba-demo-code ~ h3 { visibility: hidden !important; }' });
  await page.evaluate(() => {
    const el = document.querySelector('.mba-pro-discovery-inline, .medbeafgallery-container, .mba-pro-sstory, .mba-pro-scase, .mba-pro-carousel-wrap, .mba-pro-carousel, .splide, .mba-pro-discovery-standalone, .mba-pro-discovery-map, .mba-pro-discovery-region');
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY - 28;
    scrollTo(0, Math.max(0, top));
  });
  await page.waitForTimeout(700);
}

// ── Image encoding in Chrome (canvas → WebP) ────────────────────────────────────────────────
let encoder = null;
async function encode(png, width, height, { mode = 'cover', quality = 0.82, type = 'image/webp' } = {}) {
  return Buffer.from(await encoder.evaluate(async ({ b64, width, height, mode, quality, type }) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode();
    // Halve step by step for a clean downscale.
    let src = img, sw = img.naturalWidth, sh = img.naturalHeight;
    const targetW = mode === 'phone' ? Math.round(height * 0.92 * sw / sh) : width;
    while (sw / 2 >= targetW) {
      const c = document.createElement('canvas');
      c.width = Math.round(sw / 2); c.height = Math.round(sh / 2);
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height);
      src = c; sw = c.width; sh = c.height;
    }
    const out = document.createElement('canvas');
    out.width = width; out.height = height;
    const ctx = out.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    if (mode === 'phone') {
      // A phone screenshot, centred on a soft background, with rounded corners.
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, '#eef4ff'); g.addColorStop(1, '#f3fbf8');
      ctx.fillStyle = g; ctx.fillRect(0, 0, width, height);
      const h = Math.round(height * 0.92), w = Math.round(h * sw / sh);
      const x = Math.round((width - w) / 2), y = Math.round((height - h) / 2), r = Math.round(w * 0.07);
      ctx.save();
      ctx.shadowColor = 'rgba(15,27,51,0.22)'; ctx.shadowBlur = Math.round(height * 0.04); ctx.shadowOffsetY = Math.round(height * 0.012);
      ctx.beginPath(); ctx.roundRect(x - 6, y - 6, w + 12, h + 12, r + 6); ctx.fillStyle = '#0f1b33'; ctx.fill();
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); ctx.drawImage(src, x, y, w, h); ctx.restore();
    } else {
      const scale = Math.max(width / sw, height / sh);
      const dw = sw * scale, dh = sh * scale;
      ctx.drawImage(src, (width - dw) / 2, 0, dw, dh); // keep the top of the shot
    }
    return out.toDataURL(type, quality).split(',')[1];
  }, { b64: png.toString('base64'), width, height, mode, quality, type }), 'base64');
}

// ── Main ────────────────────────────────────────────────────────────────────────────────────
const pages = demos
  .filter((d) => !ONLY.length || ONLY.some((o) => d.path.includes(o)))
  .filter((d, i, all) => { const from = String(arg('from', '')); return !from || i >= all.findIndex((x) => x.path === from); })
  .filter((d, i) => i % PARTS === PART - 1);
if (!fs.existsSync(path.join(DEMO, 'index.html'))) {
  console.error(`No demo export at ${DEMO} (pass --demo=<folder>)`);
  process.exit(2);
}
for (const d of demos) {
  if (!fs.existsSync(path.join(DEMO, d.path, 'index.html'))) console.warn(`warning: ${d.path} is not in the export`);
}
if (SHOTS) for (const dir of [OUT_CARDS, OUT_FEATURES]) fs.mkdirSync(dir, { recursive: true });

const server = await serveStatic(DEMO, PORT);
// A fresh browser every few pages: a long run needs less memory, and a hung browser costs one page.
const RESTART_EVERY = 12;
let browser = null;
async function freshBrowser() {
  if (browser) await Promise.race([browser.close().catch(() => {}), new Promise((r) => setTimeout(r, 10000))]);
  browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: [`--host-resolver-rules=MAP demo.medicalbeforeaftergallery.com 127.0.0.1`, '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable'],
  });
  encoder = await (await browser.newContext()).newPage();
}
await freshBrowser();

const FROM = String(arg('from', ''));
const PARTIAL = ONLY.length > 0 || Boolean(FROM) || PARTS > 1;
const results = {}; // This run's own.
let totalChecks = 0;

/** The results of all pages so far, in the order of demos.ts: the file's (in a run in parts), then this run's own. */
function allResults() {
  const before = PARTIAL && fs.existsSync(CHECK_FILE) ? JSON.parse(fs.readFileSync(CHECK_FILE, 'utf8')).pages : {};
  return Object.fromEntries(demos.map((d) => [d.path, results[d.path] || before[d.path]]).filter(([, r]) => r));
}
function save() {
  const pages = allResults();
  const list = Object.values(pages);
  // Written beside and renamed: a stopped run never leaves half a file.
  fs.writeFileSync(CHECK_FILE + '.new', JSON.stringify({
    checked: new Date().toISOString().slice(0, 10),
    export: path.basename(path.dirname(DEMO)) + '/' + path.basename(DEMO),
    note: 'Written by scripts/capture-demo-shots.mjs. A page with ok:false is left off /demo/.',
    passed: list.filter((r) => r.ok).length,
    total: list.length,
    pages,
  }, null, 2) + '\n');
  fs.renameSync(CHECK_FILE + '.new', CHECK_FILE);
}

let done = 0;
for (const demo of pages) {
  if (done && done % RESTART_EVERY === 0) await freshBrowser();
  done++;
  const slug = demoSlug(demo.path);
  const action = ACTION[demo.path] || 'view';
  const notice = action === 'notice';
  const kind = /scroll-story/.test(demo.path) ? 'story' : /single-case|photos-only|privacy-covers/.test(demo.path) ? 'single' : /category-carousel/.test(demo.path) ? 'carousel' : /body-map-embed/.test(demo.path) ? 'map' : 'gallery';
  const problems = [];
  const notes = [];
  const ok = (what, pass, detail = '') => { totalChecks++; if (!pass) problems.push(detail ? `${what} (${detail})` : what); return pass; };
  // Worth knowing, but the demo still works: recorded, not a reason to leave the page off.
  const warn = (what, pass, detail = '') => { totalChecks++; if (!pass) notes.push(detail ? `${what} (${detail})` : what); return pass; };

  const context = await browser.newContext(DESKTOP);
  if (!notice) await context.addInitScript(() => { try { localStorage.setItem('mbaGalleryConsent', '1'); } catch { /* about:blank */ } });
  const page = await context.newPage();
  const log = { console: [], failed: [], foreign: [] };
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    // The browser asks for /favicon.ico by itself; the export has none. Not the page's request.
    if (/\/favicon\.ico$/.test((m.location() || {}).url || '')) { log.favicon = true; return; }
    log.console.push(m.text().slice(0, 160));
  });
  page.on('pageerror', (e) => log.console.push('exception: ' + String(e).slice(0, 160)));
  page.on('requestfailed', (r) => { const f = r.failure(); if (!(f && /ERR_ABORTED/.test(f.errorText))) log.failed.push(`${r.url()} ${f ? f.errorText : ''}`); });
  page.on('response', (r) => { if (r.status() >= 400 && !/\/favicon\.ico$/.test(r.url())) log.failed.push(`${r.status()} ${r.url()}`); });
  page.on('request', (r) => { const u = r.url(); if (!/^(data|blob|about):/.test(u) && new URL(u).host !== HOST) log.foreign.push(u); });

  let png = null;
  // A page that hangs is a failed page, not a stalled run.
  let hung = false;
  const watchdog = setTimeout(() => { hung = true; browser.close().catch(() => {}); }, 150000);
  try {
    const response = await page.goto(BASE + demo.path, { waitUntil: 'load' });
    ok('status 200', response && response.status() === 200, String(response && response.status()));
    await settle(page);

    // Notice pages: the notice shows first, and is the screenshot.
    if (notice) {
      await scrollToMain(page);
      const state = await page.evaluate(() => {
        const o = document.querySelector('#medbeafgallery-consent-overlay');
        return { overlay: !!o && getComputedStyle(o).display !== 'none', blurred: document.documentElement.classList.contains('mba-pro-sensitive') ? document.querySelectorAll('.mba-pro-veil').length : 0 };
      });
      ok('the notice covers the photos', state.overlay || state.blurred > 0, JSON.stringify(state));
      await page.waitForTimeout(600);
      const btn = page.locator('#medbeafgallery-consent-accept:visible, .mba-pro-veil button:visible').first();
      png = await shoot(page);
      await page.locator('#medbeafgallery-consent-accept, .mba-pro-sensitive-bar button').first().click();
      await page.waitForTimeout(600);
      ok('the notice goes away', await page.evaluate(() => {
        const o = document.querySelector('#medbeafgallery-consent-overlay');
        return (!o || getComputedStyle(o).display === 'none' || !o.getBoundingClientRect().height) && !document.documentElement.classList.contains('mba-pro-sensitive');
      }));
    }

    // It renders.
    const largeMap = /large-body-map/.test(demo.path);
    if (kind === 'gallery') {
      if (largeMap) {
        // The large map stands alone until an area is chosen and its cases are asked for.
        await page.locator('.mba-pro-map-large .mba-pro-discovery-region-choice[data-area="nose"]:visible').first().click();
        await page.locator('.mba-pro-map-large .mba-pro-discovery-cta:visible').first().click();
        await page.waitForTimeout(1200);
      }
      await page.waitForFunction(`(${visibleCards.toString()})() > 0`, null, { timeout: 10000 }).catch(() => {});
      ok('cards render', (await page.evaluate(visibleCards)) > 0);
    } else if (kind === 'carousel') {
      ok('slides render', (await page.locator('.splide__slide').count()) > 1);
    } else if (kind === 'single') {
      ok('the single case renders', (await page.locator('.mba-pro-scase-stage').count()) > 0);
    } else if (kind === 'story') {
      ok('the story is pinned', await page.evaluate(() => document.querySelector('.mba-pro-sstory').classList.contains('is-live')));
    } else if (kind === 'map') {
      await page.waitForSelector('.mba-pro-discovery-region', { timeout: 8000 }).catch(() => {});
      ok('the map renders', (await page.locator('.mba-pro-discovery-region').count()) > 3);
    }
    const scroll = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: document.documentElement.clientWidth }));
    warn('no sideways scroll at 1536 px', scroll.w <= scroll.v, `page is ${scroll.w - scroll.v}px wider than the window`);
    const images = await brokenImages(page);
    ok('images load', !images.broken.length && (images.count > 0 || kind === 'map' || /treatment-(index|list)/.test(demo.path)), `${images.count} images; broken ${images.broken.join(', ')}`);

    // It works: a case window opens and closes, or the embed's control responds.
    if (kind === 'gallery') {
      if (/treatment-(hub|index|list)/.test(demo.path)) {
        await (/hub/.test(demo.path) ? page.locator('.mba-pro-organise-treatment').first().locator('button, a').first() : page.locator('.mba-pro-index-row').first()).click().catch(() => {});
        await page.waitForSelector('.medbeafgallery-gallery-item', { state: 'visible', timeout: 6000 }).catch(() => {});
        ok('a treatment shows its cases', (await page.locator('.medbeafgallery-gallery-item:visible').count()) > 0);
      }
      const clicked = await openCase(page);
      if (ok('a case window opens', !!clicked)) {
        const photos = await windowPhotosLoad(page);
        ok('the window photos load', photos.n > 0 && !photos.broken, JSON.stringify(photos));
        if (!png && action === 'open' && SHOTS) {
          await page.waitForTimeout(700);
          png = await shoot(page);
        }
        ok('the case window closes', await closeCase(page));
      }
      if (largeMap || /treatment-(hub|index|list)/.test(demo.path)) {
        // Back to the page's first view for the screenshot.
        await page.goto(BASE + demo.path, { waitUntil: 'load' });
        await settle(page);
      }
    } else if (kind === 'carousel') {
      const card = page.locator('.splide__slide.is-visible .mba-carousel-card').first();
      await card.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      const box = await card.boundingBox();
      if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 3);
      const opened = await page.waitForFunction(openWindow, null, { timeout: 6000 }).then(() => true).catch(() => false);
      if (ok('a slide opens the case window', opened)) ok('the case window closes', await closeCase(page));
    } else if (kind === 'single') {
      const before = page.locator('.mba-pro-scase-mode[data-mode="before"]').first();
      await before.scrollIntoViewIfNeeded();
      await before.click();
      await page.waitForTimeout(400);
      ok('the Before button switches the view', (await page.locator('.mba-pro-scase-viewer').first().getAttribute('data-mode')) === 'before');
      await page.locator('.mba-pro-scase-mode[data-mode="slider"]').first().click();
      await page.waitForTimeout(400);
      const handle = page.locator('.mba-pro-scase-handle').first();
      await handle.focus();
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(200);
      ok('the slider moves with the keyboard', Number(await handle.getAttribute('aria-valuenow')) !== 50);
      await page.keyboard.press('ArrowLeft');
      await page.keyboard.press('ArrowLeft');
    } else if (kind === 'story') {
      const at = (q) => page.evaluate(async (k) => { const r = document.querySelector('.mba-pro-sstory'); scrollTo(0, r.getBoundingClientRect().top + scrollY + (r.offsetHeight - innerHeight) * k); await new Promise((x) => setTimeout(x, 500)); return document.querySelector('.mba-pro-sstory-number').textContent; }, q);
      const first = await at(0); const last = await at(1);
      ok('it counts the months', first === '0' && Number(last) > 3, `${first} to ${last}`);
    } else if (kind === 'map') {
      await page.locator('.mba-pro-discovery-region-choice:visible').first().click();
      await page.waitForTimeout(500);
      ok('an area shows its newest results', (await page.locator('.mba-pro-discovery-pair:visible').count()) > 0);
      await page.locator('.mba-pro-discovery-cta').first().click();
      await page.waitForTimeout(1500);
      ok('its cases open under the map', (await page.locator('.mba-pro-map-cases .medbeafgallery-gallery-item:visible').count()) > 0 && /body-map-embed/.test(page.url()), page.url());
      await page.goto(BASE + demo.path, { waitUntil: 'load' });
      await settle(page);
    }

    // The screenshot, in the page's own state.
    if (SHOTS && !png) {
      if (action === 'stage') {
        // The hair transplant case has four dated stages.
        const card = page.locator('.medbeafgallery-gallery-item', { hasText: 'FUE Hair Transplant' }).first();
        await card.scrollIntoViewIfNeeded().catch(() => {});
        await page.waitForTimeout(400);
        const link = card.locator('.mba-pro-caption-foot button, .medbeafgallery-view-details, button:has-text("View"), a:has-text("View")').first();
        await ((await link.count()) ? link : card).click().catch(() => {});
        ok('a case with stages opens', await page.waitForFunction(openWindow, null, { timeout: 5000 }).then(() => true).catch(() => false));
        await page.waitForSelector('.mba-pro-stages-item', { state: 'visible', timeout: 6000 }).catch(() => {});
        const item = page.locator('.mba-pro-stages-item', { hasText: '3 months' }).first();
        await item.click().catch(() => {});
        await page.waitForTimeout(1200);
        png = await shoot(page);
        await closeCase(page);
      } else if (action === 'cinema-stage') {
        // The hair transplant case in Cinema, at one of its dated stages.
        await page.evaluate(() => { const c = galleryData.find((x) => /FUE Hair/.test(x.title)); window.openModal(c.id); });
        ok('a case with stages opens', await page.waitForFunction(openWindow, null, { timeout: 5000 }).then(() => true).catch(() => false));
        const stops = page.locator('.mba-pro-viewer-timeline-stop');
        await stops.first().waitFor({ state: 'visible', timeout: 6000 }).catch(() => {});
        ok('Cinema shows the progress timeline', (await stops.count()) > 2);
        await stops.nth(2).click().catch(() => {});
        await page.mouse.move(1500, 850);
        await page.waitForTimeout(1200);
        png = await shoot(page);
        await closeCase(page);
      } else if (action === 'zoom') {
        // The rose tattoo: its fine lines are in the middle of the photo.
        await page.evaluate(() => window.openModal(galleryData.find((x) => /Rose Tattoo/.test(x.title)).id));
        ok('the case to zoom in on opens', await page.waitForFunction(openWindow, null, { timeout: 5000 }).then(() => true).catch(() => false));
        await page.waitForTimeout(900);
        await page.locator('[role="dialog"] button:visible, .mba-pro-mmodal button:visible').filter({ hasText: /^\W*Before\W*$/i }).first().click();
        await page.waitForTimeout(500);
        const zoom = page.locator('[aria-label="Zoom in"]:visible, .mba-pro-mmodal-zoom-in:visible').first();
        for (let i = 0; i < 3; i++) await zoom.click().catch(() => {});
        await page.waitForTimeout(800);
        png = await shoot(page);
        await closeCase(page);
      } else if (action === 'details') {
        // Full screen keeps the doctor's card in the details.
        await openCase(page);
        await page.waitForTimeout(600);
        await page.locator('.mba-pro-viewer [aria-controls="mba-pro-viewer-details"]:visible').first().click();
        await page.waitForTimeout(900);
        ok('the details show the doctor', await page.locator('#mba-pro-viewer-details', { hasText: 'Dr.' }).isVisible());
        png = await shoot(page);
        await page.keyboard.press('Escape');
        await closeCase(page);
      } else if (action === 'subcategories') {
        await page.locator('.medbeafgallery-carousel-item:visible, .mba-pro-catnav button:visible', { hasText: 'Botox' }).first().click();
        await page.waitForTimeout(1000);
        await scrollToMain(page);
        ok('the subcategories show', await page.evaluate(() => [...document.querySelectorAll('button, a')].some((e) => /^\s*Lip fillers/.test(e.textContent) && e.checkVisibility())));
        await page.mouse.move(2, 2);
        png = await shoot(page);
      } else if (action === 'annotated') {
        const opened = await page.evaluate(() => {
          const list = typeof galleryData !== 'undefined' ? galleryData : [];
          const c = list.find((x) => /nose/i.test(x.title) && JSON.stringify(x).includes('annotation')) || list.find((x) => /Advanced Nose/.test(x.title));
          if (c) window.openModal(c.id);
          return !!c;
        });
        ok('the annotated case opens', opened);
        await page.waitForTimeout(1500);
        png = await shoot(page);
        await closeCase(page);
      } else if (action === 'compare') {
        await scrollToMain(page);
        const boxes = page.locator('.medbeafgallery-gallery-item input[type="checkbox"]');
        await boxes.nth(0).scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await page.evaluate(() => { const b = document.querySelectorAll('.medbeafgallery-gallery-item input[type="checkbox"]'); b[0].click(); b[1].click(); });
        await page.waitForTimeout(500);
        const btn = page.locator('button:visible', { hasText: /^Compare/ }).last();
        await btn.click();
        const opened = await page.waitForFunction(openWindow, null, { timeout: 5000 }).then(() => true).catch(() => false);
        ok('the comparison opens', opened);
        await page.waitForTimeout(900);
        png = await shoot(page);
        ok('the comparison closes', await closeCase(page));
      } else if (action === 'openmap') {
        await scrollToMain(page);
        await page.locator('.mba-pro-discovery-region-choice[data-area="skin"]:visible').first().click();
        await page.mouse.move(2, 2);
        await page.waitForTimeout(900);
        png = await shoot(page);
      } else if (action === 'livemap') {
        await page.goto(BASE + demo.path, { waitUntil: 'load' });
        await settle(page, 900);
        await scrollToMain(page);
        const region = page.locator('.mba-pro-live .mba-pro-discovery-region[data-area="skin"]');
        await region.hover({ force: true, position: { x: 60, y: 60 } }).catch(() => {});
        await page.waitForTimeout(1400);
        ok('pointing at an area changes the results', /mbarea=/.test(page.url()), page.url());
        png = await shoot(page);
      } else if (action === 'match') {
        await page.goto(BASE + demo.path, { waitUntil: 'load' });
        await settle(page, 900);
        await scrollToMain(page);
        await page.locator('.mba-pro-match .is-pair button').first().click();
        await page.locator('.mba-pro-match .is-ages button').nth(1).click();
        await page.locator('.mba-pro-match .is-chips button', { hasText: 'Skin tone' }).click();
        await page.waitForTimeout(1200);
        ok('the closest case is marked', (await page.locator('.mba-pro-match-badge:visible').count()) === 1);
        await page.evaluate(() => document.activeElement && document.activeElement.blur());
        await page.mouse.move(2, 2);
        await page.waitForTimeout(500);
        png = await shoot(page);
      } else if (action === 'row') {
        await page.goto(BASE + demo.path, { waitUntil: 'load' });
        await settle(page, 900);
        await scrollToMain(page);
        await page.locator('.mba-pro-tile').nth(2).click();
        await page.waitForTimeout(1400);
        ok('a case opens in its row', (await page.locator('.mba-pro-openrow.is-open').count()) === 1);
        await page.evaluate(() => document.activeElement && document.activeElement.blur());
        await page.mouse.move(2, 2);
        await scrollToMain(page);
        png = await shoot(page);
      } else if (action === 'index') {
        await scrollToMain(page);
        await page.locator('.mba-pro-index-row').nth(1).hover();
        await page.waitForTimeout(800);
        png = await shoot(page);
      } else if (action === 'story') {
        await page.evaluate(() => { const r = document.querySelector('.mba-pro-sstory'); scrollTo(0, r.getBoundingClientRect().top + scrollY + (r.offsetHeight - innerHeight) * 0.7); });
        await page.waitForTimeout(900);
        png = await shoot(page);
      } else if (action === 'area' || action === 'guide') {
        await scrollToMain(page);
        const btn = page.locator('.mba-pro-discovery-button:visible').first();
        await btn.click();
        await page.waitForTimeout(1000);
        ok(action === 'area' ? 'the map opens' : 'the guided search opens', !!(await page.evaluate(openWindow)));
        if (action === 'area') {
          await page.locator('.mba-pro-discovery-overlay .mba-pro-discovery-region-choice[data-area="skin"]:visible').first().click();
          await page.waitForTimeout(900);
        }
        png = await shoot(page);
        await closeCase(page);
      } else if (action === 'single-stage') {
        await scrollToMain(page);
        const button = page.locator('[class*="scase"] button:visible', { hasText: '3 months' }).first();
        await button.scrollIntoViewIfNeeded();
        await page.evaluate(() => {
          const el = document.querySelector('.mba-pro-scase');
          if (el) scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - 28));
        });
        await page.waitForTimeout(400);
        await button.click();
        await page.waitForTimeout(1000);
        ok('a stage photo fills the photo area', await page.evaluate(() => [...document.querySelectorAll('.mba-pro-scase img')].some((i) => i.getBoundingClientRect().width > 250 && i.naturalWidth > 0)));
        png = await shoot(page);
      } else if (action !== 'phone-open') {
        // Closing the window gave the focus back to the card that opened it: no focus ring or hover in the picture.
        await page.evaluate(() => document.activeElement && document.activeElement.blur());
        await page.mouse.move(2, 2);
        await scrollToMain(page);
        await page.waitForTimeout(350);
        png = await shoot(page);
      }
    }

    ok('no console errors', !log.console.length, log.console.slice(0, 2).join(' | '));
    ok('no failed requests', !log.failed.length, log.failed.slice(0, 3).join(' | '));
    ok('no request to another host', !log.foreign.length, log.foreign.slice(0, 2).join(' | '));
  } catch (e) {
    ok(hung ? 'finished within 150 s' : 'ran without an error', false, String(e).slice(0, 200));
  }
  clearTimeout(watchdog);
  if (hung || !browser.isConnected()) await freshBrowser();
  else await context.close();

  // Story mode is a phone feature: photograph it on a phone.
  if (SHOTS && action === 'phone-open') {
    const phone = await browser.newContext(PHONE);
    await phone.addInitScript(() => { try { localStorage.setItem('mbaGalleryConsent', '1'); } catch { /* about:blank */ } });
    const p = await phone.newPage();
    try {
      await p.goto(BASE + demo.path, { waitUntil: 'load' });
      await settle(p);
      const clicked = await openCase(p);
      ok('the phone Story window opens', !!clicked);
      await p.waitForTimeout(1200);
      png = await shoot(p);
      await closeCase(p);
    } catch (e) {
      ok('phone capture ran', false, String(e).slice(0, 200));
    }
    await phone.close();
  }

  if (SHOTS && png) {
    const mode = action === 'phone-open' ? 'phone' : 'cover';
    fs.writeFileSync(path.join(OUT_CARDS, `${slug}.webp`), await encode(png, 800, 450, { mode }));
    if (FEATURE.has(demo.path)) fs.writeFileSync(path.join(OUT_FEATURES, `${slug}.webp`), await encode(png, 1600, 900, { mode, quality: 0.8 }));
  } else if (SHOTS) {
    problems.push('no screenshot');
  }

  if (log.favicon) notes.push('the export has no /favicon.ico (the browser asks for it)');
  results[demo.path] = { ok: problems.length === 0, problems, notes };
  save();
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${demo.path}${problems.length ? ' — ' + problems.join('; ') : ''}${notes.length ? ' [note: ' + notes.join('; ') + ']' : ''}`);
}

await browser.close();
server.close();
const passed = Object.values(results).filter((r) => r.ok).length;
const all = Object.values(allResults());
console.log(`\n${passed}/${Object.keys(results).length} pages work; ${totalChecks} checks this run. In the file: ${all.filter((r) => r.ok).length}/${all.length}, ${demos.length} in demos.ts`);
process.exit(passed === Object.keys(results).length ? 0 : 1);

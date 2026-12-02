import fs from 'node:fs';
import path from 'node:path';
import { launchPlaywrightBrowser, startPreviewServer, waitForServer } from './shared/previewServer.mjs';

const BASE_URL = 'http://127.0.0.1:4321';
const VIEWPORTS = [
  { name: '360x640', width: 360, height: 640 },
  { name: '375x667', width: 375, height: 667 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 }
];

async function inspectViewport(browser, route, vp) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    hasTouch: true,
    isMobile: true
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('/api/google-reviews')) {
      errors.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = img.onerror = r; })
      )
    );
  });

  const audit = await page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth;

    const smallTargets = [];
    for (const el of document.querySelectorAll('a, button, summary, input, select')) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < 44 || r.width < 44) {
        smallTargets.push({
          tag: el.tagName.toLowerCase(),
          text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 32),
          w: Math.round(r.width),
          h: Math.round(r.height)
        });
      }
    }

    const smallInputs = [];
    for (const inp of document.querySelectorAll('input, select, textarea')) {
      const st = getComputedStyle(inp);
      if (st.display === 'none') continue;
      const fs = parseFloat(st.fontSize || '16');
      if (fs < 16) smallInputs.push({ name: inp.getAttribute('name') || inp.tagName, fontSize: fs });
    }

    const brokenImgs = [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);

    const floatBtn = document.querySelector('.zap-flutuante')?.getBoundingClientRect();
    const overlapsWithFloat = [];
    if (floatBtn) {
      for (const el of document.querySelectorAll('.hero__fatos li, .hero__acoes a, .bio-link, .rodape__base a')) {
        const r = el.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= vh && r.right > floatBtn.left && r.left < floatBtn.right && r.bottom > floatBtn.top && r.top < floatBtn.bottom) {
          overlapsWithFloat.push((el.innerText || '').trim().slice(0, 36));
        }
      }
    }

    const tableOverflow = [...document.querySelectorAll('.tabela-wrap')].some(
      (w) => w.scrollWidth > w.clientWidth + 2
    );

    const clippedRight = [];
    for (const el of document.querySelectorAll('h1, h2, h3, .hero__fatos li, .nap-bar p, .nap-bar a')) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1) clippedRight.push({ text: (el.innerText || '').trim().slice(0, 30), right: Math.round(r.right), vw });
    }

    return {
      vw,
      vh,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflowX,
      smallTargets,
      smallInputs,
      brokenImgs,
      overlapsWithFloat,
      tableOverflow,
      clippedRight
    };
  });

  if (vp.name === '390x844') {
    const outDir = path.resolve('.visual-audit/mobile-check');
    fs.mkdirSync(outDir, { recursive: true });
    const slug = route === '/' ? 'home' : 'linkbio';
    await page.screenshot({ path: path.join(outDir, `${slug}-390-top.png`), fullPage: false });
    await page.screenshot({ path: path.join(outDir, `${slug}-390-full.png`), fullPage: true });
  }

  // Test interactive mobile flows on 390x844
  let interactiveOk = true;
  if (vp.name === '390x844' && route === '/') {
    await page.click('#abrir');
    const menuOpen = await page.evaluate(() => document.getElementById('topo')?.classList.contains('is-aberto'));
    await page.click('#abrir');
    await page.locator('#depoimentos').scrollIntoViewIfNeeded();
    const firstCard = page.locator('#depoimentos .review-card').first();
    await firstCard.click({ force: true });
    const modalOpen = await page.evaluate(() => document.getElementById('reviewLightbox')?.classList.contains('active'));
    await page.click('#reviewLightboxClose');
    interactiveOk = Boolean(menuOpen && modalOpen);
  }

  await ctx.close();
  return { route, viewport: vp.name, errors, interactiveOk, ...audit };
}

async function run() {
  const server = startPreviewServer('127.0.0.1', '4321');

  try {
    await waitForServer(BASE_URL);
    const browser = await launchPlaywrightBrowser();

    const report = [];
    try {
      for (const route of ['/', '/linkbio']) {
        for (const vp of VIEWPORTS) {
          report.push(await inspectViewport(browser, route, vp));
        }
      }
    } finally {
      await browser.close();
    }
    console.log(JSON.stringify(report, null, 2));
  } finally {
    server.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

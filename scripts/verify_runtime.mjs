import { execFileSync } from 'node:child_process';
import { launchPlaywrightBrowser, startPreviewServer, waitForServer } from './shared/previewServer.mjs';

const BASE_URL = 'http://127.0.0.1:4321';

async function verifyRuntime() {
  const server = startPreviewServer('127.0.0.1', '4321');

  try {
    await waitForServer(BASE_URL);
    execFileSync(
      'node',
      ['scripts/audit_visual_legibility.mjs', `--url=${BASE_URL}`, '--routes=/,/linkbio'],
      { stdio: 'inherit' }
    );

    const browser = await launchPlaywrightBrowser();
    try {
      for (const route of ['/', '/linkbio']) {
        const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        const page = await ctx.newPage();
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('response', (res) => {
          if (res.status() >= 400 && !res.url().includes('/api/google-reviews')) {
            errors.push(`HTTP ${res.status()} em ${res.url()}`);
          }
        });

        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
        const lenisBoot = await page.evaluate(() => ({
          cls: document.documentElement.classList.contains('lenis'),
          respectReduced: window.__lenis?.options?.respectReducedMotion,
          smoothWheel: window.__lenis?.options?.smoothWheel
        }));
        if (!lenisBoot.cls || lenisBoot.respectReduced !== false || !lenisBoot.smoothWheel) {
          throw new Error(`Lenis boot falhou em ${route}: ${JSON.stringify(lenisBoot)}`);
        }

        await page.mouse.wheel(0, 640);
        await page.waitForTimeout(80);
        const midState = await page.evaluate(() => ({
          yMid: window.scrollY,
          isSmooth: Boolean(window.__lenis && window.__lenis.isSmooth)
        }));
        await page.waitForTimeout(950);
        const yEnd = await page.evaluate(() => window.scrollY);
        if (!midState.isSmooth || !(midState.yMid > 0 && yEnd > midState.yMid)) {
          throw new Error(`Scroll suave Lenis não avançou progressivamente em ${route}: ${JSON.stringify({ ...midState, yEnd })}`);
        }

        const rowCount = await page.locator('.marquee-row:visible').count();
        const expectedRows = route === '/' ? 2 : 1;
        if (rowCount !== expectedRows) {
          throw new Error(`Marquee esperado ${expectedRows} fileiras em ${route}, encontrado ${rowCount}`);
        }

        const snowCount = await page.locator('#natalNeveLayer .natal-floco').count();
        if (snowCount < 15) {
          throw new Error(`Neve e doces natalinos insuficientes em ${route}: ${snowCount}`);
        }
        await page.setViewportSize({ width: 390, height: 844 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        if (overflow) throw new Error(`Overflow horizontal mobile detectado em ${route}`);
        if (errors.length) throw new Error(`Erros runtime em ${route}: ${errors.join('; ')}`);

        console.log(`✅ Runtime Playwright OK [${route}]: isSmooth=${midState.isSmooth}, yMid=${Math.round(midState.yMid)}, yEnd=${Math.round(yEnd)}, rows=${rowCount}, snow=${snowCount}`);
        await ctx.close();
      }
    } finally {
      await browser.close();
    }
  } finally {
    server.kill('SIGTERM');
  }
}

verifyRuntime().catch((err) => {
  console.error(err);
  process.exit(1);
});

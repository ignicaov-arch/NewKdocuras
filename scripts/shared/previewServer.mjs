import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

/** Aguarda servidor HTTP de preview responder OK dentro do tempo limite. */
export async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  let lastReason = 'unreachable';
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
      lastReason = `HTTP ${res.status}`;
    } catch (err) {
      lastReason = err instanceof Error ? err.message : String(err);
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Preview server timeout (${lastReason})`);
}

/** Inicia Astro preview no host/porta locais. */
export function startPreviewServer(host = '127.0.0.1', port = '4321') {
  const astroBin = process.platform === 'win32' ? 'node_modules\\.bin\\astro.cmd' : 'astro';
  return spawn(astroBin, ['preview', '--host', host, '--port', port], {
    stdio: 'ignore',
    shell: process.platform === 'win32'
  });
}

/** Lança Chromium/Edge/Chrome headless disponível para auditoria Playwright. */
export async function launchPlaywrightBrowser() {
  const errors = [];
  for (const opt of [{ headless: true }, { headless: true, channel: 'msedge' }, { headless: true, channel: 'chrome' }]) {
    try {
      return await chromium.launch(opt);
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
    }
  }
  throw new Error(`Playwright browser not found: ${errors.join(' | ')}`);
}

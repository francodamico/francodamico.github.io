/**
 * Genera los PDF del currículum (español e inglés) a partir de la página /curriculum
 * y la imagen para redes sociales (og.png) a partir de la página /og.
 * Usa Google Chrome instalado en la computadora (o en GitHub Actions).
 *
 *   npm run build   → primero compila el sitio
 *   npm run cv      → después genera los PDF en dist/cv y public/cv
 */
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, copyFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright-core';

const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const dist = join(root, 'dist');
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');

if (!existsSync(join(dist, 'index.html'))) {
  console.error('Primero ejecutá "npm run build".');
  process.exit(1);
}

const chromeCandidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const executablePath = chromeCandidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error('No encontré Google Chrome. Instalalo o indicá su ruta en la variable CHROME_PATH.');
  process.exit(1);
}

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf' };
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.startsWith(base)) path = '/' + path.slice(base.length);
  let file = normalize(join(dist, path));
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ executablePath });
try {
  const page = await browser.newPage();
  mkdirSync(join(dist, 'cv'), { recursive: true });
  mkdirSync(join(root, 'public', 'cv'), { recursive: true });
  for (const [lang, slug] of [['es', 'curriculum'], ['en', 'resume']]) {
    await page.goto(`${origin}${base}${lang}/${slug}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const out = join(dist, 'cv', `Franco-Damico-CV-${lang.toUpperCase()}.pdf`);
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    copyFileSync(out, join(root, 'public', 'cv', `Franco-Damico-CV-${lang.toUpperCase()}.pdf`));
    console.log(`✓ CV ${lang.toUpperCase()} generado`);
  }

  // Imagen para compartir en redes (vista previa de enlaces).
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto(`${origin}${base}og/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(dist, 'og.png') });
  console.log('✓ Imagen para redes generada');
} finally {
  await browser.close();
  server.close();
}

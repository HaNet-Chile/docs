// Arma el PDF de la "Guía técnica para la administración" imprimiendo sus
// páginas del sitio ya construido (npm run build) y uniéndolas con pdfunite.
//   node guias/tecnica.mjs  →  public/guias/hanet-guia-tecnica-administracion.pdf
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = createRequire('/usr/lib/node_modules/')('playwright'); }

const PAGES = ['liceos/administracion/', 'liceos/administracion/personas/', 'liceos/administracion/ano-escolar/', 'liceos/administracion/problemas/'];
const OUT = 'public/guias/hanet-guia-tecnica-administracion.pdf';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path.endsWith('/')) path += 'index.html';
  try {
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
    res.end(await readFile(join('dist', path)));
  } catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}/`;

// Solo el contenido: sin encabezado, menú, índice ni pie de página.
const PRINT_CSS = `
  header.header, #starlight__sidebar, .sidebar-pane, .right-sidebar-container, mobile-starlight-toc,
  .starlight-aside--tip:has(a[href$=".pdf"]),
  .pagination-links, footer .meta, .sl-skip-link, starlight-menu-button, .print-hide { display: none !important; }
  .main-frame { padding: 0 !important; }
  .content-panel { padding: 0 !important; border: 0 !important; }
  .sl-container { max-width: none !important; margin: 0 !important; }
  .main-pane { width: 100% !important; }
  a { color: inherit !important; }
  h1, h2, h3 { break-after: avoid; }
  tr, .starlight-aside { break-inside: avoid; }
`;

const browser = await playwright.chromium.launch();
const dir = await mkdtemp(join(tmpdir(), 'guia-'));
try {
  const files = [];
  for (const [i, slug] of PAGES.entries()) {
    const page = await browser.newPage();
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(() => localStorage.setItem('starlight-theme', 'light'));
    await page.goto(base + slug, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: PRINT_CSS });
    const file = join(dir, `${i}.pdf`);
    await page.pdf({
      path: file, format: 'Letter', printBackground: true,
      margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' },
      displayHeaderFooter: true,
      headerTemplate: '<div style="font:8px sans-serif;color:#888;width:100%;padding:0 16mm">HaNet · Guía técnica para la administración</div>',
      footerTemplate: '<div style="font:8px sans-serif;color:#888;width:100%;padding:0 16mm;display:flex;justify-content:space-between"><span>docs.hanet.muxp.art · muxp@muxp.art</span></div>',
    });
    files.push(file);
    await page.close();
  }
  execFileSync('pdfunite', [...files, OUT]);
  console.log('Listo:', OUT);
} finally {
  await browser.close();
  server.close();
  await rm(dir, { recursive: true, force: true });
}

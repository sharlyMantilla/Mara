// Genera sitemap.xml con las páginas públicas y una dirección por prenda del catálogo.
// Ejecutar después de cambiar el catálogo:  node scripts/build-sitemap.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITIO = 'https://marasport.netlify.app';
const PAGINAS = [
  ['/', '1.0'],
  ['/tienda.html', '0.9'],
  ['/sets-deportivos-mujer-bucaramanga.html', '0.9'],
  ['/enterizos-deportivos-mujer.html', '0.9'],
  ['/conjuntos-deportivos-falda-short.html', '0.9'],
  ['/conjuntos-deportivos-licra-larga.html', '0.9'],
  ['/conjuntos-deportivos-short.html', '0.9'],
  ['/preguntas.html', '0.5'],
  ['/sobre.html', '0.5'],
  ['/contacto.html', '0.5'],
];

// Mismo catálogo que ve la clienta: se cargan los dos archivos tal como lo hace la página.
export function catalogo(){
  const window = {};
  const ctx = vm.createContext({ window });
  for (const f of ['assets/products.auto.js', 'assets/products.js']) vm.runInContext(readFileSync(path.join(root, f), 'utf8'), ctx);
  return (window.PRODUCTS || []).filter(p => p && p.id && p.name);
}

const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function construir(fecha = new Date().toISOString().slice(0, 10)){
  const urls = PAGINAS.map(([ruta, prioridad]) => ({ loc: SITIO + ruta, prioridad }));
  for (const p of catalogo()) urls.push({ loc: `${SITIO}/p/${encodeURIComponent(p.id)}.html`, prioridad: '0.8' });
  const filas = urls.map(u => `  <url>\n    <loc>${xml(u.loc)}</loc>\n    <lastmod>${fecha}</lastmod>\n    <priority>${u.prioridad}</priority>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${filas.join('\n')}\n</urlset>\n`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const salida = construir();
  writeFileSync(path.join(root, 'sitemap.xml'), salida);
  console.log('sitemap.xml:', (salida.match(/<url>/g) || []).length, 'direcciones');
}

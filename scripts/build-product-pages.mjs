// Genera la página estática e interactiva de cada prenda en pagina/p/<id>.html a partir de producto.html.
// Cada p/<id>.html es la única ficha canónica e indexable (sin redirecciones): trae título, descripción,
// canonical, og:image con la foto real, precio en COP y JSON-LD escritos directamente en el HTML estático,
// y renderiza la ficha interactiva completa usando <base href="../" />.
// Ejecutar:  node scripts/build-product-pages.mjs
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITIO = 'https://marasport.netlify.app';

export function catalogo(baseDir = root) {
  const window = {};
  const ctx = vm.createContext({ window });
  for (const f of ['assets/products.auto.js', 'assets/products.js']) {
    vm.runInContext(readFileSync(path.join(baseDir, f), 'utf8'), ctx);
  }
  // Estado de inventario y texto de la ficha, para que Google lea lo mismo que ve la clienta.
  try { vm.runInContext(readFileSync(path.join(baseDir, 'assets/inventario.js'), 'utf8'), ctx); } catch (e) {}
  const lista = (window.PRODUCTS || []).filter(p => p && p.id && p.name);
  for (const p of lista) {
    let estado = '', ficha = null;
    try { estado = window.MaraInventario ? window.MaraInventario.estado(p) : ''; } catch (e) {}
    try { ficha = window.fichaDeProducto ? window.fichaDeProducto(p) : null; } catch (e) {}
    Object.defineProperty(p, '__seo', { value: { estado, texto: ficha && ficha.descripcion ? String(ficha.descripcion) : '' }, enumerable: false });
  }
  return lista;
}

const esc = s => String(s ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export function precioCOP(n) {
  const num = Math.round(Number(n) || 0);
  return '$' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function absoluta(ruta) {
  return /^https?:\/\//i.test(ruta) ? ruta : `${SITIO}/${encodeURI(String(ruta).replace(/^\/+/, ''))}`;
}

export function renderPagina(p, plantilla) {
  const id = String(p.id);
  const name = String(p.name);
  const tienePrecio = typeof p.price === 'number' && p.price > 0;
  const precioFmt = tienePrecio ? precioCOP(p.price) : 'Consultar';
  const titulo = tienePrecio ? `${name} — ${precioFmt} | Mara` : `${name} | Mara`;
  const seo = p.__seo || { estado: '', texto: '' };
  const frase = (seo.texto.match(/^[^.]+\./) || [''])[0];
  const descripcion = `${name} de Mara, ropa deportiva femenina.`
    + (frase && frase.length <= 110 && !frase.includes(name) ? ' ' + frase : '')
    + (tienePrecio ? ` Precio ${precioFmt} COP.` : '')
    + ' Consulta tallas. Envíos a toda Colombia y pedido por WhatsApp.';
  const canonical = `${SITIO}/p/${encodeURIComponent(id)}.html`;
  const fotosRel = (Array.isArray(p.images) ? p.images : []).filter(Boolean);
  const fotosAbs = fotosRel.map(absoluta);
  const fotoOg = fotosAbs[0] || `${SITIO}/assets/og-image.jpg`;
  const fotoHero = fotosRel[0] || 'assets/og-image.jpg';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: seo.texto || descripcion,
    sku: id,
    image: fotosAbs.length ? fotosAbs : [fotoOg],
    brand: { '@type': 'Brand', name: 'Mara' },
    url: canonical,
  };
  if (tienePrecio) {
    jsonLd.offers = {
      '@type': 'Offer',
      url: canonical,
      price: String(Math.round(p.price)),
      priceCurrency: 'COP',
      itemCondition: 'https://schema.org/NewCondition',
    };
    const disp = { disponible: 'InStock', vendido: 'SoldOut', pronto: 'OutOfStock' }[seo.estado];
    if (disp) jsonLd.offers.availability = 'https://schema.org/' + disp;
    jsonLd.offers.seller = { '@type': 'Organization', name: 'Mara Sport' };
  }
  const ldTexto = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
  const idJs = JSON.stringify(id).replace(/</g, '\\u003c');

  const bloqueSeo = [
    '  <!-- SEO / Social (generado por scripts/build-product-pages.mjs) -->',
    `  <meta name="description" content="${esc(descripcion)}" />`,
    `  <link rel="canonical" href="${esc(canonical)}" />`,
    // La foto principal es un fondo CSS: se anuncia aquí para que el navegador la pida de inmediato.
    ...(fotoHero ? [`  <link rel="preload" as="image" href="${esc(encodeURI(fotoHero))}" fetchpriority="high" />`] : []),
    '  <meta property="og:locale" content="es_CO" />',
    '  <meta property="og:site_name" content="Mara" />',
    `  <meta property="og:title" content="${esc(titulo)}" />`,
    `  <meta property="og:description" content="${esc(descripcion)}" />`,
    '  <meta property="og:type" content="product" />',
    `  <meta property="og:url" content="${esc(canonical)}" />`,
    `  <meta property="og:image" content="${esc(fotoOg)}" />`,
    `  <meta property="og:image:alt" content="${esc(name)}" />`,
    ...(tienePrecio ? [
      `  <meta property="product:price:amount" content="${Math.round(p.price)}" />`,
      '  <meta property="product:price:currency" content="COP" />',
    ] : []),
    '  <meta name="twitter:card" content="summary_large_image" />',
    `  <meta name="twitter:title" content="${esc(titulo)}" />`,
    `  <meta name="twitter:description" content="${esc(descripcion)}" />`,
    `  <meta name="twitter:image" content="${esc(fotoOg)}" />`,
    `  <script type="application/ld+json" id="productoLd">${ldTexto}</script>`,
    `  <script>window.STATIC_PRODUCT_ID = ${idJs};</script>`,
  ].join('\n');

  let html = plantilla.replace(/\r\n/g, '\n');

  // Base relativa a la raíz del sitio para reutilizar assets, fotos y navegación sin redireccionar
  html = html.replace(
    /(<meta name="viewport"[^>]*>\n)/,
    `$1  <base href="../" />\n`
  );
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(titulo)}</title>`);

  // Reemplaza bloque SEO genérico de producto.html por los metadatos reales de la prenda
  const seoRe = /  <!-- SEO \/ Social[\s\S]*?  <meta name="twitter:image"[^>]*>/;
  if (!seoRe.test(html)) throw new Error('No se encontró el bloque SEO en producto.html');
  html = html.replace(seoRe, bloqueSeo);

  // Pre-pobla título, precio, miga de pan y foto principal en el HTML estático
  html = html.replace(
    /(<div id="pMain"[^>]*style="background:url\(')[^']*('\) center\/cover")/,
    `$1${esc(fotoHero)}$2`
  );
  html = html.replace(
    /(<h1 id="pTitle"[^>]*>)[^<]*(<\/h1>)/,
    `$1${esc(name)}$2`
  );
  html = html.replace(
    /(<p id="pPrice"[^>]*>)[^<]*(<\/p>)/,
    `$1${esc(precioFmt)}$2`
  );

  // Descripción real y texto de la foto en el HTML, sin esperar al navegador
  if (seo.texto) html = html.replace(/(<p id="pDesc"[^>]*>)[^<]*(<\/p>)/, `$1${esc(seo.texto)}$2`);
  html = html.replace(/(<div id="pMain"[^>]*aria-label=")[^"]*(")/, `$1${esc('Foto de ' + name + '. Toca para ampliar')}$2`);

  return html;
}

// Identificadores antiguos de prendas unificadas (window.MARA_ALIAS en assets/products.js): { viejo: principal }.
export function alias(baseDir = root) {
  const window = {};
  const ctx = vm.createContext({ window });
  vm.runInContext(readFileSync(path.join(baseDir, 'assets/products.js'), 'utf8'), ctx);
  return Object.assign({}, window.MARA_ALIAS);
}

export function generar(baseDir = root) {
  const lista = catalogo(baseDir);
  const plantilla = readFileSync(path.join(baseDir, 'producto.html'), 'utf8');
  const outDir = path.join(baseDir, 'p');
  mkdirSync(outDir, { recursive: true });
  const esperados = new Set();
  for (const p of lista) {
    const archivo = `${p.id}.html`;
    esperados.add(archivo);
    writeFileSync(path.join(outDir, archivo), renderPagina(p, plantilla), 'utf8');
  }
  // Los enlaces antiguos siguen abriendo: su página es la misma ficha de la prenda principal,
  // con canonical hacia la principal para que Google no las cuente como dos prendas.
  for (const [viejo, principal] of Object.entries(alias(baseDir))) {
    const p = lista.find(x => x.id === principal);
    if (!p) continue;
    const archivo = `${viejo}.html`;
    esperados.add(archivo);
    writeFileSync(path.join(outDir, archivo), renderPagina(p, plantilla), 'utf8');
  }
  for (const existente of readdirSync(outDir)) {
    if (existente.endsWith('.html') && !esperados.has(existente)) {
      rmSync(path.join(outDir, existente), { force: true });
    }
  }
  return lista.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const total = generar();
  console.log('p/:', total, 'páginas generadas');
}

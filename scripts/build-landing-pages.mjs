// Genera las páginas de colección pensadas para búsquedas concretas de Google
// («sets deportivos para mujer en Bucaramanga», «enterizos deportivos»…).
// Toman el marco de tienda.html y muestran, ya escritos en el HTML, los sets disponibles hoy.
// Ejecutar después de cambiar el catálogo o el inventario:  node scripts/build-landing-pages.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogo } from './build-product-pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITIO = 'https://marasport.netlify.app';

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pesos = n => '$' + Number(n).toLocaleString('es-CO', { maximumFractionDigits: 0 }).replace(/,/g, '.');

// Cada página: dirección, a qué sets aplica y sus textos.
export const COLECCIONES = [
  {
    archivo: 'sets-deportivos-mujer-bucaramanga.html',
    corto: 'Sets deportivos en Bucaramanga',
    filtro: () => true,
    ojo: 'Desde Bucaramanga',
    h1: 'Sets deportivos para mujer en <em class="mt-acento">Bucaramanga</em>',
    title: 'Sets deportivos para mujer en Bucaramanga | Mara Sport',
    descripcion: n => `Sets deportivos para mujer en Bucaramanga: ${n} conjuntos disponibles con camiseta, licra, short o falda deportiva. Despacho desde Bucaramanga a toda Colombia y pago al recibir.`,
    intro: 'Mara Sport trabaja desde Bucaramanga. Aquí ves los sets deportivos para mujer que tenemos listos hoy: cada uno viene completo, tal como aparece en las fotos, y sale de la ciudad apenas confirmas el pedido por WhatsApp.',
    bloques: [
      ['Compra en Bucaramanga y el área metropolitana', 'Si estás en Bucaramanga, Floridablanca, Girón o Piedecuesta, escríbenos por WhatsApp al 317 765 3770 y coordinamos la entrega contigo. Te confirmamos la talla antes de despachar.'],
      ['Envíos al resto de Colombia', 'Despachamos por Interrapidísimo a los destinos con cobertura. El tiempo depende de la transportadora y de tu ciudad: por lo general de 1 a 3 días hábiles en ciudades principales y de 3 a 5 en otros destinos.'],
      ['Cómo pagas', 'Puedes pagar al recibir en los destinos habilitados, o por Nequi o Bre-B. El valor del envío te lo confirmamos antes de cerrar el pedido.'],
    ],
  },
  {
    archivo: 'enterizos-deportivos-mujer.html',
    corto: 'Enterizos deportivos',
    filtro: p => p.tipo === 'enterizo',
    ojo: 'Enterizos',
    h1: 'Enterizos deportivos para <em class="mt-acento">mujer</em>',
    title: 'Enterizos deportivos para mujer | Mara Sport · Envíos a Colombia',
    descripcion: n => `Enterizos deportivos para mujer: ${n} ${n === 1 ? 'modelo disponible' : 'modelos disponibles'}, de manga larga y manga corta. Envío desde Bucaramanga a toda Colombia y pago al recibir.`,
    intro: 'El enterizo es una sola pieza que resuelve todo el look: te lo pones y quedas lista para entrenar o para salir. Estos son los enterizos deportivos que tenemos disponibles hoy.',
    bloques: [
      ['Una pieza, look completo', 'No tienes que combinar nada. El enterizo que ves en las fotos es el que recibes; revisa cada modelo para ver el largo de manga y de pierna.'],
      ['Talla confirmada antes de enviar', 'Al hacer el pedido te escribimos por WhatsApp para confirmar tu talla antes de despachar.'],
      ['Envío y pago', 'Enviamos desde Bucaramanga a toda Colombia. Pagas al recibir en destinos habilitados, o por Nequi o Bre-B.'],
    ],
  },
  {
    archivo: 'conjuntos-deportivos-falda-short.html',
    corto: 'Conjuntos con falda short',
    filtro: p => p.tipo === 'falda deportiva',
    ojo: 'Falda short',
    h1: 'Conjuntos deportivos con <em class="mt-acento">falda short</em>',
    title: 'Conjuntos deportivos con falda short para mujer | Mara Sport',
    descripcion: n => `Conjuntos deportivos con falda short para mujer: ${n} sets disponibles de camiseta y falda deportiva con short interno. Envío a toda Colombia y pago al recibir.`,
    intro: 'La falda short se ve como falda y lleva short por dentro, así te mueves tranquila. Cada conjunto trae su camiseta y su falda deportiva, tal como se ve en las fotos.',
    bloques: [
      ['Qué trae cada conjunto', 'Camiseta y falda short deportiva. En la página de cada set dice qué más incluye, como medias, balaca o gorra.'],
      ['Talla confirmada antes de enviar', 'Al hacer el pedido te escribimos por WhatsApp para confirmar tu talla antes de despachar.'],
      ['Envío y pago', 'Enviamos desde Bucaramanga a toda Colombia. Pagas al recibir en destinos habilitados, o por Nequi o Bre-B.'],
    ],
  },
  {
    archivo: 'conjuntos-deportivos-licra-larga.html',
    corto: 'Conjuntos con licra larga',
    filtro: p => p.tipo === 'licra larga',
    ojo: 'Licra larga',
    h1: 'Conjuntos deportivos con <em class="mt-acento">licra larga</em>',
    title: 'Conjuntos deportivos de licra larga y camiseta para mujer | Mara Sport',
    descripcion: n => `Conjuntos deportivos para mujer con licra larga y camiseta: ${n} sets disponibles, listos para enviar desde Bucaramanga a toda Colombia. Pago al recibir.`,
    intro: 'Licra larga con su camiseta o chaqueta, ya combinadas. Son los conjuntos para gimnasio y para el día que tenemos disponibles hoy.',
    bloques: [
      ['Qué trae cada conjunto', 'La licra larga y la prenda de arriba que ves en las fotos. En la página de cada set dice qué más incluye, como medias o balaca.'],
      ['Talla confirmada antes de enviar', 'Al hacer el pedido te escribimos por WhatsApp para confirmar tu talla antes de despachar.'],
      ['Envío y pago', 'Enviamos desde Bucaramanga a toda Colombia. Pagas al recibir en destinos habilitados, o por Nequi o Bre-B.'],
    ],
  },
  {
    archivo: 'conjuntos-deportivos-short.html',
    corto: 'Conjuntos con short',
    filtro: p => p.tipo === 'licra corta' || p.tipo === 'top y short',
    ojo: 'Short',
    h1: 'Conjuntos deportivos con <em class="mt-acento">short</em>',
    title: 'Conjuntos deportivos de short y camiseta para mujer | Mara Sport',
    descripcion: n => `Conjuntos deportivos para mujer con short: ${n} sets disponibles de camiseta o top con short deportivo. Envío a toda Colombia y pago al recibir.`,
    intro: 'Short deportivo con su camiseta o su top, ya combinados. Frescos para entrenar y para clima caliente.',
    bloques: [
      ['Qué trae cada conjunto', 'El short y la prenda de arriba que ves en las fotos. En la página de cada set dice qué más incluye, como medias o balaca.'],
      ['Talla confirmada antes de enviar', 'Al hacer el pedido te escribimos por WhatsApp para confirmar tu talla antes de despachar.'],
      ['Envío y pago', 'Enviamos desde Bucaramanga a toda Colombia. Pagas al recibir en destinos habilitados, o por Nequi o Bre-B.'],
    ],
  },
];

const ESTILO = `
    .lp-foto{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;background:#F6E7DC}
    .lp-texto{display:grid;gap:1.5rem}
    .lp-texto h2{font-size:1.15rem;font-weight:700;margin-bottom:.35rem}
    .lp-texto p{color:#52525b;line-height:1.6}
    .lp-otras{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.8rem}
    .lp-otras a{border:1.5px solid #E9D5C7;border-radius:9999px;padding:.5rem 1rem;font-size:.9rem;font-weight:600;text-decoration:none}
    .lp-otras a:hover{background:#FFF7F0}
    @media (min-width:768px){.lp-texto{grid-template-columns:repeat(3,1fr)}}
  `;

function tarjeta(p, i) {
  const href = `p/${encodeURIComponent(p.id)}.html`;
  const foto = encodeURI((p.images || [])[0] || '');
  // Las primeras fotos se piden de inmediato; las demás, cuando se acercan a la pantalla.
  const carga = i < 3 ? 'fetchpriority="' + (i === 0 ? 'high' : 'auto') + '"' : 'loading="lazy"';
  return [
    '<article class="rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm card-hover">',
    `<a href="${href}" class="block"><img class="lp-foto" src="${foto}" alt="${esc(p.name)}" width="900" height="1200" decoding="async" ${carga} /><span class="mt-etq mt-etq--unica mt-etq-flota">Disponible</span></a>`,
    '<div class="p-4 space-y-2">',
    `<h3 class="font-semibold">${esc(p.name)}</h3>`,
    `<p class="text-zinc-600">${pesos(p.price)}</p>`,
    `<a href="${href}" class="inline-flex items-center justify-center rounded-lg px-4 py-2 btn-outline hover:bg-zinc-50">Ver detalle</a>`,
    '</div>',
    '</article>',
  ].join('');
}

function reemplazar(html, patron, valor, que) {
  if (!patron.test(html)) throw new Error('El marco de tienda.html cambió: no se encontró ' + que);
  return html.replace(patron, () => valor);
}

export function construir(baseDir = root) {
  const marco = readFileSync(path.join(baseDir, 'tienda.html'), 'utf8').replace(/\r\n/g, '\n');
  const disponibles = catalogo(baseDir).filter(p => p.__seo && p.__seo.estado === 'disponible');
  const salida = {};
  for (const c of COLECCIONES) {
    const sets = disponibles.filter(c.filtro);
    const url = `${SITIO}/${c.archivo}`;
    const desc = c.descripcion(sets.length);
    const otras = COLECCIONES.filter(o => o !== c).map(o => `<a href="${o.archivo}">${esc(o.corto)}</a>`).join('') + '<a href="tienda.html">Ver toda la tienda</a>';
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', '@id': url, url, name: c.title, description: desc, inLanguage: 'es-CO', isPartOf: { '@id': SITIO + '/#sitio' } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO + '/' },
          { '@type': 'ListItem', position: 2, name: 'Tienda', item: SITIO + '/tienda.html' },
          { '@type': 'ListItem', position: 3, name: c.corto, item: url },
        ] },
        { '@type': 'ItemList', numberOfItems: sets.length, itemListElement: sets.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITIO}/p/${encodeURIComponent(p.id)}.html` })) },
      ],
    };
    const rejilla = sets.length
      ? `<div class="grid gap-6 sm:grid-cols-2 md:grid-cols-3">${sets.map(tarjeta).join('\n')}</div>`
      : '<p class="mt-vacio">Hoy no quedan sets de esta colección. Escríbenos por WhatsApp al 317 765 3770 y te avisamos apenas llegue mercancía, o mira <a href="tienda.html">toda la tienda</a>.</p>';
    const main = `<main class="pt-20">
    <section class="bg-white text-zinc-900">
      <div class="max-w-7xl mx-auto px-6 py-10">
        <span class="mt-ojo">${esc(c.ojo)}</span>
        <h1 class="text-2xl md:text-3xl font-bold">${c.h1}</h1>
        <p class="text-zinc-600 mt-2 mt-intro">${esc(c.intro)}</p>
      </div>
    </section>
    <section class="bg-white text-zinc-900">
      <div class="max-w-7xl mx-auto px-6 pb-16">
        ${rejilla}
      </div>
    </section>
    <section class="bg-white text-zinc-900">
      <div class="max-w-7xl mx-auto px-6 pb-16">
        <div class="lp-texto">
${c.bloques.map(([t, x]) => `          <div><h2>${esc(t)}</h2><p>${esc(x)}</p></div>`).join('\n')}
        </div>
        <div class="mt-8">
          <a class="mt-btn" href="https://wa.me/573177653770?text=${encodeURIComponent('Hola Mara, quiero hacer un pedido (web: ' + c.corto.toLowerCase() + ')')}" target="_blank" rel="noopener">Pedir por WhatsApp</a>
        </div>
        <h2 class="font-semibold mt-8">Más colecciones</h2>
        <nav class="lp-otras" aria-label="Más colecciones">${otras}</nav>
      </div>
    </section>
  </main>`;

    let h = marco;
    h = reemplazar(h, /<title>[^<]*<\/title>/, `<title>${esc(c.title)}</title>`, 'title');
    h = reemplazar(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />`, 'description');
    h = reemplazar(h, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical');
    h = reemplazar(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(c.title)}" />`, 'og:title');
    h = reemplazar(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(desc)}" />`, 'og:description');
    h = reemplazar(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
    h = reemplazar(h, /<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(c.corto)} · Mara Sport" />`, 'og:image:alt');
    h = reemplazar(h, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(c.title)}" />`, 'twitter:title');
    h = reemplazar(h, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(desc)}" />`, 'twitter:description');
    // Estilos propios de la tienda (buscador, filtros) fuera; entran los de la colección.
    h = reemplazar(h, /<style>[\s\S]*?<\/style>/, `<style>${ESTILO}</style>\n  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`, 'style');
    // Estas páginas no arman rejilla ni selector de talla: no cargan esos scripts.
    for (const s of ['card-size-picker.js', 'favorites.js', 'brand-cta.js']) h = h.replace(new RegExp(`\\s*<script src="assets/${s.replace('.', '\\.')}" defer></script>`), '');
    h = reemplazar(h, /<a href="tienda\.html" class="text-white">Tienda<\/a>/g, '<a href="tienda.html" class="hover:text-white">Tienda</a>', 'enlace de tienda');
    h = reemplazar(h, /<main class="pt-20">[\s\S]*?<\/main>/, main, 'main');
    h = reemplazar(h, /\n  <script>\n    \/\/ Grid \+ filtro por categoría[\s\S]*?<\/script>/, '', 'script de la rejilla');
    salida[c.archivo] = h;
  }
  return salida;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const paginas = construir();
  for (const [archivo, html] of Object.entries(paginas)) writeFileSync(path.join(root, archivo), html);
  console.log('Colecciones:', Object.keys(paginas).join(', '));
}

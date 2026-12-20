// Escribe en preguntas.html los datos estructurados FAQPage (JSON-LD) a partir de las mismas
// preguntas y respuestas que ve la clienta en la página. No inventa ni resume: copia el texto visible.
// Ejecutar después de editar una pregunta:  node scripts/build-faq.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INICIO = '<!-- FAQPage: generado por scripts/build-faq.mjs, no editar a mano -->';
const FIN = '<!-- /FAQPage -->';

const entidades = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
export function textoVisible(html) {
  return String(html).replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39|nbsp);/g, m => entidades[m]).replace(/\s+/g, ' ').trim();
}

export function preguntas(html) {
  const lista = [];
  const re = /<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g;
  for (const m of html.matchAll(re)) {
    const pregunta = textoVisible(m[1]), respuesta = textoVisible(m[2]);
    if (pregunta && respuesta) lista.push({ pregunta, respuesta });
  }
  return lista;
}

export function bloque(lista) {
  const datos = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lista.map(x => ({
      '@type': 'Question',
      name: x.pregunta,
      acceptedAnswer: { '@type': 'Answer', text: x.respuesta }
    }))
  };
  const json = JSON.stringify(datos, null, 2).replace(/</g, '\\u003c');
  return `${INICIO}\n  <script type="application/ld+json">\n${json}\n  </script>\n  ${FIN}`;
}

export function generar(baseDir = root) {
  const archivo = path.join(baseDir, 'preguntas.html');
  let html = readFileSync(archivo, 'utf8');
  const nl = html.includes('\r\n') ? '\r\n' : '\n';
  const lista = preguntas(html);
  if (!lista.length) throw new Error('No se encontraron preguntas en preguntas.html');
  const nuevo = bloque(lista).replace(/\n/g, nl);
  const i = html.indexOf(INICIO), j = html.indexOf(FIN);
  if (i >= 0 && j > i) html = html.slice(0, i) + nuevo + html.slice(j + FIN.length);
  else {
    if (html.split('</head>').length !== 2) throw new Error('preguntas.html debe tener un solo </head>');
    html = html.replace('</head>', `  ${nuevo}${nl}</head>`);
  }
  writeFileSync(archivo, html, 'utf8');
  return lista.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(`preguntas.html: ${generar()} preguntas en FAQPage`);
}

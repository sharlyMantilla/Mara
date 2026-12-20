// Precios oficiales en COP. Tras un cambio, ejecutar node scripts/build-products.mjs.
window.MARA_PRICES = Object.freeze({
  setOversize: 90000,
  set: 60000,
  licraCorta: 40000,
  licraLarga: 60000,
  camisetaOversize: 40000
});

// Catálogo básico (extensible) utilizado por tienda e producto
// id: slug único; price: número en COP; images: [principal, ...thumbs]
window.PRODUCTS = [
  // --- Sets del banco de fotos (inventario real: una unidad de cada uno). Precios del catálogo de mayo. ---
  {
    id: 'enterizo-rosa-palo-manga-larga',
    piezas: ['enterizo rosa palo de manga larga y pierna larga'],
    name: 'Enterizo rosa palo manga larga',
    price: 85000,
    cats: ['sets'],
    tipo: 'enterizo',
    images: [
      'productos/banco/look-21-1.webp',
      'productos/banco/look-21-2.webp',
      'productos/banco/look-21-3.webp',
      'productos/banco/look-21-4.webp'
    ]
  },
  {
    id: 'set-chaqueta-negra-licra-rosa',
    piezas: ['chaqueta negra corta de manga larga con cremallera', 'licra larga rosa'],
    incluye: ['medias'],
    name: 'Set chaqueta negra + licra rosa',
    price: 95000,
    cats: ['sets'],
    tipo: 'licra larga',
    images: [
      'productos/banco/look-15-1.webp',
      'productos/banco/look-15-2.webp',
      'productos/banco/look-15-3.webp'
    ]
  },
  {
    id: 'set-top-short-azul-turquesa',
    piezas: ['top azul turquesa con cremallera al frente', 'short del mismo tono de pretina alta'],
    detalle: 'tela galleta',
    name: 'Set top + short azul turquesa',
    price: 85000,
    cats: ['sets'],
    tipo: 'top y short',
    images: [
      'productos/banco/look-11-1.webp'
    ]
  },
  {
    id: 'enterizo-azul-manga-corta',
    piezas: ['enterizo azul de manga corta y pierna larga'],
    name: 'Enterizo azul manga corta',
    price: 75000,
    cats: ['sets'],
    tipo: 'enterizo',
    images: [
      'productos/banco/look-09-1.webp'
    ]
  },
  {
    id: 'set-camiseta-blanca-falda-short-gris-gorra',
    piezas: ['camiseta blanca con letras negras', 'falda short gris', 'gorra negra'],
    incluye: ['medias'],
    name: 'Set camiseta blanca + falda short gris + gorra',
    price: 95000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-10-1.webp',
      'productos/banco/look-10-2.webp',
      'productos/banco/catalogo-set-camiseta-blanca-falda-short-gris-gorra.webp'
    ]
  },
  {
    id: 'set-camiseta-negra-falda-short-blanca',
    piezas: ['camiseta negra con estampado rosado', 'falda short blanca'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta negra + falda short blanca',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-19-1.webp',
      'productos/banco/catalogo-set-camiseta-negra-falda-short-blanca.webp'
    ]
  },
  {
    id: 'set-camiseta-blanca-ojos-falda-short-negra',
    piezas: ['camiseta blanca con estampado de miradas', 'falda short negra'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta blanca «ojos» + falda short negra',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-18-1.webp',
      'productos/banco/look-18-2.webp',
      'productos/banco/look-18-3.webp',
      'productos/banco/catalogo-set-camiseta-blanca-ojos-falda-short-negra.webp'
    ]
  },
  {
    id: 'set-camiseta-amarilla-licra-tie-dye-blanca',
    piezas: ['camiseta amarilla con estampado de muñeca', 'licra larga tie-dye blanca y negra'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta amarilla + licra tie-dye blanca',
    price: 95000,
    cats: ['sets'],
    tipo: 'licra larga',
    images: [
      'productos/banco/look-16-1.webp',
      'productos/banco/look-16-2.webp',
      'productos/banco/catalogo-set-camiseta-amarilla-licra-tie-dye-blanca.webp'
    ]
  },
  {
    id: 'enterizo-blanco',
    piezas: ['enterizo blanco de pierna larga'],
    name: 'Enterizo blanco',
    price: 75000,
    cats: ['sets'],
    tipo: 'enterizo',
    images: [
      'productos/banco/look-23-1.webp'
    ]
  },
  {
    id: 'set-camiseta-negra-falda-short-fucsia',
    piezas: ['camiseta negra con estampado pequeño', 'falda short fucsia'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta negra + falda short fucsia',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-14-1.webp',
      'productos/banco/catalogo-set-camiseta-negra-falda-short-fucsia.webp'
    ]
  },
  {
    id: 'set-camiseta-beige-licra-tie-dye-vinotinto',
    piezas: ['camiseta beige con estampado de princesas', 'licra larga tie-dye vinotinto'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta beige + licra tie-dye vinotinto',
    price: 95000,
    cats: ['sets'],
    tipo: 'licra larga',
    images: [
      'productos/banco/look-17-1.webp',
      'productos/banco/catalogo-set-camiseta-beige-licra-tie-dye-vinotinto.webp'
    ]
  },
  {
    id: 'set-gym-rat-licra-tie-dye-morada',
    piezas: ['camiseta negra con estampado «Gym Rat»', 'licra larga tie-dye blanca y morada'],
    incluye: ['medias', 'balaca'],
    name: 'Set Gym Rat + licra tie-dye morada',
    price: 95000,
    cats: ['sets'],
    tipo: 'licra larga',
    images: [
      'productos/banco/look-05-1.webp',
      'productos/banco/look-05-2.webp',
      'productos/banco/look-05-3.webp',
      'productos/banco/look-05-4.webp',
      'productos/banco/look-05-5.webp',
      'productos/banco/look-05-6.webp',
      'productos/banco/catalogo-set-gym-rat-licra-tie-dye-morada.webp'
    ]
  },
  {
    id: 'set-camiseta-gris-short-tie-dye-rojo',
    piezas: ['camiseta gris con estampado de muñeca', 'short tie-dye rojo'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta gris + short tie-dye rojo',
    price: 85000,
    cats: ['sets'],
    tipo: 'licra corta',
    images: [
      'productos/banco/look-13-1.webp',
      'productos/banco/look-13-2.webp',
      'productos/banco/look-13-3.webp',
      'productos/banco/catalogo-set-camiseta-gris-short-tie-dye-rojo.webp'
    ]
  },
  {
    id: 'set-camiseta-blanca-falda-short-verde-oscuro-gorra',
    piezas: ['camiseta blanca con estampado retro rojo', 'falda short verde oscuro', 'gorra negra'],
    incluye: ['medias'],
    name: 'Set camiseta blanca + falda short verde oscuro + gorra',
    price: 95000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-20-1.webp',
      'productos/banco/catalogo-set-camiseta-blanca-falda-short-verde-oscuro-gorra.webp'
    ]
  },
  {
    id: 'set-camiseta-naranja-short-tie-dye-blanco',
    piezas: ['camiseta naranja con estampado de gato', 'short tie-dye blanco'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta naranja + short tie-dye blanco',
    price: 85000,
    cats: ['sets'],
    tipo: 'licra corta',
    images: [
      'productos/banco/look-22-1.webp',
      'productos/banco/catalogo-set-camiseta-naranja-short-tie-dye-blanco.webp'
    ]
  },
  {
    id: 'set-camiseta-gris-licra-verde-oliva',
    piezas: ['camiseta gris con estampado de caricatura', 'licra larga verde oliva'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta gris + licra verde oliva',
    price: 95000,
    cats: ['sets'],
    tipo: 'licra larga',
    images: [
      'productos/banco/look-12-1.webp',
      'productos/banco/look-12-2.webp',
      'productos/banco/catalogo-set-camiseta-gris-licra-verde-oliva.webp'
    ]
  },
  {
    id: 'set-gym-mode-falda-short-negra',
    piezas: ['camiseta blanca con estampado «Gym Mode»', 'falda short negra'],
    incluye: ['medias', 'balaca'],
    name: 'Set Gym Mode + falda short negra',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-08-1.webp',
      'productos/banco/look-08-2.webp'
    ]
  },
  {
    id: 'set-camiseta-blanca-falda-short-negra',
    piezas: ['camiseta blanca con estampado pequeño al frente', 'falda short negra'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta blanca + falda short negra',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-06-1.webp'
    ]
  },
  {
    id: 'set-camiseta-negra-short-celeste',
    piezas: ['camiseta negra deportiva', 'short celeste'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta negra + short celeste',
    price: 85000,
    cats: ['sets'],
    tipo: 'licra corta',
    images: [
      'productos/banco/look-24-1.webp'
    ]
  },
  {
    id: 'set-camiseta-blanca-short-cafe',
    piezas: ['camiseta blanca con estampado de manos', 'short tie-dye café'],
    incluye: ['medias', 'balaca'],
    name: 'Set camiseta blanca + short café',
    price: 85000,
    cats: ['sets'],
    tipo: 'licra corta',
    images: [
      'productos/banco/look-25-1.webp',
      'productos/banco/catalogo-set-camiseta-blanca-short-cafe.webp'
    ]
  },
  {
    id: 'set-new-york-falda-short-negra',
    piezas: ['camiseta blanca con estampado «New York»', 'falda short negra'],
    incluye: ['medias', 'balaca'],
    name: 'Set New York + falda short negra',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-07-1.webp'
    ]
  },
  {
    id: 'set-new-york-falda-short-roja',
    piezas: ['camiseta blanca con estampado «New York»', 'falda short roja'],
    incluye: ['medias', 'balaca'],
    name: 'Set New York + falda short roja',
    price: 85000,
    cats: ['sets'],
    tipo: 'falda deportiva',
    images: [
      'productos/banco/look-04-1.webp'
    ]
  },
  // --- Sets anteriores (hoy sin existencias; ver assets/inventario.js) ---
  {
    id: 'set-oversize',
    name: 'Set Oversize + Push Up + Medias',
    price: window.MARA_PRICES.setOversize,
    cats: ['sets','oversize'],
    images: [
      'productos/set oversize mas push up mas medias 1.jpg',
      'productos/set oversize mas push up mas medias 2.jpg',
      'productos/set oversize mas push up mas medias 3.jpg',
      'productos/set oversize mas push up mas medias 4.jpg'
    ]
  },
  {
    id: 'set-short-top',
    name: 'Set Short + Top',
    price: window.MARA_PRICES.set,
    cats: ['sets'],
    images: [
      'productos/set short mas top 1.jpg',
      'productos/set short mas top 2.jpg',
      'productos/set short mas top 3.jpg',
      'productos/set short mas top 4.jpg'
    ]
  },
   // Licra corta (por color)
  {
    id: 'licra-corta-fucsia',
    name: 'Licra Corta - Fucsia',
    price: window.MARA_PRICES.licraCorta,
    cats: ['licras cortas'],
    images: [
      'productos/l.icra corta - fuccia 1.webp',
      'productos/l.icra corta - fuccia 2.webp',
      'productos/l.icra corta - fuccia 3.webp',
      'productos/l.icra corta - fuccia 4.webp',
      'productos/l.icra corta - fuccia 5.webp',
      'productos/l.icra corta - fuccia 6.webp'
    ]
  },
  {
    id: 'licra-corta-lila',
    name: 'Licra Corta - Lila',
    price: window.MARA_PRICES.licraCorta,
    cats: ['licras cortas'],
    images: [
      'productos/licra corta - lila 1.webp',
      'productos/licra corta - lila 2.webp',
      'productos/licra corta - lila 3.webp',
      'productos/licra corta - lila 4.webp',
      'productos/licra corta - lila 5.webp'
    ]
  },
  {
    id: 'licra-corta-roja',
    name: 'Licra Corta - Roja',
    price: window.MARA_PRICES.licraCorta,
    cats: ['licras cortas'],
    images: [
      'productos/licra corta - roja 1.webp',
      'productos/licra corta - roja 2.webp',
      'productos/licra corta - roja 3.webp',
      'productos/licra corta - roja 5.webp',
      'productos/licra corta - roja 6.webp',
      'productos/licra corta - roja 7.webp',
      'productos/licra corta - roja 8.webp'
    ]
  },
  // Licra larga (por color)
  {
    id: 'licra-larga-azul',
    name: 'Licra Larga - Azul',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - azul 1.webp',
      'productos/licra larga - azul 2.webp',
      'productos/licra larga - azul 3.webp',
      'productos/licra larga - azul 4.webp',
      'productos/licra larga - azul 5.webp'
    ]
  },
  {
    id: 'licra-larga-gris',
    name: 'Licra Larga - Gris',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - gris 1.webp',
      'productos/licra larga - gris 2.webp',
      'productos/licra larga - gris 3.webp',
      'productos/licra larga - gris 4.webp',
      'productos/licra larga - gris 5.webp'
    ]
  },
  {
    id: 'licra-larga-morada',
    name: 'Licra Larga - Morada',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - morada 1.webp',
      'productos/licra larga - morada 2.webp',
      'productos/licra larga - morada 3.webp'
    ]
  },
  {
    id: 'licra-larga-negra',
    name: 'Licra Larga - Negra',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - negral 1.webp',
      'productos/licra larga - negral 2.webp',
      'productos/licra larga - negral 3.webp',
      'productos/licra larga - negral 4.webp',
      'productos/licra larga - negral 5.webp'
    ]
  },
  {
    id: 'licra-larga-roja',
    name: 'Licra Larga - Roja',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - roja 1.webp',
      'productos/licra larga - roja 2.webp',
      'productos/licra larga - roja 3.webp',
      'productos/licra larga - roja 4.webp',
      'productos/licra larga - roja 5.webp',
      'productos/licra larga - roja 6.webp'
    ]
  },
  {
    id: 'licra-larga-verde',
    name: 'Licra Larga - Verde',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - verde 1.webp',
      'productos/licra larga - verde 2.webp',
      'productos/licra larga - verde 3.webp',
      'productos/licra larga - verde 4.webp'
    ]
  },
  {
    id: 'licra-larga-verde-claro',
    name: 'Licra Larga - Verde Claro',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - verde claro 1.webp',
      'productos/licra larga - verde claro 2.webp',
      'productos/licra larga - verde claro 3.webp',
      'productos/licra larga - verde claro 4.webp',
      'productos/licra larga - verde claro 5.webp'
    ]
  },
  {
    id: 'licra-larga-azul-claro',
    name: 'Licra Larga - Azul Claro',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - azul claro 1.webp',
      'productos/licra larga - azul claro 2.webp',
      'productos/licra larga - azul claro 3.webp',
      'productos/licra larga - azul claro 4.webp',
      'productos/licra larga - azul claro 5.webp'
    ]
  },
  {
    id: 'licra-larga-azul-intenso',
    name: 'Licra Larga - Azul Intenso',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - azul intenso 1.webp',
      'productos/licra larga - azul intenso 2.webp',
      'productos/licra larga - azul intenso 3.webp',
      'productos/licra larga - azul intenso 4.webp',
      'productos/licra larga - azul intenso 5.webp',
      'productos/licra larga - azul intenso 6.webp'
    ]
  },
  {
    id: 'licra-larga-azul-pleno',
    name: 'Licra Larga - Azul Pleno',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - azul pleno 1.webp',
      'productos/licra larga - azul pleno 2.webp',
      'productos/licra larga - azul pleno 3.webp',
      'productos/licra larga - azul pleno 4.webp',
      'productos/licra larga - azul pleno 5.webp'
    ]
  },
  {
    id: 'licra-larga-fuccia',
    name: 'Licra Larga - Fucsia',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - fuccia 1.webp',
      'productos/licra larga - fuccia 2.webp',
      'productos/licra larga - fuccia 3.webp',
      'productos/licra larga - fuccia 4.webp',
      'productos/licra larga - fuccia 5.webp'
    ]
  },
  {
    id: 'licra-larga-gris-oscuro',
    name: 'Licra Larga - Gris Oscuro',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - gris oscuro 1.webp',
      'productos/licra larga - gris oscuro 2.webp',
      'productos/licra larga - gris oscuro 3.webp',
      'productos/licra larga - gris oscuro 4.webp',
      'productos/licra larga - gris oscuro 5.webp',
      'productos/licra larga - gris oscuro 6.webp'
    ]
  },
  {
    id: 'licra-larga-lila',
    name: 'Licra Larga - Lila',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - lila 1.webp',
      'productos/licra larga - lila 2.webp',
      'productos/licra larga - lila 3.webp',
      'productos/licra larga - lila 4.webp',
      'productos/licra larga - lila 5.webp'
    ]
  },
  {
    id: 'licra-larga-rosada',
    name: 'Licra Larga - Rosada',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - rosada 1.webp',
      'productos/licra larga - rosada 2.webp',
      'productos/licra larga - rosada 3.webp',
      'productos/licra larga - rosada 4.webp',
      'productos/licra larga - rosada 5.webp',
      'productos/licra larga - rosada 6.webp'
    ]
  },
  {
    id: 'licra-larga-verde-marino',
    name: 'Licra Larga - Verde Marino',
    price: window.MARA_PRICES.licraLarga,
    cats: ['licras largas'],
    images: [
      'productos/licra larga - verde marino 1.webp',
      'productos/licra larga - verde marino 2.webp',
      'productos/licra larga - verde marino 3.webp',
      'productos/licra larga - verde marino 4.webp',
      'productos/licra larga - verde marino 5.webp'
    ]
  },
  // Camisetas oversize (por color)
  {
    id: 'camiseta-oversize-azul-oscuro',
    name: 'Camiseta Oversize - Azul Oscuro',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - azul oscuro 1.webp',
      'productos/camiseta oversize - azul oscuro 2.webp',
      'productos/camiseta oversize - azul oscuro 3.webp',
      'productos/camiseta oversize - azul oscuro 4.webp'
    ]
  },
  {
    id: 'camiseta-oversize-beis',
    name: 'Camiseta Oversize - Beis',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - beis 1.webp',
      'productos/camiseta oversize - beis 2.webp'
    ]
  },
  {
    id: 'camiseta-oversize-blanca',
    name: 'Camiseta Oversize - Blanca',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - blanca 1.webp',
      'productos/camiseta oversize - blanca 2.webp',
      'productos/camiseta oversize - blanca 3.webp',
      'productos/camiseta oversize - blanca 4.webp'
    ]
  },
  {
    id: 'camiseta-oversize-fuccia',
    name: 'Camiseta Oversize - Fucsia',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - fuccia 1.webp',
      'productos/camiseta oversize - fuccia 2.webp',
      'productos/camiseta oversize - fuccia 3.webp',
      'productos/camiseta oversize - fuccia 4.webp',
      'productos/camiseta oversize - fuccia 5.webp'
    ]
  },
  {
    id: 'camiseta-oversize-gris-claro',
    name: 'Camiseta Oversize - Gris Claro',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - gris claro 1.webp',
      'productos/camiseta oversize - gris claro 2.webp',
      'productos/camiseta oversize - gris claro 3.webp',
      'productos/camiseta oversize - gris claro 4.webp',
      'productos/camiseta oversize - gris claro 5.webp'
    ]
  },
  {
    id: 'camiseta-oversize-marron',
    name: 'Camiseta Oversize - Marrón',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - marron 1.webp',
      'productos/camiseta oversize - marron 2.webp',
      'productos/camiseta oversize - marron 3.webp',
      'productos/camiseta oversize - marron 4.webp',
      'productos/camiseta oversize - marron 5.webp',
      'productos/camiseta oversize - marron 6.webp'
    ]
  },
  {
    id: 'camiseta-oversize-morado',
    name: 'Camiseta Oversize - Morado',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - morado 1.webp',
      'productos/camiseta oversize - morado 2.webp',
      'productos/camiseta oversize - morado 3.webp',
      'productos/camiseta oversize - morado 4.webp'
    ]
  },
  {
    id: 'camiseta-oversize-negra',
    name: 'Camiseta Oversize - Negra',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - negra 1.webp',
      'productos/camiseta oversize - negra 2.webp',
      'productos/camiseta oversize - negra 3.webp',
      'productos/camiseta oversize - negra 4.webp'
    ]
  },
  {
    id: 'camiseta-oversize-rosada',
    name: 'Camiseta Oversize - Rosada',
    price: window.MARA_PRICES.camisetaOversize,
    cats: ['camisetas oversize','oversize'],
    images: [
      'productos/camiseta oversize - rosada 1.webp',
      'productos/camiseta oversize - rosada 2.webp',
      'productos/camiseta oversize - rosada 3.webp',
      'productos/camiseta oversize - rosada 4.webp',
      'productos/camiseta oversize - rosada 5.webp',
      'productos/camiseta oversize - rosada 6.webp'
    ]
  }
];

window.priceToCOP = function(n){
  try {return n.toLocaleString('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0});}
  catch {return `$${n}`}
}

// Prendas que quedaron registradas dos veces con identificadores distintos (mismas fotos y precio).
// La tienda muestra solo la principal; el identificador viejo sigue valiendo en enlaces, carrito y favoritas.
window.MARA_ALIAS = Object.freeze({ 'licra-corta-fuccia': 'licra-corta-fucsia' });
window.maraIdCanonico = function(id){
  const k = String(id == null ? '' : id);
  return Object.prototype.hasOwnProperty.call(window.MARA_ALIAS, k) ? window.MARA_ALIAS[k] : k;
};

// Merge productos generados automáticamente si existen
;(function(){
  if (!Array.isArray(window.PRODUCTS)) window.PRODUCTS = [];
  if (Array.isArray(window.PRODUCTS_AUTO)){
    const seen = new Set(window.PRODUCTS.map(p => p && p.id));
    const add = window.PRODUCTS_AUTO.filter(p => p && p.id && !seen.has(p.id) && p.id !== 'camiseta-oversize-negra-4' && window.maraIdCanonico(p.id) === p.id);
    window.PRODUCTS.push(...add);
  }
})();

// Favoritas y carritos guardados antes de unificar: pasan al identificador principal, una sola vez.
;(function(){
  try {
    const canon = window.maraIdCanonico;
    const liked = JSON.parse(localStorage.getItem('mara_liked_flags') || 'null');
    if (liked && typeof liked === 'object' && !Array.isArray(liked)) {
      let cambio = false;
      Object.keys(liked).forEach(id => { const c = canon(id); if (c !== id) { if (liked[id]) liked[c] = 1; delete liked[id]; cambio = true; } });
      if (cambio) localStorage.setItem('mara_liked_flags', JSON.stringify(liked));
    }
    const cart = JSON.parse(localStorage.getItem('mara_cart') || 'null');
    if (Array.isArray(cart) && cart.some(x => x && canon(x.id) !== x.id)) {
      const junto = [];
      cart.forEach(x => {
        if (!x) return;
        const item = Object.assign({}, x, { id: canon(x.id) });
        const igual = junto.find(y => y.id === item.id && (y.size || '') === (item.size || ''));
        if (igual) igual.qty = (igual.qty || 1) + (item.qty || 1); else junto.push(item);
      });
      localStorage.setItem('mara_cart', JSON.stringify(junto));
    }
  } catch (e) {}
})();

// ---------------------------------------------------------------------------
// Textos de la ficha de cada prenda (descripción, ajuste y uso) y guía de tallas.
// Solo dicen lo que se ve en las fotos o lo que la tienda ya promete: no se afirma
// composición de tela ni medidas de la prenda mientras Sharly no las confirme.
// ---------------------------------------------------------------------------
window.MARA_TALLAS = {
  // true cuando las medidas se hayan confirmado con las prendas reales (ver entregas/guia_medidas.md)
  confirmada: false,
  filas: [
    { talla: 'S', busto: '82 a 87', cintura: '62 a 67', cadera: '88 a 93' },
    { talla: 'M', busto: '88 a 93', cintura: '68 a 73', cadera: '94 a 99' },
    { talla: 'L', busto: '94 a 99', cintura: '74 a 79', cadera: '100 a 105' }
  ]
};

window.MARA_FICHAS = {
  porCategoria: {
    'licras largas': {
      texto: c => `Licra larga${c ? ' ' + c : ''} de pretina alta y ancha. Se ajusta al cuerpo y se estira contigo en sentadillas, zancadas y cardio, y combina igual de bien con una camiseta oversize para el día a día.`,
      puntos: ['Pretina alta y ancha que acompaña la cintura', 'Largo completo hasta el tobillo', 'Para gym, cardio o uso diario'],
      talla: 'Guíate por tu medida de cadera; la cintura desempata.'
    },
    'licras cortas': {
      texto: c => `Licra corta${c ? ' ' + c : ''} tipo biker, de pretina alta. Cubre el muslo, se estira con cada movimiento y es fresca para entrenar pierna, hacer cardio o usar debajo de una camiseta oversize.`,
      puntos: ['Pretina alta y ancha', 'Largo a medio muslo', 'Fresca para clima cálido y entrenamientos intensos'],
      talla: 'Guíate por tu medida de cadera; la cintura desempata.'
    },
    'camisetas oversize': {
      texto: c => `Camiseta oversize${c ? ' ' + c : ''} de corte amplio y manga caída. Cae suelta sobre la licra, deja mover los brazos con libertad y sirve tanto para entrenar como para salir.`,
      puntos: ['Horma amplia y cómoda', 'Cuello redondo', 'Combina con licra larga o corta'],
      talla: 'Guíate por tu medida de busto. Si la prefieres menos suelta, pregúntanos por WhatsApp.'
    },
    'sets': {
      texto: c => `Set coordinado${c ? ' en tono ' + c : ''}, listo para entrenar sin pensar en combinar. En las fotos ves cada una de las piezas que lo componen; si quieres confirmar qué incluye, escríbenos por WhatsApp.`,
      puntos: ['Piezas ya combinadas entre sí', 'Un solo pedido para el outfit completo', 'Para gym, cardio o uso diario'],
      talla: 'Guíate por tu medida de cadera para la parte de abajo y de busto para la de arriba.'
    }
  },
  porId: {
    'set-oversize': {
      texto: () => 'Set de tres piezas: camiseta mini-oversize ligera, licra larga push up de ajuste seguro y medias. Un outfit completo para gym y cardio que también funciona para el día a día.',
      puntos: ['Camiseta mini-oversize', 'Licra larga push up', 'Medias incluidas'],
      talla: 'Guíate por tu medida de cadera para la licra; la camiseta es holgada.'
    },
    'set-short-top': {
      texto: () => 'Set de dos piezas: top de tiras cruzadas en la espalda y short de pretina alta con recogido lateral y cordón para ajustarlo a tu gusto.',
      puntos: ['Top con espalda de tiras cruzadas', 'Short de pretina alta con recogido lateral ajustable', 'Para entrenar o para clima cálido'],
      talla: 'Guíate por tu medida de cadera para el short y de busto para el top.'
    },
    'set-arequipe': {
      texto: () => 'Set en tonos arequipe: camiseta oversize, top de tiras cruzadas, short de pretina alta con recogido lateral y medias. Todo el outfit en un solo pedido.',
      puntos: ['Camiseta oversize', 'Top de tiras cruzadas y short con recogido lateral', 'Medias incluidas'],
      talla: 'Guíate por tu medida de cadera para el short y de busto para el top.'
    },
    'set-licra-larga-celeste': {
      texto: () => 'Set con licra larga celeste de pretina alta, camiseta en tono claro y medias. Listo para entrenar o para un día de diligencias.',
      puntos: ['Licra larga celeste de pretina alta', 'Camiseta incluida', 'Medias incluidas'],
      talla: 'Guíate por tu medida de cadera para la licra.'
    }
  }
};

// Color tal como aparece en el nombre de la prenda, en minúscula y con la ortografía corregida.
window.colorDeProducto = function(p){
  const nombre = String((p && p.name) || '');
  let c = nombre.includes(' - ') ? nombre.split(' - ').slice(1).join(' - ') : nombre.replace(/^(licra (larga|corta)|camiseta oversize|set)\s*/i, '');
  if (c === nombre && !nombre.includes(' - ')) return '';
  c = c.trim().toLowerCase();
  if (!c || /\+|oversize|short|licra|push/.test(c)) return '';
  return c.replace(/fuccia/g, 'fucsia').replace(/\bbage\b/g, 'beige').replace(/purpura/g, 'púrpura').replace(/marron/g, 'marrón');
};

// Devuelve { descripcion, puntos, talla } para una prenda; siempre con texto propio de su categoría y color.
window.fichaDeProducto = function(p){
  if (!p) return null;
  const F = window.MARA_FICHAS;
  const cats = (p.cats || []).map(c => String(c).toLowerCase());
  // Sets del banco de fotos: la descripción sale de las piezas reales de cada uno.
  if (Array.isArray(p.piezas) && p.piezas.length) {
    const z = p.piezas, una = z.length === 1;
    const lista = z.length > 1 ? z.slice(0, -1).join(', ') + ' y ' + z[z.length - 1] : z[0];
    const extra = Array.isArray(p.incluye) && p.incluye.length ? p.incluye.join(' y ') : '';
    const descripcion0 = una
      ? `${z[0].charAt(0).toUpperCase() + z[0].slice(1)}, de una sola pieza y ajustado al cuerpo. Es la prenda que ves en las fotos.`
      : `Set de ${z.length === 2 ? 'dos' : 'tres'} piezas: ${lista}. Es el mismo que ves en las fotos.`;
    const det = p.detalle ? String(p.detalle) : '';
    const descripcion = descripcion0 + (det ? ` En ${det}.` : '') + (extra ? ` Incluye ${extra}.` : '');
    const puntos0 = una
      ? ['Una sola pieza, lista para ponerte', 'Se ajusta al cuerpo y acompaña el movimiento', 'Listo para enviar']
      : z.map(x => x.charAt(0).toUpperCase() + x.slice(1)).concat(z.length < 3 ? ['Listo para enviar'] : []);
    const puntos = extra ? puntos0.filter(x => x !== 'Listo para enviar').concat([extra.charAt(0).toUpperCase() + extra.slice(1) + (p.incluye.length > 1 ? ' incluidas' : ' incluidas')]) : puntos0;
    if (det) puntos.unshift(det.charAt(0).toUpperCase() + det.slice(1));
    return { descripcion, puntos, talla: una ? 'Guíate por tu medida de cadera; el busto desempata. Te confirmamos la talla por WhatsApp.' : 'Guíate por tu medida de cadera para la parte de abajo y de busto para la de arriba. Te confirmamos la talla por WhatsApp.' };
  }
  const base = F.porId[p.id] || F.porCategoria[cats.find(c => F.porCategoria[c])] || null;
  if (!base) return { descripcion: `${p.name} de Mara, ropa deportiva femenina para entrenar con confianza.`, puntos: [], talla: 'Si tienes dudas de talla, te asesoramos por WhatsApp.' };
  return { descripcion: base.texto(window.colorDeProducto(p)), puntos: base.puntos.slice(), talla: base.talla };
};

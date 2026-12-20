// Página de producto: título, descripción, vista previa y datos de producto (JSON-LD) propios de cada prenda.
// Así Google muestra cada prenda con su nombre, su foto y su precio en vez de «Producto | Mara».
(function(){
  const SITIO = 'https://marasport.netlify.app';

  function producto(){
    if (window.PRODUCT_NOT_FOUND) return null;
    if (window.CURRENT_PRODUCT) return window.CURRENT_PRODUCT;
    const lista = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
    const pathMatch = (location && location.pathname || '').match(/\/p\/([^/]+)\.html$/i);
    const raw = (window.STATIC_PRODUCT_ID || new URLSearchParams(location.search).get('id') || (pathMatch ? decodeURIComponent(pathMatch[1]) : '') || '').trim();
    const id = raw === 'camiseta-oversize-negra-4' ? 'camiseta-oversize-negra' : raw;
    return id ? (lista.find(p => p && p.id === id) || null) : null;
  }
  function absoluta(ruta){ return /^https?:\/\//i.test(ruta) ? ruta : SITIO + '/' + encodeURI(String(ruta).replace(/^\/+/, '')); }
  function precioCOP(n){
    try { return '$' + Math.round(n).toLocaleString('es-CO', { maximumFractionDigits: 0 }); } catch { return '$' + n; }
  }
  function meta(selector, crear, valor){
    let el = document.querySelector(selector);
    if (!el) { el = document.createElement(crear.tag); Object.keys(crear.attrs).forEach(k => el.setAttribute(k, crear.attrs[k])); document.head.appendChild(el); }
    el.setAttribute(crear.tag === 'link' ? 'href' : 'content', valor);
    return el;
  }
  const prop = (nombre, valor) => meta(`meta[property="${nombre}"]`, { tag: 'meta', attrs: { property: nombre } }, valor);
  const name = (nombre, valor) => meta(`meta[name="${nombre}"]`, { tag: 'meta', attrs: { name: nombre } }, valor);
  function quitar(selector){ const el = document.querySelector(selector); if (el && el.parentNode) el.parentNode.removeChild(el); }

  function aplicar(){
    const p = producto();
    if (!p || !p.id || !p.name) return false;
    const tienePrecio = typeof p.price === 'number' && p.price > 0;
    const titulo = `${p.name} | Mara`;
    const descripcion = `${p.name} de Mara, ropa deportiva femenina.` + (tienePrecio ? ` Precio ${precioCOP(p.price)} COP.` : '') + ' Consulta tallas. Envíos a toda Colombia y pedido por WhatsApp.';
    const url = `${SITIO}/p/${encodeURIComponent(p.id)}.html`;
    const fotos = (Array.isArray(p.images) ? p.images : []).filter(Boolean).map(absoluta);
    const foto = fotos[0] || `${SITIO}/assets/og-image.jpg`;

    document.title = titulo;
    name('description', descripcion);
    meta('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, url);
    prop('og:title', titulo);
    prop('og:description', descripcion);
    prop('og:url', url);
    prop('og:image', foto);
    prop('og:image:alt', p.name);
    // Las medidas fijas eran de la imagen genérica; la foto de la prenda tiene otras.
    ['og:image:width', 'og:image:height', 'og:image:type'].forEach(n => quitar(`meta[property="${n}"]`));
    name('twitter:title', titulo);
    name('twitter:description', descripcion);
    name('twitter:image', foto);

    const datos = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: descripcion,
      sku: p.id,
      image: fotos.length ? fotos : [foto],
      brand: { '@type': 'Brand', name: 'Mara' },
      url: url
    };
    if (tienePrecio) datos.offers = {
      '@type': 'Offer',
      url: url,
      price: String(Math.round(p.price)),
      priceCurrency: 'COP',
      itemCondition: 'https://schema.org/NewCondition'
      // Sin «availability»: el catálogo no informa existencias y no se promete lo que no se ha contado.
    };
    let ld = document.getElementById('productoLd');
    if (!ld) { ld = document.createElement('script'); ld.setAttribute('type', 'application/ld+json'); ld.setAttribute('id', 'productoLd'); document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(datos).replace(/</g, '\\u003c');
    return true;
  }

  aplicar();
  // El producto definitivo (con nombres corregidos) queda listo al terminar de cargar la página.
  document.addEventListener('DOMContentLoaded', () => setTimeout(aplicar, 0));

  window.MaraSeo = { aplicar };
})();

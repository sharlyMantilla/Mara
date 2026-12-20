// Página de producto: elegir talla y llevarla al pedido por WhatsApp y al carrito.
// Sin talla elegida no se envía el pedido ni se agrega al carrito: se avisa y se resaltan las tallas.
(function(){
  const wrap = document.getElementById('sizeOptions');
  const hint = document.getElementById('sizeHint');
  const buy = document.getElementById('buyWhats');
  const add = document.getElementById('addToCart');
  const botones = wrap ? Array.from(wrap.querySelectorAll('[data-size]')) : [];
  let talla = '';

  function producto(){
    if (window.PRODUCT_NOT_FOUND) return null;
    if (window.CURRENT_PRODUCT) return window.CURRENT_PRODUCT;
    const list = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
    const pathMatch = (location && location.pathname || '').match(/\/p\/([^/]+)\.html$/i);
    const raw = (window.STATIC_PRODUCT_ID || new URLSearchParams(location.search).get('id') || (pathMatch ? decodeURIComponent(pathMatch[1]) : '') || '').trim();
    const id = raw === 'camiseta-oversize-negra-4' ? 'camiseta-oversize-negra' : raw;
    return id ? (list.find(p => p && p.id === id) || null) : null;
  }
  function clave(){ const p = producto(); return p ? 'mara_talla_' + p.id : ''; }

  function avisar(texto, falta){
    if (!hint) return;
    hint.textContent = texto;
    hint.classList.toggle('size-hint-warn', !!falta);
  }
  function pintar(){
    botones.forEach(b => b.setAttribute('aria-pressed', b.getAttribute('data-size') === talla ? 'true' : 'false'));
    if (wrap) wrap.classList.remove('size-missing');
    avisar(talla ? `Talla elegida: ${talla}` : 'Elige tu talla para hacer el pedido.', false);
    enlazar();
  }
  function elegir(t){
    if (!producto()) return;
    talla = t;
    const k = clave();
    if (k) { try { sessionStorage.setItem(k, t); } catch {} }
    pintar();
  }
  function pedirTalla(){
    if (wrap) {
      wrap.classList.add('size-missing');
      try { wrap.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch {}
    }
    avisar('Primero elige tu talla (S, M o L).', true);
    try { botones[0] && botones[0].focus(); } catch {}
  }

  function urlCompartir(p){
    if (!p || !p.id) return location.href;
    const base = (location && location.origin && location.origin !== 'null') ? location.origin : 'https://marasport.netlify.app';
    return `${base}/p/${encodeURIComponent(p.id)}.html`;
  }
  function href(){
    const p = producto();
    const titulo = (document.getElementById('pTitle')?.textContent || '').trim();
    const datos = { name: (p && p.name) || titulo || 'este producto', price: p ? p.price : 0, size: talla, url: urlCompartir(p) };
    const escritorio = !/Mobi|Android|iPhone/i.test(navigator.userAgent);
    return window.MaraCart.productWhatsappHref(datos, escritorio);
  }
  function enlazar(){
    if (!buy || !window.MaraCart) return;
    const p = producto();
    if (!p) {
      buy.setAttribute('aria-disabled', 'true');
      if (typeof buy.removeAttribute === 'function') buy.removeAttribute('href');
      else buy.setAttribute('href', '');
      return;
    }
    if (typeof buy.removeAttribute === 'function') buy.removeAttribute('aria-disabled');
    else buy.setAttribute('aria-disabled', 'false');
    try { buy.setAttribute('href', href()); } catch {}
    buy.setAttribute('target', '_blank');
    buy.setAttribute('rel', 'noopener noreferrer');
  }

  botones.forEach(b => b.addEventListener('click', () => elegir(b.getAttribute('data-size'))));

  if (buy) buy.addEventListener('click', (e) => {
    if (!producto()) { e.preventDefault(); return; }
    if (!talla) { e.preventDefault(); pedirTalla(); return; }
    enlazar();
  });

  if (add) add.addEventListener('click', (e) => {
    e.preventDefault();
    const p = producto();
    if (!p || !window.MaraCart) return;
    if (!talla) { pedirTalla(); return; }
    window.MaraCart.addById(p.id, 1, talla);
    const label = add.querySelector('span');
    const old = label ? label.textContent : '';
    if (label) label.textContent = `Agregado (${talla})`;
    add.disabled = true;
    setTimeout(() => {
      if (label) label.textContent = old;
      add.disabled = false;
      try { window.MaraCart.renderCount(); } catch {}
    }, 900);
  });

  function iniciar(){
    if (!producto()) {
      talla = '';
      enlazar();
      return;
    }
    try { const k = clave(); const g = k ? sessionStorage.getItem(k) : ''; if (g && botones.some(b => b.getAttribute('data-size') === g)) talla = g; } catch {}
    pintar();
  }
  // El catálogo y el producto actual se cargan con «defer»: esperar a que la página esté lista.
  iniciar();
  document.addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 0));
  window.addEventListener('pageshow', enlazar);

  window.MaraTalla = { get: () => talla, set: elegir };
})();

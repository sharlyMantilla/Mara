// Página de producto: descripción propia de cada prenda y guía de tallas con asesoría por WhatsApp.
(function(){
  const PHONE = '573155964247';
  const $ = id => document.getElementById(id);

  function producto(){
    if (window.PRODUCT_NOT_FOUND) return null;
    if (window.CURRENT_PRODUCT) return window.CURRENT_PRODUCT;
    const lista = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
    const pathMatch = (location && location.pathname || '').match(/\/p\/([^/]+)\.html$/i);
    const raw = (window.STATIC_PRODUCT_ID || new URLSearchParams(location.search).get('id') || (pathMatch ? decodeURIComponent(pathMatch[1]) : '') || '').trim();
    const id = raw === 'camiseta-oversize-negra-4' ? 'camiseta-oversize-negra' : raw;
    return id ? (lista.find(p => p && p.id === id) || null) : null;
  }

  function pintar(){
    const p = producto();
    const ficha = p && typeof window.fichaDeProducto === 'function' ? window.fichaDeProducto(p) : null;
    if (!ficha) return false;

    const desc = $('pDesc');
    if (desc) desc.textContent = ficha.descripcion;
    const puntos = $('pPuntos');
    if (puntos) {
      puntos.innerHTML = '';
      ficha.puntos.forEach(t => { const li = document.createElement('li'); li.textContent = t; puntos.appendChild(li); });
    }

    // Guía de tallas
    const tallas = window.MARA_TALLAS || { filas: [] };
    const filas = $('guiaFilas');
    if (filas) {
      filas.innerHTML = '';
      tallas.filas.forEach(f => {
        const tr = document.createElement('tr');
        [['th', f.talla], ['td', f.busto], ['td', f.cintura], ['td', f.cadera]].forEach(([tag, txt]) => {
          const c = document.createElement(tag); if (tag === 'th') c.setAttribute('scope', 'row'); c.textContent = txt; tr.appendChild(c);
        });
        filas.appendChild(tr);
      });
    }
    const consejo = $('guiaConsejo');
    if (consejo) consejo.textContent = `Para ${p.name}: ${ficha.talla}`;
    const wa = $('guiaWhats');
    if (wa) {
      const msg = `Hola Dariela, necesito ayuda con mi talla para ${p.name}. Mis medidas son: busto __ cm, cintura __ cm, cadera __ cm. (web: ficha)`;
      wa.setAttribute('href', `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`);
    }
    return true;
  }

  // Abrir y cerrar la guía
  const guia = $('guiaTallas');
  const abrir = $('guiaAbrir');
  function mostrar(){
    if (!guia) return;
    pintar();
    guia.classList.remove('hidden');
    guia.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const x = guia.querySelector('.guia-x'); if (x) x.focus();
  }
  function ocultar(){
    if (!guia || guia.classList.contains('hidden')) return;
    guia.classList.add('hidden');
    guia.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (abrir) abrir.focus();
  }
  if (abrir) abrir.addEventListener('click', mostrar);
  if (guia) guia.querySelectorAll('[data-guia-cerrar]').forEach(el => el.addEventListener('click', ocultar));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') ocultar(); });

  pintar();
  // El producto definitivo queda listo al terminar de cargar la página.
  document.addEventListener('DOMContentLoaded', () => setTimeout(pintar, 0));

  window.MaraFicha = { pintar, mostrar, ocultar };
})();

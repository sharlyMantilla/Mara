// Carrito básico para Mara (localStorage)
// Cada renglón del carrito es una prenda en una talla: la misma prenda en S y en M son dos renglones.
(function(){
  const KEY = 'mara_cart';
  const ENVIO_GRATIS_DESDE = 0; // Mínimo en COP para todos los destinos. Cero desactiva la promoción.
  const PHONE = '573177653770'; // WhatsApp de Mara
  const PAGO_NUMERO = '315 596 4247'; // Número para pagar por Nequi. No es el WhatsApp.
  // Llave Bre-B confirmada por Sharly el 20 de diciembre de 2026: es el mismo número de Nequi.
  // Vacía = la página no muestra ninguna llave y la clienta la pide por WhatsApp.
  const BREB_LLAVE = '315 596 4247';
  const MEDIOS_PAGO = { recibir: 'al recibir', nequi: 'Nequi', breb: 'Bre-B' };
  let medioPago = 'recibir'; // Forma de pago elegida en el carrito
  const SIZES = ['S','M','L'];

  function cleanSize(size){
    const s = String(size == null ? '' : size).trim().toUpperCase();
    return SIZES.includes(s) ? s : '';
  }
  // Identificador del renglón: prenda + talla (sin talla = solo la prenda, como en carritos antiguos)
  function keyOf(item){ return item && item.size ? `${item.id}::${item.size}` : String(item && item.id); }
  function makeKey(id, size){ const s = cleanSize(size); return s ? `${id}::${s}` : String(id); }

  function load(){
    try { const v = JSON.parse(localStorage.getItem(KEY)||'[]'); return Array.isArray(v)? v : []; }
    catch { return []; }
  }
  function save(list){
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
    renderCount();
  }
  function getById(id){
    const list = (window.PRODUCTS||[]);
    return list.find(p => p.id === id) || null;
  }
  // Inventario real (assets/inventario.js): solo se agrega lo que está disponible y nunca más unidades de las que existen.
  function inv(){ return window.MaraInventario || null; }
  function tope(n){ const i = inv(); return i ? Math.min(n, i.maximo()) : n; }
  function addById(id, qty=1, size){
    if (inv() && catalogoListo() && !inv().disponible(id)) return false;
    const talla = cleanSize((inv() && inv().tallaUnica(id)) || size);
    function attempt(tries){
      const p = getById(id);
      if (p) {
        const cart = load();
        const k = makeKey(p.id, talla);
        const i = cart.findIndex(x => keyOf(x) === k);
        if (i >= 0) cart[i].qty = tope((cart[i].qty||0) + qty);
        else {
          const item = { id: p.id, name: p.name, price: p.price, qty: tope(qty) };
          if (talla) item.size = talla;
          cart.push(item);
        }
        save(cart);
      } else if ((tries||0) < 12) {
        setTimeout(() => attempt((tries||0) + 1), 120);
      }
    }
    attempt(0);
  }
  function setQty(key, qty){
    const cart = load();
    const i = cart.findIndex(x => keyOf(x) === key);
    if (i < 0) return;
    cart[i].qty = tope(Math.max(1, parseInt(qty||1,10) || 1));
    save(cart);
  }
  function inc(key, d){
    const cart = load();
    const i = cart.findIndex(x => keyOf(x) === key);
    if (i < 0) return;
    cart[i].qty = tope(Math.max(1, (cart[i].qty||1) + d));
    save(cart);
  }
  // Cambia la talla de un renglón; si ya hay otro renglón con esa prenda y talla, los une.
  function setSize(key, size){
    const talla = cleanSize(size);
    const cart = load();
    const i = cart.findIndex(x => keyOf(x) === key);
    if (i < 0) return;
    const item = cart[i];
    const nueva = makeKey(item.id, talla);
    if (nueva === key) return;
    const j = cart.findIndex((x, n) => n !== i && keyOf(x) === nueva);
    if (j >= 0) { cart[j].qty = (cart[j].qty||1) + (item.qty||1); cart.splice(i, 1); }
    else if (talla) item.size = talla; else delete item.size;
    save(cart);
  }
  function remove(key){ save(load().filter(x => keyOf(x) !== key)); }
  function clear(){ save([]); }
  function count(){ return load().reduce((a,x)=>a+(x.qty||1),0); }
  
  // --- Precios vigentes ---
  function catalogoListo(){ return Array.isArray(window.PRODUCTS) && window.PRODUCTS.length > 0; }
  function vigente(item){
    const listo = catalogoListo();
    const p = listo && item ? getById(item.id) : null;
    const falta = listo && !p;
    const precio = p && typeof p.price === 'number' ? p.price : (falta ? 0 : ((item && item.price) || 0));
    return { producto: p, falta, precio, nombre: (p && p.name) || (item && item.name) || '' };
  }

  function revisar(){
    const cambios = [], faltan = [];
    load().forEach(item => {
      const v = vigente(item);
      if (v.falta) faltan.push({ key: keyOf(item), id: item.id, name: item.name || item.id });
      else if (v.producto && item.price !== v.precio) cambios.push({ key: keyOf(item), id: item.id, name: v.nombre, antes: item.price || 0, ahora: v.precio });
    });
    return { cambios, faltan, sinCatalogo: !catalogoListo() && load().length > 0 };
  }
  function aceptarPrecios(){
    const cart = load();
    cart.forEach(item => { const v = vigente(item); if (v.producto) { item.price = v.precio; item.name = v.nombre; } });
    save(cart);
  }
  function quitarFaltantes(){ save(load().filter(item => !vigente(item).falta)); }
  function total(){ return load().reduce((a,x)=>a+vigente(x).precio*(x.qty||1),0); }
  function missingSize(){ return load().filter(x => !x.size && !vigente(x).falta).length; }
  function priceToCOP(n){ try { return (n||0).toLocaleString('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}); } catch { return `$${n}`; } }

  function renderCount(){
    const c = String(count());
    document.querySelectorAll('.js-cart-count').forEach(el => { el.textContent = c; el.classList.toggle('hidden', c==='0'); });
  }

  function sizeLabel(item){ return item.size ? `Talla ${item.size}` : 'Talla por confirmar'; }
  function cartToText(){
    const cart = load();
    if (!cart.length) return 'Carrito vacío';
    if (!catalogoListo()) return cart.map(p => `• ${p.name || p.id} — ${sizeLabel(p)} x${p.qty} — precio por confirmar`).join('\n');
    const lines = cart.map(p => ({ p, v: vigente(p) })).filter(x => !x.v.falta)
      .map(({p, v}) => `• ${v.nombre} — ${sizeLabel(p)} x${p.qty} — ${priceToCOP(v.precio)}`);
    if (!lines.length) return 'Carrito vacío';
    return lines.join('\n');
  }
  function totalTexto(){ return catalogoListo() ? priceToCOP(total()) : 'por confirmar'; }
  function envioGratis(){
    if (!Number.isSafeInteger(ENVIO_GRATIS_DESDE) || ENVIO_GRATIS_DESDE <= 0 || !catalogoListo()) return null;
    const importe = total();
    if (!Number.isSafeInteger(importe) || importe <= 0) return null;
    const faltan = Math.max(0, ENVIO_GRATIS_DESDE - importe);
    return { minimo: ENVIO_GRATIS_DESDE, faltan, alcanzado: faltan === 0 };
  }
  // --- Prendas que combinan ---
  // Sugiere hasta `max` prendas del catálogo vigente, una por categoría, de categorías que aún no están
  // en el carrito (si hay licras propone camiseta, set...). Prefiere el mismo color de la primera prenda.
  const COMBINA = {
    'licras largas': ['camisetas oversize', 'sets', 'licras cortas'],
    'licras cortas': ['camisetas oversize', 'sets', 'licras largas'],
    'camisetas oversize': ['licras largas', 'licras cortas', 'sets'],
    'sets': ['camisetas oversize', 'licras largas', 'licras cortas']
  };
  function categoriaDe(p){ return p && Array.isArray(p.cats) && p.cats.length ? String(p.cats[0]) : ''; }
  function sugeridos(max){
    const tope = Math.max(0, max == null ? 3 : max);
    if (!catalogoListo() || !tope) return [];
    const enCarrito = load().map(item => getById(item.id)).filter(Boolean);
    if (!enCarrito.length) return [];
    const ids = new Set(enCarrito.map(p => p.id));
    const yaTiene = new Set(enCarrito.map(categoriaDe));
    const orden = (COMBINA[categoriaDe(enCarrito[0])] || Object.keys(COMBINA)).filter(c => !yaTiene.has(c));
    const color = String(enCarrito[0].id).split('-').pop().slice(0, 4);
    const out = [];
    for (const cat of orden) {
      const libres = window.PRODUCTS.filter(p => p && categoriaDe(p) === cat && !ids.has(p.id) && typeof p.price === 'number' && p.price > 0 && (!inv() || inv().disponible(p)));
      const elegido = libres.find(p => String(p.id).split('-').pop().slice(0, 4) === color) || libres[0];
      if (elegido) out.push(elegido);
      if (out.length >= tope) break;
    }
    return out;
  }

  // Marca corta y legible al final de cada mensaje prellenado (sin datos personales ni servicios externos).
  function originTag(origen){
    const o = String(origen || '').trim();
    if (!o) return '';
    return o.startsWith('(web:') ? o : `(web: ${o})`;
  }
  function waLink(msg){ return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`; }
  function whatsappHref(extra){
    const lineas = [
      'Hola, quiero este pedido:',
      cartToText(),
      '',
      `Total: ${totalTexto()}`
    ];
    if (envioGratis()?.alcanzado) lineas.push('Envío gratis');
    if (extra) lineas.push(extra);
    lineas.push('', lineaPago('recibir'), originTag('carrito'));
    return waLink(lineas.join('\n'));
  }
  // Forma de pago: el pedido siempre se envía por WhatsApp al número de la tienda y lleva una línea «Pago: …».
  // El pago no se hace desde la página. whatsappHref es el pedido con pago al recibir; nequiHref, con Nequi o Bre-B.
  function setMedioPago(m){ medioPago = Object.prototype.hasOwnProperty.call(MEDIOS_PAGO, m) ? m : 'recibir'; return medioPago; }
  function getMedioPago(){ return medioPago; }
  function lineaPago(medio){
    if (medio === 'nequi') return `Pago: Nequi al ${PAGO_NUMERO}. Te envío el comprobante por aquí.`;
    if (medio === 'breb') return BREB_LLAVE
      ? `Pago: Bre-B a la llave ${BREB_LLAVE}. Te envío el comprobante por aquí.`
      : 'Pago: Bre-B. ¿Me envías la llave para hacer el pago?';
    return 'Pago: al recibir (contraentrega), si está habilitado en mi ciudad.';
  }
  function nequiHref(extra){
    const medio = medioPago === 'breb' ? 'breb' : 'nequi';
    const lineas = [
      `Hola, quiero pagar este pedido por ${MEDIOS_PAGO[medio]}:`,
      cartToText(),
      '',
      `Total: ${totalTexto()}`
    ];
    if (envioGratis()?.alcanzado) lineas.push('Envío gratis');
    if (extra) lineas.push(extra);
    lineas.push('', lineaPago(medio), originTag('nequi'));
    return waLink(lineas.join('\n'));
  }
  function productMessage(o){
    o = o || {};
    const talla = cleanSize(o.size);
    const partes = [`Hola Mara, quiero comprar ${o.name || 'este producto'}`];
    partes.push(talla ? `Talla ${talla}` : 'Talla por confirmar');
    if (typeof o.price === 'number' && o.price > 0) partes.push(`Precio ${priceToCOP(o.price)}`);
    const msg = partes.join(' — ') + '.' + (o.url ? ` Link: ${o.url}` : '');
    const tag = originTag(o.origin || 'ficha');
    return tag ? `${msg} ${tag}` : msg;
  }
  function productWhatsappHref(o, desktop){
    const msg = productMessage(o);
    return desktop ? `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(msg)}` : waLink(msg);
  }

  window.MaraCart = {
    SIZES, load, save, addById, setQty, inc, setSize, remove, clear, count, total, missingSize, catalogoListo, vigente, revisar, sugeridos, aceptarPrecios, quitarFaltantes, keyOf, priceToCOP, renderCount,
    originTag, cartToText, whatsappHref, nequiHref, productMessage, productWhatsappHref, envioGratis, PAGO_NUMERO, BREB_LLAVE, setMedioPago, getMedioPago
  };

  document.addEventListener('DOMContentLoaded', renderCount);
})();

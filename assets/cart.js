// Carrito básico para Mara (localStorage)
// Cada renglón del carrito es una prenda en una talla: la misma prenda en S y en M son dos renglones.
(function(){
  const KEY = 'mara_cart';
  const PHONE = '573155964247'; // WhatsApp Mara (Dariela)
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
  function addById(id, qty=1, size){
    const talla = cleanSize(size);
    function attempt(tries){
      const p = getById(id);
      if (p) {
        const cart = load();
        const k = makeKey(p.id, talla);
        const i = cart.findIndex(x => keyOf(x) === k);
        if (i >= 0) cart[i].qty = (cart[i].qty||0) + qty;
        else {
          const item = { id: p.id, name: p.name, price: p.price, qty: qty };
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
    cart[i].qty = Math.max(1, parseInt(qty||1,10) || 1);
    save(cart);
  }
  function inc(key, d){
    const cart = load();
    const i = cart.findIndex(x => keyOf(x) === key);
    if (i < 0) return;
    cart[i].qty = Math.max(1, (cart[i].qty||1) + d);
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
  // El carrito guarda el precio del día en que se agregó la prenda. Para no cobrar un valor viejo,
  // el total y el mensaje salen siempre del catálogo actual; lo guardado solo sirve para avisar del cambio.
  function catalogoListo(){ return Array.isArray(window.PRODUCTS) && window.PRODUCTS.length > 0; }
  // Estado de un renglón: prenda vigente (o null), si ya no existe, y precio y nombre que valen hoy.
  function vigente(item){
    const listo = catalogoListo();
    const p = listo && item ? getById(item.id) : null;
    const falta = listo && !p;
    const precio = p && typeof p.price === 'number' ? p.price : (falta ? 0 : ((item && item.price) || 0));
    return { producto: p, falta, precio, nombre: (p && p.name) || (item && item.name) || '' };
  }
  // Qué cambió desde que la clienta armó el carrito: precios distintos y prendas que ya no están.
  function revisar(){
    const cambios = [], faltan = [];
    load().forEach(item => {
      const v = vigente(item);
      if (v.falta) faltan.push({ key: keyOf(item), id: item.id, name: item.name || item.id });
      else if (v.producto && item.price !== v.precio) cambios.push({ key: keyOf(item), id: item.id, name: v.nombre, antes: item.price || 0, ahora: v.precio });
    });
    // Sin catálogo (falló la carga) no hay con qué confirmar precios: no se puede cotizar.
    return { cambios, faltan, sinCatalogo: !catalogoListo() && load().length > 0 };
  }
  // La clienta ya vio los precios nuevos: se guardan en el carrito (cantidades y tallas no se tocan).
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
    // Sin catálogo no se cotiza: se listan las prendas sin el precio guardado, que puede ser viejo.
    if (!catalogoListo()) return cart.map(p => `• ${p.name || p.id} — ${sizeLabel(p)} x${p.qty} — precio por confirmar`).join('\n');
    // Solo prendas que siguen en el catálogo, con el nombre y el precio de hoy.
    const lines = cart.map(p => ({ p, v: vigente(p) })).filter(x => !x.v.falta)
      .map(({p, v}) => `• ${v.nombre} — ${sizeLabel(p)} x${p.qty} — ${priceToCOP(v.precio)}`);
    if (!lines.length) return 'Carrito vacío';
    return lines.join('\n');
  }
  function totalTexto(){ return catalogoListo() ? priceToCOP(total()) : 'por confirmar'; }
  function waLink(msg){ return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`; }
  function whatsappHref(extra){
    const msg = [
      'Hola, quiero este pedido:',
      cartToText(),
      '',
      `Total: ${totalTexto()}`,
      extra || ''
    ].join('\n');
    return waLink(msg);
  }
  // Pago con Nequi: abre WhatsApp con el pedido listo y pide los datos o el QR de Nequi para pagar.
  function nequiHref(extra){
    const msg = [
      'Hola, quiero pagar este pedido con Nequi:',
      cartToText(),
      '',
      `Total: ${totalTexto()}`,
      extra || '',
      '',
      '¿Me envías el número o el QR de Nequi para hacer el pago?'
    ].join('\n');
    return waLink(msg);
  }
  // Mensaje de compra directa desde la página de una prenda (nombre, talla, precio y enlace).
  function productMessage(o){
    o = o || {};
    const talla = cleanSize(o.size);
    const partes = [`Hola Dariela, quiero comprar ${o.name || 'este producto'}`];
    partes.push(talla ? `Talla ${talla}` : 'Talla por confirmar');
    if (typeof o.price === 'number' && o.price > 0) partes.push(`Precio ${priceToCOP(o.price)}`);
    return partes.join(' — ') + '.' + (o.url ? ` Link: ${o.url}` : '');
  }
  function productWhatsappHref(o, desktop){
    const msg = productMessage(o);
    return desktop ? `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(msg)}` : waLink(msg);
  }

  // Exponer API
  window.MaraCart = {
    SIZES, load, save, addById, setQty, inc, setSize, remove, clear, count, total, missingSize, catalogoListo, vigente, revisar, aceptarPrecios, quitarFaltantes, keyOf, priceToCOP, renderCount,
    cartToText, whatsappHref, nequiHref, productMessage, productWhatsappHref
  };

  // Actualizar contadores al abrir la página
  document.addEventListener('DOMContentLoaded', renderCount);
})();

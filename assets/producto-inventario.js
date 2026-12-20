// Ficha de producto según el inventario real (assets/inventario.js).
// Disponible: avisa que es pieza única y, si se conoce, deja solo la talla que existe.
// Vendido o por llegar: quita talla y botones de compra y ofrece «Avísame» por WhatsApp.
(function(){
  function idActual(){
    var m = location.pathname.match(/\/p\/([^\/]+)\.html$/);
    var crudo = m ? decodeURIComponent(m[1]) : (new URLSearchParams(location.search).get('id') || '');
    return window.maraIdCanonico ? window.maraIdCanonico(crudo) : crudo;
  }
  function aplicar(){
    var inv = window.MaraInventario;
    var titulo = document.getElementById('pTitle');
    var tallas = document.getElementById('sizeOptions');
    if (!inv || !titulo || !tallas || document.getElementById('mtEstado')) return;
    var id = idActual();
    var p = (window.PRODUCTS || []).find(function(x){ return x && x.id === id; });
    if (!p) return;
    var est = inv.estado(p);

    var etq = document.createElement('span');
    etq.id = 'mtEstado';
    etq.className = 'mt-etq mt-etq--' + (est === 'disponible' ? 'unica' : est);
    etq.textContent = est === 'disponible' ? 'Pieza única · queda 1' : inv.etiqueta(p);
    var fila = titulo.parentElement;
    fila.parentElement.insertBefore(etq, fila);

    var hint = document.getElementById('sizeHint');
    if (est === 'disponible') {
      var unica = inv.tallaUnica(p);
      if (unica) {
        var hay = false;
        tallas.querySelectorAll('[data-size]').forEach(function(b){
          if (String(b.dataset.size).toUpperCase() === unica) { hay = true; if (b.getAttribute('aria-pressed') !== 'true') b.click(); }
          else b.hidden = true;
        });
        if (hay && hint) hint.textContent = 'Esta pieza única es talla ' + unica + '.';
      } else if (hint && !/una unidad/.test(hint.textContent)) {
        var nota = document.createElement('p');
        nota.id = 'mtUnidad'; nota.className = 'mt-nota-unidad';
        nota.textContent = 'Solo hay una unidad de este set. Te confirmamos la talla por WhatsApp antes de despachar.';
        hint.parentElement.appendChild(nota);
      }
      return;
    }

    document.body.classList.add('mt-sin-existencias');
    var bloqueTallas = tallas.parentElement;
    var acciones = document.getElementById('buyWhats') && document.getElementById('buyWhats').parentElement;
    if (bloqueTallas) bloqueTallas.hidden = true;
    ['buyWhats', 'addToCart'].forEach(function(i){ var el = document.getElementById(i); if (el) el.hidden = true; });
    var caja = document.createElement('div');
    caja.id = 'mtAviso'; caja.className = 'mt-aviso';
    var texto = document.createElement('p');
    texto.textContent = est === 'vendido'
      ? 'Este set era pieza única y ya se vendió. Si quieres uno igual, dinos y te avisamos si vuelve.'
      : 'Esta prenda todavía no está en inventario. Dinos que te interesa y te escribimos apenas llegue.';
    var boton = document.createElement('a');
    boton.className = 'mt-btn'; boton.target = '_blank'; boton.rel = 'noopener noreferrer';
    boton.href = inv.avisoHref(p); boton.textContent = est === 'vendido' ? 'Avísame si vuelve' : 'Avísame cuando llegue';
    var otros = document.createElement('a');
    otros.className = 'mt-btn mt-btn--linea'; otros.href = 'tienda.html?cat=sets'; otros.textContent = 'Ver sets disponibles';
    var fila2 = document.createElement('div'); fila2.className = 'mt-aviso-acciones';
    fila2.appendChild(boton); fila2.appendChild(otros);
    caja.appendChild(texto); caja.appendChild(fila2);
    if (acciones) acciones.parentElement.insertBefore(caja, acciones);
  }
  function listo(){ aplicar(); setTimeout(aplicar, 400); setTimeout(aplicar, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', listo); else listo();
  window.addEventListener('load', aplicar);
})();

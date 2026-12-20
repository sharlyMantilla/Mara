// De dónde llegó la clienta (Instagram, una historia, un estado, una amiga…), para saber qué canal trae chats.
// Si entra con ?desde=instagram se recuerda mientras dure la pestaña y se añade dentro de la marca final de
// los mensajes de WhatsApp: «(web: ficha)» pasa a «(web: ficha · instagram)». Sin ese dato no cambia nada.
// No usa servicios externos ni guarda datos personales: solo una palabra de una lista fija.
(function(){
  var LISTA = ['instagram', 'historia', 'google', 'estado', 'amiga'];
  var CLAVE = 'mara:desde';

  function limpiar(v){
    v = String(v == null ? '' : v).trim().toLowerCase();
    return LISTA.indexOf(v) >= 0 ? v : '';
  }
  function guardada(){ try { return limpiar(sessionStorage.getItem(CLAVE)); } catch (e) { return ''; } }
  function capturar(){
    var v = '';
    try { v = limpiar(new URLSearchParams(location.search).get('desde')); } catch (e) {}
    if (v) { try { sessionStorage.setItem(CLAVE, v); } catch (e) {} }
    return v || guardada();
  }
  var actual = capturar();

  // Solo toca la marca que cierra el mensaje, y una sola vez (una marca que ya trae procedencia no coincide).
  function marcarTexto(texto){
    if (!actual) return texto;
    return String(texto).replace(/\(web: ([^()·]+)\)(\s*)$/, function(m, parte, fin){
      return '(web: ' + parte.trim() + ' · ' + actual + ')' + fin;
    });
  }
  // Enlaces al WhatsApp de la tienda (con número). El de «Compartir» no lleva número ni marca y no se toca.
  function esWhatsApp(href){ return /^https:\/\/(wa\.me\/\d|api\.whatsapp\.com\/send\?)/.test(String(href)); }
  function marcarHref(href){
    if (!actual || !esWhatsApp(href)) return href;
    return String(href).replace(/([?&]text=)([^&#]*)/, function(m, clave, valor){
      var texto;
      try { texto = decodeURIComponent(valor.replace(/\+/g, '%20')); } catch (e) { return m; }
      var nuevo = marcarTexto(texto);
      return nuevo === texto ? m : clave + encodeURIComponent(nuevo);
    });
  }
  function marcarEnlace(a){
    if (!a || !a.getAttribute) return;
    var href = a.getAttribute('href');
    if (!href) return;
    var nuevo = marcarHref(href);
    if (nuevo !== href) a.setAttribute('href', nuevo);
  }
  function repasar(){
    try { document.querySelectorAll('a[href*="wa.me/"], a[href*="api.whatsapp.com/send"]').forEach(marcarEnlace); } catch (e) {}
  }

  window.MaraProcedencia = { LISTA: LISTA.slice(), valor: function(){ return actual; }, marcarTexto: marcarTexto, marcarHref: marcarHref, repasar: repasar };

  if (!actual || typeof document === 'undefined' || !document.addEventListener) return;

  // Los enlaces fijos se marcan al cargar; los que arma cada página (ficha, carrito, flotante), cuando cambian.
  document.addEventListener('DOMContentLoaded', repasar);
  window.addEventListener('load', repasar);
  try {
    new MutationObserver(function(cambios){
      cambios.forEach(function(c){
        if (c.type === 'attributes') { if (c.target.tagName === 'A') marcarEnlace(c.target); return; }
        Array.prototype.forEach.call(c.addedNodes || [], function(n){
          if (n.nodeType !== 1) return;
          if (n.tagName === 'A') marcarEnlace(n);
          else if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll('a[href]'), marcarEnlace);
        });
      });
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  } catch (e) {}
  // Por si el navegador no avisa del cambio: justo antes de abrir el enlace se vuelve a comprobar.
  ['pointerdown', 'touchstart', 'mousedown', 'keydown', 'click'].forEach(function(tipo){
    document.addEventListener(tipo, function(ev){
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (a) marcarEnlace(a);
    }, true);
  });
})();

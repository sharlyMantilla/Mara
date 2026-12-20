// Botón «Compartir» de la ficha: la clienta le pasa la prenda a una amiga.
// Usa el menú de compartir del teléfono cuando existe; si no, abre WhatsApp SIN destinatario
// (la clienta elige a quién). Nunca abre el chat de la tienda ni envía nada por sí solo.
(() => {
  const SITIO = 'https://marasport.netlify.app';

  function datos(p){
    if (!p || !p.id || !p.name) return null;
    // «?desde=amiga» deja saber cuántos chats nacen de una prenda compartida (ver assets/procedencia.js).
    const url = SITIO + '/p/' + encodeURIComponent(p.id) + '.html?desde=amiga';
    const titulo = String(p.name).trim();
    const texto = 'Mira esta prenda de Mara: ' + titulo;
    return { titulo, texto, url, whatsapp: 'https://wa.me/?text=' + encodeURIComponent(texto + '\n' + url) };
  }

  function iniciar(){
    const boton = document.getElementById('shareBtn');
    if (!boton) return;
    const d = window.PRODUCT_NOT_FOUND ? null : datos(window.CURRENT_PRODUCT);
    if (!d) { boton.hidden = true; boton.removeAttribute('href'); return; }
    boton.href = d.whatsapp;
    boton.hidden = false;
    boton.addEventListener('click', (ev) => {
      if (typeof navigator.share !== 'function') return; // sigue el enlace de WhatsApp sin destinatario
      ev.preventDefault();
      navigator.share({ title: d.titulo, text: d.texto, url: d.url }).catch((err) => {
        if (err && err.name === 'AbortError') return; // la clienta cerró el menú
        window.open(d.whatsapp, '_blank', 'noopener');
      });
    });
  }

  window.MaraCompartir = { datos };
  // Los scripts con defer corren antes de DOMContentLoaded, cuando la ficha aún no ha fijado la prenda:
  // se espera a ese evento (la ficha registra el suyo antes, así que la prenda ya está lista).
  if (document.readyState === 'complete') iniciar();
  else window.addEventListener('DOMContentLoaded', iniciar, { once: true });
})();

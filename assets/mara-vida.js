// Movimiento de la página: palabra que cambia en el titular, fotos que siguen el cursor
// y tarjetas que aparecen al bajar. Si el visitante pidió menos movimiento, no hace nada.
(function(){
  var d = document;
  var calma = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calma || !('IntersectionObserver' in window)) return;

  // 1. Palabra que cambia: <span class="mt-gira" data-palabras="a,b,c">a</span>
  d.querySelectorAll('.mt-gira[data-palabras]').forEach(function(el){
    var lista = el.getAttribute('data-palabras').split(',').map(function(x){ return x.trim(); }).filter(Boolean);
    if (lista.length < 2) return;
    var i = 0;
    setInterval(function(){
      if (d.hidden) return;
      el.classList.add('sale');
      setTimeout(function(){
        i = (i + 1) % lista.length;
        el.textContent = lista[i];
        el.classList.remove('sale'); el.classList.add('entra');
        void el.offsetWidth;
        el.classList.remove('entra');
      }, 330);
    }, 2600);
  });

  // 2. El collage de la portada se mueve un poco con el cursor (solo con ratón).
  var hero = d.getElementById('hero'), collage = hero && hero.querySelector('.mt-collage');
  if (collage && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', function(e){
      var r = hero.getBoundingClientRect();
      collage.style.setProperty('--px', (((e.clientX - r.left) / r.width) - .5) * -18);
      collage.style.setProperty('--py', (((e.clientY - r.top) / r.height) - .5) * -14);
    });
    hero.addEventListener('pointerleave', function(){ collage.style.setProperty('--px', 0); collage.style.setProperty('--py', 0); });
  }

  // 3. Tarjetas y bloques que aparecen al bajar, uno tras otro.
  d.documentElement.classList.add('mt-vida');
  var io = new IntersectionObserver(function(entradas){
    var n = 0;
    entradas.forEach(function(e){
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--i', n++ % 6);
      e.target.classList.add('visto');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  var SEL = '#tiTrack .ti-card, #grid > article, .mt-paso, .mt-franja > *, .mt-pronto-tarjeta, #proximamente article, .atajo-cat, .mt-cabeza';
  function marcar(raiz){
    (raiz.querySelectorAll ? raiz.querySelectorAll(SEL) : []).forEach(function(el){
      if (el.hasAttribute('data-vida') || el.classList.contains('reveal')) return;
      el.setAttribute('data-vida', ''); io.observe(el);
    });
  }
  function listo(){
    marcar(d);
    // La tienda y el carrusel pintan sus tarjetas después: se marcan al llegar.
    ['tiTrack', 'grid'].forEach(function(id){
      var caja = d.getElementById(id); if (!caja) return;
      new MutationObserver(function(){ marcar(caja.parentNode || d); }).observe(caja, { childList: true });
    });
    // Seguro: si algo quedara sin verse a los 4 segundos, se muestra.
    setTimeout(function(){ d.querySelectorAll('[data-vida]:not(.visto)').forEach(function(el){ var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('visto'); }); }, 4000);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', listo); else listo();
})();

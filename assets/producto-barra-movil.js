// Barra fija inferior de compra rápida en celular para la página de producto.
// Solo aparece en pantallas pequeñas (< 768px) cuando el botón #buyWhats sale de vista.
// Reutiliza la lógica de assets/producto-pedido.js: sin talla lleva a elegirla; con talla sincroniza el enlace de WhatsApp.
(function(){
  const original = document.getElementById('buyWhats');
  const precio = document.getElementById('pPrice');
  const tallas = document.getElementById('sizeOptions');
  if (!original || !precio || !tallas || document.getElementById('maraMobileOrder')) return;

  const style = document.createElement('style');
  style.id = 'maraMobileOrderStyle';
  style.textContent = [
    '#maraMobileOrder{display:none}',
    '@media (max-width:767.98px){',
    '  #maraMobileOrder:not([hidden]){position:fixed;left:0;right:0;bottom:0;z-index:45;display:flex;align-items:center;justify-content:space-between;gap:12px;background:rgba(11,11,12,.96);backdrop-filter:blur(8px);color:#f4f4f5;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.14);box-shadow:0 -8px 24px rgba(0,0,0,.35)}',
    '  #maraMobileOrder .mmo-info{display:flex;flex-direction:column;min-width:0;line-height:1.25}',
    '  #maraMobileOrder .mmo-price{font-size:15px;font-weight:700;color:#fff;white-space:nowrap}',
    '  #maraMobileOrder .mmo-size{font-size:12px;color:#d4d4d8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '  #maraMobileOrder .mmo-cta{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:10px 14px;border-radius:12px;background:var(--brand-primary,#FFBE98);color:#0b0b0c;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap;flex-shrink:0}',
    '  #maraMobileOrder .mmo-cta:active{transform:scale(.98)}',
    '  body.mara-mobile-order-on{padding-bottom:calc(var(--mara-order-h,72px) + 8px)}',
    '  body.mara-mobile-order-on .wa-btn{bottom:calc(var(--mara-order-h,72px) + 14px)}',
    '  body.modal-open #maraMobileOrder{display:none !important}',
    '}',
  ].join('\n');
  document.head.appendChild(style);

  const bar = document.createElement('aside');
  bar.id = 'maraMobileOrder';
  bar.hidden = true;
  bar.setAttribute('aria-label', 'Compra rápida en celular');

  const info = document.createElement('div');
  info.className = 'mmo-info';
  const priceEl = document.createElement('span');
  priceEl.className = 'mmo-price';
  priceEl.id = 'maraMobileOrderPrice';
  const sizeEl = document.createElement('span');
  sizeEl.className = 'mmo-size';
  sizeEl.id = 'maraMobileOrderSize';
  info.appendChild(priceEl);
  info.appendChild(sizeEl);

  const cta = document.createElement('a');
  cta.id = 'maraMobileOrderBtn';
  cta.className = 'mmo-cta';
  cta.textContent = 'Pedir por WhatsApp';
  cta.setAttribute('target', '_blank');
  cta.setAttribute('rel', 'noopener noreferrer');

  bar.appendChild(info);
  bar.appendChild(cta);
  document.body.appendChild(bar);

  const mobile = typeof window.matchMedia === 'function'
    ? window.matchMedia('(max-width: 767.98px)')
    : { matches: false, addEventListener() {} };

  let buyVisible = true;

  function tallaActual(){
    if (window.MaraTalla && typeof window.MaraTalla.get === 'function') {
      const t = window.MaraTalla.get();
      if (t) return t;
    }
    const sel = tallas.querySelector('[data-size][aria-pressed="true"]');
    return sel ? (sel.getAttribute('data-size') || '') : '';
  }

  function sync(){
    const talla = tallaActual();
    const precioTxt = (precio.textContent || '').trim() || '$0';
    priceEl.textContent = precioTxt;
    sizeEl.textContent = talla ? `Talla ${talla}` : 'Elige tu talla';

    const origHref = original.getAttribute('href') || '';
    if (talla && origHref) {
      cta.setAttribute('href', origHref);
      cta.removeAttribute('role');
      cta.removeAttribute('tabindex');
    } else {
      cta.removeAttribute('href');
      cta.setAttribute('role', 'button');
      cta.setAttribute('tabindex', '0');
    }

    const ocultar = !mobile.matches || buyVisible || original.hidden || original.getAttribute('aria-disabled') === 'true';
    bar.hidden = ocultar;
    document.body.classList.toggle('mara-mobile-order-on', !ocultar);
    if (!ocultar) {
      const h = typeof bar.getBoundingClientRect === 'function' ? Math.ceil(bar.getBoundingClientRect().height) : 0;
      document.body.style.setProperty('--mara-order-h', `${h > 0 ? h : 72}px`);
    }
  }

  function onActivate(e){
    if (bar.hidden) { e.preventDefault(); return; }
    sync();
    if (!tallaActual()) {
      e.preventDefault();
      original.click();
    }
  }

  cta.addEventListener('click', onActivate);
  cta.addEventListener('keydown', (e) => {
    if (!cta.hasAttribute('href') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onActivate(e);
    }
  });

  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', sync);
  else if (typeof mobile.addListener === 'function') mobile.addListener(sync);

  if (typeof MutationObserver === 'function') {
    const obs = new MutationObserver(sync);
    obs.observe(tallas, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    obs.observe(precio, { childList: true, subtree: true, characterData: true });
    obs.observe(original, { attributes: true, attributeFilter: ['href', 'hidden', 'aria-disabled'] });
  }

  if (typeof IntersectionObserver === 'function') {
    new IntersectionObserver((entries) => {
      const entry = entries && entries[0];
      if (!entry) return;
      buyVisible = !!entry.isIntersecting;
      sync();
    }, { threshold: 0 }).observe(original);
  } else {
    buyVisible = false;
  }

  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(sync).observe(bar);
  }

  document.addEventListener('DOMContentLoaded', () => setTimeout(sync, 0));
  window.addEventListener('pageshow', sync);
  sync();

  window.MaraMobileOrder = {
    sync,
    setBuyVisible(v){ buyVisible = !!v; sync(); },
  };
})();

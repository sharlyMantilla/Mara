// Solo en portada y tienda. La X dura hasta cerrar la pestaña.
(() => {
  const cart = window.MaraCart;
  if (!cart) return;
  const key = 'mara:cartReminderDismissed';
  let dismissed = false;
  let bar;
  function refresh() {
    try { dismissed = dismissed || sessionStorage.getItem(key) === '1'; } catch {}
    const count = Number(cart.count());
    if (dismissed || !Number.isInteger(count) || count < 1) {
      if (bar) bar.hidden = true;
      return;
    }
    if (!bar) {
      bar = document.createElement('aside');
      bar.id = 'cartReminder';
      bar.setAttribute('aria-label', 'Pedido pendiente');
      bar.innerHTML = '<a href="carrito.html"><span></span><strong>Terminar pedido</strong></a>' +
        '<button type="button" aria-label="Ocultar recordatorio durante esta visita">×</button>';
      bar.querySelector('button').addEventListener('click', () => {
        dismissed = true;
        try { sessionStorage.setItem(key, '1'); } catch {}
        bar.hidden = true;
      });
      document.body.appendChild(bar);
    }
    bar.querySelector('span').textContent = count === 1
      ? 'Tienes 1 prenda esperando' : 'Tienes ' + count + ' prendas esperando';
    bar.hidden = false;
  }
  // La tienda actualiza el contador del encabezado al agregar una talla.
  const badge = document.querySelector('.js-cart-count');
  if (badge) new MutationObserver(refresh).observe(badge, { childList: true, characterData: true, subtree: true });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', e => {
    if (e.key === 'mara_cart' || e.key === null) refresh();
  });
  refresh();
})();

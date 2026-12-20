// Selector inline de talla (S, M, L) para tarjetas de tienda.html y relacionados en producto.html.
// Al tocar «Agregar» se muestran los botones S, M y L en la misma tarjeta; sin elegir talla no se agrega al carrito.
(function(){
  const DEFAULT_SIZES = ['S', 'M', 'L'];
  let globalListenersReady = false;

  function sizes(){
    const s = window.MaraCart && Array.isArray(window.MaraCart.SIZES) && window.MaraCart.SIZES.length
      ? window.MaraCart.SIZES
      : DEFAULT_SIZES;
    return s;
  }

  function decodeId(raw){
    try { return decodeURIComponent(String(raw || '')); } catch { return String(raw || ''); }
  }

  function closePicker(picker){
    if (!picker) return;
    const card = picker.closest('article') || picker.parentElement;
    if (card) {
      const btn = card.querySelector('button[data-add]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    picker.remove();
  }

  function closeAll(root){
    const scope = root || document;
    scope.querySelectorAll('[data-card-size-picker]').forEach(closePicker);
  }

  function feedbackAdded(addBtn, talla){
    if (!addBtn) return;
    const label = addBtn.querySelector('span');
    if (label) {
      const old = label.dataset.origLabel || label.textContent || 'Agregar';
      label.dataset.origLabel = old;
      label.textContent = `Agregado (${talla})`;
      addBtn.disabled = true;
      setTimeout(() => {
        label.textContent = old;
        addBtn.disabled = false;
        try { window.MaraCart && window.MaraCart.renderCount(); } catch {}
      }, 900);
    } else {
      const old = addBtn.dataset.origLabel || addBtn.textContent || 'Agregar';
      addBtn.dataset.origLabel = old;
      addBtn.textContent = `Agregado (${talla})`;
      addBtn.disabled = true;
      setTimeout(() => {
        addBtn.textContent = old;
        addBtn.disabled = false;
        try { window.MaraCart && window.MaraCart.renderCount(); } catch {}
      }, 900);
    }
  }

  function pick(id, talla, addBtn, picker){
    const cleanId = decodeId(id);
    const cleanSize = String(talla || '').trim().toUpperCase();
    if (!cleanId || !sizes().includes(cleanSize) || !window.MaraCart) return false;
    window.MaraCart.addById(cleanId, 1, cleanSize);
    closePicker(picker);
    feedbackAdded(addBtn, cleanSize);
    try { window.MaraCart.renderCount(); } catch {}
    return true;
  }

  function buildPicker(id){
    const box = document.createElement('div');
    box.setAttribute('data-card-size-picker', '');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Elige tu talla');
    box.className = 'mt-2 flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-100';

    const label = document.createElement('span');
    label.className = 'text-xs font-medium text-zinc-600 mr-1';
    label.textContent = 'Elige talla:';
    box.appendChild(label);

    sizes().forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-pick-size', t);
      b.setAttribute('data-pick-id', id);
      b.setAttribute('aria-label', `Agregar talla ${t}`);
      b.className = 'inline-flex items-center justify-center min-w-[2.1rem] h-8 px-2.5 rounded-lg border border-zinc-300 bg-white text-zinc-900 text-xs font-semibold hover:bg-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition';
      b.textContent = t;
      box.appendChild(b);
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.setAttribute('data-pick-close', '');
    closeBtn.setAttribute('aria-label', 'Cerrar selector de talla');
    closeBtn.className = 'ml-auto inline-flex items-center justify-center h-7 w-7 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 text-sm';
    closeBtn.textContent = '×';
    box.appendChild(closeBtn);

    return box;
  }

  function open(addBtn, container){
    if (!addBtn) return null;
    const id = decodeId(addBtn.getAttribute('data-add'));
    if (!id) return null;
    const card = addBtn.closest('article') || addBtn.parentElement;
    if (!card) return null;

    const existing = card.querySelector('[data-card-size-picker]');
    if (existing) {
      closePicker(existing);
      return null;
    }

    closeAll(container || document);
    const picker = buildPicker(id);
    const actionsRow = addBtn.closest('[data-fav-card]');
    const host = (actionsRow && actionsRow.parentElement) || card;
    host.appendChild(picker);
    addBtn.setAttribute('aria-expanded', 'true');
    const first = picker.querySelector('[data-pick-size]');
    try { first && first.focus(); } catch {}
    return picker;
  }

  function ensureGlobalListeners(){
    if (globalListenersReady) return;
    globalListenersReady = true;
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && (e.target.closest('[data-card-size-picker]') || e.target.closest('button[data-add]'))) return;
      closeAll(document);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll(document);
    });
  }

  function bind(container){
    if (!container || (container.dataset && container.dataset.sizePickerBound === '1')) return;
    if (container.dataset) container.dataset.sizePickerBound = '1';
    ensureGlobalListeners();

    container.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || !target.closest) return;

      const sizeBtn = target.closest('[data-pick-size]');
      if (sizeBtn) {
        e.preventDefault();
        const picker = sizeBtn.closest('[data-card-size-picker]');
        const card = sizeBtn.closest('article') || (picker && picker.parentElement);
        const addBtn = card ? card.querySelector('button[data-add]') : null;
        pick(sizeBtn.getAttribute('data-pick-id'), sizeBtn.getAttribute('data-pick-size'), addBtn, picker);
        return;
      }

      const closeBtn = target.closest('[data-pick-close]');
      if (closeBtn) {
        e.preventDefault();
        const picker = closeBtn.closest('[data-card-size-picker]');
        const card = closeBtn.closest('article') || (picker && picker.parentElement);
        const addBtn = card ? card.querySelector('button[data-add]') : null;
        closePicker(picker);
        try { addBtn && addBtn.focus(); } catch {}
        return;
      }

      const addBtn = target.closest('button[data-add]');
      if (addBtn) {
        e.preventDefault();
        open(addBtn, container);
      }
    });
  }

  window.MaraCardSizePicker = { bind, open, closeAll, pick };
})();

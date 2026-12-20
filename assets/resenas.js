// Solo material autorizado para la ficha web. Todo lo que se escriba aquí es público.
(() => {
  const resenas = [
    // { prenda: 'ID-DE-LA-PRENDA', nombre: '', ciudad: '', talla: '', texto: 'TEXTO AUTORIZADO', fecha: 'AAAA-MM-DD', foto: '' },
  ];
  const limpio = value => typeof value === 'string' ? value.trim() : '';
  window.addEventListener('DOMContentLoaded', () => {
    const producto = window.CURRENT_PRODUCT;
    const seccion = document.getElementById('resenas');
    const lista = document.getElementById('resenasLista');
    if (!seccion || !lista || !producto?.id || window.PRODUCT_NOT_FOUND) return;

    for (const r of resenas) {
      if (!r || r.prenda !== producto.id || !limpio(r.texto)) continue;
      const item = document.createElement('figure');
      const cita = document.createElement('blockquote');
      cita.textContent = limpio(r.texto);
      item.appendChild(cita);

      const datos = [limpio(r.nombre), limpio(r.ciudad)];
      if (limpio(r.talla)) datos.push('Talla ' + limpio(r.talla));
      const fecha = limpio(r.fecha);
      if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) datos.push(fecha.split('-').reverse().join('/'));
      const pie = document.createElement('figcaption');
      pie.textContent = datos.filter(Boolean).join(' · ');
      if (pie.textContent) item.appendChild(pie);

      const foto = limpio(r.foto);
      if (/^assets\/uploads\/[a-z0-9_-]+\.(?:webp|jpe?g|png)$/i.test(foto)) {
        const img = document.createElement('img');
        img.alt = 'Foto de una clienta · ' + producto.name;
        img.loading = 'lazy';
        img.addEventListener('error', () => img.remove(), {once:true});
        img.src = foto;
        item.appendChild(img);
      }
      lista.appendChild(item);
    }
    seccion.hidden = !lista.childElementCount;
  }, {once:true});
})();

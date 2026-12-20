// Inventario real de Mara.
// Hoy solo hay existencias de los SETS, y de cada set existe UNA sola unidad (la página no lo dice: solo impide pedir más de una).
// Todo lo demás se muestra como «Próximamente» con un botón «Avísame» que abre WhatsApp.
//
// CÓMO MARCAR UN SET COMO VENDIDO: escribe su identificador en la lista «vendidos».
//   Ejemplo:  vendidos: ['set-rojo', 'set-beige'],
// CÓMO DECIR LA TALLA DE LA UNIDAD QUE EXISTE: escríbela en «tallas».
//   Ejemplo:  tallas: { 'set-rojo': 'M', 'set-arequipe': 'S' },
// CÓMO ABRIR OTRA CATEGORÍA CUANDO LLEGUE MERCANCÍA: añádela a «categoriasConExistencias».
//   Ejemplo:  categoriasConExistencias: ['sets', 'licras largas'],
window.MARA_INVENTARIO = {
  categoriasConExistencias: ['sets'],
  vendidos: [],
  // Sets que hoy no están en inventario: se muestran como «Próximamente». Borra uno de aquí cuando vuelva a haber.
  porLlegar: ['set-oversize', 'set-short-top', 'set-arequipe', 'set-azul-oscuro', 'set-bage', 'set-licra-larga-celeste', 'set-rojo', 'set-rosado'],
  tallas: {},
  unidadesPorPrenda: 1
};

(function(){
  var PHONE = '573177653770';
  function conf(){ return window.MARA_INVENTARIO || {}; }
  function norm(v){ return String(v == null ? '' : v).trim().toLowerCase(); }
  function prenda(x){
    if (x && typeof x === 'object') return x;
    var id = window.maraIdCanonico ? window.maraIdCanonico(String(x)) : String(x);
    return (window.PRODUCTS || []).find(function(p){ return p && p.id === id; }) || null;
  }
  // 'disponible' (hay una unidad), 'vendido' (había y se fue) o 'pronto' (aún no hay existencias).
  function estado(x){
    var p = prenda(x);
    if (!p) return 'pronto';
    var c = conf();
    var con = (c.categoriasConExistencias || []).map(norm);
    var tiene = (p.cats || []).some(function(k){ return con.indexOf(norm(k)) >= 0; });
    if (!tiene) return 'pronto';
    if ((c.porLlegar || []).indexOf(p.id) >= 0) return 'pronto';
    return (c.vendidos || []).indexOf(p.id) >= 0 ? 'vendido' : 'disponible';
  }
  function disponible(x){ return estado(x) === 'disponible'; }
  function tallaUnica(x){ var p = prenda(x); var t = p && (conf().tallas || {})[p.id]; return t ? String(t).trim().toUpperCase() : ''; }
  function maximo(){ var n = parseInt(conf().unidadesPorPrenda, 10); return n > 0 ? n : 1; }
  function etiqueta(x){
    var e = estado(x);
    return e === 'disponible' ? 'Disponible' : (e === 'vendido' ? 'Vendido' : 'Próximamente');
  }
  // Enlace «Avísame»: la clienta deja dicho qué prenda quiere y Mara sabe qué reponer primero.
  function avisoHref(x){
    var p = prenda(x);
    var nombre = p ? p.name : 'una prenda';
    var e = estado(x);
    var msg = e === 'vendido'
      ? 'Hola Mara, vi que ' + nombre + ' ya se vendió. Avísame si vuelve a llegar. (web: avisame)'
      : 'Hola Mara, me interesa ' + nombre + '. Avísame cuando llegue. (web: avisame)';
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
  }
  function disponibles(){ return (window.PRODUCTS || []).filter(disponible); }
  // Disponibles primero, luego vendidos y al final lo que está por llegar; dentro de cada grupo se respeta el orden dado.
  function ordenar(lista){
    var peso = { disponible: 0, vendido: 1, pronto: 2 };
    return (lista || []).map(function(p, i){ return { p: p, i: i }; }).sort(function(a, b){
      return (peso[estado(a.p)] - peso[estado(b.p)]) || (a.i - b.i);
    }).map(function(x){ return x.p; });
  }
  window.MaraInventario = { estado: estado, disponible: disponible, tallaUnica: tallaUnica, maximo: maximo, etiqueta: etiqueta, avisoHref: avisoHref, disponibles: disponibles, ordenar: ordenar };
})();

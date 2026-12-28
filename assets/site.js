(async function () {
  const { el, rich, fechaLarga } = IC;
  const $ = (id) => document.getElementById(id);

  let lista = [];
  try { lista = await IC.indice(); } catch (e) { $('ic-kicker').textContent = 'No se pudo cargar el informe.'; return; }
  const vig = IC.vigente(lista);
  const pedida = IC.param('ed');
  const meta = lista.find((e) => e.id === pedida) || vig;
  if (!meta) { $('ic-kicker').textContent = 'Aún no hay ediciones publicadas.'; return; }
  const ed = await IC.edicion(meta.id);
  const especial = ed.tipo === 'especial';

  // Selector y archivo: solo ediciones publicadas, más la que se está viendo si es borrador.
  const visibles = lista.filter((e) => (e.estado === 'publicada' && e.archivo !== false) || e.id === meta.id).sort((a, b) => b.id.localeCompare(a.id));
  const sel = $('ic-ediciones');
  visibles.forEach((e) => {
    const nombre = e.tipo === 'especial' ? 'Especial · ' + (e.tema || '') + ' · ' + e.rango : 'N° ' + e.numero + ' · ' + e.rango;
    const o = new Option(nombre + (e.estado !== 'publicada' ? ' (borrador)' : ''), e.id);
    o.selected = e.id === meta.id;
    sel.append(o);
  });
  sel.addEventListener('change', () => {
    location.search = sel.value === (vig && vig.id) ? '' : '?ed=' + encodeURIComponent(sel.value);
  });
  visibles.forEach((e) => {
    const li = el('li');
    const a = el('a');
    a.href = e.id === (vig && vig.id) ? './' : '?ed=' + encodeURIComponent(e.id);
    a.append(el('span', null, IC.etiqueta(e)));
    if (e.id === (vig && vig.id)) a.append(el('span', 'actual', 'Vigente'));
    li.append(a);
    $('ic-archivo').append(li);
  });

  // Sin ediciones previas no hay archivo que mostrar.
  $('archivo').style.display = visibles.length < 2 ? 'none' : '';

  // En la portada, avisa si hay una edición especial publicada más nueva que la vigente.
  const ultimaEspecial = lista.filter((e) => e.tipo === 'especial' && e.estado === 'publicada').sort((a, b) => b.id.localeCompare(a.id))[0];
  if (!pedida && ultimaEspecial && vig && ultimaEspecial.id > vig.id) {
    const aviso = $('ic-aviso-especial');
    aviso.href = '?ed=' + encodeURIComponent(ultimaEspecial.id);
    $('ic-aviso-tema').textContent = (ultimaEspecial.tema || '') + ' · ' + ultimaEspecial.rango;
    aviso.hidden = false;
  }

  // Encabezado
  $('ic-kicker').textContent = especial ? ed.portada.kicker || ('Edición especial · ' + ed.rango) : 'Edición N° ' + ed.numero + ' · ' + ed.rango;
  $('ic-bajada').textContent = (ed.portada && ed.portada.bajada) || '';
  if (especial && ed.portada.tema) { $('ic-tema').textContent = ed.portada.tema; $('ic-tema').hidden = false; }
  document.title = (especial ? 'Radar Informativo · Edición especial: ' + ed.portada.tema : 'Radar Informativo N° ' + ed.numero) + ' · Ingeniería Institucional';
  $('ic-borrador').hidden = ed.estado === 'publicada';
  $('ic-anterior').hidden = !(ed.estado === 'publicada' && vig && ed.id !== vig.id && !especial);
  const desc = $('ic-descarga');
  const base = 'ediciones/' + ed.id + '/carrusel/';
  $('ic-descarga-img').href = base;
  const pdf = $('ic-descarga-pdf');
  pdf.href = base + 'radar-informativo-' + ed.id + '.pdf';
  pdf.setAttribute('data-goatcounter-click', 'descarga/' + ed.id + '/pdf');
  desc.hidden = false;
  // Cierra el menú al elegir una opción o al hacer clic fuera.
  desc.addEventListener('click', (e) => { if (e.target.closest('a')) desc.open = false; });
  document.addEventListener('click', (e) => { if (!desc.contains(e.target)) desc.open = false; });

  if (especial) { edicionEspecial(ed); return; }

  // 02 Resumen político
  (ed.resumen.items || []).forEach((r) => {
    const c = el('article', 'ic-card ic-pol-item');
    c.append(el('span', 'ic-pol-num', r.cifra), el('span', 'ic-pol-lab', r.etiqueta), el('h3', null, r.titulo), rich('p', null, r.texto));
    $('ic-pol').append(c);
  });
  $('ic-cierre-titulo').textContent = ed.resumen.cierre_titulo || 'Lo clave de la semana';
  $('ic-cierre').textContent = ed.resumen.cierre || '';

  // 03 Seguimiento legislativo
  (ed.frentes || []).forEach((f) => {
    const c = el('article', 'ic-card ic-f');
    const head = el('div', 'ic-f-head');
    head.append(el('h3', 'ic-f-title', f.frente));
    if (f.carrusel && f.carrusel.etiqueta) head.append(el('span', 'ic-pill ' + (f.carrusel.color === 'azul' ? 'azul' : ''), f.carrusel.etiqueta));
    c.append(head);
    const pasos = String(f.pasos || '').split('|').filter(Boolean);
    const n = Number(f.paso_actual);
    const steps = el('div', 'ic-steps');
    steps.setAttribute('aria-label', 'Etapa actual: ' + (pasos[n - 1] || ''));
    pasos.forEach((p, i) => steps.append(el('div', 'ic-step' + (i + 1 < n ? ' done' : i + 1 === n ? ' now' : ''), p)));
    c.append(steps);
    const row = (lab, txt, cls) => { const d = el('div', 'ic-f-row' + (cls ? ' ' + cls : '')); d.append(el('span', 'ic-f-lab', lab), rich('span', null, txt)); return d; };
    c.append(row('En qué va', f.en_que_va), row('Qué viene', f.que_viene), row('Qué hacer', f.que_hacer, 'ic-f-do'));
    if (f.detalle) { const d = el('details'); d.append(el('summary', null, 'Ver análisis'), rich('p', null, f.detalle)); c.append(d); }
    $('ic-frentes').append(c);
  });

  // 01 Datos en fácil
  (ed.economia.indicadores || []).forEach((i) => {
    const c = el('article', 'ic-card ic-ind');
    c.append(el('h3', null, i.pregunta), el('span', 'ic-ind-val', i.valor), el('span', 'ic-light ' + i.semaforo, i.estado), rich('p', null, i.texto), el('span', 'ic-ind-src', 'Fuente: ' + i.fuente));
    $('ic-indicadores').append(c);
  });
  $('ic-econ-sintesis').textContent = ed.economia.sintesis || '';

  // 04 Noticias de la semana
  const grupos = new Map();
  (ed.noticias || []).slice().sort((a, b) => String(b.fecha).localeCompare(String(a.fecha))).forEach((n) => {
    if (!grupos.has(n.tema)) grupos.set(n.tema, []);
    grupos.get(n.tema).push(n);
  });
  grupos.forEach((items, tema) => {
    const g = el('div', 'ic-card ic-n-group');
    g.append(el('h3', null, tema));
    items.forEach((n) => {
      const a = el('a', 'ic-n-item');
      if (/^https:\/\//.test(n.url || '')) { a.href = n.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.append(el('div', 'ic-n-top', n.medio + ' · ' + (n.fecha_texto || fechaLarga(n.fecha))), el('div', 'ic-n-title', n.titulo), el('div', 'ic-n-sum', n.resumen || ''));
      g.append(a);
    });
    $('ic-noticias').append(g);
  });

  // Edición especial: mismas secciones que su carrusel (reporte global, historias, servicio, alerta sindical, qué hacer y fuentes).
  function edicionEspecial(ed) {
    document.querySelectorAll('.ic-semanal').forEach((s) => { s.hidden = true; });
    const cont = $('ic-especial');
    cont.hidden = false;
    let n = 0;
    const seccion = (titulo, intro) => {
      const s = el('section', 'ic-panel');
      const h = el('div', 'ic-sec');
      h.append(el('span', 'ic-sec-n', String(++n).padStart(2, '0') + '.'), el('h2', null, titulo));
      s.append(h);
      if (intro) s.append(el('p', 'ic-intro', intro));
      cont.append(s);
      return s;
    };
    const sintesis = (titulo, texto) => { const d = el('div', 'ic-sintesis'); d.append(el('span', null, titulo), el('p', null, texto)); return d; };
    const fuente = (t) => el('span', 'ic-src', 'Fuente: ' + t);
    const tarjetaCifra = (cifra, etiqueta, titulo, texto, src, extra) => {
      const c = el('article', 'ic-card ic-pol-item' + (extra ? ' ' + extra : ''));
      c.append(el('span', 'ic-pol-num', cifra), el('span', 'ic-pol-lab', etiqueta));
      if (titulo) c.append(el('h3', null, titulo));
      if (texto) c.append(rich('p', null, texto));
      if (src) c.append(fuente(src));
      return c;
    };

    const g = ed.global;
    if (g) {
      const s = seccion('Reporte global', 'Los despidos en cifras.');
      const hero = el('article', 'ic-card ic-hero-cifra');
      const izq = el('div', 'ic-pol-item');
      izq.append(el('span', 'ic-pol-num', g.cifra), el('span', 'ic-pol-lab', g.etiqueta));
      const der = el('div');
      der.append(rich('p', null, g.texto), fuente(g.fuente));
      hero.append(izq, der);
      const barras = el('div', 'ic-card ic-bars');
      barras.append(el('h3', null, g.barras_titulo || 'Dónde se concentran'));
      const max = Math.max(...(g.barras || []).map((b) => b.valor));
      (g.barras || []).forEach((b, i) => {
        const fila = el('div');
        const head = el('div', 'ic-bar-head');
        head.append(el('span', null, b.servicio), el('span', 'ic-src', b.fuente));
        const track = el('div', 'ic-bar-track');
        const bar = el('div', 'ic-bar' + (i === 0 ? ' top' : ''));
        bar.style.width = Math.round((b.valor / max) * 80) + '%';
        track.append(bar, el('span', 'ic-bar-val', b.texto));
        fila.append(head, track);
        barras.append(fila);
      });
      s.append(hero, barras, sintesis(g.cierre_titulo, g.cierre));
    }

    const h = ed.historias;
    if (h) {
      const s = seccion(h.titulo || 'Historias humanas', h.kicker || '');
      const grid = el('div', 'ic-pol');
      (h.items || []).forEach((r) => {
        const c = el('article', 'ic-card ic-pol-item ic-historia');
        if (r.servicio) c.append(el('span', 'ic-tag', r.servicio));
        c.append(el('h3', 'ic-destacado', r.destacado || r.titulo), el('span', 'ic-nombre', r.nombre || ''), rich('p', null, r.texto), fuente(r.fuente));
        grid.append(c);
      });
      s.append(grid, sintesis(h.cierre_titulo, h.cierre));
    }

    const v = ed.servicio;
    if (v) {
      const s = seccion(v.titulo, v.kicker || 'Impacto por servicio');
      const grid = el('div', 'ic-grid');
      (v.cifras || []).forEach((c) => grid.append(tarjetaCifra(c.cifra, c.etiqueta, null, null, c.fuente)));
      const bloques = el('div', 'ic-pol');
      (v.bloques || []).forEach((b) => { const c = el('article', 'ic-card ic-pol-item'); c.append(el('h3', null, b.titulo), rich('p', null, b.texto)); bloques.append(c); });
      s.append(grid, bloques, sintesis(v.cierre_titulo, v.cierre));
    }

    const a = ed.sindical;
    if (a) {
      const s = seccion(a.titulo, a.kicker);
      const norma = el('article', 'ic-card ic-pol-item ic-historia');
      norma.append(el('span', 'ic-tag', a.fuente), el('span', 'ic-pol-lab', (a.antecifra ? a.antecifra + ' ' : '') + a.cifra + ' · ' + a.etiqueta), rich('p', null, a.norma));
      const bloques = el('div', 'ic-pol');
      (a.bloques || []).forEach((b) => { const c = el('article', 'ic-card ic-pol-item'); c.append(el('h3', null, b.titulo), rich('p', null, b.texto)); bloques.append(c); });
      s.append(norma, bloques, sintesis(a.cierre_titulo, a.cierre));
    }

    const q = ed.que_hacer;
    if (q) {
      const s = seccion('¿Qué hacer?', 'Guía para dirigentes.');
      const ol = el('ol', 'ic-pasos');
      (q.pasos || []).forEach((p) => {
        const li = el('li', 'ic-paso');
        const card = el('div', 'ic-card');
        const head = el('div', 'ic-paso-head');
        head.append(el('h3', null, p.titulo), el('span', 'ic-pill azul', p.plazo));
        card.append(head, rich('p', null, p.texto));
        li.append(card);
        ol.append(li);
      });
      s.append(ol);
      if (q.proteger) { const c = el('div', 'ic-card ic-alerta'); c.append(el('span', null, q.proteger_titulo), el('p', null, q.proteger)); s.append(c); }
      if (q.cierre) s.append(sintesis(q.cierre_titulo, q.cierre));
    }

    if ((ed.fuentes || []).length) {
      const s = seccion('Fuentes');
      const ul = el('ul', 'ic-card ic-fuentes');
      ed.fuentes.forEach((f) => {
        const li = el('li');
        if (/^https:\/\//.test(f.url || '')) { const l = el('a', null, f.texto); l.href = f.url; l.target = '_blank'; l.rel = 'noopener noreferrer'; li.append(l); }
        else li.textContent = f.texto;
        ul.append(li);
      });
      s.append(ul);
    }

    $('ic-archivo-n').textContent = String(++n).padStart(2, '0') + '.';
  }
})();

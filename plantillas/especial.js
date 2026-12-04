// Plantillas de las 5 láminas de una edición especial (1080 × 1350); la lámina 05 es opcional (campo "sindical").
// Uso: especial.html?ed=AAAA-MM-DD-especial            → todas las láminas
//      especial.html?ed=AAAA-MM-DD-especial&lamina=3   → solo la lámina 3 (para exportar a PNG)
// Mismo lenguaje visual que plantillas/carrusel.js; cambian las láminas interiores:
// 02 reporte global · 03 historias · 04 impacto por servicio · 05 alerta sindical · 06 qué hacer.
(async function () {
  const { el, rich } = IC;
  const css = (node, style) => { node.setAttribute('style', style); return node; };
  const NAVY = '#0B2D5E', ORANGE = '#F15A0C', ORANGE_T = '#C2410C', BODY = '#3F4A5A', GRAY = '#5B6470';
  const TOTAL = 6;

  const id = IC.param('ed');
  const ed = await IC.edicion(id, '../');

  function base(fondo) {
    return css(el('div', 'lamina'), `background:${fondo};color:${NAVY};padding:72px 80px;display:flex;flex-direction:column;gap:28px`);
  }
  function encabezado(n) {
    const h = css(el('div'), 'display:flex;justify-content:space-between;align-items:center');
    const img = css(el('img'), 'height:60px;width:auto;display:block');
    img.src = '../assets/logo-color.png'; img.alt = 'Ingeniería Institucional';
    const der = css(el('div'), 'display:flex;align-items:center;gap:18px');
    der.append(
      css(el('span', null, 'Edición especial'), `font-size:18px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${ORANGE_T};border:2px solid ${ORANGE_T};border-radius:999px;padding:6px 16px`),
      css(el('span', null, String(n).padStart(2, '0') + ' / 0' + TOTAL), 'font-size:24px;font-weight:700')
    );
    h.append(img, der);
    return h;
  }
  function titulo(kicker, texto, size) {
    const t = css(el('div'), 'display:flex;flex-direction:column;gap:12px');
    t.append(
      css(el('span', null, kicker), `font-size:26px;font-weight:700;letter-spacing:5px;text-transform:uppercase;color:${ORANGE_T}`),
      css(el('h2', null, texto), `margin:0;font-size:${size || 80}px;line-height:1.05;font-weight:800`)
    );
    return t;
  }
  function cajaAzul(etiqueta, texto, size) {
    const c = css(el('div'), `background:${NAVY};border-radius:20px;padding:26px 36px;display:flex;flex-direction:column;gap:6px;color:#fff`);
    c.append(
      css(el('span', null, etiqueta), `font-size:22px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${ORANGE}`),
      css(el('p', null, texto), `margin:0;font-size:${size || 26}px;line-height:1.4;font-weight:600`)
    );
    return c;
  }
  const fuente = (t) => css(el('span', null, 'Fuente: ' + t), `font-size:17px;line-height:1.3;font-weight:600;color:${GRAY}`);
  const tarjeta = (extra) => css(el('div'), 'background:#fff;border-radius:20px;' + (extra || ''));

  // 01 Portada
  function portada() {
    const s = css(el('div', 'lamina'), `background:${NAVY};color:#fff;padding:80px;display:flex;flex-direction:column;justify-content:space-between`);
    const c1 = css(el('div'), 'position:absolute;right:-220px;top:-220px;width:720px;height:720px;border:3px solid rgba(255,255,255,0.10);border-radius:50%');
    const c2 = css(el('div'), 'position:absolute;right:-120px;top:-120px;width:520px;height:520px;border:3px solid rgba(241,90,12,0.35);border-radius:50%');
    const top = css(el('div'), 'display:flex;justify-content:space-between;align-items:flex-start;position:relative');
    const logo = css(el('img'), 'height:104px;width:auto;display:block');
    logo.src = '../assets/logo-blanco.png'; logo.alt = 'Ingeniería Institucional';
    top.append(logo, css(el('span', null, '01 / 0' + TOTAL), 'font-size:24px;font-weight:700;color:rgba(255,255,255,0.8)'));
    const mid = css(el('div'), 'display:flex;flex-direction:column;gap:28px;position:relative');
    mid.append(
      css(el('div', null, ed.portada.kicker), `font-size:26px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:${ORANGE}`),
      css(el('h1', null, 'Radar Informativo'), 'margin:0;font-size:116px;line-height:1.0;font-weight:800;letter-spacing:-2px'),
      css(el('div'), `width:140px;height:8px;background:${ORANGE};border-radius:4px`),
      css(el('p', null, ed.portada.tema), `margin:0;font-size:64px;line-height:1.1;font-weight:800;color:${ORANGE}`),
      css(el('p', null, ed.portada.bajada), 'margin:0;font-size:36px;line-height:1.35;font-weight:500;color:rgba(255,255,255,0.88);max-width:880px')
    );
    const bot = css(el('div'), 'display:flex;flex-direction:column;gap:24px;position:relative');
    const fila = css(el('div'), 'display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px');
    const desliza = css(el('span', null, 'Desliza'), 'display:flex;align-items:center;gap:12px;font-size:26px;font-weight:600');
    desliza.insertAdjacentHTML('beforeend', '<svg width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="#F15A0C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h34M26 3l10 9-10 9"></path></svg>');
    fila.append(css(el('span', null, 'contacto@ingenieriainstitucional.cl'), `font-size:28px;font-weight:700;background:${ORANGE};color:#fff;border-radius:999px;padding:16px 30px`), desliza);
    bot.append(
      css(el('span', null, 'Gratuito · Libre distribución'), `align-self:flex-start;font-size:22px;font-weight:700;letter-spacing:4px;text-transform:uppercase;color:${ORANGE};border:2px solid ${ORANGE};border-radius:999px;padding:10px 22px`),
      css(el('p', null, 'Un aporte de Ingeniería Institucional a la construcción de buena política pública.'), 'margin:0;font-size:30px;line-height:1.4;font-weight:600;max-width:880px'),
      fila
    );
    s.append(c1, c2, top, mid, bot);
    return s;
  }

  // 02 Reporte global
  function global() {
    const g = ed.global;
    const s = base('#F4F5F7');
    s.style.gap = '22px';
    const hero = tarjeta('padding:26px 36px;display:flex;gap:32px;align-items:center');
    const izq = css(el('div'), 'flex:none;display:flex;flex-direction:column;gap:4px;width:330px');
    izq.append(
      css(el('span', null, g.cifra), `font-size:112px;font-weight:800;color:${ORANGE};line-height:1;letter-spacing:-2px`),
      css(el('span', null, g.etiqueta), `font-size:22px;line-height:1.3;font-weight:700;color:${NAVY}`)
    );
    const der = css(el('div'), 'display:flex;flex-direction:column;gap:10px');
    der.append(css(rich('p', null, g.texto), `margin:0;font-size:24px;line-height:1.45;font-weight:500;color:${BODY}`), fuente(g.fuente));
    hero.append(izq, der);

    const barras = tarjeta('padding:26px 36px;display:flex;flex-direction:column;gap:14px;flex-grow:1;justify-content:space-between');
    barras.append(css(el('span', null, g.barras_titulo), `font-size:22px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${ORANGE_T}`));
    const max = Math.max(...g.barras.map((b) => b.valor));
    g.barras.forEach((b) => {
      const fila = css(el('div'), 'display:flex;flex-direction:column;gap:6px');
      const cab = css(el('div'), 'display:flex;justify-content:space-between;align-items:baseline;gap:16px');
      cab.append(css(el('span', null, b.servicio), 'font-size:25px;font-weight:700'), css(el('span', null, b.fuente), `flex:none;font-size:16px;font-weight:600;color:${GRAY}`));
      const pista = css(el('div'), 'display:flex;align-items:center;gap:16px');
      const barra = css(el('div'), `height:24px;border-radius:8px;background:${b === g.barras[0] ? ORANGE : NAVY};width:${Math.round((b.valor / max) * 700)}px`);
      pista.append(barra, css(el('span', null, b.texto), `font-size:30px;font-weight:800;color:${NAVY};line-height:1`));
      fila.append(cab, pista);
      barras.append(fila);
    });
    s.append(encabezado(2), titulo('Reporte global', 'Los despidos en cifras', 64), hero, barras, cajaAzul(g.cierre_titulo, g.cierre, 24));
    return s;
  }

  // 03 Historias humanas
  function historias() {
    const h = ed.historias;
    const s = base('#F4F5F7');
    const cuerpo = css(el('div'), 'display:flex;flex-direction:column;gap:22px;flex-grow:1;justify-content:space-between');
    h.items.forEach((r) => {
      const c = tarjeta(`padding:34px 40px;display:flex;flex-direction:column;gap:16px;border-left:12px solid ${ORANGE};flex-grow:1;justify-content:center`);
      const cab = css(el('div'), 'display:flex;justify-content:space-between;align-items:flex-start;gap:20px');
      const [num, ...uni] = String(r.cifra).split(' ');
      const cifra = css(el('span', null, num), `font-size:84px;font-weight:800;color:${ORANGE};line-height:1`);
      if (uni.length) cifra.append(css(el('span', null, ' ' + uni.join(' ')), 'font-size:36px;font-weight:800'));
      const ci = css(el('div'), 'display:flex;flex-direction:column;gap:4px');
      ci.append(cifra, css(el('span', null, r.etiqueta), `font-size:20px;font-weight:600;color:${GRAY}`));
      cab.append(ci, css(el('span', null, r.servicio), `flex:none;font-size:19px;font-weight:700;background:${NAVY};color:#fff;border-radius:999px;padding:8px 18px`));
      c.append(
        cab,
        css(el('h3', null, r.titulo), 'margin:0;font-size:36px;line-height:1.15;font-weight:800'),
        css(rich('p', null, r.texto), `margin:0;font-size:25px;line-height:1.45;font-weight:500;color:${BODY}`),
        fuente(r.fuente)
      );
      cuerpo.append(c);
    });
    cuerpo.append(cajaAzul(h.cierre_titulo, h.cierre, 27));
    s.append(encabezado(3), titulo('Historias humanas', 'Detrás de las cifras', 64), cuerpo);
    return s;
  }

  // 04 Impacto por servicio
  function servicio() {
    const v = ed.servicio;
    const s = base('#F4F5F7');
    s.style.gap = '24px';
    const grid = css(el('div'), 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px');
    v.cifras.forEach((c) => {
      const t = tarjeta(`padding:24px 24px;display:flex;flex-direction:column;gap:8px;border-top:8px solid ${NAVY}`);
      t.append(
        css(el('span', null, c.cifra), `font-size:76px;font-weight:800;color:${ORANGE};line-height:1`),
        css(el('span', null, c.etiqueta), 'font-size:22px;line-height:1.3;font-weight:700'),
        css(el('span', null, c.fuente), `margin-top:auto;font-size:16px;line-height:1.3;font-weight:600;color:${GRAY}`)
      );
      grid.append(t);
    });
    const bloques = css(el('div'), 'display:flex;flex-direction:column;gap:18px;flex-grow:1;justify-content:space-between');
    v.bloques.forEach((b) => {
      const t = tarjeta('padding:26px 36px;display:flex;flex-direction:column;gap:8px;flex-grow:1;justify-content:center');
      t.append(css(el('h3', null, b.titulo), 'margin:0;font-size:31px;font-weight:800'), css(rich('p', null, b.texto), `margin:0;font-size:23px;line-height:1.45;font-weight:500;color:${BODY}`));
      bloques.append(t);
    });
    s.append(encabezado(4), titulo(v.kicker || 'Impacto por servicio', v.titulo, 64), grid, bloques, cajaAzul(v.cierre_titulo, v.cierre, 24));
    return s;
  }

  // 05 Alerta sindical
  function sindical() {
    const a = ed.sindical;
    const s = base('#F4F5F7');
    s.style.gap = '18px';
    const hero = tarjeta(`padding:28px 36px;display:flex;flex-direction:column;gap:14px;border-left:12px solid ${ORANGE}`);
    const cab = css(el('div'), 'display:flex;justify-content:space-between;align-items:flex-start;gap:20px');
    const ci = css(el('div'), 'display:flex;flex-direction:column;gap:4px');
    ci.append(css(el('span', null, a.antecifra || 'Disposición del'), `font-size:22px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${ORANGE_T}`), css(el('span', null, a.cifra), `font-size:52px;font-weight:800;color:${ORANGE};line-height:1.05`), css(el('span', null, a.etiqueta), `font-size:20px;font-weight:600;color:${GRAY}`));
    cab.append(ci, css(el('span', null, a.fuente), `flex:none;font-size:19px;font-weight:700;background:${NAVY};color:#fff;border-radius:999px;padding:8px 18px`));
    hero.append(cab, css(rich('p', null, a.norma), `margin:0;font-size:25px;line-height:1.45;font-weight:500;color:${BODY}`));
    const bloques = css(el('div'), 'display:flex;flex-direction:column;gap:18px;flex-grow:1;justify-content:space-between');
    a.bloques.forEach((b) => {
      const t = tarjeta('padding:24px 36px;display:flex;flex-direction:column;gap:8px;flex-grow:1;justify-content:center');
      t.append(css(el('h3', null, b.titulo), 'margin:0;font-size:31px;font-weight:800'), css(rich('p', null, b.texto), `margin:0;font-size:23px;line-height:1.45;font-weight:500;color:${BODY}`));
      bloques.append(t);
    });
    s.append(encabezado(5), titulo(a.kicker, a.titulo, 64), hero, bloques, cajaAzul(a.cierre_titulo, a.cierre, 23));
    return s;
  }

  // 06 Qué hacer
  function queHacer() {
    const q = ed.que_hacer;
    const s = base('#F4F5F7');
    s.style.gap = '20px';
    const lista = css(el('div'), 'display:flex;flex-direction:column;gap:12px');
    q.pasos.forEach((p, i) => {
      const t = tarjeta('padding:16px 28px;display:flex;gap:22px;align-items:center');
      const n = css(el('span', null, String(i + 1)), `flex:none;width:64px;height:64px;border-radius:50%;background:${ORANGE};color:#fff;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center`);
      const der = css(el('div'), 'display:flex;flex-direction:column;gap:6px;flex-grow:1');
      const cab = css(el('div'), 'display:flex;justify-content:space-between;align-items:center;gap:16px');
      cab.append(css(el('h3', null, p.titulo), 'margin:0;font-size:29px;font-weight:800'), css(el('span', null, p.plazo), `flex:none;font-size:18px;font-weight:700;background:${NAVY};color:#fff;border-radius:999px;padding:6px 14px`));
      der.append(cab, css(rich('p', null, p.texto), `margin:0;font-size:21px;line-height:1.4;font-weight:500;color:${BODY}`));
      t.append(n, der);
      lista.append(t);
    });
    const prot = tarjeta(`padding:22px 30px;display:flex;flex-direction:column;gap:6px;border:3px solid ${ORANGE}`);
    prot.append(
      css(el('span', null, q.proteger_titulo), `font-size:21px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${ORANGE_T}`),
      css(el('p', null, q.proteger), `margin:0;font-size:21px;line-height:1.4;font-weight:600;color:${NAVY}`)
    );
    const pie = cajaAzul(q.cierre_titulo, q.cierre, 21);
    if (q.fuente) pie.append(css(el('span', null, 'Fuente: ' + q.fuente), 'margin-top:4px;font-size:16px;font-weight:600;color:rgba(255,255,255,0.7)'));
    s.append(encabezado(6), titulo('Guía para dirigentes', '¿Qué hacer?', 64), lista, prot, pie);
    return s;
  }

  const laminas = [portada, global, historias, servicio, sindical, queHacer];
  const pedida = Number(IC.param('lamina'));
  const cont = document.getElementById('laminas');
  if (pedida >= 1 && pedida <= TOTAL) cont.append(laminas[pedida - 1]());
  else { document.body.classList.add('vista-todas'); laminas.forEach((f) => cont.append(f())); }
  await document.fonts.ready;
  await Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; })));
  document.body.dataset.listo = '1';
})();

// Campañas de Toña 2026 (Destapa la Lata, Mundial, Hípica, Celebremos Nicaragua) y resumen con las activaciones · Meta y Google
(() => {
  const D = window.T26; if (!D) return;
  const CA = D.campanas, R = D.diario, CR = D.creativos;
  const COL = { lata: '#c8202f', mundial: '#13808f', hipica: '#7a4fb8', celebremos: '#0b7a3a', activaciones: '#e08a00' };
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const nf = (d) => new Intl.NumberFormat('en-US', { maximumFractionDigits: d, minimumFractionDigits: d });
  const F = { int: (v) => nf(0).format(v), d2: (v) => nf(2).format(v), usd: (v) => '$' + nf(2).format(v), pct1: (v) => nf(1).format(v * 100) + '%',
    M: (v) => v >= 1e6 ? nf(2).format(v / 1e6) + ' M' : v >= 1e3 ? nf(v < 1e4 ? 1 : 0).format(v / 1e3) + ' mil' : nf(0).format(v), fecha: (s) => { const [, m, d] = s.split('-').map(Number); return d + ' ' + MES[m - 1]; } };
  const rg = (a, b) => a === b ? F.fecha(a) : F.fecha(a) + ' – ' + F.fecha(b);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sum = (a, k) => a.reduce((s, r) => s + (+r[k] || 0), 0);
  const CB = Object.fromEntries(CA.map((c) => [c.id, c]));
  const IC = { meta: '<svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M6.21 23.91C4.46 23.81 3.08 23.20 2.05 22.07C0.70 20.60 -0.00 18.39 0.00 15.61C0.00 12.50 0.71 9.28 1.99 6.60C3.96 2.49 6.95 0.08 10.21 0.01C13.02 -0.06 15.36 1.26 18.00 4.43C18.14 4.60 18.31 4.81 18.37 4.88C18.43 4.96 18.48 5.02 18.49 5.02C18.49 5.02 18.58 4.91 18.68 4.78C21.17 1.46 23.50 -0.06 25.99 0.01C28.60 0.08 31.02 1.63 32.88 4.41C34.63 7.02 35.68 10.26 35.94 13.84C36.16 16.95 35.79 19.27 34.76 21.10C33.96 22.52 32.68 23.47 31.14 23.79C30.21 23.98 29.04 23.96 28.12 23.74C26.18 23.28 24.62 21.87 22.47 18.63C22.01 17.93 21.84 17.66 20.46 15.34C17.87 11.01 18.02 11.26 17.99 11.30C17.97 11.34 17.33 12.48 16.49 13.97C14.41 17.65 13.79 18.66 12.74 20.07C11.42 21.84 10.31 22.86 9.10 23.41C8.26 23.80 7.26 23.97 6.21 23.91ZM7.26 19.99C8.30 19.80 9.24 18.95 10.68 16.89C11.42 15.84 12.03 14.91 13.86 12.02C14.12 11.61 14.75 10.64 15.25 9.87C15.77 9.07 16.16 8.45 16.16 8.43C16.10 8.29 14.99 6.83 14.56 6.34C13.06 4.63 11.82 3.92 10.34 3.92C9.32 3.92 8.41 4.34 7.52 5.23C5.47 7.26 4.08 11.05 3.90 15.07C3.77 18.06 4.65 19.81 6.39 20.02C6.52 20.04 7.11 20.02 7.26 19.99ZM30.13 20.02C31.33 19.90 32.07 19.11 32.39 17.64C32.51 17.10 32.54 16.68 32.56 15.83C32.61 12.16 31.67 8.47 30.06 6.03C28.74 4.02 27.05 2.96 25.37 3.09C23.88 3.21 22.58 4.18 21.02 6.34C20.76 6.71 20.27 7.44 20.27 7.47C20.27 7.48 20.42 7.72 20.62 8.01C21.23 8.95 21.51 9.40 22.74 11.45C24.60 14.53 25.60 16.14 26.45 17.36C27.97 19.55 28.80 20.15 30.13 20.02Z"/></svg>',
    google: '<svg viewBox="0 0 28 20" aria-hidden="true"><rect x="1" y="1" width="26" height="18" rx="5" fill="currentColor"/><path d="M11.5 6v8l6.5-4z" fill="#fff"/></svg>' };
  const tipFor = (box) => { let t = box.querySelector(':scope > .tip'); if (!t) { t = document.createElement('div'); t.className = 'tip'; box.append(t); } return {
    show(ev, html) { t.innerHTML = html; const r = box.getBoundingClientRect(); let x = ev.clientX - r.left + 12; t.style.opacity = 1; const w = t.offsetWidth; if (x + w > r.width) x = Math.max(0, ev.clientX - r.left - w - 12); t.style.left = x + 'px'; t.style.top = (ev.clientY - r.top + 12) + 'px'; },
    hide() { t.style.opacity = 0; } }; };
  const alcLbl = (t, can) => (can === 'google' ? 'Usuarios únicos' + (t.alc_tipo === 'etapa' ? ' YouTube' : '') : 'Alcance') + (t.alc_tipo === 'mensual' ? ' promedio mensual' : t.alc_tipo === 'promedio' ? ' promedio por tipo de activación' : t.alc_tipo === 'etapa' ? ' promedio por etapa' : '');
  const TXT = {
    lata: 'Lanzamiento y mantenimiento de la lata de Toña, con su dinámica de premios',
    mundial: 'Promociones, quiniela y cápsulas durante la Copa Mundial',
    hipica: 'Presencia de Toña en la Hípica de Managua y sus puntos de encuentro',
    celebremos: 'Las 17 latas departamentales: expectativa, lanzamiento, colecciona y diciembre',
    activaciones: 'Boost de contenido, Astro Awards, Día de la Cerveza, Toña Sabor y conciertos'
  };
  const NEW = ['lata', 'mundial', 'hipica', 'celebremos'], INI = { lata: 'L', mundial: 'M', hipica: 'H', celebremos: 'C' };

  // Totales por plataforma (las métricas sumables; el alcance no se suma)
  const TP = (can) => { const rs = R.filter((r) => r.canal === can); return { imp: sum(rs, 'imp'), inter: sum(rs, 'inter'), views: sum(rs, 'views'), clics: sum(rs, 'clics'), costo: sum(rs, 'costo') }; };
  const TM = TP('Meta'), TG = TP('Google'), TT = { imp: TM.imp + TG.imp, costo: TM.costo + TG.costo };
  const bestM = [...CA].filter((c) => c.meta).sort((a, b) => b.meta.alc - a.meta.alc)[0], bestG = [...CA].filter((c) => c.google).sort((a, b) => b.google.alc - a.google.alc)[0];

  const kv = (rows) => `<div class="kv">${rows.filter(Boolean).map(([k, v]) => `<span>${k}</span><b class="num">${v}</b>`).join('')}</div>`;
  const platBox = (t, can) => t ? `<div class="t26-pl ${can}"><div class="t26-plh">${IC[can]}<b>${can === 'meta' ? 'Meta' : 'Google'}</b><small>${can === 'meta' ? 'Facebook e Instagram' : (t.nota ? 'YouTube y Display' : 'YouTube')}</small></div>` + kv([
      [alcLbl(t, can), F.int(t.alc)], [t.alc_tipo === 'mensual' ? 'Frecuencia promedio mensual' : t.alc_tipo === 'etapa' ? 'Frecuencia YouTube promedio por etapa' : 'Frecuencia' + (t.alc_tipo === 'promedio' ? ' promedio' : ''), F.d2(t.frec)], t.disp_alc ? ['Usuarios únicos Display', F.int(t.disp_alc)] : null, t.disp_frec ? ['Frecuencia Display', F.d2(t.disp_frec)] : null, ['Impresiones', F.int(t.imp)], ['Inversión', F.usd(t.costo)], ['CPM', F.usd(t.cpm)],
      can === 'meta' && t.inter >= 100 ? ['Interacciones', F.int(t.inter)] : null, can === 'meta' && t.inter >= 100 ? ['Tasa de interacción', F.pct1(t.inter / t.imp)] : null,
      t.views >= 100 ? [can === 'meta' ? 'Reproducciones de video' : 'Views', F.int(t.views)] : null, can === 'google' && t.views >= 100 ? ['Costo por view', '$' + nf(4).format(t.costo / t.views)] : null,
      t.clics >= 100 ? ['Clics', F.int(t.clics)] : null]) + `</div>` : '';

  // Gráfico de barras apiladas (por mes o por día) con tooltip
  const stack = (box, labels, series, fmt, tipTitle) => {
    const W = Math.max(320, Math.round(box.clientWidth || 760)), H = W < 600 ? 230 : 280, L = 54, Rr = 12, Tp = 14, B = 28, pw = W - L - Rr, ph = H - Tp - B, n = labels.length, bw = pw / n;
    const tot = labels.map((_, i) => series.reduce((s, x) => s + x.v[i], 0)), mx0 = Math.max(...tot, 1);
    const nice = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v))), q = v / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 2.5 ? 2.5 : q <= 5 ? 5 : 10) * p; }, mx = nice(mx0);
    let s = '';
    for (let i = 0; i <= 4; i++) { const y = Tp + ph - i / 4 * ph; s += `<line x1="${L}" x2="${W - Rr}" y1="${y}" y2="${y}" stroke="rgba(138,61,5,.15)"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#5c4632">${fmt(mx * i / 4)}</text>`; }
    const step = Math.ceil(n / Math.max(4, Math.floor(W / 70)));
    labels.forEach((lb, i) => { let y = Tp + ph; const x = L + bw * i + bw * .14, w = bw * .72;
      series.forEach((se) => { const h = se.v[i] / mx * ph; if (h > 0) { y -= h; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${se.c}"/>`; } });
      if (i % step === 0) s += `<text x="${L + bw * i + bw / 2}" y="${H - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2b1a0e">${lb}</text>`;
      s += `<rect class="hit" data-i="${i}" x="${L + bw * i}" y="${Tp}" width="${bw}" height="${ph}" fill="transparent"/>`; });
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">${s}</svg>`;
    const tip = tipFor(box.parentNode);
    box.querySelectorAll('.hit').forEach((r) => { const i = +r.dataset.i;
      r.addEventListener('mousemove', (ev) => tip.show(ev, `<b>${tipTitle(i)}</b>` + series.filter((se) => se.v[i] > 0).map((se) => `<div><i style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${se.c};margin-right:6px"></i>${esc(se.n)}: ${fmt(se.v[i], 1)}</div>`).join('') + `<div style="margin-top:4px"><b>Total: ${fmt(tot[i], 1)}</b></div>`));
      r.addEventListener('mouseleave', () => tip.hide()); });
  };
  const keys = (series) => `<div class="keys">${series.map((s) => `<span style="--c:${s.c}">${esc(s.n)}</span>`).join('')}</div>`;
  const seg = (id, opts) => `<div class="seg" id="${id}" role="group">${opts.map(([k, l], i) => `<button type="button" data-k="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>`;
  const bindSeg = (id, fn) => { const el = document.getElementById(id); el.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; el.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); fn(b.dataset.k); }); fn(el.querySelector('button').dataset.k); };
  const MET = { imp: ['Impresiones', F.M], costo: ['Inversión', (v, full) => full ? F.usd(v) : '$' + F.M(v)], views: ['Views y reproducciones', F.M] };

  // ---------- Primer vistazo ----------
  const DSP = D.display;
  const avgA = (k) => { const cs = CA.filter((c) => c[k]); return [cs.reduce((x, c) => x + c[k].alc, 0) / cs.length, cs.length]; };
  const [aM, nM] = avgA('meta'), [aG, nG] = avgA('google');
  const YT = DSP ? { imp: TG.imp - DSP.imp, clics: TG.clics - DSP.clics, costo: TG.costo - DSP.costo, views: TG.views } : TG;
  const vEl = document.getElementById('vistazo');
  if (vEl) vEl.innerHTML = `<div class="vist-h"><small>Toña 2026 · Meta y Google</small><h2>Resultados del año de un vistazo</h2><p>${rg(R[0].fecha, D.actualizado)} · 4 campañas y activaciones de marca</p></div>
    <div class="vist-g">
      <div><small>Impresiones</small><b class="num">${F.int(TT.imp)}</b><span>Meta ${F.M(TM.imp)} · Google ${F.M(TG.imp)}</span></div>
      <div><small>Alcance promedio por campaña en Meta</small><b class="num">${F.int(aM)}</b><span>Promedio de las 4 campañas y las activaciones de marca; no se suma</span></div>
      <div><small>Usuarios únicos promedio por campaña en YouTube</small><b class="num">${F.int(aG)}</b><span>Promedio de las ${nG} campañas con YouTube; no se suma</span></div>
      <div><small>Reproducciones y views</small><b class="num">${F.int(TM.views + TG.views)}</b><span>Meta ${F.M(TM.views)} · YouTube ${F.M(TG.views)}</span></div>
      <div><small>Inversión total del año</small><b class="num">${F.usd(TT.costo)}</b><span>Consumo en plataformas · Meta ${F.usd(TM.costo)} y Google ${F.usd(TG.costo)}</span></div></div>`;

  // ---------- Capítulo resumen Toña 2026 ----------
  const meses = [...new Set(R.map((r) => r.fecha.slice(0, 7)))].sort();
  const root = document.getElementById('t26');
  root.innerHTML = `
  <header class="camp-h" id="t26-h" style="--c:#c8202f"><span class="camp-n">★</span><div><small>Toña 2026 · Meta y Google</small><h2>Campañas y activaciones</h2><p>${rg(R[0].fecha, D.actualizado)} · Destapa la Lata, Mundial, Hípica, Celebremos Nicaragua y las activaciones de marca</p></div><span class="camp-st">4 campañas y activaciones</span>
    <nav class="camp-nav" aria-label="Secciones de Toña 2026"><a href="#t26-tiles">Cifras del año</a><a href="#t26-camps">Resultados por campaña</a><a href="#t26-mes">Inversión e impresiones por mes</a>${NEW.map((k) => `<a href="#c-${k}">${CB[k].nombre}</a>`).join('')}<a href="#global">Activaciones</a></nav></header>
  <section class="t26-tiles" id="t26-tiles" aria-label="Cifras del año">
    <div class="t26-tl meta"><div class="t26-plh">${IC.meta}<b>Meta</b><small>Facebook e Instagram</small></div><div class="t26-g">
      <div><small>Mayor alcance</small><b class="num">${F.int(bestM.meta.alc)}</b><span>${esc(bestM.nombre)}</span></div>
      <div><small>Impresiones</small><b class="num">${F.int(TM.imp)}</b><span>CPM ${F.usd(TM.costo / TM.imp * 1000)}</span></div>
      <div><small>Interacciones</small><b class="num">${F.int(TM.inter)}</b><span>Tasa ${F.pct1(TM.inter / TM.imp)}</span></div>
      <div><small>Inversión</small><b class="num">${F.usd(TM.costo)}</b><span>${F.pct1(TM.costo / TT.costo)} de la inversión del año</span></div>
      <div class="w"><small>Reproducciones de video</small><b class="num">${F.int(TM.views)}</b><span>Facebook e Instagram, en el año</span></div></div></div>
    <div class="t26-tl google"><div class="t26-plh">${IC.google}<b>Google</b><small>YouTube</small></div><div class="t26-g">
      <div><small>Mayor alcance (usuarios únicos)</small><b class="num">${F.int(bestG.google.alc)}</b><span>${esc(bestG.nombre)}${bestG.google.alc_tipo === 'etapa' ? ' · YouTube, promedio por etapa' : ''}</span></div>
      <div><small>Impresiones</small><b class="num">${F.int(YT.imp)}</b><span>CPM ${F.usd(YT.costo / YT.imp * 1000)}</span></div>
      <div><small>Views</small><b class="num">${F.int(YT.views)}</b><span>Costo por view $${nf(4).format(YT.costo / YT.views)}</span></div>
      <div><small>Inversión</small><b class="num">${F.usd(YT.costo)}</b><span>${F.pct1(YT.costo / TT.costo)} de la inversión del año</span></div>
      <div class="w"><small>Clics</small><b class="num">${F.int(YT.clics)}</b><span>CTR ${nf(2).format(YT.clics / YT.imp * 100)}%</span></div></div></div>
    ${DSP ? `<div class="t26-tl disp"><div class="t26-plh"><svg viewBox="0 0 24 20" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 18.5h8M12 14.5v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><b>Display</b><small>Google Display Network</small></div><div class="t26-g">
      <div><small>Usuarios únicos</small><b class="num">${F.int(DSP.alc)}</b><span>Frecuencia ${F.d2(DSP.frec)}</span></div>
      <div><small>Impresiones</small><b class="num">${F.int(DSP.imp)}</b><span>CPM ${F.usd(DSP.costo / DSP.imp * 1000)}</span></div>
      <div><small>Clics</small><b class="num">${F.int(DSP.clics)}</b><span>CTR ${nf(2).format(DSP.clics / DSP.imp * 100)}%</span></div>
      <div><small>Inversión</small><b class="num">${F.usd(DSP.costo)}</b><span>${F.pct1(DSP.costo / TG.costo)} de la inversión en Google</span></div>
      <div class="w"><small>Campaña activa</small><b class="t">${esc(DSP.camp)}</b><span>${rg(DSP.desde, DSP.hasta)} · única activación de Display en el año</span></div></div></div>` : ''}
  </section>
  <section class="card" id="t26-camps" style="margin-top:var(--gap)"><div class="blk-t" style="--c:#c8202f">Resultados por campaña <small>Meta y Google por separado; el alcance no se suma entre campañas ni plataformas</small></div>
    <div class="t26-cs">${CA.map((c) => `<a class="t26-c" href="#${c.id === 'activaciones' ? 'global' : 'c-' + c.id}" style="--c:${COL[c.id]}"><div class="t26-ch"><b>${esc(c.nombre)}</b><small>${rg(c.desde, c.hasta)}</small></div>
      <div class="t26-cm">${['meta', 'google'].map((k) => c[k] ? `<div class="t26-mini ${k}"><span>${IC[k]}${k === 'meta' ? 'Meta' : 'Google'}</span><b class="num">${F.int(c[k].alc)}</b><small>${alcLbl(c[k], k).toLowerCase().replace('youtube', 'YouTube')}</small>${c[k].disp_alc && DSP ? `<em>${F.M(c[k].imp - DSP.imp)} imp. · ${F.usd(c[k].costo - DSP.costo)}</em></div><div class="t26-mini disp"><span><svg viewBox="0 0 24 20" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 18.5h8M12 14.5v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Display</span><b class="num">${F.int(c[k].disp_alc)}</b><small>usuarios únicos (una etapa)</small><em>${F.M(DSP.imp)} imp. · ${F.usd(DSP.costo)}</em>` : `<em>${F.M(c[k].imp)} imp. · ${F.usd(c[k].costo)}</em>`}</div>` : `<div class="t26-mini off"><span>${IC[k]}Google</span><small>Solo pauta en Meta</small></div>`).join('')}</div></a>`).join('')}</div></section>
  <section class="card" id="t26-mes" style="margin-top:var(--gap)"><div class="blk-t" style="--c:#c8202f">Inversión e impresiones por mes <small>Meta y Google</small></div>
    <div class="ctl" style="margin-top:10px">${seg('t26-mes-m', [['costo', 'Inversión'], ['imp', 'Impresiones']])}${seg('t26-mes-v', [['camp', 'Por campaña'], ['can', 'Por plataforma']])}</div><div id="t26-mes-k"></div><div class="t26-chart" id="t26-mes-c"></div></section>
  ${NEW.map((k) => { const c = CB[k]; return `
  <header class="camp-h" id="c-${k}" style="--c:${COL[k]}"><span class="camp-n">${INI[k]}</span><div><small>Campaña ${NEW.indexOf(k) + 1} de ${NEW.length} · Meta${c.google ? ' y Google' : ''}</small><h2>${esc(c.nombre)}</h2><p>${rg(c.desde, c.hasta)} · ${TXT[k]}</p></div><span class="camp-st">${c.hasta < D.actualizado ? 'Finalizada' : 'En curso'}</span>
    <nav class="camp-nav"><a href="#c-${k}-met">Métricas</a><a href="#c-${k}-ent">Entrega diaria</a><a href="#c-${k}-cre">Creativos</a></nav></header>
  <section class="card" id="c-${k}-met" style="margin-top:var(--gap)"><div class="blk-t" style="--c:${COL[k]}">Métricas por plataforma · ${esc(c.nombre)}${c.meta.alc_tipo === 'mensual' ? ' <small>La hoja reporta el alcance por mes; se muestra el promedio mensual</small>' : ''}</div><div class="t26-pls">${platBox(c.meta, 'meta')}${platBox(c.google, 'google')}</div>
    ${c.meta.alc_mes ? `<div class="t26-mm">${c.meta.alc_mes.map(([m, v], i) => `<div><small>${MES[+m.slice(5, 7) - 1]} · alcance Meta</small><b class="num">${F.int(v)}</b>${c.google && c.google.alc_mes[i] ? `<span>${F.int(c.google.alc_mes[i][1])} usuarios únicos Google</span>` : ''}</div>`).join('')}</div>` : ''}</section>
  <section class="card" id="c-${k}-ent" style="margin-top:var(--gap)"><div class="blk-t" style="--c:${COL[k]}">Entrega diaria · ${esc(c.nombre)}</div><div class="ctl" style="margin-top:10px">${seg('c-' + k + '-seg', [['imp', 'Impresiones'], ['costo', 'Inversión'], ['views', 'Views y reproducciones']])}</div>
    ${keys([{ n: 'Meta', c: COL[k] }, { n: 'Google', c: '#f2b705' }])}<div class="t26-chart" id="c-${k}-ch"></div></section>
  <section class="card" id="c-${k}-cre" style="margin-top:var(--gap)"><div class="blk-t" style="--c:${COL[k]}">Creativos · ${esc(c.nombre)} <small>Los de mayor entrega en cada plataforma</small></div><div class="t26-crs" id="c-${k}-crs"></div></section>`; }).join('')}`;

  // Gráfico por mes
  { let met = 'costo', vista = 'camp';
    const draw = () => { const series = vista === 'camp' ? CA.map((c) => ({ n: c.nombre, c: COL[c.id], v: meses.map((m) => sum(R.filter((r) => r.camp === c.id && r.fecha.startsWith(m)), met)) }))
        : [['Meta', '#1877f2'], ['Google', '#f2b705']].map(([n, c]) => ({ n, c, v: meses.map((m) => sum(R.filter((r) => r.canal === n && r.fecha.startsWith(m)), met)) }));
      document.getElementById('t26-mes-k').innerHTML = keys(series);
      stack(document.getElementById('t26-mes-c'), meses.map((m) => MES[+m.slice(5) - 1]), series, MET[met][1], (i) => MES[+meses[i].slice(5) - 1] + ' 2026 · ' + MET[met][0]); };
    bindSeg('t26-mes-m', (k) => { met = k; draw(); }); bindSeg('t26-mes-v', (k) => { vista = k; draw(); }); }

  // Por campaña: entrega diaria y creativos
  NEW.forEach((k) => {
    const rs = R.filter((r) => r.camp === k), ds = [...new Set(rs.map((r) => r.fecha))].sort();
    bindSeg('c-' + k + '-seg', (m) => stack(document.getElementById('c-' + k + '-ch'), ds.map(F.fecha), [['Meta', COL[k]], ['Google', '#f2b705']].map(([n, c]) => ({ n, c, v: ds.map((d) => sum(rs.filter((r) => r.fecha === d && r.canal === n), m)) })), MET[m][1], (i) => F.fecha(ds[i]) + ' · ' + MET[m][0]));
    const seen = new Set(), meta = CR.filter((c) => c.camp === k && c.canal === 'Meta' && c.img).sort((a, b) => b.imp - a.imp).filter((c) => !seen.has(c.img) && seen.add(c.img)).slice(0, 6);
    const yt = CR.filter((c) => c.camp === k && c.canal === 'Google').sort((a, b) => b.views - a.views).slice(0, 4);
    document.getElementById('c-' + k + '-crs').innerHTML = meta.map((c, i) => `<article class="cre"><div class="thumb sq"><img src="${esc(c.img)}" alt="${esc(c.nombre)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><span class="ph">${esc(c.nombre)}</span><span class="rank">#${i + 1}</span><span class="net" style="--n:#1877f2">Meta</span></div>
        <div class="cre-body"><b class="cre-name">${esc(c.nombre.replace(/_/g, ' '))}</b><div><span>Impresiones</span><b class="num">${F.int(c.imp)}</b></div><div><span>Fechas</span><b>${rg(c.desde, c.hasta)}</b></div></div></article>`).join('')
      + yt.map((c, i) => `<a class="cre" href="https://www.youtube.com/watch?v=${esc(c.video)}" target="_blank" rel="noopener"><div class="thumb"><img src="https://i.ytimg.com/vi/${esc(c.video)}/hqdefault.jpg" alt="Video de YouTube" loading="lazy" onerror="this.remove()"><span class="ph">YouTube</span><span class="rank">#${i + 1}</span><span class="net" style="--n:#e62117">YouTube</span></div>
        <div class="cre-body"><b class="cre-name" data-yt="${esc(c.video)}">Video ${esc(c.video)}</b><div><span>Views</span><b class="num">${F.int(c.views)}</b></div><div><span>Fechas</span><b>${rg(c.desde, c.hasta)}</b></div></div></a>`).join('');
  });
  // Títulos reales de los videos de YouTube (oEmbed, sin clave)
  document.querySelectorAll('#t26 [data-yt]').forEach((el) => fetch('https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=' + el.dataset.yt).then((r) => r.ok ? r.json() : null).then((j) => { if (j && j.title) el.textContent = j.title; }).catch(() => {}));
})();

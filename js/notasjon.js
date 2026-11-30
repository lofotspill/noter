/* Notasjon: notesystem som SVG.
   Posisjon (pos): 0 = nederste notelinje, 1 = første mellomrom, 2 = 2. linje, … 8 = øverste linje.
   Negative tall ligger under systemet, tall over 8 ligger over. */
const Noter = (function () {
  const NAVN = ['C', 'D', 'E', 'F', 'G', 'A', 'H'];
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, H: 11 };
  const BASE = { G: 30, F: 18 };           // trinn for nederste linje: E4 (G-nøkkel), G2 (F-nøkkel)
  const NS = 'http://www.w3.org/2000/svg';
  const SP = 20;                            // avstand mellom linjer
  const H = SP / 2;
  const FARGE = { ok: '#2f8f6b', bad: '#c9496f', hl: '#2e6577', ghost: '#9aa5b1', normal: '#2a2f3a' };

  function el(navn, attr, forelder) {
    const e = document.createElementNS(NS, navn);
    if (attr) for (const k in attr) e.setAttribute(k, attr[k]);
    if (forelder) forelder.appendChild(e);
    return e;
  }

  function mod(a, n) { return ((a % n) + n) % n; }
  function posTilTone(pos, clef) {
    const s = BASE[clef] + pos;
    return { l: NAVN[mod(s, 7)], o: Math.floor(s / 7) };
  }
  function toneTilPos(l, o, clef) { return o * 7 + NAVN.indexOf(l) - BASE[clef]; }
  function midi(t) { return 12 * (t.o + 1) + SEMI[t.l]; }
  function posMidi(pos, clef) { return midi(posTilTone(pos, clef)); }
  function bokstav(pos, clef) { return posTilTone(pos, clef).l; }
  function erLinje(pos) { return mod(pos, 2) === 0; }
  function posNavn(pos) {
    if (pos >= 0 && pos <= 8) {
      return erLinje(pos) ? (pos / 2 + 1) + '. linje' : ((pos + 1) / 2) + '. mellomrom';
    }
    return erLinje(pos) ? 'en hjelpelinje' : 'et mellomrom ved hjelpelinjene';
  }
  function antallHjelpelinjer(pos) {
    let n = 0;
    if (pos <= -2) { for (let p = -2; p >= pos; p -= 2) n++; }
    if (pos >= 10) { for (let p = 10; p <= pos; p += 2) n++; }
    return n;
  }
  function nokkelNavn(clef) { return clef === 'F' ? 'F-nøkkel' : 'G-nøkkel'; }
  function referansePos(clef) { return clef === 'F' ? 6 : 2; }   // linja nøkkelen markerer
  function referanseBokstav(clef) { return clef === 'F' ? 'F' : 'G'; }

  /* ---------------- Fortegn og forhåndstegn ---------------- */
  const FORH_G = { '#': [8, 5, 9, 6, 3, 7, 4], 'b': [4, 7, 3, 6, 2, 5, 1] };   // posisjoner i G-nøkkel
  const FORH_REKKE = { '#': ['F', 'C', 'G', 'D', 'A', 'E', 'H'], 'b': ['H', 'E', 'A', 'D', 'G', 'C', 'F'] };
  function forhPos(type, i, clef) { return FORH_G[type][i] - (clef === 'F' ? 2 : 0); }
  /* Hvor mange halvtoner forhåndstegnet flytter en bokstav (+1, -1 eller 0) */
  function forhEffekt(bokst, forh) {
    if (!forh || !forh.antall) return 0;
    const i = FORH_REKKE[forh.type].indexOf(bokst);
    return (i >= 0 && i < forh.antall) ? (forh.type === '#' ? 1 : -1) : 0;
  }
  /* Faktisk tonehøyde for en note med eget fortegn (#, b, n) og/eller forhåndstegn */
  function noteMidi(nt, clef, forh) {
    let a;
    if (nt.fortegn === '#') a = 1;
    else if (nt.fortegn === 'b') a = -1;
    else if (nt.fortegn === 'n') a = 0;
    else if (nt.klinger === '#') a = 1;
    else if (nt.klinger === 'b') a = -1;
    else a = forhEffekt(bokstav(nt.pos, clef), forh);
    return posMidi(nt.pos, clef) + a;
  }
  /* Tegner fortegn med senter i (x, y) */
  function tegnFortegn(forelder, type, x, y, farge) {
    const g = el('g', { transform: 'translate(' + x + ',' + y + ')', stroke: farge || 'currentColor', fill: 'none', 'stroke-linecap': 'round', class: 'fortegn' }, forelder);
    if (type === '#') {
      el('line', { x1: -3.6, x2: -3.6, y1: -15, y2: 12, 'stroke-width': 1.7 }, g);
      el('line', { x1: 3.6, x2: 3.6, y1: -12, y2: 15, 'stroke-width': 1.7 }, g);
      el('line', { x1: -7.5, x2: 7.5, y1: -2.5, y2: -6.5, 'stroke-width': 3.6 }, g);
      el('line', { x1: -7.5, x2: 7.5, y1: 6.5, y2: 2.5, 'stroke-width': 3.6 }, g);
    } else if (type === 'b') {
      el('line', { x1: -4, x2: -4, y1: -22, y2: 9, 'stroke-width': 1.9 }, g);
      el('path', { d: 'M-4,9 C 6,3 11,-3 6,-8 C 3,-10.5 -1,-8.5 -4,-3.5', 'stroke-width': 2.3 }, g);
    } else {
      el('line', { x1: -4, x2: -4, y1: -15, y2: 5, 'stroke-width': 1.7 }, g);
      el('line', { x1: 4, x2: 4, y1: -5, y2: 15, 'stroke-width': 1.7 }, g);
      el('line', { x1: -4, x2: 4, y1: -1.2, y2: -4.2, 'stroke-width': 3.2 }, g);
      el('line', { x1: -4, x2: 4, y1: 7, y2: 4, 'stroke-width': 3.2 }, g);
    }
    return g;
  }

  /* ---------------- Notesystem ---------------- */
  function renderStaff(o) {
    o = o || {};
    const clef = o.clef || 'G';
    const notes = o.notes || [];
    let minP = 0, maxP = 8;
    if (o.range) { minP = Math.min(minP, o.range[0]); maxP = Math.max(maxP, o.range[1]); }
    notes.forEach(function (n) {
      if (n.pause) return;
      minP = Math.min(minP, n.pos - 1);
      maxP = Math.max(maxP, n.pos + 1);
      if ((n.dur || 'q') !== 'w') {
        if (n.pos < 4) maxP = Math.max(maxP, n.pos + 7); else minP = Math.min(minP, n.pos - 7);
      }
    });
    const visKlav = o.klav !== false;
    const forh = (o.forh && o.forh.antall) ? o.forh : null;
    if (forh) for (let i = 0; i < forh.antall; i++) { const fp = forhPos(forh.type, i, clef); minP = Math.min(minP, fp - 1); maxP = Math.max(maxP, fp + 1); }
    if (visKlav && clef === 'G') { minP = Math.min(minP, -3.3); maxP = Math.max(maxP, 11.4); }
    minP -= 1; maxP += 1;
    const forhStart = visKlav ? 74 : 22;
    let x0 = Math.max(visKlav ? 112 : 36, forh ? forhStart + forh.antall * 15 + 30 : 0);
    const taktX = x0 - 14;
    if (o.taktart) x0 += 34;
    /* Proporsjonal plassering (melodier): bredde etter notelengde, plass til taktstreker */
    const VERDI = { w: 4, h: 2, q: 1, e: 0.5 };
    let xs = null, strekX = [];
    if (o.proporsjonal) {
      xs = []; let xx = x0 + 6;
      notes.forEach(function (nt) {
        const b = (VERDI[nt.dur || 'q'] || 1) * (nt.punkt ? 1.5 : 1);
        const w = 30 + 26 * Math.min(b, 2.5);
        xs.push(xx + 16); xx += w;
        if (nt.strek) { strekX.push(xx - 4); xx += 14; }
      });
      o.width = Math.max(o.width || 0, xx + 8);
    }
    const gap = o.gap || 62;
    const n = notes.length;
    const W = xs ? o.width : Math.max(o.width || 0, x0 + Math.max(n, 1) * gap + 16);
    const harEtikett = notes.some(function (x) { return x.label; });
    const harEtikett2 = notes.some(function (x) { return x.label2; });
    const etikettH = (harEtikett ? 34 : 0) + (harEtikett2 ? 30 : 0);
    const Ht = (maxP - minP) * H + etikettH;
    const y = function (p) { return (maxP - p) * H; };

    const svg = el('svg', { viewBox: '0 0 ' + W + ' ' + Ht, class: 'staff', role: 'img' });
    svg.style.width = Math.min(W * (o.skala || 1.15), 760) + 'px';
    svg.style.maxWidth = '100%';
    svg.style.height = 'auto';
    if (o.alt) svg.setAttribute('aria-label', o.alt);

    // linjer
    const gLinjer = el('g', { class: 'linjer' }, svg);
    for (let p = 0; p <= 8; p += 2) {
      el('line', { x1: 6, x2: W - 6, y1: y(p), y2: y(p), stroke: '#44505f', 'stroke-width': 1.4 }, gLinjer);
    }
    // markerte linjer (f.eks. G-linja)
    (o.markerLinjer || []).forEach(function (m) {
      el('line', { x1: 6, x2: W - 6, y1: y(m.pos), y2: y(m.pos), stroke: m.farge || '#e0708f', 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0.9 }, svg);
      if (m.tekst) {
        const t = el('text', { x: W - 10, y: y(m.pos) - 5, 'text-anchor': 'end', class: 'staff-merke' }, svg);
        t.textContent = m.tekst;
        t.setAttribute('fill', m.farge || '#e0708f');
      }
    });
    // etiketter for linjer/mellomrom
    if (o.posEtiketter) {
      for (let p = 0; p <= 8; p++) {
        const t = el('text', { 'text-anchor': 'end', class: 'staff-etikett' }, svg);
        if (erLinje(p)) { t.setAttribute('x', W - 10); t.setAttribute('y', y(p) - 4); t.setAttribute('fill', '#2e6577'); }
        else { t.setAttribute('x', W - 140); t.setAttribute('y', y(p) + 4); t.setAttribute('fill', '#c9496f'); }
        t.textContent = posNavn(p);
      }
    }
    // nøkkel
    if (visKlav) {
      const k = SP / GLYFER.SP;
      if (clef === 'G') {
        const s = k * 0.9;
        el('path', { d: GLYFER.gklav.d, fill: '#2a2f3a', transform: 'translate(' + (14 - 50 * s) + ',' + y(2) + ') scale(' + s + ',' + (-s) + ') translate(0,' + (-GLYFER.SP) + ')' }, svg);
      } else {
        el('path', { d: GLYFER.fklav.d, fill: '#2a2f3a', transform: 'translate(' + (14 - 50 * k) + ',' + y(0) + ') scale(' + k + ',' + (-k) + ')' }, svg);
      }
    }

    if (forh) for (let i = 0; i < forh.antall; i++) tegnFortegn(svg, forh.type, forhStart + i * 15, y(forhPos(forh.type, i, clef)), '#2a2f3a');

    if (o.taktart) [o.taktart[0], o.taktart[1]].forEach(function (tall, k) {
      const t = el('text', { x: taktX + 16, y: y(k === 0 ? 6 : 2) + 12, 'text-anchor': 'middle', 'font-family': 'Georgia, serif', 'font-weight': 'bold', 'font-size': 37, fill: '#2a2f3a' }, svg);
      t.textContent = tall;
    });
    strekX.forEach(function (bx, k) {
      el('line', { x1: bx, x2: bx, y1: y(8), y2: y(0), stroke: '#2a2f3a', 'stroke-width': 1.8 }, svg);
      if (k === strekX.length - 1 && o.sluttstrek) el('line', { x1: bx + 5, x2: bx + 5, y1: y(8), y2: y(0), stroke: '#2a2f3a', 'stroke-width': 5 }, svg);
    });

    function xAv(i) { return xs ? xs[i] : x0 + (i + 0.5) * (W - x0 - 10) / Math.max(n, 1); }

    function tegnNote(g, x, pos, dur, farge, medHjelpelinjer) {
      g.style.color = farge || FARGE.normal;
      if (medHjelpelinjer !== false) {
        for (let p = -2; p >= pos; p -= 2) el('line', { x1: x - 19, x2: x + 19, y1: y(p), y2: y(p), stroke: '#44505f', 'stroke-width': 1.4 }, g);
        for (let p = 10; p <= pos; p += 2) el('line', { x1: x - 19, x2: x + 19, y1: y(p), y2: y(p), stroke: '#44505f', 'stroke-width': 1.4 }, g);
      }
      const cy = y(pos);
      if (dur === 'w') {
        el('ellipse', { cx: x, cy: cy, rx: 12.5, ry: 8.4, fill: 'none', stroke: 'currentColor', 'stroke-width': 3.2 }, g);
        el('ellipse', { cx: x, cy: cy, rx: 4.6, ry: 7.4, fill: 'currentColor', transform: 'rotate(-35 ' + x + ' ' + cy + ')' }, g);
        return;
      }
      const open = dur === 'h';
      const hode = el('ellipse', { cx: x, cy: cy, rx: 11.2, ry: 8.1, transform: 'rotate(-18 ' + x + ' ' + cy + ')', class: 'hode' }, g);
      if (open) { hode.setAttribute('fill', '#fff'); hode.setAttribute('stroke', 'currentColor'); hode.setAttribute('stroke-width', 2.6); }
      else { hode.setAttribute('fill', 'currentColor'); }
      const opp = pos < 4;
      const sx = opp ? x + 10.2 : x - 10.2;
      const sy2 = opp ? cy - 3.5 * SP : cy + 3.5 * SP;
      el('line', { x1: sx, x2: sx, y1: cy, y2: sy2, stroke: 'currentColor', 'stroke-width': 2 }, g);
      if (dur === 'e') {
        const d = opp
          ? 'M' + sx + ',' + sy2 + ' c0,14 16,16 13,36 c-1,-12 -8,-16 -13,-18 z'
          : 'M' + sx + ',' + sy2 + ' c0,-14 -16,-16 -13,-36 c1,12 8,16 13,18 z';
        el('path', { d: d, fill: 'currentColor' }, g);
      }
    }

    const noteGrupper = [];
    notes.forEach(function (nt, i) {
      const g = el('g', { class: 'note', 'data-i': i }, svg);
      const x = xAv(i);
      if (nt.pause) {
        g.style.color = FARGE[nt.tilstand] || FARGE.normal;
        const d = nt.dur || 'q';
        if (d === 'w') el('rect', { x: x - 11, y: y(6), width: 22, height: 9, fill: 'currentColor' }, g);
        else if (d === 'h') el('rect', { x: x - 11, y: y(4) - 9, width: 22, height: 9, fill: 'currentColor' }, g);
        else if (typeof Rytme !== 'undefined' && Rytme.tegnPause) Rytme.tegnPause(g, x, y(4), d);
      } else {
        tegnNote(g, x, nt.pos, nt.dur || 'q', FARGE[nt.tilstand] || FARGE.normal);
      }
      if (nt.punkt) el('circle', { cx: x + 20, cy: y(nt.pause ? 5 : (erLinje(nt.pos) ? nt.pos + 1 : nt.pos)), r: 3, fill: 'currentColor' }, g);
      if (nt.fortegn) tegnFortegn(g, nt.fortegn, x - 25, y(nt.pos));
      if (nt.label) {
        const t = el('text', { x: x, y: Ht - 8 - (harEtikett2 ? 30 : 0), 'text-anchor': 'middle', class: 'staff-notenavn' }, svg);
        t.textContent = nt.label;
      }
      if (nt.label2) {
        const t = el('text', { x: x, y: Ht - 8, 'text-anchor': 'middle', class: 'staff-notenavn grep' }, svg);
        t.textContent = nt.label2;
      }
      if (o.velg) {
        const hit = el('rect', { x: x - 26, y: y(nt.pos) - 20, width: 52, height: 40, fill: 'transparent', style: 'cursor:pointer' }, g);
        hit.addEventListener('click', function () { o.velg(i, nt); });
        g.classList.add('valgbar');
      }
      noteGrupper.push({ g: g, x: x, nt: nt });
    });

    // klikkbare posisjoner (plasser/trykk)
    const api = {
      el: svg,
      posY: y,
      settNote: function (i, tilstand) {
        const gr = noteGrupper[i];
        if (!gr) return;
        gr.g.style.color = FARGE[tilstand] || FARGE.normal;
        gr.g.setAttribute('data-tilstand', tilstand);
      },
      plasser: function (pos, tilstand, dur) {
        api.fjernPlassert();
        const g = el('g', { class: 'plassert' }, svg);
        const x = x0 + (W - x0) / 2;
        tegnNote(g, x, pos, dur || 'q', FARGE[tilstand] || FARGE.hl);
      },
      fasit: function (pos) {
        const g = el('g', { class: 'plassert fasit', opacity: 0.65 }, svg);
        tegnNote(g, x0 + (W - x0) / 2 + 70, pos, 'q', FARGE.ok);
      },
      fjernPlassert: function () {
        svg.querySelectorAll('.plassert').forEach(function (e) { e.remove(); });
      }
    };

    if (o.klikk) {
      const r = o.klikk.omraade || [0, 8];
      const ghost = el('g', { class: 'ghost', opacity: 0.55 }, svg);
      const xMid = x0 + (W - x0) / 2;
      for (let p = r[0]; p <= r[1]; p++) {
        const rect = el('rect', { x: x0 - 20, y: y(p) - H / 2, width: W - x0 + 14, height: H, fill: 'transparent', class: 'sone', 'data-pos': p, style: 'cursor:pointer' }, svg);
        rect.addEventListener('pointerenter', function () {
          if (svg.classList.contains('laast')) return;
          ghost.innerHTML = '';
          tegnNote(ghost, xMid, p, 'q', FARGE.ghost);
        });
        rect.addEventListener('pointerleave', function () { ghost.innerHTML = ''; });
        rect.addEventListener('click', function () {
          if (svg.classList.contains('laast')) return;
          ghost.innerHTML = '';
          o.klikk.paa(p);
        });
      }
    }
    return api;
  }

  return {
    NAVN: NAVN, SEMI: SEMI, FARGE: FARGE,
    posTilTone: posTilTone, toneTilPos: toneTilPos, midi: midi, posMidi: posMidi,
    bokstav: bokstav, erLinje: erLinje, posNavn: posNavn, antallHjelpelinjer: antallHjelpelinjer,
    nokkelNavn: nokkelNavn, referansePos: referansePos, referanseBokstav: referanseBokstav,
    renderStaff: renderStaff, el: el, noteMidi: noteMidi, forhEffekt: forhEffekt, forhPos: forhPos, FORH_REKKE: FORH_REKKE, tegnFortegn: tegnFortegn
  };
})();

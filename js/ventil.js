/* Ventilgrep for B-stemt baryton/trompet-system med 3 ventiler.
   Regnes ut fra naturtoneserien: en tone spilles med den ventilkombinasjonen som senker en naturtone akkurat nok.
   Skrevet tone i G-nøkkel (midi 60 = C4 skrevet). For F-nøkkel (klingende notasjon) legges 14 halvtoner til. */
const Ventil = (function () {
  const NATURTONER = [60, 67, 72, 76, 79, 84];     // C4 G4 C5 E5 G5 C6 (skrevet)
  const KOMBO = ['0', '2', '1', '12', '23', '13', '123'];   // senker 0,1,2,3,4,5,6 halvtoner
  const NS = 'http://www.w3.org/2000/svg';

  function grep(midi, clef) {
    const w = clef === 'F' ? midi + 14 : midi;
    if (w < 54 || w > 84) return null;
    for (let s = 0; s <= 6; s++) if (NATURTONER.indexOf(w + s) >= 0) return KOMBO[s];
    return null;
  }
  function grepPos(pos, clef) { return grep(Noter.posMidi(pos, clef), clef); }

  /* Alle posisjoner (lo..hi) med et gitt grep */
  function posMedGrep(g, clef, lo, hi) {
    const ut = [];
    for (let p = lo; p <= hi; p++) if (grepPos(p, clef) === g) ut.push(p);
    return ut;
  }

  function el(n, a, f) { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (f) f.appendChild(e); return e; }

  /* Tre ventiler sett ovenfra: trykkede er fylt. */
  function svg(g, o) {
    o = o || {};
    const s = o.storrelse || 1;
    const W = 150, H = o.utenTekst ? 56 : 84;
    const e = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W * s, height: H * s, role: 'img', 'aria-label': 'Ventilgrep ' + g });
    for (let i = 1; i <= 3; i++) {
      const trykt = g !== '0' && g.indexOf(String(i)) >= 0;
      const cx = 25 + (i - 1) * 50;
      el('circle', { cx: cx, cy: 28, r: 20, fill: trykt ? '#e9a3b7' : '#fff', stroke: trykt ? '#c9496f' : '#8aa3ad', 'stroke-width': 3 }, e);
      const t = el('text', { x: cx, y: 35, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: trykt ? '#7d2641' : '#6b8591', 'font-family': 'Georgia, serif' }, e);
      t.textContent = i;
    }
    if (!o.utenTekst) {
      const t = el('text', { x: W / 2, y: 78, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: '#1f4a59' }, e);
      t.textContent = g === '0' ? '0  (ingen)' : g;
    }
    return e;
  }

  Oppgaver.Vis.ventil = function (spec, boks) {
    const rad = Oppgaver.$('div', 'ventilrad');
    (spec.grepper || [spec.grep]).forEach(function (g) {
      const f = Oppgaver.$('div', 'ventilfigur');
      f.appendChild(svg(g, { storrelse: spec.storrelse || 0.9 }));
      rad.appendChild(f);
    });
    boks.appendChild(rad);
  };

  /* Liten tabell (navn og grep) for plassene lo..hi, til hint */
  function miniTabell(clef, lo, hi) {
    let a = '', b = '';
    for (let p = lo; p <= hi; p++) {
      const g = grepPos(p, clef);
      if (!g) continue;
      a += '<th>' + Noter.bokstav(p, clef) + '</th>';
      b += '<td>' + g + '</td>';
    }
    return '<div class="tabellramme"><table class="grepTabell halvtabell"><tr>' + a + '</tr><tr>' + b + '</tr></table></div><div class="smaa">Fra lavest til høyest.</div>';
  }

  /* ---------- Generatorer ---------- */
  const rnd = Oppgaver.rnd, blande = Oppgaver.blande, G = Oppgaver.Gen;
  const ALLE = ['0', '1', '2', '12', '13', '23', '123'];

  function posListe(clef, lo, hi) {
    const ut = [];
    for (let p = lo; p <= hi; p++) if (grepPos(p, clef)) ut.push(p);
    return ut;
  }
  function tekstGrep(g) { return g === '0' ? '0 (ingen ventiler)' : g; }

  /* Se en note, velg ventilgrep */
  G.noteGrep = function (n, clef, lo, hi) {
    const ut = [];
    blande(posListe(clef, lo, hi)).slice(0, n).forEach(function (p) {
      const g = grepPos(p, clef), bokst = Noter.bokstav(p, clef);
      const feil = blande(ALLE.filter(function (x) { return x !== g; })).slice(0, 3);
      const valg = blande(feil.concat([g]));
      ut.push({
        type: 'valg', spm: 'Hvilket <b>ventilgrep</b> har denne noten?',
        visuell: { type: 'noter', noter: [{ pos: p }], bredde: 260 },
        valg: valg.map(tekstGrep), riktig: valg.indexOf(g), bland: false,
        hint: 'Finn først navnet på noten: den heter <b>' + bokst + '</b>. Se så hvilket grep ' + bokst + ' har:' + miniTabell(clef, lo, hi),
        forklaring: 'Noten heter ' + bokst + ' og spilles med grep ' + g + '.'
      });
    });
    return ut;
  };

  /* Se et grep, finn riktig note blant tre */
  G.grepNote = function (n, clef, lo, hi) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const pos = blande(posListe(clef, lo, hi));
      const brukt = {}, valgt = [];
      pos.forEach(function (p) { const g = grepPos(p, clef); if (!brukt[g] && valgt.length < 3) { brukt[g] = true; valgt.push(p); } });
      if (valgt.length < 3) continue;
      const mal = rnd(0, 2), g = grepPos(valgt[mal], clef);
      ut.push({
        type: 'valg', spm: 'Hvilken av notene spilles med grep <b>' + tekstGrep(g) + '</b>?',
        visuell: { type: 'flere', liste: [{ type: 'ventil', grep: g, storrelse: 0.9 }, { type: 'noter', noter: valgt.map(function (p, k) { return { pos: p, label: 'ABC'[k] }; }), bredde: 420 }] },
        valg: ['A', 'B', 'C'], riktig: mal, bland: false,
        hint: 'Finn navnet på hver note, og se hvilket grep det har.',
        forklaring: 'Note ' + 'ABC'[mal] + ' heter ' + Noter.bokstav(valgt[mal], clef) + ' og har grep ' + g + '.'
      });
    }
    return ut;
  };

  /* To toner med samme grep: hvilken er høyest? */
  G.sammeGrep = function (n, clef, lo, hi) {
    const ut = [];
    const grupper = {};
    posListe(clef, lo, hi).forEach(function (p) { const g = grepPos(p, clef); (grupper[g] = grupper[g] || []).push(p); });
    const mulige = Object.keys(grupper).filter(function (g) { return grupper[g].length >= 2; });
    if (!mulige.length) return ut;
    for (let i = 0; i < n; i++) {
      const g = mulige[i % mulige.length];
      const par = blande(grupper[g]).slice(0, 2);
      ut.push({
        type: 'valg', spm: 'Begge disse notene spilles med grep <b>' + tekstGrep(g) + '</b>. Hvilken klinger <b>høyest</b>?',
        visuell: { type: 'noter', noter: [{ pos: par[0], label: '1' }, { pos: par[1], label: '2' }], bredde: 340 },
        valg: ['Note 1', 'Note 2'], riktig: par[0] > par[1] ? 0 : 1, bland: false,
        hint: 'Høyere oppe i notesystemet = høyere tone, selv om grepet er det samme.',
        forklaring: 'Samme grep, men ulik tonehøyde. Notene viser hvilken du skal spille; med leppespenning og luft får du fram riktig tone.'
      });
    }
    return ut;
  };

  return { miniTabell: miniTabell, grep: grep, grepPos: grepPos, posMedGrep: posMedGrep, svg: svg, posListe: posListe, tekstGrep: tekstGrep, ALLE: ALLE };
})();

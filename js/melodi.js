/* Melodier: tonehøyde og rytme sammen på notesystemet, avspilling med innteller og «spill med».
   Melodiene skrives som trinn i durskalaen, slik at de passer begge nøklene:
   G-nøkkel: C-dur fra C4 (skrevet, B-stemt baryton). F-nøkkel: B-dur fra B2 (klingende).
   Skrivemåte: '5q 3q 3h | 4q 2q 2h' der tallet er trinnet, komma = en oktav ned, apostrof = en oktav opp,
   bokstaven er verdien (w h q e), punktum = punktert, 'r' foran verdien = pause (f.eks. 'rq'). */
const Melodi = (function () {
  const $ = Oppgaver.$, blande = Oppgaver.blande, rnd = Oppgaver.rnd, G = Oppgaver.Gen;
  const VERDI = { w: 4, h: 2, q: 1, e: 0.5 };

  const BIBLIOTEK = {
    lisa: { tittel: 'Lisa gikk til skolen', kilde: 'Folketone', takt: [4, 4], bpm: 84,
      tekst: '5q 3q 3h | 4q 2q 2h | 1q 2q 3q 4q | 5q 5q 5h | 5q 3q 3h | 4q 2q 2h | 1q 3q 5q 5q | 1w' },
    bae: { tittel: 'Bæ, bæ, lille lam', kilde: 'Folketone', takt: [4, 4], bpm: 84,
      tekst: '1q 1q 5q 5q | 6q 6q 5h | 4q 4q 3q 3q | 2q 2q 1h | 5q 5q 4q 4q | 3q 3q 2h | 5q 5q 4q 4q | 3q 3q 2h | 1q 1q 5q 5q | 6q 6q 5h | 4q 4q 3q 3q | 2q 2q 1h' },
    jakob: { tittel: 'Fader Jakob', kilde: 'Folketone', takt: [4, 4], bpm: 80,
      tekst: '1q 2q 3q 1q | 1q 2q 3q 1q | 3q 4q 5h | 3q 4q 5h | 5e 6e 5e 4e 3q 1q | 5e 6e 5e 4e 3q 1q | 1q 5,q 1h | 1q 5,q 1h' },
    ode: { tittel: 'Ode til gleden', kilde: 'Ludwig van Beethoven', takt: [4, 4], bpm: 88,
      tekst: '3q 3q 4q 5q | 5q 4q 3q 2q | 1q 1q 2q 3q | 3q. 2e 2h | 3q 3q 4q 5q | 5q 4q 3q 2q | 1q 1q 2q 3q | 2q. 1e 1h' },
    vals: { tittel: 'Vals fra Værøy', kilde: 'Laget for dette kurset', takt: [3, 4], bpm: 96,
      tekst: '1q 3q 5q | 5h 3q | 4q 2q 4q | 3h. | 2q 4q 6q | 5h 3q | 2q 3q 2q | 1h.' },
    marsj: { tittel: 'Liten marsj', kilde: 'Laget for dette kurset', takt: [2, 4], bpm: 80,
      tekst: '1e 1e 3e 3e | 5q 5q | 6e 6e 5e 4e | 3q 1q | 2e 2e 4e 4e | 3q 1q | 2q 7,q | 1h' },
    pause: { tittel: 'Pust i pausen', kilde: 'Laget for dette kurset', takt: [4, 4], bpm: 76,
      tekst: '1q 2q 3h | rq 3q 2q 1q | 5h rh | 4q 3q 2h | 1q 2q 3h | rq 5q 4q 3q | 2h 2q 3q | 1h rh' }
  };

  const TONIKA = {
    G: { l: 'C', o: 4, forh: null, toneart: 'C-dur' },
    F: { l: 'H', o: 2, forh: { type: 'b', antall: 2 }, toneart: 'B-dur' }
  };

  /* Tolker teksten til en liste takter med elementer {grad, okt, v, punkt, pause} */
  function tolk(tekst) {
    const takter = [[]];
    tekst.split(/\s+/).forEach(function (tok) {
      if (!tok) return;
      if (tok === '|') { takter.push([]); return; }
      const m = /^(r|\d)([,']*)([whqe])(\.?)$/.exec(tok);
      if (!m) throw new Error('Ukjent melodiledd: ' + tok);
      const e = { v: m[3], punkt: m[4] === '.' };
      if (m[1] === 'r') e.pause = true;
      else {
        e.grad = +m[1];
        e.okt = (m[2].match(/'/g) || []).length - (m[2].match(/,/g) || []).length;
      }
      takter[takter.length - 1].push(e);
    });
    return takter.filter(function (t) { return t.length; });
  }

  function slag(e) { return VERDI[e.v] * (e.punkt ? 1.5 : 1); }

  /* Gjør trinn om til noter i valgt nøkkel */
  function tilNoter(takter, clef) {
    const t = TONIKA[clef] || TONIKA.G;
    const base = Noter.toneTilPos(t.l, t.o, clef);
    const ut = [];
    takter.forEach(function (takt, ti) {
      takt.forEach(function (e, k) {
        const n = { dur: e.v, punkt: e.punkt, takt: ti };
        if (e.pause) { n.pause = true; n.pos = 4; }
        else n.pos = base + (e.grad - 1) + 7 * e.okt;
        if (k === takt.length - 1) n.strek = true;
        ut.push(n);
      });
    });
    return ut;
  }

  function hent(spec) {
    const def = typeof spec.melodi === 'string' && BIBLIOTEK[spec.melodi] ? BIBLIOTEK[spec.melodi] : null;
    const tekst = def ? def.tekst : (spec.tekst || spec.melodi);
    let takter = tolk(tekst);
    if (spec.fra != null) takter = takter.slice(spec.fra, spec.fra + (spec.antall || 2));
    return { takter: takter, takt: spec.takt || (def ? def.takt : [4, 4]), bpm: spec.bpm || (def ? def.bpm : 72), def: def };
  }

  function grepFor(n, clef, forh) {
    if (n.pause) return '';
    return Ventil.grep(Noter.noteMidi(n, clef, forh), clef) || '';
  }
  function navnFor(n, clef, forh) {
    if (n.pause) return '';
    return Fortegn.navnMed(Noter.bokstav(n.pos, clef), forh);
  }
  function midiFor(n, clef, forh) { return Noter.noteMidi(n, clef, forh); }

  /* ---------- Avspilling ---------- */
  let timere = [];
  let aktivStopp = null;
  function stopp() {
    timere.forEach(clearTimeout); timere = [];
    Lyd.stopp();
    if (aktivStopp) { const f = aktivStopp; aktivStopp = null; f(); }
  }
  function etter(ms, f) { timere.push(setTimeout(f, Math.max(0, ms))); }

  /* noter: liste med pos/dur/punkt/pause. opt: clef, forh, takt, bpm, innteller, metronom, paaNote(i), ferdig() */
  function spill(noter, opt) {
    stopp();
    const s = 60 / (opt.bpm || 72);
    const bpt = opt.takt ? opt.takt[0] * 4 / opt.takt[1] : 4;
    const inn = opt.innteller === false ? 0 : bpt;
    const items = [], ons = [];
    let beat = 0;
    noter.forEach(function (n, i) {
      const len = slag({ v: n.dur || 'q', punkt: n.punkt });
      if (!n.pause) {
        items.push({ t: (inn + beat) * s, midi: midiFor(n, opt.clef, opt.forh), notesystem: true, dur: Math.max(0.12, len * s * 0.92), vol: 0.3 });
      }
      ons.push({ i: i, t: (inn + beat) * s, pause: !!n.pause, len: len * s });
      beat += len;
    });
    const total = beat + inn;
    if (opt.metronom !== false) {
      for (let k = 0; k < Math.ceil(total - 1e-9); k++) {
        const innslag = k < inn;
        items.push({ t: k * s, midi: k % bpt === 0 ? 100 : 93, dur: 0.05, vol: innslag ? 0.16 : 0.07, klang: 'myk' });
      }
    }
    const start = Lyd.planlegg(items);
    if (!start) return null;
    const naa = performance.now();
    const d0 = start.perf - naa;
    ons.forEach(function (o) {
      etter(d0 + o.t * 1000, function () { if (opt.paaNote) opt.paaNote(o.i, true); });
      etter(d0 + (o.t + o.len) * 1000 - 40, function () { if (opt.paaNote) opt.paaNote(o.i, false); });
    });
    if (opt.paaInnslag) for (let k = 0; k < inn; k++) etter(d0 + k * s * 1000, function () { opt.paaInnslag(k + 1); });
    etter(d0 + total * s * 1000 + 150, function () { aktivStopp = null; if (opt.ferdig) opt.ferdig(); });
    aktivStopp = opt.vedStopp || null;
    return { varighet: total * s };
  }

  /* ---------- Visning ---------- */
  const ETIKETTER = [
    ['begge', 'Ventiltall og navn'], ['grep', 'Bare ventiltall'], ['navn', 'Bare navn'], ['ingen', 'Ingen hjelp']
  ];

  /* Tegner melodien som en eller flere notelinjer (to takter per linje) */
  function tegn(beholder, noter, o) {
    beholder.innerHTML = '';
    const clef = o.clef, forh = o.forh;
    const perLinje = o.taktPerLinje || 2;
    const linjer = [];
    let gjeldende = [], antTakter = 0;
    noter.forEach(function (n, i) {
      gjeldende.push({ n: n, i: i });
      if (n.strek) {
        antTakter++;
        if (antTakter % perLinje === 0) { linjer.push(gjeldende); gjeldende = []; }
      }
    });
    if (gjeldende.length) linjer.push(gjeldende);
    const kart = [];
    linjer.forEach(function (linje, li) {
      const vis = linje.map(function (x) {
        const n = Object.assign({}, x.n);
        if (o.merk != null && x.i === o.merk) n.tilstand = 'hl';
        if (o.nummer) n.label = String(x.i + 1);
        if (o.etiketter === 'navn' || o.etiketter === 'begge') n.label = navnFor(n, clef, forh);
        if (o.etiketter === 'grep') n.label = grepFor(n, clef, forh);
        if (o.etiketter === 'begge') n.label2 = grepFor(n, clef, forh);
        if (li === linjer.length - 1 && x === linje[linje.length - 1]) n.siste = true;
        return n;
      });
      const st = Noter.renderStaff({
        clef: clef, notes: vis, forh: forh, taktart: li === 0 ? o.takt : null, proporsjonal: true,
        sluttstrek: o.sluttstrek !== false && li === linjer.length - 1, range: [-1, 9]
      });
      st.el.classList.add('melodilinje');
      st.el.style.width = Math.min(st.el.viewBox.baseVal.width * 1.0, 700) + 'px';
      beholder.appendChild(st.el);
      linje.forEach(function (x, k) { kart[x.i] = { st: st, k: k, tilstand: vis[k].tilstand }; });
    });
    return kart;
  }

  Oppgaver.Vis.melodi = function (spec, boks, ctx) {
    const clef = (ctx && ctx.clef) || 'G';
    const t = TONIKA[clef];
    const m = hent(spec);
    const noter = tilNoter(m.takter, clef);
    const avspill = spec.avspilling ? tilNoter(tolk(spec.avspilling), clef) : noter;
    let etiketter = spec.etiketter || 'ingen';
    const TEMPI = [['Sakte', Math.round(m.bpm * 0.7)], ['Middels', m.bpm], ['Raskt', Math.round(m.bpm * 1.2)]];
    let bpm = spec.tempo ? TEMPI[spec.startTempo == null ? 1 : spec.startTempo][1] : (spec.bpm || m.bpm);

    if (spec.visTittel !== false && m.def && spec.fra == null) {
      boks.appendChild($('div', 'melodi-tittel', '<b>' + m.def.tittel + '</b> <span class="dempet">' + m.def.kilde + '</span>'));
    }
    const notefelt = $('div', 'melodi');
    boks.appendChild(notefelt);
    let kart = [];
    function tegnPaaNytt() {
      kart = tegn(notefelt, noter, { clef: clef, forh: t.forh, takt: m.takt, etiketter: etiketter, merk: spec.merk, nummer: spec.nummer, sluttstrek: spec.sluttstrek });
    }
    tegnPaaNytt();

    if (spec.kontroller) {
      const rad = $('div', 'melodi-valg');
      ETIKETTER.forEach(function (e) {
        const b = $('button', 'liten' + (e[0] === etiketter ? ' valgt' : ''), e[1]);
        b.onclick = function () {
          etiketter = e[0];
          rad.querySelectorAll('button').forEach(function (x) { x.classList.remove('valgt'); });
          b.classList.add('valgt');
          tegnPaaNytt();
        };
        rad.appendChild(b);
      });
      boks.insertBefore(rad, notefelt);
    }

    if (spec.spill !== false) {
      const rad = $('div', 'knapperad');
      const knapp = $('button', 'liten spill', spec.knappTekst || '▶ Spill med');
      const innteller = $('span', 'innteller', '');
      let spiller = false;
      function nullstill() {
        spiller = false; knapp.textContent = spec.knappTekst || '▶ Spill med'; innteller.textContent = '';
        kart.forEach(function (k) { if (k) k.st.settNote(k.k, k.tilstand || 'normal'); });
      }
      knapp.onclick = function () {
        if (spiller) { stopp(); return; }
        spiller = true;
        knapp.textContent = '■ Stopp';
        const r = spill(avspill, {
          clef: clef, forh: t.forh, takt: m.takt, bpm: bpm, metronom: spec.metronom !== false, innteller: spec.innteller !== false,
          paaInnslag: function (k) { innteller.textContent = 'Innteller: ' + k; },
          paaNote: function (i, paa) {
            innteller.textContent = '';
            const k = kart[i]; if (!k) return;
            k.st.settNote(k.k, paa ? 'hl' : (k.tilstand || 'normal'));
          },
          ferdig: nullstill, vedStopp: nullstill
        });
        if (!r) { nullstill(); innteller.textContent = 'Lyden er slått av under Innstillinger.'; }
      };
      rad.appendChild(knapp);
      if (spec.tempo) {
        TEMPI.forEach(function (tp) {
          const b = $('button', 'liten' + (tp[1] === bpm ? ' valgt' : ''), tp[0]);
          b.onclick = function () {
            bpm = tp[1];
            rad.querySelectorAll('.tempo').forEach(function (x) { x.classList.remove('valgt'); });
            b.classList.add('valgt');
          };
          b.classList.add('tempo');
          rad.appendChild(b);
        });
      }
      rad.appendChild(innteller);
      boks.appendChild(rad);
    }
  };

  /* Bare en avspillingsknapp (melodien vises ikke) */
  Oppgaver.Vis.lydMelodi = function (spec, boks, ctx) {
    const clef = (ctx && ctx.clef) || 'G';
    const t = TONIKA[clef];
    const m = hent(spec);
    const noter = tilNoter(m.takter, clef);
    const knapp = $('button', 'liten spill', '▶ Hør melodien');
    knapp.onclick = function () { spill(noter, { clef: clef, forh: t.forh, takt: m.takt, bpm: spec.bpm || m.bpm, metronom: true }); };
    boks.appendChild(knapp);
  };

  /* ---------- Generatorer ---------- */
  const NAVNLISTE = Object.keys(BIBLIOTEK);

  /* Et utdrag på to takter fra en tilfeldig melodi */
  function utdrag(antall, unntatt) {
    for (let f = 0; f < 40; f++) {
      const id = Oppgaver.velg(NAVNLISTE);
      const def = BIBLIOTEK[id];
      const takter = tolk(def.tekst);
      const fra = rnd(0, takter.length - antall);
      const tekst = takter.slice(fra, fra + antall).map(function (t) { return t.map(tilTekst).join(' '); }).join(' | ');
      if (unntatt && unntatt.indexOf(tekst) >= 0) continue;
      if (tekst.split(/\s+/).filter(function (x) { return /^\d/.test(x); }).length < 3) continue;
      return { tekst: tekst, takt: def.takt, bpm: def.bpm };
    }
    return { tekst: BIBLIOTEK.lisa.tekst.split(' | ').slice(0, 2).join(' | '), takt: [4, 4], bpm: 84 };
  }
  function tilTekst(e) {
    if (e.pause) return 'r' + e.v + (e.punkt ? '.' : '');
    return e.grad + (e.okt > 0 ? "'" : e.okt < 0 ? ',' : '') + e.v + (e.punkt ? '.' : '');
  }
  function noterAv(tekst, clef) { return tilNoter(tolk(tekst), clef); }

  /* Note i melodi markert: hva heter den, eller hvilket grep? */
  G.melodiNote = function (n, clef, hva) {
    const ut = [];
    const t = TONIKA[clef];
    for (let i = 0; i < n; i++) {
      const u = utdrag(2);
      const noter = noterAv(u.tekst, clef);
      const kand = []; noter.forEach(function (x, k) { if (!x.pause) kand.push(k); });
      const k = Oppgaver.velg(kand);
      const note = noter[k];
      const navn = navnFor(note, clef, t.forh), grep = grepFor(note, clef, t.forh);
      const spec = { type: 'melodi', tekst: u.tekst, takt: u.takt, bpm: u.bpm, merk: k, spill: false, visTittel: false };
      if (hva === 'grep') {
        const vv = blande(blande(Ventil.ALLE.filter(function (x) { return x !== grep; })).slice(0, 3).concat([grep]));
        ut.push({
          type: 'valg', spm: 'Hvilket <b>ventilgrep</b> har den blå noten?', visuell: spec,
          valg: vv.map(Ventil.tekstGrep), riktig: vv.indexOf(grep), bland: false,
          hint: 'Finn navnet først: noten heter ' + navn + '. ' + (t.forh ? 'Husk forhåndstegnene. ' : '') + 'Så grepet for ' + navn + '.',
          forklaring: 'Noten heter ' + navn + ' og spilles med grep ' + grep + '.'
        });
      } else {
        const alle = Noter.NAVN.map(function (l) { return Fortegn.navnMed(l, t.forh); });
        const vv = blande([navn].concat(blande(alle.filter(function (x) { return x !== navn; })).slice(0, 3)));
        ut.push({
          type: 'valg', spm: 'Hva heter den <b>blå</b> noten?', visuell: spec,
          valg: vv, riktig: vv.indexOf(navn), bland: false,
          hint: Oppgaver.navnHint(note.pos, clef) + (t.forh ? ' Husk forhåndstegnene.' : ''),
          forklaring: 'Den blå noten heter ' + navn + '.'
        });
      }
    }
    return ut;
  };

  /* Hør melodien: én tone spilles feil. I hvilken takt? */
  G.melodiFeil = function (n, clef) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const u = utdrag(Oppgaver.velg([2, 3]));
      const takter = tolk(u.tekst);
      // velg en note som ikke er pause, og flytt den ett eller to trinn
      const kand = [];
      takter.forEach(function (t, ti) { t.forEach(function (e, k) { if (!e.pause) kand.push([ti, k]); }); });
      const v = Oppgaver.velg(kand);
      const e = takter[v[0]][v[1]];
      const flytt = Oppgaver.velg([-2, -1, 1, 2]);
      let g = e.grad + flytt, okt = e.okt;
      if (g < 1) { g += 7; okt -= 1; } if (g > 7) { g -= 7; okt += 1; }
      const endret = takter.map(function (t, ti) {
        return t.map(function (x, k) { return (ti === v[0] && k === v[1]) ? Object.assign({}, x, { grad: g, okt: okt }) : x; }).map(tilTekst).join(' ');
      }).join(' | ');
      const valg = takter.map(function (t, ti) { return 'Takt ' + (ti + 1); });
      ut.push({
        type: 'valg', spm: 'Hør melodien og følg med i notene. Én tone spilles <b>annerledes</b> enn det står. I hvilken takt?',
        visuell: { type: 'melodi', tekst: u.tekst, avspilling: endret, takt: u.takt, bpm: Math.round(u.bpm * 0.8), visTittel: false, knappTekst: '▶ Hør melodien', taktPerLinje: 3 },
        valg: valg, riktig: v[0], bland: false,
        hint: 'Følg notene med øynene mens du hører. Går lyden opp der notene går ned, eller motsatt? Hør så mange ganger du vil.',
        forklaring: 'Det var i takt ' + (v[0] + 1) + '. Notene og ørene dine skal fortelle det samme, og når de ikke gjør det, er det notene som gjelder.'
      });
    }
    return ut;
  };

  /* Hør en melodi og velg riktig notebilde blant tre */
  G.melodiHor = function (n, clef) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const brukt = [];
      const valgte = [];
      let vakt = 0;
      while (valgte.length < 3 && vakt++ < 200) {
        const u = utdrag(2, brukt);
        brukt.push(u.tekst);
        if (valgte.length && JSON.stringify(valgte[0].takt) !== JSON.stringify(u.takt)) continue;
        valgte.push(u);
      }
      const r = rnd(0, 2);
      ut.push({
        type: 'valg', spm: 'Hør melodien. Hvilken av de tre står det i notene?',
        visuell: { type: 'flere', liste: [{ type: 'lydMelodi', tekst: valgte[r].tekst, takt: valgte[r].takt, bpm: Math.round(valgte[r].bpm * 0.85) }].concat(valgte.map(function (u, k) {
          return { type: 'melodi', tittel: 'ABC'[k], tekst: u.tekst, takt: u.takt, spill: false, visTittel: false };
        })) },
        valg: ['A', 'B', 'C'], riktig: r, bland: false,
        hint: 'Se på formen: går melodien opp eller ned i starten? Hvor er de lange tonene? Sammenlign med det du hører.',
        forklaring: 'Det var melodi ' + 'ABC'[r] + '. Både retningen og de lange og korte tonene passer.'
      });
    }
    return ut;
  };

  return { BIBLIOTEK: BIBLIOTEK, TONIKA: TONIKA, tolk: tolk, tilNoter: tilNoter, spill: spill, stopp: stopp, grepFor: grepFor, navnFor: navnFor };
})();

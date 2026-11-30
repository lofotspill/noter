/* Fortegn, halve og hele toner, toneart. Navn, tabeller og oppgavegeneratorer. */
const Fortegn = (function () {
  const rnd = Oppgaver.rnd, blande = Oppgaver.blande, G = Oppgaver.Gen;

  /* Navn: kryss gir -is, b gir -es (unntatt Es, As og B) */
  const KRYSS = { C: 'Cis', D: 'Dis', E: 'Eis', F: 'Fis', G: 'Gis', A: 'Ais', H: 'His' };
  const BE = { C: 'Ces', D: 'Des', E: 'Es', F: 'Fes', G: 'Ges', A: 'As', H: 'B' };
  const BRUKBAR_KRYSS = ['C', 'D', 'F', 'G', 'A'];
  const BRUKBAR_B = ['D', 'E', 'G', 'A', 'H'];

  function navn(bokst, fortegn) {
    if (fortegn === '#') return KRYSS[bokst];
    if (fortegn === 'b') return BE[bokst];
    return bokst === 'H' ? 'H' : bokst;
  }
  /* Tonenavn for en note i et system med forhåndstegn */
  function navnMed(bokst, forh) {
    const e = Noter.forhEffekt(bokst, forh);
    return navn(bokst, e > 0 ? '#' : e < 0 ? 'b' : null);
  }
  const ENHARMONISK = [['Cis', 'Des'], ['Dis', 'Es'], ['Fis', 'Ges'], ['Gis', 'As'], ['Ais', 'B']];

  const TONEARTER = [
    { navn: 'C-dur', type: null, antall: 0 },
    { navn: 'G-dur', type: '#', antall: 1 },
    { navn: 'D-dur', type: '#', antall: 2 },
    { navn: 'A-dur', type: '#', antall: 3 },
    { navn: 'F-dur', type: 'b', antall: 1 },
    { navn: 'B-dur', type: 'b', antall: 2 },
    { navn: 'Ess-dur', type: 'b', antall: 3 }
  ];
  function forhTekst(t) {
    if (!t.antall) return 'ingen kryss eller b';
    return t.antall + (t.type === '#' ? ' kryss' : ' b');
  }
  function forhSpec(t) { return t.antall ? { type: t.type, antall: t.antall } : null; }
  function rekkeTekst(type, antall) {
    return Noter.FORH_REKKE[type].slice(0, antall).join(', ').replace(/, ([^,]*)$/, ' og $1');
  }

  /* Antall halve toner et ventilgrep senker tonen: ventil 1 = 2, ventil 2 = 1, ventil 3 = 3 */
  function senk(g) {
    let s = 0;
    if (g.indexOf('1') >= 0) s += 2;
    if (g.indexOf('2') >= 0) s += 1;
    if (g.indexOf('3') >= 0) s += 3;
    return s;
  }

  function liten(spec) { return Object.assign({ bredde: 300 }, spec); }

  /* Hjelp: velg én blant en mengde med unike tekster, fyll opp med reserver */
  /* Navn som ikke er lært i kurset (Eis, His, Fes, Ces) brukes aldri som svaralternativ */
  const ULAERT = ['Eis', 'His', 'Fes', 'Ces'];
  const RESERVE = ['C', 'D', 'E', 'F', 'G', 'A', 'H', 'Cis', 'Fis', 'Gis', 'Es', 'As', 'B'];
  function enharm(a, b) { return [['Cis', 'Des'], ['Dis', 'Es'], ['Fis', 'Ges'], ['Gis', 'As'], ['Ais', 'B']].some(function (p) { return (p[0] === a && p[1] === b) || (p[1] === a && p[0] === b); }); }
  function fyllValg(riktig, kandidater, antall) {
    const ut = [riktig];
    blande(kandidater).forEach(function (k) { if (ut.length < antall && ut.indexOf(k) < 0 && ULAERT.indexOf(k) < 0) ut.push(k); });
    if (ut.length < antall && RESERVE.indexOf(riktig) >= 0) blande(RESERVE).forEach(function (k) { if (ut.length < antall && ut.indexOf(k) < 0 && !enharm(k, riktig)) ut.push(k); });
    return blande(ut);
  }

  /* ---------- Leksjon 13: hele og halve toner ---------- */

  /* To naturlige toner ved siden av hverandre: hel eller halv tone? */
  G.halvHel = function (n, clef) {
    const ut = [];
    const par = [];
    for (let p = 0; p <= 7; p++) par.push(p);
    blande(par).slice(0, n).forEach(function (p) {
      const a = Noter.posMidi(p, clef), b = Noter.posMidi(p + 1, clef);
      const halv = (b - a) === 1;
      const la = Noter.bokstav(p, clef), lb = Noter.bokstav(p + 1, clef);
      ut.push({
        type: 'valg', spm: 'Er avstanden mellom disse to tonene en <b>hel</b> eller en <b>halv</b> tone?',
        visuell: { type: 'noter', noter: [{ pos: p }, { pos: p + 1 }], bredde: 300, spill: true, steg: 0.8 },
        valg: ['Hel tone', 'Halv tone'], riktig: halv ? 1 : 0, bland: false,
        hint: 'Bare to steder mellom naturlige toner er halve toner: <b>E til F</b> og <b>H til C</b>. Alle andre er hele.',
        forklaring: la + ' til ' + lb + ' er en ' + (halv ? 'halv' : 'hel') + ' tone.'
      });
    });
    return ut;
  };

  /* Hvilke to naturlige toner har bare en halv tone mellom seg? */
  G.halvtonePar = function (n) {
    const sett = [
      { riktig: 'E og F', andre: ['D og E', 'F og G', 'C og D'] },
      { riktig: 'H og C', andre: ['A og H', 'G og A', 'C og D'] },
      { riktig: 'E og F', andre: ['G og A', 'A og H', 'F og G'] },
      { riktig: 'H og C', andre: ['D og E', 'F og G', 'G og A'] }
    ];
    return blande(sett).slice(0, n).map(function (s) {
      const v = fyllValg(s.riktig, s.andre, 4);
      return {
        type: 'valg', spm: 'Mellom hvilke to naturlige toner er det en <b>halv tone</b>?',
        valg: v, riktig: v.indexOf(s.riktig), bland: false,
        hint: 'Det finnes bare to slike steder i rekken C D E F G A H C.',
        forklaring: 'Halv tone mellom E og F, og mellom H og C. Alle andre naboer er en hel tone fra hverandre.'
      };
    });
  };

  /* Hvor mange halve toner er det fra en naturlig tone og oppover? */
  G.telleHalve = function (n, clef) {
    const ut = [];
    const kandidater = [];
    for (let p = 0; p <= 6; p++) for (let k = 2; k <= 4; k++) if (p + k <= 9) kandidater.push([p, k]);
    blande(kandidater).slice(0, n).forEach(function (pk) {
      const p = pk[0], q = pk[0] + pk[1];
      const a = Noter.posMidi(p, clef), b = Noter.posMidi(q, clef);
      const d = b - a;
      const v = fyllValg(String(d), ['1', '2', '3', '4', '5', '6', '7'], 4);
      v.sort(function (x, y) { return +x - +y; });
      ut.push({
        type: 'valg', spm: 'Hvor mange <b>halve toner</b> er det fra den første til den andre noten?',
        visuell: { type: 'noter', noter: [{ pos: p, label: Noter.bokstav(p, clef) }, { pos: q, label: Noter.bokstav(q, clef) }], bredde: 300, spill: true, steg: 0.9 },
        valg: v, riktig: v.indexOf(String(d)), bland: false,
        hint: 'Gå ett trinn om gangen: hel tone er 2 halve, halv tone er 1. Husk at E til F og H til C er halve toner.',
        forklaring: 'Det er ' + d + ' halve toner fra ' + Noter.bokstav(p, clef) + ' til ' + Noter.bokstav(q, clef) + '.'
      });
    });
    return ut;
  };

  /* Hvor mange halve toner senker grepet tonen? */
  G.grepSenker = function (n) {
    const grep = ['2', '1', '12', '3', '23', '13', '123'];
    return blande(grep).slice(0, n).map(function (g) {
      const s = senk(g);
      const v = fyllValg(String(s), ['1', '2', '3', '4', '5', '6'], 4);
      v.sort(function (x, y) { return +x - +y; });
      return {
        type: 'valg', spm: 'Grepet under senker tonen. Hvor mange <b>halve toner</b> ned?',
        visuell: { type: 'ventil', grep: g, storrelse: 0.9 },
        valg: v, riktig: v.indexOf(String(s)), bland: false,
        hint: 'Ventil 2 senker en halv tone. Ventil 1 senker to halve. Ventil 3 senker tre halve. Legg sammen de som er trykket ned.',
        forklaring: 'Grep ' + g + ': ' + g.split('').map(function (x) { return { 1: 2, 2: 1, 3: 3 }[x]; }).join(' + ') + ' = ' + s + ' halve toner ned.'
      };
    });
  };

  /* ---------- Leksjon 14: fortegn ---------- */

  function fortegnPos(fortegn, clef, lo, hi) {
    const ok = fortegn === '#' ? BRUKBAR_KRYSS : BRUKBAR_B;
    const ut = [];
    for (let p = lo; p <= hi; p++) if (ok.indexOf(Noter.bokstav(p, clef)) >= 0) ut.push(p);
    return ut;
  }
  function tilfeldigFortegn() { return Math.random() < 0.5 ? '#' : 'b'; }

  /* Hva gjør dette fortegnet? */
  G.fortegnVirker = function (n, clef) {
    const typer = ['#', 'b', 'n'];
    const sett = typer.concat(typer).slice(0, Math.max(n, 3));
    return blande(sett).slice(0, n).map(function (f) {
      const p = Oppgaver.velg([2, 3, 4, 5, 6]);
      const valg = ['Hever tonen en halv tone', 'Senker tonen en halv tone', 'Opphever, tilbake til vanlig tone'];
      const riktig = f === '#' ? 0 : f === 'b' ? 1 : 2;
      return {
        type: 'valg', spm: 'Hva gjør <b>fortegnet</b> foran noten?',
        visuell: { type: 'noter', noter: [{ pos: p, fortegn: f }], bredde: 260 },
        valg: valg, riktig: riktig, bland: false,
        hint: 'Kryss peker oppover og hever. B ser ut som en liten b og senker. Naturell har to stolper og opphever.',
        forklaring: f === '#' ? 'Kryss (#) hever tonen en halv tone.' : f === 'b' ? 'B senker tonen en halv tone.' : 'Naturell opphever et tidligere kryss eller b.'
      };
    });
  };

  /* Se en note med fortegn og velg navnet */
  G.fortegnNavn = function (n, clef, lo, hi) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const f = tilfeldigFortegn();
      const p = Oppgaver.velg(fortegnPos(f, clef, lo, hi));
      const l = Noter.bokstav(p, clef);
      const riktig = navn(l, f);
      const kandidater = [l === 'H' ? 'H' : l, navn(l, f === '#' ? 'b' : '#')];
      [-1, 1].forEach(function (d) { const l2 = Noter.bokstav(p + d, clef); kandidater.push(l2, navn(l2, f)); });
      const v = fyllValg(riktig, kandidater.filter(function (x) { return x && x !== riktig; }), 4);
      ut.push({
        type: 'valg', spm: 'Hva heter denne tonen?',
        visuell: { type: 'noter', noter: [{ pos: p, fortegn: f }], bredde: 280, spill: true },
        valg: v, riktig: v.indexOf(riktig), bland: false,
        hint: 'Finn først navnet uten fortegn: ' + l + '. ' + (f === '#' ? 'Kryss gir endelsen -is.' : 'B gir endelsen -es (E blir Es, A blir As, H blir B).'),
        forklaring: 'Noten er ' + l + ', og med ' + (f === '#' ? 'kryss' : 'b') + ' heter den ' + riktig + '.'
      });
    }
    return ut;
  };

  /* Se en note med fortegn og velg ventilgrep */
  G.fortegnGrep = function (n, clef, lo, hi) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const f = tilfeldigFortegn();
      const p = Oppgaver.velg(fortegnPos(f, clef, lo, hi));
      const l = Noter.bokstav(p, clef);
      const midi = Noter.noteMidi({ pos: p, fortegn: f }, clef);
      const g = Ventil.grep(midi, clef);
      if (!g) { i--; continue; }
      const v = blande(Ventil.ALLE.filter(function (x) { return x !== g; })).slice(0, 3).concat([g]);
      const vv = blande(v);
      ut.push({
        type: 'valg', spm: 'Hvilket <b>ventilgrep</b> har denne noten?',
        visuell: { type: 'noter', noter: [{ pos: p, fortegn: f }], bredde: 280, spill: true },
        valg: vv.map(Ventil.tekstGrep), riktig: vv.indexOf(g), bland: false,
        hint: 'Noten heter ' + navn(l, f) + '. Se i grepstabellen i forklaringen.',
        forklaring: navn(l, f) + ' spilles med grep ' + g + '.'
      });
    }
    return ut;
  };

  /* To toner med samme bokstav, én med fortegn: hvilken er høyest? */
  G.hoyereLavere = function (n, clef) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const f = tilfeldigFortegn();
      const p = Oppgaver.velg(fortegnPos(f, clef, 1, 7));
      const l = Noter.bokstav(p, clef);
      const medForst = Math.random() < 0.5;
      const noter = medForst ? [{ pos: p, fortegn: f, label: '1' }, { pos: p, label: '2' }] : [{ pos: p, label: '1' }, { pos: p, fortegn: f, label: '2' }];
      const hoyest = f === '#' ? (medForst ? 0 : 1) : (medForst ? 1 : 0);
      ut.push({
        type: 'valg', spm: 'Begge notene står på samme plass. Hvilken klinger <b>høyest</b>?',
        visuell: { type: 'noter', noter: noter, bredde: 340, spill: true, steg: 0.9 },
        valg: ['Note 1', 'Note 2'], riktig: hoyest, bland: false,
        hint: 'Kryss hever tonen, b senker den. Tonen uten fortegn ligger midt imellom.',
        forklaring: f === '#' ? 'Kryss hever, så tonen med kryss klinger høyest.' : 'B senker, så tonen uten b klinger høyest.'
      });
    }
    return ut;
  };

  /* Samme tone, to navn */
  G.sammeTone = function (n) {
    return blande(ENHARMONISK).slice(0, n).map(function (par) {
      const vis = Math.random() < 0.5 ? 0 : 1;
      const gitt = par[vis], riktig = par[1 - vis];
      const alle = ENHARMONISK.reduce(function (a, p) { return a.concat(p); }, []).concat(['C', 'D', 'E', 'F', 'G', 'A']);
      const v = fyllValg(riktig, alle.filter(function (x) { return x !== riktig && x !== gitt; }), 4);
      return {
        type: 'valg', spm: 'Hvilken tone klinger <b>helt likt</b> som <b>' + gitt + '</b>?',
        valg: v, riktig: v.indexOf(riktig), bland: false,
        hint: 'Tenk deg tonen mellom to hele toner. Den kan kalles både "litt over" den nedre og "litt under" den øvre.',
        forklaring: gitt + ' og ' + riktig + ' er samme tone med to navn. Du spiller dem likt.'
      };
    });
  };

  /* Naturell opphever kryss: hva heter andre note? */
  G.opphev = function (n, clef) {
    const ut = [];
    for (let i = 0; i < n; i++) {
      const f = tilfeldigFortegn();
      const p = Oppgaver.velg(fortegnPos(f, clef, 1, 7));
      const l = Noter.bokstav(p, clef);
      const riktig = l;
      const v = fyllValg(riktig, [navn(l, '#') === navn(l, f) ? navn(l, 'b') : navn(l, f), navn(l, '#'), navn(l, 'b')].filter(function (x) { return x !== riktig; }), 3);
      ut.push({
        type: 'valg', spm: 'Hva heter den <b>andre</b> noten?',
        visuell: { type: 'noter', noter: [{ pos: p, fortegn: f, label: navn(l, f) }, { pos: p, fortegn: 'n' }], bredde: 340, spill: true, steg: 0.9 },
        valg: v, riktig: v.indexOf(riktig), bland: false,
        hint: 'Naturell opphever fortegnet fra første note. Da er tonen vanlig igjen.',
        forklaring: 'Naturell opphever, så den andre noten er ' + l + ' uten fortegn.'
      });
    }
    return ut;
  };

  /* ---------- Leksjon 15: toneart og forhåndstegn ---------- */

  /* Hvilket forhåndstegn er dette? */
  G.forhTegn = function (n, clef, tillatt) {
    const liste = (tillatt || TONEARTER).filter(function (t) { return t.antall > 0; });
    return blande(liste).slice(0, n).map(function (t) {
      const riktig = forhTekst(t);
      const alle = liste.map(forhTekst);
      const v = fyllValg(riktig, alle, 4);
      return {
        type: 'valg', spm: 'Hva viser <b>forhåndstegnet</b> ved nøkkelen?',
        visuell: { type: 'noter', noter: [], forh: forhSpec(t), bredde: 260 },
        valg: v, riktig: v.indexOf(riktig), bland: false,
        hint: 'Tell tegnene rett etter nøkkelen. Er de krysser eller b-er?',
        forklaring: 'Her står ' + riktig + '.'
      };
    });
  };

  /* Hvilken toneart? */
  G.toneart = function (n, clef, tillatt) {
    const liste = tillatt || TONEARTER;
    return blande(liste).slice(0, n).map(function (t) {
      const v = fyllValg(t.navn, liste.map(function (x) { return x.navn; }), 4);
      return {
        type: 'valg', spm: 'Hvilken <b>toneart</b> har disse forhåndstegnene?',
        visuell: { type: 'noter', noter: [], forh: forhSpec(t), bredde: 260 },
        valg: v, riktig: v.indexOf(t.navn), bland: false,
        hint: 'Se i tabellen i forklaringen. Antall kryss eller b forteller tonearten.',
        forklaring: forhTekst(t).replace(/^./, function (c) { return c.toUpperCase(); }) + ' betyr ' + t.navn + '.'
      };
    });
  };

  /* Hvilke toner får kryss/b? */
  G.forhHvilke = function (n, clef, tillatt) {
    const liste = (tillatt || TONEARTER).filter(function (t) { return t.antall > 0; });
    return blande(liste).slice(0, n).map(function (t) {
      const riktig = rekkeTekst(t.type, t.antall);
      const andre = [];
      TONEARTER.forEach(function (x) { if (x.antall && !(x.type === t.type && x.antall === t.antall)) andre.push(rekkeTekst(x.type, x.antall)); });
      const v = fyllValg(riktig, andre, 4);
      return {
        type: 'valg', spm: 'Hvilke toner får ' + (t.type === '#' ? '<b>kryss</b>' : '<b>b</b>') + ' i denne tonearten?',
        visuell: { type: 'noter', noter: [], forh: forhSpec(t), bredde: 260 },
        valg: v, riktig: v.indexOf(riktig), bland: false,
        hint: 'Se på hvilke linjer og mellomrom fortegnene står på, og finn navnene.',
        forklaring: 'Tegnene står på ' + riktig + '. Alle toner med disse navnene får ' + (t.type === '#' ? 'kryss' : 'b') + ', i alle oktaver.'
      };
    });
  };

  /* Forhåndstegn og en note: hva heter tonen egentlig? */
  G.forhNote = function (n, clef, tillatt, lo, hi) {
    const liste = (tillatt || TONEARTER).filter(function (t) { return t.antall > 0; });
    const ut = [];
    for (let i = 0; i < n; i++) {
      const t = liste[i % liste.length];
      const forh = forhSpec(t);
      const paavirket = Noter.FORH_REKKE[t.type].slice(0, t.antall);
      const posA = [], posB = [];
      for (let p = lo; p <= hi; p++) (paavirket.indexOf(Noter.bokstav(p, clef)) >= 0 ? posA : posB).push(p);
      const p = Oppgaver.velg(i % 3 === 2 && posB.length ? posB : posA);
      const l = Noter.bokstav(p, clef);
      const riktig = navnMed(l, forh);
      const kand = [l, navn(l, '#'), navn(l, 'b')].filter(function (x) { return x !== riktig; });
      const v = fyllValg(riktig, kand, 3);
      ut.push({
        type: 'valg', spm: 'Hva heter denne tonen <b>egentlig</b>, med forhåndstegnene?',
        visuell: { type: 'noter', noter: [{ pos: p }], forh: forh, bredde: 300, spill: true },
        valg: v, riktig: v.indexOf(riktig), bland: false,
        hint: 'Navnet på noten er ' + l + '. Står ' + l + ' blant tonene som får ' + (t.type === '#' ? 'kryss' : 'b') + '? Da gjelder det her også.',
        forklaring: 'Noten ' + l + ' ' + (riktig === l ? 'har ikke fortegn i denne tonearten' : 'får ' + (t.type === '#' ? 'kryss' : 'b') + ' av forhåndstegnet og heter ' + riktig) + '.'
      });
    }
    return ut;
  };

  /* Forhåndstegn og en note: ventilgrep */
  G.forhGrep = function (n, clef, tillatt, lo, hi) {
    const liste = (tillatt || TONEARTER).filter(function (t) { return t.antall > 0; });
    const ut = [];
    for (let i = 0; i < n; i++) {
      const t = liste[i % liste.length];
      const forh = forhSpec(t);
      const paavirket = Noter.FORH_REKKE[t.type].slice(0, t.antall);
      const posA = [];
      for (let p = lo; p <= hi; p++) if (paavirket.indexOf(Noter.bokstav(p, clef)) >= 0) posA.push(p);
      const p = Oppgaver.velg(posA);
      const l = Noter.bokstav(p, clef);
      const midi = Noter.noteMidi({ pos: p }, clef, forh);
      const g = Ventil.grep(midi, clef);
      if (!g) { i--; continue; }
      const vv = blande(blande(Ventil.ALLE.filter(function (x) { return x !== g; })).slice(0, 3).concat([g]));
      ut.push({
        type: 'valg', spm: 'Hvilket <b>ventilgrep</b> har denne noten i denne tonearten?',
        visuell: { type: 'noter', noter: [{ pos: p }], forh: forh, bredde: 300, spill: true },
        valg: vv.map(Ventil.tekstGrep), riktig: vv.indexOf(g), bland: false,
        hint: 'Forhåndstegnene gjelder også her. Tonen heter ' + navnMed(l, forh) + '.',
        forklaring: navnMed(l, forh) + ' spilles med grep ' + g + '.'
      });
    }
    return ut;
  };

  /* Tabell over alle 12 toner i en oktav fra C, med navn og ventilgrep i valgt nøkkel */
  const KROM = [['C'], ['Cis', 'Des'], ['D'], ['Dis', 'Es'], ['E'], ['F'], ['Fis', 'Ges'], ['G'], ['Gis', 'As'], ['A'], ['Ais', 'B'], ['H']];
  function grepTabellHtml(clef) {
    let p0 = 0;
    for (let p = 0; p <= 6; p++) if (Noter.bokstav(p, clef) === 'C') { p0 = p; break; }
    const m0 = Noter.posMidi(p0, clef);
    let rad1 = '', rad2 = '';
    KROM.forEach(function (nn, i) {
      const g = Ventil.grep(m0 + i, clef);
      rad1 += '<th' + (nn.length > 1 ? ' class="halv"' : '') + '>' + nn.join(' / ') + '</th>';
      rad2 += '<td' + (nn.length > 1 ? ' class="halv"' : '') + '>' + (g || '') + '</td>';
    });
    return '<div class="tabellramme"><table class="grepTabell halvtabell"><tr>' + rad1 + '</tr><tr>' + rad2 + '</tr></table></div>';
  }

  /* Tonestige: alle 12 toner i rekke, naturlige store, mellomtoner små */
  function tonestigeHtml() {
    let h = '<div class="tonestige">';
    const alle = KROM.concat([['C']]);
    alle.forEach(function (nn, i) {
      const nat = nn.length === 1;
      const par = (i === 4 || i === 11) ? ' pstart' : (i === 5 || i === 12) ? ' pslutt' : '';
      h += '<div class="ts ' + (nat ? 'nat' : 'mel') + par + '"><span>' + nn.join('<br>') + '</span></div>';
    });
    h += '</div>';
    return h;
  }

  return {
    grepTabellHtml: grepTabellHtml, tonestigeHtml: tonestigeHtml, KROM: KROM,
    navn: navn, navnMed: navnMed, TONEARTER: TONEARTER, forhTekst: forhTekst, forhSpec: forhSpec,
    rekkeTekst: rekkeTekst, senk: senk, ENHARMONISK: ENHARMONISK
  };
})();

/* Grepkart: alle toner barytonen din har, med navn og ventilgrep, på notesystemet */
(function () {
  const $ = Oppgaver.$;
  function noterFor(clef, type) {
    const ut = [];
    for (let p = -9; p <= 16; p++) {
      const l = Noter.bokstav(p, clef);
      let f = null;
      if (type === '#') { if (['C', 'D', 'F', 'G', 'A'].indexOf(l) < 0) continue; f = '#'; }
      if (type === 'b') { if (['D', 'E', 'G', 'A', 'H'].indexOf(l) < 0) continue; f = 'b'; }
      const g = Ventil.grep(Noter.noteMidi({ pos: p, fortegn: f }, clef), clef);
      if (!g) continue;
      ut.push({ pos: p, fortegn: f || undefined, label: Fortegn.navn(l, f), label2: g });
    }
    return ut;
  }
  Oppgaver.Vis.grepkart = function (spec, boks, ctx) {
    const clef = (ctx && ctx.clef) || 'G';
    const faner = [['nat', 'Vanlige toner'], ['#', 'Med kryss'], ['b', 'Med b']];
    const rad = $('div', 'melodi-valg');
    const felt = $('div', 'melodi');
    function tegn(type) {
      felt.innerHTML = '';
      const alle = noterFor(clef, type === 'nat' ? null : type);
      const per = spec.perLinje || (window.innerWidth < 560 ? 5 : 8);
      for (let i = 0; i < alle.length; i += per) {
        const st = Noter.renderStaff({ clef: clef, notes: alle.slice(i, i + per), gap: 66, width: 112 + per * 66 + 16, range: [-1, 9] });
        st.el.classList.add('melodilinje');
        felt.appendChild(st.el);
      }
    }
    faner.forEach(function (f, k) {
      const b = $('button', 'liten' + (k === 0 ? ' valgt' : ''), f[1]);
      b.onclick = function () { rad.querySelectorAll('button').forEach(function (x) { x.classList.remove('valgt'); }); b.classList.add('valgt'); tegn(f[0]); };
      rad.appendChild(b);
    });
    boks.appendChild(rad);
    boks.appendChild(felt);
    boks.appendChild($('div', 'smaa', 'Navnet står øverst og ventilgrepet under. Tonene helt øverst og nederst er vanskeligere å få til, og kommer etter hvert.'));
    tegn('nat');
  };
})();

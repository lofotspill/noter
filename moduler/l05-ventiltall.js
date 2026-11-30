/* Leksjon 5 – Fra ventiltall til noter */
Leksjoner.registrer({
  nr: 5, del: 1,
  tittel: 'Fra ventiltall til noter',
  kort: 'Du kan allerede lese ventiltall – nå kobler vi dem til notene',
  min: 14,

  bygg: function (c) {
    const G = Oppgaver.Gen;
    const clef = c.clef;
    const navn = Noter.nokkelNavn(clef);

    // tonene på de fem linjene og fire mellomrommene, med grep
    const paaSystem = [];
    for (let p = 0; p <= 8; p++) paaSystem.push({ pos: p, label: Noter.bokstav(p, clef) + ' ' + Ventil.grepPos(p, clef) });

    // en gruppe toner med samme grep (helst tre)
    let samme = [], sammeGrep = '0';
    Ventil.ALLE.forEach(function (g) {
      const l = Ventil.posMedGrep(g, clef, 0, 8);
      if (l.length > samme.length) { samme = l; sammeGrep = g; }
    });

    // eksempelnote: gjerne et grep med to ventiler
    let ekspos = 0;
    for (let p = 0; p <= 8; p++) if (Ventil.grepPos(p, clef).length === 2) { ekspos = p; break; }
    const eksG = Ventil.grepPos(ekspos, clef), eksB = Noter.bokstav(ekspos, clef);

    // tabell nederst oppover
    let tabell = '<table class="grepTabell"><tr><th>Note</th><th>Grep</th></tr>';
    for (let p = 8; p >= 0; p--) tabell += '<tr><td>' + Noter.bokstav(p, clef) + (Noter.erLinje(p) ? ' <small>(linje)</small>' : ' <small>(mellomrom)</small>') + '</td><td><b>' + Ventil.tekstGrep(Ventil.grepPos(p, clef)) + '</b></td></tr>';
    tabell += '</table>';

    return {
      steg: [
        {
          type: 'info', tittel: 'Du kan allerede noe viktig',
          html:
            '<p>Du er vant til å lese tall som <b>0, 1, 2, 12, 13, 23, 123</b>. De sier hvilke ventiler du skal trykke ned: «12» betyr ventil 1 og 2 sammen, «0» betyr ingen. Det er den samme informasjonen som notene gir deg om <i>fingrene</i>. Du kan altså allerede en del av «språket».</p>' +
            '<p>Under ser du alle grepene du bruker, tegnet som ventilene sett ovenfra. Rosa ventil = trykket ned.</p>',
          visuelle: [{ type: 'ventil', grepper: ['0', '1', '2', '12', '13', '23', '123'], storrelse: 0.8 }],
          etter: '<div class="merk">Alle tonene du spiller på en baryton spilles med et av disse sju grepene. Tallene er derfor en fin <b>byggestein</b>: nå lærer vi hva notene sier i tillegg.</div>'
        },
        {
          type: 'info', tittel: 'Hva noter sier som tall ikke sier',
          html:
            '<p>Tallene forteller ikke hele historien. En note forteller tre ting:</p>' +
            '<ol><li><b>Hvilke ventiler</b> – det kan du fra før.</li><li><b>Hvor høy</b> tonen er – tallene sier ingenting om det.</li><li><b>Hvor lenge</b> tonen varer – det tar vi i del 2.</li></ol>' +
            '<p>Punkt 2 er viktig: på en baryton har <i>flere ulike toner samme grep</i>. Det er leppespenning og luft som avgjør hvilken som kommer ut. Tallet «' + sammeGrep + '» kan altså bety flere forskjellige toner. Under ser du ' + samme.length + ' noter som alle spilles med grep ' + Ventil.tekstGrep(sammeGrep) + '. Notene viser hvilken du mener, ved hvor høyt oppe den står.</p>',
          visuelle: [{ type: 'noter', noter: samme.map(function (p) { return { pos: p, label: Noter.bokstav(p, clef) + ' – ' + sammeGrep }; }), spill: true, bredde: 460, gap: 90, skala: 1.0, steg: 0.9 }],
          etter: '<div class="merk rosa"><b>Prøv på instrumentet:</b> spill disse tonene etter hverandre med samme grep. Hør hvordan de blir høyere når du strammer leppene og bruker mer luft.</div>'
        },
        {
          type: 'info', tittel: 'Tonene i systemet – med ventilgrep',
          html:
            '<p>Her er alle ni plassene i notesystemet, med navn og ventilgrep i din nøkkel (' + navn + '). Trykk «Spill av» og se på hvordan grepene bytter når tonene går opp.</p>' +
            '<p class="dempet">Du trenger ikke lære dette utenat nå. Du får tabellen igjen i øvelsene, og med øving går det av seg selv.</p>',
          visuelle: [{ type: 'noter', noter: paaSystem, spill: true, bredde: 660, gap: 66, skala: 0.95, steg: 0.5 }],
          etter: tabell
        },
        {
          type: 'eksempel', tittel: 'Fra note til fingre',
          trinn: [
            { tekst: '<p>Vi skal finne ut hvilket grep denne noten har. Hvor starter du?</p>',
              visuell: { type: 'noter', noter: [{ pos: ekspos }], bredde: 260 } },
            { tekst: '<p><b>1. Finn navnet.</b> Fra leksjon 4: telle fra fastpunktet. Noten heter <b>' + eksB + '</b>.</p>',
              visuell: { type: 'noter', noter: [{ pos: ekspos, label: eksB, tilstand: 'hl' }], bredde: 260 } },
            { tekst: '<p><b>2. Se hvilket grep ' + eksB + ' har.</b> På barytonen spilles ' + eksB + ' med grep <b>' + eksG + '</b>.</p>',
              visuell: { type: 'flere', liste: [{ type: 'noter', noter: [{ pos: ekspos, label: eksB, tilstand: 'hl' }], bredde: 220 }, { type: 'ventil', grep: eksG }] } },
            { tekst: '<p><b>3. Spill.</b> Trykk ventil ' + (eksG === '0' ? '– ingen' : eksG.split('').join(' og ')) + ', og blås. Hør på tonen: stemmer den med lyden her? Trykk «Spill av» for å sammenligne.</p>',
              visuell: { type: 'noter', noter: [{ pos: ekspos, label: eksB + ' – grep ' + eksG }], bredde: 300, spill: true } }
          ]
        },
        {
          type: 'ovelse', modus: 'veiledet', tittel: 'Note → ventilgrep: veiledet',
          intro: '<p>Se på en note og finn ventilgrepet. Du får hint og ett forsøk til.</p>',
          oppgaver: [].concat(G.navn(1, clef, 0, 8), G.noteGrep(4, clef, 0, 8), G.grepNote(1, clef, 0, 8), G.sammeGrep(1, clef, 0, 8))
        },
        {
          type: 'ovelse', modus: 'selvstendig', tittel: 'Note → ventilgrep: alene',
          intro: '<p>Uten hint. Du har ikke tabellen foran deg lenger – bruk det du har lært.</p>',
          oppgaver: Oppgaver.blande([].concat(G.noteGrep(5, clef, 0, 8), G.grepNote(2, clef, 0, 8), G.sammeGrep(2, clef, 0, 8), G.navn(2, clef, 0, 8)))
        },
        {
          type: 'test', tittel: 'Mini-test: noter og ventilgrep', bestaatt: 0.75,
          oppgaver: Oppgaver.blande([].concat(G.noteGrep(4, clef, 0, 8), G.grepNote(2, clef, 0, 8), G.sammeGrep(1, clef, 0, 8), G.navn(2, clef, 0, 8)))
        }
      ]
    };
  },

  teori: function (c) {
    const clef = c.clef;
    let t = '<table class="grepTabell"><tr><th>Note</th><th>Grep</th></tr>';
    for (let p = 8; p >= 0; p--) t += '<tr><td>' + Noter.bokstav(p, clef) + (Noter.erLinje(p) ? ' <small>(linje)</small>' : ' <small>(mellomrom)</small>') + '</td><td><b>' + Ventil.tekstGrep(Ventil.grepPos(p, clef)) + '</b></td></tr>';
    t += '</table>';
    return '<ul><li><b>Ventilgrep</b> = tall som sier hvilke ventiler du trykker: 0, 1, 2, 12, 13, 23, 123.</li>' +
      '<li>Samme grep kan gi <b>flere ulike toner</b>. Notene viser hvilken du mener, med høyden i notesystemet.</li>' +
      '<li>Fremgangsmåte: finn nøkkelen → tell til notens navn → se grepet i tabellen.</li></ul>' +
      '<p>Tabell for ' + Noter.nokkelNavn(clef) + ' (de ni plassene i systemet):</p>' + t;
  },

  repetisjon: function (c, n) {
    const G = Oppgaver.Gen;
    const ut = [];
    for (let i = 0; i < n; i++) {
      const lag = Oppgaver.velg([function () { return G.noteGrep(1, c.clef, 0, 8); }, function () { return G.grepNote(1, c.clef, 0, 8); }, function () { return G.sammeGrep(1, c.clef, 0, 8); }])();
      ut.push(lag[0] || G.noteGrep(1, c.clef, 0, 8)[0]);
    }
    return ut;
  }
});

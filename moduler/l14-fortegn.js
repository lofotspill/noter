/* Leksjon 14, Fortegn */
Leksjoner.registrer({
  nr: 14, del: 3,
  tittel: 'Fortegn',
  kort: 'Kryss, b og naturell: tonene mellom de vanlige tonene',
  min: 14,

  bygg: function (c) {
    const G = Oppgaver.Gen;
    function blandet(lister) { return Oppgaver.blande([].concat.apply([], lister)); }
    const clef = c.clef;
    function posAv(l) { for (let p = 1; p <= 7; p++) if (Noter.bokstav(p, clef) === l) return p; return 2; }
    const pG = posAv('G'), pF = posAv('F'), pD = posAv('D'), pE = posAv('E'), pA = posAv('A');

    return {
      steg: [
        {
          type: 'info', tittel: 'Tonene imellom',
          html:
            '<p>I forrige leksjon så du de små rosa tonene mellom de vanlige. I noter skriver vi dem med et lite tegn foran notehodet, et <span class="begrep">fortegn</span>. Notehodet står på samme plass som den vanlige tonen, men fortegnet endrer den:</p>' +
            '<ul><li><b>Kryss</b> (#) hever tonen en halv tone.</li><li><b>B</b> senker tonen en halv tone.</li><li><b>Naturell</b> opphever et kryss eller b, så tonen blir vanlig igjen.</li></ul>',
          visuelle: [{ type: 'noter', noter: [
            { pos: pG, label: 'G' }, { pos: pG, fortegn: '#', label: 'Gis' }, { pos: pG, fortegn: 'b', label: 'Ges' }
          ], bredde: 440, gap: 100, spill: true, steg: 0.9 }],
          etter: '<p class="dempet">G med kryss heter Gis, og G med b heter Ges. Mer om navnene på neste side.</p>'
        },
        {
          type: 'info', tittel: 'Navnene',
          html:
            '<p>Tonene med fortegn har egne navn. Regelen er enkel:</p>' +
            '<ul><li>Med <b>kryss</b> legger du til <b>-is</b>: C blir Cis, F blir Fis, G blir Gis.</li><li>Med <b>b</b> legger du til <b>-es</b>: D blir Des, G blir Ges.</li></ul>' +
            '<p>Tre unntak, siden de blir lettere å si: E med b heter <b>Es</b>, A med b heter <b>As</b>, og H med b heter bare <b>B</b>. Dermed er <b>H</b> og <b>B</b> to ulike toner, og B er en halv tone lavere enn H.</p>',
          visuelle: [{ type: 'html', html:
            '<div class="tabellramme"><table class="grepTabell halvtabell"><tr><th>Kryss</th><td>Cis</td><td>Dis</td><td>Fis</td><td>Gis</td><td>Ais</td></tr>' +
            '<tr><th>B</th><td>Des</td><td>Es</td><td>Ges</td><td>As</td><td>B</td></tr></table></div>' }]
        },
        {
          type: 'info', tittel: 'Samme tone, to navn',
          html:
            '<p>Se på rekken igjen. Tonen mellom F og G kan kalles <b>Fis</b> (F hevet) eller <b>Ges</b> (G senket). Det er samme tone, og du spiller den med samme grep. Slik er det med alle tonene mellom de vanlige: Cis = Des, Dis = Es, Fis = Ges, Gis = As og Ais = B.</p>' +
            '<p>Hvilket navn du møter, avhenger av tonearten, og det kommer i neste leksjon. For fingrene er det likegyldig.</p>',
          visuelle: [{ type: 'noter', noter: [
            { pos: pF, fortegn: '#', label: 'Fis' }, { pos: pF + 1, fortegn: 'b', label: 'Ges' }
          ], bredde: 340, gap: 110, spill: true, steg: 0.9 }]
        },
        {
          type: 'info', tittel: 'Naturell og taktstrek',
          html:
            '<p>Et fortegn gjelder <b>ut takten</b>. Står det et kryss foran en F, er alle F-er på samme plass resten av takten også Fis, selv om det ikke står kryss foran dem. Ved neste taktstrek er det borte.</p>' +
            '<p>Vil komponisten ha vanlig F igjen midt i takten, skriver han en <b>naturell</b> foran.</p>',
          visuelle: [{ type: 'noter', noter: [
            { pos: pF, fortegn: '#', label: 'Fis' }, { pos: pF, klinger: '#', label: 'Fis (samme takt)' }, { pos: pF, fortegn: 'n', label: 'F' }
          ], bredde: 480, gap: 110, spill: true, steg: 0.9 }]
        },
        {
          type: 'info', tittel: 'Ventilgrep for tonene imellom',
          html:
            '<p>Her er alle tolv tonene fra C til H med ventilgrep i din nøkkel (' + Noter.nokkelNavn(clef) + '). De rosa feltene er tonene med fortegn. Legg merke til at de bruker grepene du allerede kan.</p>' +
            Fortegn.grepTabellHtml(clef),
          visuelle: [],
          etter: '<p class="dempet">Du trenger ikke pugge tabellen nå. Du får bruke den i oppgavene.</p>'
        },
        {
          type: 'ovelse', modus: 'veiledet', tittel: 'Fortegn: veiledet',
          intro: '<p>Du får hint, og tabellen over er fortsatt lett å komme tilbake til i teorien.</p>',
          oppgaver: [].concat(G.fortegnVirker(2, clef), G.fortegnNavn(3, clef, 0, 8), G.sammeTone(1), G.fortegnGrep(2, clef, 0, 8))
        },
        {
          type: 'ovelse', modus: 'selvstendig', tittel: 'Fortegn: alene',
          intro: '<p>Uten hint.</p>',
          oppgaver: blandet([G.fortegnVirker(1, clef), G.fortegnNavn(3, clef, 0, 8), G.hoyereLavere(2, clef), G.opphev(1, clef), G.sammeTone(1), G.fortegnGrep(2, clef, 0, 8)])
        },
        {
          type: 'test', tittel: 'Mini-test: fortegn', bestaatt: 0.75,
          oppgaver: blandet([G.fortegnVirker(2, clef), G.fortegnNavn(3, clef, 0, 8), G.hoyereLavere(1, clef), G.opphev(1, clef), G.sammeTone(1), G.fortegnGrep(2, clef, 0, 8)])
        }
      ]
    };
  },

  teori: function (c) {
    return '<ul>' +
      '<li><b>Kryss</b> (#) hever en halv tone. <b>B</b> senker en halv tone. <b>Naturell</b> opphever.</li>' +
      '<li>Navn: kryss gir <b>-is</b> (Fis), b gir <b>-es</b> (Ges). Unntak: <b>Es</b>, <b>As</b> og <b>B</b> (H med b).</li>' +
      '<li>Cis = Des, Dis = Es, Fis = Ges, Gis = As, Ais = B. Samme tone, samme grep.</li>' +
      '<li>Et fortegn gjelder <b>ut takten</b>.</li>' +
      '</ul>' + Fortegn.grepTabellHtml(c.clef);
  },
  teoriVisuelle: function (c) { return []; },

  repetisjon: function (c, n) {
    const G = Oppgaver.Gen;
    const ut = [];
    for (let i = 0; i < n; i++) ut.push(Oppgaver.velg([
      function () { return G.fortegnNavn(1, c.clef, 0, 8)[0]; },
      function () { return G.fortegnNavn(1, c.clef, 0, 8)[0]; },
      function () { return G.fortegnGrep(1, c.clef, 0, 8)[0]; },
      function () { return G.hoyereLavere(1, c.clef)[0]; },
      function () { return G.sammeTone(1)[0]; }
    ])());
    return ut;
  }
});

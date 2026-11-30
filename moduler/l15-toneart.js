/* Leksjon 15, Toneart og forhåndstegn */
Leksjoner.registrer({
  nr: 15, del: 3,
  tittel: 'Toneart og forhåndstegn',
  kort: 'Tegnene helt først på linjen som gjelder hele stykket',
  min: 14,

  bygg: function (c) {
    const G = Oppgaver.Gen;
    function blandet(lister) { return Oppgaver.blande([].concat.apply([], lister)); }
    const clef = c.clef;
    const T = Fortegn.TONEARTER;
    const enkle = T.filter(function (t) { return t.antall <= 2; });
    const pF = (function () { for (let p = 1; p <= 7; p++) if (Noter.bokstav(p, clef) === 'F') return p; return 2; })();

    function tonearttabell() {
      let h = '<div class="tabellramme"><table class="grepTabell halvtabell"><tr><th>Toneart</th><th>Tegn</th><th>Disse tonene endres</th></tr>';
      T.forEach(function (t) {
        h += '<tr><td><b>' + t.navn + '</b></td><td>' + Fortegn.forhTekst(t) + '</td><td>' + (t.antall ? Fortegn.rekkeTekst(t.type, t.antall) : 'ingen') + '</td></tr>';
      });
      return h + '</table></div>';
    }

    return {
      steg: [
        {
          type: 'info', tittel: 'Tegn helt først',
          html:
            '<p>I forrige leksjon sto fortegnene foran enkeltnoter. Mange stykker bruker de samme fortegnene hele veien, og da hadde det blitt slitsomt å skrive dem foran hver note. Derfor samles de helt først på notelinjen, rett etter nøkkelen. Det kalles <span class="begrep">forhåndstegn</span>.</p>' +
            '<p>Forhåndstegnene gjelder <b>alle toner med det navnet</b>, i alle oktaver, gjennom hele stykket. Står det et kryss på F-plassen, er <b>hver</b> F i stykket en Fis, uansett om F-en står høyt eller lavt.</p>',
          visuelle: [{ type: 'flere', liste: [
            { type: 'noter', tittel: 'Uten forhåndstegn: F', noter: [{ pos: pF, label: 'F' }], bredde: 280, spill: true },
            { type: 'noter', tittel: 'Med ett kryss: samme note er Fis', noter: [{ pos: pF, label: 'Fis' }], forh: { type: '#', antall: 1 }, bredde: 280, spill: true }
          ] }]
        },
        {
          type: 'info', tittel: 'Rekkefølgen er alltid lik',
          html:
            '<p>Tegnene kommer alltid i samme rekkefølge, og alltid på samme plasser:</p>' +
            '<ul><li><b>Kryss:</b> F, C, G, D, A, E, H</li><li><b>B-er:</b> H, E, A, D, G, C, F (akkurat motsatt vei)</li></ul>' +
            '<p>Har stykket ett kryss, er det Fis. Har det to, er det Fis og Cis. Og så videre. Har det to b-er, er det B og Es. Du trenger bare å telle tegnene og huske rekkefølgen.</p>',
          visuelle: [{ type: 'flere', liste: [
            { type: 'noter', tittel: 'Tre kryss: Fis, Cis og Gis', noter: [], forh: { type: '#', antall: 3 }, bredde: 220 },
            { type: 'noter', tittel: 'Tre b-er: B, Es og As', noter: [], forh: { type: 'b', antall: 3 }, bredde: 220 }
          ] }]
        },
        {
          type: 'info', tittel: 'Toneart',
          html:
            '<p>Forhåndstegnene forteller også hvilken <span class="begrep">toneart</span> stykket står i, altså hvilken tone det "hviler" på. Du hører navn som <b>B-dur</b> og <b>Ess-dur</b> når dirigenten og de andre snakker om hva dere skal spille. Disse sju er de vanligste å starte med:</p>' + tonearttabell() +
            (clef === 'G'
              ? '<div class="merk rosa"><b>I korpset:</b> Når dirigenten snakker om tonearten for hele korpset, er det ofte den <b>klingende</b> tonearten. Barytonen din er B-stemt, så stemmen din står en hel tone høyere enn det som klinger. Klingende B-dur står derfor som <b>C-dur</b> i heftet ditt, Ess-dur som <b>F-dur</b>, F-dur som <b>G-dur</b> og As-dur som <b>B-dur</b>. Det er grunnen til at du ofte har færre b-er enn fløytene. Når du leser, er det alltid tegnene i ditt eget hefte som gjelder.</div>'
              : '<div class="merk rosa"><b>I korpset:</b> Noter i F-nøkkel er skrevet slik de klinger. Tonearten dirigenten sier, er derfor den samme som står i heftet ditt.</div>'),
          visuelle: []
        },
        {
          type: 'eksempel', tittel: 'Fra forhåndstegn til grep',
          trinn: [
            { tekst: '<p>Vi har ett kryss ved nøkkelen og en note på F-plassen. Hva spiller vi?</p>',
              visuell: { type: 'noter', noter: [{ pos: pF }], forh: { type: '#', antall: 1 }, bredde: 300 } },
            { tekst: '<p><b>1.</b> Hva heter noten uten fortegn? <b>F.</b></p><p><b>2.</b> Hvilke toner får kryss? Ett kryss betyr at bare <b>F</b> får det.</p>' },
            { tekst: '<p><b>3.</b> F får kryss, så noten er <b>Fis</b>. Se i tabellen fra forrige leksjon for grepet.</p>',
              visuell: { type: 'noter', noter: [{ pos: pF, label: 'Fis' }], forh: { type: '#', antall: 1 }, bredde: 300, spill: true } }
          ]
        },
        {
          type: 'ovelse', modus: 'veiledet', tittel: 'Forhåndstegn: veiledet',
          intro: '<p>Først bare tonearter med ett eller to tegn. Du får hint.</p>',
          oppgaver: [].concat(G.forhTegn(2, clef, enkle), G.forhHvilke(2, clef, enkle), G.forhNote(3, clef, enkle, 0, 8), G.toneart(1, clef, enkle), G.forhGrep(1, clef, enkle, 0, 8))
        },
        {
          type: 'ovelse', modus: 'selvstendig', tittel: 'Forhåndstegn: alene',
          intro: '<p>Nå også tre kryss og tre b-er, uten hint.</p>',
          oppgaver: blandet([G.forhTegn(2, clef), G.forhHvilke(1, clef), G.toneart(2, clef), G.forhNote(3, clef, null, 0, 8), G.forhGrep(2, clef, null, 0, 8)])
        },
        {
          type: 'test', tittel: 'Mini-test: toneart', bestaatt: 0.75,
          oppgaver: blandet([G.forhTegn(2, clef), G.forhHvilke(1, clef), G.toneart(2, clef), G.forhNote(3, clef, null, 0, 8), G.forhGrep(2, clef, null, 0, 8)])
        }
      ]
    };
  },

  teori: function (c) {
    const T = Fortegn.TONEARTER;
    let h = '<ul>' +
      '<li><b>Forhåndstegn</b> står rett etter nøkkelen og gjelder alle toner med det navnet, i alle oktaver, hele stykket.</li>' +
      '<li>Kryss kommer i rekkefølgen <b>F C G D A E H</b>. B-er kommer i rekkefølgen <b>H E A D G C F</b>.</li>' +
      '<li>Antall tegn forteller tonearten.</li></ul>';
    h += '<div class="tabellramme"><table class="grepTabell halvtabell"><tr><th>Toneart</th><th>Tegn</th><th>Endres</th></tr>';
    T.forEach(function (t) { h += '<tr><td>' + t.navn + '</td><td>' + Fortegn.forhTekst(t) + '</td><td>' + (t.antall ? Fortegn.rekkeTekst(t.type, t.antall) : 'ingen') + '</td></tr>'; });
    return h + '</table></div>';
  },
  teoriVisuelle: function (c) { return []; },

  repetisjon: function (c, n) {
    const G = Oppgaver.Gen;
    const ut = [];
    for (let i = 0; i < n; i++) ut.push(Oppgaver.velg([
      function () { return G.forhTegn(1, c.clef)[0]; },
      function () { return G.toneart(1, c.clef)[0]; },
      function () { return G.forhNote(1, c.clef, null, 0, 8)[0]; },
      function () { return G.forhNote(1, c.clef, null, 0, 8)[0]; },
      function () { return G.forhGrep(1, c.clef, null, 0, 8)[0]; }
    ])());
    return ut;
  }
});

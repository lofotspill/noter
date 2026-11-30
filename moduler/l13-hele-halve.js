/* Leksjon 13, Hele og halve toner */
Leksjoner.registrer({
  nr: 13, del: 3,
  tittel: 'Hele og halve toner',
  kort: 'Den minste avstanden mellom to toner, og hvordan ventilene henger sammen med den',
  min: 12,

  bygg: function (c) {
    const G = Oppgaver.Gen;
    function blandet(lister) { return Oppgaver.blande([].concat.apply([], lister)); }
    const clef = c.clef;

    return {
      steg: [
        {
          type: 'info', tittel: 'To slags avstand',
          html:
            '<p>Til nå har vi gått fra en note til den neste uten å tenke på hvor langt det er mellom tonene. Avstanden er ikke alltid lik. Den minste avstanden vi bruker kalles en <span class="begrep">halv tone</span>. To halve toner utgjør en <span class="begrep">hel tone</span>.</p>' +
            '<p>Under ser du alle tonene fra C til neste C. De <b>store blå</b> er de vanlige tonene du kjenner navnene på. De <b>små rosa</b> ligger imellom. Mellom de fleste blå toner ligger det en rosa, og da er avstanden en hel tone. Men to steder er det ingen rosa imellom, og der er avstanden bare en halv tone: <b>E til F</b> og <b>H til C</b>.</p>',
          visuelle: [{ type: 'html', html: Fortegn.tonestigeHtml() }],
          etter: '<p class="dempet">Du trenger ikke lære navnene på de rosa tonene nå. De kommer i neste leksjon.</p>'
        },
        {
          type: 'info', tittel: 'Du kjenner dette fra ventilene',
          html:
            '<p>På barytonen er avstandene bygget inn i ventilene. Hver ventil senker tonen et bestemt antall halve toner:</p>' +
            '<ul><li><b>Ventil 2</b> senker tonen en <b>halv</b> tone.</li><li><b>Ventil 1</b> senker tonen en <b>hel</b> tone, altså to halve.</li><li><b>Ventil 3</b> senker tonen tre halve toner, en hel og en halv.</li></ul>' +
            '<p>Trykker du flere ventiler, legger du bare sammen: grep <b>12</b> senker 2 + 1 = <b>3</b> halve toner, og grep <b>13</b> senker 2 + 3 = <b>5</b>. Det er derfor grepene du allerede kan er så ryddige.</p>',
          visuelle: [{ type: 'flere', liste: [
            { type: 'ventil', grepper: ['2', '1', '3'], tittel: 'En ventil' },
            { type: 'ventil', grepper: ['12', '23', '123'], tittel: 'Flere ventiler' }
          ] }],
          etter: '<div class="merk rosa"><b>Hvorfor er dette nyttig?</b> Når du vet hvor langt et hopp er, kan du forstå hvorfor to toner får akkurat de grepene de får, og du kan finne grep på toner du ikke har lært enda.</div>'
        },
        {
          type: 'eksempel', tittel: 'Telle halve toner',
          trinn: [
            { tekst: '<p>Hvor mange halve toner er det fra C opp til E?</p>',
              visuell: { type: 'noter', noter: [{ pos: Noter.toneTilPos('C', clef === 'G' ? 5 : 3, clef), label: 'C' }, { pos: Noter.toneTilPos('E', clef === 'G' ? 5 : 3, clef), label: 'E' }], bredde: 300, spill: true, steg: 0.9 } },
            { tekst: '<p>Gå ett trinn om gangen. <b>C til D</b> er en hel tone, og det er <b>2</b> halve. <b>D til E</b> er også en hel tone, og det er <b>2</b> halve.</p>' },
            { tekst: '<p>Til sammen <b>2 + 2 = 4</b> halve toner. Husk at E til F og H til C er de eneste halve toneskrittene mellom vanlige toner. Alt annet er hele.</p>' }
          ]
        },
        {
          type: 'ovelse', modus: 'veiledet', tittel: 'Hele og halve toner: veiledet',
          intro: '<p>Du får hint hele veien. Husk: E til F og H til C er halve, alt annet er hele.</p>',
          oppgaver: [].concat(G.halvtonePar(2), G.halvHel(3, clef), G.grepSenker(3))
        },
        {
          type: 'ovelse', modus: 'selvstendig', tittel: 'Hele og halve toner: alene',
          intro: '<p>Uten hint. Du kan telle trinn for trinn om du må.</p>',
          oppgaver: blandet([G.halvtonePar(1), G.halvHel(3, clef), G.telleHalve(3, clef), G.grepSenker(3)])
        },
        {
          type: 'test', tittel: 'Mini-test: hele og halve toner', bestaatt: 0.75,
          oppgaver: blandet([G.halvtonePar(2), G.halvHel(3, clef), G.telleHalve(3, clef), G.grepSenker(2)])
        }
      ]
    };
  },

  teori: function (c) {
    return '<ul>' +
      '<li>En <b>halv tone</b> er den minste avstanden. To halve toner er en <b>hel tone</b>.</li>' +
      '<li>Mellom de vanlige tonene er det halv tone bare mellom <b>E og F</b> og mellom <b>H og C</b>. Alle andre steder er det hel tone.</li>' +
      '<li>Ventil <b>2</b> senker en halv tone, ventil <b>1</b> en hel (2 halve), ventil <b>3</b> tre halve. Grep legges sammen: 12 = 3, 23 = 4, 13 = 5, 123 = 6.</li>' +
      '</ul>';
  },
  teoriVisuelle: function (c) {
    return [{ type: 'html', html: Fortegn.tonestigeHtml() }];
  },

  repetisjon: function (c, n) {
    const G = Oppgaver.Gen;
    const ut = [];
    for (let i = 0; i < n; i++) ut.push(Oppgaver.velg([
      function () { return G.halvHel(1, c.clef)[0]; },
      function () { return G.halvtonePar(1)[0]; },
      function () { return G.telleHalve(1, c.clef)[0]; },
      function () { return G.grepSenker(1)[0]; }
    ])());
    return ut;
  }
});

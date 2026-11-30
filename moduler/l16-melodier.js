/* Leksjon 16, Les og spill melodier */
Leksjoner.registrer({
  nr: 16, del: 4,
  tittel: 'Les og spill melodier',
  kort: 'Tonehøyde og rytme sammen, og fra ventiltall til bare noter',
  min: 15,

  bygg: function (c) {
    const G = Oppgaver.Gen;
    function blandet(lister) { return Oppgaver.blande([].concat.apply([], lister)); }
    const clef = c.clef;
    const T = Melodi.TONIKA[clef];
    const tonearttekst = T.forh
      ? 'Melodiene står i <b>' + T.toneart + '</b>, med to b-er foran (B og Es), slik du lærte i leksjon 15.'
      : 'Melodiene står i <b>' + T.toneart + '</b>, uten kryss eller b. Det er den vanligste tonearten i barytonnoter i G-nøkkel.';

    return {
      steg: [
        {
          type: 'info', tittel: 'Nå setter vi det sammen',
          html:
            '<p>Til nå har du lært tonehøyde og rytme hver for seg. I korpsheftet står de alltid sammen: <b>hvor</b> notehodet står, sier tonen, og <b>hvordan</b> noten ser ut, sier lengden.</p>' +
            '<p>I denne leksjonen leser og spiller du hele melodier. Vi gjør det slik du er vant til å begynne: med ventiltallene skrevet under notene. Så tar vi bort hjelpen litt etter litt, til du står igjen med bare notene, slik de står i heftet ditt.</p>' +
            '<p>' + tonearttekst + '</p>',
          visuelle: [{ type: 'melodi', melodi: 'lisa', fra: 0, antall: 2, etiketter: 'begge', spill: false }],
          etter: '<div class="merk">Navnet står øverst og ventiltallet under. Les tallene først, slik du er vant til, og se samtidig hvor noten står.</div>'
        },
        {
          type: 'info', tittel: 'Slik leser du en melodi',
          html:
            '<ol>' +
            '<li><b>Se på starten av linjen:</b> nøkkel, forhåndstegn og taktart.</li>' +
            '<li><b>Finn første tone</b> og grepet for den.</li>' +
            '<li><b>Se på formen.</b> Går melodien opp eller ned? Du er allerede god til å se dette. Formen sier retningen, og notehodene sier nøyaktig hvor langt.</li>' +
            '<li><b>Se etter lange toner og pauser</b>, så du vet hvor du kan puste.</li>' +
            '<li><b>Tell en takt for deg selv</b> før du begynner, og hold pulsen. Bommer du, kommer du inn igjen på neste slag.</li>' +
            '</ol>',
          visuelle: []
        },
        {
          type: 'eksempel', tittel: 'En melodi, steg for steg',
          trinn: [
            { tekst: '<p>Dette er starten på «Lisa gikk til skolen». Nøkkel, ' + (T.forh ? 'to b-er' : 'ingen fortegn') + ' og 4/4.</p>',
              visuell: { type: 'melodi', melodi: 'lisa', fra: 0, antall: 2, spill: false } },
            { tekst: '<p><b>Formen:</b> et lite hopp ned, og så samme tone igjen. Takt 2 gjør det samme, bare ett trinn lavere. Begge taktene slutter med en halvnote, altså en lang tone på slag 3 og 4.</p>',
              visuell: { type: 'melodi', melodi: 'lisa', fra: 0, antall: 2, spill: false, etiketter: 'navn' } },
            { tekst: '<p><b>Grepene:</b> skriv dem gjerne inn med blyant i begynnelsen. Det er helt vanlig, og du visker dem ut når du ikke trenger dem lenger.</p>',
              visuell: { type: 'melodi', melodi: 'lisa', fra: 0, antall: 2, spill: false, etiketter: 'begge' } },
            { tekst: '<p><b>Spill med.</b> Trykk på knappen. Du får én takt innteller (1, 2, 3, 4), og så lyser noten som klinger. Spill med på barytonen, eller nynn og trykk ventilene.</p>',
              visuell: { type: 'melodi', melodi: 'lisa', fra: 0, antall: 2, etiketter: 'begge' } }
          ]
        },
        {
          type: 'info', tittel: 'Spill med: med ventiltall',
          html: '<p>Hele melodien, med navn og ventiltall. Velg <b>Sakte</b> første gang. Du kan selv velge hvor mye hjelp du vil ha, men prøv å ta bort litt mer hver gang.</p>',
          visuelle: [{ type: 'melodi', melodi: 'lisa', etiketter: 'begge', kontroller: true, tempo: true, startTempo: 0 }],
          etter: '<div class="merk rosa"><b>På instrumentet:</b> spill gjerne melodien noen ganger alene etter at du har spilt med. Det er da du merker hva som sitter.</div>'
        },
        {
          type: 'ovelse', modus: 'veiledet', tittel: 'Noter i melodier: veiledet',
          intro: '<p>Én note i melodien er blå. Finn navnet eller grepet. Du får hint om du bommer.</p>',
          oppgaver: [].concat(G.melodiNote(3, clef, 'navn'), G.melodiNote(3, clef, 'grep'))
        },
        {
          type: 'info', tittel: 'Spill med: bare navn',
          html: '<p>Nå står bare navnet på tonen. Grepet henter du selv. Kjenner du ikke igjen et navn, kan du trykke på «Ventiltall og navn» og se, men prøv først.</p>',
          visuelle: [{ type: 'melodi', melodi: 'bae', etiketter: 'navn', kontroller: true, tempo: true, startTempo: 0 }]
        },
        {
          type: 'ovelse', modus: 'selvstendig', tittel: 'Lytt og les',
          intro: '<p>Nå bruker du ørene og øynene sammen. Du er god til å høre, så her er det en fordel.</p>',
          oppgaver: blandet([G.melodiHor(2, clef), G.melodiFeil(2, clef), G.melodiNote(2, clef, 'grep')])
        },
        {
          type: 'info', tittel: 'Spill med: bare noter',
          html: '<p>Nå er det bare notene, slik som i korpsheftet. Ta det sakte. Hjelpen er bare ett trykk unna om du står fast.</p>' +
            '<p class="dempet">Flere melodier, med åttedeler, punkterte noter og pauser, kommer på neste side.</p>',
          visuelle: [{ type: 'melodi', melodi: 'jakob', etiketter: 'ingen', kontroller: true, tempo: true, startTempo: 0 }],
          etter: ''
        },
        {
          type: 'info', tittel: 'Flere melodier',
          html: '<p>Her er flere melodier i ulike taktarter. «Vals fra Værøy» er i 3/4, «Liten marsj» i 2/4, og «Pust i pausen» har pauser du skal telle gjennom.</p>',
          visuelle: [
            { type: 'melodi', melodi: 'ode', etiketter: 'ingen', kontroller: true, tempo: true, startTempo: 0 },
            { type: 'melodi', melodi: 'vals', etiketter: 'ingen', kontroller: true, tempo: true, startTempo: 0 },
            { type: 'melodi', melodi: 'marsj', etiketter: 'ingen', kontroller: true, tempo: true, startTempo: 0 },
            { type: 'melodi', melodi: 'pause', etiketter: 'ingen', kontroller: true, tempo: true, startTempo: 0 }
          ]
        },
        {
          type: 'test', tittel: 'Mini-test: les melodier', bestaatt: 0.75,
          oppgaver: blandet([G.melodiNote(2, clef, 'navn'), G.melodiNote(3, clef, 'grep'), G.melodiHor(2, clef), G.melodiFeil(1, clef)])
        }
      ]
    };
  },

  teori: function (c) {
    return '<ol>' +
      '<li>Se på nøkkel, forhåndstegn og taktart.</li>' +
      '<li>Finn første tone og grepet.</li>' +
      '<li>Se på formen: opp eller ned. Notehodene sier hvor langt.</li>' +
      '<li>Finn lange toner og pauser, der kan du puste.</li>' +
      '<li>Tell en takt inn, og hold pulsen hele veien.</li>' +
      '</ol><p>Skriv gjerne grep med blyant i starten, og visk dem ut etter hvert.</p>';
  },
  teoriVisuelle: function (c) {
    return [{ type: 'melodi', melodi: 'lisa', etiketter: 'begge', kontroller: true, tempo: true }];
  },

  repetisjon: function (c, n) {
    const G = Oppgaver.Gen;
    const ut = [];
    for (let i = 0; i < n; i++) ut.push(Oppgaver.velg([
      function () { return G.melodiNote(1, c.clef, 'grep')[0]; },
      function () { return G.melodiNote(1, c.clef, 'navn')[0]; },
      function () { return G.melodiHor(1, c.clef)[0]; },
      function () { return G.melodiFeil(1, c.clef)[0]; }
    ])());
    return ut;
  }
});

/* Register over leksjoner. Hver leksjon ligger i sin egen fil i mappen moduler/ og melder seg her. */
const Leksjoner = (function () {
  const liste = [];

  const deler = [
    { nr: 1, tittel: 'Grunnlaget', tekst: 'Tonehøyde, notelinjer, nøkkelen, notenavn og ventiltall' },
    { nr: 2, tittel: 'Rytme', tekst: 'Puls, noteverdier, pauser og taktarter' },
    { nr: 3, tittel: 'Toner og fortegn', tekst: 'Hele og halve toner, kryss og b, toneart' },
    { nr: 4, tittel: 'Les og spill', tekst: 'Melodier med tonehøyde og rytme sammen, alle ventilgrep og barytonens omfang' },
    { nr: 5, tittel: 'Korpsspråk og lesing', tekst: 'Gjentakelser, dynamikk, tempo og lesing av melodier' }
  ];

  /* Hele planen, også leksjoner som ikke er bygget ennå (vises som «kommer») */
  const plan = [
    [1, 1, 'Høye og lave toner'], [2, 1, 'Notelinjer og mellomrom'], [3, 1, 'Nøkkelen'],
    [4, 1, 'Notenavn'], [5, 1, 'Fra ventiltall til noter'], [6, 1, 'Hjelpelinjer og utvidet register'],
    [7, 2, 'Puls og slag'], [8, 2, 'Noteverdier'], [9, 2, 'Pauser'], [10, 2, 'Takt og taktart'],
    [11, 2, 'Punktert note og bindebue'], [12, 2, 'Rytmelek'],
    [13, 3, 'Hele og halve toner'], [14, 3, 'Fortegn'], [15, 3, 'Toneart og forhåndstegn'],
    [16, 4, 'Les og spill melodier'], [17, 4, 'Alle ventilgrep og barytonens omfang'],
    [18, 5, 'Repetisjoner og hopptegn'], [19, 5, 'Dynamikk, tempo og artikulasjon'],
    [20, 5, 'Lese en korpsstemme'], [21, 5, 'Avsluttende prøve']
  ].map(function (p) { return { nr: p[0], del: p[1], tittel: p[2] }; });

  return {
    deler: deler,
    plan: plan,
    registrer: function (l) {
      l.id = ('0' + l.nr).slice(-2);
      liste.push(l);
      liste.sort(function (a, b) { return a.nr - b.nr; });
    },
    alle: function () { return liste; },
    hent: function (id) { return liste.filter(function (l) { return l.id === id; })[0]; }
  };
})();

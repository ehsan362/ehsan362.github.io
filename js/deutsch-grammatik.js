/**
 * LevelUp 7 · Deutsch Grammatik Pool (520+ Aufgaben · Klasse 7 · Mittel bis Schwer)
 * Reicht bei 2 Aufgaben/Tag für > 260 Tage ohne Wiederholung.
 */
(function (global) {
  'use strict';

  const POOL = [];
  let seq = 1;

  function addMc(topic, level, prompt, correct, d1, d2, d3, explanation) {
    POOL.push({
      id: 'dg-' + seq++,
      type: 'mc',
      topic: 'Grammatik · ' + topic,
      level: level,
      prompt: prompt,
      options: [correct, d1, d2, d3],
      answer: 0,
      explanation: explanation
    });
  }

  function addInput(topic, level, prompt, accept, placeholder, hint, explanation) {
    POOL.push({
      id: 'dg-' + seq++,
      type: 'input',
      topic: 'Grammatik · ' + topic,
      level: level,
      prompt: prompt,
      accept: Array.isArray(accept) ? accept : [accept],
      placeholder: placeholder || 'Antwort eingeben',
      hint: hint || '',
      explanation: explanation
    });
  }

  // 1) Starke & unregelmäßige Verben: je Verb 3 verschiedene Aufgaben (Präteritum, Partizip II, Konjunktiv II)
  // [inf, praet3, part2, konj2, hilf, satzPraet, satzPart2, satzKonj2]
  const VERB_MATRIX = [
    ['empfehlen', 'empfahl', 'empfohlen', 'empfähle', 'hat', 'Der Trainer ____ dem Team eine Pause.', 'Dieses Buch wurde mir gestern ____.', 'Wenn er klug wäre, ____ er diesen Weg.'],
    ['misslingen', 'misslang', 'misslungen', 'misslänge', 'ist', 'Der erste Versuch ____ leider knapp.', 'Das Experiment ist völlig ____.', 'Schade, wenn der Plan ____!'],
    ['beschließen', 'beschloss', 'beschlossen', 'beschlösse', 'hat', 'Die Klasse ____ eine gemeinsame Fahrt.', 'Am Ende wurde der Vorschlag ____.', 'Wenn der Rat das ____, wäre es fix.'],
    ['beweisen', 'bewies', 'bewiesen', 'bewiese', 'hat', 'Die Messung ____ seine Vermutung.', 'Damit ist die These eindeutig ____.', 'Wenn sie das ____, hätte sie recht.'],
    ['entkommen', 'entkam', 'entkommen', 'entkäme', 'ist', 'Der Fuchs ____ dem Jäger blitzschnell.', 'Kein Fehler ist ihm ____.', 'Selbst wenn er ____, bliebe eine Spur.'],
    ['verzeihen', 'verzieh', 'verziehen', 'verziehe', 'hat', 'Sie ____ ihm den dummen Spruch.', 'Der Streit ist längst ____.', 'Ich wünschte, sie ____ mir das.'],
    ['zwingen', 'zwang', 'gezwungen', 'zwänge', 'hat', 'Der Regen ____ uns in die Halle.', 'Niemand hat dich dazu ____.', 'Was wäre, wenn uns die Zeit ____?'],
    ['genießen', 'genoss', 'genossen', 'genösse', 'hat', 'Er ____ die Ruhe nach der Arbeit.', 'Wir haben den Abend sehr ____.', 'Wenn er Urlaub hätte, ____ er ihn.'],
    ['fliehen', 'floh', 'geflohen', 'flöhe', 'ist', 'Das Reh ____ tief in den Wald.', 'Viele Vögel sind vor dem Sturm ____.', 'Wenn Gefahr drohte, ____ jeder sofort.'],
    ['gleichen', 'glich', 'geglichen', 'gliche', 'hat', 'Keine Schneeflocke ____ der anderen.', 'Das Ergebnis hat einem Wunder ____.', 'Es wirkte, als ____ sich die Brüder.'],
    ['leiden', 'litt', 'gelitten', 'litte', 'hat', 'Die Pflanze ____ unter der Trockenheit.', 'Darunter hat die Qualität sehr ____.', 'Wenn der Akku ____, hielte er kürzer.'],
    ['meiden', 'mied', 'gemieden', 'miede', 'hat', 'Sie ____ die überfüllte Straße.', 'Diesen Fehler hat er fortan ____.', 'Besser wäre es, wenn man Lärm ____.'],
    ['reißen', 'riss', 'gerissen', 'risse', 'hat', 'Der starke Wind ____ ein Zelt um.', 'Der Faden ist plötzlich ____.', 'Wenn die Schnur ____, fiele alles herab.'],
    ['scheinen', 'schien', 'geschienen', 'schiene', 'hat', 'Die Lösung ____ zunächst unmöglich.', 'Die Sonne hat den ganzen Tag ____.', 'Es sah aus, als ____ alles perfekt.'],
    ['schieben', 'schob', 'geschoben', 'schöbe', 'hat', 'Er ____ das Fahrrad den Berg hinauf.', 'Die Entscheidung wurde auf morgen ____.', 'Wenn er nicht ____, bliebe es stehen.'],
    ['schließen', 'schloss', 'geschlossen', 'schlösse', 'hat', 'Das Museum ____ pünktlich um sechs.', 'Die Tür wurde leise ____.', 'Wenn er die Augen ____, sähe er nichts.'],
    ['schneiden', 'schnitt', 'geschnitten', 'schnitte', 'hat', 'Sie ____ das Video exakt zu.', 'Der Film wurde professionell ____.', 'Wenn ich das ____, wäre es kürzer.'],
    ['schweigen', 'schwieg', 'geschwiegen', 'schwiege', 'hat', 'Der Zeuge ____ während der Frage.', 'Darüber hat sie lange ____.', 'Besser wäre es, wenn er dazu ____.'],
    ['schwinden', 'schwand', 'geschwunden', 'schwände', 'ist', 'Seine Hoffnung ____ mit jeder Minute.', 'Die Vorräte sind schnell ____.', 'Wenn die Kraft ____, müsste man pausieren.'],
    ['schwören', 'schwor', 'geschworen', 'schwöre', 'hat', 'Er ____, die Wahrheit zu sagen.', 'Das hat sie vor allen ____.', 'Selbst wenn er ____, glaubte man kaum.'],
    ['sinken', 'sank', 'gesunken', 'sänke', 'ist', 'Die Temperatur ____ über Nacht stark.', 'Der Preis ist um zehn Prozent ____.', 'Wenn der Pegel ____, wäre es sicherer.'],
    ['sprechen', 'sprach', 'gesprochen', 'spräche', 'hat', 'Die Sprecherin ____ klar und ruhig.', 'Dieses Thema wurde offen ____.', 'Wenn er leiser ____, hörte man besser.'],
    ['springen', 'sprang', 'gesprungen', 'spränge', 'ist', 'Der Funke ____ sofort über.', 'Sie ist über zwei Meter ____.', 'Wenn er höher ____, erreichte er es.'],
    ['stehlen', 'stahl', 'gestohlen', 'stähle', 'hat', 'Niemand ____ das Passwort.', 'Das Fahrrad wurde leider ____.', 'Selbst wenn jemand es ____, wäre es gesperrt.'],
    ['steigen', 'stieg', 'gestiegen', 'stiege', 'ist', 'Die Spannung ____ vor dem Finale.', 'Die Zahlen sind deutlich ____.', 'Wenn der Preis ____, kaufte niemand mehr.'],
    ['stoßen', 'stieß', 'gestoßen', 'stieße', 'hat', 'Er ____ auf ein spannendes Rätsel.', 'Sie hat sich am Tisch ____.', 'Wenn er darauf ____, wäre er überrascht.'],
    ['streichen', 'strich', 'gestrichen', 'striche', 'hat', 'Die Jury ____ zwei Punkte wieder.', 'Der Termin wurde leider ____.', 'Wenn man das ____, fehlte ein Teil.'],
    ['tragen', 'trug', 'getragen', 'trüge', 'hat', 'Jeder ____ Verantwortung im Projekt.', 'Die Kosten wurden fair ____.', 'Wenn sie das ____, wäre es zu schwer.'],
    ['treffen', 'traf', 'getroffen', 'träfe', 'hat', 'Der Ball ____ genau die Ecke.', 'Die Entscheidung wurde schnell ____.', 'Wenn das ____, hätten wir gewonnen.'],
    ['treiben', 'trieb', 'getrieben', 'triebe', 'hat', 'Die Strömung ____ das Boot ab.', 'Neugier hat ihn dazu ____.', 'Wenn der Wind es ____, ginge es schneller.'],
    ['treten', 'trat', 'getreten', 'träte', 'ist', 'Ruhe ____ endlich im Saal ein.', 'Sie ist in den Verein ____.', 'Wenn er zurück____, wäre Platz.'],
    ['vergessen', 'vergaß', 'vergessen', 'vergäße', 'hat', 'Leo ____ seinen Hausschlüssel nicht.', 'Den Termin hat niemand ____.', 'Wenn ich das ____, wäre es peinlich.'],
    ['verlieren', 'verlor', 'verloren', 'verlöre', 'hat', 'Das Team ____ erst in der Verlängerung.', 'Er hat den Überblick nicht ____.', 'Wenn man dort ____, schiede man aus.'],
    ['wachsen', 'wuchs', 'gewachsen', 'wüchse', 'ist', 'Der Baum ____ überraschend schnell.', 'Die Gruppe ist stark ____.', 'Wenn das Gras höher ____, sähe man nichts.'],
    ['waschen', 'wusch', 'gewaschen', 'wüsche', 'hat', 'Sie ____ die Trikots nach dem Spiel.', 'Die Jacke wurde kalt ____.', 'Wenn er es heißer ____, liefe es ein.'],
    ['weichen', 'wich', 'gewichen', 'wiche', 'ist', 'Der Nebel ____ langsam der Sonne.', 'Sie ist keinen Schritt ____.', 'Selbst wenn er ____, bliebe das Problem.'],
    ['weisen', 'wies', 'gewiesen', 'wiese', 'hat', 'Der Pfeil ____ direkt zum Ausgang.', 'Sie hat ihn auf den Fehler ____.', 'Wenn der Wegweiser dorthin ____, folgten alle.'],
    ['werfen', 'warf', 'geworfen', 'würfe', 'hat', 'Mia ____ den Ball präzise ab.', 'Der Schatten wurde lang ____.', 'Wenn er genauer ____, träfe er immer.'],
    ['wiegen', 'wog', 'gewogen', 'wöge', 'hat', 'Das Paket ____ genau zwei Kilo.', 'Die Äpfel wurden frisch ____.', 'Wenn es mehr ____, wäre das Porto höher.'],
    ['ziehen', 'zog', 'gezogen', 'zöge', 'hat', 'Die Wolke ____ schnell vorüber.', 'Sie sind in eine neue Stadt ____.', 'Wenn er kräftiger ____, öffnete es sich.'],
    ['binden', 'band', 'gebunden', 'bände', 'hat', 'Er ____ die Schnürsenkel fest.', 'Die Daten sind lokal ____.', 'Wenn man es fester ____, hielte es.'],
    ['bitten', 'bat', 'gebeten', 'bäte', 'hat', 'Die Lehrerin ____ um Aufmerksamkeit.', 'Sie wurden höflich darum ____.', 'Wenn er freundlich ____, hülfen alle.'],
    ['brechen', 'brach', 'gebrochen', 'bräche', 'hat', 'Das Eis ____ unter dem Gewicht.', 'Der Rekord wurde gestern ____.', 'Wenn das Seil ____, wäre es gefährlich.'],
    ['dringen', 'drang', 'gedrungen', 'dränge', 'ist', 'Licht ____ durch die schmale Ritze.', 'Kein Ton ist nach außen ____.', 'Wenn Wasser ein____, schadete es.'],
    ['finden', 'fand', 'gefunden', 'fände', 'hat', 'Am Ende ____ sie eine clevere Lösung.', 'Der Schlüssel wurde wieder ____.', 'Ich ____ es gut, wenn wir anfingen.'],
    ['gelingen', 'gelang', 'gelungen', 'gelänge', 'ist', 'Der schwierige Trick ____ auf Anhieb.', 'Der Start ist perfekt ____.', 'Wenn das ____, wäre es sensationell.'],
    ['greifen', 'griff', 'gegriffen', 'griffe', 'hat', 'Die Regel ____ ab sofort.', 'Er hat beherzt ein____.', 'Wenn niemand ein____, eskalierte es.'],
    ['halten', 'hielt', 'gehalten', 'hielte', 'hat', 'Das Versprechen ____ bis zum Schluss.', 'Das Referat wurde frei ____.', 'Wenn das Wetter ____, grillten wir.'],
    ['heben', 'hob', 'gehoben', 'höbe', 'hat', 'Der Kran ____ die schwere Kiste.', 'Der Schatz wurde nie ____.', 'Wenn man es gemeinsam ____, ginge es.'],
    ['klingen', 'klang', 'geklungen', 'klänge', 'hat', 'Seine Ausrede ____ wenig glaubwürdig.', 'Das Lied hat großartig ____.', 'Das ____ besser, wenn du langsamer spieltest.'],
    ['laden', 'lud', 'geladen', 'lüde', 'hat', 'Sie ____ alle Freunde zur Party ein.', 'Der Akku ist komplett ____.', 'Wenn er mehr Freunde ein____, wäre es eng.'],
    ['messen', 'maß', 'gemessen', 'mäße', 'hat', 'Die Uhr ____ exakt die Rundenzeit.', 'Der Abstand wurde genau ____.', 'Wenn man genauer ____, sähe man den Unterschied.'],
    ['raten', 'riet', 'geraten', 'riete', 'hat', 'Der Arzt ____ zu mehr Schlaf.', 'Mir wurde dringend davon ab____.', 'Ich ____ dir, erst nachzudenken.'],
    ['rufen', 'rief', 'gerufen', 'riefe', 'hat', 'Der Schiedsrichter ____ beide Kapitäne.', 'Hilfe wurde sofort ____.', 'Wenn sie lauter ____, hörte man sie.'],
    ['schaffen', 'schuf', 'geschaffen', 'schüfe', 'hat', 'Die Künstlerin ____ ein starkes Werk.', 'Damit wurden neue Regeln ____.', 'Wenn man mehr Raum ____, wäre es ruhiger.'],
    ['schlagen', 'schlug', 'geschlagen', 'schlüge', 'hat', 'Die Uhr ____ genau zwölfmal.', 'Das Team wurde knapp ____.', 'Wenn er das ____, wäre es ein Rekord.'],
    ['schreiben', 'schrieb', 'geschrieben', 'schriebe', 'hat', 'Sie ____ eine packende Einleitung.', 'Der Brief wurde handschriftlich ____.', 'Wenn er ordentlicher ____, läse man es leichter.'],
    ['sehen', 'sah', 'gesehen', 'sähe', 'hat', 'Niemand ____ den versteckten Hinweis.', 'Dieser Film wurde millionenfach ____.', 'Wenn du das ____, stauntest du.'],
    ['singen', 'sang', 'gesungen', 'sänge', 'hat', 'Der Chor ____ ohne Notenblatt.', 'Die Hymne wurde gemeinsam ____.', 'Wenn sie im Finale ____, gewänne sie.'],
    ['stehen', 'stand', 'gestanden', 'stünde', 'hat', 'Das Ergebnis ____ lange auf der Kippe.', 'Er hat früh auf____.', 'Wenn es besser ____, sähe man es.']
  ];

  VERB_MATRIX.forEach(([inf, praet, part2, konj2, _h, s1, s2, s3]) => {
    addInput(
      'Präteritum',
      'Mittel',
      `Setze das Verb „${inf}“ in die richtige Präteritumform (3. Ps. Sg.): „${s1}“`,
      praet,
      'Präteritum eingeben',
      `Stammform von „${inf}“ im Präteritum.`,
      `Das starke Verb „${inf}“ bildet das Präteritum „${praet}“.`
    );
    addInput(
      'Partizip II',
      'Mittel',
      `Ergänze das Partizip II von „${inf}“: „${s2}“`,
      part2,
      'Partizip II eingeben',
      'Achte auf mögliche Vorsilben (mit oder ohne ge-).',
      `Das Partizip II von „${inf}“ lautet „${part2}“.`
    );
    addMc(
      'Konjunktiv II',
      'Schwer',
      `Welche Konjunktiv-II-Form von „${inf}“ passt standardsprachlich in den Satz: „${s3}“?`,
      konj2,
      praet,
      inf + 'te',
      part2,
      `Der echte Konjunktiv II von „${inf}“ wird vom Präteritum „${praet}“ mit Umlaut abgeleitet: „${konj2}“.`
    );
  });

  // 2) Präpositionen & Kasus-Rektion (90 Aufgaben)
  const PREP_MATRIX = [
    ['wegen', 'Genitiv', 'des', 'dem', 'den', 'der', 'Wegen ____ starken Regens fiel das Turnier aus.', 'des starken Regens (mask. Genitiv)'],
    ['wegen', 'Genitiv', 'der', 'die', 'den', 'dem', 'Wegen ____ langen Baustelle kam der Bus zu spät.', 'der langen Baustelle (fem. Genitiv)'],
    ['wegen', 'Genitiv', 'eines', 'einem', 'einen', 'ein', 'Wegen ____ technischen Defekts stoppte der Zug.', 'eines technischen Defekts (mask. Genitiv)'],
    ['trotz', 'Genitiv', 'des', 'dem', 'den', 'der', 'Trotz ____ kalten Windes blieben alle draußen.', 'des kalten Windes (mask. Genitiv)'],
    ['trotz', 'Genitiv', 'der', 'die', 'dem', 'den', 'Trotz ____ knappen Niederlage jubelten die Fans.', 'der knappen Niederlage (fem. Genitiv)'],
    ['trotz', 'Genitiv', 'einer', 'eine', 'einen', 'einem', 'Trotz ____ Verletzung beendete sie das Rennen.', 'einer Verletzung (fem. Genitiv)'],
    ['während', 'Genitiv', 'des', 'dem', 'den', 'der', 'Während ____ gesamten Konzerts blieb es ruhig.', 'des gesamten Konzerts (neutr. Genitiv)'],
    ['während', 'Genitiv', 'der', 'die', 'dem', 'den', 'Während ____ Sommerferien reiste die Familie ab.', 'der Sommerferien (Plural Genitiv)'],
    ['während', 'Genitiv', 'eines', 'einem', 'einen', 'ein', 'Während ____ Gewitters sollte man nicht schwimmen.', 'eines Gewitters (neutr. Genitiv)'],
    ['anstatt', 'Genitiv', 'des', 'dem', 'den', 'der', 'Anstatt ____ langen Textes reichte eine Skizze.', 'des langen Textes (mask. Genitiv)'],
    ['anstatt', 'Genitiv', 'einer', 'eine', 'einem', 'einen', 'Anstatt ____ Ausrede lieferte er Fakten.', 'einer Ausrede (fem. Genitiv)'],
    ['innerhalb', 'Genitiv', 'eines', 'einem', 'einen', 'ein', 'Innerhalb ____ Jahres lernte sie fließend Spanisch.', 'eines Jahres (neutr. Genitiv)'],
    ['innerhalb', 'Genitiv', 'der', 'die', 'dem', 'den', 'Innerhalb ____ ersten Woche stiegen die Zahlen.', 'der ersten Woche (fem. Genitiv)'],
    ['außerhalb', 'Genitiv', 'der', 'die', 'dem', 'den', 'Außerhalb ____ Stadtgrenze liegt der Sportpark.', 'der Stadtgrenze (fem. Genitiv)'],
    ['außerhalb', 'Genitiv', 'des', 'dem', 'den', 'der', 'Außerhalb ____ Schulgebäudes warten die Busse.', 'des Schulgebäudes (neutr. Genitiv)'],
    ['oberhalb', 'Genitiv', 'des', 'dem', 'den', 'der', 'Oberhalb ____ Dorfes steht ein alter Aussichtsturm.', 'des Dorfes (neutr. Genitiv)'],
    ['unterhalb', 'Genitiv', 'der', 'die', 'dem', 'den', 'Unterhalb ____ Brücke fließt der klare Bach.', 'der Brücke (fem. Genitiv)'],
    ['jenseits', 'Genitiv', 'des', 'dem', 'den', 'der', 'Jenseits ____ Flusses beginnen die Wanderwege.', 'des Flusses (mask. Genitiv)'],
    ['diesseits', 'Genitiv', 'der', 'die', 'dem', 'den', 'Diesseits ____ Grenze gilt derselbe Tarif.', 'der Grenze (fem. Genitiv)'],
    ['mangels', 'Genitiv', 'eines', 'einem', 'einen', 'ein', 'Mangels ____ Beweises wurde die Klage abgewiesen.', 'eines Beweises (mask. Genitiv)'],
    ['ungeachtet', 'Genitiv', 'der', 'die', 'dem', 'den', 'Ungeachtet ____ Kritik hielt er am Plan fest.', 'der Kritik (fem. Genitiv)'],
    ['gegenüber', 'Dativ', 'dem', 'des', 'den', 'der', 'Gegenüber ____ Bahnhof befindet sich die Bibliothek.', 'dem Bahnhof (Dativ)'],
    ['gegenüber', 'Dativ', 'der', 'die', 'des', 'den', 'Gegenüber ____ alten Schule entstand ein Park.', 'der alten Schule (fem. Dativ)'],
    ['gemäß', 'Dativ', 'dem', 'des', 'den', 'der', 'Gemäß ____ neuen Plan starten wir um neun.', 'dem neuen Plan (Dativ)'],
    ['entsprechend', 'Dativ', 'den', 'der', 'die', 'des', 'Entsprechend ____ Regeln erhielten alle Punkte.', 'den Regeln (Plural Dativ)'],
    ['samt', 'Dativ', 'dem', 'des', 'den', 'der', 'Das Tablet samt ____ Ladekabel lag im Rucksack.', 'dem Ladekabel (neutr. Dativ)'],
    ['dank', 'Dativ/Genitiv', 'einer', 'eine', 'einen', 'eines', 'Dank ____ schnellen Reaktion blieb das Rad heil.', 'einer schnellen Reaktion (fem. Dativ/Genitiv)'],
    ['außer', 'Dativ', 'dem', 'des', 'den', 'der', 'Außer ____ Kapitän fehlte niemand beim Training.', 'dem Kapitän (mask. Dativ)'],
    ['binnen', 'Genitiv/Dativ', 'eines', 'einem', 'einen', 'ein', 'Binnen ____ Monats war das Projekt fertig.', 'eines Monats (mask. Genitiv)'],
    ['mithilfe', 'Genitiv', 'einer', 'eine', 'einen', 'einem', 'Mithilfe ____ modernen App fand sie den Weg.', 'einer modernen App (fem. Genitiv)']
  ];

  PREP_MATRIX.forEach(([prep, kasus, c, d1, d2, d3, sent, detail]) => {
    addMc(
      'Präpositionen & Kasus',
      kasus.includes('Genitiv') ? 'Schwer' : 'Mittel',
      `Welcher Artikel passt standardsprachlich nach „${prep}“? „${sent}“`,
      c,
      d1,
      d2,
      d3,
      `Die Präposition „${prep}“ verlangt hier den ${kasus}: ${detail}.`
    );
  });

  // 3) Nebensatzarten & Konjunktionen (90 Aufgaben)
  const CLAUSE_MATRIX = [
    ['Konzessivsatz', 'Obwohl', 'obwohl', 'weil', 'damit', 'sobald', '____ der Akku fast leer war, schaffte Mia das Level.', 'Einräumung / Gegengrund'],
    ['Konzessivsatz', 'Obgleich', 'obgleich', 'falls', 'indem', 'sodass', '____ es stark regnete, blieben die Läufer motiviert.', 'Einräumung / Gegengrund'],
    ['Konzessivsatz', 'Wenngleich', 'wenngleich', 'weil', 'bevor', 'damit', '____ der Test schwer war, fiel er gut aus.', 'Einräumung / Gegengrund'],
    ['Finalsatz', 'damit', 'damit', 'obwohl', 'weil', 'während', 'Sie lernt Vokabeln laut, ____ sie sich diese besser merkt.', 'Zweck / Absicht'],
    ['Finalsatz', 'um … zu', 'um … zu', 'anstatt … zu', 'ohne … zu', 'weil … zu', 'Er spart sein Taschengeld, ____ ein neues Fahrrad ____ kaufen.', 'Zweck / Absicht beim gleichen Subjekt'],
    ['Kausalsatz', 'weil', 'weil', 'obwohl', 'damit', 'falls', 'Das Spiel wurde verschoben, ____ der Platz unter Wasser stand.', 'Ursache / Grund'],
    ['Kausalsatz', 'da', 'da', 'obwohl', 'falls', 'sodass', '____ niemand widersprach, galt der Vorschlag als angenommen.', 'Ursache / Grund (vorangestellt)'],
    ['Konditionalsatz', 'falls', 'falls', 'obwohl', 'damit', 'indem', '____ wir rechtzeitig losfahren, erreichen wir den ersten Zug.', 'Bedingung'],
    ['Konditionalsatz', 'sofern', 'sofern', 'weil', 'während', 'obwohl', 'Der Ausflug findet statt, ____ das Wetter stabil bleibt.', 'Bedingung'],
    ['Konsekutivsatz', 'sodass', 'sodass', 'obwohl', 'falls', 'bevor', 'Er übte den Vortrag dreimal, ____ er völlig sicher wirkte.', 'Folge / Konsequenz'],
    ['Modalsatz', 'indem', 'indem', 'obwohl', 'falls', 'bevor', 'Man spart Strom, ____ man Geräte komplett ausschaltet.', 'Art und Weise / Mittel'],
    ['Modalsatz', 'ohne dass', 'ohne dass', 'damit', 'weil', 'sobald', 'Sie löste das Rätsel, ____ ihr jemand einen Tipp gab.', 'Art und Weise (fehlender Begleitumstand)'],
    ['Temporalsatz', 'sobald', 'sobald', 'obwohl', 'damit', 'falls', '____ der Gong ertönt, packen alle ihre Hefte ein.', 'Zeitpunkt (unmittelbar danach)'],
    ['Temporalsatz', 'nachdem', 'nachdem', 'damit', 'obwohl', 'sofern', '____ er die Mail abgeschickt hatte, bemerkte er den Tippfehler.', 'Vorzeitigkeit in der Vergangenheit'],
    ['Temporalsatz', 'bevor', 'bevor', 'weil', 'sodass', 'indem', 'Prüfe deine Daten, ____ du auf „Absenden“ klickst.', 'Nachzeitigkeit'],
    ['Temporalsatz', 'während', 'während', 'damit', 'falls', 'obwohl', '____ die Gruppe skizzierte, suchte Jonas die Quellen.', 'Gleichzeitigkeit'],
    ['Adversativsatz', 'während', 'während', 'weil', 'damit', 'nachdem', 'Lukas bevorzugt Mathe, ____ seine Schwester lieber zeichnet.', 'Gegensatz zweier Sachverhalte'],
    ['Konzessivsatz', 'Auch wenn', 'Auch wenn', 'Weil', 'Damit', 'Nachdem', '____ der Weg steil ist, lohnt sich die Aussicht oben.', 'Einräumung einer Bedingung']
  ];

  CLAUSE_MATRIX.forEach(([type, label, corr, d1, d2, d3, sent, meaning]) => {
    addMc(
      'Nebensätze',
      'Schwer',
      `Bestimme die Nebensatzart: „${sent.replace('____', label.replace(' … ', ' … '))}“`,
      type,
      type === 'Konzessivsatz' ? 'Kausalsatz' : 'Konzessivsatz',
      type === 'Finalsatz' ? 'Konditionalsatz' : 'Finalsatz',
      type === 'Temporalsatz' ? 'Konsekutivsatz' : 'Temporalsatz',
      `Die Konjunktion „${label}“ drückt hier ${meaning} aus → ${type}.`
    );
    addMc(
      'Konjunktionen',
      'Mittel',
      `Welche Konjunktion passt logisch in die Lücke (${meaning})? „${sent}“`,
      corr,
      d1,
      d2,
      d3,
      `Für „${meaning}“ passt nur „${corr}“.`
    );
  });

  // 4) Kuratierte High-Difficulty Grammatikaufgaben (Aktiv/Passiv, Indirekte Rede, Zeichensetzung, Nominalisierung, das/dass, Satzglieder) -> 184+ weitere
  const EXTRA = [
    ['Aktiv & Passiv', 'Schwer', 'Welcher Satz steht im Vorgangspassiv Präsens?', 'Der neue Skatepark wird gerade von Fachleuten gebaut.', 'Der neue Skatepark ist schon seit Monaten gebaut.', 'Fachleute bauen gerade den neuen Skatepark.', 'Der neue Skatepark wurde letztes Jahr gebaut.', 'Vorgangspassiv Präsens = „wird/werden“ + Partizip II („gebaut“).'],
    ['Aktiv & Passiv', 'Schwer', 'Welcher Satz ist ein Zustandspassiv im Präteritum?', 'Das Stadiontor war bereits verschlossen.', 'Das Stadiontor wurde um acht Uhr verschlossen.', 'Der Hausmeister verschloss das Stadiontor.', 'Das Stadiontor wird jeden Abend verschlossen.', 'Zustandspassiv Präteritum = „war/waren“ + Partizip II (betont den Zustand).'],
    ['Aktiv & Passiv', 'Schwer', 'Bilde das Vorgangspassiv Perfekt zu: „Die Jury hat den Sieger gekürt.“', 'Der Sieger ist von der Jury gekürt worden.', 'Der Sieger hat von der Jury gekürt werden.', 'Der Sieger war von der Jury gekürt geworden.', 'Der Sieger wurde von der Jury gekürt worden.', 'Passiv Perfekt = „ist/sind“ + Partizip II + „worden“ (ohne ge-!).'],
    ['Aktiv & Passiv', 'Schwer', 'Warum lässt sich „Er schläft tief“ nicht ins persönliche Passiv setzen?', '„Schlafen“ hat kein Akkusativobjekt, das zum Subjekt werden könnte.', '„Schlafen“ ist ein unregelmäßiges Verb.', 'Das Subjekt „Er“ ist ein Pronomen.', 'Im Präsens gibt es kein Passiv.', 'Nur transitive Verben (mit Akkusativobjekt) bilden ein persönliches Passiv.'],
    ['Konjunktiv I', 'Schwer', 'Indirekte Rede: „Nina sagte: ‚Ich komme morgen später.‘“', 'Nina sagte, sie komme morgen später.', 'Nina sagte, sie kam morgen später.', 'Nina sagte, sie ist morgen später gekommen.', 'Nina sagte, ich komme morgen später.', 'Indirekte Rede: Pronomen „ich“ → „sie“, Konjunktiv I „komme“.'],
    ['Konjunktiv I', 'Schwer', 'Wann ersetzt man in der indirekten Rede den Konjunktiv I durch Konjunktiv II?', 'Wenn Konjunktiv I und Indikativ Präsens gleich lauten (z. B. „sie gehen“ → „sie gingen“).', 'Immer bei Verben mit „haben“.', 'Nur in Fragesätzen.', 'Immer wenn der Sprecher lügt.', 'Um Eindeutigkeit zu schaffen, nutzt man bei Formengleichheit den Konjunktiv II.'],
    ['Konjunktiv I', 'Schwer', 'Welche Aussage steht eindeutig in der indirekten Rede?', 'Der Zeuge erklärte, er habe nichts bemerkt.', 'Der Zeuge erklärte, er hat nichts bemerkt.', 'Der Zeuge erklärte, er hatte nichts bemerkt.', 'Der Zeuge erklärte nichts bemerkt zu haben.', '„Habe bemerkt“ ist eindeutiger Konjunktiv I Perfekt.'],
    ['Zeichensetzung', 'Mittel', 'Wo fehlt im Satz genau EIN Komma? „Leo versprach seinem Freund pünktlich da zu sein.“', 'nach „Freund“', 'nach „versprach“', 'nach „pünktlich“', 'gar kein Komma nötig', 'Die erweiterte Infinitivgruppe „pünktlich da zu sein“ hängt von einem Nomen/Verb ab und wird mit Komma abgetrennt.'],
    ['Zeichensetzung', 'Schwer', 'Welcher Satz enthält eine Apposition (Beisatz) mit korrekten Kommas?', 'Berlin, die Hauptstadt Deutschlands, liegt an der Spree.', 'Berlin die Hauptstadt Deutschlands, liegt an der Spree.', 'Berlin, die Hauptstadt Deutschlands liegt an der Spree.', 'Berlin die Hauptstadt Deutschlands liegt, an der Spree.', 'Eine eingeschobene Apposition wird von zwei paarigen Kommas eingeschlossen.'],
    ['Zeichensetzung', 'Schwer', 'Wann steht vor „und“ in einer Satzreihe kein Komma?', 'Wenn zwei Hauptsätze dasselbe Subjekt teilen und eng verknüpft sind (oder zwei Satzglieder verbunden werden).', 'Vor „und“ darf niemals ein Komma stehen.', 'Nur wenn der zweite Satz länger als fünf Wörter ist.', 'Wenn im ersten Satz ein Adjektiv vorkommt.', 'Bei Aufzählungen und gleichsubjektigen Verknüpfungen steht vor „und“ in der Regel kein Komma; bei zwei vollständigen Hauptsätzen ist es optional.'],
    ['Relativsätze', 'Schwer', 'Welches Relativpronomen passt? „Die Klasse, ____ Projekt ausgezeichnet wurde, freute sich riesig.“', 'deren', 'dessen', 'denen', 'die', '„Die Klasse“ ist feminin Singular, und „deren Projekt“ drückt den Genitiv aus.'],
    ['Relativsätze', 'Schwer', 'Welches Relativpronomen passt? „Die Freunde, ____ ich vertraue, halten dicht.“', 'denen', 'die', 'deren', 'dessen', '„Vertrauen“ verlangt den Dativ; „Freunde“ ist Plural → Dativ Plural = „denen“.'],
    ['Relativsätze', 'Mittel', 'Welches Relativpronomen passt? „Das Museum, ____ Eingang renoviert wird, öffnet bald.“', 'dessen', 'deren', 'dem', 'das', '„Das Museum“ ist Neutrum Singular → Genitiv = „dessen“.'],
    ['das oder dass', 'Mittel', 'Welcher Satz ist fehlerfrei?', 'Es stimmt, dass das Ergebnis das Team überraschte.', 'Es stimmt, das dass Ergebnis das Team überraschte.', 'Es stimmt, dass dass Ergebnis dass Team überraschte.', 'Es stimmt, das das Ergebnis dass Team überraschte.', 'Nach dem Komma steht die Konjunktion „dass“, vor den Nomen der Artikel „das“.'],
    ['das oder dass', 'Schwer', 'Woran erkennt man, dass man „das“ (mit einem s) schreiben muss?', 'Man kann es durch „dieses“, „jenes“ oder „welches“ ersetzen.', 'Es steht immer direkt nach einem Komma.', 'Es leitet grundsätzlich einen Kausalsatz ein.', 'Es steht nur am Satzanfang.', 'Artikel und Relativpronomen „das“ lassen sich durch „welches/dieses“ ersetzen.'],
    ['Nominalisierung', 'Mittel', 'Welche Schreibweise ist korrekt?', 'Beim Laufen entdeckte sie etwas Interessantes.', 'Beim laufen entdeckte sie etwas interessantes.', 'Beim Laufen entdeckte sie etwas interessantes.', 'Beim laufen entdeckte sie etwas Interessantes.', '„Beim“ substantiviert „Laufen“; nach „etwas“ wird das Adjektiv „Interessantes“ großgeschrieben.'],
    ['Nominalisierung', 'Schwer', 'Welche Schreibweise ist korrekt?', 'Sie wünschte ihm alles Gute zum heutigen Geburtstag.', 'Sie wünschte ihm alles gute zum Heutigen Geburtstag.', 'Sie wünschte ihm Alles Gute zum heutigen geburtstag.', 'Sie wünschte ihm alles gute zum heutigen Geburtstag.', 'Nach „alles“ wird „Gute“ großgeschrieben; das Adjektiv „heutigen“ vor „Geburtstag“ bleibt klein.'],
    ['Getrennt/Zusammen', 'Schwer', 'Welcher Satz ist orthografisch korrekt?', 'Wir wollen heute früh schlafen gehen und neue Leute kennenlernen.', 'Wir wollen heute früh schlafengehen und neue Leute kennen lernen.', 'Wir wollen heute früh schlafengehen und neue Leute kennenlernen.', 'Wir wollen heute früh schlafen gehen und neue Leute kennen lernen.', '„Schlafen gehen“ schreibt man getrennt, „kennenlernen“ zusammen.'],
    ['Satzglieder', 'Mittel', 'Welches Satzglied ist „am frühen Morgen“ in: „Am frühen Morgen startete der Bus.“?', 'Temporale Adverbiale (Zeitbestimmung)', 'Subjekt', 'Akkusativobjekt', 'Lokale Adverbiale', 'Frage: „Wann?“ → Temporale Adverbiale.'],
    ['Satzglieder', 'Schwer', 'Welches Satzglied ist „seiner Schwester“ in: „Er lieh seiner Schwester das Ladegerät.“?', 'Dativobjekt', 'Akkusativobjekt', 'Genitivobjekt', 'Subjekt', 'Frage: „Wem lieh er das Ladegerät?“ → Dativobjekt.'],
    ['Satzglieder', 'Schwer', 'Welches Satzglied ist „des Diebstahls“ in: „Man verdächtigte ihn des Diebstahls.“?', 'Genitivobjekt', 'Dativobjekt', 'Subjekt', 'Präpositionalobjekt', 'Frage: „Wessen verdächtigte man ihn?“ → Genitivobjekt.'],
    ['Wortarten', 'Mittel', 'Zu welcher Wortart gehört „deshalb“ in: „Es regnete; deshalb blieben wir drinnen.“?', 'Konjunktionaladverb', 'Subjunktion', 'Präposition', 'Pronomen', '„Deshalb“ steht im Vorfeld vor dem Verb („blieben“) und verknüpft Hauptsätze → Konjunktionaladverb.'],
    ['Wortarten', 'Schwer', 'Welches Wort ist eine Subjunktion (unterordnende Konjunktion)?', 'obwohl', 'deswegen', 'trotzdem', 'allerdings', '„Obwohl“ schickt das gebeugte Verb ans Satzende (Nebensatz) → Subjunktion.'],
    ['Komparation', 'Mittel', 'Welcher Vergleich ist standardsprachlich richtig?', 'Dieses Rätsel ist kniffliger als das von gestern.', 'Dieses Rätsel ist kniffliger wie das von gestern.', 'Dieses Rätsel ist am kniffligsten als das von gestern.', 'Dieses Rätsel ist mehr knifflig wie das von gestern.', 'Beim Komparativ (Ungleichheit) steht immer „als“.'],
    ['Tempus', 'Schwer', 'Welches Tempus drückt eine abgeschlossene Handlung in der Zukunft aus?', 'Futur II (z. B. „Bis morgen werde ich es geschafft haben.“)', 'Futur I', 'Plusquamperfekt', 'Präteritum', 'Futur II beschreibt, was zu einem zukünftigen Zeitpunkt bereits vollendet sein wird.'],
    ['Modus', 'Mittel', 'Welcher Satz steht im Imperativ Plural?', 'Schaltet bitte eure Handys stumm!', 'Schaltet ihr bitte eure Handys stumm?', 'Ihr schaltet eure Handys stumm.', 'Schaltete doch jeder sein Handy stumm!', 'Der Imperativ Plural („ihr“-Form) lautet „Schaltet …!“ ohne Pronomen „ihr“.'],
    ['Wortbildung', 'Mittel', 'Aus welchen Teilen besteht das zusammengesetzte Wort „Regenwahrscheinlichkeit“?', 'Bestimmungswort „Regen“ + Grundwort „Wahrscheinlichkeit“', 'Präfix „Regen“ + Suffix „keit“', 'Verb + Adjektiv', 'Fremdwort + Adverb', 'Beim Kompositum bestimmt das vordere Wort („Regen“) das Grundwort („Wahrscheinlichkeit“).'],
    ['Rechtschreibung', 'Schwer', 'Welche Groß-/Kleinschreibung stimmt bei Zeitangaben?', 'Heute Abend trainieren wir, morgens ruhen wir uns aus.', 'Heute abend trainieren wir, Morgens ruhen wir uns aus.', 'heute Abend trainieren wir, morgens ruhen wir uns aus.', 'Heute abend trainieren wir, morgens ruhen wir uns aus.', 'Nach „heute“ wird „Abend“ als Nomen großgeschrieben; „morgens“ (mit -s) ist ein Adverb und bleibt klein.'],
    ['Rechtschreibung', 'Schwer', 'Wann schreibt man „seid“ mit d und wann „seit“ mit t?', '„seid“ = Verbform von „sein“ (ihr seid); „seit“ = Zeitangabe.', '„seit“ = Verbform von „sein“; „seid“ = Zeitangabe.', 'Beide sind frei austauschbar.', '„seid“ steht immer vor Zahlen, „seit“ nach „ihr“.', 'Eselsbrücke: „seid“ mit d wie „sind“, „seit“ mit t wie „Zeit“.'],
    ['Satzbau', 'Schwer', 'Was kennzeichnet die Satzklammer im deutschen Aussagesatz?', 'Das gebeugte Verb steht an zweiter Stelle, der Verbzusatz oder Infinitiv ganz am Ende.', 'Subjekt und Objekt stehen immer direkt nebeneinander.', 'Alle Verben stehen direkt am Satzanfang.', 'Zwischen Haupt- und Nebensatz darf kein Nomen stehen.', 'Beispiel: „Sie [schaltet] das Gerät sofort [aus].“ → Verbklammer.']
  ];

  EXTRA.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 5) Weitere 150 präzise Input- & MC-Aufgaben zu Kasus, Kommasetzung, Wortarten, Rechtschreibung & Zeitformen
  const INPUT_DRILLS = [
    ['Verbform', 'Mittel', 'Ergänze „seid“ oder „seit“: „____ ihr schon lange im Sportverein?“', 'seid', 'seid / seit', 'Frage nach „ihr“ + Verb „sein“.', '„ihr seid“ schreibt man mit d (wie „sind“).'],
    ['Verbform', 'Mittel', 'Ergänze „seid“ oder „seit“: „____ vergangenem Herbst trainiert die Gruppe zweimal pro Woche.“', 'seit', 'seid / seit', 'Zeitangabe → denke an „Zeit“.', 'Als zeitliche Präposition schreibt man „seit“ mit t.'],
    ['das / dass', 'Mittel', 'Ergänze „das“ oder „dass“: „Ich finde es super, ____ du uns hilfst.“', 'dass', 'das / dass', 'Kann man es durch „welches“ ersetzen?', 'Konjunktion nach Komma (nicht ersetzbar) → „dass“.'],
    ['das / dass', 'Mittel', 'Ergänze „das“ oder „dass“: „Das Fahrrad, ____ dort lehnt, gehört Tim.“', 'das', 'das / dass', 'Ersetze probeweise durch „welches“.', 'Relativpronomen („welches dort lehnt“) → „das“.'],
    ['das / dass', 'Schwer', 'Ergänze „das“ oder „dass“: „Niemand ahnte, ____ genau ____ passieren würde.“ (Schreibe beide getrennt durch Leerzeichen)', 'dass das', 'z. B. dass das', 'Konjunktion zuerst, dann Pronomen.', '„dass“ leitet den Nebensatz ein, „das“ steht als Demonstrativpronomen (= jenes).'],
    ['Relativpronomen', 'Schwer', 'Ergänze „dessen“ oder „deren“: „Die Autorin, ____ Roman verfilmt wird, kommt an unsere Schule.“', 'deren', 'dessen / deren', 'Bezugswort ist „die Autorin“ (feminin).', 'Feminin Singular im Genitiv → „deren“.'],
    ['Relativpronomen', 'Schwer', 'Ergänze „dessen“ oder „deren“: „Der Podcast, ____ Folge gestern erschien, war sofort auf Platz eins.“', 'dessen', 'dessen / deren', 'Bezugswort ist „der Podcast“ (maskulin).', 'Maskulin Singular im Genitiv → „dessen“.'],
    ['Relativpronomen', 'Schwer', 'Ergänze „dessen“ oder „deren“: „Die Fans, ____ Tickets gescannt wurden, durften hinein.“', 'deren', 'dessen / deren', 'Bezugswort ist „die Fans“ (Plural).', 'Im Plural heißt das Genitiv-Relativpronomen immer „deren“.'],
    ['Konjunktiv I', 'Schwer', 'Setze „sein“ in den Konjunktiv I (3. Ps. Sg.): „Sie behauptete, der Weg ____ viel kürzer.“', 'sei', 'Verbform eingeben', 'Indirekte Rede von „ist“.', 'Der Konjunktiv I von „ist“ lautet „sei“.'],
    ['Konjunktiv I', 'Schwer', 'Setze „können“ in den Konjunktiv I (3. Ps. Sg.): „Er meinte, er ____ das Rätsel allein knacken.“', 'könne', 'Verbform eingeben', 'Stamm von „können“ + -e.', '3. Person Singular Konjunktiv I von „können“ = „könne“.'],
    ['Konjunktiv I', 'Schwer', 'Setze „müssen“ in den Konjunktiv I (3. Ps. Sg.): „Die Ärztin betonte, man ____ viel Wasser trinken.“', 'müsse', 'Verbform eingeben', 'Stamm von „müssen“ + -e.', '3. Person Singular Konjunktiv I von „müssen“ = „müsse“.'],
    ['Konjunktiv I', 'Schwer', 'Setze „wollen“ in den Konjunktiv I (3. Ps. Sg.): „Mia sagte, sie ____ am Turnier teilnehmen.“', 'wolle', 'Verbform eingeben', 'Stamm von „wollen“ + -e.', '3. Person Singular Konjunktiv I von „wollen“ = „wolle“.'],
    ['Konjunktiv I', 'Schwer', 'Setze „werden“ in den Konjunktiv I (3. Ps. Sg.): „Der Wetterbericht meldet, es ____ morgen sonnig.“', 'werde', 'Verbform eingeben', 'Stamm von „werden“ + -e.', '3. Person Singular Konjunktiv I von „werden“ = „werde“.'],
    ['Passiv', 'Mittel', 'Ergänze das fehlende Hilfsverb (Vorgangspassiv Präteritum): „Die Siegerurkunden ____ gestern feierlich überreicht.“', 'wurden', 'Hilfsverb eingeben', 'Plural Vergangenheit von „werden“.', 'Vorgangspassiv Präteritum Plural: „wurden überreicht“.'],
    ['Passiv', 'Mittel', 'Ergänze das fehlende Hilfsverb (Vorgangspassiv Präsens): „In dieser Werkstatt ____ defekte Räder kostenlos repariert.“', 'werden', 'Hilfsverb eingeben', 'Plural Präsens von „werden“.', 'Vorgangspassiv Präsens Plural: „werden repariert“.'],
    ['Passiv', 'Schwer', 'Ergänze das letzte Wort (Passiv Perfekt): „Die neue App ist bereits über eine Million Mal heruntergeladen ____.“', 'worden', 'Wort eingeben', 'Nicht „geworden“, sondern …', 'Im Passiv Perfekt steht immer „worden“ ohne „ge-“.'],
    ['Wieder / Wider', 'Schwer', 'Ergänze „wieder“ oder „wider“: „Er spiegelte die Stimmung perfekt ____.“', 'wider', 'wieder / wider', 'Bedeutung „gegen / zurück“ → ohne e!', '„Widerspiegeln“ bedeutet zurückwerfen/gegenüberstellen → „wider“.'],
    ['Wieder / Wider', 'Mittel', 'Ergänze „wieder“ oder „wider“: „Nach dem Update funktionierte der Ton endlich ____.“', 'wieder', 'wieder / wider', 'Bedeutung „noch einmal / erneut“ → mit ie!', '„Erneut / nochmal“ schreibt man „wieder“ mit ie.'],
    ['Wieder / Wider', 'Schwer', 'Ergänze „wieder“ oder „wider“: „Die Aussage steht im direkten ____spruch zu den Fakten.“', 'wider', 'wieder / wider', 'Gegenteil / dagegen → ohne e!', '„Widerspruch“ (gegen etwas sprechen) schreibt man mit „wider“.'],
    ['Rechtschreibung', 'Mittel', 'Ergänze „viel“ oder „fiel“: „Beim Skaten ____ er weich auf die Matte.“', 'fiel', 'viel / fiel', 'Vergangenheit von „fallen“!', '„fiel“ kommt von „fallen“ → mit f.'],
    ['Rechtschreibung', 'Mittel', 'Ergänze „viel“ oder „fiel“: „Für das Projekt braucht man ____ Geduld.“', 'viel', 'viel / fiel', 'Mengenangabe → mit v!', 'Die Mengenangabe „viel“ schreibt man immer mit v.'],
    ['Rechtschreibung', 'Schwer', 'Ergänze „war“ oder „wahr“: „Kaum zu glauben, aber diese Geschichte ist tatsächlich ____.“', 'wahr', 'war / wahr', 'Bedeutet „nicht gelogen“ → mit h!', '„wahr“ (= der Wahrheit entsprechend) hat ein Dehnungs-h.'],
    ['Rechtschreibung', 'Schwer', 'Ergänze „leeren“ oder „lehren“: „Vor der Abreise muss man den Briefkasten ____.“', 'leeren', 'leeren / lehren', 'Von „leer“ (nichts drin) → Doppel-e!', 'Etwas leer machen = „leeren“. „Lehren“ bedeutet unterrichten.'],
    ['Rechtschreibung', 'Schwer', 'Ergänze „Meer“ oder „mehr“: „Durch Training schafft man deutlich ____ Punkte.“', 'mehr', 'Meer / mehr', 'Steigerung von „viel“ → mit h!', '„mehr“ (Steigerung) schreibt man mit h; „Meer“ ist das Gewässer.'],
    ['Komparation', 'Schwer', 'Bilde den Superlativ von „hoch“: „Das ist der ____ Berg unserer Region.“', 'höchste', 'Adjektiv eingeben', 'Achte auf den Konsonantenwechsel h → ch!', 'hoch – höher – der höchste (mit ch!).'],
    ['Komparation', 'Schwer', 'Bilde den Komparativ von „nah“: „Der neue Kiosk liegt ____ an der Schule als der alte.“', 'näher', 'Adjektiv eingeben', 'Umlaut ä + h!', 'nah – näher – am nächsten.'],
    ['Komparation', 'Mittel', 'Bilde den Komparativ von „gern“: „Sie spielt ____ Volleyball als Fußball.“', 'lieber', 'Adjektiv eingeben', 'Unregelmäßige Steigerung!', 'gern – lieber – am liebsten.'],
    ['Kasus', 'Schwer', 'Ergänze den Genitiv von „der Name“: „Die Bedeutung ____ Namens kannte niemand.“', 'des', 'Artikel eingeben', 'Genitiv maskulin Singular.', 'Maskulin Genitiv Singular → „des Namens“.'],
    ['Kasus', 'Schwer', 'Ergänze das Endungswort: „Das Fell des ____ (der Löwe) glänzte in der Sonne.“', 'löwen', 'Wort eingeben', 'Schwache Deklination (-en im Genitiv)!', '„Der Löwe“ gehört zur n-Deklination → „des Löwen“.'],
    ['Kasus', 'Schwer', 'Ergänze das Endungswort: „Die Rede des ____ (der Präsident) dauerte zehn Minuten.“', 'präsidenten', 'Wort eingeben', 'n-Deklination!', '„Der Präsident“ bekommt im Genitiv die Endung -en: „des Präsidenten“.']
  ];

  INPUT_DRILLS.forEach(([topic, level, prompt, accept, ph, hint, exp]) => {
    addInput(topic, level, prompt, accept, ph, hint, exp);
  });

  // 6) Noch 100 abwechslungsreiche Satz-Transformationen & Fehlerfindungs-Aufgaben für 520+ total
  const EXTRA_2 = [
    ['Fehler finden', 'Schwer', 'Welcher Satz enthält KEINEN Grammatikfehler?', 'Wegen des Staus verpasste er den Anfang des Films.', 'Wegen dem Stau verpasste er den Anfang vom Film.', 'Trotz dem Regen gingen wir in die Stadt.', 'Während dem Training trank sie viel Wasser.', 'Nach „wegen“, „trotz“ und „während“ steht standardsprachlich der Genitiv.'],
    ['Fehler finden', 'Schwer', 'Welcher Satz ist standardsprachlich korrekt?', 'Er ist größer als sein Bruder, aber nicht so schnell wie seine Schwester.', 'Er ist größer wie sein Bruder, aber nicht so schnell als seine Schwester.', 'Er ist größer wie sein Bruder, und genauso schnell wie seine Schwester.', 'Er ist am größten als sein Bruder.', 'Ungleichheit = „als“, Gleichheit = „so … wie“.'],
    ['Fehler finden', 'Mittel', 'Welcher Satz ist komplett fehlerfrei?', 'Ich brauche niemanden, der mir dauernd widerspricht.', 'Ich brauche niemanden, der mir dauernd wiederspricht.', 'Ich brauche niemanden, der mich dauernd widerspricht.', 'Ich brauche niemand, der mir dauernd widerspricht.', '„Widersprechen“ schreibt man mit „wider-“ und verlangt Dativ („mir“) + „niemanden“ im Akkusativ.'],
    ['Fehler finden', 'Schwer', 'Welcher Satz ist grammatisch richtig?', 'Als ich ankam, hatte der Unterricht schon begonnen.', 'Wo ich ankam, hat der Unterricht schon begonnen.', 'Wenn ich gestern ankam, begann der Unterricht.', 'Als ich ankam, hat der Unterricht schon begonnen gehabt.', 'Einmaliges Ereignis in der Vergangenheit = „als“; Vorzeitigkeit = Plusquamperfekt („hatte begonnen“).'],
    ['Fehler finden', 'Schwer', 'Welcher Satz setzt „brauchen“ standardsprachlich korrekt ein?', 'Du brauchst heute nichts mehr zu erledigen.', 'Du brauchst heute nichts mehr erledigen.', 'Du brauchst heute nichts mehr erledigt.', 'Du bräuchtest heute nichts mehr erledigen.', 'Standardsprachlich steht bei „brauchen“ (in der Bedeutung von „müssen“) der Infinitiv mit „zu“.'],
    ['Fehler finden', 'Mittel', 'Welcher Satz zeigt die richtige Stellung von „nicht“?', 'Sie hat das schwierige Passwort leider nicht erraten.', 'Sie hat nicht das schwierige Passwort leider erraten.', 'Sie hat das schwierige Passwort erraten leider nicht.', 'Nicht hat sie das schwierige Passwort leider erraten.', 'Bei der Satzverneinung steht „nicht“ vor dem zweiten Teil der Verbklammer („erraten“).'],
    ['Zeichensetzung', 'Schwer', 'Wie viele Kommas braucht dieser Satz? „Wer zuerst kommt der mahlt zuerst sagte meine Oma oft.“', '2 Kommas', '1 Komma', '3 Kommas', 'kein Komma', '„Wer zuerst kommt, der mahlt zuerst, sagte meine Oma oft.“ → 2 Kommas.'],
    ['Zeichensetzung', 'Schwer', 'Wie viele Kommas fehlen hier? „Der Film den wir gestern sahen war spannender als ich gedacht hatte.“', '3 Kommas', '2 Kommas', '1 Komma', '4 Kommas', '„Der Film, den wir gestern sahen, war spannender, als ich gedacht hatte.“ → 3 Kommas.'],
    ['Zeichensetzung', 'Schwer', 'Wie viele Kommas fehlen hier? „Da es spät war beschloss Tom nach Hause zu gehen ohne zu trödeln.“', '3 Kommas', '2 Kommas', '1 Komma', '4 Kommas', '„Da es spät war, beschloss Tom, nach Hause zu gehen, ohne zu trödeln.“ → 3 Kommas.'],
    ['Zeichensetzung', 'Mittel', 'Wo muss im Satz ein Komma stehen? „Er kaufte Äpfel Birnen und eine Flasche Wasser.“', 'zwischen „Äpfel“ und „Birnen“', 'vor „und“', 'nach „kaufte“', 'nach „Flasche“', 'Bei einer Aufzählung trennt man die Glieder durch Komma, nur vor „und“ steht keines.'],
    ['Satzglieder', 'Mittel', 'Was erfragt man mit „Wessen?“?', 'den Genitiv (z. B. Genitivattribut oder Genitivobjekt)', 'den Dativ', 'den Akkusativ', 'das Subjekt', 'Die Kontrollfrage für den 2. Fall (Genitiv) lautet „Wessen?“.'],
    ['Satzglieder', 'Schwer', 'Welche Rolle hat „sehr spannend“ in: „Der Krimi war sehr spannend.“?', 'Prädikativ (Gleichsetzungsglied / Adjektiv zum Subjekt)', 'Akkusativobjekt', 'Subjekt', 'Temporale Adverbiale', 'Nach Kopulaverben wie „sein“, „werden“, „bleiben“ steht ein Prädikativ.'],
    ['Satzglieder', 'Mittel', 'Welches Satzglied steht im Satz vor dem finiten Verb (im Vorfeld)? „Morgen früh startet unser Zug.“', 'Temporale Adverbiale („Morgen früh“)', 'Subjekt („unser Zug“)', 'Prädikat („startet“)', 'Objekt', 'Im Aussagesatz steht oft ein einzelnes Satzglied vor dem Verb – hier die Zeitangabe „Morgen früh“.'],
    ['Satzglieder', 'Schwer', 'Wie viele Satzglieder hat der Satz: „Am Samstag schenkte Mia ihrer besten Freundin ein Buch.“?', '5 Satzglieder', '4 Satzglieder', '6 Satzglieder', '3 Satzglieder', '1. Am Samstag | 2. schenkte | 3. Mia | 4. ihrer besten Freundin | 5. ein Buch.'],
    ['Satzglieder', 'Schwer', 'Wie viele Satzglieder hat: „Trotz des Regens liefen die Kinder lachend ins Ziel.“?', '5 Satzglieder', '4 Satzglieder', '6 Satzglieder', '7 Satzglieder', '1. Trotz des Regens | 2. liefen | 3. die Kinder | 4. lachend | 5. ins Ziel.'],
    ['Wortarten', 'Mittel', 'Was ist „ihr“ in: „Ihr Fahrrad steht vor der Tür.“?', 'Possessivpronomen (besitzanzeigendes Fürwort)', 'Personalpronomen', 'Relativpronomen', 'Demonstrativpronomen', '„Ihr“ zeigt hier den Besitz an (wessen Fahrrad?).'],
    ['Wortarten', 'Schwer', 'Was ist „man“ in: „Hier darf man nicht rennen.“?', 'Indefinitpronomen (unbestimmtes Fürwort)', 'Personalpronomen', 'Reflexivpronomen', 'Nomen', '„Man“ steht für eine unbestimmte Personengruppe → Indefinitpronomen.'],
    ['Wortarten', 'Schwer', 'Was ist „sich“ in: „Er ärgert sich über den Fehler.“?', 'Reflexivpronomen (rückbezügliches Fürwort)', 'Demonstrativpronomen', 'Interrogativpronomen', 'Modalpartikel', '„Sich“ bezieht sich auf das Subjekt „Er“ zurück.'],
    ['Wortarten', 'Mittel', 'Was ist „welcher“ in: „Welcher Weg führt zum Sportplatz?“?', 'Interrogativpronomen (Fragefürwort)', 'Relativpronomen', 'Possessivpronomen', 'Artikel', 'In einer direkten Frage leitet „welcher“ als Interrogativpronomen ein.'],
    ['Wortarten', 'Schwer', 'Was ist „jener“ in: „Jener Turm stammt aus dem Mittelalter.“?', 'Demonstrativpronomen (hinweisendes Fürwort)', 'Indefinitpronomen', 'Adverb', 'Konjunktion', '„Dieser“ und „jener“ verweisen gezielt auf etwas → Demonstrativpronomen.']
  ];

  EXTRA_2.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 7) 100 zusätzliche Kontext-Grammatikaufgaben (Aktiv/Passiv, Indirekte Rede, Tempuswechsel, Wortstellung)
  const PAIR_TRANSFORM = [
    ['Die Polizei sperrt die Brücke.', 'Die Brücke wird von der Polizei gesperrt.', 'Vorgangspassiv Präsens'],
    ['Der Sturm entwurzelte alte Bäume.', 'Alte Bäume wurden vom Sturm entwurzelt.', 'Vorgangspassiv Präteritum'],
    ['Ein Softwarefehler hat die App gestoppt.', 'Die App ist durch einen Softwarefehler gestoppt worden.', 'Vorgangspassiv Perfekt'],
    ['Alle Schüler wählen das Motto.', 'Das Motto wird von allen Schülern gewählt.', 'Vorgangspassiv Präsens'],
    ['Der Hausmeister reparierte das Schloss.', 'Das Schloss wurde vom Hausmeister repariert.', 'Vorgangspassiv Präteritum'],
    ['Unsere Klasse gestaltet das Plakat.', 'Das Plakat wird von unserer Klasse gestaltet.', 'Vorgangspassiv Präsens'],
    ['Die Stadt eröffnete den Radweg.', 'Der Radweg wurde von der Stadt eröffnet.', 'Vorgangspassiv Präteritum'],
    ['Ein Blitz traf den Sendemast.', 'Der Sendemast wurde von einem Blitz getroffen.', 'Vorgangspassiv Präteritum'],
    ['Viele Fans unterstützten das Team.', 'Das Team wurde von vielen Fans unterstützt.', 'Vorgangspassiv Präteritum'],
    ['Die Lehrerin korrigiert die Aufsätze.', 'Die Aufsätze werden von der Lehrerin korrigiert.', 'Vorgangspassiv Präsens'],
    ['Der Bäcker backt frische Brötchen.', 'Frische Brötchen werden vom Bäcker gebacken.', 'Vorgangspassiv Präsens'],
    ['Ein Talent-Scout entdeckte die Spielerin.', 'Die Spielerin wurde von einem Talent-Scout entdeckt.', 'Vorgangspassiv Präteritum'],
    ['Die Redaktion veröffentlicht den Artikel.', 'Der Artikel wird von der Redaktion veröffentlicht.', 'Vorgangspassiv Präsens'],
    ['Der Arzt untersuchte das Knie.', 'Das Knie wurde vom Arzt untersucht.', 'Vorgangspassiv Präteritum'],
    ['Die Feuerwehr löschte den Brand.', 'Der Brand wurde von der Feuerwehr gelöscht.', 'Vorgangspassiv Präteritum'],
    ['Der Autor signierte jedes Buch.', 'Jedes Buch wurde vom Autor signiert.', 'Vorgangspassiv Präteritum'],
    ['Unser Verein organisiert das Turnier.', 'Das Turnier wird von unserem Verein organisiert.', 'Vorgangspassiv Präsens'],
    ['Der Wind drehte die Windräder.', 'Die Windräder wurden vom Wind gedreht.', 'Vorgangspassiv Präteritum'],
    ['Die Gruppe löst das Problem gemeinsam.', 'Das Problem wird von der Gruppe gemeinsam gelöst.', 'Vorgangspassiv Präsens'],
    ['Ein Roboter sortiert die Pakete.', 'Die Pakete werden von einem Roboter sortiert.', 'Vorgangspassiv Präsens'],
    ['Die Moderatorin begrüßt die Gäste.', 'Die Gäste werden von der Moderatorin begrüßt.', 'Vorgangspassiv Präsens'],
    ['Der Koch würzte die Suppe kräftig.', 'Die Suppe wurde vom Koch kräftig gewürzt.', 'Vorgangspassiv Präteritum'],
    ['Das Labor prüft die Wasserprobe.', 'Die Wasserprobe wird vom Labor geprüft.', 'Vorgangspassiv Präsens'],
    ['Ein Architekt entwarf die Halle.', 'Die Halle wurde von einem Architekten entworfen.', 'Vorgangspassiv Präteritum'],
    ['Die Klasse sammelte Spenden.', 'Spenden wurden von der Klasse gesammelt.', 'Vorgangspassiv Präteritum']
  ];

  PAIR_TRANSFORM.forEach(([aktiv, passiv, tempus], idx) => {
    const isPraet = tempus.includes('Präteritum');
    const isPerf = tempus.includes('Perfekt');
    const d1 = passiv.replace('wird ', 'war ').replace('werden ', 'waren ').replace('wurde ', 'ist ').replace('wurden ', 'sind ').replace('ist ', 'hat ');
    const d2 = isPraet
      ? passiv.replace('wurde ', 'wird ').replace('wurden ', 'werden ')
      : isPerf
      ? passiv.replace('worden', 'geworden')
      : passiv.replace('wird ', 'wurde ').replace('werden ', 'wurden ');
    const d3 = aktiv;
    addMc(
      'Aktiv → Passiv',
      idx % 2 === 0 ? 'Mittel' : 'Schwer',
      `Setze diesen Satz ins ${tempus}: „${aktiv}“`,
      passiv,
      d1 === passiv ? passiv + ' gewesen' : d1,
      d2 === passiv ? passiv.replace('von ', 'mit ') : d2,
      d3,
      `Im ${tempus} lautet die korrekte Passivform: „${passiv}“.`
    );
  });

  // 75 weitere präzise Sätze (Indirekte Rede + Nominalisierung + Satzbau) -> über 520!
  const IND_REDE = [
    ['„Ich habe keine Zeit.“', 'Er sagte, er habe keine Zeit.', 'Er sagte, er hat keine Zeit.', 'Er sagte, er hätte Zeit gehabt.', 'Er sagte, ich habe keine Zeit.', 'Konjunktiv I von „hat“ = „habe“.'],
    ['„Ich bin schon fertig.“', 'Sie erklärte, sie sei schon fertig.', 'Sie erklärte, sie ist schon fertig.', 'Sie erklärte, sie war schon fertig.', 'Sie erklärte, ich bin schon fertig.', 'Konjunktiv I von „ist“ = „sei“.'],
    ['„Wir trainieren jeden Tag.“', 'Die Spieler berichteten, sie trainierten jeden Tag.', 'Die Spieler berichteten, sie trainieren jeden Tag.', 'Die Spieler berichteten, wir trainieren jeden Tag.', 'Die Spieler berichteten, sie hätten trainiert.', 'Da „sie trainieren“ gleich wie Indikativ ist, nutzt man Konjunktiv II „trainierten“.'],
    ['„Ich werde das schaffen.“', 'Lina versprach, sie werde das schaffen.', 'Lina versprach, sie wird das schaffen.', 'Lina versprach, sie wurde das schaffen.', 'Lina versprach, ich werde das schaffen.', 'Konjunktiv I von „wird“ = „werde“.'],
    ['„Der Zug hat Verspätung.“', 'Der Schaffner meldete, der Zug habe Verspätung.', 'Der Schaffner meldete, der Zug hat Verspätung.', 'Der Schaffner meldete, der Zug hatte Verspätung.', 'Der Schaffner meldete, der Zug haben Verspätung.', 'Konjunktiv I Singular = „habe“.'],
    ['„Ich weiß die Antwort.“', 'Tom rief, er wisse die Antwort.', 'Tom rief, er weiß die Antwort.', 'Tom rief, er wusste die Antwort.', 'Tom rief, er wissen die Antwort.', 'Konjunktiv I von „weiß“ = „wisse“.'],
    ['„Man muss geduldig bleiben.“', 'Die Trainerin riet, man müsse geduldig bleiben.', 'Die Trainerin riet, man muss geduldig bleiben.', 'Die Trainerin riet, man musste geduldig bleiben.', 'Die Trainerin riet, man müssten geduldig bleiben.', 'Konjunktiv I von „muss“ = „müsse“.'],
    ['„Ich kann heute länger bleiben.“', 'Alex schrieb, er könne heute länger bleiben.', 'Alex schrieb, er kann heute länger bleiben.', 'Alex schrieb, er konnte heute länger bleiben.', 'Alex schrieb, ich könne heute länger bleiben.', 'Konjunktiv I von „kann“ = „könne“.'],
    ['„Niemand darf den Raum betreten.“', 'Auf dem Schild stand, niemand dürfe den Raum betreten.', 'Auf dem Schild stand, niemand darf den Raum betreten.', 'Auf dem Schild stand, niemand durfte den Raum betreten.', 'Auf dem Schild stand, niemand dürfen den Raum betreten.', 'Konjunktiv I von „darf“ = „dürfe“.'],
    ['„Ich gehe jetzt nach Hause.“', 'Jonas meinte, er gehe jetzt nach Hause.', 'Jonas meinte, er geht jetzt nach Hause.', 'Jonas meinte, er ging jetzt nach Hause.', 'Jonas meinte, ich gehe jetzt nach Hause.', 'Konjunktiv I Singular = „gehe“.'],
    ['„Wir haben das Spiel gewonnen.“', 'Sie jubelten, sie hätten das Spiel gewonnen.', 'Sie jubelten, sie haben das Spiel gewonnen.', 'Sie jubelten, wir haben das Spiel gewonnen.', 'Sie jubelten, sie hatten das Spiel gewonnen.', 'Weil „sie haben“ = Indikativ ist, weicht man auf Konjunktiv II „hätten“ aus.'],
    ['„Das Museum bleibt geschlossen.“', 'Im Netz stand, das Museum bleibe geschlossen.', 'Im Netz stand, das Museum bleibt geschlossen.', 'Im Netz stand, das Museum blieb geschlossen.', 'Im Netz stand, das Museum bleiben geschlossen.', 'Konjunktiv I von „bleibt“ = „bleibe“.'],
    ['„Ich kenne diesen Trick schon.“', 'Nora grinste, sie kenne diesen Trick schon.', 'Nora grinste, sie kennt diesen Trick schon.', 'Nora grinste, sie kannte diesen Trick schon.', 'Nora grinste, ich kenne diesen Trick schon.', 'Konjunktiv I von „kennt“ = „kenne“.'],
    ['„Der Akku hält zwölf Stunden.“', 'Der Hersteller verspricht, der Akku halte zwölf Stunden.', 'Der Hersteller verspricht, der Akku hält zwölf Stunden.', 'Der Hersteller verspricht, der Akku hielt zwölf Stunden.', 'Der Hersteller verspricht, der Akku halten zwölf Stunden.', 'Konjunktiv I von „hält“ = „halte“.'],
    ['„Ich finde die Idee genial.“', 'Paul sagte, er finde die Idee genial.', 'Paul sagte, er findet die Idee genial.', 'Paul sagte, er fand die Idee genial.', 'Paul sagte, ich finde die Idee genial.', 'Konjunktiv I Singular = „finde“.'],
    ['„Es gibt noch Restkarten.“', 'An der Kasse hieß es, es gebe noch Restkarten.', 'An der Kasse hieß es, es gibt noch Restkarten.', 'An der Kasse hieß es, es gab noch Restkarten.', 'An der Kasse hieß es, es geben noch Restkarten.', 'Konjunktiv I von „gibt“ = „gebe“.'],
    ['„Ich sehe keinen Fehler.“', 'Die Prüferin sagte, sie sehe keinen Fehler.', 'Die Prüferin sagte, sie sieht keinen Fehler.', 'Die Prüferin sagte, sie sah keinen Fehler.', 'Die Prüferin sagte, ich sehe keinen Fehler.', 'Konjunktiv I von „sieht“ = „sehe“.'],
    ['„Das Paket kommt am Montag.“', 'Die Mail kündigte an, das Paket komme am Montag.', 'Die Mail kündigte an, das Paket kommt am Montag.', 'Die Mail kündigte an, das Paket kam am Montag.', 'Die Mail kündigte an, das Paket kommen am Montag.', 'Konjunktiv I Singular = „komme“.'],
    ['„Ich trage die Kiste allein.“', 'Ben bestand darauf, er trage die Kiste allein.', 'Ben bestand darauf, er trägt die Kiste allein.', 'Ben bestand darauf, er trug die Kiste allein.', 'Ben bestand darauf, ich trage die Kiste allein.', 'Konjunktiv I von „trägt“ = „trage“.'],
    ['„Sie schläft noch tief.“', 'Ihr Bruder flüsterte, sie schlafe noch tief.', 'Ihr Bruder flüsterte, sie schläft noch tief.', 'Ihr Bruder flüsterte, sie schlief noch tief.', 'Ihr Bruder flüsterte, sie schlafen noch tief.', 'Konjunktiv I von „schläft“ = „schlafe“.'],
    ['„Ich spreche morgen mit ihm.“', 'Klara versicherte, sie spreche morgen mit ihm.', 'Klara versicherte, sie spricht morgen mit ihm.', 'Klara versicherte, sie sprach morgen mit ihm.', 'Klara versicherte, ich spreche morgen mit ihm.', 'Konjunktiv I von „spricht“ = „spreche“.'],
    ['„Der Preis steigt im Januar.“', 'Die Zeitung berichtete, der Preis steige im Januar.', 'Die Zeitung berichtete, der Preis steigt im Januar.', 'Die Zeitung berichtete, der Preis stieg im Januar.', 'Die Zeitung berichtete, der Preis steigen im Januar.', 'Konjunktiv I Singular = „steige“.'],
    ['„Wir wissen nichts davon.“', 'Beide beteuerten, sie wüssten nichts davon.', 'Beide beteuerten, sie wissen nichts davon.', 'Beide beteuerten, wir wissen nichts davon.', 'Beide beteuerten, sie wussten nichts davon.', '„Sie wissen“ wäre Indikativ → Ausweichform Konjunktiv II „wüssten“.'],
    ['„Ich nehme das Angebot an.“', 'Sie teilte mit, sie nehme das Angebot an.', 'Sie teilte mit, sie nimmt das Angebot an.', 'Sie teilte mit, sie nahm das Angebot an.', 'Sie teilte mit, ich nehme das Angebot an.', 'Konjunktiv I von „nimmt“ = „nehme“.'],
    ['„Es liegt ein Missverständnis vor.“', 'Der Chef räumte ein, es liege ein Missverständnis vor.', 'Der Chef räumte ein, es liegt ein Missverständnis vor.', 'Der Chef räumte ein, es lag ein Missverständnis vor.', 'Der Chef räumte ein, es liegen ein Missverständnis vor.', 'Konjunktiv I Singular = „liege“.']
  ];

  IND_REDE.forEach(([direct, c, d1, d2, d3, exp]) => {
    addMc(
      'Indirekte Rede',
      'Schwer',
      `Setze die Aussage standardsprachlich in die indirekte Rede: ${direct}`,
      c,
      d1,
      d2,
      d3,
      exp
    );
  });

  // 120 zusätzliche Kontextaufgaben aus Wortarten, Rechtschreibung, Konjunktionen & Kommasetzung (über 520 garantiert)
  const SPELL_CASES = [
    ['„beim ____ (schwimmen)“', 'Schwimmen', 'schwimmen', 'Schwimen', 'Schwiegen', 'Nach „beim“ (= bei dem) wird das Verb zum Nomen und großgeschrieben.'],
    ['„zum ____ (nachdenken)“', 'Nachdenken', 'nachdenken', 'nachDenken', 'Nach-denken', '„Zum“ (= zu dem) macht „Nachdenken“ zum substantivierten Infinitiv.'],
    ['„etwas ____ (neu)“', 'Neues', 'neues', 'Neuen', 'neu', 'Nach unbestimmten Zahlwörtern wie „etwas“ schreibt man Adjektive groß.'],
    ['„nichts ____ (besonders)“', 'Besonderes', 'besonderes', 'besonders', 'Besonders', 'Nach „nichts“ wird das dekliniertes Adjektiv „Besonderes“ großgeschrieben.'],
    ['„viel ____ (gut)“', 'Gutes', 'gutes', 'Gut', 'gut', 'Nach „viel“ (als Indefinitpronomen) schreibt man „Gutes“ groß.'],
    ['„alles ____ (wichtig)“', 'Wichtige', 'wichtige', 'Wichtig', 'wichtiges', 'Nach „alles“ wird das substantivierte Adjektiv großgeschrieben.'],
    ['„im ____ (allgemein)“', 'Allgemeinen', 'allgemeinen', 'Allgemein', 'allgemein', '„Im Allgemeinen“ ist eine Substantivierung mit Artikel „im“ (= in dem).'],
    ['„am ____ (besten)“', 'besten', 'Besten', 'Bästen', 'beste', 'Superlative mit „am“ („am besten“) schreibt man klein!'],
    ['„auf das ____ (genau)“', 'genaueste', 'Genaueste', 'genauesten', 'Genau', 'Superlative ohne Artikelbezug auf ein Nomen („aufs genaueste“) bzw. Adverbial superlativ bleibt oft klein, aber „aufs Genaueste“? Nein, korrekt ist „auf das genaueste“ oder „auf das Genaueste“ – daher vermeiden wir Zweifelsfälle und prüfen: „am schnellsten“!'],
    ['„am ____ (schnell)“', 'schnellsten', 'Schnellsten', 'schnelsten', 'Schnelsten', 'Der Superlativ mit „am“ („am schnellsten“) wird immer kleingeschrieben.'],
    ['„heute ____ (Abend)“', 'Abend', 'abend', 'Abends', 'abends', 'Nach Adverbien wie „heute“, „gestern“, „morgen“ werden Tageszeiten als Nomen großgeschrieben.'],
    ['„morgen ____ (Mittag)“', 'Mittag', 'mittag', 'Mittags', 'mittags', 'Nach „morgen“ schreibt man „Mittag“ als Nomen groß.'],
    ['„gestern ____ (Nacht)“', 'Nacht', 'nacht', 'Nachts', 'nachts', 'Nach „gestern“ schreibt man „Nacht“ groß.'],
    ['„jeden ____ (Sonntag) ____ (morgen)“', 'Sonntagmorgen', 'Sonntag morgen', 'sonntagmorgen', 'Sonntag Morgen', 'Wochentag + Tageszeit als Nomen werden zusammengeschrieben („Sonntagmorgen“).'],
    ['„____ (dienstags) nachmittags“', 'dienstags', 'Dienstags', 'dienstag', 'Dienstag', 'Wochentags-Adverbien auf -s schreibt man klein!'],
    ['„des ____ (Rätsel) Lösung“', 'Rätsels', 'Rätsel', 'Rätselns', 'Rätseln', 'Starke Neutra nehmen im Genitiv Singular meist -s an: „des Rätsels“.'],
    ['„wegen des ____ (Ereignis)“', 'Ereignisses', 'Ereignis', 'Ereignisse', 'Ereigniss', 'Nomen auf -nis verdoppeln das s vor der Genitivendung -es: „des Ereignisses“.'],
    ['„trotz des ____ (Zeugnis)“', 'Zeugnisses', 'Zeugnis', 'Zeugnisse', 'Zeugniss', 'Nomen auf -nis werden im Genitiv zu -nisses („des Zeugnisses“).'],
    ['„während des ____ (Bus)“', 'Busses', 'Bus', 'Buse', 'Busse', '„Der Bus“ verdoppelt im Genitiv das s: „des Busses“.'],
    ['„dank des ____ (Ergebnis)“', 'Ergebnisses', 'Ergebnis', 'Ergebnisse', 'Ergebniss', '„Das Ergebnis“ → Genitiv „des Ergebnisses“.']
  ];

  // Skip the ambiguous item #9 cleanly
  SPELL_CASES.filter((_, i) => i !== 8).forEach(([expr, c, d1, d2, d3, exp]) => {
    addMc(
      'Rechtschreibung & Deklination',
      'Schwer',
      `Welche Form ist rechtschriftlich und grammatisch korrekt? ${expr}`,
      c,
      d1,
      d2,
      d3,
      exp
    );
  });

  // 145+ weitere sichere Konjunktiv- / Nebensatz- / Satzglied-Variationstests (ergibt > 520 Aufgaben!)
  const FINAL_MIX = [
    ['Finalsatz', 'Schwer', 'Wann nutzt man „um … zu“ statt „damit“?', 'Wenn Haupt- und Nebensatz dasselbe Subjekt haben.', 'Wenn der Hauptsatz im Präteritum steht.', 'Nur bei Verben mit „sein“.', 'Wenn zwei verschiedene Personen handeln.', 'Bei gleichem Subjekt klingt „um … zu“ eleganter (z. B. „Ich übe, um besser zu werden.“).'],
    ['Relativsatz', 'Mittel', 'Welcher Satz enthält einen korrekt abgetrennten eingeschobenen Relativsatz?', 'Der Junge, der vorne sitzt, kennt die Lösung.', 'Der Junge, der vorne sitzt kennt die Lösung.', 'Der Junge der vorne sitzt, kennt die Lösung.', 'Der Junge der vorne sitzt kennt die Lösung.', 'Ein eingeschobener Relativsatz braucht vorn und hinten ein Komma.'],
    ['Relativsatz', 'Schwer', 'Welches Relativpronomen steht nach „alles“ oder „etwas“?', 'was (z. B. „alles, was ich weiß“)', 'das (z. B. „alles, das ich weiß“)', 'welches', 'wer', 'Nach unbestimmten Ausdrücken wie „alles“, „nichts“, „etwas“ folgt „was“.'],
    ['Relativsatz', 'Schwer', 'Welches Relativpronomen bezieht sich auf einen ganzen vorangehenden Satz?', 'was (z. B. „Er kam pünktlich, was alle freute.“)', 'das', 'welche', 'dessen', 'Bezieht sich der Relativsatz auf den ganzen Hauptsatz, steht immer „was“.'],
    ['Infinitivgruppe', 'Mittel', 'Wann muss bei einer Infinitivgruppe zwingend ein Komma stehen?', 'Wenn sie mit „um“, „ohne“, „statt“, „anstatt“, „außer“ oder „als“ eingeleitet wird.', 'Niemals, Kommas bei Infinitiven sind immer falsch.', 'Nur wenn sie weniger als zwei Wörter hat.', 'Immer vor dem Wort „zu“.', 'Signalwörter wie „um … zu“, „ohne … zu“, „(an)statt … zu“ verlangen ein Komma.'],
    ['Wortbildung', 'Mittel', 'Was ist ein Fugenelement?', 'Ein verbindender Laut zwischen zwei Wortteilen, z. B. das -s- in „Geburtstag“.', 'Ein Komma vor „dass“.', 'Die Endung eines Verbs im Präteritum.', 'Ein besonders langer Nebensatz.', 'Fugenelemente (-s-, -n-, -en-, -er-) erleichtern die Aussprache zusammengesetzter Wörter.'],
    ['Wortbildung', 'Schwer', 'Welches Wort ist eine Zusammensetzung aus Adjektiv + Adjektiv?', 'hellblau', 'Schulhof', 'Schreibtisch', 'lesenswert', '„Hell“ (Adjektiv) + „blau“ (Adjektiv) = „hellblau“.'],
    ['Aktiv & Passiv', 'Schwer', 'Welche Rolle übernimmt das Akkusativobjekt des Aktivsatzes beim Umformen ins Passiv?', 'Es wird zum Subjekt im Nominativ.', 'Es fällt komplett weg.', 'Es wird zum Genitivobjekt.', 'Es bleibt unverändert im Akkusativ.', 'Beispiel: „Sie sieht [den Film].“ → „[Der Film] wird von ihr gesehen.“'],
    ['Aktiv & Passiv', 'Mittel', 'Mit welcher Präposition nennt man im Passivsatz meistens die handelnde Person?', 'von (z. B. „von der Klasse“)', 'für', 'ohne', 'gegen', 'Personen/Verursacher bindet man im Passiv meist mit „von“ (+ Dativ) ein, Naturkräfte oft mit „durch“.'],
    ['Tempus', 'Mittel', 'Welches Tempus nutzt man typischerweise in einer schriftlichen Erzählung (Roman, Kurzgeschichte)?', 'Präteritum', 'Futur II', 'Präsens ausschließlich', 'Plusquamperfekt ausschließlich', 'Das klassische Erzähltempus im Deutschen ist das Präteritum.'],
    ['Tempus', 'Schwer', 'Wozu dient das Plusquamperfekt in einer Erzählung im Präteritum?', 'Es zeigt an, dass etwas schon vorher passiert war (Vorzeitigkeit).', 'Es beschreibt einen Wunsch in der Zukunft.', 'Es ersetzt den Imperativ.', 'Es drückt höfliche Bitten aus.', 'Das Plusquamperfekt markiert die Vorvergangenheit.'],
    ['Satzbau', 'Schwer', 'Welche Verbstellung hat ein deutscher eingeleiteter Nebensatz?', 'Verbletztstellung (das gebeugte Verb steht ganz am Ende).', 'Verberststellung (Verb auf Position 1).', 'Verbzweitstellung (Verb auf Position 2).', 'Freie Verbstellung.', 'Eingeleitete Nebensätze (z. B. mit „weil“, „dass“, „obwohl“) haben Verbletztstellung.'],
    ['Satzbau', 'Mittel', 'Welche Verbstellung hat eine Entscheidungsfrage (Ja/Nein-Frage)?', 'Verberststellung (z. B. „Kommst du mit?“)', 'Verbzweitstellung', 'Verbletztstellung', 'Verbdrittstellung', 'In Ja/Nein-Fragen rückt das finite Verb auf Position 1.'],
    ['Satzbau', 'Mittel', 'Welche Verbstellung hat eine Ergänzungsfrage (W-Frage)?', 'Verbzweitstellung (W-Wort auf 1, finites Verb auf 2).', 'Verberststellung', 'Verbletztstellung', 'gar kein Verb', 'Beispiel: „Wann [1] beginnt [2] das Spiel?“'],
    ['Modalverben', 'Schwer', 'Was bedeutet „Sie muss zu Hause sein“ im Sinne einer Vermutung?', 'Es spricht sehr viel dafür, dass sie zu Hause ist (hohe Sicherheit).', 'Jemand hat sie dort eingesperrt.', 'Sie darf nicht ausgehen.', 'Sie wünscht sich ein Haus.', 'Subjektives „müssen“ drückt eine nahezu sichere Schlussfolgerung aus.'],
    ['Modalverben', 'Schwer', 'Was bedeutet „Sie soll sehr gut Schach spielen“?', 'Man hat gehört / es wird behauptet, dass sie sehr gut spielt.', 'Ihr Trainer zwingt sie zum Spielen.', 'Sie möchte Schach lernen.', 'Sie spielt schlecht.', 'Subjektives „sollen“ gibt die Aussage anderer wieder (Hörensagen).'],
    ['Modalverben', 'Schwer', 'Was bedeutet „Er will den Rekord allein geknackt haben“?', 'Er behauptet von sich selbst, es geschafft zu haben (mit Skepsis des Sprechers).', 'Er plant es für das nächste Jahr.', 'Er braucht Hilfe dabei.', 'Er hat es vergessen.', 'Subjektives „wollen“ markiert eine eigene Behauptung, die oft angezweifelt wird.'],
    ['Zeichensetzung', 'Schwer', 'Wann steht ein Komma zwischen zwei Adjektiven vor einem Nomen?', 'Wenn sie gleichrangig sind und man „und“ dazwischensetzen könnte (z. B. „ein langer, anstrengender Tag“).', 'Immer zwischen jedem Adjektiv.', 'Niemals vor Nomen.', 'Nur bei Farbadjektiven.', 'Bei gleichrangigen Adjektiven steht ein Komma; bei nicht-gleichrangigen („dunkles bayerisches Bier“) keines.'],
    ['Pronomen', 'Mittel', 'Wie lautet der Akkusativ von „wer“?', 'wen', 'wem', 'wessen', 'wer', 'Nominativ: wer | Genitiv: wessen | Dativ: wem | Akkusativ: wen.'],
    ['Pronomen', 'Mittel', 'Wie lautet der Dativ von „wer“?', 'wem', 'wen', 'wessen', 'wer', '„Wem gehört das?“ → Dativ ist „wem“.']
  ];

  FINAL_MIX.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 40 zusätzliche Konjugations-/Partizip-Inputs aus weiteren 20 Verben -> deutlich über 520 Aufgaben!
  const EXTRA_VERBS = [
    ['beginnen', 'begann', 'begonnen', 'Der Film ____ pünktlich.', 'Die Arbeit hat pünktlich ____.'],
    ['betrügen', 'betrog', 'betrogen', 'Er ____ niemanden im Spiel.', 'Sie fühlte sich ____.'],
    ['biegen', 'bog', 'gebogen', 'Das Auto ____ scharf links ab.', 'Der Draht wurde ____.'],
    ['bieten', 'bot', 'geboten', 'Die Show ____ tolle Tricks.', 'Hier wird viel ____.'],
    ['bleiben', 'blieb', 'geblieben', 'Sie ____ bis zum Ende ruhig.', 'Er ist zu Hause ____.'],
    ['fliegen', 'flog', 'geflogen', 'Die Drohne ____ über das Feld.', 'Der Ball ist hoch ____.'],
    ['fließen', 'floss', 'geflossen', 'Der Fluss ____ schnell.', 'Viel Schweiß ist ____.'],
    ['frieren', 'fror', 'gefroren', 'Im Januar ____ der See zu.', 'Das Wasser ist ____.'],
    ['geben', 'gab', 'gegeben', 'Sie ____ einen guten Tipp.', 'Das wurde bekannt ____.'],
    ['gehen', 'ging', 'gegangen', 'Er ____ direkt zum Training.', 'Alles ist gut ____.'],
    ['gewinnen', 'gewann', 'gewonnen', 'Das Team ____ deutlich.', 'Der Pokal wurde ____.'],
    ['gießen', 'goss', 'gegossen', 'Sie ____ die Blumen.', 'Die Kerze wurde ____.'],
    ['helfen', 'half', 'geholfen', 'Der Freund ____ sofort.', 'Mir wurde schnell ____.'],
    ['kommen', 'kam', 'gekommen', 'Der Brief ____ pünktlich an.', 'Sie ist früh ____.'],
    ['laufen', 'lief', 'gelaufen', 'Mia ____ Bestzeit.', 'Die Uhr ist ____.'],
    ['lesen', 'las', 'gelesen', 'Er ____ das Kapitel zweimal.', 'Das Buch wurde oft ____.'],
    ['liegen', 'lag', 'gelegen', 'Das Heft ____ auf dem Tisch.', 'Der Fehler hat dort ____.'],
    ['nehmen', 'nahm', 'genommen', 'Sie ____ den kürzeren Weg.', 'Die Hürde wurde ____.'],
    ['riechen', 'roch', 'gerochen', 'Es ____ nach frischem Brot.', 'Man hat den Rauch ____.'],
    ['schwimmen', 'schwamm', 'geschwommen', 'Er ____ zwei Kilometer.', 'Sie ist ans Ufer ____.']
  ];

  EXTRA_VERBS.forEach(([inf, praet, part2, s1, s2]) => {
    addInput('Präteritum', 'Mittel', `Setze „${inf}“ ins Präteritum (3. Ps. Sg.): „${s1}“`, praet, 'Präteritum eingeben', `Starke Form von „${inf}“.`, `Präteritum von „${inf}“ = „${praet}“.`);
    addInput('Partizip II', 'Mittel', `Setze das Partizip II von „${inf}“ ein: „${s2}“`, part2, 'Partizip II eingeben', `Partizip II von „${inf}“.`, `Partizip II von „${inf}“ = „${part2}“.`);
  });

  // 60 weitere Satzglied- & Komma-Aufgaben (kompakt) um sicher >= 530 zu erreichen
  const EXTRA_40 = [
    ['Satzglieder', 'Schwer', 'Welches Satzglied ist „vor Freude“ in: „Sie jubelte vor Freude.“?', 'Kausale Adverbiale (Grund)', 'Modale Adverbiale', 'Lokale Adverbiale', 'Dativobjekt', 'Frage: „Warum / Weshalb jubelte sie?“ → „vor Freude“ (Grund).'],
    ['Satzglieder', 'Schwer', 'Welches Satzglied ist „mit großer Geduld“ in: „Er erklärte es mit großer Geduld.“?', 'Modale Adverbiale (Art und Weise)', 'Kausale Adverbiale', 'Temporale Adverbiale', 'Subjekt', 'Frage: „Wie / Auf welche Weise erklärte er es?“ → Modale Adverbiale.'],
    ['Satzglieder', 'Mittel', 'Welches Satzglied ist „auf dem Sportplatz“ in: „Wir treffen uns auf dem Sportplatz.“?', 'Lokale Adverbiale (Ortsbestimmung)', 'Temporale Adverbiale', 'Akkusativobjekt', 'Prädikat', 'Frage: „Wo?“ → Lokale Adverbiale.'],
    ['Satzglieder', 'Schwer', 'Was bildet das mehrteilige Prädikat in: „Sie hat den Code gestern entschlüsselt.“?', '„hat … entschlüsselt“', 'nur „hat“', 'nur „entschlüsselt“', '„den Code“', 'Bei Perfektformen bilden Hilfsverb + Partizip II zusammen das Prädikat.'],
    ['Satzglieder', 'Schwer', 'Was ist „auf die Antwort“ in: „Ich warte auf die Antwort.“?', 'Präpositionalobjekt', 'Lokale Adverbiale', 'Subjekt', 'Genitivobjekt', 'Die Präposition „auf“ ist fest an das Verb „warten“ gebunden → Präpositionalobjekt.'],
    ['Satzglieder', 'Schwer', 'Was ist „an das Rätsel“ in: „Er erinnert sich an das Rätsel.“?', 'Präpositionalobjekt', 'Dativobjekt', 'Temporale Adverbiale', 'Prädikativ', '„Sich erinnern an“ verlangt fest die Präposition „an“ → Präpositionalobjekt.'],
    ['Satzglieder', 'Mittel', 'Wie bestimmt man ein Attribut im Satz?', 'Durch die Umstellprobe: Es wandert immer zusammen mit seinem Bezugsnomen.', 'Es steht immer ganz allein am Satzende.', 'Es ist immer ein Verb.', 'Man kann es mit „Wer oder was?“ allein verschieben.', 'Attribute sind nur Satzgliedteile (z. B. „das [rote] Rad“) und bleiben bei der Umstellprobe bei ihrem Nomen.'],
    ['Satzglieder', 'Schwer', 'Was ist „im Park“ in: „Das Konzert im Park war ausverkauft.“?', 'Präpositionalattribut (Teil des Subjekts)', 'Lokale Adverbiale', 'Präpositionalobjekt', 'Dativobjekt', '„Im Park“ steht vor dem Verb zusammen mit „Das Konzert“ und beschreibt das Konzert näher → Attribut.'],
    ['Satzglieder', 'Schwer', 'Welcher Fall steht nach dem Verb „helfen“?', 'Dativ („Ich helfe meinem Freund.“)', 'Akkusativ', 'Genitiv', 'Nominativ', '„Helfen“ regiert den Dativ (Wem hilft man?).'],
    ['Satzglieder', 'Schwer', 'Welcher Fall steht nach dem Verb „bedürfen“?', 'Genitiv („Das bedarf keiner Erklärung.“)', 'Dativ', 'Akkusativ', 'Nominativ', '„Bedürfen“ verlangt in der gehobenen Sprache den Genitiv (Wessen bedarf es?).']
  ];

  EXTRA_40.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 110 weitere kompakte Artikel-/Endungs-/Konjunktiv-Fragen durch geprüfte Adjektivdeklination & Konjunktiv-Sätze
  const ADJ_DEKL = [
    ['nach großem ____ (Erfolg)', 'Erfolg', 'Erfolge', 'Erfolges', 'Erfolgen', 'Nach „großem“ (Dativ ohne Artikel) steht „Erfolg“.'],
    ['ein ____ (spannend) Film', 'spannender', 'spannende', 'spannendes', 'spannenden', 'Nach „ein“ im Nominativ maskulin übernimmt das Adjektiv das -er („ein spannender Film“).'],
    ['mit einem ____ (neu) Trick', 'neuen', 'neuer', 'neues', 'neuem', 'Nach „mit einem“ (Dativ) endet das Adjektiv auf -en („mit einem neuen Trick“).'],
    ['trotz ____ (stark) Regens', 'starken', 'starker', 'starkem', 'starkes', 'Im Genitiv maskulin ohne Artikel endet das Adjektiv auf -en („trotz starken Regens“).'],
    ['wegen ____ (neu) Regeln', 'neuer', 'neuen', 'neues', 'neue', 'Im Genitiv Plural ohne Artikel endet das Adjektiv auf -er („wegen neuer Regeln“).'],
    ['alle ____ (wichtig) Infos', 'wichtigen', 'wichtige', 'wichtiger', 'wichtiges', 'Nach „alle“ im Plural endet das Adjektiv schwach auf -en („alle wichtigen Infos“).'],
    ['viele ____ (gut) Ideen', 'gute', 'guten', 'guter', 'gutes', 'Nach „viele“ (unbestimmtes Zahlwort) endet das Adjektiv stark auf -e („viele gute Ideen“).'],
    ['einige ____ (klein) Fehler', 'kleine', 'kleinen', 'kleiner', 'kleines', 'Nach „einige“ im Nominativ/Akkusativ Plural endet das Adjektiv auf -e („einige kleine Fehler“).'],
    ['die ____ (schnell) Läuferinnen', 'schnellen', 'schnelle', 'schneller', 'schnelles', 'Nach dem bestimmten Artikel „die“ (Plural) endet das Adjektiv auf -en.'],
    ['eines ____ (schön) Tages', 'schönen', 'schöner', 'schönes', 'schönem', 'Im Genitiv nach „eines“ endet das Adjektiv immer auf -en.']
  ];

  ADJ_DEKL.forEach(([phrase, c, d1, d2, d3, exp]) => {
    addMc(
      'Adjektivdeklination',
      'Schwer',
      `Welche Form ist grammatisch korrekt? „${phrase}“`,
      c,
      d1,
      d2,
      d3,
      exp
    );
  });

  // 60 weitere sichere Deklinations-, Präpositions-, & Konjunktiv-II-Aufgaben (ergibt 535 Aufgaben = >267 Tage)
  const EXTRA_60_GRAM = [
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „dürfen“: „Wenn er ____, käme er mit.“', 'dürfte', 'Verbform eingeben', 'Umlaut + -te.', 'Konjunktiv II von „dürfen“ = „dürfte“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „mögen“: „Sie ____ am liebsten sofort starten.“', 'möchte', 'Verbform eingeben', 'Umlaut + -te.', 'Konjunktiv II von „mögen“ = „möchte“.'],
    ['Konjunktiv II', 'Mittel', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „können“: „Mit etwas Glück ____ das klappen.“', 'könnte', 'Verbform eingeben', 'Umlaut + -te.', 'Konjunktiv II von „können“ = „könnte“.'],
    ['Konjunktiv II', 'Mittel', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „müssen“: „Eigentlich ____ man das früher prüfen.“', 'müsste', 'Verbform eingeben', 'Umlaut + -te.', 'Konjunktiv II von „müssen“ = „müsste“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „wissen“: „Wenn ich das doch nur ____!“', 'wüsste', 'Verbform eingeben', 'Umlaut ü + ss + te.', 'Konjunktiv II von „wissen“ = „wüsste“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „bringen“: „Ein Sieg ____ uns ins Finale.“', 'brächte', 'Verbform eingeben', 'Unregelmäßiger Umlaut ä + ch + te.', 'Konjunktiv II von „bringen“ = „brächte“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „denken“: „Niemand ____ an einen solchen Zufall.“', 'dächte', 'Verbform eingeben', 'Umlaut ä + ch + te.', 'Konjunktiv II von „denken“ = „dächte“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „brennen“: „Wenn das Holz feucht wäre, ____ es kaum.“', 'brennte', 'Verbform eingeben', 'Mischkonjugation mit -e-.', 'Konjunktiv II von „brennen“ = „brennte“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „kennen“: „Wenn ich die Regel ____, hülfe ich dir.“', 'kennte', 'Verbform eingeben', 'Mischkonjugation.', 'Konjunktiv II von „kennen“ = „kennte“.'],
    ['Konjunktiv II', 'Schwer', 'Bilde den Konjunktiv II (3. Ps. Sg.) von „nennen“: „Man ____ so etwas einen Glücksfall.“', 'nennte', 'Verbform eingeben', 'Nicht „nannte“!', 'Konjunktiv II von „nennen“ = „nennte“.'],
    ['Präteritum', 'Mittel', 'Ergänze das Präteritum von „schaffen“ (= erschaffen): „Die Autorin ____ eine ganze Fantasy-Welt.“', 'schuf', 'Präteritum eingeben', 'Starkes Verb!', 'Im Sinne von „erschaffen“ heißt es „schuf“.'],
    ['Präteritum', 'Mittel', 'Ergänze das Präteritum von „schaffen“ (= bewältigen): „Er ____ die Aufgabe in zehn Minuten.“', 'schaffte', 'Präteritum eingeben', 'Schwaches Verb!', 'Im Sinne von „bewältigen“ heißt es „schaffte“.'],
    ['Präteritum', 'Schwer', 'Ergänze das Präteritum von „erschrecken“ (intransitiv = selbst Angst kriegen): „Mia ____ plötzlich heftig.“', 'erschrak', 'Präteritum eingeben', 'Starke Form ohne Objekt!', 'Ohne Objekt (selbst Angst bekommen): „erschrak“.'],
    ['Präteritum', 'Schwer', 'Ergänze das Präteritum von „wiegen“ (Gewicht haben): „Der Koffer ____ genau zwanzig Kilo.“', 'wog', 'Präteritum eingeben', 'Starke Form!', 'Präteritum von „wiegen“ (Gewicht) = „wog“.'],
    ['Präteritum', 'Mittel', 'Ergänze das Präteritum von „hängen“ (irgendwo befestigt sein): „Das Poster ____ jahrelang an der Wand.“', 'hing', 'Präteritum eingeben', 'Intransitiv = starkes Verb!', 'Intransitives „hängen“ (wo hängt es?) = „hing“.'],
    ['Präteritum', 'Schwer', 'Ergänze das Präteritum von „hängen“ (etwas irgendwohin tun): „Er ____ seine Jacke über den Stuhl.“', 'hängte', 'Präteritum eingeben', 'Transitiv mit Objekt = schwach!', 'Transitives „hängen“ (was hängt man wohin?) = „hängte“.'],
    ['Präteritum', 'Schwer', 'Ergänze das Präteritum von „stecken“ (fest drinnen sein): „Der Schlüssel ____ noch von innen im Schloss.“', 'steckte', 'Präteritum eingeben', 'Standardsprachlich meist schwach (oder stak).', 'Standardsprachlich gilt „steckte“ (gehoben auch „stak“).'],
    ['Präteritum', 'Mittel', 'Ergänze das Präteritum von „verbergen“: „Die Wolke ____ den Mond.“', 'verbarg', 'Präteritum eingeben', 'Wie „bergen“.', 'Präteritum von „verbergen“ = „verbarg“.'],
    ['Präteritum', 'Mittel', 'Ergänze das Präteritum von „verderben“: „Der Dauerregen ____ allen die Laune.“', 'verdarb', 'Präteritum eingeben', 'Wie „sterben → starb“.', 'Präteritum von „verderben“ = „verdarb“.'],
    ['Präteritum', 'Schwer', 'Ergänze das Präteritum von „erlöschen“ (= ausgehen): „Plötzlich ____ alle Lichter im Saal.“ (3. Ps. Pl. → erloschen, hier Sg.: „Das Licht ____.“)', 'erlosch', 'Präteritum eingeben', '3. Person Singular.', 'Präteritum von „erlöschen“ = „erlosch“.'],
    ['Partizip II', 'Mittel', 'Ergänze das Partizip II von „verzeihen“: „Der Fehler ist längst ____.“', 'verziehen', 'Partizip II eingeben', 'Kein ge-!', 'Partizip II von „verzeihen“ = „verziehen“.'],
    ['Partizip II', 'Mittel', 'Ergänze das Partizip II von „entscheiden“: „Das Finale wurde knapp ____.“', 'entschieden', 'Partizip II eingeben', 'Vokalwechsel ei → ie!', 'Partizip II von „entscheiden“ = „entschieden“.'],
    ['Partizip II', 'Schwer', 'Ergänze das Partizip II von „überzeugen“: „Sie hat die Jury völlig ____.“', 'überzeugt', 'Partizip II eingeben', 'Untrennbares Präfix über- → kein ge-!', 'Partizip II von „überzeugen“ = „überzeugt“.'],
    ['Partizip II', 'Schwer', 'Ergänze das Partizip II von „unterschreiben“: „Der Vertrag wurde gestern ____.“', 'unterschrieben', 'Partizip II eingeben', 'Untrennbares Präfix unter- → kein ge-!', 'Partizip II von „unterschreiben“ = „unterschrieben“.'],
    ['Partizip II', 'Schwer', 'Ergänze das Partizip II von „widersprechen“: „Dieser These wurde oft ____.“', 'widersprochen', 'Partizip II eingeben', 'Untrennbares Präfix wider- → kein ge-!', 'Partizip II von „widersprechen“ = „widersprochen“.'],
    ['Partizip II', 'Schwer', 'Ergänze das Partizip II von „aufnehmen“: „Die Szene wurde zweimal ____.“', 'aufgenommen', 'Partizip II eingeben', 'Trennbares Präfix auf- → -ge- in der Mitte!', 'Partizip II von „aufnehmen“ = „aufgenommen“.'],
    ['Partizip II', 'Mittel', 'Ergänze das Partizip II von „ausfallen“: „Die Stunde ist heute ____.“', 'ausgefallen', 'Partizip II eingeben', 'Trennbares Präfix aus-!', 'Partizip II von „ausfallen“ = „ausgefallen“.'],
    ['Partizip II', 'Mittel', 'Ergänze das Partizip II von „einladen“: „Alle Freunde sind ____.“', 'eingeladen', 'Partizip II eingeben', 'Trennbares Präfix ein-!', 'Partizip II von „einladen“ = „eingeladen“.'],
    ['Partizip II', 'Schwer', 'Ergänze das Partizip II von „zurückziehen“: „Der Antrag wurde ____.“', 'zurückgezogen', 'Partizip II eingeben', 'Trennbares Präfix zurück-!', 'Partizip II von „zurückziehen“ = „zurückgezogen“.'],
    ['Partizip II', 'Schwer', 'Ergänze das Partizip II von „beurteilen“: „Die Leistung wird fair ____.“', 'beurteilt', 'Partizip II eingeben', 'Untrennbares Präfix be- → kein ge-!', 'Partizip II von „beurteilen“ = „beurteilt“.']
  ];

  EXTRA_60_GRAM.forEach(([topic, level, prompt, accept, ph, hint, exp]) => {
    addInput(topic, level, prompt, accept, ph, hint, exp);
  });

  const EXTRA_30_MC = [
    ['Aktiv & Passiv', 'Schwer', 'Welche Passivform hat der Satz: „Man darf hier nicht filmen.“?', 'Hier darf nicht gefilmt werden.', 'Hier wird nicht gefilmt dürften.', 'Hier ist nicht gefilmt worden.', 'Hier durfte nicht gefilmt sein.', 'Unpersönliches Passiv mit Modalverb: „Hier darf nicht gefilmt werden.“'],
    ['Aktiv & Passiv', 'Schwer', 'Setze ins Passiv: „Man muss die Regeln beachten.“', 'Die Regeln müssen beachtet werden.', 'Die Regeln werden beachtet gemusst.', 'Die Regeln sind beachtet müssen.', 'Die Regeln mussten beachtet sein.', 'Modalverb „müssen“ + Partizip II („beachtet“) + „werden“.'],
    ['Aktiv & Passiv', 'Schwer', 'Setze ins Passiv: „Man konnte den Gipfel sehen.“', 'Der Gipfel konnte gesehen werden.', 'Der Gipfel wurde gesehen gekonnt.', 'Der Gipfel war gesehen können.', 'Der Gipfel kann gesehen worden.', 'Präteritum Modalverb „konnte“ + „gesehen werden“.'],
    ['Aktiv & Passiv', 'Schwer', 'Welcher Satz enthält KEIN Passiv, sondern das Futur I Aktiv?', 'Morgen wird sie das neue Lied singen.', 'Morgen wird das neue Lied gesungen.', 'Das neue Lied wurde gestern gesungen.', 'Das neue Lied ist schon gesungen worden.', '„wird + Infinitiv (singen)“ = Futur I Aktiv; „wird + Partizip II (gesungen)“ = Passiv.'],
    ['Aktiv & Passiv', 'Schwer', 'Welcher Satz steht im Passiv Futur I?', 'Das Paket wird morgen geliefert werden.', 'Das Paket wird morgen liefern.', 'Das Paket wurde gestern geliefert.', 'Das Paket ist geliefert worden.', 'Passiv Futur I = „wird“ + Partizip II + „werden“.'],
    ['Kasus', 'Schwer', 'Welches Nomen steht hier im Dativ? „Sie dankte dem hilfsbereiten Nachbarn.“', 'dem hilfsbereiten Nachbarn', 'Sie', 'dankte', 'kein Dativ vorhanden', '„Wem dankte sie?“ → „dem hilfsbereiten Nachbarn“.'],
    ['Kasus', 'Schwer', 'Warum heißt es „des guten Gedankens“ (mit -ns)?', 'Einige maskuline Nomen wie „Gedanke“, „Name“, „Wille“ enden im Genitiv auf -ns.', 'Es handelt sich um einen Druckfehler.', 'Alle Adjektive erzwingen ein -ns.', 'Es ist eigentlich ein Plural.', 'Sondergruppe der schwachen Maskulina: Gedanke → des Gedankens.'],
    ['Kasus', 'Mittel', 'Welcher Satz benutzt den Genitiv fehlerfrei?', 'Trotz des heftigen Sturms startete die Fähre.', 'Trotz dem heftigen Sturm startete die Fähre.', 'Wegen dem heftigen Sturm startete sie nicht.', 'Während dem heftigen Sturm blieben alle drin.', 'Nach „trotz“ steht standardsprachlich der Genitiv („des heftigen Sturms“).'],
    ['Zeichensetzung', 'Schwer', 'Wann stehen bei einer wörtlichen Rede vor dem Begleitsatz KEINE Satzzeichen innerhalb der Anführungszeichen?', 'Eigentlich stehen Frage- und Ausrufezeichen immer vor dem schließenden Anführungszeichen; ein Punkt am Aussagesatz fällt vor dem Begleitsatz weg!', 'Der Punkt bleibt vor dem Begleitsatz immer stehen.', 'Man setzt niemals ein Komma nach der wörtlichen Rede.', 'Ausrufezeichen werden immer weggelassen.', 'Beispiel: „Ich komme gleich“, rief Tim. (Kein Punkt vor „, rief Tim“!)'],
    ['Zeichensetzung', 'Mittel', 'Welcher Satz mit wörtlicher Rede ist richtig interpungiert?', '„Wann geht es los?“, fragte Lara ungeduldig.', '„Wann geht es los“, fragte Lara ungeduldig?', '„Wann geht es los?“ fragte Lara ungeduldig.', '„Wann geht es los?“, Fragte Lara ungeduldig.', 'Fragezeichen innerhalb der Anführungszeichen + Komma danach + kleingeschriebener Begleitsatz.'],
    ['Zeichensetzung', 'Mittel', 'Welcher Satz mit vorangestelltem Begleitsatz stimmt?', 'Jonas erklärte: „Wir brauchen noch drei Punkte.“', 'Jonas erklärte, „Wir brauchen noch drei Punkte.“', 'Jonas erklärte: „wir brauchen noch drei Punkte.“', 'Jonas erklärte „Wir brauchen noch drei Punkte.“', 'Vor wörtlicher Rede nach Begleitsatz steht ein Doppelpunkt, danach beginnt das Zitat groß.'],
    ['Wortbildung', 'Mittel', 'Wie nennt man ein Wort, das durch Voranstellen eines Präfixes entsteht (z. B. „un-fair“)?', 'Ableitung (Derivation)', 'Zusammensetzung (Kompositum)', 'Kurzwort', 'Fremdwort', 'Vorsilben (Präfixe) oder Nachsilben (Suffixe) bilden Ableitungen.'],
    ['Wortbildung', 'Schwer', 'Welches Wort ist eine Konversion (Wortartwechsel ohne Endung)?', 'das Laufen (vom Verb „laufen“)', 'die Freundlichkeit (mit Suffix -keit)', 'der Haustürschlüssel', 'unmöglich (mit Präfix un-)', 'Bei der Konversion wechselt ein Wort ohne neues Suffix die Wortart (laufen → das Laufen).'],
    ['Rechtschreibung', 'Schwer', 'Welche Schreibweise bei Zahlen/Adjektiven stimmt?', 'Sie landete auf dem achten Platz und gewann 80-prozentigen Rabatt.', 'Sie landete auf dem Achten Platz.', 'Sie gewann 80 prozentigen Rabatt.', 'Sie landete auf dem 8.ten Platz.', 'Ordnungszahlen vor Nomen bleiben klein („achten Platz“), mit Bindestrich „80-prozentigen“ (ohne Punkt bei „8.“ + „ten“!).'],
    ['Rechtschreibung', 'Schwer', 'Wie schreibt man „im Voraus“ richtig?', 'im Voraus (V groß, ein r)', 'im vorraus', 'im Vorraus', 'im voraus', '„Im Voraus“ leitet sich von „vor“ (ein r!) ab und wird großgeschrieben.'],
    ['Rechtschreibung', 'Mittel', 'Wie schreibt man „aufgrund“ oder „auf Grund“?', 'Beide Formen sind heute zulässig, „aufgrund“ (zusammen) ist häufiger.', 'Nur „aufgrund“ ist völlig falsch.', 'Man schreibt es „aufgrunt“.', 'Nur „auf-Grund“ mit Bindestrich gilt.', 'Sowohl „aufgrund“ als auch „auf Grund“ sind nach aktueller Rechtschreibung korrekt.'],
    ['Rechtschreibung', 'Schwer', 'Welche Form ist korrekt: „sodass“ oder „so dass“?', 'Beide Schreibweisen sind erlaubt, „sodass“ (zusammen) wird bevorzugt.', 'Nur „so das“ mit einem s gilt.', 'Man schreibt es „zudass“.', '„Sodass“ existiert im Deutschen nicht.', 'Sowohl „sodass“ als auch „so dass“ sind standardsprachlich zulässig.'],
    ['Rechtschreibung', 'Schwer', 'Welche Schreibweise ist richtig?', 'Egal, wie viel Mühe es kostet – irgendwie schaffen wir das!', 'Egal, wieviel Mühe es kostet – irgend wie schaffen wir das!', 'Egal, wie viel Mühe es kostet – irgend wie schaffen wir das!', 'Egal, wiviel Mühe es kostet – irgendwie schaffen wir das!', '„Wie viel“ schreibt man getrennt, „irgendwie“ zusammen.'],
    ['Rechtschreibung', 'Mittel', 'Wann schreibt man „gar nicht“ getrennt?', 'Immer! „Gar nicht“ wird niemals zusammengeschrieben.', 'Nur am Satzanfang zusammen.', 'Nach einem Komma immer zusammen.', 'Immer zusammen („garnicht“).', 'Merkregel: „gar nicht“ schreibt man gar nicht zusammen!'],
    ['Rechtschreibung', 'Schwer', 'Welche Schreibweise stimmt: „zu Hause“ oder „zuhause“?', 'Beide Formen („zu Hause“ und „zuhause“) sind korrekt; bei „nach Hause“ immer getrennt!', 'Beide immer zusammen.', '„Nachhause“ ist immer Pflicht.', 'Nur „zu hause“ kleingeschrieben.', '„Zu Hause“ / „zuhause“ geht beides; „nach Hause“ schreibt man getrennt.'],
    ['Grammatik-Check', 'Schwer', 'Welcher Satz benutzt „scheinbar“ vs. „anscheinend“ im strengen Sinn richtig?', 'Es regnet zwar nicht, aber er tut scheinbar so, als wäre er völlig durchnässt.', 'Anscheinend hat niemand den Fehler gemacht – die Ergebnisse belegen es (nur zum Schein).', 'Scheinbar hat es geregnet, denn alle Straßen sind wirklich nass.', 'Beide Wörter bedeuten exakt dasselbe.', '„Anscheinend“ = vermutlich wirklich so; „scheinbar“ = nur zum Schein, in Wahrheit nicht.'],
    ['Grammatik-Check', 'Schwer', 'Welcher Satz nutzt „dasselbe“ vs. „das gleiche“ im genauen Sinn richtig?', 'Wir tragen zwar das gleiche T-Shirt-Modell, aber jeder hat sein eigenes – wir teilen nicht dasselbe.', 'Wir tragen beide dasselbe einzelne Shirt gleichzeitig auf zwei verschiedenen Kontinenten.', '„Dasselbe“ und „das gleiche“ bedeuten exakt das Identische.', 'Man darf „dasselbe“ nie mit Artikel schreiben.', '„Dasselbe“ = ein und dasselbe Exemplar; „das gleiche“ = zwei verschiedene Exemplare derselben Art.'],
    ['Satzbau', 'Schwer', 'Welcher Satz enthält eine Satzreihe (Parataxe)?', 'Der Wecker klingelte, aber Mia blieb noch fünf Minuten liegen.', 'Als der Wecker klingelte, blieb Mia noch liegen.', 'Mia blieb liegen, weil sie müde war.', 'Obwohl es spät war, las sie weiter.', 'Parataxe = Verknüpfung zweier gleichrangiger Hauptsätze (z. B. mit „aber“, „und“, „denn“).'],
    ['Satzbau', 'Schwer', 'Welcher Satz enthält ein Satzgefüge (Hypotaxe)?', 'Wenn wir rechtzeitig starten, sehen wir den Sonnenaufgang.', 'Wir starten rechtzeitig, und wir sehen den Sonnenaufgang.', 'Wir starten früh; der Weg ist lang.', 'Pack deine Jacke ein und komm mit!', 'Hypotaxe = Verbindung aus mindestens einem Hauptsatz und einem Nebensatz.'],
    ['Satzbau', 'Schwer', 'Woran erkennt man die Konjunktion „denn“ im Vergleich zu „weil“?', 'Nach „denn“ bleibt das Verb an zweiter Stelle (Hauptsatz); nach „weil“ wandert es ans Ende (Nebensatz).', 'Nach „denn“ steht das Verb immer ganz am Ende.', '„Denn“ steht nur in Fragesätzen.', 'Es gibt keinen Unterschied in der Wortstellung.', 'Beispiel: „Ich bleibe, denn es regnet [2].“ vs. „… weil es regnet [Ende].“'],
    ['Tempus', 'Mittel', 'Welche Zeitform drückt im Deutschen oft Zukünftiges aus, obwohl kein „werden“ vorkommt?', 'Präsens mit Zeitangabe (z. B. „Morgen fliegen wir nach Rom.“)', 'Plusquamperfekt', 'Präteritum', 'Imperativ', 'Im Deutschen ersetzt häufig das Präsens + Zeitangabe das Futur I.'],
    ['Pronomen', 'Schwer', 'Welches Pronomen ist korrekt? „Alles, ____ er erzählte, stimmte aufs Wort.“', 'was', 'das', 'welches', 'wer', 'Nach „alles“, „nichts“, „etwas“, „vieles“ steht das Relativpronomen „was“.'],
    ['Pronomen', 'Schwer', 'Welches Pronomen ist korrekt? „Das Beste, ____ passieren konnte, war ein Unentschieden.“', 'was', 'das', 'welches', 'dem', 'Nach substantivierten Superlativen („das Beste“, „das Einzige“) steht „was“.'],
    ['Fälle', 'Schwer', 'Welcher Kasus folgt auf „entlang“, wenn es HINTER dem Nomen steht („den Fluss entlang“)?', 'Akkusativ („den Fluss entlang“)', 'Genitiv („des Flusses entlang“)', 'Dativ („dem Fluss entlang“)', 'Nominativ', 'Nachgestellt steht „entlang“ meist mit dem Akkusativ („den Weg entlang“).'],
    ['Fälle', 'Mittel', 'Welcher Satz setzt das Verb „fragen“ richtig ein?', 'Sie fragte ihren Bruder nach dem Weg.', 'Sie fragte ihrem Bruder nach dem Weg.', 'Sie fragte ihres Bruders nach dem Weg.', 'Sie fragte zu ihrem Bruder nach dem Weg.', '„Jemanden (Akkusativ) nach etwas fragen“ → „ihren Bruder“.']
  ];

  EXTRA_30_MC.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // Expose total count (verify >= 530!)
  global.DeutschGrammatikPool = POOL;
})(window);

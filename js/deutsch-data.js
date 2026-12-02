/**
 * LevelUp 7 · Deutsch (7. Klasse · Niveau Mittel bis Schwer)
 * Bereiche: Grammatik, Vokabular, Text (Leseverständnis)
 * Täglich 3× Grammatik + 3× Vokabular + 1× Text (3 Fragen) = 9 Aufgaben ohne direkte Wiederholung.
 */
(function (global) {
  'use strict';

  const GRAMMATIK_POOL = [
    {
      id: 'dg-1',
      type: 'mc',
      topic: 'Grammatik · Aktiv & Passiv',
      level: 'Mittel',
      prompt: 'Welcher Satz steht korrekt im Vorgangspassiv (Präteritum) des Satzes: „Die Klasse wählte gestern eine neue Sprecherin.“?',
      options: [
        'Eine neue Sprecherin wurde gestern von der Klasse gewählt.',
        'Eine neue Sprecherin war gestern von der Klasse gewählt.',
        'Eine neue Sprecherin wird gestern von der Klasse gewählt.',
        'Eine neue Sprecherin hat gestern von der Klasse gewählt.'
      ],
      answer: 0,
      explanation: 'Das Vorgangspassiv im Präteritum wird mit „wurde“ + Partizip II („gewählt“) gebildet. „War … gewählt“ wäre das Zustandspassiv.'
    },
    {
      id: 'dg-2',
      type: 'mc',
      topic: 'Grammatik · Konjunktiv II',
      level: 'Schwer',
      prompt: 'In welchem Satz ist der Konjunktiv II standardsprachlich korrekt gebildet?',
      options: [
        'Wenn ich mehr Zeit hätte, läse ich das ganze Buch heute noch.',
        'Wenn ich mehr Zeit hätte, würde ich das Buch lesen gehabt.',
        'Wenn ich mehr Zeit habe, läse ich das ganze Buch heute noch.',
        'Wenn ich mehr Zeit hätte, lieste ich das ganze Buch heute noch.'
      ],
      answer: 0,
      explanation: 'Der echte Konjunktiv II von „lesen“ (Präteritum: las) lautet „läse“ (Umlaut + -e). Im Bedingungssatz braucht auch „haben“ den Konjunktiv II („hätte“).'
    },
    {
      id: 'dg-3',
      type: 'mc',
      topic: 'Grammatik · Nebensätze',
      level: 'Schwer',
      prompt: 'Welche Art von Nebensatz liegt hier vor? „Obwohl der Akku fast leer war, schaffte Mia den Highscore.“',
      options: [
        'Konzessivsatz (Einräumung)',
        'Kausalsatz (Grund)',
        'Finalsatz (Absicht)',
        'Konditionalsatz (Bedingung)'
      ],
      answer: 0,
      explanation: 'Die Konjunktion „obwohl“ leitet einen Konzessivsatz ein: Sie nennt einen Gegengrund, der die Folge trotzdem nicht verhindert.'
    },
    {
      id: 'dg-4',
      type: 'mc',
      topic: 'Grammatik · Zeichensetzung',
      level: 'Mittel',
      prompt: 'Welcher Satz ist in Bezug auf die Kommasetzung bei Infinitivgruppen vollständig richtig?',
      options: [
        'Er versuchte, die schwierige Aufgabe ohne Taschenrechner zu lösen.',
        'Er versuchte die schwierige Aufgabe, ohne Taschenrechner zu lösen.',
        'Er versuchte, die schwierige Aufgabe, ohne Taschenrechner zu lösen.',
        'Er versuchte die schwierige Aufgabe ohne Taschenrechner, zu lösen.'
      ],
      answer: 0,
      explanation: 'Die erweiterte Infinitivgruppe „die schwierige Aufgabe ohne Taschenrechner zu lösen“ beginnt direkt nach „versuchte“, daher steht genau dort ein Komma.'
    },
    {
      id: 'dg-5',
      type: 'mc',
      topic: 'Grammatik · Kasus (Fälle)',
      level: 'Schwer',
      prompt: 'Welcher Kasus folgt nach den Präpositionen „wegen“, „trotz“ und „während“ in der Standardsprache?',
      options: ['Genitiv', 'Dativ', 'Akkusativ', 'Nominativ'],
      answer: 0,
      explanation: 'Präpositionen wie „wegen“, „trotz“, „während“ und „anstatt“ verlangen in der Standardsprache den Genitiv (z. B. „wegen des Regens“).'
    },
    {
      id: 'dg-6',
      type: 'input',
      topic: 'Grammatik · Konjunktiv I',
      level: 'Schwer',
      prompt: 'Setze das Verb in Klammern in den Konjunktiv I (indirekte Rede): „Die Trainerin betonte, das Team ____ (haben) heute überragend verteidigt.“',
      placeholder: 'Verbform eingeben',
      hint: 'Nur das fehlende Wort im Konjunktiv I (3. Person Singular) eingeben.',
      accept: ['habe'],
      explanation: 'In der indirekten Rede steht die 3. Person Singular von „haben“ im Konjunktiv I: „habe“.'
    },
    {
      id: 'dg-7',
      type: 'mc',
      topic: 'Grammatik · Satzglieder',
      level: 'Mittel',
      prompt: 'Welches Satzglied ist in diesem Satz unterstrichen? „Wegen des Unwetters fiel [das Open-Air-Konzert] aus.“',
      options: ['Subjekt', 'Akkusativobjekt', 'Dativobjekt', 'Prädikativ'],
      answer: 0,
      explanation: 'Frage: „Wer oder was fiel aus?“ → „das Open-Air-Konzert“. Das ist das Subjekt im Nominativ.'
    },
    {
      id: 'dg-8',
      type: 'mc',
      topic: 'Grammatik · Relativpronomen',
      level: 'Schwer',
      prompt: 'Welche Form passt korrekt in die Lücke? „Das ist der Podcast, _____ Folgen ich jede Woche höre.“',
      options: ['dessen', 'deren', 'dem', 'denen'],
      answer: 0,
      explanation: 'Bezugswort ist „der Podcast“ (maskulin Singular), und „Folgen“ steht im Genitiv-Zusammenhang („die Folgen des Podcasts“). Maskulin Singular Genitiv ist „dessen“.'
    },
    {
      id: 'dg-9',
      type: 'mc',
      topic: 'Grammatik · das oder dass',
      level: 'Mittel',
      prompt: 'In welchem Satz sind „das“ und „dass“ komplett richtig verwendet?',
      options: [
        'Ich hoffe, dass das neue Update das Problem endlich löst.',
        'Ich hoffe, das dass neue Update das Problem endlich löst.',
        'Ich hoffe, dass dass neue Update das Problem endlich löst.',
        'Ich hoffe, das das neue Update dass Problem endlich löst.'
      ],
      answer: 0,
      explanation: 'Nach dem Komma steht die Konjunktion „dass“ (nicht durch „dieses/welches“ ersetzbar). Vor „neue Update“ und „Problem“ stehen Artikel („das“).'
    },
    {
      id: 'dg-10',
      type: 'input',
      topic: 'Grammatik · Partizip II',
      level: 'Mittel',
      prompt: 'Bilde das Partizip II von „misslingen“ für diesen Satz: „Der erste Versuch ist leider völlig ____.“',
      placeholder: 'Partizip II eingeben',
      hint: 'Achte auf das untrennbare Präfix „miss-“ (kein „ge-“!).',
      accept: ['misslungen'],
      explanation: 'Verben mit der untrennbaren Vorsilbe „miss-“ bilden das Partizip II ohne „ge-“: „misslungen“.'
    },
    {
      id: 'dg-11',
      type: 'mc',
      topic: 'Grammatik · Adverbialsätze',
      level: 'Schwer',
      prompt: 'Welcher Satz enthält einen Finalsatz (Zweck/Absicht)?',
      options: [
        'Sie trainiert täglich, damit sie den Stadtlauf gewinnt.',
        'Sie trainiert täglich, weil sie den Stadtlauf gewinnen will.',
        'Während sie täglich trainiert, hört sie Musik.',
        'Wenn sie täglich trainiert, wird sie schneller.'
      ],
      answer: 0,
      explanation: '„Damit“ leitet einen Finalsatz ein (Wozu? Zu welchem Zweck?). „Weil“ ist kausal, „während“ temporal und „wenn“ konditional.'
    },
    {
      id: 'dg-12',
      type: 'mc',
      topic: 'Grammatik · Plusquamperfekt',
      level: 'Mittel',
      prompt: 'Welcher Satz zeigt die Vorzeitigkeit im Plusquamperfekt korrekt an?',
      options: [
        'Nachdem Jonas die Nachrichten gelesen hatte, schaltete er das Handy aus.',
        'Nachdem Jonas die Nachrichten las, schaltete er das Handy aus.',
        'Nachdem Jonas die Nachrichten gelesen hat, schaltete er das Handy aus.',
        'Nachdem Jonas die Nachrichten lesen würde, schaltete er das Handy aus.'
      ],
      answer: 0,
      explanation: 'Steht der Hauptsatz im Präteritum („schaltete“), verlangt „nachdem“ für die vorausgehende Handlung das Plusquamperfekt („gelesen hatte“).'
    },
    {
      id: 'dg-13',
      type: 'mc',
      topic: 'Grammatik · Wortarten',
      level: 'Schwer',
      prompt: 'Zu welcher Wortart gehört „trotzdem“ im Satz: „Es regnete stark; trotzdem gingen wir skaten.“?',
      options: [
        'Konjunktionaladverb',
        'Subjunktion (unterordnende Konjunktion)',
        'Präposition',
        'Modalpartikel'
      ],
      answer: 0,
      explanation: '„Trotzdem“ verbindet zwei Hauptsätze und besetzt das Vorfeld (direkt vor dem gebeugten Verb „gingen“). Deshalb ist es ein Konjunktionaladverb.'
    },
    {
      id: 'dg-14',
      type: 'input',
      topic: 'Grammatik · Präteritum starker Verben',
      level: 'Mittel',
      prompt: 'Ergänze die korrekte Präteritumform von „empfehlen“: „Der Buchhändler ____ mir diesen Thriller.“',
      placeholder: 'Präteritum eingeben',
      hint: '3. Person Singular Präteritum.',
      accept: ['empfahl'],
      explanation: '„Empfehlen“ ist ein starkes Verb: empfehlen – empfahl – empfohlen.'
    },
    {
      id: 'dg-15',
      type: 'mc',
      topic: 'Grammatik · Genitiv-Attribut',
      level: 'Mittel',
      prompt: 'In welchem Satz ist „des …“ ein Genitivattribut?',
      options: [
        'Die Batterie des Controllers ist schon wieder leer.',
        'Sie gedenkt des großen Erfolgs vom Vorjahr.',
        'Während des Films blieb es im Kino mucksmäuschenstill.',
        'Trotz des Lärms konnte er sich konzentrieren.'
      ],
      answer: 0,
      explanation: 'In „Die Batterie des Controllers“ hängt der Genitiv direkt vom Nomen „Batterie“ ab (Wessen Batterie?) und bildet zusammen mit ihm das Subjekt.'
    },
    {
      id: 'dg-16',
      type: 'mc',
      topic: 'Grammatik · Zeichensetzung',
      level: 'Schwer',
      prompt: 'Wie viele Kommas fehlen in folgendem Satz? „Als der Gong ertönte packte Leo der noch müde war seine Sachen und rannte los.“',
      options: ['3 Kommas', '2 Kommas', '4 Kommas', '1 Komma'],
      answer: 0,
      explanation: 'Richtig: „Als der Gong ertönte, packte Leo, der noch müde war, seine Sachen und rannte los.“ Vor „und“ steht bei gleichem Subjekt kein Komma → 3 Kommas.'
    },
    {
      id: 'dg-17',
      type: 'mc',
      topic: 'Grammatik · Konjunktiv I vs. II',
      level: 'Schwer',
      prompt: 'Wann weicht man in der indirekten Rede auf den Konjunktiv II aus?',
      options: [
        'Wenn der Konjunktiv I genauso aussieht wie der Indikativ Präsens (z. B. „sie gehen“).',
        'Immer dann, wenn der Satz in der Vergangenheit stattfindet.',
        'Nur bei Modalverben wie „können“ und „müssen“.',
        'Wenn man etwas besonders höflich ausdrücken möchte, aber nie in indirekter Rede.'
      ],
      answer: 0,
      explanation: 'Da „sie haben / sie gehen“ im Konjunktiv I mit dem Indikativ identisch ist, nutzt man zur Klarheit den Konjunktiv II („sie hätten / sie gingen“).'
    },
    {
      id: 'dg-18',
      type: 'input',
      topic: 'Grammatik · Passiv bilden',
      level: 'Schwer',
      prompt: 'Ergänze das fehlende Hilfsverb im Zustandspassiv: „Keine Sorge, die Dateien ____ längst gesichert.“ (Präsens)',
      placeholder: 'Hilfsverb eingeben',
      hint: 'Zustandspassiv nutzt „sein“ (nicht „werden“!).',
      accept: ['sind'],
      explanation: 'Zustandspassiv Präsens = Form von „sein“ + Partizip II → „Die Dateien sind längst gesichert.“'
    },
    {
      id: 'dg-19',
      type: 'mc',
      topic: 'Grammatik · Rechtschreibung & Nominalisierung',
      level: 'Mittel',
      prompt: 'Welcher Satz schreibt alle Nominalisierungen korrekt?',
      options: [
        'Beim Lesen fiel ihr etwas Ungewöhnliches auf.',
        'Beim lesen fiel ihr etwas ungewöhnliches auf.',
        'Beim Lesen fiel ihr etwas ungewöhnliches auf.',
        'Beim lesen fiel ihr etwas Ungewöhnliches auf.'
      ],
      answer: 0,
      explanation: '„Beim“ (= bei dem) macht „Lesen“ zum Nomen; nach „etwas“ wird das Adjektiv „Ungewöhnliches“ großgeschrieben.'
    },
    {
      id: 'dg-20',
      type: 'mc',
      topic: 'Grammatik · Modalverben',
      level: 'Mittel',
      prompt: 'Welcher Satz drückt eine Vermutung des Sprechers (subjektiver Gebrauch) aus?',
      options: [
        'Er dürfte mittlerweile am Bahnhof angekommen sein.',
        'Er darf heute Abend länger wach bleiben.',
        'Du musst dein Zimmer vor dem Training aufräumen.',
        'Wir können morgen gemeinsam für Mathe lernen.'
      ],
      answer: 0,
      explanation: '„Dürfte … angekommen sein“ bedeutet hier „wahrscheinlich ist er schon angekommen“ – das Modalverb drückt eine Vermutung aus.'
    },
    {
      id: 'dg-21',
      type: 'mc',
      topic: 'Grammatik · Komparativ & Superlativ',
      level: 'Mittel',
      prompt: 'Welcher Vergleich ist standardsprachlich korrekt?',
      options: [
        'Dieses Level ist schwieriger als das erste, aber nicht so schwer wie das Finale.',
        'Dieses Level ist schwieriger wie das erste, aber nicht so schwer als das Finale.',
        'Dieses Level ist am schwierigsten als das erste.',
        'Dieses Level ist mehr schwierig wie das erste.'
      ],
      answer: 0,
      explanation: 'Bei Ungleichheit (Komparativ) steht „als“ („schwieriger als“), bei Gleichheit im Positiv steht „so … wie“.'
    },
    {
      id: 'dg-22',
      type: 'input',
      topic: 'Grammatik · Präposition + Artikel',
      level: 'Mittel',
      prompt: 'Ergänze den korrekten Artikel: „Trotz ____ starken Gegenwinds erreichte sie die Ziellinie.“',
      placeholder: 'Artikel eingeben',
      hint: 'Genitiv maskulin Singular.',
      accept: ['des'],
      explanation: '„Trotz“ verlangt den Genitiv: „des starken Gegenwinds“.'
    },
    {
      id: 'dg-23',
      type: 'mc',
      topic: 'Grammatik · Subjektsatz',
      level: 'Schwer',
      prompt: 'Welche Funktion hat der Nebensatz in: „Dass du so schnell geantwortet hast, freut mich sehr.“?',
      options: ['Subjektsatz', 'Objektsatz', 'Kausalsatz', 'Relativsatz'],
      answer: 0,
      explanation: 'Frage: „Wer oder was freut mich sehr?“ → „Dass du so schnell geantwortet hast“. Der Nebensatz ersetzt das Subjekt.'
    },
    {
      id: 'dg-24',
      type: 'mc',
      topic: 'Grammatik · Getrennt- & Zusammenschreibung',
      level: 'Schwer',
      prompt: 'Welche Schreibweise ist richtig?',
      options: [
        'Man sollte beim Lernen nicht fernsehen und gleichzeitig kennenlernen, wie man sich fokussiert.',
        'Man sollte beim Lernen nicht fern sehen und gleichzeitig kennen lernen, wie man sich fokussiert.',
        'Man sollte beim Lernen nicht fernsehen und gleichzeitig kennen lernen, wie man sich fokussiert.',
        'Man sollte beim Lernen nicht fern sehen und gleichzeitig kennenlernen, wie man sich fokussiert.'
      ],
      answer: 0,
      explanation: 'Sowohl „fernsehen“ als auch „kennenlernen“ werden im Infinitiv nach der geltenden Rechtschreibung zusammengeschrieben.'
    }
  ];

  const VOKABULAR_POOL = [
    {
      id: 'dv-1',
      type: 'mc',
      topic: 'Vokabular · Fremdwörter',
      level: 'Mittel',
      prompt: 'Was bedeutet das Adjektiv „ambivalent“?',
      options: [
        'zwiespältig, zwei widersprüchliche Gefühle gleichzeitig auslösend',
        'extrem ehrgeizig und zielstrebig',
        'völlig eindeutig und ohne jeden Zweifel',
        'sehr schnelllebig und modern'
      ],
      answer: 0,
      explanation: '„Ambivalent“ (von lat. ambo = beide) bedeutet zwiespältig oder mehrdeutig.'
    },
    {
      id: 'dv-2',
      type: 'mc',
      topic: 'Vokabular · Synonyme',
      level: 'Mittel',
      prompt: 'Welches Wort ist ein passendes Synonym für „akribisch“?',
      options: ['äußerst sorgfältig und genau', 'oberflächlich', 'impulsiv', 'geheimnisvoll'],
      answer: 0,
      explanation: 'Wer „akribisch“ arbeitet, geht bis ins kleinste Detail extrem sorgfältig vor.'
    },
    {
      id: 'dv-3',
      type: 'mc',
      topic: 'Vokabular · Fachbegriffe',
      level: 'Schwer',
      prompt: 'Was versteht man unter einem „Plagiat“?',
      options: [
        'die unrechtmäßige Übernahme fremder Texte oder Ideen als eigene Leistung',
        'eine besonders gelungene Zusammenfassung eines Sachtexts',
        'ein großes Werbeplakat in der Innenstadt',
        'eine schriftliche Entschuldigung bei der Schulleitung'
      ],
      answer: 0,
      explanation: 'Ein Plagiat ist geistiger Diebstahl: Man gibt fremde Werke ohne Quellenangabe als eigene aus.'
    },
    {
      id: 'dv-4',
      type: 'mc',
      topic: 'Vokabular · Redewendungen',
      level: 'Mittel',
      prompt: 'Was bedeutet die Redewendung „etwas auf die lange Bank schieben“?',
      options: [
        'eine unangenehme Aufgabe immer wieder aufschieben',
        'jemandem heimlich eine Falle stellen',
        'einen langen Spaziergang zur Entspannung machen',
        'Geld besonders sparsam anlegen'
      ],
      answer: 0,
      explanation: 'Früher lagen unerledigte Akten auf langen Holzbänken im Gericht – daher bedeutet es „aufschieben / verzögern“.'
    },
    {
      id: 'dv-5',
      type: 'mc',
      topic: 'Vokabular · Antonyme',
      level: 'Schwer',
      prompt: 'Welches Wort ist das genaue Gegenteil (Antonym) von „ephemer“ (flüchtig, kurzlebig)?',
      options: ['dauerhaft', 'fragil', 'spontan', 'nebensächlich'],
      answer: 0,
      explanation: '„Ephemer“ bedeutet vergänglich / kurzlebig. Das Gegenteil ist „dauerhaft“ bzw. „beständig“.'
    },
    {
      id: 'dv-6',
      type: 'input',
      topic: 'Vokabular · Wortfamilie',
      level: 'Mittel',
      prompt: 'Welches Nomen gehört zur selben Wortfamilie wie „verantwortlich“ und beginnt mit V?',
      placeholder: 'Nomen eingeben',
      hint: 'Großschreibung oder Kleinschreibung ist egal, Hauptsache richtig geschrieben.',
      accept: ['verantwortung'],
      explanation: 'Zu „verantwortlich“ gehören das Verb „verantworten“ und das Nomen „Verantwortung“.'
    },
    {
      id: 'dv-7',
      type: 'mc',
      topic: 'Vokabular · Präzise Verben',
      level: 'Mittel',
      prompt: 'Welches Verb ersetzt „sagen“ am treffendsten, wenn jemand einen Vorwurf entschieden zurückweist?',
      options: ['dementieren', 'flüstern', 'einräumen', 'mutmaßen'],
      answer: 0,
      explanation: '„Dementieren“ bedeutet, eine Behauptung oder ein Gerücht öffentlich als falsch zurückzuweisen.'
    },
    {
      id: 'dv-8',
      type: 'mc',
      topic: 'Vokabular · Fremdwörter',
      level: 'Schwer',
      prompt: 'Was bedeutet „pragmatisch“ handeln?',
      options: [
        'sachlich und lösungsorientiert an der Praxis ausgerichtet',
        'rein nach Bauchgefühl und ohne Plan',
        'übertrieben dramatisch und emotional',
        'streng nach veralteten Regeln ohne Ausnahmen'
      ],
      answer: 0,
      explanation: 'Eine pragmatische Person sucht keine Perfektion in der Theorie, sondern praktische Lösungen, die funktionieren.'
    },
    {
      id: 'dv-9',
      type: 'mc',
      topic: 'Vokabular · Kontext',
      level: 'Mittel',
      prompt: 'Welches Wort passt sinnvoll in die Lücke? „Die Aussage des Zeugen war so ____, dass sich niemand sicher war, was passiert war.“',
      options: ['vage', 'eindeutig', 'präzise', 'unwiderlegbar'],
      answer: 0,
      explanation: '„Vage“ bedeutet unbestimmt, ungenau oder verschwommen.'
    },
    {
      id: 'dv-10',
      type: 'mc',
      topic: 'Vokabular · Stilmittel',
      level: 'Schwer',
      prompt: 'Welche sprachliche Besonderheit steckt im Satz: „Das Stadion tobte vor Begeisterung“?',
      options: [
        'Metonymie / Personifikation (das Stadion steht für die Zuschauer)',
        'Hyperbel ohne Bild',
        'Oxymoron',
        'Tautologie'
      ],
      answer: 0,
      explanation: 'Nicht das Gebäude tobt, sondern die Menschen darin – ein Gebäude wird wie ein lebendiges Wesen dargestellt (Personifikation / Metonymie).'
    },
    {
      id: 'dv-11',
      type: 'mc',
      topic: 'Vokabular · Bedeutungswandel',
      level: 'Mittel',
      prompt: 'Was bedeutet das Wort „redundant“ in der Informatik und in Texten?',
      options: [
        'überflüssig / mehrfach vorhanden, ohne neue Information',
        'besonders kompakt und verschlüsselt',
        'streng geheim',
        'fehlerhaft formatiert'
      ],
      answer: 0,
      explanation: 'Redundante Informationen wiederholen etwas, was bereits gesagt wurde (im Text oft überflüssig).'
    },
    {
      id: 'dv-12',
      type: 'input',
      topic: 'Vokabular · Gegenteile',
      level: 'Mittel',
      prompt: 'Wie lautet das passende Fremdwort mit „O…“ als Gegenteil zu „subjektiv“ (persönlich gefärbt)?',
      placeholder: 'Wort mit O...',
      hint: 'Bedeutet „sachlich, neutral, unabhängig von persönlichen Gefühlen“.',
      accept: ['objektiv'],
      explanation: '„Objektiv“ ist das Gegenteil von „subjektiv“ und beschreibt eine sachliche, überprüfbare Perspektive.'
    },
    {
      id: 'dv-13',
      type: 'mc',
      topic: 'Vokabular · Redewendungen',
      level: 'Schwer',
      prompt: 'Jemand „fällt mit der Tür ins Haus“. Was tut diese Person?',
      options: [
        'Sie spricht ein Anliegen ohne Einleitung sehr direkt und plump an.',
        'Sie kommt immer zu spät zu Verabredungen.',
        'Sie erschrickt schnell bei lauten Geräuschen.',
        'Sie verrät versehentlich ein Geheimnis.'
      ],
      answer: 0,
      explanation: 'Wer mit der Tür ins Haus fällt, kommt ohne höfliche Vorrede sofort und recht unsanft zur Sache.'
    },
    {
      id: 'dv-14',
      type: 'mc',
      topic: 'Vokabular · Fremdwörter',
      level: 'Schwer',
      prompt: 'Was beschreibt ein „Paradoxon“?',
      options: [
        'einen scheinbaren Widerspruch, der bei genauerem Nachdenken doch stimmt',
        'eine lange Aufzählung gleichartiger Dinge',
        'ein Musikinstrument aus der Antike',
        'eine mathematische Gleichung ohne Lösung'
      ],
      answer: 0,
      explanation: 'Beispiel: „Weniger ist manchmal mehr“ – klingt widersprüchlich, ergibt aber tieferen Sinn.'
    },
    {
      id: 'dv-15',
      type: 'mc',
      topic: 'Vokabular · Konnotation',
      level: 'Mittel',
      prompt: 'Welches dieser Wörter hat eine deutlich abwertende (pejorative) Bedeutung?',
      options: ['kleinkariert', 'gewissenhaft', 'besonnen', 'beharrlich'],
      answer: 0,
      explanation: '„Kleinkariert“ beschreibt jemanden abwertend als engstirnig und übertrieben pingelig.'
    },
    {
      id: 'dv-16',
      type: 'mc',
      topic: 'Vokabular · Lehnwörter',
      level: 'Mittel',
      prompt: 'Was bedeutet „empathisch“?',
      options: [
        'einfühlsam, fähig die Gefühle anderer nachzuempfinden',
        'lautstark und durchsetzungsfähig',
        'gleichgültig gegenüber Problemen',
        'besonders begabt in Fremdsprachen'
      ],
      answer: 0,
      explanation: 'Empathie ist die Fähigkeit, sich in die Gedanken und Gefühle anderer Menschen hineinzuversetzen.'
    },
    {
      id: 'dv-17',
      type: 'input',
      topic: 'Vokabular · Wortbildung',
      level: 'Schwer',
      prompt: 'Welches Adjektiv mit der Vorsilbe „un-“ bedeutet „man kann es nicht rückgängig machen“? (Startet mit „unwider…“)',
      placeholder: 'Adjektiv eingeben',
      hint: 'Denk an „widerrufen“.',
      accept: ['unwiderruflich'],
      explanation: '„Unwiderruflich“ bedeutet endgültig, nicht mehr rückgängig zu machen.'
    },
    {
      id: 'dv-18',
      type: 'mc',
      topic: 'Vokabular · Medienkompetenz',
      level: 'Mittel',
      prompt: 'Was bedeutet „verifizieren“ im Journalismus?',
      options: [
        'überprüfen, ob eine Information oder Quelle wirklich stimmt',
        'ein Video besonders schnell schneiden',
        'eine Nachricht absichtlich überspitzen',
        'einen Kommentar automatisch löschen'
      ],
      answer: 0,
      explanation: '„Verifizieren“ (lat. verus = wahr) heißt, Fakten durch unabhängige Belege als wahr bestätigen.'
    },
    {
      id: 'dv-19',
      type: 'mc',
      topic: 'Vokabular · Synonyme',
      level: 'Schwer',
      prompt: 'Welches Verb bedeutet dasselbe wie „etwas bagatellisieren“?',
      options: [
        'etwas verharmlosen oder kleiner reden, als es ist',
        'etwas übertrieben aufbauschen',
        'etwas gründlich untersuchen',
        'etwas feierlich ankündigen'
      ],
      answer: 0,
      explanation: 'Von „Bagatelle“ (Kleinigkeit): Wer ein Problem bagatellisiert, spielt seine Bedeutung herunter.'
    },
    {
      id: 'dv-20',
      type: 'mc',
      topic: 'Vokabular · Wortbedeutung',
      level: 'Mittel',
      prompt: 'Was ist ein „Kompromiss“?',
      options: [
        'eine Einigung, bei der beide Seiten auf etwas verzichten',
        'ein vollständiger Sieg einer Seite in einer Diskussion',
        'ein heimliches Versprechen unter Freunden',
        'ein Streit, der abgebrochen wird'
      ],
      answer: 0,
      explanation: 'Bei einem Kompromiss bewegen sich alle Beteiligten aufeinander zu, sodass jeder teilweise zufrieden ist.'
    },
    {
      id: 'dv-21',
      type: 'mc',
      topic: 'Vokabular · Fremdwörter',
      level: 'Schwer',
      prompt: 'Welches Wort passt? „Sein Argument war zwar ____, aber in der Praxis kaum umsetzbar.“',
      options: ['plausibel', 'absurd', 'chaotisch', 'belanglos'],
      answer: 0,
      explanation: '„Plausibel“ bedeutet einleuchtend, nachvollziehbar und verständlich.'
    },
    {
      id: 'dv-22',
      type: 'mc',
      topic: 'Vokabular · Redewendungen',
      level: 'Mittel',
      prompt: 'Was bedeutet „den Nagel auf den Kopf treffen“?',
      options: [
        'genau das Richtige sagen oder die Ursache exakt benennen',
        'eine handwerkliche Arbeit besonders schnell erledigen',
        'einen großen Fehler erst im letzten Moment bemerken',
        'jemanden absichtlich provozieren'
      ],
      answer: 0,
      explanation: 'Wer den Nagel auf den Kopf trifft, liegt mit seiner Einschätzung punktgenau richtig.'
    },
    {
      id: 'dv-23',
      type: 'mc',
      topic: 'Vokabular · Antonyme',
      level: 'Schwer',
      prompt: 'Was ist das Gegenteil von „konsequent“?',
      options: ['inkonsequent / wankelmütig', 'hartnäckig', 'streng', 'logisch'],
      answer: 0,
      explanation: 'Konsequent heißt folgerichtig und standhaft. Wer ständig seine Meinung oder Regeln ändert, ist inkonsequent oder wankelmütig.'
    },
    {
      id: 'dv-24',
      type: 'input',
      topic: 'Vokabular · Ausdruck',
      level: 'Schwer',
      prompt: 'Wie nennt man ein Gespräch oder eine Diskussion, in der gegensätzliche Argumente (Pro und Contra) geordnet ausgetauscht werden? (Wort mit D…)',
      placeholder: 'Wort mit D...',
      hint: 'Startet mit „Deb…“ oder „Dis…“.',
      accept: ['debatte', 'diskussion'],
      explanation: 'In einer Debatte oder Diskussion werden Pro- und Contra-Argumente strukturiert gegeneinander abgewogen.'
    }
  ];

  const TEXT_BLOCKS = [
    {
      passage: {
        title: 'Warum Algorithmen unsere Neugier steuern',
        tag: 'Sachtext · Medien',
        paragraphs: [
          'Wer heute eine Video-App öffnet, sieht selten zufällige Clips. Im Hintergrund analysiert ein Algorithmus innerhalb von Sekundenbruchteilen, bei welchem Thema du kurz zögerst, welches Video du zweimal anschaust und wo du sofort weiterscrollst. Daraus baut das System ein Profil deiner aktuellen Interessen – oft genauer, als dir selbst bewusst ist.',
          'Praktisch ist das durchaus: Wer sich für Astrophysik oder Skateboarding begeistert, findet schneller passende Tutorials. Problematisch wird es jedoch, wenn der Feed fast nur noch Clips zeigt, die deine bisherige Sichtweise bestätigen oder besonders starke Emotionen wie Empörung auslösen. Fachleute sprechen dann von einer sogenannten Filterblase. Wer verschiedene Perspektiven kennenlernen möchte, muss deshalb manchmal aktiv gegen die bequemen Vorschläge suchen.'
        ]
      },
      questions: [
        {
          id: 'dt-1-1',
          type: 'mc',
          topic: 'Textverständnis',
          level: 'Mittel',
          prompt: 'Worauf achtet ein Algorithmus laut Text besonders, um dein Profil zu erstellen?',
          options: [
            'Auf dein Nutzungsverhalten wie Verweildauer, Wiederholungen und Weiterscrollen.',
            'Ausschließlich auf die Kommentare, die du selbst schreibst.',
            'Auf eine feste Umfrage, die du beim ersten Öffnen ausfüllst.',
            'Nur auf Videos, die länger als zehn Minuten dauern.'
          ],
          answer: 0,
          explanation: 'Im ersten Absatz steht, dass Zögern, zweimaliges Anschauen und schnelles Weiterscrollen ausgewertet werden.'
        },
        {
          id: 'dt-1-2',
          type: 'mc',
          topic: 'Textanalyse',
          level: 'Schwer',
          prompt: 'Welche zentrale Gefahr einer „Filterblase“ nennt der Text?',
          options: [
            'Man sieht fast nur noch Inhalte, die eigene Ansichten bestätigen oder starke Emotionen wecken.',
            'Die App verbraucht durch lange Videos zu viel Datenvolumen.',
            'Tutorials zu Themen wie Astrophysik werden komplett gesperrt.',
            'Man kann selbst keine Videos mehr hochladen.'
          ],
          answer: 0,
          explanation: 'Der zweite Absatz erklärt, dass einseitige Bestätigung und Empörung andere Perspektiven verdrängen.'
        },
        {
          id: 'dt-1-3',
          type: 'mc',
          topic: 'Aussage & Intention',
          level: 'Mittel',
          prompt: 'Welche Haltung vertritt der Text insgesamt gegenüber Algorithmen?',
          options: [
            'Differenziert: Er nennt sowohl praktische Vorteile als auch Risiken und rät zu bewusstem Suchen.',
            'Rein ablehnend: Er fordert ein sofortiges Verbot aller Video-Apps.',
            'Rein begeistert: Er hält menschliche Entscheidungen für überflüssig.',
            'Gleichgültig: Er meint, Algorithmen hätten keinen Einfluss.'
          ],
          answer: 0,
          explanation: 'Der Text wägt Pro („Praktisch ist das durchaus“) und Contra („Problematisch wird es“) sachlich gegeneinander ab.'
        }
      ]
    },
    {
      passage: {
        title: 'Schwammstädte gegen Hitze und Starkregen',
        tag: 'Sachtext · Umwelt',
        paragraphs: [
          'In vielen Großstädten wechseln sich im Sommer lange Hitzeperioden mit plötzlichem Starkregen ab. Wo Straßen und Plätze komplett asphaltiert sind, kann das Wasser kaum versickern – Keller laufen voll, während Bäume in trockenen Wochen verdursten. Genau hier setzt das Konzept der „Schwammstadt“ an.',
          'Statt Regenwasser so schnell wie möglich in die Kanalisation zu leiten, speichern Schwammstädte es direkt vor Ort: Begrünte Dächer bremsen den Abfluss, versickerungsfähige Pflastersteine leiten Wasser in den Boden, und Parkmulden verwandeln sich bei Unwettern kurzzeitig in flache Becken. In heißen Monaten verdunstet dieses gespeicherte Wasser langsam und kühlt so ganze Stadtviertel um mehrere Grad ab.'
        ]
      },
      questions: [
        {
          id: 'dt-2-1',
          type: 'mc',
          topic: 'Textverständnis',
          level: 'Mittel',
          prompt: 'Welches doppelte Problem in versiegelten Städten löst das Schwammstadt-Prinzip?',
          options: [
            'Überflutungen bei Starkregen und Hitze bzw. Wassermangel in Trockenphasen.',
            'Lärmbelastung auf Autobahnen und fehlende Parkplätze.',
            'Zu kalte Winter und Schneeverwehungen.',
            'Zu hohe Baukosten für Dächer und Brücken.'
          ],
          answer: 0,
          explanation: 'Der erste Absatz beschreibt sowohl volllaufende Keller bei Starkregen als auch Hitze/Trockenheit.'
        },
        {
          id: 'dt-2-2',
          type: 'mc',
          topic: 'Detailverständnis',
          level: 'Mittel',
          prompt: 'Warum kühlt gespeichertes Wasser die Stadt im Sommer ab?',
          options: [
            'Durch langsame Verdunstung in den heißen Monaten.',
            'Weil es direkt in die unterirdische Kanalisation gepumpt wird.',
            'Weil Asphalt dadurch weiß gefärbt wird.',
            'Weil Parkmulden im Sommer abgedeckt werden.'
          ],
          answer: 0,
          explanation: 'Im letzten Satz heißt es: „In heißen Monaten verdunstet dieses gespeicherte Wasser langsam und kühlt so ganze Stadtviertel … ab.“'
        },
        {
          id: 'dt-2-3',
          type: 'mc',
          topic: 'Wortbedeutung im Kontext',
          level: 'Schwer',
          prompt: 'Was bedeutet „versickerungsfähige Pflastersteine“ in diesem Zusammenhang?',
          options: [
            'Steine mit Fugen oder Poren, durch die Regenwasser in den Untergrund gelangt.',
            'Steine, die Wasser komplett abweisen und glatt bleiben.',
            'Besonders schwere Steine für Brückenpfeiler.',
            'Steine, die im Dunkeln leuchten.'
          ],
          answer: 0,
          explanation: '„Versickern“ bedeutet, dass Wasser in den Boden eindringt, statt an der Oberfläche abzufließen.'
        }
      ]
    },
    {
      passage: {
        title: 'Der letzte Zug in Halle 4',
        tag: 'Literarischer Text',
        paragraphs: [
          'Nur noch vier Minuten auf der Uhr. Jonas starrte auf das Schachbrett, während das leise Klicken der Nachbartische wie ein Countdown durch die Turnierhalle hallte. Seine Springer standen ungünstig, und sein Gegner hatte sich längst entspannt zurückgelehnt – zu entspannt, wie Jonas plötzlich bemerkte.',
          'Er atmete einmal tief durch, statt reflexartig den naheliegenden Bauer zu ziehen. Plötzlich sah er eine unscheinbare Lücke auf der schwarzen Diagonale. Ein Opferzug – riskant, aber wenn der Gegner zugriff, war das Matt nicht mehr aufzuhalten. Als die Figur klackend auf das Feld setzte, richtete sich sein Gegenüber schlagartig auf.'
        ]
      },
      questions: [
        {
          id: 'dt-3-1',
          type: 'mc',
          topic: 'Textverständnis',
          level: 'Mittel',
          prompt: 'Warum zieht Jonas nicht sofort den naheliegenden Bauern?',
          options: [
            'Er hält inne, atmet durch und entdeckt dadurch einen riskanten, aber entscheidenden Opferzug.',
            'Er hat die Schachregeln für Bauern vergessen.',
            'Seine Zeit ist bereits komplett abgelaufen.',
            'Er möchte absichtlich ein Unentschieden anbieten.'
          ],
          answer: 0,
          explanation: 'Statt reflexartig zu ziehen, bleibt er ruhig und erkennt die Chance auf ein Matt über die schwarze Diagonale.'
        },
        {
          id: 'dt-3-2',
          type: 'mc',
          topic: 'Deutung',
          level: 'Schwer',
          prompt: 'Was verrät das plötzliche Aufrichten des Gegners am Ende?',
          options: [
            'Dass der Gegner seine Siegessicherheit verliert und die Gefahr des Zugs erkennt.',
            'Dass das Turnier wegen eines Alarms abgebrochen wird.',
            'Dass der Gegner das Spiel längst aufgegeben hat.',
            'Dass er gar nicht bemerkt hat, dass Jonas gezogen hat.'
          ],
          answer: 0,
          explanation: 'Vorher lehnte er sich „zu entspannt“ zurück; das schlagartige Aufrichten zeigt Überraschung und Anspannung.'
        },
        {
          id: 'dt-3-3',
          type: 'mc',
          topic: 'Sprachliche Mittel',
          level: 'Schwer',
          prompt: 'Welches sprachliche Mittel nutzt der Vergleich „wie ein Countdown“ im ersten Absatz?',
          options: [
            'Einen Vergleich, der den Zeitdruck und die Spannung hörbar macht.',
            'Eine Übertreibung, um das Publikum lächerlich zu machen.',
            'Eine Ironie über die Stille in der Halle.',
            'Eine Fachbezeichnung für eine Schachuhr.'
          ],
          answer: 0,
          explanation: 'Das Klicken der Uhren wird mit einem Countdown verglichen, was die Nervosität und Knappheit der Zeit verstärkt.'
        }
      ]
    },
    {
      passage: {
        title: 'Schlaf als Superpower für das Gehirn',
        tag: 'Sachtext · Wissenschaft',
        paragraphs: [
          'Viele Jugendliche glauben, Schlafmangel lasse sich am Wochenende einfach „nachholen“. Neurowissenschaftler widersprechen: Während wir schlafen, sortiert das Gehirn nicht nur Erlebtes vom Tag und verankert Vokabeln oder Mathe-Muster im Langzeitgedächtnis. Es reinigt sich im Tiefschlaf auch buchstäblich von Stoffwechselabfällen, die sich tagsüber zwischen den Nervenzellen ansammeln.',
          'Wer unter der Woche regelmäßig nur sechs Stunden schläft, senkt nachweislich seine Konzentrationsfähigkeit und reagiert gereizter – selbst dann, wenn er sich subjektiv „wach“ fühlt. Besonders blaues Bildschirmlicht spätabends verzögert das Schlafhormon Melatonin. Schon dreißig Minuten offline vor dem Schlafen reichen oft aus, damit man spürbar schneller abschaltet.'
        ]
      },
      questions: [
        {
          id: 'dt-4-1',
          type: 'mc',
          topic: 'Textverständnis',
          level: 'Mittel',
          prompt: 'Welche zwei Aufgaben erfüllt der Schlaf laut dem ersten Absatz für das Gehirn?',
          options: [
            'Gedächtnisinhalte festigen und Stoffwechselabfälle abbauen.',
            'Neue Muskeln aufbauen und die Körpertemperatur verdoppeln.',
            'Nur Träume erzeugen und das Melatonin zerstören.',
            'Das Wochenende ersetzen und Bildschirmlicht filtern.'
          ],
          answer: 0,
          explanation: 'Im ersten Absatz werden das Verankern von Gelerntem und das Reinigen von Stoffwechselabfällen beschrieben.'
        },
        {
          id: 'dt-4-2',
          type: 'mc',
          topic: 'Textanalyse',
          level: 'Schwer',
          prompt: 'Warum ist das subjektive Gefühl „Ich bin doch wach!“ laut Text trügerisch?',
          options: [
            'Weil Konzentration und Stimmung trotzdem messbar sinken.',
            'Weil man sich abends automatisch an alles besser erinnert.',
            'Weil Melatonin tagsüber stärker wirkt als nachts.',
            'Weil sechs Stunden Schlaf für Erwachsene und Kinder optimal sind.'
          ],
          answer: 0,
          explanation: 'Der Text betont, dass Konzentration nachweislich sinkt und man gereizter reagiert, „selbst dann, wenn er sich subjektiv wach fühlt“.'
        },
        {
          id: 'dt-4-3',
          type: 'mc',
          topic: 'Schlussfolgerung',
          level: 'Mittel',
          prompt: 'Welche konkrete Alltagsempfehlung lässt sich direkt aus dem Text ableiten?',
          options: [
            'Mindestens eine halbe Stunde vor dem Schlafengehen Bildschirme weglegen.',
            'Unter der Woche nur fünf Stunden schlafen und sonntags zwölf Stunden.',
            'Kurz vor dem Einschlafen noch besonders hell auf das Tablet schauen.',
            'Vokabeln ausschließlich nachts um drei Uhr lernen.'
          ],
          answer: 0,
          explanation: 'Der letzte Satz empfiehlt „dreißig Minuten offline vor dem Schlafen“, damit Melatonin nicht verzögert wird.'
        }
      ]
    },
    {
      passage: {
        title: 'Schuluniformen: Mehr Teamgeist oder weniger Individualität?',
        tag: 'Argumentativer Text',
        paragraphs: [
          'An manchen Schulen wird regelmäßig darüber diskutiert, ob einheitliche Schulkleidung Pflicht werden sollte. Befürworter argumentieren, dass Markenklamotten weniger Druck erzeugen, wenn alle ähnliche Hoodies und Poloshirts tragen. So werde niemand wegen günstiger Kleidung ausgegrenzt, und das Zusammengehörigkeitsgefühl könne steigen.',
          'Kritiker halten jedoch dagegen, dass Kleidung für Jugendliche ein wichtiges Ausdrucksmittel ist. Außerdem verschwinden soziale Unterschiede nicht einfach durch einen einheitlichen Pullover – teure Schuhe, Rucksäcke oder Smartphones bleiben weiterhin sichtbar. Sinnvoller sei es daher, Respekt und Vielfalt im Schulalltag zu stärken, statt allen denselben Stil vorzuschreiben.'
        ]
      },
      questions: [
        {
          id: 'dt-5-1',
          type: 'mc',
          topic: 'Argumentation',
          level: 'Mittel',
          prompt: 'Welches Hauptargument bringen Befürworter einer Schuluniform vor?',
          options: [
            'Weniger Markendruck und Ausgrenzung wegen Kleidung.',
            'Schüler könnten morgens schneller frühstücken.',
            'Smartphones würden dadurch automatisch verboten.',
            'Kleidung wäre im Sportunterricht bequemer.'
          ],
          answer: 0,
          explanation: 'Im ersten Absatz geht es um weniger Druck durch Markenklamotten und weniger Ausgrenzung.'
        },
        {
          id: 'dt-5-2',
          type: 'mc',
          topic: 'Gegenargumente',
          level: 'Schwer',
          prompt: 'Warum bezweifeln Kritiker, dass Schulkleidung soziale Unterschiede unsichtbar macht?',
          options: [
            'Weil teure Statussymbole wie Schuhe, Rucksäcke oder Smartphones trotzdem sichtbar bleiben.',
            'Weil Schuluniformen grundsätzlich in Gold bestickt sind.',
            'Weil niemand die Größe der Kleidung erkennen kann.',
            'Weil Jugendliche im Unterricht ohnehin ihre Jacken anbehalten.'
          ],
          answer: 0,
          explanation: 'Der zweite Absatz nennt konkret Schuhe, Rucksäcke und Smartphones als weiterhin sichtbare Unterschiede.'
        },
        {
          id: 'dt-5-3',
          type: 'mc',
          topic: 'Textsorte',
          level: 'Mittel',
          prompt: 'Wie ist dieser Text aufgebaut?',
          options: [
            'Er stellt Pro- und Contra-Argumente gegenüber und endet mit einem Fazit der Kritiker.',
            'Er erzählt eine spannende Abenteuergeschichte aus der Ich-Perspektive.',
            'Er enthält eine reine Bauanleitung für ein Poloshirt.',
            'Er nennt ausschließlich historische Jahreszahlen.'
          ],
          answer: 0,
          explanation: 'Absatz 1 präsentiert Argumente dafür, Absatz 2 dagegen – typisch für eine Erörterung/Diskussion.'
        }
      ]
    },
    {
      passage: {
        title: 'Wie das Internet unter dem Ozean verläuft',
        tag: 'Sachtext · Technik',
        paragraphs: [
          'Wenn wir von „der Cloud“ sprechen, klingt das, als würden unsere Daten schwerelos durch die Luft schweben. Tatsächlich laufen über 95 Prozent des weltweiten Datenverkehrs durch fingerdicke Unterseekabel auf dem Meeresgrund. Hunderttausende Kilometer Glasfaser verbinden Kontinente – oft tausende Meter tief im dunklen Ozean.',
          'In den Kabeln rasen Lichtimpulse fast mit Lichtgeschwindigkeit von Kontinent zu Kontinent. Doch die Technik hat natürliche Feinde: Schiffsanker, Erdbeben unter Wasser und gelegentlich sogar neugierige Haie können Leitungen beschädigen. Spezialschiffe müssen dann mit Tauchrobotern ausrücken, um die haardünnen Glasfasern mitten auf dem Ozean wieder zusammenzuschweißen.'
        ]
      },
      questions: [
        {
          id: 'dt-6-1',
          type: 'mc',
          topic: 'Textverständnis',
          level: 'Mittel',
          prompt: 'Welcher Irrtum über „die Cloud“ wird im ersten Absatz korrigiert?',
          options: [
            'Daten schweben nicht einfach durch die Luft, sondern fließen größtenteils durch Tiefseekabel.',
            'Die Cloud funktioniert nur bei sonnigem Wetter.',
            'Es gibt weltweit nur ein einziges Unterseekabel.',
            'Satelliten übertragen 99 Prozent aller Nachrichten.'
          ],
          answer: 0,
          explanation: 'Über 95 Prozent des weltweiten Datenverkehrs laufen durch Glasfaser-Unterseekabel am Meeresgrund.'
        },
        {
          id: 'dt-6-2',
          type: 'mc',
          topic: 'Detailverständnis',
          level: 'Mittel',
          prompt: 'Welche drei Gefahren für Unterseekabel werden im Text genannt?',
          options: [
            'Schiffsanker, Unterwasser-Erdbeben und Haie.',
            'Flugzeuge, Blitzschlag und Eisberge.',
            'Rost durch Süßwasser, Wale und Vulkane auf dem Land.',
            'Satellitenstörungen und Sonnenstürme.'
          ],
          answer: 0,
          explanation: 'Im zweiten Absatz stehen wörtlich: „Schiffsanker, Erdbeben unter Wasser und gelegentlich sogar neugierige Haie“.'
        },
        {
          id: 'dt-6-3',
          type: 'mc',
          topic: 'Wortwahl',
          level: 'Schwer',
          prompt: 'Warum vergleicht der Autor die Kabeldicke mit einem Finger („fingerdick“), die Fasern im Inneren aber mit Haaren („haardünn“)?',
          options: [
            'Um zu zeigen, wie empfindlich der innere Kern trotz dicker Schutzhülle ist.',
            'Weil Haie nur Kabel fressen, die Haare enthalten.',
            'Weil Licht nur durch dicke Metallrohre reisen kann.',
            'Um die Länge der Kabel anzugeben.'
          ],
          answer: 0,
          explanation: 'Die äußere Schutzschicht macht das Kabel fingerdick, die eigentlichen Glasfasern innen sind jedoch extrem fein.'
        }
      ]
    }
  ];

  function getDailyDeutschQuiz(dayIndex) {
    const gramPool =
      Array.isArray(global.DeutschGrammatikPool) && global.DeutschGrammatikPool.length
        ? global.DeutschGrammatikPool
        : GRAMMATIK_POOL;
    const vokPool =
      Array.isArray(global.DeutschVokabularPool) && global.DeutschVokabularPool.length
        ? global.DeutschVokabularPool
        : VOKABULAR_POOL;

    const extTexte = []
      .concat(Array.isArray(global.DeutschTextePart1) ? global.DeutschTextePart1 : [])
      .concat(Array.isArray(global.DeutschTextePart2) ? global.DeutschTextePart2 : []);

    const textPool = extTexte.length
      ? extTexte.map((block, idx) => ({
          passage: block.passage,
          questions: block.questions.map((q, qIdx) => ({
            ...q,
            id: `dt-pool-${idx + 1}-${qIdx + 1}`
          }))
        }))
      : TEXT_BLOCKS.map((block) => ({
          passage: block.passage,
          questions: [block.questions[0]]
        }));

    const grammatik = global.LevelUpDaily.pickDailyCycle(gramPool, dayIndex, 2, 201);
    const vokabular = global.LevelUpDaily.pickDailyCycle(vokPool, dayIndex, 2, 307);
    const textPick = global.LevelUpDaily.pickDailyCycle(textPool, dayIndex, 1, 409)[0];

    return {
      subjectName: 'Deutsch',
      sections: [
        {
          id: 'grammatik',
          title: 'Teil 1 · Grammatik',
          badge: `${grammatik.length} Aufgaben`,
          questions: grammatik
        },
        {
          id: 'vokabular',
          title: 'Teil 2 · Vokabular & Ausdruck',
          badge: `${vokabular.length} Aufgaben`,
          questions: vokabular
        },
        {
          id: 'text',
          title: 'Teil 3 · Text & Leseverständnis',
          badge: `${textPick.questions.length} Aufgabe${textPick.questions.length === 1 ? '' : 'n'}`,
          passage: textPick.passage,
          questions: textPick.questions
        }
      ]
    };
  }

  global.DeutschBank = { getDailyDeutschQuiz };
})(window);

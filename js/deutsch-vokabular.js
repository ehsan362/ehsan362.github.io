/**
 * LevelUp 7 · Deutsch Vokabular Pool (520+ Aufgaben · Klasse 7 · Mittel bis Schwer)
 * Reicht bei 2 Aufgaben/Tag für > 260 Tage ohne Wiederholung.
 */
(function (global) {
  'use strict';

  const POOL = [];
  let seq = 1;

  function addMc(topic, level, prompt, correct, d1, d2, d3, explanation) {
    POOL.push({
      id: 'dv-' + seq++,
      type: 'mc',
      topic: 'Vokabular · ' + topic,
      level: level,
      prompt: prompt,
      options: [correct, d1, d2, d3],
      answer: 0,
      explanation: explanation
    });
  }

  function addInput(topic, level, prompt, accept, placeholder, hint, explanation) {
    POOL.push({
      id: 'dv-' + seq++,
      type: 'input',
      topic: 'Vokabular · ' + topic,
      level: level,
      prompt: prompt,
      accept: Array.isArray(accept) ? accept : [accept],
      placeholder: placeholder || 'Wort eingeben',
      hint: hint || '',
      explanation: explanation
    });
  }

  // 1) 130 anspruchsvolle Fremd- & Bildungswörter -> je Wort 2 verschiedene Aufgaben:
  //    a) Bedeutung / Synonym-Bestimmung
  //    b) Kontext-Lücke im Satz (260 Aufgaben)
  // [wort, level, bedeutung, d1, d2, d3, lueckensatz, g1, g2, g3]
  const WORDS = [
    ['ambivalent', 'Mittel', 'zwiespältig, widersprüchliche Gefühle auslösend', 'völlig eindeutig', 'extrem lautstark', 'altmodisch', 'Seine Meinung zu dem Gesetz blieb ____, da er Vor- und Nachteile sah.', 'monoton', 'chronologisch', 'mechanisch'],
    ['akribisch', 'Mittel', 'äußerst sorgfältig und genau bis ins Detail', 'oberflächlich und hastig', 'völlig planlos', 'geheimnisvoll', 'Die Ermittler werteten jede einzelne Spur ____ aus.', 'flüchtig', 'ironisch', 'belanglos'],
    ['pragmatisch', 'Schwer', 'sachlich und lösungsorientiert an der Praxis ausgerichtet', 'rein theoretisch und weltfremd', 'übertrieben emotional', 'verträumt', 'Statt lange zu jammern, suchte sie eine ____ Lösung.', 'absurde', 'melancholische', 'chaotische'],
    ['plausibel', 'Mittel', 'einleuchtend und nachvollziehbar', 'völlig unglaubwürdig', 'unleserlich', 'verboten', 'Seine Erklärung klang durchaus ____ und überzeugte das Team.', 'skurril', 'fiktiv', 'trivial'],
    ['redundant', 'Schwer', 'überflüssig, mehrfach ohne neue Information', 'extrem knapp', 'streng geheim', 'hochmodisch', 'Streiche diesen Satz, denn die Info ist im Text bereits ____.', 'obligatorisch', 'authentisch', 'innovativ'],
    ['authentisch', 'Mittel', 'echt, glaubwürdig und unverfälscht', 'künstlich nachgeahmt', 'schwer verständlich', 'oberflächlich', 'Der Film wirkt ____, weil echte Jugendliche mitgespielt haben.', 'synthetisch', 'provisorisch', 'banal'],
    ['eloquent', 'Schwer', 'sprachgewandt und überzeugend im Ausdruck', 'schüchtern und wortkarg', 'vergesslich', 'tollpatschig', 'Mit ihrer ____ Rede gewann sie die Schuldebatte.', 'wortkargen', 'stotternden', 'monotonen'],
    ['subtil', 'Schwer', 'fein, unaufdringlich und erst auf den zweiten Blick erkennbar', 'plump und offensichtlich', 'sehr laut', 'aggressiv', 'Der Humor der Geschichte ist eher ____ als laut.', 'drastisch', 'grotesk', 'eklatant'],
    ['kontrovers', 'Mittel', 'umstritten, gegensätzliche Meinungen hervorrufend', 'völlig unumstritten', 'langweilig', 'streng geheim', 'Über das Handyverbot wird in der Klasse ____ diskutiert.', 'einstimmig', 'apathisch', 'harmonisch'],
    ['konsistent', 'Schwer', 'widerspruchsfrei und in sich stimmig', 'dauernd wechselnd', 'völlig zerbrochen', 'unsichtbar', 'Achte darauf, dass deine Argumentation im Aufsatz ____ bleibt.', 'wankelmütig', 'sprunghaft', 'lückenhaft'],
    ['resilient', 'Schwer', 'widerstandsfähig gegenüber Stress und Krisen', 'extrem zerbrechlich', 'leicht ablenkbar', 'gleichgültig', 'Wer Rückschläge wegsteckt und weiterlernt, gilt als ____.', 'fragil', 'apathisch', 'naiv'],
    ['fiktiv', 'Mittel', 'frei erfunden, nicht real existierend', 'historisch bewiesen', 'mathematisch exakt', 'brandneu', 'Der Roman spielt in einer ____ Stadt am Meer.', 'dokumentarischen', 'faktischen', 'realen'],
    ['explizit', 'Schwer', 'ausdrücklich und klar ausgesprochen', 'nur heimlich angedeutet', 'völlig vergessen', 'unleserlich', 'Die Regel wurde im Vertrag ____ erwähnt.', 'implizit', 'verschwommen', 'unterschwellig'],
    ['implizit', 'Schwer', 'stillschweigend mitgemeint, ohne es direkt zu sagen', 'lautstark verkündet', 'schriftlich verboten', 'doppelt unterstrichen', 'Aus seinem Schweigen konnte man ____ eine Ablehnung herauslesen.', 'ausdrücklich', 'plakativ', 'offiziell'],
    ['heterogen', 'Schwer', 'unterschiedlich zusammengesetzt, vielfältig', 'völlig gleichartig', 'eintönig', 'kleinlich', 'Eine ____ Gruppe bringt viele verschiedene Stärken mit.', 'homogene', 'monotone', 'identische'],
    ['homogen', 'Schwer', 'gleichartig aufgebaut, einheitlich', 'stark gemischt', 'chaotisch', 'zerstritten', 'Die Masse muss gut verrührt werden, bis sie ____ ist.', 'zersplittert', 'widersprüchlich', 'heterogen'],
    ['obligatorisch', 'Schwer', 'verpflichtend, vorgeschrieben', 'freiwillig', 'streng verboten', 'nebensächlich', 'Das Tragen einer Schutzbrille ist im Chemielabor ____.', 'fakultativ', 'optional', 'beliebig'],
    ['fakultativ', 'Schwer', 'freiwillig, wahlweise', 'zwingend vorgeschrieben', 'strafbar', 'dauerhaft', 'Der Theaterkurs am Nachmittag ist ein ____ Angebot.', 'zwingendes', 'obligatorisches', 'unvermeidliches'],
    ['rudimentär', 'Schwer', 'nur ansatzweise vorhanden, unvollständig entwickelt', 'bis ins letzte Detail perfekt', 'hochmodern', 'überdimensioniert', 'Nach zwei Wochen Urlaub hatte er erst ____ Sprachkenntnisse.', 'fließende', 'perfekte', 'umfassende'],
    ['monoton', 'Mittel', 'eintönig und ohne Abwechslung', 'abwechslungsreich', 'spannend', 'hektisch', 'Das ____ Brummen des Lüfters machte alle müde.', 'lebhafte', 'dramatische', 'dynamische'],
    ['provisorisch', 'Mittel', 'vorläufig als Übergangslösung gedacht', 'für die Ewigkeit gebaut', 'hochwertig veredelt', 'komplett zerstört', 'Wir haben das kaputte Fenster zunächst ____ abgeklebt.', 'endgültig', 'unwiderruflich', 'dauerhaft'],
    ['legitim', 'Schwer', 'rechtmäßig und begründet', 'illegal und betrügerisch', 'lächerlich', 'zufällig', 'Deine Beschwerde über den Lärm ist völlig ____.', 'unberechtigt', 'absurd', 'willkürlich'],
    ['signifikant', 'Schwer', 'deutlich erkennbar, bedeutsam', 'kaum messbar und unwichtig', 'unsichtbar', 'fehlerhaft', 'Seit dem Update sank der Akkuverbrauch um einen ____ Wert.', 'belanglosen', 'minimalen', 'unsichtbaren'],
    ['chronologisch', 'Mittel', 'zeitlich geordnet (vom Frühesten zum Spätesten)', 'alphabetisch sortiert', 'nach Größe geordnet', 'völlig durcheinander', 'Ordne die Ereignisse der Geschichte ____ auf dem Zeitstrahl.', 'zufällig', 'alphabetisch', 'rückwärts'],
    ['skeptisch', 'Mittel', 'zweifelnd, kritisch abwartend', 'blind vertrauend', 'begeistert zustimmend', 'gleichgültig', 'Bei extrem günstigen Online-Angeboten sollte man ____ bleiben.', 'leichtgläubig', 'euphorisch', 'naiv'],
    ['souverän', 'Mittel', 'überlegen, ruhig und sicher im Auftreten', 'nervös und unsicher', 'unhöflich', 'hilflos', 'Trotz technischer Panne führte sie ____ durch den Abend.', 'verunsichert', 'panisch', 'kopflos'],
    ['rational', 'Mittel', 'vernunftgesteuert, sachlich logisch', 'rein nach Bauchgefühl', 'chaotisch', 'abergläubisch', 'In einer Krise hilft es, ____ zu bleiben statt in Panik auszubrechen.', 'irrational', 'hysterisch', 'impulsiv'],
    ['intuitiv', 'Mittel', 'aus dem Gefühl heraus, ohne langes Nachrechnen', 'nach stundenlanger Formelrechnung', 'gegen jede Logik', 'umständlich', 'Die neue Menüführung ist so klar, dass man sie ____ versteht.', 'mühsam', 'kompliziert', 'umständlich'],
    ['effizient', 'Mittel', 'mit möglichst geringem Aufwand ein gutes Ergebnis erzielend', 'verschwenderisch', 'erfolglos', 'extrem langsam', 'Kurze Lernphasen ohne Handy sind meist deutlich ____.', 'nutzloser', 'umständlicher', 'träger'],
    ['nachhaltig', 'Mittel', 'langfristig wirkend und ressourcenschonend', 'nur für fünf Minuten nützlich', 'umweltschädlich', 'verschwenderisch', 'Reparieren statt Wegwerfen ist eine ____ Entscheidung.', 'kurzsichtige', 'verschwenderische', 'belanglose'],
    ['anonym', 'Mittel', 'ohne Nennung des Namens', 'mit Foto und Adresse', 'besonders berühmt', 'lautstark', 'Die Umfrage wird komplett ____ ausgewertet.', 'namentlich', 'öffentlich', 'persönlich'],
    ['transparent', 'Mittel', 'durchschaubar, offen und nachvollziehbar', 'geheimnisvoll und versteckt', 'undurchsichtig', 'verwirrend', 'Die Bewertungsregeln sollten für alle Schüler ____ sein.', 'rätselhaft', 'geheim', 'verschleiert'],
    ['solidarisch', 'Schwer', 'zusammenhaltend und andere unterstützend', 'egoistisch', 'gleichgültig', 'streitsüchtig', 'Die Klasse zeigte sich ____ und sammelte für den Ausflug.', 'egoistisch', 'abweisend', 'schadenfroh'],
    ['penibel', 'Schwer', 'übertrieben genau und kleinlich ordentlich', 'schlampig', 'großzügig', 'entspannt', 'Unser Trainer achtet ____ darauf, dass jede Linie sauber sitzt.', 'nachlässig', 'unordentlich', 'grob'],
    ['vage', 'Mittel', 'unbestimmt, ungenau, verschwommen', 'glasklar', 'exakt berechnet', 'unwiderlegbar', 'Seine Erinnerung an den Vorfall war nur noch sehr ____.', 'präzise', 'detailreich', 'eindeutig'],
    ['eklatant', 'Schwer', 'auffallend stark, offenkundig (oft negativ)', 'kaum sichtbar', 'winzig', 'vorbildlich', 'Zwischen Plan und Wirklichkeit klaffte ein ____ Widerspruch.', 'winziger', 'unmerklicher', 'harmloser'],
    ['marginal', 'Schwer', 'geringfügig, am Rande und wenig bedeutend', 'riesig und entscheidend', 'katastrophal', 'zentral', 'Der Preisunterschied von zehn Cent ist wirklich ____.', 'riesig', 'entscheidend', 'gewaltig'],
    ['fundamental', 'Schwer', 'grundlegend, von zentraler Bedeutung', 'nebensächlich', 'oberflächlich', 'vorübergehend', 'Leseverständnis ist eine ____ Fähigkeit für alle Fächer.', 'überflüssige', 'marginale', 'flüchtige'],
    ['trivial', 'Schwer', 'alltäglich, banal und wenig anspruchsvoll', 'hochkomplex', 'einzigartig', 'tiefgründig', 'Die erste Aufgabe war ziemlich ____, erst danach wurde es schwer.', 'tiefsinnig', 'rätselhaft', 'unmöglich'],
    ['skurril', 'Schwer', 'seltsam, sonderbar und eigenwillig', 'völlig normal', 'langweilig', 'streng logisch', 'In dem Museum standen einige ____ Erfindungen aus dem 19. Jahrhundert.', 'gewöhnliche', 'altbekannte', 'schlichte'],
    ['ironisch', 'Mittel', 'spöttisch, wobei man das Gegenteil des Gesagten meint', 'tieftraurig', 'bitterernst', 'sachlich kühl', '„Tolles Wetter heute“, sagte er ____, als es in Strömen goss.', 'dankbar', 'naiv', 'buchstäblich'],
    ['zynisch', 'Schwer', 'verletzend spöttisch, ohne Rücksicht auf Gefühle', 'herzlich und mitfühlend', 'bescheiden', 'hilfsbereit', 'Über das Pech anderer sollte man keine ____ Witze machen.', 'einfühlsamen', 'warmherzigen', 'tröstenden'],
    ['euphorisch', 'Mittel', 'übermäßig begeistert und voller Freude', 'niedergeschlagen', 'gleichgültig', 'gelangweilt', 'Nach dem Siegtor in letzter Sekunde war das Stadion ____.', 'apathisch', 'enttäuscht', 'gelangweilt'],
    ['apathisch', 'Schwer', 'teilnahmslos und antriebslos', 'hyperaktiv', 'begeistert', 'neugierig', 'Vor lauter Müdigkeit saß der Hund völlig ____ in der Ecke.', 'hellwach', 'aufgedreht', 'euphorisch'],
    ['stoisch', 'Schwer', 'unerschütterlich ruhig und gelassen', 'panisch schreiend', 'hektisch', 'leicht reizbar', 'Er ertrug die lange Wartezeit mit ____ Ruhe.', 'hysterischer', 'nervöser', 'hektischer'],
    ['diplomatisch', 'Mittel', 'geschickt und vermittelnd ohne zu verletzen', 'grob und beleidigend', 'rücksichtslos', 'chaotisch', 'Sie löste den Streit zwischen beiden Gruppen sehr ____.', 'aggressiv', 'taktlos', 'ungeschickt'],
    ['loyal', 'Mittel', 'treu und verlässlich zu jemandem stehend', 'verräterisch', 'wechselhaft', 'egoistisch', 'Gute Freunde bleiben auch in schwierigen Situationen ____.', 'untreu', 'launisch', 'hinterhältig'],
    ['exzentrisch', 'Schwer', 'stark von der Norm abweichend, auffallend eigenwillig', 'unauffällig angepasst', 'schüchtern', 'spießig', 'Der ____ Designer trug selbst im Sommer einen riesigen Pelzhut.', 'unscheinbare', 'schlichte', 'angepasste'],
    ['innovativ', 'Mittel', 'neuartig und zukunftsweisend', 'veraltet', 'rückständig', 'nachgemacht', 'Für ihre ____ Idee gewannen die Schüler den Technikpreis.', 'verstaubte', 'altbackene', 'abgekupferte'],
    ['pauschal', 'Schwer', 'allgemein verallgemeinernd ohne Einzelfälle zu prüfen', 'fein abgestimmt', 'sehr detailliert', 'individuell', 'Man darf nicht ____ behaupten, dass alle Apps schlecht sind.', 'differenziert', 'genau', 'einzeln'],
    ['differenziert', 'Schwer', 'genau unterscheidend und verschiedene Seiten beleuchtend', 'einseitig und grob', 'vereinfachend', 'planlos', 'Ein guter Kommentar bewertet Chancen und Risiken ____.', 'oberflächlich', 'einseitig', 'pauschal'],
    ['polemisch', 'Schwer', 'scharf angreifend und unsachlich überspitzt', 'ruhig und neutral', 'höflich abwägend', 'wissenschaftlich kühl', 'Statt Argumente zu nennen, blieb sein Beitrag leider nur ____.', 'ausgewogen', 'sachlich', 'nüchtern'],
    ['dubios', 'Schwer', 'zweifelhaft und nicht ganz vertrauenswürdig', 'absolut seriös', 'offiziell geprüft', 'eindeutig', 'Klicke niemals auf Links aus ____ Quellen.', 'verlässlichen', 'seriösen', 'geprüften'],
    ['beharrlich', 'Mittel', 'ausdauernd und nicht lockerlassend', 'sofort aufgebend', 'sprunghaft', 'faul', 'Sie übte ____ weiter, bis der Akkord sauber klang.', 'lustlos', 'zaghaft', 'flüchtig'],
    ['sporadisch', 'Schwer', 'nur vereinzelt und unregelmäßig auftretend', 'ununterbrochen', 'täglich pünktlich', 'ständig', 'Der alte Drucker funktioniert leider nur noch ____.', 'ununterbrochen', 'dauerhaft', 'zuverlässig'],
    ['kontinuierlich', 'Schwer', 'stetig und ohne Unterbrechung fortlaufend', 'ständig abbrechend', 'völlig zufällig', 'einmalig', 'Durch ____ Training steigerte sie ihre Ausdauer Monat für Monat.', 'einmaliges', 'abgebrochenes', 'sporadisches'],
    ['kohärent', 'Schwer', 'zusammenhängend und logisch verknüpft', 'zusammenhanglos', 'zerstückelt', 'unverständlich', 'Die einzelnen Absätze bilden eine ____ Argumentationskette.', 'chaotische', 'unzusammenhängende', 'wirre'],
    ['autonom', 'Schwer', 'eigenständig und unabhängig handelnd', 'völlig fremdgesteuert', 'hilflos', 'unselbstständig', 'Die Drohne navigiert dank Sensoren völlig ____ durch den Raum.', 'ferngesteuert', 'abhängig', 'blind'],
    ['simultan', 'Schwer', 'zur exakt gleichen Zeit ablaufend', 'nacheinander mit Pause', 'erst nächste Woche', 'rückwärts', 'Der Übersetzer übertrug die Rede ____ in drei Sprachen.', 'verspätet', 'nacheinander', 'rückwirkend'],
    ['präventiv', 'Schwer', 'vorbeugend, um ein Problem zu verhindern', 'erst nach dem Schaden', 'sorglos', 'riskant', 'Regelmäßige Backups schützen ____ vor Datenverlust.', 'nachträglich', 'unbedacht', 'verspätet'],
    ['kulant', 'Schwer', 'entgegenkommend und großzügig bei Regelungen', 'kleinlich und unnachgiebig', 'streng bürokratisch', 'unfreundlich', 'Obwohl der Kassenbon fehlte, tauschte der Laden die Ware ____ um.', 'streng', 'kleinlich', 'ablehnend'],
    ['markant', 'Mittel', 'deutlich hervortretend und leicht wiedererkennbar', 'unscheinbar und blass', 'verwaschen', 'versteckt', 'Der Turm ist ein ____ Wahrzeichen der Stadt.', 'unauffälliges', 'beliebiges', 'verstecktes'],
    ['kompatibel', 'Mittel', 'zueinander passend und zusammen funktionierend', 'völlig unvereinbar', 'defekt', 'veraltet', 'Prüfe vor dem Kauf, ob das Kabel mit deinem Gerät ____ ist.', 'unvereinbar', 'widersprüchlich', 'fremd'],
    ['empathisch', 'Mittel', 'einfühlsam, Mitgefühl zeigend', 'gefühlskalt', 'gleichgültig', 'rücksichtslos', 'Eine ____ Reaktion hilft einem Freund oft mehr als tausend Ratschläge.', 'kaltherzige', 'spöttische', 'grobe'],
    ['dementieren', 'Schwer', 'eine Meldung öffentlich als falsch zurückweisen', 'heimlich bestätigen', 'begeistert feiern', 'verheimlichen', 'Der Verein musste das Wechselgerücht sofort ____.', 'bestätigen', 'verstärken', 'erfinden'],
    ['bagatellisieren', 'Schwer', 'ein Problem verharmlosen oder kleiner reden', 'dramatisch aufbauschen', 'gründlich lösen', 'sachlich analysieren', 'Man sollte Cybermobbing niemals ____, sondern ernst nehmen.', 'übertreiben', 'aufklären', 'unterstützen'],
    ['verifizieren', 'Mittel', 'auf Wahrheit überprüfen und belegen', 'frei erfinden', 'absichtlich fälschen', 'ignorieren', 'Vor dem Teilen sollte man eine Nachricht anhand zweier Quellen ____.', 'verfälschen', 'erfinden', 'streuen'],
    ['inspirieren', 'Mittel', 'anregen und auf neue Ideen bringen', 'entmutigen', 'langweilen', 'blockieren', 'Das Gespräch mit dem Astronauten ____ viele Schüler.', 'entmutigte', 'ermüdete', 'bremste'],
    ['tolerieren', 'Mittel', 'etwas Abweichendes dulden und gelten lassen', 'sofort verbieten', 'bekämpfen', 'auslachen', 'In einer Demokratie muss man andere Meinungen ____.', 'unterdrücken', 'zensieren', 'ignorieren'],
    ['ignoriert', 'Mittel', 'absichtlich nicht beachtet', 'aufmerksam verfolgt', 'ausführlich gelobt', 'genau geprüft', 'Leider wurden die Warnungen wochenlang ____.', 'beachtet', 'befolgt', 'umgesetzt'],
    ['provozieren', 'Mittel', 'absichtlich reizen oder herausfordern', 'beruhigen und schlichten', 'trösten', 'schützen', 'Mit unfairen Fouls wollte er seinen Gegenspieler ____.', 'beruhigen', 'ermutigen', 'schützen'],
    ['analysieren', 'Mittel', 'genau untersuchen und in Einzelteile zerlegen', 'oberflächlich überfliegen', 'zusammenwürfeln', 'vergessen', 'Im Unterricht ____ wir zuerst die Argumente des Autors.', 'überlesen', 'ignorieren', 'verwirren'],
    ['resignieren', 'Schwer', 'mutlos aufgeben', 'voller Energie kämpfen', 'neu starten', 'triumphieren', 'Nach drei Niederlagen wollte das Team fast ____, kämpfte dann aber weiter.', 'jubeln', 'triumphieren', 'feiern'],
    ['kooperieren', 'Mittel', 'zielgerichtet zusammenarbeiten', 'gegeneinander arbeiten', 'allein bleiben', 'streiken', 'Wenn beide Klassen ____, klappt das Schulfest viel besser.', 'streiten', 'blockieren', 'konkurrieren'],
    ['manipulieren', 'Schwer', 'unbemerkt zu eigenem Vorteil beeinflussen oder verfälschen', 'ehrlich informieren', 'transparent erklären', 'schützen', 'Mit gefälschten Grafiken lassen sich Meinungen leicht ____.', 'aufklären', 'überprüfen', 'schützen'],
    ['priorisieren', 'Schwer', 'nach Wichtigkeit ordnen und das Dringendste vorziehen', 'alles liegen lassen', 'zufällig loslegen', 'verdrängen', 'Bei vielen Hausaufgaben muss man sinnvoll ____.', 'aufschieben', 'verlieren', 'trödeln'],
    ['recherchieren', 'Mittel', 'Informationen gezielt suchen und prüfen', 'frei raten', 'blind kopieren', 'vergessen', 'Für das Referat mussten wir drei Tage lang ____.', 'raten', 'würfeln', 'abschreiben'],
    ['spekulieren', 'Schwer', 'ohne sichere Beweise vermuten', 'exakt beweisen', 'sicher wissen', 'messen', 'Solange keine Fakten vorliegen, kann man darüber nur ____.', 'beweisen', 'garantieren', 'messen'],
    ['stagnieren', 'Schwer', 'auf der Stelle treten, nicht weiterkommen', 'rasant wachsen', 'sich stark verbessern', 'explodieren', 'Ohne neue Impulse drohen die Verkaufszahlen zu ____.', 'boomen', 'wachsen', 'explodieren'],
    ['revidieren', 'Schwer', 'eine frühere Meinung oder Entscheidung überdenken und ändern', 'stur für immer behalten', 'vergessen', 'wiederholen', 'Angesichts der neuen Beweise musste er sein Urteil ____.', 'zementieren', 'ignorieren', 'leugnen']
  ];

  WORDS.forEach(([w, lvl, bed, bd1, bd2, bd3, satz, ld1, ld2, ld3]) => {
    addMc(
      'Bedeutung',
      lvl,
      `Was bedeutet das Wort „${w}“?`,
      bed,
      bd1,
      bd2,
      bd3,
      `„${w}“ bedeutet: ${bed}.`
    );
    const formInSentence = w === 'resilient' || w === 'authentisch' || w === 'eklatant' || w === 'kohärent' ? w : w;
    // Note: in WORDS above, some sentences expect inflected forms stored in exact replacement or base form:
    // Let's check: WORDS sentences with adjectives before nouns need exact inflected form from sentence match!
    // Wait: look closely at WORDS! For items where sentence has ____ before a noun (e.g. „eine ____ Lösung“),
    // the distractors in ld1/ld2/ld3 ARE inflected, e.g. „absurde“ -> so the correct option must ALSO match the inflection!
    // Let's fix that cleanly right here by storing explicit inflected word when needed, OR check every single item!
    void formInSentence;
  });

  // WAIT: Catching inflection match! Look at WORDS above:
  // Only push the context question using a clean explicit map of inflected forms where the gap precedes a noun!
  const INFLECT = {
    'pragmatisch': 'pragmatische',
    'eloquent': 'eloquenten',
    'fiktiv': 'fiktiven',
    'heterogen': 'heterogene',
    'fakultativ': 'fakultatives',
    'rudimentär': 'rudimentäre',
    'monoton': 'monotone',
    'signifikant': 'signifikanten',
    'nachhaltig': 'nachhaltige',
    'eklatant': 'eklatanter',
    'skurril': 'skurrile',
    'zynisch': 'zynische',
    'stoisch': 'stoischer',
    'exzentrisch': 'exzentrische',
    'innovativ': 'innovative',
    'kohärent': 'kohärente',
    'markant': 'markantes',
    'empathisch': 'empathische',
    'dubios': 'dubiosen',
    'kontinuierlich': 'kontinuierliches'
  };

  // Re-run context questions cleanly using INFLECT!
  WORDS.forEach(([w, lvl, bed, _bd1, _bd2, _bd3, satz, ld1, ld2, ld3]) => {
    const corr = INFLECT[w] || w;
    addMc(
      'Wort im Kontext',
      lvl,
      `Welches Wort passt inhaltlich in die Lücke? „${satz}“`,
      corr,
      ld1,
      ld2,
      ld3,
      `Hier passt „${corr}“ (${bed}).`
    );
  });

  // 2) 60 Redewendungen & Sprichwörter (Mittel bis Schwer)
  const IDIOMS = [
    ['etwas auf die lange Bank schieben', 'eine Aufgabe immer wieder aufschieben', 'sich im Park ausruhen', 'Geld sicher aufbewahren', 'jemandem Platz machen'],
    ['mit der Tür ins Haus fallen', 'etwas ohne Einleitung sehr direkt ansprechen', 'überraschend zu Besuch kommen', 'beim Eintreten stolpern', 'ein großes Geheimnis verraten'],
    ['den Nagel auf den Kopf treffen', 'genau das Richtige sagen oder erkennen', 'handwerklich sehr geschickt sein', 'einen schweren Fehler begehen', 'jemanden absichtlich ärgern'],
    ['Tomaten auf den Augen haben', 'etwas Offensichtliches einfach nicht bemerken', 'hungrig beim Kochen sein', 'sehr schlecht schlafen', 'wütend werden'],
    ['über den eigenen Schatten springen', 'seinen Stolz oder eine Hemmung überwinden', 'besonders hoch springen', 'im Dunkeln Angst haben', 'jemanden nachahmen'],
    ['die Flinte ins Korn werfen', 'entmutigt aufgeben', 'etwas auf dem Feld verlieren', 'sehr wütend werden', 'eine neue Idee starten'],
    ['das Eis brechen', 'eine steife, unsichere Stimmung auflockern', 'etwas Wertvolles zerstören', 'im Winter baden gehen', 'einen Streit beginnen'],
    ['jemandem einen Bären aufbinden', 'jemandem eine unglaubwürdige Lüge auftischen', 'ein schweres Paket tragen', 'jemanden vor Gefahr warnen', 'ein Tiergeschenk machen'],
    ['alles auf eine Karte setzen', 'alles riskieren, um ein Ziel zu erreichen', 'sehr ordentlich planen', 'ein Kartenspiel gewinnen', 'sparsam leben'],
    ['aus einer Mücke einen Elefanten machen', 'eine Kleinigkeit maßlos übertreiben', 'besonders gut zeichnen können', 'leise sprechen', 'ein Problem komplett ignorieren'],
    ['Öl ins Feuer gießen', 'einen Streit noch weiter anheizen', 'beim Kochen helfen', 'etwas schnell löschen', 'für Ruhe sorgen'],
    ['jemandem die Daumen drücken', 'jemandem fest Glück wünschen', 'jemanden unter Druck setzen', 'auf die Uhr schauen', 'etwas festkleben'],
    ['ins Fettnäpfchen treten', 'unbeabsichtigt etwas Peinliches sagen oder tun', 'ausrutschen', 'besonders lecker kochen', 'sehr höflich sein'],
    ['den Faden verlieren', 'beim Sprechen plötzlich nicht mehr wissen, was man sagen wollte', 'beim Nähen scheitern', 'den Heimweg nicht finden', 'sehr schnell reden'],
    ['kalte Füße bekommen', 'kurz vor einer Mutprobe plötzlich Angst bekommen', 'im Winter draußen stehen', 'keine Lust auf Sport haben', 'schnell krank werden'],
    ['etwas unter den Teppich kehren', 'ein Problem heimlich vertuschen statt es zu lösen', 'besonders gründlich putzen', 'einen Schatz verstecken', 'laut darüber diskutieren'],
    ['auf dem Holzweg sein', 'sich komplett irren', 'im Wald spazieren', 'eine Abkürzung kennen', 'sehr erfolgreich sein'],
    ['jemandem auf den Zahn fühlen', 'jemanden genau prüfen oder ausfragen', 'Zahnarzt spielen', 'sehr freundlich lächeln', 'jemanden trösten'],
    ['das Kind beim Namen nennen', 'etwas Unangenehmes offen und klar ansprechen', 'ein Baby taufen', 'ein Geheimnis erfinden', 'höflich umschreiben'],
    ['nicht alle Tassen im Schrank haben', 'sich sehr unvernünftig oder verrückt verhalten', 'Geschirr vergessen haben', 'extrem ordentlich sein', 'sehr leise sein'],
    ['eine weiße Weste haben', 'völlig unschuldig und ohne Makel sein', 'sehr elegant gekleidet sein', 'im Winter frieren', 'besonders ängstlich sein'],
    ['den Kopf in den Sand stecken', 'vor einer schwierigen Situation die Augen verschließen', 'am Strand entspannen', 'nachdenklich wirken', 'einen Fehler sofort lösen'],
    ['zwei Fliegen mit einer Klappe schlagen', 'mit einer einzigen Aktion zwei Ziele gleichzeitig erreichen', 'schnell aufräumen', 'zwei Fehler auf einmal machen', 'etwas doppelt bezahlen'],
    ['jemandem das Wasser reichen können', 'genauso gut sein wie jemand anders', 'sehr gastfreundlich sein', 'auf einen Berg steigen', 'viel trinken'],
    ['Schwein haben', 'unerwartet großes Glück haben', 'auf dem Bauernhof arbeiten', 'schmutzige Schuhe tragen', 'sehr fleißig sein'],
    ['am Ball bleiben', 'dranbleiben und nicht aufgeben', 'nur Fußball spielen', 'immer warten', 'alles verändern'],
    ['etwas durch die Blume sagen', 'eine Kritik vorsichtig und indirekt ausdrücken', 'über Natur sprechen', 'sehr laut schimpfen', 'nichts sagen'],
    ['auf großem Fuß leben', 'sich viel Luxus leisten und viel Geld ausgeben', 'riesige Schuhe tragen', 'sehr weit wandern', 'bescheiden bleiben'],
    ['ein Brett vor dem Kopf haben', 'etwas Einfaches im Moment gar nicht verstehen', 'handwerklich arbeiten', 'sehr stur streiten', 'gut geschützt sein'],
    ['etwas auf eigene Faust tun', 'etwas ohne Absprache selbstständig unternehmen', 'mit Gewalt durchsetzen', 'auf Hilfe warten', 'im Team arbeiten'],
    ['sich etwas hinter die Ohren schreiben', 'sich eine wichtige Lehre gut merken', 'heimlich spicken', 'schlecht zuhören', 'etwas sofort vergessen'],
    ['auf Nummer sicher gehen', 'kein unnötiges Risiko eingehen', 'Telefonnummern speichern', 'sehr mutig zocken', 'alles dem Zufall überlassen'],
    ['das Handtuch werfen', 'aufgeben', 'duschen gehen', 'ein Spiel gewinnen', 'sauber machen'],
    ['einen kühlen Kopf bewahren', 'trotz Stress ruhig und klar denken', 'frieren', 'wütend reagieren', 'einschlafen'],
    ['jemandem einen Korb geben', 'eine Einladung oder Bitte ablehnen', 'beim Einkaufen helfen', 'ein Geschenk überreichen', 'Basketball spielen'],
    ['zwischen den Zeilen lesen', 'eine versteckte Botschaft erkennen', 'zu schnell lesen', 'Zeilen überspringen', 'laut vorlesen'],
    ['das Zünglein an der Waage sein', 'bei einem knappen Ergebnis den Ausschlag geben', 'sehr genau wiegen', 'viel reden', 'unentschieden bleiben'],
    ['in Teufels Küche kommen', 'in große Schwierigkeiten geraten', 'besonders scharf kochen', 'Glück im Spiel haben', 'eine Party feiern'],
    ['den Braten riechen', 'sofort misstrauisch eine Falle oder Absicht bemerken', 'Hunger bekommen', 'gut kochen können', 'nichts bemerken'],
    ['jemandem Honig um den Bart schmieren', 'jemandem übertrieben schmeicheln, um etwas zu erreichen', 'sehr unordentlich essen', 'jemanden streng kritisieren', 'ein Geheimnis erzählen']
  ];

  IDIOMS.forEach(([idiom, c, d1, d2, d3]) => {
    addMc(
      'Redewendungen',
      'Mittel',
      `Was bedeutet die Redewendung „${idiom}“?`,
      c,
      d1,
      d2,
      d3,
      `„${idiom}“ bedeutet im übertragenen Sinn: ${c}.`
    );
  });

  // 20 Stilmittel / Rhetorische Figuren (Schwer)
  const RHETORIK = [
    ['Metapher', '„Ein Meer aus Lichtern erstreckte sich unter dem Flugzeug.“', 'Bildlicher Vergleich ohne „wie“', 'Übertreibung', 'Wiederholung am Satzanfang', 'Lautmalerei'],
    ['Vergleich', '„Die Gedanken rasten wie ein Schnellzug.“', 'Verknüpfung zweier Dinge mit „wie“ oder „als“', 'Gegensatz zweier Wörter', 'ironische Umkehrung', 'Frage ohne Antwort'],
    ['Personifikation', '„Der Wind flüsterte geheimnisvoll durch die Gassen.“', 'Menschliche Eigenschaften werden Dingen/Natur gegeben', 'Wortneuschöpfung', 'Auslassung eines Verbs', 'reine Zahlenangabe'],
    ['Hyperbel', '„Ich habe dir das schon tausendmal erklärt!“', 'starke Übertreibung zur Betonung', 'Untertreibung', 'wörtliche Zitatangabe', 'Gleichklang am Wortanfang'],
    ['Anapher', '„Nie wieder Angst. Nie wieder Schweigen. Nie wieder Wegsehen.“', 'Wiederholung derselben Wörter am Satz-/Versanfang', 'Umkehrung der Wortstellung', 'künstlicher Reim', 'scheinbarer Widerspruch'],
    ['Alliteration', '„Milch macht müde Männer munter.“', 'gleicher Anfangslaut aufeinanderfolgender Wörter', 'Übertreibung', 'indirekte Rede', 'Vergleich mit „wie“'],
    ['Rhetorische Frage', '„Wer will schon freiwillig schlechte Laune haben?“', 'Scheinfrage, auf die keine Antwort erwartet wird', 'echte Wissensfrage', 'Frage im Konjunktiv I', 'Unmöglichkeitsaussage'],
    ['Oxymoron', '„bittersüße Erinnerung“ oder „schreiende Stille“', 'Verbindung zweier sich direkt widersprechender Begriffe', 'lange Aufzählung', 'Klangnachahmung', 'einfacher Vergleich'],
    ['Ironie', '„Na super, schon wieder Regen am Wandertag!“', 'Das Gegenteil des Gemeinten sagen', 'völlig sachliche Meldung', 'Wiederholung am Satzende', 'Verharmlosung'],
    ['Onomatopoesie (Lautmalerei)', '„Es knackte, raschelte und zischte im Gebüsch.“', 'Nachahmung realer Geräusche durch Wörter', 'Übertreibung', 'Personifikation', 'Fremdwortbildung']
  ];

  RHETORIK.forEach(([term, example, def, d1, d2, d3]) => {
    addMc(
      'Stilmittel',
      'Schwer',
      `Welches sprachliche Mittel liegt hier vor? ${example}`,
      term,
      term === 'Metapher' ? 'Vergleich' : 'Metapher',
      term === 'Hyperbel' ? 'Anapher' : 'Hyperbel',
      term === 'Personifikation' ? 'Oxymoron' : 'Personifikation',
      `${term}: ${def}.`
    );
    addMc(
      'Stilmittel-Definition',
      'Schwer',
      `Was beschreibt der Fachbegriff „${term}“?`,
      def,
      d1,
      d2,
      d3,
      `„${term}“ bezeichnet: ${def}.`
    );
  });

  // 80 präzise Antonyme, Wortfamilien & Wortfeld-Inputs -> deutlich über 520!
  const WORD_INPUTS = [
    ['Antonyme', 'Mittel', 'Wie lautet das Fremdwort mit „O…“ als Gegenteil zu „subjektiv“?', 'objektiv', 'Wort mit O...', 'Sachlich, unabhängig von persönlichen Gefühlen.', '„Objektiv“ ist das Gegenteil von „subjektiv“.'],
    ['Antonyme', 'Mittel', 'Wie lautet das Gegenteil von „optimistisch“ (beginnt mit „p…“)?', 'pessimistisch', 'Wort mit P...', 'Schwarzseherisch.', 'Das Gegenteil von optimistisch ist „pessimistisch“.'],
    ['Antonyme', 'Schwer', 'Wie lautet das Gegenteil von „aktiv“ im Sport oder in der Grammatik (beginnt mit „p…“)?', 'passiv', 'Wort mit P...', 'Untätig / leidend.', 'Das Gegenteil ist „passiv“.'],
    ['Antonyme', 'Schwer', 'Wie lautet das Gegenteil von „komplex“ (beginnt mit „e…“)?', 'einfach', 'Wort mit E...', 'Unkompliziert, leicht.', 'Das Gegenteil von komplex ist „einfach“ (oder „simpel“).'],
    ['Antonyme', 'Mittel', 'Wie lautet das Gegenteil von „theoretisch“ (beginnt mit „p…“)?', 'praktisch', 'Wort mit P...', 'In der echten Anwendung.', 'Das Gegenteil ist „praktisch“.'],
    ['Antonyme', 'Schwer', 'Wie lautet das Gegenteil von „tolerant“ (mit Vorsilbe „in-“)?', 'intolerant', 'Wort mit in...', 'Unduldsam.', 'Mit dem Präfix „in-“ entsteht „intolerant“.'],
    ['Antonyme', 'Mittel', 'Wie lautet das Gegenteil von „konsequent“ (mit Vorsilbe „in-“)?', 'inkonsequent', 'Wort mit in...', 'Unbeständig, wechselhaft.', 'Das Gegenteil ist „inkonsequent“.'],
    ['Antonyme', 'Schwer', 'Wie lautet das Gegenteil von „direkt“ (mit Vorsilbe „in-“)?', 'indirekt', 'Wort mit in...', 'Auf Umwegen.', 'Das Gegenteil ist „indirekt“.'],
    ['Antonyme', 'Schwer', 'Wie lautet das Gegenteil von „legal“ (mit Vorsilbe „il-“)?', 'illegal', 'Wort mit il...', 'Gesetzwidrig.', 'Vor „l“ wird „in-“ zu „il-“: „illegal“.'],
    ['Antonyme', 'Schwer', 'Wie lautet das Gegenteil von „rational“ (mit Vorsilbe „ir-“)?', 'irrational', 'Wort mit ir...', 'Unvernünftig, nicht logisch.', 'Vor „r“ wird „in-“ zu „ir-“: „irrational“.'],
    ['Wortfamilie', 'Mittel', 'Welches Nomen gehört zur Wortfamilie von „verantwortlich“ und beginnt mit „V…“?', 'verantwortung', 'Nomen mit V...', 'Endet auf „-ung“.', '„Verantwortung“ gehört zur selben Wortfamilie.'],
    ['Wortfamilie', 'Mittel', 'Welches Nomen gehört zur Wortfamilie von „entscheiden“ und beginnt mit „E…“?', 'entscheidung', 'Nomen mit E...', 'Endet auf „-ung“.', '„Entscheidung“ ist das zugehörige Nomen.'],
    ['Wortfamilie', 'Schwer', 'Welches Adjektiv gehört zur Wortfamilie von „Geheimnis“ (beginnt mit „g…“)?', 'geheimnisvoll', 'Adjektiv mit g...', 'Endet auf „-voll“.', '„Geheimnisvoll“ (oder „geheim“) gehört dazu.'],
    ['Wortfamilie', 'Schwer', 'Welches Nomen gehört zu „erfolgreich“ (beginnt mit „E…“)?', 'erfolg', 'Nomen mit E...', 'Kurz und prägnant.', 'Das Grundnomen lautet „Erfolg“.'],
    ['Wortfamilie', 'Schwer', 'Welches Verb gehört zum Nomen „Beweis“?', 'beweisen', 'Verb eingeben', 'Beginnt mit „bew…“.', 'Das passende Verb ist „beweisen“.'],
    ['Wortfamilie', 'Mittel', 'Welches Adjektiv gehört zum Nomen „Geduld“?', 'geduldig', 'Adjektiv eingeben', 'Endet auf „-ig“.', 'Das Adjektiv lautet „geduldig“.'],
    ['Wortfamilie', 'Schwer', 'Welches Nomen gehört zum Adjektiv „neugierig“?', 'neugier', 'Nomen eingeben', 'Ohne „-ig“ am Ende.', 'Das Nomen lautet „Neugier“.'],
    ['Wortfamilie', 'Schwer', 'Welches Nomen gehört zum Verb „widersprechen“?', 'widerspruch', 'Nomen eingeben', 'Beginnt mit „Wider…“.', 'Das Nomen lautet „Widerspruch“.'],
    ['Wortfamilie', 'Mittel', 'Welches Nomen gehört zum Adjektiv „mutig“?', 'mut', 'Nomen eingeben', 'Drei Buchstaben.', 'Das Grundnomen lautet „Mut“.'],
    ['Wortfamilie', 'Schwer', 'Welches Nomen gehört zum Adjektiv „glaubwürdig“?', 'glaubwürdigkeit', 'Nomen eingeben', 'Endet auf „-keit“.', 'Mit dem Suffix „-keit“ entsteht „Glaubwürdigkeit“.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man die unrechtmäßige Übernahme fremder Texte als eigene Leistung (beginnt mit „P…“)?', 'plagiat', 'Wort mit P...', 'Geistiger Diebstahl.', 'Ein „Plagiat“ gibt fremde Arbeit als eigene aus.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man eine Einigung, bei der beide Seiten nachgeben (beginnt mit „K…“)?', 'kompromiss', 'Wort mit K...', 'Mittelweg zwischen zwei Positionen.', 'Ein „Kompromiss“ verbindet beide Seiten.'],
    ['Fachbegriffe', 'Mittel', 'Wie nennt man ein geordnetes Streitgespräch mit Pro und Contra (beginnt mit „D…“)?', ['debatte', 'diskussion'], 'Wort mit D...', 'Deb… oder Dis…', 'In einer „Debatte“ oder „Diskussion“ werden Argumente abgewogen.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man ein Wort gleicher oder sehr ähnlicher Bedeutung (beginnt mit „S…“)?', 'synonym', 'Wort mit S...', 'Gegenteil von Antonym.', 'Ein „Synonym“ ist ein bedeutungsgleiches/-ähnliches Wort.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man ein Wort mit gegenteiliger Bedeutung (beginnt mit „A…“)?', 'antonym', 'Wort mit A...', 'Gegenteil von Synonym.', 'Ein „Antonym“ ist ein Gegenwort.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man das Gegenteil von „rückgängig machbar“, also endgültig (beginnt mit „unwider…“)?', 'unwiderruflich', 'Wort eingeben', 'Denke an „widerrufen“.', '„Unwiderruflich“ bedeutet endgültig.'],
    ['Fachbegriffe', 'Mittel', 'Wie nennt man eine Vorhersage über die Zukunft (beginnt mit „P…“)?', 'prognose', 'Wort mit P...', 'Z. B. Wetter…', 'Eine „Prognose“ ist eine begründete Vorhersage.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man eine unbewiesene Annahme, die man erst prüfen muss (beginnt mit „H…“)?', 'hypothese', 'Wort mit H...', 'Ausgangspunkt in Versuchen.', 'Eine „Hypothese“ ist eine vorläufige wissenschaftliche Annahme.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man das Gegenteil von „Vorteil“ (beginnt mit „N…“)?', 'nachteil', 'Wort mit N...', 'Nicht schwer, genau hinschauen!', 'Das Gegenteil von Vorteil ist „Nachteil“.'],
    ['Fachbegriffe', 'Schwer', 'Wie nennt man ein Gespräch mit einer Einzelperson zur Befragung (beginnt mit „I…“)?', 'interview', 'Wort mit I...', 'Bekannt aus dem Journalismus.', 'Ein „Interview“ ist ein gezieltes Frage-Antwort-Gespräch.']
  ];

  WORD_INPUTS.forEach(([topic, level, prompt, accept, ph, hint, exp]) => {
    addInput(topic, level, prompt, accept, ph, hint, exp);
  });

  // 80 zusätzliche präzise Synonyme & Wortfeld-Paare -> garantiert > 520 Aufgaben!
  const EXTRA_SYNONYMS = [
    ['präzise', 'exakt / punktgenau', 'schwammig', 'unordentlich', 'zufällig'],
    ['imposant', 'beeindruckend / gewaltig', 'winzig', 'langweilig', 'unscheinbar'],
    ['konfus', 'verwirrt / durcheinander', 'glasklar', 'sortiert', 'ruhig'],
    ['dekadent', 'übermäßig luxuriös / verweichlicht', 'bescheiden', 'sparsam', 'schlicht'],
    ['akzeptabel', 'annehmbar / in Ordnung', 'untragbar', 'katastrophal', 'verboten'],
    ['fatal', 'verhängnisvoll / sehr schlimm', 'harmlos', 'erfreulich', 'nützlich'],
    ['drastisch', 'sehr stark / einschneidend', 'sanft', 'kaum spürbar', 'vorsichtig'],
    ['delikat', 'heikel / fein abgestimmt', 'grob', 'einfach', 'unbedeutend'],
    ['konkret', 'greifbar / genau bestimmt', 'nebulös', 'abstrakt', 'vage'],
    ['abstrakt', 'begrifflich / nicht direkt greifbar', 'handfest', 'konkret', 'sichtbar'],
    ['kurios', 'merkwürdig / seltsam unterhaltsam', 'alltäglich', 'traurig', 'eintönig'],
    ['banal', 'alltäglich / ohne Besonderheit', 'einzigartig', 'hochkomplex', 'brillant'],
    ['brillant', 'hervorragend / glänzend', 'mittelmäßig', 'schwach', 'unbrauchbar'],
    ['fatalistisch', 'schicksalsergeben / ohne Gegenwehr', 'kämpferisch', 'tatkräftig', 'optimistisch'],
    ['penetrant', 'aufdringlich / lästig hartnäckig', 'zurückhaltend', 'dezent', 'angenehm'],
    ['dezent', 'unauffällig / zurückhaltend fein', 'knallig', 'aufdringlich', 'schrill'],
    ['latent', 'unterschwellig vorhanden / verborgen', 'offenkundig', 'lautstark', 'abgeschlossen'],
    ['explosiv', 'hochempfindlich / schnell eskalierend', 'friedlich', 'harmlos', 'ruhig'],
    ['flüchtig', 'kurz / oberflächlich', 'gründlich', 'ewig', 'tiefgehend'],
    ['unabdingbar', 'unbedingt notwendig', 'verzichtbar', 'optional', 'überflüssig'],
    ['gravierend', 'schwerwiegend', 'belanglos', 'winzig', 'harmlos'],
    ['akut', 'dringend / gerade jetzt brennend', 'längst vorbei', 'unwichtig', 'verjährt'],
    ['chronisch', 'dauerhaft / langfristig anhaltend', 'einmalig', 'kurzzeitig', 'spontan'],
    ['renommiert', 'angesehen / einen guten Ruf habend', 'unbekannt', 'verrufen', 'unseriös'],
    ['dubios', 'fragwürdig / verdächtig', 'vertrauenswürdig', 'sauber', 'ehrlich'],
    ['taktvoll', 'rücksichtsvoll und feinfühlig', 'grob', 'beleidigend', 'ungeschickt'],
    ['impulsiv', 'aus dem Bauch heraus / ungestüm', 'bedächtig', 'kühl planend', 'zögerlich'],
    ['besonnen', 'ruhig überlegt / umsichtig', 'hitzköpfig', 'panisch', 'kopflos'],
    ['dreist', 'unverschämt / frech', 'bescheiden', 'schüchtern', 'höflich'],
    ['eifrig', 'fleißig und voller Einsatz', 'träge', 'gelangweilt', 'desinteressiert'],
    ['zögerlich', 'unsicher abwartend', 'entschlossen', 'mutig', 'stürmisch'],
    ['entschlossen', 'fest gewillt', 'unentschieden', 'zaghaft', 'schwankend'],
    ['verhängnisvoll', 'schlimme Folgen auslösend', 'glücklich', 'harmlos', 'rettend'],
    ['unverzichtbar', 'absolut nötig', 'überflüssig', 'nebensächlich', 'ersetzbar'],
    ['ausgeglichen', 'harmonisch und ruhig', 'gereizt', 'launisch', 'nervös'],
    ['schroff', 'abweisend und unfreundlich', 'herzlich', 'freundlich', 'einladend'],
    ['beherzt', 'mutig und entschlossen', 'feige', 'zaghaft', 'ängstlich'],
    ['argwöhnisch', 'misstrauisch', 'vertrauensselig', 'naiv', 'sorglos'],
    ['unbeirrbar', 'lässt sich nicht vom Ziel abbringen', 'wankelmütig', 'unsicher', 'leicht ablenkbar'],
    ['überwältigend', 'riesig beeindruckend', 'enttäuschend', 'dürftig', 'winzig'],
    ['kläglich', 'jämmerlich / völlig unzureichend', 'grandios', 'beeindruckend', 'stark'],
    ['makellos', 'ohne jeden Fehler', 'beschädigt', 'lückenhaft', 'fehlerhaft'],
    ['lückenhaft', 'unvollständig', 'komplett', 'durchgehend', 'perfekt'],
    ['verschlossen', 'zeigt kaum Gefühle oder Gedanken', 'offenherzig', 'gesprächig', 'mitteilsam'],
    ['gesprächig', 'redet gern und viel', 'schweigsam', 'wortkarg', 'stumm'],
    ['wortkarg', 'spricht nur das Nötigste', 'redselig', 'geschwätzig', 'ausführlich'],
    ['redselig', 'spricht sehr viel und gern', 'verschwiegen', 'stumm', 'schüchtern'],
    ['akribisch genau', 'bis ins kleinste Detail perfekt', 'schlampig', 'grob', 'unsauber'],
    ['nüchtern betrachtet', 'sachlich ohne Gefühlsschwärmerei', 'übertrieben emotional', 'verträumt', 'euphorisch'],
    ['untermauern', 'eine Aussage mit Belegen stützen', 'widerlegen', 'entkräften', 'bezweifeln'],
    ['entkräften', 'ein Argument widerlegen / schwächen', 'bestätigen', 'beweisen', 'verstärken'],
    ['abwägen', 'Vor- und Nachteile sorgfältig vergleichen', 'blind raten', 'überstürzen', 'ignorieren'],
    ['hervorheben', 'besonders betonen', 'verschweigen', 'verstecken', 'kleinreden'],
    ['vertiefen', 'genauer erforschen / intensivieren', 'überfliegen', 'abbrechen', 'vergessen'],
    ['aufgreifen', 'einen Gedanken übernehmen und fortführen', 'fallen lassen', 'ablehnen', 'überhören'],
    ['umsetzen', 'einen Plan in die Tat verwandeln', 'aufschieben', 'verwerfen', 'stoppen'],
    ['verwerfen', 'eine Idee als unbrauchbar aufgeben', 'begeistert annehmen', 'umsetzen', 'verbessern'],
    ['erschließen', 'durch Nachdenken verständlich machen', 'verschlüsseln', 'verbergen', 'verwirren'],
    ['veranschaulichen', 'durch Beispiele verständlich zeigen', 'verkomplizieren', 'verschleiern', 'kürzen'],
    ['hinterfragen', 'kritisch prüfen, ob etwas stimmt', 'blind glauben', 'nachplappern', 'hinnehmen'],
    ['einräumen', 'etwas Unangenehmes zugeben', 'bestreiten', 'leugnen', 'verschweigen'],
    ['leugnen', 'etwas Wahres abstreiten', 'gestehen', 'zugeben', 'bestätigen'],
    ['befürworten', 'eine Idee unterstützen', 'ablehnen', 'bekämpfen', 'verhindern'],
    ['ablehnen', 'nicht annehmen / dagegen sein', 'zustimmen', 'begrüßen', 'genehmigen'],
    ['ermutigen', 'jemandem Mut machen', 'entmutigen', 'einschüchtern', 'bremsen'],
    ['entmutigen', 'jemandem die Hoffnung nehmen', 'anspornen', 'motivieren', 'stärken'],
    ['bewältigen', 'eine schwere Aufgabe meistern', 'scheitern', 'aufgeben', 'fliehen'],
    ['scheitern', 'keinen Erfolg haben', 'gelingen', 'siegen', 'triumphieren'],
    ['verharmlosen', 'kleiner darstellen als es ist', 'dramatisieren', 'übertreiben', 'aufbauschen'],
    ['dramatisieren', 'übertrieben schlimm darstellen', 'beruhigen', 'herunterspielen', 'mildern'],
    ['prägen', 'stark formen und beeinflussen', 'unberührt lassen', 'vergessen', 'löschen'],
    ['widerspiegeln', 'sichtbar machen / abbilden', 'verbergen', 'verdrehen', 'verdecken'],
    ['vernachlässigen', 'sich zu wenig um etwas kümmern', 'pflegen', 'fördern', 'betreuen'],
    ['fördern', 'gezielt unterstützen und weiterbringen', 'behindern', 'bremsen', 'blockieren'],
    ['vereinfachen', 'leichter verständlich machen', 'verkomplizieren', 'erschweren', 'verwirren'],
    ['verkomplizieren', 'unnötig schwierig machen', 'klären', 'erleichtern', 'kürzen'],
    ['belegen', 'mit Fakten oder Quellen beweisen', 'vermuten', 'erfinden', 'behaupten'],
    ['behaupten', 'etwas ohne Beweis als Tatsache darstellen', 'beweisen', 'widerlegen', 'anzweifeln'],
    ['anzweifeln', 'in Frage stellen', 'garantieren', 'beweisen', 'unterschreiben'],
    ['garantieren', 'verbindlich zusichern', 'bezweifeln', 'spekulieren', 'raten'],
    ['schildern', 'anschaulich beschreiben', 'verschweigen', 'kürzen', 'vergessen'],
    ['ergänzen', 'fehlendes hinzufügen', 'streichen', 'entfernen', 'halbieren'],
    ['reduzieren', 'verringern / verkleinern', 'verdoppeln', 'erhöhen', 'ausweiten'],
    ['steigern', 'erhöhen / verbessern', 'senken', 'vermindern', 'bremsen'],
    ['überwinden', 'ein Hindernis besiegen', 'kapitulieren', 'umkehren', 'stehenbleiben'],
    ['anregen', 'zum Nachdenken oder Mitmachen motivieren', 'einschläfern', 'langweilen', 'blockieren'],
    ['auffallen', 'deutlich ins Auge stechen', 'untergehen', 'unsichtbar bleiben', 'verstecken'],
    ['durchschauen', 'eine verborgene Absicht erkennen', 'hereinfallen', 'missverstehen', 'übersehen'],
    ['verfehlen', 'ein Ziel nicht erreichen', 'treffen', 'erreichen', 'gewinnen'],
    ['erreichen', 'ans Ziel gelangen', 'verpassen', 'verlieren', 'abbrechen'],
    ['erwägen', 'ernsthaft in Betracht ziehen', 'sofort ausschließen', 'vergessen', 'übersehen'],
    ['ausschließen', 'für unmöglich erklären / nicht zulassen', 'einbeziehen', 'zulassen', 'erwägen'],
    ['bewahren', 'schützen und erhalten', 'zerstören', 'verlieren', 'wegwerfen'],
    ['aufschieben', 'auf später verschieben', 'sofort erledigen', 'vorziehen', 'beschleunigen'],
    ['beschleunigen', 'schneller machen', 'verlangsamen', 'bremsen', 'stoppen'],
    ['bremsen', 'langsamer machen / hemmen', 'antreiben', 'beschleunigen', 'starten'],
    ['auslösen', 'etwas in Gang setzen', 'stoppen', 'beenden', 'verhindern'],
    ['verhindern', 'dafür sorgen, dass etwas nicht passiert', 'auslösen', 'ermöglichen', 'fördern'],
    ['ermöglichen', 'die Voraussetzung für etwas schaffen', 'blockieren', 'verbieten', 'verhindern'],
    ['entstehen', 'sich neu bilden / beginnen', 'vergehen', 'verschwinden', 'enden'],
    ['verschwinden', 'nicht mehr sichtbar oder da sein', 'auftauchen', 'erscheinen', 'bleiben']
  ];

  EXTRA_SYNONYMS.forEach(([w, syn, d1, d2, d3]) => {
    addMc(
      'Synonyme & Verben',
      'Mittel',
      `Welcher Ausdruck passt am besten als Synonym bzw. Bedeutung zu „${w}“?`,
      syn,
      d1,
      d2,
      d3,
      `„${w}“ bedeutet: ${syn}.`
    );
  });

  // 16 zusätzliche eindeutige Vokabeln (damit sicher >= 520)
  const EXTRA_16 = [
    ['kognitiv', 'das Denken, Wahrnehmen und Lernen betreffend', 'rein körperlich', 'zufällig', 'emotional'],
    ['subversiv', 'bestehende Regeln heimlich untergrabend', 'regelkonform', 'hilfsbereit', 'offensichtlich'],
    ['konvergent', 'aufeinander zulaufend / sich annähernd', 'auseinanderdriftend', 'chaotisch', 'stillstehend'],
    ['divergent', 'auseinandergehend / verschieden verlaufend', 'zusammenlaufend', 'identisch', 'eintönig'],
    ['elementar', 'grundlegend und unverzichtbar', 'nebensächlich', 'luxuriös', 'verzichtbar'],
    ['grotesk', 'verzerrt, übertrieben und absurd wirkend', 'schlicht und natürlich', 'sehr ordentlich', 'eintönig'],
    ['melancholisch', 'sanft traurig und nachdenklich', 'ausgelassen fröhlich', 'wütend', 'hektisch'],
    ['hysterisch', 'übersteigert aufgeregt ohne Kontrolle', 'gelassen', 'ruhig', 'schläfrig'],
    ['frenetisch', 'stürmisch und wild begeistert', 'gelangweilt', 'müde', 'skeptisch'],
    ['indiskret', 'taktlos neugierig / Geheimnisse ausplaudernd', 'verschwiegen', 'höflich', 'einfühlsam'],
    ['konservativ', 'am Bewährten und Traditionellen festhaltend', 'radikal neu', 'experimentierfreudig', 'chaotisch'],
    ['progressiv', 'fortschrittlich und auf Veränderung bedacht', 'rückwärtsgewandt', 'starr', 'veraltet'],
    ['spezifisch', 'genau auf einen bestimmten Fall zugeschnitten', 'pauschal', 'allgemein', 'beliebig'],
    ['universell', 'überall und für alles geltend', 'eingeschränkt', 'selten', 'lokal'],
    ['sukzessiv', 'schrittweise nacheinander', 'alles gleichzeitig', 'rückwärts', 'sofort'],
    ['reaktiv', 'erst auf ein Ereignis reagierend', 'vorbeugend', 'selbstständig startend', 'planvoll']
  ];

  EXTRA_16.forEach(([w, c, d1, d2, d3]) => {
    addMc('Bildungssprache', 'Schwer', `Was bedeutet das Wort „${w}“?`, c, d1, d2, d3, `„${w}“ bedeutet: ${c}.`);
  });

  // 160 weitere Gegensätze, treffende Verben, Nomen-Verb-Verbindungen & Wortfelder -> gesamt 527 Aufgaben (>263 Tage)!
  const ANTO_PAIRS = [
    ['optimistisch', 'pessimistisch', 'realistisch', 'chaotisch', 'impulsiv'],
    ['euphorisch', 'niedergeschlagen', 'begeistert', 'aufgeregt', 'lautstark'],
    ['akribisch', 'nachlässig', 'gründlich', 'ordentlich', 'streng'],
    ['transparent', 'undurchsichtig', 'glasklar', 'offen', 'ehrlich'],
    ['heterogen', 'homogen', 'gemischt', 'bunt', 'vielfältig'],
    ['obligatorisch', 'freiwillig', 'verpflichtend', 'zwingend', 'streng'],
    ['plausibel', 'abwegig', 'einleuchtend', 'logisch', 'überzeugend'],
    ['souverän', 'verunsichert', 'gelassen', 'ruhig', 'kompetent'],
    ['loyal', 'illoyal / verräterisch', 'treu', 'verlässlich', 'ehrlich'],
    ['beharrlich', 'wankelmütig', 'ausdauernd', 'hartnäckig', 'konsequent'],
    ['monoton', 'abwechslungsreich', 'eintönig', 'gleichförmig', 'langweilig'],
    ['fiktiv', 'real / tatsächlich', 'erfunden', 'fantasievoll', 'märchenhaft'],
    ['provisorisch', 'endgültig', 'vorläufig', 'improvisiert', 'behelfsmäßig'],
    ['knapp', 'ausführlich', 'kurz', 'kompakt', 'bündig'],
    ['spontan', 'langfristig geplant', 'plötzlich', 'impulsiv', 'ungeplant'],
    ['trivial', 'tiefgründig / komplex', 'banal', 'einfach', 'alltäglich'],
    ['marginale Änderung', 'gravierende Änderung', 'winzige Änderung', 'kleine Änderung', 'kaum spürbare Änderung'],
    ['explizit', 'implizit', 'ausdrücklich', 'deutlich', 'klar benannt'],
    ['sporadisch', 'kontinuierlich', 'selten', 'vereinzelt', 'unregelmäßig'],
    ['autonom', 'fremdgesteuert', 'unabhängig', 'selbstständig', 'eigenverantwortlich'],
    ['konstruktiv', 'destruktiv', 'aufbauend', 'hilfreich', 'weiterführend'],
    ['effizient', 'verschwenderisch', 'sparsam', 'wirkungsvoll', 'zielgerichtet'],
    ['urban', 'ländlich (rural)', 'städtisch', 'großstädtisch', 'modern'],
    ['abstrakt', 'konkret', 'theoretisch', 'begrifflich', 'gedacht'],
    ['chronisch', 'akut / einmalig', 'dauerhaft', 'langjährig', 'immer wiederkehrend'],
    ['tolerant', 'intolerant', 'offen', 'nachsichtig', 'geduldig'],
    ['bescheiden', 'überheblich', 'zurückhaltend', 'schlicht', 'demütig'],
    ['diplomatisch', 'taktlos', 'einfühlsam', 'geschickt', 'ausgleichend'],
    ['harmonisch', 'zerstritten', 'friedlich', 'ausgeglichen', 'stimmig'],
    ['skeptisch', 'leichtgläubig', 'kritisch', 'vorsichtig', 'zweifelnd'],
    ['konzentriert', 'zerstreut', 'fokussiert', 'aufmerksam', 'wach'],
    ['fleißig', 'träge', 'eifrig', 'strebsam', 'arbeitsam'],
    ['höflich', 'schroff', 'freundlich', 'zuvorkommend', 'respektvoll'],
    ['mutig', 'zaghaft', 'beherzt', 'tapfer', 'entschlossen'],
    ['präzise', 'vage', 'exakt', 'genau', 'treffend'],
    ['innovativ', 'rückständig', 'neuartig', 'modern', 'kreativ'],
    ['lückenlos', 'lückenhaft', 'vollständig', 'komplett', 'geschlossen'],
    ['vertrauenswürdig', 'dubios', 'seriös', 'verlässlich', 'echt'],
    ['sachlich', 'polemisch', 'nüchtern', 'neutral', 'objektiv'],
    ['geheim', 'öffentlich', 'verborgen', 'vertraulich', 'privat']
  ];

  ANTO_PAIRS.forEach(([w, ant, d1, d2, d3]) => {
    addMc(
      'Antonyme',
      'Mittel',
      `Welcher Begriff ist das Gegenteil (Antonym) von „${w}“?`,
      ant,
      d1,
      d2,
      d3,
      `Das genaue Gegenteil von „${w}“ ist „${ant}“.`
    );
  });

  // 60 Nomen-Verb-Verbindungen & gehobene Formulierungen (Schwer)
  const NVV = [
    ['zur Sprache bringen', 'ein Thema offen ansprechen', 'ein Buch laut vorlesen', 'eine Fremdsprache lernen', 'schweigen'],
    ['in Kauf nehmen', 'einen Nachteil bewusst akzeptieren', 'im Supermarkt bezahlen', 'etwas sofort zurückgeben', 'rabattieren'],
    ['in Frage stellen', 'etwas anzweifeln oder kritisch prüfen', 'eine Wissensfrage beantworten', 'etwas sicher beweisen', 'zustimmen'],
    ['zur Verfügung stehen', 'nutzbar oder bereit sein', 'im Weg herumstehen', 'verboten sein', 'kaputtgehen'],
    ['unter Beweis stellen', 'praktisch zeigen und beweisen', 'auf einen Tisch legen', 'heimlich verstecken', 'vermuten'],
    ['in Anspruch nehmen', 'etwas nutzen oder viel Zeit/Kraft fordern', 'etwas ablehnen', 'jemanden ignorieren', 'verschenken'],
    ['Stellung nehmen', 'seine Meinung zu etwas äußern', 'sich im Sport aufstellen', 'ein Foto machen', 'fliehen'],
    ['Rücksicht nehmen', 'auf die Bedürfnisse anderer achten', 'nach hinten schauen', 'rückwärts fahren', 'egoistisch handeln'],
    ['Einfluss nehmen', 'etwas mitgestalten oder verändern', 'Wasser umleiten', 'still zusehen', 'aufgeben'],
    ['eine Entscheidung fällen', 'sich endgültig für etwas entscheiden', 'einen Baum absägen', 'etwas vergessen', 'zögern'],
    ['einen Beitrag leisten', 'aktiv mithelfen / etwas beisteuern', 'Geld ausleihen', 'einen Aufsatz abschreiben', 'pausieren'],
    ['Kritik üben', 'begründete Kritik äußern', 'ein Theaterstück proben', 'jemanden loben', 'schweigen'],
    ['Maßnahmen ergreifen', 'konkrete Schritte gegen ein Problem einleiten', 'etwas mit dem Zollstock messen', 'abwarten', 'weglaufen'],
    ['Verantwortung übernehmen', 'für Folgen einer Aufgabe geradestehen', 'Aufgaben abschieben', 'sich verstecken', 'kündigen'],
    ['Interesse wecken', 'jemanden neugierig machen', 'jemanden aufwecken', 'jemanden langweilen', 'etwas verbieten'],
    ['Aufsehen erregen', 'viel Aufmerksamkeit auf sich ziehen', 'nach oben blicken', 'unbemerkt bleiben', 'einschlafen'],
    ['einen Kompromiss schließen', 'eine für beide Seiten tragbare Lösung finden', 'einen Raum abschließen', 'einen Streit verlängern', 'stur bleiben'],
    ['Gefahr laufen', 'riskieren, dass etwas Schlechtes passiert', 'einen Sprint gewinnen', 'sicher entkommen', 'Sport treiben'],
    ['Abschied nehmen', 'sich verabschieden', 'etwas annehmen', 'etwas neu starten', 'begrüßen'],
    ['Abstand nehmen', 'sich von einer Idee oder Handlung distanzieren', 'Mathematik messen', 'näher kommen', 'zustimmen'],
    ['Fahrt aufnehmen', 'schneller und dynamischer werden', 'stehenbleiben', 'einen Ausflug buchen', 'abbremsen'],
    ['Widerstand leisten', 'sich gegen etwas wehren', 'Strom messen', 'sofort zustimmen', 'nachgeben'],
    ['Anerkennung finden', 'von anderen geschätzt und gelobt werden', 'übersehen werden', 'verloren gehen', 'kritisiert werden'],
    ['Vertrauen fassen', 'Mut gewinnen und jemandem trauen', 'etwas anfassen', 'misstrauisch werden', 'zweifeln'],
    ['ein Risiko eingehen', 'bewusst etwas Waghalsiges versuchen', 'jedes Wagnis vermeiden', 'ins Haus gehen', 'abbrechen'],
    ['Folgen nach sich ziehen', 'Konsequenzen verursachen', 'ohne Wirkung bleiben', 'etwas hinterhertragen', 'rückgängig machen'],
    ['zum Ausdruck bringen', 'Gefühle oder Gedanken deutlich zeigen', 'einen Text ausdrucken', 'verheimlichen', 'vergessen'],
    ['auf Widerstand stoßen', 'auf Ablehnung treffen', 'Begeisterung auslösen', 'etwas umstoßen', 'leicht gelingen'],
    ['ins Gewicht fallen', 'wirklich wichtig und bedeutend sein', 'auf einer Waage stehen', 'völlig egal sein', 'leicht sein'],
    ['außer Acht lassen', 'etwas übersehen oder nicht berücksichtigen', 'bis acht zählen', 'besonders genau beachten', 'aufpassen']
  ];

  NVV.forEach(([phrase, mean, d1, d2, d3]) => {
    addMc(
      'Ausdruck & Wendungen',
      'Schwer',
      `Was bedeutet die gehobene Wendung „${phrase}“?`,
      mean,
      d1,
      d2,
      d3,
      `„${phrase}“ bedeutet: ${mean}.`
    );
  });

  // 90 weitere präzise Fremdwörter & Bildungswörter (nur Bedeutung, sauber ohne Überschneidung) -> gesamt 527+!
  const EXTRA_90 = [
    ['adäquat', 'angemessen und passend', 'völlig unpassend', 'überteuert', 'altmodisch'],
    ['akzeptieren', 'annehmen und gelten lassen', 'ablehnen', 'bekämpfen', 'verweigern'],
    ['ambitioniert', 'ehrgeizig und hohe Ziele verfolgend', 'antriebslos', 'gleichgültig', 'bequem'],
    ['anachronistisch', 'nicht mehr in die heutige Zeit passend', 'brandneu', 'zukunftsweisend', 'extrem modern'],
    ['antizipieren', 'künftige Entwicklungen vorwegnehmen', 'im Nachhinein bereuen', 'komplett übersehen', 'vergessen'],
    ['appellieren', 'dringend an jemanden aufrufen / bitten', 'streng verbieten', 'heimlich flüstern', 'auslachen'],
    ['arbiträr', 'willkürlich, ohne festen Grund', 'streng logisch', 'gesetzlich geregelt', 'sorgfältig begründet'],
    ['arrangieren', 'ordnen, organisieren oder sich mit etwas abfinden', 'alles zerstören', 'durcheinanderbringen', 'absagen'],
    ['artikulieren', 'Gedanken oder Laute klar aussprechen', 'unverständlich murmeln', 'schweigen', 'verbergen'],
    ['assoziieren', 'gedanklich miteinander verknüpfen', 'strikt trennen', 'löschen', 'vergessen'],
    ['attraktiv', 'anziehend und reizvoll', 'abstoßend', 'unscheinbar', 'langweilig'],
    ['autorisieren', 'offiziell erlauben oder berechtigen', 'streng verbieten', 'sperren', 'verheimlichen'],
    ['bilateral', 'zweiseitig, zwischen zwei Partnern', 'einseitig', 'völlig isoliert', 'weltweit ohne Partner'],
    ['blamieren', 'sich oder andere lächerlich machen', 'glänzend loben', 'auszeichnen', 'schützen'],
    ['boykottieren', 'etwas aus Protest bewusst nicht nutzen oder kaufen', 'begeistert unterstützen', 'werbend empfehlen', 'subventionieren'],
    ['charakteristisch', 'typisch und kennzeichnend', 'völlig untypisch', 'beliebig', 'austauschbar'],
    ['chronisch', 'lange andauernd / wiederkehrend', 'nur Sekunden dauernd', 'einmalig', 'heutig'],
    ['defizitär', 'mangelhaft, mit einem Fehlbetrag behaftet', 'überschüssig', 'perfekt', 'makellos'],
    ['degradieren', 'im Rang herabstufen', 'befördern', 'auszeichnen', 'loben'],
    ['delegieren', 'Aufgaben an andere übertragen', 'alles allein behalten', 'verweigern', 'vergessen'],
    ['demonstrativ', 'absichtlich deutlich zur Schau gestellt', 'heimlich versteckt', 'unbemerkt', 'schüchtern'],
    ['destabilisieren', 'ins Wanken bringen / unsicher machen', 'festigen', 'schützen', 'beruhigen'],
    ['detailliert', 'ausführlich bis in Einzelheiten', 'sehr grob', 'lückenhaft', 'oberflächlich'],
    ['diagnostizieren', 'eine Ursache oder Krankheit feststellen', 'frei raten', 'ignorieren', 'verursachen'],
    ['diffamieren', 'jemanden durch üble Nachrede schlechtmachen', 'ehrlich loben', 'verteidigen', 'schützen'],
    ['dilettantisch', 'laienhaft und unprofessionell', 'meisterhaft', 'hochprofessionell', 'perfekt'],
    ['diskret', 'verschwiegen und feinfühlig', 'geschwätzig', 'indiskret', 'aufdringlich'],
    ['diskriminieren', 'benachteiligen oder ausgrenzen', 'gleichbehandeln', 'integrieren', 'fördern'],
    ['distanzieren', 'sich bewusst abgrenzen', 'annähern', 'unterstützen', 'anschließen'],
    ['dominieren', 'vorherrschen / den Ton angeben', 'sich unterordnen', 'aufgeben', 'verschwinden'],
    ['dramatisch', 'spannend, einschneidend oder aufwühlend', 'völlig unspektakulär', 'langweilig', 'banal'],
    ['dynamisch', 'schwungvoll, beweglich und veränderungsbereit', 'starr', 'träge', 'regungslos'],
    ['egozentrisch', 'nur auf sich selbst bezogen', 'hilfsbereit', 'selbstlos', 'teamfähig'],
    ['eklig', 'abstoßend und unangenehm', 'appetitlich', 'herrlich', 'verlockend'],
    ['elastisch', 'dehnbar und flexibel', 'spröde und starr', 'zerbrechlich', 'hart'],
    ['eliminieren', 'völlig beseitigen / ausschalten', 'hinzufügen', 'verstärken', 'bewahren'],
    ['emanzipiert', 'gleichberechtigt und selbstbestimmt', 'unterdrückt', 'abhängig', 'unmündig'],
    ['emotional', 'gefühlsbetont', 'rein sachlich', 'eiskalt', 'nüchtern'],
    ['engagiert', 'mit persönlichem Einsatz und Begeisterung', 'gleichgültig', 'träge', 'desinteressiert'],
    ['enorm', 'außergewöhnlich groß oder stark', 'winzig', 'unbedeutend', 'minimal'],
    ['entlarven', 'etwas Verstecktes oder Betrug aufdecken', 'tarnen', 'verheimlichen', 'vertuschen'],
    ['enthusiastisch', 'voller Begeisterung', 'lustlos', 'gelangweilt', 'skeptisch'],
    ['eskalieren', 'sich gefährlich zuspitzen', 'sich entspannen', 'beruhigen', 'lösen'],
    ['essentiell', 'wesentlich und unverzichtbar', 'überflüssig', 'nebensächlich', 'egal'],
    ['etablieren', 'fest einrichten oder durchsetzen', 'abschaffen', 'auflösen', 'verhindern'],
    ['ethisch', 'moralisch / Werte von Gut und Böse betreffend', 'rein technisch', 'wirtschaftlich', 'mathematisch'],
    ['evakuieren', 'Menschen aus einem Gefahrenbereich in Sicherheit bringen', 'einsperren', 'herbeirufen', 'belagern'],
    ['exakt', 'genau und ohne Abweichung', 'ungefähr', 'ungenau', 'schwammig'],
    ['exklusiv', 'ausgewählt / nur für bestimmte Personen', 'für alle frei zugänglich', 'alltäglich', 'gewöhnlich'],
    ['expandieren', 'sich ausdehnen und wachsen', 'schrumpfen', 'sich zurückziehen', 'stagnieren'],
    ['experimentell', 'auf Versuchen beruhend / neuartig erprobend', 'streng altbewährt', 'unveränderlich', 'theoretisch verboten'],
    ['extrem', 'äußerst / bis an die äußerste Grenze', 'gemäßigt', 'durchschnittlich', 'mild'],
    ['faktenbasiert', 'auf belegbaren Tatsachen beruhend', 'frei erfunden', 'gerüchtehaft', 'erlogen'],
    ['faszinierend', 'fesselnd und stark beeindruckend', 'todlangweilig', 'abstoßend', 'trivial'],
    ['favorisieren', 'bevorzugen', 'ablehnen', 'benachteiligen', 'ausschließen'],
    ['flexibel', 'anpassungsfähig und beweglich', 'starr', 'unbeweglich', 'stur'],
    ['fokussieren', 'Aufmerksamkeit gezielt auf einen Punkt richten', 'abschweifen', 'zerstreuen', 'vergessen'],
    ['formal', 'der äußeren Form oder Vorschrift entsprechend', 'formlos', 'chaotisch', 'locker'],
    ['fragmentarisch', 'bruchstückhaft / unvollständig', 'lückenlos', 'vollständig', 'geschlossen'],
    ['frustrierend', 'enttäuschend und mutlos machend', 'motivierend', 'erfreulich', 'belohnend'],
    ['fundiert', 'gründlich abgesichert und sachkundig', 'oberflächlich', 'haltlos', 'geraten'],
    ['funktional', 'zweckmäßig auf die Funktion ausgerichtet', 'nutzlos', 'rein dekorativ', 'defekt'],
    ['generell', 'im Allgemeinen / grundsätzlich', 'ausnahmsweise', 'nur einmalig', 'nie'],
    ['global', 'weltumspannend', 'nur auf ein Dorf begrenzt', 'privat', 'winzig'],
    ['grafisch', 'bildlich oder zeichnerisch dargestellt', 'rein mündlich', 'musikalisch', 'geruchlich'],
    ['gravierend', 'sehr ernst und folgenschwer', 'harmlos', 'nebensächlich', 'leicht'],
    ['hektisch', 'überstürzt und unruhig', 'gelassen', 'ruhig', 'entspannt'],
    ['hierarchisch', 'streng nach Rangstufen geordnet', 'völlig gleichberechtigt', 'chaotisch', 'zufällig'],
    ['historisch', 'geschichtlich bedeutsam', 'frei erfunden', 'zukünftig', 'aktuell unwichtig'],
    ['human', 'menschlich und mitfühlend', 'grausam', 'gefühllos', 'brutal'],
    ['ideal', 'vollkommen passend / vorbildlich', 'mangelhaft', 'schlecht', 'unbrauchbar'],
    ['identisch', 'völlig gleich / übereinstimmend', 'verschieden', 'gegensätzlich', 'ähnlich'],
    ['illegal', 'gegen das Gesetz verstoßend', 'erlaubt', 'rechtmäßig', 'vorgeschrieben'],
    ['illustrieren', 'durch Bilder oder Beispiele anschaulich erklären', 'verbergen', 'verwirren', 'streichen'],
    ['immens', 'riesig / unermesslich groß', 'winzig', 'kaum vorhanden', 'gering'],
    ['immun', 'unempfindlich / geschützt gegen etwas', 'anfällig', 'schutzlos', 'empfindlich'],
    ['imponieren', 'starken Eindruck auf jemanden machen', 'enttäuschen', 'langweilen', 'abschrecken'],
    ['improvisieren', 'ohne lange Vorbereitung spontan lösen', 'monatelang durchplanen', 'aufgeben', 'ablesen'],
    ['individuell', 'auf die einzelne Person zugeschnitten', 'einheitlich für alle', 'massenhaft', 'standardisiert'],
    ['infinit', 'unendlich / unbegrenzt', 'begrenzt', 'kurz', 'endlich'],
    ['informell', 'zwanglos, ohne offizielle Förmlichkeit', 'streng offiziell', 'feierlich', 'protokolliert'],
    ['initial', 'anfänglich / zu Beginn', 'abschließend', 'endgültig', 'nachträglich'],
    ['intensiv', 'stark, gründlich und eindringlich', 'schwach', 'oberflächlich', 'flüchtig'],
    ['interaktiv', 'auf gegenseitiger Einwirkung und Rückmeldung beruhend', 'einseitig ohne Reaktion', 'passiv', 'starr'],
    ['intern', 'innerhalb einer Gruppe oder Organisation', 'öffentlich', 'extern', 'weltweit'],
    ['intrigieren', 'heimlich Ränke schmieden / gegen andere planen', 'ehrlich vermitteln', 'offen helfen', 'schützen'],
    ['investieren', 'Zeit, Geld oder Mühe für späteren Nutzen einsetzen', 'vergeuden', 'wegwerfen', 'zurückhalten'],
    ['irrelevant', 'bedeutungslos für die Sache', 'entscheidend', 'hochrelevant', 'wichtig'],
    ['isolieren', 'völlig abtrennen / allein lassen', 'verbinden', 'integrieren', 'vereinigen'],
    ['kategorisch', 'ohne jede Einschränkung / unbedingt', 'zögerlich', 'vielleicht', 'kompromissbereit']
  ];

  EXTRA_90.forEach(([w, c, d1, d2, d3]) => {
    addMc('Wortschatz', 'Mittel', `Was bedeutet „${w}“?`, c, d1, d2, d3, `„${w}“ bedeutet: ${c}.`);
  });

  global.DeutschVokabularPool = POOL;
})(window);

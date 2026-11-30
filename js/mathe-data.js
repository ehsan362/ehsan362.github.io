/**
 * LevelUp 7 · Mathematik (7. Klasse · Niveau Mittel bis Schwer)
 * Deterministischer Tages-Generator: jeden Tag 8 frische, exakt berechnete Aufgaben.
 */
(function (global) {
  'use strict';

  function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function fmtDe(num) {
    return String(num).replace('.', ',');
  }

  function makeMcOptions(rng, correctStr, distractors) {
    const unique = [correctStr];
    for (const d of distractors) {
      if (!unique.includes(d)) unique.push(d);
    }
    const shuffled = global.LevelUpDaily.seededShuffle(unique.slice(0, 4), rng);
    return {
      options: shuffled,
      answer: shuffled.indexOf(correctStr)
    };
  }

  function generateProzent(rng, id) {
    const variant = randInt(rng, 0, 2);
    if (variant === 0) {
      // Grundwert nach Rabatt (Mittel)
      const discounts = [15, 20, 25, 30, 40];
      const d = pick(rng, discounts);
      const orig = randInt(rng, 4, 16) * 20; // 80..320, immer glatt durch 100/20
      const sale = Math.round((orig * (100 - d)) / 100);
      const item = pick(rng, ['ein Gaming-Headset', 'ein Hoodie', 'ein Rucksack', 'ein Paar Sneaker', 'ein Bluetooth-Speaker']);
      return {
        id,
        type: 'input',
        inputMode: 'number',
        numericAnswer: orig,
        tolerance: 0.01,
        unit: '€',
        topic: 'Prozentrechnung',
        level: 'Mittel',
        prompt: `Im Sale gibt es ${d} % Rabatt auf ${item}. Der neue Preis beträgt ${sale} €. Wie hoch war der Originalpreis vor dem Rabatt?`,
        placeholder: 'z. B. 120',
        hint: 'Nur die Zahl eingeben (ohne €).',
        displayAnswer: `${orig} €`,
        explanation: `${sale} € entsprechen ${100 - d} % des Originalpreises. Also: (${sale} : ${100 - d}) · 100 = ${orig} €.`
      };
    }
    if (variant === 1) {
      // Doppelte Prozentänderung (Schwer)
      const p1 = pick(rng, [10, 20, 25]);
      const p2 = pick(rng, [10, 20]);
      const factor = (1 + p1 / 100) * (1 - p2 / 100);
      const netPct = Math.round((factor - 1) * 1000) / 10;
      const start = 100;
      const end = Math.round(start * factor * 10) / 10;
      const dir = netPct > 0 ? `+${fmtDe(netPct)} % (teurer)` : netPct < 0 ? `${fmtDe(netPct)} % (günstiger)` : '0 % (gleich geblieben)';
      const sameOption = '0 % (gleich geblieben)';
      const naiveSum = p1 - p2 === 0 ? '+5 % (teurer)' : `${p1 - p2 > 0 ? '+' : ''}${p1 - p2} % (${p1 - p2 > 0 ? 'teurer' : 'günstiger'})`;
      const d1 = `${netPct > 0 ? '-' : '+'}${fmtDe(Math.abs(netPct) + 2)} % (${netPct > 0 ? 'günstiger' : 'teurer'})`;
      const d2 = `${p1 + p2} % (teurer)`;
      const mc = makeMcOptions(rng, dir, [naiveSum, sameOption, d1, d2]);
      return {
        id,
        type: 'mc',
        topic: 'Prozentrechnung',
        level: 'Schwer',
        prompt: `Ein E-Scooter kostet zuerst 100 % (z. B. 100 €). Der Preis steigt erst um ${p1} % und sinkt im nächsten Monat wieder um ${p2} % vom neuen Preis. Wie verändert sich der Preis insgesamt?`,
        options: mc.options,
        answer: mc.answer,
        explanation: `Rechne mit den Faktoren: 100 · ${fmtDe(1 + p1 / 100)} · ${fmtDe(1 - p2 / 100)} = ${fmtDe(end)}. Im Vergleich zu 100 ist das ${dir}.`
      };
    }
    // Prozentualer Anteil / Steigerung (Mittel)
    const base = pick(rng, [80, 120, 160, 200, 250]);
    const pct = pick(rng, [15, 25, 35, 45]);
    const next = Math.round(base * (1 + pct / 100));
    return {
      id,
      type: 'input',
      inputMode: 'number',
      numericAnswer: pct,
      tolerance: 0.01,
      unit: '%',
      topic: 'Prozentrechnung',
      level: 'Mittel',
      prompt: `Ein Jugendclub hatte im letzten Jahr ${base} Mitglieder. In diesem Jahr sind es ${next} Mitglieder. Um wie viel Prozent ist die Mitgliederzahl gestiegen?`,
      placeholder: 'z. B. 25',
      hint: 'Nur die Prozentzahl eingeben.',
      displayAnswer: `${pct} %`,
      explanation: `Zuwachs: ${next} − ${base} = ${next - base}. Anteil vom alten Wert: (${next - base} : ${base}) · 100 = ${pct} %.`
    };
  }

  function generateZins(rng, id) {
    const months = pick(rng, [3, 4, 6, 8, 9]);
    const rate = pick(rng, [2, 3, 4, 5]);
    const capital = pick(rng, [600, 900, 1200, 1500, 1800, 2400]);
    const zins = Math.round((capital * (rate / 100) * (months / 12)) * 100) / 100;
    return {
      id,
      type: 'input',
      inputMode: 'number',
      numericAnswer: zins,
      tolerance: 0.01,
      unit: '€',
      topic: 'Zinsrechnung',
      level: 'Schwer',
      prompt: `Auf einem Jugendkonto liegen ${capital} € zu einem Zinssatz von ${rate} % pro Jahr. Wie viel Euro Zinsen gibt es nach genau ${months} Monaten?`,
      placeholder: 'z. B. 18',
      hint: 'Falls nötig mit Komma angeben (z. B. 12,5).',
      displayAnswer: `${fmtDe(zins)} €`,
      explanation: `Monatszinsen: Z = K · p% · (m / 12) = ${capital} · ${fmtDe(rate / 100)} · (${months}/12) = ${fmtDe(zins)} €.`
    };
  }

  function generateGleichung(rng, id) {
    const variant = randInt(rng, 0, 1);
    if (variant === 0) {
      // a(x - b) + c = d*x + e
      const xSol = randInt(rng, -6, 12);
      const a = pick(rng, [3, 4, 5]);
      const d = pick(rng, [1, 2]);
      const b = randInt(rng, 2, 7);
      const c = randInt(rng, 1, 9);
      const e = a * (xSol - b) + c - d * xSol;
      const eStr = e >= 0 ? `+ ${e}` : `− ${Math.abs(e)}`;
      const rightSide = d === 1 ? `x ${eStr}` : `${d}x ${eStr}`;
      return {
        id,
        type: 'input',
        inputMode: 'number',
        numericAnswer: xSol,
        tolerance: 0.001,
        unit: '',
        topic: 'Gleichungen',
        level: 'Schwer',
        prompt: `Löse die Gleichung nach x auf:  ${a}·(x − ${b}) + ${c} = ${rightSide}`,
        placeholder: 'x = ?',
        hint: 'Gib nur den Zahlenwert für x ein (auch negativ möglich).',
        displayAnswer: `x = ${xSol}`,
        explanation: `Ausmultiplizieren: ${a}x − ${a * b} + ${c} = ${rightSide} → ${a}x ${c - a * b >= 0 ? '+' : '−'} ${Math.abs(c - a * b)} = ${rightSide} → ${a - d}x = ${(a - d) * xSol} → x = ${xSol}.`
      };
    }

    // Term mit Minusklammer vereinfachen (Mittel)
    const a = randInt(rng, 4, 9);
    const b = randInt(rng, 2, 5);
    const c = randInt(rng, 3, 9);
    const d = randInt(rng, 1, 6);
    const coefX = a - b;
    const constTerm = c + d; // a*x - (b*x - c) + d = (a-b)x + c + d
    const correct = `${coefX}x + ${constTerm}`;
    const mc = makeMcOptions(rng, correct, [
      `${coefX}x − ${Math.abs(c - d)}`,
      `${a + b}x + ${constTerm}`,
      `${coefX}x + ${Math.max(1, c - d)}`,
      `${coefX + 1}x + ${constTerm - 2}`
    ]);
    return {
      id,
      type: 'mc',
      topic: 'Terme & Klammern',
      level: 'Mittel',
      prompt: `Vereinfache den Term vollständig:  ${a}x − (${b}x − ${c}) + ${d}`,
      options: mc.options,
      answer: mc.answer,
      explanation: `Minus vor der Klammer dreht alle Vorzeichen in der Klammer um: ${a}x − ${b}x + ${c} + ${d} = ${correct}.`
    };
  }

  function generateRationaleZahlen(rng, id) {
    // (-a) * b - (-c) : d  mit sauberen Ergebnissen
    const a = pick(rng, [-2, -3, -4, -5, -6]);
    const b = pick(rng, [-1.5, -2.5, 2.5, 3.5, -4]);
    const d = pick(rng, [-2, -3, 4]);
    const q = pick(rng, [-3, -4, 5, 6]);
    const c = d * q; // so c / d = q exact
    const prod = a * b;
    const result = prod - q;
    const bStr = b < 0 ? `(${fmtDe(b)})` : fmtDe(b);
    const cStr = c < 0 ? `(${c})` : String(c);
    const dStr = d < 0 ? `(${d})` : String(d);
    return {
      id,
      type: 'input',
      inputMode: 'number',
      numericAnswer: result,
      tolerance: 0.01,
      unit: '',
      topic: 'Rationale Zahlen',
      level: 'Mittel',
      prompt: `Berechne (Punkt- vor Strichrechnung beachten!):  (${a}) · ${bStr} − ${cStr} : ${dStr}`,
      placeholder: 'Ergebnis',
      hint: 'Dezimalzahl ggf. mit Komma eingeben.',
      displayAnswer: fmtDe(result),
      explanation: `Zuerst Punktrechnung: (${a}) · ${bStr} = ${fmtDe(prod)} und ${cStr} : ${dStr} = ${q}. Dann ${fmtDe(prod)} − (${q}) = ${fmtDe(result)}.`
    };
  }

  function generateDreisatz(rng, id) {
    // Antiproportionalität mit Störung zwischendurch (Schwer)
    const workersStart = pick(rng, [6, 8, 9]);
    const drop = pick(rng, [2, 3]);
    const workersLeft = workersStart - drop;
    // Choose totalHours and elapsedHours so remaining work divides cleanly by workersLeft
    const k = randInt(rng, 2, 4);
    const elapsed = pick(rng, [2, 3, 4]);
    // remaining work = workersStart * (total - elapsed) must be divisible by workersLeft
    const extraOriginal = workersLeft * k;
    // Actually we want workersStart * (total - elapsed) = workersLeft * remainingHours
    // Pick remainingOrig such that workersStart * remainingOrig = workersLeft * remainingHours
    // Easiest: remainingOrig = workersLeft, total = elapsed + workersLeft, then remainingHours = workersStart!
    const total = elapsed + workersLeft;
    const remainingHours = workersStart;
    return {
      id,
      type: 'input',
      inputMode: 'number',
      numericAnswer: remainingHours,
      tolerance: 0.01,
      unit: 'Stunden',
      topic: 'Antiproportionalität',
      level: 'Schwer',
      prompt: `${workersStart} identische 3D-Drucker brauchen für einen Großauftrag zusammen ${total} Stunden. Nach ${elapsed} Stunden fallen ${drop} Drucker aus. Wie viele Stunden brauchen die übrigen Drucker für den Rest des Auftrags?`,
      placeholder: 'z. B. 6',
      hint: 'Gesucht ist die Zeit für den REST ab dem Ausfall (in Stunden).',
      displayAnswer: `${remainingHours} Stunden`,
      explanation: `Nach ${elapsed} Stunden wären die ${workersStart} Drucker noch ${workersLeft} Stunden beschäftigt gewesen (${workersStart} · ${workersLeft} = ${workersStart * workersLeft} Druckerstunden Restarbeit). Auf ${workersLeft} Drucker verteilt: ${workersStart * workersLeft} : ${workersLeft} = ${remainingHours} Stunden.`
    };
  }

  function generateGeometrieWinkel(rng, id) {
    const variant = randInt(rng, 0, 1);
    if (variant === 0) {
      // Gleichschenkliges Dreieck: Gamma gegeben, Alpha gesucht (oder umgekehrt)
      const gamma = pick(rng, [34, 42, 48, 56, 68, 76, 84, 108]);
      const baseAngle = (180 - gamma) / 2;
      return {
        id,
        type: 'input',
        inputMode: 'number',
        numericAnswer: baseAngle,
        tolerance: 0.01,
        unit: '°',
        topic: 'Geometrie · Winkel',
        level: 'Mittel',
        prompt: `In einem gleichschenkligen Dreieck sind die beiden Seiten a und b gleich lang. Der Winkel γ an der Spitze beträgt ${gamma}°. Wie groß ist ein Basiswinkel α?`,
        placeholder: 'z. B. 65',
        hint: 'Nur die Gradzahl eingeben.',
        displayAnswer: `${baseAngle}°`,
        explanation: `Die Winkelsumme im Dreieck ist 180°. Für die beiden gleich großen Basiswinkel bleiben 180° − ${gamma}° = ${180 - gamma}°. Also α = ${180 - gamma}° : 2 = ${baseAngle}°.`
      };
    }
    // Verhältnis der Winkel im Dreieck (Schwer)
    const ratios = [
      [1, 2, 3], // 180/6 = 30 -> 30, 60, 90
      [2, 3, 4], // 180/9 = 20 -> 40, 60, 80
      [1, 3, 5], // 180/9 = 20 -> 20, 60, 100
      [2, 3, 5], // 180/10 = 18 -> 36, 54, 90
      [1, 2, 6]  // 180/9 = 20 -> 20, 40, 120
    ];
    const [r1, r2, r3] = pick(rng, ratios);
    const unitDeg = 180 / (r1 + r2 + r3);
    const largest = r3 * unitDeg;
    return {
      id,
      type: 'input',
      inputMode: 'number',
      numericAnswer: largest,
      tolerance: 0.01,
      unit: '°',
      topic: 'Geometrie · Winkel',
      level: 'Schwer',
      prompt: `Die drei Innenwinkel eines Dreiecks verhalten sich wie ${r1} : ${r2} : ${r3}. Wie groß ist der größte Winkel dieses Dreiecks?`,
      placeholder: 'z. B. 90',
      hint: 'Nur die Gradzahl eingeben.',
      displayAnswer: `${largest}°`,
      explanation: `Insgesamt gibt es ${r1} + ${r2} + ${r3} = ${r1 + r2 + r3} Teile für 180°. Ein Teil ist 180° : ${r1 + r2 + r3} = ${unitDeg}°. Der größte Winkel hat ${r3} Teile: ${r3} · ${unitDeg}° = ${largest}°.`
    };
  }

  function generateFlaeche(rng, id) {
    const variant = randInt(rng, 0, 1);
    if (variant === 0) {
      // Trapez: fehlende Parallelseite c finden (Schwer)
      const h = pick(rng, [4, 6, 8, 10]);
      const a = randInt(rng, 7, 15);
      const c = randInt(rng, 3, a - 2);
      const area = ((a + c) / 2) * h;
      return {
        id,
        type: 'input',
        inputMode: 'number',
        numericAnswer: c,
        tolerance: 0.01,
        unit: 'cm',
        topic: 'Geometrie · Flächen',
        level: 'Schwer',
        prompt: `Ein Trapez hat einen Flächeninhalt von A = ${fmtDe(area)} cm². Die Grundseite ist a = ${a} cm lang, die Höhe beträgt h = ${h} cm. Wie lang ist die zweite parallele Seite c?`,
        placeholder: 'z. B. 5',
        hint: 'Formel umstellen: A = ((a + c) : 2) · h.',
        displayAnswer: `${c} cm`,
        explanation: `Aus A = ((a + c) / 2) · h folgt a + c = (2 · A) : h = ${2 * area} : ${h} = ${a + c} cm. Also c = ${a + c} − ${a} = ${c} cm.`
      };
    }

    // Dreieck: Grundseite oder Höhe gesucht (Mittel)
    const g = pick(rng, [8, 10, 12, 14, 16]);
    const h = pick(rng, [5, 6, 7, 9, 11]);
    const area = (g * h) / 2;
    return {
      id,
      type: 'input',
      inputMode: 'number',
      numericAnswer: h,
      tolerance: 0.01,
      unit: 'cm',
      topic: 'Geometrie · Flächen',
      level: 'Mittel',
      prompt: `Ein Dreieck hat den Flächeninhalt A = ${area} cm² und die Grundseite g = ${g} cm. Wie lang ist die zugehörige Höhe h?`,
      placeholder: 'z. B. 7',
      hint: 'Nur die Zahl in cm eingeben.',
      displayAnswer: `${h} cm`,
      explanation: `Aus A = (g · h) : 2 folgt h = (2 · A) : g = (2 · ${area}) : ${g} = ${h} cm.`
    };
  }

  function generateWahrscheinlichkeit(rng, id) {
    // Urne mit Kugeln: Wahrscheinlichkeit in % oder als gekürzter Bruch
    const red = randInt(rng, 3, 6);
    const blue = randInt(rng, 2, 5);
    const green = 20 - red - blue; // total = 20 -> immer saubere Prozent (Vielfache von 5%)
    const target = pick(rng, [
      { label: 'rot oder blau', count: red + blue },
      { label: 'nicht grün', count: red + blue },
      { label: 'grün', count: green },
      { label: 'rot', count: red }
    ]);
    const pct = (target.count / 20) * 100;
    const mc = makeMcOptions(rng, `${pct} %`, [
      `${pct + 10} %`,
      `${Math.max(5, pct - 15)} %`,
      `${Math.min(95, pct + 5)} %`,
      `${target.count} %`
    ]);
    return {
      id,
      type: 'mc',
      topic: 'Wahrscheinlichkeit',
      level: 'Mittel',
      prompt: `In einer Box liegen ${red} rote, ${blue} blaue und ${green} grüne Chips (insgesamt 20 Stück). Ein Chip wird blind gezogen. Wie groß ist die Wahrscheinlichkeit, dass der Chip „${target.label}“ ist?`,
      options: mc.options,
      answer: mc.answer,
      explanation: `Günstige Ergebnisse: ${target.count} von 20 Chips. Wahrscheinlichkeit: ${target.count}/20 = ${pct} %.`
    };
  }

  function getDailyMatheQuiz(dayIndex) {
    const rng = global.LevelUpDaily.createRng((dayIndex + 17) * 2654435761 + 101);
    const generators = [
      generateProzent,
      generateGleichung,
      generateRationaleZahlen,
      generateZins,
      generateDreisatz,
      generateGeometrieWinkel,
      generateFlaeche,
      generateWahrscheinlichkeit
    ];

    const selected = global.LevelUpDaily.pickDailyCycle(generators, dayIndex, 5, 137);
    const questions = selected.map((gen, idx) => gen(rng, `m-${dayIndex}-${idx + 1}`));

    return {
      subjectName: 'Mathematik',
      sections: [
        {
          id: 'mathe-daily',
          title: 'Tages-Challenge Mathematik',
          badge: `${questions.length} Aufgaben · Mittel bis Schwer`,
          questions
        }
      ]
    };
  }

  global.MatheBank = { getDailyMatheQuiz };
})(window);

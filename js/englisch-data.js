/**
 * LevelUp 7 · Englisch (7. Klasse · Niveau Mittel bis Schwer)
 * Bereiche: Grammar, Vocabulary, Reading Text
 * Täglich 3× Grammar + 3× Vocabulary + 1× Text (3 Fragen) = 9 Aufgaben ohne direkte Wiederholung.
 */
(function (global) {
  'use strict';

  const GRAMMAR_POOL = [
    {
      id: 'eg-1',
      type: 'mc',
      topic: 'Grammar · Present Perfect vs. Simple Past',
      level: 'Mittel',
      prompt: 'Choose the correct verb form: “We ____ to London twice, and last summer we ____ the Science Museum.”',
      options: [
        'have been / visited',
        'were / have visited',
        'have been / have visited',
        'are / visited'
      ],
      answer: 0,
      explanation: '„Twice“ (Erfahrung ohne genauen Zeitpunkt) braucht Present Perfect („have been“). „Last summer“ ist ein fester Zeitpunkt in der Vergangenheit → Simple Past („visited“).'
    },
    {
      id: 'eg-2',
      type: 'mc',
      topic: 'Grammar · Conditional Clause Type 2',
      level: 'Schwer',
      prompt: 'Complete the unreal conditional sentence: “If I ____ a drone, I ____ film our skatepark from above.”',
      options: [
        'had / would',
        'have / will',
        'would have / filmed',
        'had / will'
      ],
      answer: 0,
      explanation: 'If-Clause Type 2 (unwahrscheinliche/imaginäre Situation): If + Simple Past („had“), Hauptsatz mit „would“ + Infinitiv.'
    },
    {
      id: 'eg-3',
      type: 'mc',
      topic: 'Grammar · Relative Clauses',
      level: 'Schwer',
      prompt: 'Which relative pronoun fits best? “That’s the gamer ____ livestream broke the school record.”',
      options: ['whose', 'who', 'which', 'whom'],
      answer: 0,
      explanation: 'Hier geht es um Besitz/Zugehörigkeit („the gamer’s livestream“), deshalb braucht man „whose“ (dt. dessen).'
    },
    {
      id: 'eg-4',
      type: 'mc',
      topic: 'Grammar · Passive Voice',
      level: 'Schwer',
      prompt: 'Turn into passive voice (Simple Past): “Someone stole Mia’s bike yesterday.”',
      options: [
        'Mia’s bike was stolen yesterday.',
        'Mia’s bike is stolen yesterday.',
        'Mia’s bike was stole yesterday.',
        'Mia’s bike has stolen yesterday.'
      ],
      answer: 0,
      explanation: 'Simple Past Passive = „was/were“ + Past Participle („stolen“). „Yesterday“ verlangt die Vergangenheit („was“).'
    },
    {
      id: 'eg-5',
      type: 'mc',
      topic: 'Grammar · Past Progressive & Simple Past',
      level: 'Mittel',
      prompt: 'Choose the right combination: “While Leo ____ his homework, his phone suddenly ____.”',
      options: [
        'was doing / rang',
        'did / was ringing',
        'was doing / was ringing',
        'has done / rang'
      ],
      answer: 0,
      explanation: 'Die laufende Hintergrundhandlung steht im Past Progressive („was doing“), die plötzliche Unterbrechung im Simple Past („rang“).'
    },
    {
      id: 'eg-6',
      type: 'input',
      topic: 'Grammar · Since vs. For',
      level: 'Mittel',
      prompt: 'Fill in the gap with “since” or “for”: “Maya has played basketball ____ three years.”',
      placeholder: 'since oder for',
      hint: 'Zeitspanne oder Zeitpunkt?',
      accept: ['for'],
      explanation: '„Three years“ ist eine Zeitspanne (Dauer), deshalb benutzt man „for“. Für einen Startzeitpunkt (z. B. „2023“) stünde „since“.'
    },
    {
      id: 'eg-7',
      type: 'mc',
      topic: 'Grammar · Adjectives vs. Adverbs',
      level: 'Mittel',
      prompt: 'Which sentence is grammatically accurate?',
      options: [
        'He solved the puzzle surprisingly quickly, although it looked difficult.',
        'He solved the puzzle surprising quick, although it looked difficultly.',
        'He solved the puzzle surprisingly quick, although it looked difficult.',
        'He solved the puzzle surprising quickly, although it looked difficultly.'
      ],
      answer: 0,
      explanation: 'Das Adverb „quickly“ beschreibt das Verb „solved“ und wird selbst durch das Adverb „surprisingly“ näher bestimmt. Nach „looked“ steht ein Adjektiv („difficult“).'
    },
    {
      id: 'eg-8',
      type: 'mc',
      topic: 'Grammar · Modal Verbs (Past)',
      level: 'Schwer',
      prompt: 'How do you say “Wir mussten gestern nicht länger bleiben” in natural English?',
      options: [
        'We didn’t have to stay longer yesterday.',
        'We mustn’t stay longer yesterday.',
        'We haven’t to stay longer yesterday.',
        'We didn’t must stay longer yesterday.'
      ],
      answer: 0,
      explanation: '„Mustn’t“ bedeutet „nicht dürfen“ (Verbot). „Nicht müssen“ in der Vergangenheit bildet man mit „didn’t have to“.'
    },
    {
      id: 'eg-9',
      type: 'mc',
      topic: 'Grammar · Will vs. Going to',
      level: 'Mittel',
      prompt: 'Choose the best option: “Look at those dark clouds! It ____ rain any minute.”',
      options: [
        'is going to',
        'will',
        'shall',
        'is rain'
      ],
      answer: 0,
      explanation: 'Bei einer Vorhersage aufgrund klarer, sichtbarer Anzeichen („dark clouds“) benutzt man „going to“.'
    },
    {
      id: 'eg-10',
      type: 'input',
      topic: 'Grammar · Irregular Verbs',
      level: 'Mittel',
      prompt: 'Write the Past Participle (3rd form) of “write”: “Have you ever ____ a short story in English?”',
      placeholder: '3rd form',
      hint: 'write – wrote – ____',
      accept: ['written'],
      explanation: 'Die unregelmäßigen Formen lauten: write – wrote – written.'
    },
    {
      id: 'eg-11',
      type: 'mc',
      topic: 'Grammar · Question Tags',
      level: 'Schwer',
      prompt: 'Complete the question tag: “You haven’t seen my charger, ____?”',
      options: ['have you', 'haven’t you', 'did you', 'are you'],
      answer: 0,
      explanation: 'Auf eine verneinte Aussage („haven’t seen“) folgt ein positiver Question Tag mit demselben Hilfsverb: „have you?“.'
    },
    {
      id: 'eg-12',
      type: 'mc',
      topic: 'Grammar · Comparison of Adjectives',
      level: 'Mittel',
      prompt: 'Which comparison is completely correct?',
      options: [
        'This route is much steeper and far worse than the main trail.',
        'This route is more steep and worser than the main trail.',
        'This route is steepest and bad than the main trail.',
        'This route is steepier and worst than the main trail.'
      ],
      answer: 0,
      explanation: 'Einsilbiges „steep“ wird mit „-er“ gesteigert („steeper“), und „bad“ steigert unregelmäßig: bad – worse – worst.'
    },
    {
      id: 'eg-13',
      type: 'mc',
      topic: 'Grammar · Contact Clauses',
      level: 'Schwer',
      prompt: 'In which sentence can you leave out the relative pronoun (“Contact Clause”)?',
      options: [
        'The song (that) we heard on the bus is stuck in my head.',
        'The friend (who) lives next door just got a puppy.',
        'The bus (which) goes to the stadium is always crowded.',
        'The teacher (who) explained the rule helped a lot.'
      ],
      answer: 0,
      explanation: 'Man darf „who/which/that“ nur weglassen, wenn es Objekt des Relativsatzes ist („we heard the song“). In den anderen Sätzen ist es Subjekt.'
    },
    {
      id: 'eg-14',
      type: 'input',
      topic: 'Grammar · Reflexive Pronouns',
      level: 'Mittel',
      prompt: 'Fill in the reflexive pronoun: “They taught ____ how to edit videos over the holidays.”',
      placeholder: 'Pronoun eingeben',
      hint: 'Plural von „himself/herself“.',
      accept: ['themselves'],
      explanation: 'Zu „they“ gehört das Reflexivpronomen „themselves“.'
    },
    {
      id: 'eg-15',
      type: 'mc',
      topic: 'Grammar · Conditional Type 1',
      level: 'Mittel',
      prompt: 'Choose the correct Type 1 conditional: “If she ____ the early train, she ____ miss the warm-up.”',
      options: [
        'misses / will',
        'will miss / will',
        'missed / will',
        'misses / would'
      ],
      answer: 0,
      explanation: 'Im If-Satz (Type 1) steht niemals „will“, sondern Simple Present („misses“); im Hauptsatz steht „will“ + Infinitiv.'
    },
    {
      id: 'eg-16',
      type: 'mc',
      topic: 'Grammar · Past Perfect',
      level: 'Schwer',
      prompt: 'Which sentence clearly shows that one past action happened BEFORE another?',
      options: [
        'By the time we arrived at the cinema, the film had already started.',
        'By the time we arrived at the cinema, the film already started.',
        'By the time we had arrived at the cinema, the film was starting.',
        'By the time we arrive at the cinema, the film had started.'
      ],
      answer: 0,
      explanation: 'Das früher Begonnene („the film had already started“) steht im Past Perfect, die spätere Handlung („arrived“) im Simple Past.'
    },
    {
      id: 'eg-17',
      type: 'mc',
      topic: 'Grammar · Gerund vs. Infinitive',
      level: 'Schwer',
      prompt: 'Which verb pattern is correct after “avoid” and “suggest”?',
      options: [
        'I avoid scrolling before bed, and I suggest reading a book instead.',
        'I avoid to scroll before bed, and I suggest to read a book instead.',
        'I avoid scroll before bed, and I suggest read a book instead.',
        'I avoid scrolling before bed, and I suggest to reading a book instead.'
      ],
      answer: 0,
      explanation: 'Nach Verben wie „avoid“, „suggest“, „enjoy“ und „mind“ steht immer die -ing-Form (Gerund).'
    },
    {
      id: 'eg-18',
      type: 'input',
      topic: 'Grammar · Present Perfect',
      level: 'Mittel',
      prompt: 'Complete with “already” or “yet”: “I’m still waiting – the package hasn’t arrived ____.”',
      placeholder: 'already oder yet',
      hint: 'Steht am Satzende in Verneinungen.',
      accept: ['yet'],
      explanation: 'Am Ende von verneinten Sätzen und Fragen im Present Perfect verwendet man „yet“ (dt. noch nicht).'
    },
    {
      id: 'eg-19',
      type: 'mc',
      topic: 'Grammar · Reported Speech (Basics)',
      level: 'Schwer',
      prompt: 'Change to reported speech: Tom said, “I am designing a new logo today.”',
      options: [
        'Tom said that he was designing a new logo that day.',
        'Tom said that he is designing a new logo that day.',
        'Tom said that I was designing a new logo today.',
        'Tom said that he designs a new logo yesterday.'
      ],
      answer: 0,
      explanation: 'Backshift nach „said“: „am designing“ → „was designing“, Pronomen „I“ → „he“ und „today“ → „that day“.'
    },
    {
      id: 'eg-20',
      type: 'mc',
      topic: 'Grammar · Prepositions of Time',
      level: 'Mittel',
      prompt: 'Choose the correct trio of prepositions: “____ Friday afternoon, we’re meeting ____ 4 p.m. ____ October.”',
      options: [
        'On / at / in',
        'In / at / on',
        'At / on / in',
        'On / in / at'
      ],
      answer: 0,
      explanation: 'Tage/Tageszeiten mit Wochentag: „on“ (on Friday afternoon); Uhrzeiten: „at“ (at 4 p.m.); Monate/Jahre: „in“ (in October).'
    },
    {
      id: 'eg-21',
      type: 'mc',
      topic: 'Grammar · Much / Many / Little / Few',
      level: 'Mittel',
      prompt: 'Which option is accurate? “We have very ____ time left, and only a ____ tickets remain.”',
      options: [
        'little / few',
        'few / little',
        'many / little',
        'much / few'
      ],
      answer: 0,
      explanation: '„Time“ ist unzählbar → „little“. „Tickets“ ist zählbar im Plural → „few“.'
    },
    {
      id: 'eg-22',
      type: 'input',
      topic: 'Grammar · Passive (Present)',
      level: 'Mittel',
      prompt: 'Complete the Present Simple Passive: “Millions of messages ____ sent every single minute.”',
      placeholder: 'Hilfsverb eingeben',
      hint: 'Plural Präsens von „to be“.',
      accept: ['are'],
      explanation: '„Millions of messages“ ist Plural im Präsens → „are sent“.'
    },
    {
      id: 'eg-23',
      type: 'mc',
      topic: 'Grammar · Either / Neither',
      level: 'Schwer',
      prompt: 'Complete correctly: “____ Emma nor Liam knew the shortcut through the park.”',
      options: ['Neither', 'Either', 'Both', 'Not'],
      answer: 0,
      explanation: 'Die feste Paar-Konjunktion lautet „neither … nor“ (weder … noch) und „either … or“ (entweder … oder).'
    },
    {
      id: 'eg-24',
      type: 'mc',
      topic: 'Grammar · Conditional Type 2',
      level: 'Schwer',
      prompt: 'Which sentence expresses an impossible or purely imaginary wish?',
      options: [
        'If I were invisible for a day, I’d explore every museum after closing time.',
        'If I am invisible tomorrow, I will explore every museum.',
        'If I was invisible, I will explore every museum.',
        'If I would be invisible, I explore every museum.'
      ],
      answer: 0,
      explanation: 'Im formalen/standardsprachlichen Type 2 steht oft „If I were … I’d (= I would) + Infinitiv“.'
    }
  ];

  const VOCABULARY_POOL = [
    {
      id: 'ev-1',
      type: 'mc',
      topic: 'Vocabulary · False Friends',
      level: 'Mittel',
      prompt: 'Be careful with False Friends! What does “eventually” actually mean in English?',
      options: [
        'schließlich / am Ende (nach einiger Zeit)',
        'eventuell / vielleicht',
        'besonders feierlich',
        'zufällig'
      ],
      answer: 0,
      explanation: '„Eventually“ heißt NICHT „eventuell“, sondern „schließlich / letztendlich“. „Eventuell“ übersetzt man mit „possibly“ oder „perhaps“.'
    },
    {
      id: 'ev-2',
      type: 'mc',
      topic: 'Vocabulary · Phrasal Verbs',
      level: 'Mittel',
      prompt: 'What does “to put off” mean in: “Don’t put off your revision until midnight!”?',
      options: [
        'to delay or postpone something',
        'to cancel something completely',
        'to turn off a lamp',
        'to take off a jacket'
      ],
      answer: 0,
      explanation: '„To put off“ bedeutet etwas aufschieben / verschieben.'
    },
    {
      id: 'ev-3',
      type: 'mc',
      topic: 'Vocabulary · Collocations',
      level: 'Schwer',
      prompt: 'Which verb naturally pairs with “research” and “a favour”?',
      options: ['to do', 'to make', 'to take', 'to build'],
      answer: 0,
      explanation: 'Feste Kollokationen im Englischen: „to do research“ (forschen/recherchieren) und „to do someone a favour“ (jemandem einen Gefallen tun).'
    },
    {
      id: 'ev-4',
      type: 'mc',
      topic: 'Vocabulary · Context Clues',
      level: 'Schwer',
      prompt: 'Choose the best word for the gap: “Because the mountain path was ____, we had to step very carefully.”',
      options: ['treacherous', 'hospitable', 'hilarious', 'generous'],
      answer: 0,
      explanation: '„Treacherous“ bedeutet tückisch oder gefährlich (z. B. ein rutschiger Bergpfad).'
    },
    {
      id: 'ev-5',
      type: 'mc',
      topic: 'Vocabulary · False Friends',
      level: 'Mittel',
      prompt: 'What does “sensible” mean in English?',
      options: [
        'vernünftig / sinnvoll',
        'empfindlich / leicht verletzbar',
        'unsichtbar',
        'aufregend'
      ],
      answer: 0,
      explanation: '„Sensible“ = vernünftig. Das deutsche „sensibel“ (empfindsam) heißt auf Englisch „sensitive“!'
    },
    {
      id: 'ev-6',
      type: 'input',
      topic: 'Vocabulary · Word Formation',
      level: 'Schwer',
      prompt: 'Form the noun from the adjective “curious” (Neugier): “His ____ led him to discover the hidden cave.”',
      placeholder: 'Noun eingeben',
      hint: 'Beginnt mit „curios…“.',
      accept: ['curiosity'],
      explanation: 'Das Nomen zu „curious“ (neugierig) lautet „curiosity“ (Neugier).'
    },
    {
      id: 'ev-7',
      type: 'mc',
      topic: 'Vocabulary · Phrasal Verbs',
      level: 'Schwer',
      prompt: 'What does “to figure out” mean?',
      options: [
        'to solve or finally understand something',
        'to exercise outside',
        'to give up on a challenge',
        'to draw a geometric shape'
      ],
      answer: 0,
      explanation: '„To figure out“ bedeutet etwas herausfinden, durchschauen oder eine Lösung knacken.'
    },
    {
      id: 'ev-8',
      type: 'mc',
      topic: 'Vocabulary · Environment',
      level: 'Mittel',
      prompt: 'Which term describes energy sources like solar and wind that do not run out?',
      options: ['renewable energy', 'disposable energy', 'artificial energy', 'temporary energy'],
      answer: 0,
      explanation: '„Renewable energy“ bedeutet erneuerbare Energie.'
    },
    {
      id: 'ev-9',
      type: 'mc',
      topic: 'Vocabulary · Synonyms',
      level: 'Mittel',
      prompt: 'Which word is closest in meaning to “reluctant”?',
      options: ['unwilling / hesitant', 'enthusiastic', 'confident', 'exhausted'],
      answer: 0,
      explanation: 'Wer „reluctant“ ist, zögert oder möchte etwas nur ungern tun.'
    },
    {
      id: 'ev-10',
      type: 'input',
      topic: 'Vocabulary · Opposite Prefixes',
      level: 'Mittel',
      prompt: 'Add the correct negative prefix to “responsible” (unverantwortlich):',
      placeholder: 'Adjektiv eingeben',
      hint: 'Nicht „un-“, sondern „ir-“!',
      accept: ['irresponsible'],
      explanation: 'Vor Wörtern mit „r“ steht als Verneinung das Präfix „ir-“: „irresponsible“.'
    },
    {
      id: 'ev-11',
      type: 'mc',
      topic: 'Vocabulary · Idioms',
      level: 'Schwer',
      prompt: 'If a task is “a piece of cake”, what does that mean?',
      options: [
        'It is very easy to do.',
        'It makes everyone hungry.',
        'It takes all afternoon.',
        'It has to be shared by four people.'
      ],
      answer: 0,
      explanation: '„A piece of cake“ ist eine englische Redewendung für „ein Kinderspiel / kinderleicht“.'
    },
    {
      id: 'ev-12',
      type: 'mc',
      topic: 'Vocabulary · Tech & Media',
      level: 'Mittel',
      prompt: 'What does “reliable” mean when talking about a website or a friend?',
      options: [
        'trustworthy / dependable (zuverlässig)',
        'outdated',
        'unbelievable',
        'overpriced'
      ],
      answer: 0,
      explanation: 'A reliable source or person is someone/something you can trust and depend on.'
    },
    {
      id: 'ev-13',
      type: 'mc',
      topic: 'Vocabulary · Phrasal Verbs',
      level: 'Mittel',
      prompt: 'Choose the right particle: “We ran ____ of batteries right before the boss fight.”',
      options: ['out', 'away', 'over', 'into'],
      answer: 0,
      explanation: '„To run out of something“ bedeutet, dass etwas aufgebraucht/leer ist.'
    },
    {
      id: 'ev-14',
      type: 'mc',
      topic: 'Vocabulary · Precision',
      level: 'Schwer',
      prompt: 'Which verb means “to convince someone to do something through good arguments”?',
      options: ['persuade', 'pretend', 'prevent', 'postpone'],
      answer: 0,
      explanation: '„Persuade“ = überzeugen/überreden; „pretend“ = so tun als ob; „prevent“ = verhindern; „postpone“ = verschieben.'
    },
    {
      id: 'ev-15',
      type: 'input',
      topic: 'Vocabulary · Word Families',
      level: 'Schwer',
      prompt: 'What is the adjective formed from “ambition” (ehrgeizig)?',
      placeholder: 'Adjektiv eingeben',
      hint: 'Endet auf „-ous“.',
      accept: ['ambitious'],
      explanation: 'Aus dem Nomen „ambition“ wird das Adjektiv „ambitious“ (ehrgeizig).'
    },
    {
      id: 'ev-16',
      type: 'mc',
      topic: 'Vocabulary · False Friends',
      level: 'Mittel',
      prompt: 'If someone says “Become a member!” – what does “become” mean?',
      options: [
        'werden',
        'bekommen',
        'ankommen',
        'übernehmen'
      ],
      answer: 0,
      explanation: '„To become“ heißt „werden“ (nicht „bekommen“ = to get / to receive).'
    },
    {
      id: 'ev-17',
      type: 'mc',
      topic: 'Vocabulary · Antonyms',
      level: 'Mittel',
      prompt: 'What is the opposite of “scarce” (selten / knapp)?',
      options: ['abundant', 'narrow', 'fragile', 'ancient'],
      answer: 0,
      explanation: '„Scarce“ bedeutet knapp/selten; „abundant“ bedeutet reichlich vorhanden.'
    },
    {
      id: 'ev-18',
      type: 'mc',
      topic: 'Vocabulary · Idioms',
      level: 'Schwer',
      prompt: 'What does “to hit the nail on the head” mean?',
      options: [
        'to describe the exact truth or cause of a situation',
        'to break something by accident',
        'to start working very late at night',
        'to disagree politely'
      ],
      answer: 0,
      explanation: 'Genau wie im Deutschen „den Nagel auf den Kopf treffen“.'
    },
    {
      id: 'ev-19',
      type: 'mc',
      topic: 'Vocabulary · Everyday Precision',
      level: 'Mittel',
      prompt: 'Which word fits best? “After running 5 km in the sun, she was completely ____.”',
      options: ['exhausted', 'fascinated', 'delighted', 'organized'],
      answer: 0,
      explanation: '„Exhausted“ bedeutet völlig erschöpft / ausgepowert.'
    },
    {
      id: 'ev-20',
      type: 'mc',
      topic: 'Vocabulary · Phrasal Verbs',
      level: 'Schwer',
      prompt: 'What does “look up to someone” mean?',
      options: [
        'to admire and respect someone',
        'to search for someone’s name in a dictionary',
        'to visit someone briefly',
        'to ignore someone in class'
      ],
      answer: 0,
      explanation: '„To look up to someone“ = zu jemandem aufsehen / jemanden bewundern.'
    },
    {
      id: 'ev-21',
      type: 'input',
      topic: 'Vocabulary · Opposites',
      level: 'Mittel',
      prompt: 'Write the opposite of “advantage” (Nachteil):',
      placeholder: 'Wort eingeben',
      hint: 'Präfix „dis-“ vor „advantage“.',
      accept: ['disadvantage'],
      explanation: 'Das Gegenteil von „advantage“ (Vorteil) lautet „disadvantage“ (Nachteil).'
    },
    {
      id: 'ev-22',
      type: 'mc',
      topic: 'Vocabulary · Synonyms',
      level: 'Schwer',
      prompt: 'Which word is a synonym for “crucial”?',
      options: ['essential / vital', 'optional', 'harmless', 'ordinary'],
      answer: 0,
      explanation: '„Crucial“ bedeutet entscheidend / extrem wichtig — genau wie „essential“ oder „vital“.'
    },
    {
      id: 'ev-23',
      type: 'mc',
      topic: 'Vocabulary · Collocations',
      level: 'Mittel',
      prompt: 'Which verb completes the phrase? “It’s important to ____ attention during the safety briefing.”',
      options: ['pay', 'give', 'take', 'do'],
      answer: 0,
      explanation: 'Die feste Wendung heißt immer „to pay attention“ (aufpassen / Aufmerksamkeit schenken).'
    },
    {
      id: 'ev-24',
      type: 'mc',
      topic: 'Vocabulary · Context',
      level: 'Schwer',
      prompt: 'What does “versatile” mean if we call a smartphone or a player “versatile”?',
      options: [
        'able to do many different things well (vielseitig)',
        'very fragile and expensive',
        'useful for only one single task',
        'impossible to repair'
      ],
      answer: 0,
      explanation: '„Versatile“ beschreibt etwas oder jemanden, der vielseitig einsetzbar und flexibel ist.'
    }
  ];

  const READING_BLOCKS = [
    {
      passage: {
        title: 'The 15-Minute Neighbourhood',
        tag: 'Reading · Urban Life',
        paragraphs: [
          'Imagine stepping out of your front door and reaching your school, a library, a sports pitch, and a grocery store within a 15-minute walk or bike ride. That is the core idea behind the “15-minute city”, an urban planning concept currently tested in cities from Paris to Portland.',
          'Supporters argue that shorter daily trips cut traffic jams and air pollution while giving teenagers more independence without needing a parent’s car. Critics, however, warn that turning neighbourhoods into self-contained zones can raise housing prices in popular districts unless cities invest equally in every area.'
        ]
      },
      questions: [
        {
          id: 'et-1-1',
          type: 'mc',
          topic: 'Reading Comprehension',
          level: 'Mittel',
          prompt: 'What is the main goal of a “15-minute city”?',
          options: [
            'Most daily destinations should be reachable within 15 minutes on foot or by bike.',
            'Cars should be banned from all highways around the country.',
            'School lessons should last only 15 minutes.',
            'Everyone should move into the city centre within 15 days.'
          ],
          answer: 0,
          explanation: 'Der erste Absatz erklärt, dass Schule, Bibliothek, Sportplatz und Geschäfte in 15 Minuten zu Fuß oder per Rad erreichbar sein sollen.'
        },
        {
          id: 'et-1-2',
          type: 'mc',
          topic: 'Reading · Inference',
          level: 'Schwer',
          prompt: 'Why is this concept especially attractive for teenagers according to the text?',
          options: [
            'They gain more independence without relying on parents to drive them.',
            'Public buses become completely free for adults.',
            'Cities stop building schools in the suburbs.',
            'Bicycle shops give discounts to students.'
          ],
          answer: 0,
          explanation: '„giving teenagers more independence without needing a parent’s car“ steht im zweiten Absatz.'
        },
        {
          id: 'et-1-3',
          type: 'mc',
          topic: 'Reading · Critical Thinking',
          level: 'Schwer',
          prompt: 'What risk do critics point out?',
          options: [
            'Popular districts could become more expensive unless all areas receive equal investment.',
            'People will forget how to ride bicycles.',
            'Traffic pollution will triple overnight.',
            'Grocery stores will close on weekends.'
          ],
          answer: 0,
          explanation: 'Kritiker warnen vor steigenden Wohnkosten in beliebten Vierteln, wenn nicht überall gleich investiert wird.'
        }
      ]
    },
    {
      passage: {
        title: 'Why Our Brains Love Cliffhangers',
        tag: 'Reading · Psychology',
        paragraphs: [
          'Have you ever promised yourself to watch “just one episode” and suddenly realised it is midnight? Series creators rely on a psychological trick known as the Zeigarnik effect: our brains remember unfinished tasks and unresolved stories far better than completed ones.',
          'When an episode cuts to black right at a moment of danger, your brain experiences mild tension and craves closure. Interestingly, psychologists found that the same effect can help with studying—taking a short break while a problem is still partly unsolved keeps your mind gently engaged, making it easier to pick up again afterwards.'
        ]
      },
      questions: [
        {
          id: 'et-2-1',
          type: 'mc',
          topic: 'Reading Comprehension',
          level: 'Mittel',
          prompt: 'What does the Zeigarnik effect describe?',
          options: [
            'The brain remembers unfinished events or stories better than finished ones.',
            'People always fall asleep faster after watching action films.',
            'Longer episodes automatically get better reviews.',
            'Studying late at night improves memory by 100%.'
          ],
          answer: 0,
          explanation: 'Der Text definiert den Effekt als stärkere Erinnerung an unvollendete Aufgaben und ungelöste Geschichten.'
        },
        {
          id: 'et-2-2',
          type: 'mc',
          topic: 'Reading · Detail',
          level: 'Schwer',
          prompt: 'According to the text, how can students actually use this effect positively?',
          options: [
            'By pausing briefly in the middle of a task so returning to it feels easier.',
            'By watching three seasons of a series before an exam.',
            'By never finishing any homework assignment.',
            'By turning off the lights while reading.'
          ],
          answer: 0,
          explanation: 'Eine kurze Pause einzulegen, während ein Problem noch halb offen ist, hält das Gehirn interessiert für den Wiedereinstieg.'
        },
        {
          id: 'et-2-3',
          type: 'mc',
          topic: 'Vocabulary in Context',
          level: 'Schwer',
          prompt: 'What does “craves closure” mean in the second paragraph?',
          options: [
            'strongly wants a clear ending or resolution',
            'wants to close the laptop immediately',
            'forgets the characters’ names',
            'refuses to watch another episode'
          ],
          answer: 0,
          explanation: '„Closure“ ist ein befriedigender Abschluss/Auflösung; „to crave“ heißt sich stark nach etwas sehnen.'
        }
      ]
    },
    {
      passage: {
        title: 'Teen Inventors Cleaning the Oceans',
        tag: 'Reading · Innovation',
        paragraphs: [
          'Microplastics—tiny fragments smaller than five millimetres—are notoriously hard to filter out of rivers because conventional nets also trap fish and plankton. Inspired by a science fair challenge, two 14-year-old students tested an unexpected solution: mixing harmless magnetic iron powder with cooking oil.',
          'When poured into contaminated water samples, the oily mixture bound only to the plastic particles. Using a simple neodymium magnet, the students pulled over 85 per cent of the microplastics out of the beaker in less than a minute. While scaling the method up for real rivers still requires further testing, their prototype proved that creative ideas do not need huge laboratories.'
        ]
      },
      questions: [
        {
          id: 'et-3-1',
          type: 'mc',
          topic: 'Reading Comprehension',
          level: 'Mittel',
          prompt: 'Why are ordinary nets unsuitable for catching microplastics in rivers?',
          options: [
            'They also accidentally trap fish and plankton.',
            'Plastic dissolves completely as soon as it touches a net.',
            'Nets cannot stay underwater for more than ten seconds.',
            'Microplastics are too heavy for any net to lift.'
          ],
          answer: 0,
          explanation: 'Im ersten Absatz steht: „because conventional nets also trap fish and plankton“.'
        },
        {
          id: 'et-3-2',
          type: 'mc',
          topic: 'Reading · Process',
          level: 'Schwer',
          prompt: 'How did the students separate the plastic from the water?',
          options: [
            'They bound the plastic to an oily magnetic mixture and lifted it out with a magnet.',
            'They boiled the water until all plastic evaporated.',
            'They froze the samples and cut the plastic out with scissors.',
            'They used microscopic robots powered by solar panels.'
          ],
          answer: 0,
          explanation: 'Eisenpulver + Speiseöl band das Mikroplastik, das anschließend mit einem Magneten herausgezogen wurde.'
        },
        {
          id: 'et-3-3',
          type: 'mc',
          topic: 'Reading · Nuance',
          level: 'Schwer',
          prompt: 'What limitation does the final sentence mention?',
          options: [
            'Using the method in real rivers on a large scale still needs more testing.',
            'The magnet only worked on red plastic pieces.',
            'The experiment failed to remove even 10% of the plastic.',
            'The students were not allowed to enter the science fair.'
          ],
          answer: 0,
          explanation: '„scaling the method up for real rivers still requires further testing“ weist auf den nächsten notwendigen Schritt hin.'
        }
      ]
    },
    {
      passage: {
        title: 'Midnight at the Observatory',
        tag: 'Reading · Short Story',
        paragraphs: [
          'Amir adjusted the brass eyepiece on the rooftop telescope, his fingers stiff from the October breeze. All week, clouds had ruined his astronomy club’s chance to photograph Jupiter’s four largest moons. Tonight, the sky finally looked like black velvet.',
          '“Got them!” he whispered, pointing at the faint line of four tiny pinpricks beside the glowing planet. Even though they looked no bigger than grains of dust, Amir knew each one was a world of its own—one covered in active volcanoes, another hiding a frozen ocean beneath miles of ice. Suddenly, the cold wind didn’t bother him at all.'
        ]
      },
      questions: [
        {
          id: 'et-4-1',
          type: 'mc',
          topic: 'Reading Comprehension',
          level: 'Mittel',
          prompt: 'Why couldn’t the astronomy club take photos earlier in the week?',
          options: [
            'Cloudy weather blocked their view of the sky.',
            'The telescope was broken until Friday.',
            'Jupiter was behind the sun all week.',
            'The rooftop door was locked.'
          ],
          answer: 0,
          explanation: '„All week, clouds had ruined his astronomy club’s chance…“.'
        },
        {
          id: 'et-4-2',
          type: 'mc',
          topic: 'Reading · Figurative Language',
          level: 'Schwer',
          prompt: 'What is meant by “the sky finally looked like black velvet”?',
          options: [
            'The night sky was deep dark and completely clear.',
            'Heavy storm clouds were gathering above the roof.',
            'City streetlights turned the sky bright orange.',
            'Snow was falling softly onto the telescope.'
          ],
          answer: 0,
          explanation: '„Black velvet“ (schwarzer Samt) beschreibt poetisch einen tiefdunklen, klaren Nachthimmel.'
        },
        {
          id: 'et-4-3',
          type: 'mc',
          topic: 'Reading · Inference',
          level: 'Mittel',
          prompt: 'Why did Amir stop noticing the cold wind at the end?',
          options: [
            'His excitement and wonder about the distant moons made him forget the cold.',
            'Someone brought him a hot chocolate.',
            'The wind suddenly stopped blowing.',
            'He went back inside the building.'
          ],
          answer: 0,
          explanation: 'Die Faszination darüber, dass die winzigen Lichtpunkte ganze Welten mit Vulkanen und Eisozeanen sind, lässt ihn die Kälte vergessen.'
        }
      ]
    },
    {
      passage: {
        title: 'Can Gaming Sharpen Real-World Skills?',
        tag: 'Reading · Debate',
        paragraphs: [
          'For years, video games were dismissed as a pure waste of time. Yet recent university studies show a more nuanced picture: fast-paced strategy and cooperative multiplayer games can improve spatial awareness, reaction speed, and team communication under pressure.',
          'Still, researchers emphasize that balance matters more than total screen time. Playing for an hour after finishing responsibilities can be refreshing, whereas sacrificing sleep or physical movement quickly wipes out those benefits. In short, how and when you play counts far more than the controller itself.'
        ]
      },
      questions: [
        {
          id: 'et-5-1',
          type: 'mc',
          topic: 'Reading Comprehension',
          level: 'Mittel',
          prompt: 'Which skills can cooperative and strategy games strengthen according to studies?',
          options: [
            'Spatial awareness, reaction speed, and team communication.',
            'Handwriting speed and memorizing phone numbers.',
            'Cooking and long-distance running.',
            'Sleeping without dreaming.'
          ],
          answer: 0,
          explanation: 'Diese drei Fähigkeiten werden direkt am Ende des ersten Absatzes genannt.'
        },
        {
          id: 'et-5-2',
          type: 'mc',
          topic: 'Reading · Main Idea',
          level: 'Schwer',
          prompt: 'What cancels out the positive effects of gaming according to the researchers?',
          options: [
            'Losing sleep or skipping physical activity because of excessive gaming.',
            'Playing with friends online.',
            'Using a wireless controller.',
            'Playing strategy games instead of puzzles.'
          ],
          answer: 0,
          explanation: '„sacrificing sleep or physical movement quickly wipes out those benefits“.'
        },
        {
          id: 'et-5-3',
          type: 'mc',
          topic: 'Reading · Tone',
          level: 'Mittel',
          prompt: 'What is the author’s conclusion?',
          options: [
            'Moderation and timing decide whether gaming helps or harms.',
            'Teenagers should stop playing video games completely.',
            'Video games can replace all school sports.',
            'Only single-player games are worth playing.'
          ],
          answer: 0,
          explanation: '„how and when you play counts far more than the controller itself“ fasst das Gleichgewicht zusammen.'
        }
      ]
    },
    {
      passage: {
        title: 'How Emojis Became a Global Language',
        tag: 'Reading · Culture',
        paragraphs: [
          'In the late 1990s, Japanese designer Shigetaka Kurita created a set of 176 tiny pixel icons—only 12 by 12 pixels each—to help mobile users express tone quickly on small screens. Back then, nobody imagined those blocky symbols would evolve into a universal visual vocabulary used billions of times a day.',
          'Linguists point out that emojis rarely replace whole sentences; instead, they act like facial expressions in face-to-face conversation, softening a blunt message or signalling irony. However, cultural misunderstandings still happen—a gesture that feels friendly in one country can seem sarcastic or rude in another.'
        ]
      },
      questions: [
        {
          id: 'et-6-1',
          type: 'mc',
          topic: 'Reading Comprehension',
          level: 'Mittel',
          prompt: 'Why were the first emojis originally invented in Japan?',
          options: [
            'To help mobile users show tone quickly on tiny screens.',
            'To replace the Japanese alphabet completely.',
            'To decorate print newspapers.',
            'To create a secret code for pilots.'
          ],
          answer: 0,
          explanation: 'Kurita entwarf die 176 Pixel-Icons, um auf kleinen Handybildschirmen schnell Stimmung/Ton auszudrücken.'
        },
        {
          id: 'et-6-2',
          type: 'mc',
          topic: 'Reading · Comparison',
          level: 'Schwer',
          prompt: 'What role do emojis play in messages according to linguists?',
          options: [
            'They function like facial expressions, showing irony or softening direct statements.',
            'They make every text twice as difficult to read.',
            'They completely replace verbs and nouns.',
            'They prevent all misunderstandings between cultures.'
          ],
          answer: 0,
          explanation: 'Sie wirken wie Mimik im direkten Gespräch („like facial expressions“).'
        },
        {
          id: 'et-6-3',
          type: 'mc',
          topic: 'Reading · Contrast',
          level: 'Mittel',
          prompt: 'What problem can still occur when using emojis internationally?',
          options: [
            'The same symbol may be interpreted differently across cultures.',
            'Pixel icons no longer appear on modern smartphones.',
            'Emojis cannot be sent after midnight.',
            'Linguists banned the original 176 icons.'
          ],
          answer: 0,
          explanation: 'Der letzte Satz warnt vor kulturellen Missverständnissen bei Gesten und Symbolen.'
        }
      ]
    }
  ];

  function getDailyEnglischQuiz(dayIndex) {
    const grammarPool =
      Array.isArray(global.EnglischGrammarPool) && global.EnglischGrammarPool.length
        ? global.EnglischGrammarPool
        : GRAMMAR_POOL;
    const vocabPool =
      Array.isArray(global.EnglischVocabPool) && global.EnglischVocabPool.length
        ? global.EnglischVocabPool
        : VOCABULARY_POOL;

    const coreReading = READING_BLOCKS.map((block) => ({
      passage: block.passage,
      questions: [block.questions[0]]
    }));
    const extReading = Array.isArray(global.EnglischReadingPool) ? global.EnglischReadingPool : [];
    const readingPool = coreReading.concat(extReading);

    const grammar = global.LevelUpDaily.pickDailyCycle(grammarPool, dayIndex, 2, 503);
    const vocab = global.LevelUpDaily.pickDailyCycle(vocabPool, dayIndex, 2, 607);
    const readingPick = global.LevelUpDaily.pickDailyCycle(readingPool, dayIndex, 1, 709)[0];

    return {
      subjectName: 'Englisch',
      sections: [
        {
          id: 'grammar',
          title: 'Part 1 · Grammar',
          badge: `${grammar.length} Tasks`,
          questions: grammar
        },
        {
          id: 'vocabulary',
          title: 'Part 2 · Vocabulary',
          badge: `${vocab.length} Tasks`,
          questions: vocab
        },
        {
          id: 'reading',
          title: 'Part 3 · Reading Comprehension',
          badge: `${readingPick.questions.length} Task${readingPick.questions.length === 1 ? '' : 's'}`,
          passage: readingPick.passage,
          questions: readingPick.questions
        }
      ]
    };
  }

  global.EnglischBank = { getDailyEnglischQuiz };
})(window);

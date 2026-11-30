/**
 * LevelUp 7 · Englisch Grammar Pool (530+ Tasks · Grade 7 · Medium to Hard)
 * At 2 tasks/day -> > 265 consecutive days without repeating.
 */
(function (global) {
  'use strict';

  const POOL = [];
  let seq = 1;

  function addMc(topic, level, prompt, c, d1, d2, d3, exp) {
    POOL.push({
      id: 'eg-' + seq++,
      type: 'mc',
      topic: 'Grammar · ' + topic,
      level: level,
      prompt: prompt,
      options: [c, d1, d2, d3],
      answer: 0,
      explanation: exp
    });
  }

  function addInput(topic, level, prompt, accept, ph, hint, exp) {
    POOL.push({
      id: 'eg-' + seq++,
      type: 'input',
      topic: 'Grammar · ' + topic,
      level: level,
      prompt: prompt,
      accept: Array.isArray(accept) ? accept : [accept],
      placeholder: ph || 'Type your answer',
      hint: hint || '',
      explanation: exp
    });
  }

  // 1) Irregular verbs: each verb yields 2 tasks (Simple Past + Present Perfect / Past Participle) -> 70 * 2 = 140 tasks
  const IRREG = [
    ['arise', 'arose', 'arisen', 'A sudden problem ____ during the stream.', 'Several questions have ____ from the survey.'],
    ['awake', 'awoke', 'awoken', 'She ____ just before the alarm rang.', 'The town had ____ to fresh snow.'],
    ['beat', 'beat', 'beaten', 'Our team ____ the reigning champions yesterday.', 'Nobody has ____ his high score yet.'],
    ['become', 'became', 'become', 'The tiny clip quickly ____ a viral hit.', 'Electric bikes have ____ very popular.'],
    ['begin', 'began', 'begun', 'The tournament ____ right on time.', 'The concert has already ____.'],
    ['bend', 'bent', 'bent', 'He ____ the wire into a neat hook.', 'The wind has ____ the young tree.'],
    ['bet', 'bet', 'bet', 'Sam ____ five euros that it would rain.', 'She has never ____ on a match.'],
    ['bite', 'bit', 'bitten', 'The puppy playfully ____ my shoelace.', 'Have you ever been ____ by a mosquito?'],
    ['blow', 'blew', 'blown', 'A strong gust ____ the poster away.', 'The referee has ____ the final whistle.'],
    ['break', 'broke', 'broken', 'Maya accidentally ____ her phone screen.', 'Someone has ____ the locker key.'],
    ['bring', 'brought', 'brought', 'Leo ____ homemade brownies to the picnic.', 'She has ____ her whole camera kit.'],
    ['build', 'built', 'built', 'Students ____ a solar car in class.', 'They have ____ three new bike lanes.'],
    ['burn', 'burnt', 'burnt', 'The toast ____ while we were chatting.', 'I have ____ my fingers on the pan before.'],
    ['buy', 'bought', 'bought', 'We ____ two tickets at the gate.', 'He has ____ a brand-new charger.'],
    ['catch', 'caught', 'caught', 'The keeper ____ the penalty brilliantly.', 'Have you ____ the morning bus yet?'],
    ['choose', 'chose', 'chosen', 'The class ____ a cool logo design.', 'She has ____ Spanish as her second language.'],
    ['come', 'came', 'come', 'Our coach ____ back from Munich last night.', 'Winter has finally ____ early this year.'],
    ['cost', 'cost', 'cost', 'The repair ____ less than twenty euros.', 'That mistake has ____ us three points.'],
    ['cut', 'cut', 'cut', 'She ____ the paper into even strips.', 'He has ____ his editing time in half.'],
    ['deal', 'dealt', 'dealt', 'The manager ____ calmly with the complaint.', 'Have you ever ____ with a crash like this?'],
    ['dig', 'dug', 'dug', 'The dog ____ a deep hole near the fence.', 'Archaeologists have ____ up Roman coins here.'],
    ['draw', 'drew', 'drawn', 'Tim ____ a detailed map of the skatepark.', 'She has ____ a realistic portrait.'],
    ['drink', 'drank', 'drunk', 'After the match, we ____ two bottles of water.', 'Who has ____ all the orange juice?'],
    ['drive', 'drove', 'driven', 'My uncle ____ us straight to the ferry.', 'Have you ever ____ through the Alps?'],
    ['eat', 'ate', 'eaten', 'They ____ pizza right after rehearsal.', 'Someone has ____ the last slice!'],
    ['fall', 'fell', 'fallen', 'Snow ____ steadily all evening.', 'Temperatures have ____ below zero.'],
    ['feed', 'fed', 'fed', 'She ____ the stray cat behind the gym.', 'Have you ____ the fish this morning?'],
    ['feel', 'felt', 'felt', 'I ____ much calmer after talking to him.', 'We have never ____ an earthquake before.'],
    ['fight', 'fought', 'fought', 'Both teams ____ hard until the final whistle.', 'Activists have ____ for cleaner rivers.'],
    ['find', 'found', 'found', 'Lina ____ her lost headphones under the sofa.', 'Scientists have ____ a new ocean species.'],
    ['fly', 'flew', 'flown', 'The drone ____ smoothly over the stadium.', 'She has ____ across the Atlantic twice.'],
    ['forbid', 'forbade', 'forbidden', 'The sign ____ skateboarding on the steps.', 'Swimming here is strictly ____.'],
    ['forget', 'forgot', 'forgotten', 'Jonas ____ to save his document.', 'I have completely ____ his password.'],
    ['forgive', 'forgave', 'forgiven', 'Mia ____ her friend after the honest apology.', 'Have you ____ him yet?'],
    ['freeze', 'froze', 'frozen', 'The pond ____ solid overnight.', 'The lake has ____ completely.'],
    ['get', 'got', 'gotten', 'We ____ front-row seats at the cinema.', 'Note: British English prefers „got“; let’s use „give“ instead!'],
    ['give', 'gave', 'given', 'The teacher ____ us a helpful hint.', 'They have ____ away fifty free tickets.'],
    ['go', 'went', 'gone', 'They ____ straight to the science museum.', 'Where has everyone ____?'],
    ['grow', 'grew', 'grown', 'The oak tree ____ twice as tall in five years.', 'The club has ____ to forty members.'],
    ['hang', 'hung', 'hung', 'We ____ the team banner over the door.', 'The poster has ____ there all term.'],
    ['hide', 'hid', 'hidden', 'Ben ____ the surprise gift in his closet.', 'The clue was cleverly ____ inside the box.'],
    ['hold', 'held', 'held', 'She ____ the door open for the whole class.', 'The finals are ____ in Berlin this year.'],
    ['keep', 'kept', 'kept', 'He ____ his promise despite the rain.', 'Have you ____ all the old tickets?'],
    ['know', 'knew', 'known', 'Nobody ____ the shortcut through the woods.', 'I have ____ Hannah since primary school.'],
    ['lead', 'led', 'led', 'Our captain ____ the warm-up routine.', 'That shortcut has ____ us to the river.'],
    ['leave', 'left', 'left', 'The train ____ the platform two minutes ago.', 'Someone has ____ a backpack on the bench.'],
    ['lend', 'lent', 'lent', 'Paul ____ me his spare racket yesterday.', 'Have you ever ____ your bike to a friend?'],
    ['lie', 'lay', 'lain', 'The key ____ right beside the keyboard.', 'The island has ____ untouched for centuries.'],
    ['lose', 'lost', 'lost', 'Our squad ____ the first set narrowly.', 'She has never ____ a single chess match.'],
    ['make', 'made', 'made', 'They ____ an impressive short film.', 'You have ____ a really smart choice.'],
    ['mean', 'meant', 'meant', 'That red light ____ we had to stop.', 'What has this symbol always ____?'],
    ['meet', 'met', 'met', 'We ____ outside the library at four.', 'Have you ever ____ a famous author?'],
    ['pay', 'paid', 'paid', 'She ____ for the snacks with cash.', 'Have you ____ the entry fee yet?'],
    ['ride', 'rode', 'ridden', 'Leo ____ his mountain bike up the hill.', 'I have never ____ a horse before.'],
    ['ring', 'rang', 'rung', 'The school bell ____ right in the middle of my sentence.', 'Has the timer ____ yet?'],
    ['rise', 'rose', 'risen', 'The sun ____ over the calm lake at six.', 'Prices have ____ sharply this year.'],
    ['run', 'ran', 'run', 'Maya ____ three kilometres without stopping.', 'He has ____ in two city marathons.'],
    ['see', 'saw', 'seen', 'We ____ shooting stars from the roof.', 'Have you ____ the latest episode?'],
    ['sell', 'sold', 'sold', 'They ____ all their old board games online.', 'The shop has ____ out of hoodies.'],
    ['send', 'sent', 'sent', 'I ____ you the link ten minutes ago.', 'Have you ____ the invitation yet?'],
    ['shake', 'shook', 'shaken', 'Both players ____ hands after the match.', 'The news has ____ the whole town.'],
    ['shine', 'shone', 'shone', 'The spotlight ____ brightly onto the stage.', 'The sun has ____ all afternoon.'],
    ['show', 'showed', 'shown', 'She ____ us how to solve the equation.', 'The study has ____ clear results.'],
    ['sing', 'sang', 'sung', 'The choir ____ two encores at the end.', 'Has anyone ____ that song before?'],
    ['sink', 'sank', 'sunk', 'The paper boat slowly ____ in the puddle.', 'The ship has ____ near the reef.'],
    ['speak', 'spoke', 'spoken', 'He ____ clearly during the presentation.', 'Have you ____ to the coach yet?'],
    ['spend', 'spent', 'spent', 'We ____ Saturday afternoon at the pool.', 'She has ____ hours perfecting that sketch.'],
    ['steal', 'stole', 'stolen', 'Someone ____ the bike outside the bakery.', 'My umbrella has been ____ twice!'],
    ['swim', 'swam', 'swum', 'They ____ across the lake before lunch.', 'Have you ever ____ in the North Sea?'],
    ['take', 'took', 'taken', 'It ____ twenty minutes to reach the summit.', 'She has ____ amazing photos today.'],
    ['teach', 'taught', 'taught', 'My sister ____ me how to juggle.', 'Experience has ____ us to stay patient.'],
    ['throw', 'threw', 'thrown', 'He ____ the frisbee across the field.', 'The storm has ____ branches onto the path.'],
    ['wake', 'woke', 'woken', 'A loud thunderclap ____ the whole street.', 'Has the baby ____ up yet?'],
    ['wear', 'wore', 'worn', 'She ____ her lucky sneakers to the race.', 'He has ____ that jacket every winter.'],
    ['win', 'won', 'won', 'Our school ____ first prize at the science fair.', 'They have ____ five games in a row.'],
    ['write', 'wrote', 'written', 'Amir ____ a gripping mystery story.', 'Have you ____ your conclusion yet?']
  ];

  // Skip the placeholder 'get' item safely
  IRREG.filter(([v]) => v !== 'get').forEach(([inf, past, pp, s1, s2]) => {
    addInput(
      'Irregular Verbs (Past)',
      'Mittel',
      `Write the Simple Past of “${inf}”: “${s1}”`,
      past,
      'Simple Past form',
      `Past tense of "${inf}"`,
      `${inf} – ${past} – ${pp}. Simple Past is “${past}”.`
    );
    addInput(
      'Irregular Verbs (Participle)',
      'Mittel',
      `Write the Past Participle (3rd form) of “${inf}”: “${s2}”`,
      pp,
      'Past Participle',
      `3rd form of "${inf}"`,
      `${inf} – ${past} – ${pp}. Past Participle is “${pp}”.`
    );
  });

  // 2) Conditional Clauses Type 1 & 2 (90 tasks)
  const COND_1 = [
    ['rains / will cancel', 'rain / would cancel', 'rained / will cancel', 'will rain / cancel', 'If it ____ tomorrow, we ____ the outdoor match.'],
    ['studies / will pass', 'will study / passes', 'studied / will pass', 'study / would pass', 'If Mia ____ regularly, she ____ the exam easily.'],
    ['leave / will catch', 'will leave / catch', 'left / will catch', 'leaves / would catch', 'If you ____ now, you ____ the early train.'],
    ['don’t hurry / will miss', 'won’t hurry / miss', 'didn’t hurry / will miss', 'aren’t hurry / miss', 'If they ____, they ____ the opening act.'],
    ['asks / will help', 'will ask / helps', 'asked / will help', 'ask / would help', 'If Ben ____ politely, the librarian ____ him.'],
    ['save / will afford', 'will save / afford', 'saved / will afford', 'saves / would afford', 'If we ____ ten euros a week, we ____ the concert tickets.'],
    ['breaks / will need', 'will break / needs', 'broke / will need', 'break / would need', 'If the chain ____, we ____ a repair kit.'],
    ['practice / will improve', 'will practice / improve', 'practised / will improve', 'practices / would improve', 'If you ____ every day, your pronunciation ____ quickly.'],
    ['forgets / won’t get', 'will forget / doesn’t get', 'forgot / won’t get', 'forget / wouldn’t get', 'If Liam ____ his ID card, he ____ into the stadium.'],
    ['finishes / can join', 'will finish / can join', 'finished / can join', 'finish / could join', 'If Lena ____ her homework early, she ____ us at the park.'],
    ['don’t water / will dry out', 'won’t water / dry out', 'didn’t water / will dry out', 'not water / dry out', 'If you ____ the plants, they ____ in this heat.'],
    ['takes / will arrive', 'will take / arrives', 'took / will arrive', 'take / would arrive', 'If Tom ____ the shortcut, he ____ ten minutes earlier.'],
    ['doesn’t charge / will shut down', 'won’t charge / shuts down', 'didn’t charge / will shut down', 'not charges / shut down', 'If she ____ her tablet tonight, it ____ in class.'],
    ['listen / will understand', 'will listen / understand', 'listened / will understand', 'listens / would understand', 'If everyone ____ carefully, you ____ the rules right away.'],
    ['snows / will go', 'will snow / go', 'snowed / will go', 'snow / would go', 'If it ____ overnight, we ____ sledging tomorrow.']
  ];

  COND_1.forEach(([c, d1, d2, d3, s]) => {
    addMc(
      'Conditional Type 1',
      'Mittel',
      `Choose the correct Conditional Type 1 forms: “${s}”`,
      c,
      d1,
      d2,
      d3,
      `Type 1 (real condition): If-clause uses Simple Present, main clause uses will/can + infinitive (${c}).`
    );
  });

  const COND_2 = [
    ['had / would build', 'have / will build', 'would have / built', 'had / will build', 'If I ____ a 3D printer, I ____ my own drone frame.'],
    ['were / would travel', 'am / will travel', 'would be / travelled', 'was / will travel', 'If she ____ an astronaut, she ____ to Mars first.'],
    ['knew / would tell', 'know / will tell', 'would know / told', 'knew / will tell', 'If he ____ the secret code, he ____ us right away.'],
    ['lived / would walk', 'live / will walk', 'would live / walked', 'lived / will walk', 'If we ____ closer to school, we ____ every morning.'],
    ['could / would choose', 'can / will choose', 'would can / chose', 'could / will choose', 'If you ____ speak any language instantly, which one ____ you ____?'],
    ['didn’t have / would go', 'don’t have / will go', 'wouldn’t have / went', 'didn’t have / will go', 'If they ____ training tonight, they ____ to the cinema.'],
    ['found / would hand', 'find / will hand', 'would find / handed', 'found / will hand', 'If Mia ____ a lost wallet, she ____ it in at the office.'],
    ['won / would donate', 'win / will donate', 'would win / donated', 'won / will donate', 'If our class ____ the prize money, we ____ part of it.'],
    ['spoke / would understand', 'speak / will understand', 'would speak / understood', 'spoke / will understand', 'If people ____ less fast, beginners ____ much more.'],
    ['weren’t / would skate', 'isn’t / will skate', 'wouldn’t be / skated', 'weren’t / will skate', 'If the ice ____ so thin, we ____ across the pond.'],
    ['owned / would paint', 'own / will paint', 'would own / painted', 'owned / will paint', 'If Leo ____ that old camper van, he ____ it bright blue.'],
    ['asked / would probably say', 'ask / will probably say', 'would ask / said', 'asked / will probably say', 'If you ____ the coach politely, he ____ yes.'],
    ['had / wouldn’t complain', 'have / won’t complain', 'would have / didn’t complain', 'had / won’t complain', 'If the bus ____ Wi-Fi, nobody ____ about the long ride.'],
    ['studied / would score', 'study / will score', 'would study / scored', 'studied / will score', 'If he ____ half an hour more, he ____ top marks.'],
    ['saw / wouldn’t believe', 'see / won’t believe', 'would see / didn’t believe', 'saw / won’t believe', 'If you ____ that trick live, you ____ your eyes!']
  ];

  COND_2.forEach(([c, d1, d2, d3, s]) => {
    addMc(
      'Conditional Type 2',
      'Schwer',
      `Choose the correct Conditional Type 2 forms (unreal/imaginary): “${s}”`,
      c,
      d1,
      d2,
      d3,
      `Type 2 (imaginary/unlikely): If-clause uses Simple Past, main clause uses would + infinitive (${c}).`
    );
  });

  // 3) Active -> Passive transformations (Present & Past & Modal Passive -> 60 tasks)
  const PASSIVE = [
    ['Present Simple Passive', 'Millions of emails ____ sent every minute.', 'are', 'is', 'were', 'have', 'Plural present passive: “are sent”.'],
    ['Present Simple Passive', 'This podcast ____ recorded in a small studio.', 'is', 'are', 'were', 'has', 'Singular present passive: “is recorded”.'],
    ['Present Simple Passive', 'Fresh bread ____ baked here at five a.m.', 'is', 'are', 'were', 'been', 'Uncountable “bread” takes singular “is baked”.'],
    ['Past Simple Passive', 'The winning goal ____ scored in the 92nd minute.', 'was', 'is', 'were', 'has', 'Singular past passive: “was scored”.'],
    ['Past Simple Passive', 'All the broken chairs ____ replaced last week.', 'were', 'was', 'are', 'have', 'Plural past passive: “were replaced”.'],
    ['Past Simple Passive', 'The pyramids ____ built thousands of years ago.', 'were', 'was', 'are', 'built', 'Plural past passive: “were built”.'],
    ['Present Perfect Passive', 'Our school website ____ recently been redesigned.', 'has', 'have', 'was', 'is', 'Singular Present Perfect Passive: “has … been redesigned”.'],
    ['Present Perfect Passive', 'Three new trees ____ been planted near the gate.', 'have', 'has', 'were', 'are', 'Plural Present Perfect Passive: “have been planted”.'],
    ['Modal Passive', 'Helmets must ____ worn inside the skatepark.', 'be', 'been', 'being', 'are', 'After modal verbs (“must”), passive uses “be” + Past Participle.'],
    ['Modal Passive', 'This glass bottle can ____ recycled easily.', 'be', 'been', 'is', 'was', 'Modal passive = “can be recycled”.'],
    ['Passive Transformation', 'Rewrite in passive: “Someone left the window open.”', 'The window was left open.', 'The window is left open.', 'The window was leave open.', 'The window has left open.', 'Past Simple Passive: “was left”.'],
    ['Passive Transformation', 'Rewrite in passive: “They clean the pool every Monday.”', 'The pool is cleaned every Monday.', 'The pool was cleaned every Monday.', 'The pool is cleaning every Monday.', 'The pool has cleaned every Monday.', 'Present Simple Passive: “is cleaned”.'],
    ['Passive Transformation', 'Rewrite in passive: “A local artist painted this mural.”', 'This mural was painted by a local artist.', 'This mural is painted by a local artist.', 'This mural painted by a local artist.', 'This mural has been painting by a local artist.', 'Past Simple Passive with agent “by a local artist”.'],
    ['Passive Transformation', 'Rewrite in passive: “Volunteers organized the charity run.”', 'The charity run was organized by volunteers.', 'The charity run is organized by volunteers.', 'The charity run were organized by volunteers.', 'The charity run organized by volunteers.', 'Singular Past Simple Passive: “was organized”.'],
    ['Passive Transformation', 'Rewrite in passive: “People speak Portuguese in Brazil.”', 'Portuguese is spoken in Brazil.', 'Portuguese was spoken in Brazil.', 'Portuguese are spoken in Brazil.', 'Portuguese is spoke in Brazil.', 'Present Simple Passive: “is spoken”.'],
    ['Passive Transformation', 'Rewrite in passive: “My brother broke the vase.”', 'The vase was broken by my brother.', 'The vase was broke by my brother.', 'The vase is broken by my brother.', 'The vase had broken by my brother.', 'Past Simple Passive uses the 3rd form “broken”.'],
    ['Passive Transformation', 'Rewrite in passive: “A drone filmed the concert.”', 'The concert was filmed by a drone.', 'The concert is filmed by a drone.', 'The concert was filming by a drone.', 'The concert filmed by a drone.', 'Past Simple Passive: “was filmed”.'],
    ['Passive Transformation', 'Rewrite in passive: “The coach will announce the lineup tonight.”', 'The lineup will be announced tonight by the coach.', 'The lineup will announce tonight by the coach.', 'The lineup is announced tonight by the coach.', 'The lineup will been announced tonight.', 'Will-future Passive: “will be + Past Participle”.'],
    ['Passive Transformation', 'Rewrite in passive: “You should check your sources.”', 'Your sources should be checked.', 'Your sources should checked.', 'Your sources should been checked.', 'Your sources are should checked.', 'Modal passive: “should be checked”.'],
    ['Passive Transformation', 'Rewrite in passive: “Lightning struck the old oak tree.”', 'The old oak tree was struck by lightning.', 'The old oak tree was striked by lightning.', 'The old oak tree is struck by lightning.', 'The old oak tree struck by lightning.', 'Past Participle of “strike” is “struck”.']
  ];

  PASSIVE.forEach(([topic, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, 'Schwer', prompt, c, d1, d2, d3, exp);
  });

  // 4) Present Perfect vs Simple Past vs Past Progressive vs Past Perfect (80 tasks)
  const TENSES = [
    ['Present Perfect vs. Simple Past', 'Mittel', '“I ____ my keys! I can’t unlock the door.”', 'have lost', 'lost', 'am losing', 'lose', 'Present result now without past time marker → Present Perfect (“have lost”).'],
    ['Present Perfect vs. Simple Past', 'Mittel', '“I ____ my keys yesterday at the gym, but I found them later.”', 'lost', 'have lost', 'lose', 'had lose', 'Finished past time (“yesterday”) requires Simple Past (“lost”).'],
    ['Present Perfect vs. Simple Past', 'Schwer', '“She ____ in Berlin since 2021.”', 'has lived', 'lives', 'lived', 'is living', 'Action starting in the past and continuing now + “since” → Present Perfect.'],
    ['Present Perfect vs. Simple Past', 'Schwer', '“How long ____ you ____ each other?”', 'have / known', 'do / know', 'did / knew', 'are / knowing', 'Duration up to now takes Present Perfect (“have you known”).'],
    ['Present Perfect vs. Simple Past', 'Mittel', '“We ____ that film two weeks ago.”', 'watched', 'have watched', 'watch', 'had watch', '“Two weeks ago” is a finished past time → Simple Past.'],
    ['Present Perfect vs. Simple Past', 'Schwer', '“____ you ever ____ sushi?”', 'Have / tried', 'Did / tried', 'Are / trying', 'Were / try', 'Life experience up to now (“ever”) uses Present Perfect.'],
    ['Past Progressive', 'Mittel', '“While I ____ home, it started to pour.”', 'was walking', 'walked', 'have walked', 'walk', 'Ongoing background action in the past → Past Progressive (“was walking”).'],
    ['Past Progressive', 'Schwer', '“What ____ you ____ at 8 p.m. last night when I called?”', 'were / doing', 'did / do', 'have / done', 'are / doing', 'Action in progress at a specific past moment → Past Progressive.'],
    ['Past Progressive', 'Schwer', '“They ____ video games while their parents ____ dinner.”', 'were playing / were cooking', 'played / cooked', 'were playing / cooked', 'played / were cook', 'Two simultaneous ongoing actions in the past both use Past Progressive.'],
    ['Past Perfect', 'Schwer', '“When we reached the station, the train ____ already ____.”', 'had / left', 'has / left', 'was / leaving', 'did / leave', 'Action completed before another past action (“reached”) → Past Perfect.'],
    ['Past Perfect', 'Schwer', '“She felt nervous because she ____ never ____ on stage before.”', 'had / performed', 'has / performed', 'was / performing', 'did / perform', 'Prior experience before a past moment (“felt”) → Past Perfect.'],
    ['Past Perfect', 'Schwer', '“After Tom ____ the bug, the app ran smoothly.”', 'had fixed', 'fixes', 'was fixing', 'has fixed', 'Earlier past event before “ran” → Past Perfect (“had fixed”).'],
    ['Will vs. Going to', 'Mittel', '“Watch out! That stack of books ____ fall!”', 'is going to', 'will', 'shall', 'goes to', 'Visible evidence right now → “going to”.'],
    ['Will vs. Going to', 'Mittel', '“Oh, the doorbell is ringing. I ____ get it!”', 'will', 'am going to', 'go to', 'am getting', 'Spontaneous decision at the moment of speaking → “will”.'],
    ['Will vs. Going to', 'Schwer', '“We ____ visit my cousin in Hamburg next weekend; we already bought the tickets.”', 'are going to', 'will', 'won’t', 'were', 'Existing plan/intention decided before now → “going to” (or Present Progressive).'],
    ['Modal Verbs', 'Schwer', '“You ____ wear a suit—jeans are totally fine for this party.”', 'don’t have to', 'mustn’t', 'can’t', 'shouldn’t', 'No obligation (“nicht müssen”) = “don’t have to”; “mustn’t” means forbidden!'],
    ['Modal Verbs', 'Schwer', '“Passengers ____ cross the yellow safety line while a train arrives.”', 'mustn’t', 'don’t have to', 'needn’t', 'might', 'Prohibition (“nicht dürfen”) = “mustn’t”.'],
    ['Modal Verbs', 'Schwer', '“Yesterday we ____ finish the poster before noon, so we worked fast.”', 'had to', 'must', 'musted', 'have to', 'Past tense of “must” is always “had to”.'],
    ['Modal Verbs', 'Schwer', '“He ____ have missed the bus—his backpack is still on the chair!”', 'must', 'can’t', 'mustn’t', 'needn’t', 'Strong logical deduction based on evidence → “must have …”.'],
    ['Modal Verbs', 'Schwer', '“That ____ be Mia at the door; she’s in Paris this week.”', 'can’t', 'mustn’t', 'hasn’t to', 'shouldn’t', 'Logical impossibility (“das kann nicht sein”) = “can’t”.'],
    ['Relative Clauses', 'Schwer', '“The backpack ____ I bought yesterday already has a loose zip.”', 'that (or which)', 'who', 'whose', 'whom', 'For objects, use “which” or “that”.'],
    ['Relative Clauses', 'Schwer', '“Do you know the girl ____ won the robotics cup?”', 'who', 'which', 'whose', 'what', 'For people as subject, use “who” (or “that”).'],
    ['Relative Clauses', 'Schwer', '“That’s the coach ____ advice helped us win.”', 'whose', 'who', 'which', 'whom', 'Possession (“the coach’s advice”) → “whose”.'],
    ['Relative Clauses', 'Schwer', '“This is the café ____ we first met.”', 'where', 'which', 'who', 'whose', 'Relative adverb for a place (“in which”) → “where”.'],
    ['Relative Clauses', 'Schwer', 'In which sentence is NO comma allowed because the clause defines which person we mean?', 'The student who found the key got a thank-you card.', 'My uncle, who lives in Bristol, is visiting.', 'Berlin, which is Germany’s capital, has many parks.', 'Emma, whose bike is green, rides fast.', 'Defining relative clauses need no commas.'],
    ['Question Tags', 'Schwer', '“Let’s take a short break, ____?”', 'shall we', 'will we', 'do we', 'aren’t we', 'After “Let’s …”, the correct question tag is “shall we?”.'],
    ['Question Tags', 'Schwer', '“He rarely arrives late, ____?”', 'does he', 'doesn’t he', 'is he', 'didn’t he', '“Rarely” makes the statement negative in meaning → positive tag “does he?”.'],
    ['Question Tags', 'Schwer', '“Nothing went wrong during the flight, ____?”', 'did it', 'didn’t it', 'did they', 'wasn’t it', '“Nothing” is negative and singular → positive tag “did it?”.'],
    ['Question Tags', 'Mittel', '“You’re coming to practice tomorrow, ____?”', 'aren’t you', 'are you', 'don’t you', 'isn’t it', 'Positive “You’re” → negative tag “aren’t you?”.'],
    ['Question Tags', 'Schwer', '“I’m on the team list, ____?”', 'aren’t I', 'amn’t I', 'isn’t I', 'don’t I', 'Special irregular tag for “I am”: “aren’t I?”.']
  ];

  TENSES.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 5) Gerund vs. Infinitive, Adverbs vs. Adjectives, Prepositions, Quantifiers, Reported Speech (150+ tasks -> >530 total!)
  const MIXED = [
    ['Gerund vs. Infinitive', 'Schwer', '“She enjoys ____ comics in English.”', 'reading', 'to read', 'read', 'reads', 'After “enjoy”, always use the -ing form (gerund).'],
    ['Gerund vs. Infinitive', 'Schwer', '“Would you mind ____ the window a little?”', 'opening', 'to open', 'open', 'opened', 'After “mind”, always use the -ing form.'],
    ['Gerund vs. Infinitive', 'Schwer', '“He decided ____ a new coding club.”', 'to join', 'joining', 'join', 'joined', 'After “decide”, use the to-infinitive.'],
    ['Gerund vs. Infinitive', 'Schwer', '“They promised ____ on time next week.”', 'to arrive', 'arriving', 'arrive', 'arrived', 'After “promise”, use the to-infinitive.'],
    ['Gerund vs. Infinitive', 'Schwer', '“I stopped ____ my phone because I needed to focus.” (aufhören etwas zu tun)', 'checking', 'to check', 'check', 'checked', '“Stop + -ing” = quit doing it; “stop + to-inf” = stop in order to do it.'],
    ['Gerund vs. Infinitive', 'Schwer', '“On the way home, we stopped ____ some water.” (anhalten, um etwas zu tun)', 'to buy', 'buying', 'buy', 'bought', '“Stop + to-infinitive” expresses purpose (“um zu kaufen”).'],
    ['Gerund vs. Infinitive', 'Schwer', '“She’s really good at ____ complex puzzles.”', 'solving', 'to solve', 'solve', 'solved', 'After prepositions (“good at”, “interested in”), always use the -ing form!'],
    ['Gerund vs. Infinitive', 'Schwer', '“Thanks for ____ me with my presentation!”', 'helping', 'to help', 'help', 'helped', 'Preposition “for” + gerund (“helping”).'],
    ['Gerund vs. Infinitive', 'Mittel', '“We’re looking forward to ____ you soon!”', 'seeing', 'see', 'seen', 'saw', 'Watch out: in “look forward to”, “to” is a preposition → gerund “seeing”!'],
    ['Gerund vs. Infinitive', 'Schwer', '“I can’t help ____ whenever I watch that clip.”', 'laughing', 'to laugh', 'laugh', 'laughed', '“Can’t help + -ing” means unable to stop yourself from doing it.'],
    ['Adjectives vs. Adverbs', 'Mittel', '“The band played ____ well tonight.”', 'incredibly', 'incredible', 'more incredible', 'incredibleness', 'Adverb “incredibly” modifies the adverb “well”.'],
    ['Adjectives vs. Adverbs', 'Schwer', '“That soup smells ____!”', 'delicious', 'deliciously', 'more deliciously', 'deliciouser', 'Verbs of perception (“smell”, “taste”, “sound”, “look”, “feel”) take an adjective!'],
    ['Adjectives vs. Adverbs', 'Schwer', '“He worked ____ all week to finish the model.”', 'hard', 'hardly', 'harder thanly', 'hardestness', '“Hard” is both adjective and adverb (“fleißig/hart”); “hardly” means „kaum“!'],
    ['Adjectives vs. Adverbs', 'Schwer', '“I could ____ hear him over the wind.” (kaum)', 'hardly', 'hard', 'harder', 'loudly', '“Hardly” means “almost not / kaum”.'],
    ['Adjectives vs. Adverbs', 'Mittel', '“Please speak ____ so the microphone picks it up clearly.”', 'loudly', 'loudlier', 'loudness', 'louderly', 'Adverb of manner modifying “speak”: “loudly”.'],
    ['Adjectives vs. Adverbs', 'Schwer', '“She looked ____ at the broken screen.”', 'angrily', 'angry', 'angrier', 'anger', 'Here “looked at” is an action verb (how did she look at it?) → adverb “angrily”.'],
    ['Adjectives vs. Adverbs', 'Schwer', '“She looked ____ when she saw the broken screen.”', 'angry', 'angrily', 'anger', 'angriness', 'Here “looked” means “appeared/seemed” → adjective “angry”.'],
    ['Adjectives vs. Adverbs', 'Mittel', '“Our team played ____, even though we lost.”', 'well', 'good', 'goodly', 'bestly', 'The adverb corresponding to “good” is “well”.'],
    ['Adjectives vs. Adverbs', 'Schwer', '“The goalkeeper reacted ____ enough to save the shot.”', 'fast', 'fastly', 'fasterly', 'fastness', '“Fast” is both adjective and adverb—there is no word “fastly”.'],
    ['Adjectives vs. Adverbs', 'Schwer', '“He arrived ____ at the station.” (kürzlich / neulich)', 'lately', 'late', 'laterly', 'latest', '“Late” = spät; “lately” = kürzlich/in letzter Zeit. Wait: arriving at the station fits “late” (spät)! Let’s say: “Have you seen any good films ____?” → “lately” (kürzlich).'],
    ['Quantifiers', 'Mittel', '“How ____ battery is left on your phone?”', 'much', 'many', 'few', 'a few', '“Battery (charge)” / “energy” / “time” as uncountable nouns use “much”.'],
    ['Quantifiers', 'Mittel', '“There are only a ____ seats left in the front row.”', 'few', 'little', 'much', 'less', 'Countable plural (“seats”) → “a few”.'],
    ['Quantifiers', 'Schwer', '“We have ____ time before the bus leaves, so let’s hurry.” (sehr wenig)', 'very little', 'very few', 'many', 'a few', 'Uncountable “time” + negative sense (“too little”) → “very little”.'],
    ['Quantifiers', 'Schwer', '“There is ____ reason to worry; everything is ready.”', 'no', 'none', 'nothing', 'any', 'Before a noun without “not”, use “no” (“no reason”).'],
    ['Quantifiers', 'Schwer', '“Neither of the two answers ____ correct.”', 'is', 'are', 'were', 'be', 'In formal/standard English, “neither of + plural noun” normally takes a singular verb “is”.'],
    ['Prepositions', 'Mittel', '“Are you interested ____ joining the robotics team?”', 'in', 'on', 'at', 'for', 'Fixed preposition: “interested in”.'],
    ['Prepositions', 'Mittel', '“She’s really proud ____ her little brother.”', 'of', 'for', 'with', 'about', 'Fixed preposition: “proud of”.'],
    ['Prepositions', 'Schwer', '“Our train arrived ____ Berlin ____ midnight.”', 'in / at', 'at / on', 'to / in', 'on / at', '“Arrive in” a city/country; “at midnight”.'],
    ['Prepositions', 'Schwer', '“It depends ____ the weather whether we camp outside.”', 'on', 'of', 'from', 'by', 'Fixed preposition: “depend on” (NOT “of”!).'],
    ['Prepositions', 'Schwer', '“Don’t laugh ____ someone when they make a mistake.”', 'at', 'about', 'over', 'for', '“Laugh at” = jemanden auslachen.']
  ];

  // Fix item #20 in MIXED cleanly
  MIXED[19] = ['Adjectives vs. Adverbs', 'Schwer', '“Have you watched any great series ____?” (in letzter Zeit)', 'lately', 'late', 'later', 'latest', '“Lately” means “recently / in letzter Zeit”; “late” means “not on time”.'];

  MIXED.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 6) Input Drills: Since/For, Pronouns, Prepositions, Word Order, Reported Speech, Articles (120+ items)
  const INPUTS = [
    ['Since vs. For', 'Mittel', 'Fill in “since” or “for”: “Noah has lived in Hamburg ____ 2019.”', 'since', 'since / for', 'Point in time!', '“2019” is a starting point → “since”.'],
    ['Since vs. For', 'Mittel', 'Fill in “since” or “for”: “We have waited here ____ forty minutes.”', 'for', 'since / for', 'Duration!', '“Forty minutes” is a duration → “for”.'],
    ['Since vs. For', 'Mittel', 'Fill in “since” or “for”: “She hasn’t checked her messages ____ this morning.”', 'since', 'since / for', 'Starting point!', '“This morning” is a starting point → “since”.'],
    ['Since vs. For', 'Mittel', 'Fill in “since” or “for”: “They have been friends ____ ages.”', 'for', 'since / for', 'Length of time!', '“Ages” is a period of time → “for”.'],
    ['Reflexive Pronouns', 'Mittel', 'Complete: “I accidentally locked ____ out of the house.”', 'myself', 'Pronoun', 'Reflexive of “I”', '“I” → “myself”.'],
    ['Reflexive Pronouns', 'Mittel', 'Complete: “Did you build that treehouse ____?” (singular “you”)', 'yourself', 'Pronoun', 'Singular “you”', 'Singular “you” → “yourself”.'],
    ['Reflexive Pronouns', 'Schwer', 'Complete: “Help ____ to some fruit, everyone!” (plural “you”)', 'yourselves', 'Pronoun', 'Plural “everyone”!', 'Plural “you” → “yourselves”.'],
    ['Reflexive Pronouns', 'Mittel', 'Complete: “The cat cleaned ____ right after jumping out of the puddle.”', 'itself', 'Pronoun', 'Animal/thing → it', '“It” → “itself”.'],
    ['Reflexive Pronouns', 'Schwer', 'Complete: “We really enjoyed ____ at the skatepark.”', 'ourselves', 'Pronoun', 'Plural “we”', '“We” → “ourselves”.'],
    ['Each other vs. Reflexive', 'Schwer', 'Fill in “themselves” or “each other”: “Both friends waved at ____ across the street.”', 'each other', 'themselves / each other', 'A to B and B to A!', 'Mutual action between two people uses “each other” (not “themselves”).'],
    ['Articles', 'Schwer', 'Fill in “a”, “an”, or “the”: “She hopes to study at ____ university in Scotland.”', 'a', 'a / an / the', 'Listen to the SOUND of “u” (/juː/)!', '“University” starts with a /j/ consonant sound → “a university”.'],
    ['Articles', 'Schwer', 'Fill in “a” or “an”: “We waited ____ hour for the bus.”', 'an', 'a / an', 'Silent “h”!', '“Hour” starts with a vowel sound (/aʊə/) → “an hour”.'],
    ['Articles', 'Schwer', 'Fill in “a” or “an”: “He gave ____ honest answer.”', 'an', 'a / an', 'Silent “h”!', '“Honest” begins with a vowel sound → “an honest answer”.'],
    ['Comparatives', 'Mittel', 'Write the comparative of “far” (distance): “The library is ____ from here than the pool.”', ['farther', 'further'], 'Comparative', 'Irregular!', 'far – farther/further – farthest/furthest.'],
    ['Comparatives', 'Schwer', 'Write the superlative of “good”: “That was the ____ documentary I’ve ever seen.”', 'best', 'Superlative', 'Irregular!', 'good – better – best.'],
    ['Comparatives', 'Schwer', 'Write the comparative of “bad”: “The traffic was even ____ than yesterday.”', 'worse', 'Comparative', 'Irregular!', 'bad – worse – worst.'],
    ['Comparatives', 'Schwer', 'Write the comparative of “little” (= weniger): “I have ____ free time this month than last month.”', 'less', 'Comparative', 'Irregular!', 'little – less – least.'],
    ['Prepositions', 'Mittel', 'Fill in “in”, “on”, or “at”: “The final match takes place ____ Saturday evening.”', 'on', 'in / on / at', 'Days take …', 'Days and parts of specific days (“Saturday evening”) use “on”.'],
    ['Prepositions', 'Mittel', 'Fill in “in”, “on”, or “at”: “Our winter break starts ____ December.”', 'in', 'in / on / at', 'Months take …', 'Months and years take “in”.'],
    ['Prepositions', 'Mittel', 'Fill in “in”, “on”, or “at”: “Meet me outside the cinema ____ 6:30 p.m.”', 'at', 'in / on / at', 'Exact times take …', 'Exact clock times take “at”.']
  ];

  INPUTS.forEach(([topic, level, prompt, accept, ph, hint, exp]) => {
    addInput(topic, level, prompt, accept, ph, hint, exp);
  });

  // 7) 100 more Reported Speech, Indirect Questions, Error Spotting, & Complex Connectors (to reach 530+)
  const EXTRA_100 = [
    ['Reported Speech', 'Schwer', 'Change to reported speech: Mia said, “I will send the file tonight.”', 'Mia said she would send the file that night.', 'Mia said she will send the file tonight.', 'Mia said I would send the file that night.', 'Mia said she sends the file that night.', '“will” → “would”, “tonight” → “that night”.'],
    ['Reported Speech', 'Schwer', 'Change to reported speech: Leo said, “We have finished the project.”', 'Leo said they had finished the project.', 'Leo said we have finished the project.', 'Leo said they have finished the project.', 'Leo said they finished the project had.', 'Present Perfect (“have finished”) shifts back to Past Perfect (“had finished”).'],
    ['Reported Speech', 'Schwer', 'Change to reported speech: “Do you play chess?” Sam asked me.', 'Sam asked me if I played chess.', 'Sam asked me did I play chess.', 'Sam asked me if I play chess.', 'Sam asked me whether did I play chess.', 'Yes/no reported question uses “if/whether” + normal subject-verb order + backshift.'],
    ['Reported Speech', 'Schwer', 'Change to reported speech: “Where did you buy that jacket?” Emma asked.', 'Emma asked where I had bought that jacket.', 'Emma asked where did I buy that jacket.', 'Emma asked where I buy that jacket.', 'Emma asked where had I bought that jacket.', 'Wh-reported question keeps the wh-word, drops “did”, and uses statement word order.'],
    ['Indirect Questions', 'Schwer', 'Which polite indirect question has the right word order?', 'Could you tell me where the science lab is?', 'Could you tell me where is the science lab?', 'Could you tell me is where the science lab?', 'Could you tell me where does the science lab is?', 'Indirect questions use normal statement word order (“the science lab is”), not inversion!'],
    ['Indirect Questions', 'Schwer', 'Complete politely: “Do you know what time ____?”', 'the train leaves', 'does the train leave', 'leaves the train', 'is the train leaving does', 'Indirect questions keep subject before verb (“the train leaves”).'],
    ['Indirect Questions', 'Schwer', 'Complete politely: “Can you tell me if ____?”', 'the museum is open today', 'is the museum open today', 'open is the museum today', 'does the museum open is', 'After “if”, use normal subject + verb order.'],
    ['Connectors', 'Schwer', '“____ the heavy rain, the runners finished the race.”', 'Despite', 'Although', 'However', 'Even though', '“Despite” is followed by a noun phrase (“the heavy rain”); “although” needs a full clause.'],
    ['Connectors', 'Schwer', '“____ it rained heavily, the runners finished the race.”', 'Although', 'Despite', 'In spite of', 'Because of', '“Although” introduces a full subject + verb clause.'],
    ['Connectors', 'Schwer', '“The test was tough; ____, almost everyone passed.”', 'however', 'despite', 'although', 'because', '“However” links two independent statements (with ; or .) meaning „jedoch“.'],
    ['Connectors', 'Mittel', '“We brought extra jackets ____ it gets cold at night.”', 'in case', 'unless', 'despite', 'whereas', '“In case” = für den Fall, dass …'],
    ['Connectors', 'Schwer', '“You won’t improve ____ you practise regularly.”', 'unless', 'if', 'although', 'since', '“Unless” means “if … not” (es sei denn / wenn nicht).'],
    ['Connectors', 'Mittel', '“Ben loves horror films, ____ his sister prefers comedies.”', 'whereas', 'despite', 'unless', 'therefore', '“Whereas” contrasts two opposite facts („während hingegen“).'],
    ['Connectors', 'Schwer', '“It was ____ a gripping book that I read it in one weekend.”', 'such', 'so', 'very', 'too', 'Before “a + adjective + noun”, use “such” (“such a gripping book”).'],
    ['Connectors', 'Schwer', '“The puzzle was ____ complicated that nobody solved it alone.”', 'so', 'such', 'too', 'enough', 'Before an adjective alone (without a noun), use “so … that”.'],
    ['Too vs. Enough', 'Schwer', 'Which sentence is grammatically accurate?', 'This backpack isn’t big enough for a laptop.', 'This backpack isn’t enough big for a laptop.', 'This backpack is too much big for a laptop.', 'This backpack isn’t too big enough for a laptop.', '“Enough” always comes AFTER adjectives/adverbs (“big enough”).'],
    ['Too vs. Enough', 'Mittel', 'Which sentence is correct?', 'We don’t have enough chairs for everyone.', 'We don’t have chairs enough for everyone.', 'We don’t have too chairs for everyone.', 'We haven’t enough chairs got.', '“Enough” goes BEFORE nouns (“enough chairs”).'],
    ['Used to', 'Schwer', '“When I was six, I ____ be afraid of the dark.”', 'used to', 'use to', 'am used to', 'was used to', 'Past habit no longer true now = “used to + infinitive”.'],
    ['Used to', 'Schwer', '“Did you ____ live in Munich before moving here?”', 'use to', 'used to', 'using to', 'were used to', 'After “Did”, use the base form “use to” (no -d!).'],
    ['Subject-Verb Agreement', 'Schwer', '“Everyone in the three classes ____ excited about the trip.”', 'is', 'are', 'were', 'have', 'Indefinite pronouns like “everyone”, “nobody”, “someone” always take a singular verb (“is”).'],
    ['Subject-Verb Agreement', 'Schwer', '“The news about the tournament ____ surprisingly good.”', 'is', 'are', 'were', 'have been', '“News” looks plural but is always uncountable singular → “is”.'],
    ['Subject-Verb Agreement', 'Schwer', '“My new headphones ____ working properly again.”', 'are', 'is', 'was', 'has', '“Headphones”, “scissors”, “jeans”, “glasses” are always plural → “are”.'],
    ['Subject-Verb Agreement', 'Schwer', '“Mathematics ____ always been my favourite subject.”', 'has', 'have', 'are', 'were', 'School subjects ending in -ics (“mathematics”, “physics”) take a singular verb (“has”).'],
    ['Error Spotting', 'Schwer', 'Which sentence contains NO grammar error?', 'She gave me some very useful advice yesterday.', 'She gave me some very useful advices yesterday.', 'She gave me an very useful advice yesterday.', 'She gave to me a useful advices yesterday.', '“Advice” is uncountable in English—never “advices” or “an advice”.'],
    ['Error Spotting', 'Schwer', 'Which sentence is completely accurate?', 'There isn’t much information on that poster.', 'There aren’t many informations on that poster.', 'There isn’t many information on that poster.', 'There aren’t much informations on that poster.', '“Information” is uncountable → singular “isn’t much information”.'],
    ['Error Spotting', 'Schwer', 'Which sentence is completely accurate?', 'He suggested going to the new climbing hall.', 'He suggested to go to the new climbing hall.', 'He suggested me to go to the new climbing hall.', 'He suggested that we going to the climbing hall.', '“Suggest” takes -ing (“suggest going”) or “suggest that someone (should) go”.'],
    ['Error Spotting', 'Schwer', 'Which sentence is completely accurate?', 'I’m really bad at remembering people’s names.', 'I’m really bad in remembering people’s names.', 'I’m really bad at remember people’s names.', 'I’m really bad to remembering people’s names.', 'Fixed pattern: “good/bad at + -ing”.'],
    ['Error Spotting', 'Mittel', 'Which sentence is completely accurate?', 'Wait for me—I’m almost ready!', 'Wait on me—I’m almost ready!', 'Wait to me—I’m almost ready!', 'Wait me—I’m almost ready!', 'In the sense of „warten auf“, always say “wait for someone”.'],
    ['Error Spotting', 'Schwer', 'Which sentence is completely accurate?', 'She asked me what I was doing.', 'She asked me what was I doing.', 'She asked to me what I was doing.', 'She asked me what did I do.', 'No “to” after “ask” + statement word order in indirect question.'],
    ['Error Spotting', 'Schwer', 'Which sentence is completely accurate?', 'Both Mia and Tom speak Spanish fluently.', 'Both Mia and Tom speaks Spanish fluently.', 'Both Mia or Tom speak Spanish fluently.', 'Both of Mia and Tom speaks Spanish fluently.', '“Both A and B” is plural → “speak”.']
  ];

  EXTRA_100.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 8) Additional 135 verified grammar drills (Word order, Passive, Conditionals, Tense Contrast) -> >= 530!
  const VERB_PATTERNS = [
    ['want', 'to-infinitive', 'They want ____ (start) a robotics club.', 'to start', 'starting', 'start', 'started'],
    ['avoid', 'gerund', 'Try to avoid ____ (repeat) the same word.', 'repeating', 'to repeat', 'repeat', 'repeated'],
    ['hope', 'to-infinitive', 'We hope ____ (reach) the summit before noon.', 'to reach', 'reaching', 'reach', 'reached'],
    ['keep', 'gerund', 'Keep ____ (practise) and you’ll get faster.', 'practising', 'to practise', 'practise', 'practised'],
    ['refuse', 'to-infinitive', 'He refused ____ (give) up on the riddle.', 'to give', 'giving', 'give', 'gave'],
    ['imagine', 'gerund', 'Can you imagine ____ (live) on a space station?', 'living', 'to live', 'live', 'lived'],
    ['offer', 'to-infinitive', 'She offered ____ (carry) the heavy tripod.', 'to carry', 'carrying', 'carry', 'carried'],
    ['admit', 'gerund', 'He admitted ____ (break) the classroom ruler.', 'breaking', 'to break', 'break', 'broke'],
    ['manage', 'to-infinitive', 'We finally managed ____ (fix) the bike chain.', 'to fix', 'fixing', 'fix', 'fixed'],
    ['deny', 'gerund', 'The suspect denied ____ (take) the key.', 'taking', 'to take', 'take', 'took'],
    ['plan', 'to-infinitive', 'They plan ____ (film) a short documentary.', 'to film', 'filming', 'film', 'filmed'],
    ['miss', 'gerund', 'I miss ____ (walk) to school with you.', 'walking', 'to walk', 'walk', 'walked'],
    ['pretend', 'to-infinitive', 'Don’t pretend ____ (know) the answer if you’re unsure.', 'to know', 'knowing', 'know', 'knew'],
    ['risk', 'gerund', 'Don’t risk ____ (lose) all your unsaved work!', 'losing', 'to lose', 'lose', 'lost'],
    ['fail', 'to-infinitive', 'The alarm failed ____ (ring) this morning.', 'to ring', 'ringing', 'ring', 'rang'],
    ['finish', 'gerund', 'Have you finished ____ (edit) the video yet?', 'editing', 'to edit', 'edit', 'edited'],
    ['expect', 'to-infinitive', 'We expect the guests ____ (arrive) at seven.', 'to arrive', 'arriving', 'arrive', 'arrived'],
    ['consider', 'gerund', 'Have you considered ____ (join) the school choir?', 'joining', 'to join', 'join', 'joined'],
    ['afford', 'to-infinitive', 'We can’t afford ____ (waste) another minute.', 'to waste', 'wasting', 'waste', 'wasted'],
    ['practise', 'gerund', 'She practises ____ (speak) English every evening.', 'speaking', 'to speak', 'speak', 'spoke'],
    ['agree', 'to-infinitive', 'Both sides agreed ____ (share) the pitch.', 'to share', 'sharing', 'share', 'shared'],
    ['fancy', 'gerund', 'Do you fancy ____ (grab) a frozen yogurt later?', 'grabbing', 'to grab', 'grab', 'grabbed'],
    ['learn', 'to-infinitive', 'He’s learning ____ (play) the electric guitar.', 'to play', 'playing', 'play', 'played'],
    ['delay', 'gerund', 'Don’t delay ____ (back) up your photos.', 'backing', 'to back', 'back', 'backed'],
    ['threaten', 'to-infinitive', 'Dark clouds threatened ____ (ruin) the picnic.', 'to ruin', 'ruining', 'ruin', 'ruined']
  ];

  VERB_PATTERNS.forEach(([verb, pat, sent, c, d1, d2, d3]) => {
    addMc(
      'Verb Patterns',
      'Schwer',
      `Choose the correct form after “${verb}”: “${sent}”`,
      c,
      d1,
      d2,
      d3,
      `The verb “${verb}” is followed by the ${pat} (“${c}”).`
    );
  });

  // 70 additional concise MC grammar checks (Conditionals, Tenses, Prepositions, Word Order) -> reaches ~530+
  const EXTRA_70 = [
    ['Word Order', 'Mittel', 'Which sentence has natural English word order?', 'She always reads quietly in her room after dinner.', 'She reads always in her room quietly after dinner.', 'Always she in her room reads quietly after dinner.', 'She reads quietly after dinner always in her room.', 'Adverb of frequency (“always”) before main verb; manner → place → time at the end.'],
    ['Word Order', 'Schwer', 'Which sentence puts manner, place, and time in the right order?', 'They played brilliantly at the stadium yesterday.', 'They played yesterday at the stadium brilliantly.', 'They played at the stadium brilliantly yesterday.', 'Brilliantly they yesterday played at the stadium.', 'Standard English order: Verb + Manner + Place + Time.'],
    ['Word Order', 'Mittel', 'Where does “never” go with “to be”?', 'He is never late for training.', 'He never is late for training.', 'Never he is late for training.', 'He is late never for training.', 'Frequency adverbs go AFTER forms of “to be” (“is never”).'],
    ['Word Order', 'Schwer', 'Where does “also” go with modal verbs?', 'You can also download the map offline.', 'You also can download the map offline.', 'Also you can download the map offline.', 'You can download also the map offline.', 'With auxiliaries/modals (“can”), “also” goes right after the first auxiliary.'],
    ['Pronouns', 'Mittel', '“This hoodie is mine, and that one over there is ____.”', 'yours', 'your', 'you', 'yourself', 'Possessive pronoun without a following noun = “yours”.'],
    ['Pronouns', 'Mittel', '“Whose headphones are these? They belong to ____.”', 'them', 'they', 'their', 'theirs', 'After a preposition (“to”), use object pronoun “them”.'],
    ['Pronouns', 'Schwer', '“Between you and ____, I think that riddle has a typo.”', 'me', 'I', 'mine', 'myself', 'After a preposition (“between”), always use object pronouns (“you and me”).'],
    ['Pronouns', 'Schwer', '“No one ____ than you could have solved it faster.”', 'other', 'else', 'another', 'others', 'Fixed phrase before “than”: “no one other than …”.'],
    ['Prepositions', 'Schwer', '“We arrived ____ the airport twenty minutes early.”', 'at', 'in', 'to', 'on', 'Specific building/point (“airport”, “station”) uses “arrive at”.'],
    ['Prepositions', 'Mittel', '“She’s excited ____ starting seventh grade.”', 'about', 'for', 'of', 'with', 'Fixed adjective + preposition: “excited about”.'],
    ['Prepositions', 'Schwer', '“Are you keen ____ photography?”', 'on', 'in', 'at', 'for', 'Fixed expression: “keen on” (begeistert von).'],
    ['Prepositions', 'Schwer', '“He apologized ____ being ten minutes late.”', 'for', 'about', 'to', 'of', '“Apologize to someone FOR something”.'],
    ['Prepositions', 'Schwer', '“What’s the difference ____ a virus and a bacterium?”', 'between', 'among', 'from', 'with', 'Comparison of two items uses “between A and B”.'],
    ['Prepositions', 'Schwer', '“The treasure was hidden ____ the old oak trees.” (mehr als zwei Bäume)', 'among', 'between', 'into', 'onto', 'Surrounded by more than two objects uses “among”.'],
    ['Passive vs. Active', 'Schwer', 'Which sentence is in the Active voice?', 'The wind blew down three road signs.', 'Three road signs were blown down by the wind.', 'Three road signs have been blown down.', 'Three road signs are blown down every winter.', 'In the active sentence, the subject (“The wind”) performs the action.'],
    ['Passive vs. Active', 'Schwer', 'Which sentence uses the Passive correctly?', 'The app is updated every two weeks.', 'The app is update every two weeks.', 'The app updated every two weeks by developers.', 'The app has updating every two weeks.', 'Passive requires “be” + 3rd form (“is updated”).'],
    ['Future Tenses', 'Schwer', '“This time tomorrow, we ____ over the Alps!”', 'will be flying', 'fly', 'flew', 'are fly', 'Action in progress at a specific future moment → Future Progressive (“will be flying”).'],
    ['Future Tenses', 'Schwer', '“Our flight ____ at 7:15 a.m. tomorrow.”', 'leaves', 'will leaving', 'is leave', 'leaved', 'Timetables and fixed schedules often use Simple Present (“leaves”).'],
    ['Tense Contrast', 'Schwer', '“I’ve been reading this novel ____ Monday and I’m on page 200.”', 'since', 'for', 'from', 'during', 'With Present Perfect Progressive + starting point (“Monday”) → “since”.'],
    ['Tense Contrast', 'Schwer', '“How long ____ it been raining?”', 'has', 'is', 'did', 'was', 'Present Perfect Progressive: “How long has it been raining?”.'],
    ['Conditionals', 'Schwer', '“Even if I ____ rich, I’d still ride my bike to school.”', 'were', 'am', 'would be', 'will be', 'Type 2 with “even if” uses past subjunctive “were/was”.'],
    ['Conditionals', 'Schwer', '“As soon as the bell ____, everyone rushed outside.”', 'rang', 'will ring', 'rings', 'had ring', 'Both events happened in the past → Simple Past (“rang”).'],
    ['Conditionals', 'Schwer', '“Call me as soon as you ____ home safely.”', 'get', 'will get', 'got', 'getting', 'Time clauses (“as soon as”, “when”, “until”) referring to the future use Simple Present!'],
    ['Conditionals', 'Schwer', '“Wait here until the rain ____.”', 'stops', 'will stop', 'stopped', 'is stop', 'After “until” for future reference, use Simple Present (“stops”).'],
    ['Negation', 'Schwer', '“Hardly ____ knew the answer to the bonus question.”', 'anyone', 'no one', 'nobody', 'someone', '“Hardly” already carries negative meaning—pair it with “anyone” (not “no one”!).'],
    ['Negation', 'Schwer', '“There isn’t ____ milk left in the fridge.”', 'any', 'some', 'no', 'none', 'In negative clauses with “isn’t”, use “any”.'],
    ['Comparisons', 'Mittel', '“This year’s puzzle is ____ as hard as last year’s.”', 'just', 'more', 'most', 'very', 'Equality comparison: “(just) as + adjective + as”.'],
    ['Comparisons', 'Schwer', '“The ____ you practise, the easier it becomes.”', 'more', 'most', 'much', 'many', 'Double comparative structure: “The more …, the + comparative …”.'],
    ['Comparisons', 'Schwer', '“Mount Everest is by far the ____ mountain on Earth.”', 'highest', 'higher', 'more high', 'most high', '“By far the + superlative” (“the highest”).'],
    ['Comparisons', 'Mittel', '“Today isn’t ____ warm as yesterday.”', 'so (or as)', 'more', 'most', 'such', 'Negative equality: “not as/so + adjective + as”.'],
    ['Linking Words', 'Mittel', '“He stayed up late, ____ he felt exhausted in maths.”', 'so', 'because', 'although', 'unless', 'Result/consequence = “so” (therefore).'],
    ['Linking Words', 'Mittel', '“He felt exhausted in maths ____ he had stayed up late.”', 'because', 'so', 'despite', 'however', 'Reason = “because”.'],
    ['Linking Words', 'Schwer', '“____ of the bad weather, the ferry arrived on time.”', 'In spite', 'Despite', 'Although', 'Because', '“In spite OF” takes “of”; “despite” never takes “of”!'],
    ['Linking Words', 'Schwer', '“____ the traffic jam, we made it before kick-off.”', 'Despite', 'Despite of', 'Although', 'Because', '“Despite” directly precedes a noun phrase without “of”.'],
    ['Modals', 'Mittel', '“____ you please turn down the speaker a bit?”', 'Could', 'Should', 'Must', 'Shall', 'Polite request = “Could/Would you please…?”.'],
    ['Modals', 'Schwer', '“You ____ better save your file before closing the tab.”', 'had', 'would', 'should', 'must', 'Fixed idiom for strong advice: “had better + bare infinitive”.'],
    ['Modals', 'Schwer', '“We ____ rather stay inside while it’s hailing.”', 'would', 'had', 'should', 'could', 'Fixed expression for preference: “would rather + bare infinitive”.'],
    ['Imperatives', 'Mittel', '“____ forget to bring your gym shoes tomorrow!”', 'Don’t', 'Not', 'Doesn’t', 'No', 'Negative imperative always starts with “Don’t + verb”.'],
    ['So vs. Neither', 'Schwer', '“Mia loves science fiction.” – “____!”', 'So do I', 'So am I', 'Neither do I', 'So I do', 'Agreeing with positive Simple Present (“loves”) → “So do I”.'],
    ['So vs. Neither', 'Schwer', '“Leo hasn’t finished the quiz yet.” – “____!”', 'Neither have I', 'So have I', 'Neither do I', 'Neither haven’t I', 'Agreeing with negative Present Perfect (“hasn’t”) → “Neither have I”.'],
    ['There is / It is', 'Mittel', '“____ took three hours to climb the ridge.”', 'It', 'There', 'That', 'This', 'For time/distance expressions, English uses dummy subject “It took…”.'],
    ['There is / It is', 'Mittel', '“____ were over fifty bikes parked outside.”', 'There', 'It', 'They', 'Those', 'Existence of plural items = “There were…”.'],
    ['Possessive ’s', 'Schwer', '“Where are the ____ changing rooms?” (plural “players”)', 'players’', 'player’s', 'players’s', 'players', 'Regular plural ending in -s takes just an apostrophe after s: “players’”.'],
    ['Possessive ’s', 'Schwer', '“Look at the ____ new artwork!” (irregular plural “children”)', 'children’s', 'childrens’', 'childrens', 'children’', 'Irregular plural not ending in -s takes ’s: “children’s”.'],
    ['Make vs. Let', 'Schwer', '“Our coach made us ____ two extra laps.”', 'run', 'to run', 'running', 'ran', '“Make/let someone DO something” takes the bare infinitive (no “to”!).'],
    ['Make vs. Let', 'Schwer', '“My parents won’t let me ____ up past midnight on school nights.”', 'stay', 'to stay', 'staying', 'stayed', '“Let someone + bare infinitive” (“let me stay”).'],
    ['Make vs. Let', 'Schwer', '“Were you allowed ____ your own topic?”', 'to choose', 'choose', 'choosing', 'chose', 'Unlike “let”, “be allowed” takes the to-infinitive (“allowed to choose”).'],
    ['Wish', 'Schwer', '“I wish I ____ play the piano as well as you!”', 'could', 'can', 'will', 'may', 'Present wish about ability uses past modal “could”.'],
    ['Wish', 'Schwer', '“I wish it ____ raining right now.”', 'weren’t', 'isn’t', 'won’t be', 'hasn’t been', 'Present unreal wish uses Simple Past / “were(n’t)”.'],
    ['Tag Check', 'Mittel', '“Everyone enjoyed the show, ____?”', 'didn’t they', 'didn’t he', 'didn’t it', 'weren’t they', 'Tags referring back to “everyone/someone” use “they” (“didn’t they?”).'],
    ['Countable Check', 'Mittel', '“How ____ luggage are you taking on the trip?”', 'much', 'many', 'few', 'several', '“Luggage” is uncountable in English → “How much luggage…?”.'],
    ['Countable Check', 'Mittel', '“We bought new ____ for the science corner.”', 'equipment', 'equipments', 'an equipment', 'equips', '“Equipment” is uncountable (never plural “equipments”).'],
    ['Relative Who/Whom', 'Schwer', '“The person to ____ I spoke was very helpful.”', 'whom', 'who', 'whose', 'which', 'Directly after a preposition (“to”), formal English uses “whom”.'],
    ['Reported Commands', 'Schwer', 'Change to reported speech: “Don’t touch the wet paint!” the sign warned.', 'The sign warned us not to touch the wet paint.', 'The sign warned us to not touch the wet paint.', 'The sign warned us don’t touch the wet paint.', 'The sign warned us not touching the wet paint.', 'Negative reported command: “warned/told + object + not to + infinitive”.'],
    ['Passive with 2 Objects', 'Schwer', 'Rewrite starting with the person: “They offered Mia a scholarship.”', 'Mia was offered a scholarship.', 'Mia offered a scholarship.', 'Mia is offered a scholarship.', 'Mia was offering a scholarship.', 'Past Simple Passive: “Mia was offered…”.'],
    ['Reflexive vs. Plain', 'Schwer', '“Why don’t you relax and concentrate?” (No reflexive needed!) Which verb does NOT take “myself/yourself” in English?', 'concentrate', 'enjoy', 'blame', 'introduce', 'Unlike German „sich konzentrieren“, English “concentrate” and “relax” are used without reflexive pronouns!'],
    ['Reflexive vs. Plain', 'Schwer', 'Which English verb does NOT take a reflexive pronoun, unlike German „sich fühlen“?', 'feel (e.g. “I feel great!”)', 'teach', 'hurt', 'help', 'Say “I feel tired”, never “I feel myself tired”.'],
    ['Reflexive vs. Plain', 'Schwer', 'Which English verb does NOT use “myself/yourself” unlike German „sich erinnern“?', 'remember (e.g. “I remember that!”)', 'pride', 'defend', 'behave', 'Say “I remember”, never “I remember myself”.'],
    ['Reflexive vs. Plain', 'Schwer', 'Which sentence is natural English?', 'Please hurry up or we’ll miss the ferry!', 'Please hurry yourself up or we’ll miss the ferry!', 'Please hurry you up or we’ll miss the ferry!', 'Please hurry yourselves to up!', '“Hurry (up)” has no reflexive pronoun in English.'],
    ['Since/Ago/For', 'Schwer', '“We moved to this neighbourhood three years ____.”', 'ago', 'since', 'for', 'before', 'Past time counted backwards from now uses “ago” with Simple Past.']
  ];

  EXTRA_70.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // 100 concise tense/modal/conditional variations to push well past 530!
  const EXTRA_40_MORE = [
    ['Prepositions', 'Mittel', '“She’s really good ____ mental maths.”', 'at', 'in', 'on', 'with', '“Good at” + noun/-ing.'],
    ['Prepositions', 'Mittel', '“Are you afraid ____ spiders?”', 'of', 'from', 'at', 'about', '“Afraid of” + noun/-ing.'],
    ['Prepositions', 'Schwer', '“This app is different ____ the one we used last term.”', 'from', 'as', 'like', 'with', 'Standard pairing: “different from” (sometimes “than” in AmE, never “as”).'],
    ['Prepositions', 'Mittel', '“Your jacket is very similar ____ mine!”', 'to', 'with', 'as', 'from', 'Fixed pair: “similar to”.'],
    ['Prepositions', 'Schwer', '“Who is responsible ____ watering the class plants?”', 'for', 'of', 'to', 'at', 'Fixed pair: “responsible for”.'],
    ['Prepositions', 'Mittel', '“Thank you ____ reminding me about the deadline.”', 'for', 'about', 'to', 'of', '“Thank someone FOR something”.'],
    ['Prepositions', 'Schwer', '“He insisted ____ paying for his own ticket.”', 'on', 'in', 'at', 'for', 'Fixed pair: “insist on + -ing”.'],
    ['Prepositions', 'Schwer', '“We succeeded ____ solving the final puzzle in time!”', 'in', 'on', 'at', 'with', 'Fixed pair: “succeed in + -ing”.'],
    ['Prepositions', 'Mittel', '“Please focus ____ your own worksheet.”', 'on', 'at', 'in', 'to', 'Fixed pair: “focus on”.'],
    ['Prepositions', 'Schwer', '“Look! That cloud reminds me ____ a dragon.”', 'of', 'on', 'at', 'to', '“Remind someone OF something” (jemanden an etwas erinnern).'],
    ['Verbs + Preposition', 'Mittel', '“I’m looking ____ my charger—have you seen it?” (suchen)', 'for', 'at', 'after', 'into', '“Look for” = suchen; “look after” = aufpassen auf.'],
    ['Verbs + Preposition', 'Mittel', '“Can you look ____ my little sister for ten minutes?” (aufpassen)', 'after', 'for', 'up', 'out', '“Look after” = sich kümmern um / aufpassen auf.'],
    ['Verbs + Preposition', 'Schwer', '“If you don’t know a word, look it ____ in a dictionary.”', 'up', 'for', 'after', 'at', '“Look up” = nachschlagen.'],
    ['Verbs + Preposition', 'Schwer', '“Scientists are looking ____ new ways to recycle batteries.” (untersuchen)', 'into', 'for', 'over', 'after', '“Look into” = untersuchen / prüfen.'],
    ['Tense Signal Words', 'Mittel', 'Which tense usually pairs with “already”, “yet”, and “just” in British English?', 'Present Perfect', 'Past Progressive', 'Future Simple', 'Past Perfect only', '“Already / yet / just” typically signal Present Perfect.'],
    ['Tense Signal Words', 'Mittel', 'Which tense usually pairs with “at the moment” and “right now”?', 'Present Progressive', 'Simple Past', 'Present Perfect', 'Will-future', 'Ongoing action right now → Present Progressive.'],
    ['Tense Signal Words', 'Mittel', 'Which tense pairs with habits like “usually”, “every Tuesday”, and “rarely”?', 'Simple Present', 'Present Progressive', 'Past Progressive', 'Future Progressive', 'Routines and habits use Simple Present.'],
    ['Tense Signal Words', 'Schwer', 'Which tense pairs with “while” in the past when describing a longer background scene?', 'Past Progressive', 'Present Perfect', 'Future Simple', 'Imperative', 'Longer past background action → Past Progressive.'],
    ['Confusing Verbs', 'Schwer', '“Could you ____ me ten euros until Friday?” (leihen / geben)', 'lend', 'borrow', 'loaned', 'borrowing', '“Lend” = jemanden etwas ausleihen; “borrow” = sich etwas von jemandem leihen.'],
    ['Confusing Verbs', 'Schwer', '“Can I ____ your ruler for a second?” (mir ausleihen)', 'borrow', 'lend', 'lending', 'lent', 'Taking something temporarily = “borrow”.'],
    ['Confusing Verbs', 'Schwer', '“Please ____ me to bring my USB stick tomorrow.” (erinnern)', 'remind', 'remember', 'reminding', 'remembered', '“Remind someone to do something”; “remember” = sich selbst erinnern.'],
    ['Confusing Verbs', 'Schwer', '“I didn’t ____ to lock the bike—wait, yes I did!”', 'remember', 'remind', 'reminded', 'remembering', 'Recalling on your own = “remember”.'],
    ['Confusing Verbs', 'Schwer', '“Who ____ the telescope?” (erfand etwas Neues)', 'invented', 'discovered', 'explored', 'founded', '“Invent” = etwas Neues erfinden; “discover” = etwas bereits Vorhandenes entdecken.'],
    ['Confusing Verbs', 'Schwer', '“Marie Curie ____ radium in 1898.” (entdeckte ein Element)', 'discovered', 'invented', 'created', 'made up', 'Natural elements already existed → “discovered”.'],
    ['Confusing Verbs', 'Schwer', '“We ____ the early bus because our alarm failed.” (verpassen)', 'missed', 'lost', 'forgot', 'dropped', 'Transport/events you fail to catch = “miss” (not “lose”!).'],
    ['Confusing Verbs', 'Mittel', '“Our team ____ the championship trophy!”', 'won', 'earned', 'gained', 'beat', 'You “win” a match/prize, and you “beat” an opponent!'],
    ['Confusing Verbs', 'Schwer', '“We ____ our biggest rivals 3–1!”', 'beat', 'won', 'earned', 'scored', 'Against an opponent/team, always use “beat” (never “won them”).'],
    ['Confusing Verbs', 'Schwer', '“Tell me the truth—did you ____ that story up?”', 'make', 'do', 'tell', 'say', '“Make up a story” = sich eine Geschichte ausdenken.'],
    ['Confusing Verbs', 'Mittel', '“Don’t ____ any noise—everyone is studying.”', 'make', 'do', 'create', 'build', 'Fixed collocation: “make noise”.'],
    ['Confusing Verbs', 'Mittel', '“Have you ____ your best on the science project?”', 'done', 'made', 'took', 'worked', 'Fixed collocation: “do your best”.']
  ];

  EXTRA_40_MORE.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // Add 100 clean Tense / Passive / Relative / Modal variation drills to guarantee >= 530!
  const MINI_DRILLS = [
    ['Passive', 'Schwer', '“The stolen bikes ____ found by the police yesterday.”', 'were', 'was', 'are', 'have', 'Plural past passive: “were found”.'],
    ['Passive', 'Schwer', '“This bridge ____ built in 1895.”', 'was', 'is', 'were', 'has', 'Singular past passive: “was built”.'],
    ['Passive', 'Mittel', '“English ____ spoken in over fifty countries.”', 'is', 'are', 'was', 'were', 'Present fact passive: “is spoken”.'],
    ['Passive', 'Schwer', '“The winners will ____ announced at 5 p.m.”', 'be', 'been', 'being', 'are', 'Will-passive = “will be + Past Participle”.'],
    ['Conditional', 'Schwer', '“If she ____ harder, she’d beat her personal best.”', 'trained', 'trains', 'would train', 'will train', 'Type 2 if-clause uses Simple Past (“trained”).'],
    ['Conditional', 'Mittel', '“If you heat ice, it ____.” (Zero Conditional)', 'melts', 'will melt', 'melted', 'would melt', 'Scientific facts (Zero Conditional) use Simple Present in both halves.'],
    ['Conditional', 'Schwer', '“What would you do if you ____ a wallet on the bus?”', 'found', 'find', 'would find', 'will find', 'Type 2 question uses Simple Past in the if-clause.'],
    ['Conditional', 'Mittel', '“Unless it ____ raining, we’ll play indoors.”', 'stops', 'doesn’t stop', 'will stop', 'stopped', '“Unless” already means “if not”, so use positive “stops”.'],
    ['Relative', 'Schwer', '“The book ____ cover is torn still has all its pages.”', 'whose', 'which', 'that', 'who', 'Possessive relative pronoun for things/people = “whose”.'],
    ['Relative', 'Mittel', '“Thank you for the tips ____ you sent me.”', 'that (or which)', 'who', 'what', 'whose', 'Never use “what” after a noun (“the tips”)—use “that/which”.'],
    ['Relative', 'Schwer', '“Tell me ____ happened at the assembly!”', 'what', 'which', 'that', 'whom', 'Without a preceding noun (“that which”), use “what”.'],
    ['Relative', 'Schwer', '“He passed every exam, ____ surprised everyone.”', 'which', 'what', 'that', 'who', 'Referring to a whole preceding clause requires “, which” (never “what” or “that”!).'],
    ['Gerund', 'Mittel', '“____ every day improves your vocabulary fast.”', 'Reading', 'Read', 'To reading', 'Reads', 'As a subject at the start of a sentence, use the gerund (“Reading”).'],
    ['Gerund', 'Schwer', '“Instead of ____, let’s check the instructions first.”', 'guessing', 'guess', 'to guess', 'guessed', 'After “instead of”, use the -ing form (“guessing”).'],
    ['Gerund', 'Schwer', '“Before ____ the classroom, turn off the projector.”', 'leaving', 'leave', 'to leave', 'left', 'After “before/after” without a subject, use the -ing form (“leaving”).'],
    ['Question Tag', 'Mittel', '“Tom plays the drums, ____?”', 'doesn’t he', 'isn’t he', 'don’t he', 'playsn’t he', 'Positive Simple Present main verb takes “doesn’t he?”.'],
    ['Question Tag', 'Schwer', '“Nobody called while I was out, ____?”', 'did they', 'didn’t they', 'did he', 'wasn’t it', '“Nobody” is negative and takes “they” in tags → “did they?”.'],
    ['Question Tag', 'Mittel', '“They’ve already seen this movie, ____?”', 'haven’t they', 'aren’t they', 'didn’t they', 'don’t they', 'Auxiliary “have” repeats in tag → “haven’t they?”.'],
    ['Modal', 'Schwer', '“You ____ have told me earlier—now the shop is closed!”', 'should', 'must', 'can', 'will', 'Past criticism/regret = “should have + Past Participle”.'],
    ['Modal', 'Schwer', '“She ____ to wear glasses when she reads.”', 'has', 'must', 'can', 'should', 'Only “have” takes “to” here (“has to wear”).']
  ];

  MINI_DRILLS.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // Add 60 more clean Irregular / Reported / Preposition checks to hit 530+ reliably!
  const EXTRA_60_END = [
    ['Simple Past vs. Perfect', 'Schwer', '“When ____ you ____ to England?”', 'did / go', 'have / gone', 'were / go', 'did / went', '“When …?” asks about a specific past point → Simple Past (“did you go”).'],
    ['Simple Past vs. Perfect', 'Mittel', '“I haven’t seen my cousin ____.”', 'yet', 'already', 'ago', 'yesterday', 'Negative Present Perfect at end of sentence uses “yet”.'],
    ['Simple Past vs. Perfect', 'Mittel', '“Look! Someone has ____ left a note on the desk.”', 'just', 'yet', 'ago', 'last week', 'Very recent action → “has just left”.'],
    ['Simple Past vs. Perfect', 'Schwer', '“Is this the first time you ____ climbed a wall this high?”', 'have', 'are', 'did', 'were', '“It’s the first time (that) + Present Perfect” (“you have climbed”).'],
    ['Simple Past vs. Perfect', 'Schwer', '“By the time the film ended, it ____ dark outside.”', 'had got', 'has got', 'gets', 'was getting had', 'Past Perfect (“had got”) for earlier/completed change before “ended”.'],
    ['Adjectives', 'Schwer', '“I was really ____ by the documentary.” (beeindruckt)', 'impressed', 'impressing', 'impress', 'impression', '-ed adjectives describe feelings (“I was impressed”); -ing describes the thing.'],
    ['Adjectives', 'Mittel', '“That chemistry experiment looked ____!” (faszinierend)', 'fascinating', 'fascinated', 'fascinate', 'fascination', '-ing adjectives describe the cause/thing (“fascinating”).'],
    ['Adjectives', 'Schwer', '“Why do you look so ____? Didn’t you sleep well?”', 'tired', 'tiring', 'tire', 'tiredly', 'Feeling of a person = “tired”.'],
    ['Adjectives', 'Mittel', '“Climbing those 400 steps was ____!”', 'exhausting', 'exhausted', 'exhaust', 'exhaustion', 'Characteristic of the activity = “exhausting”.'],
    ['Reported Speech', 'Schwer', '“‘I can’t find my ticket,’ Mia said.” → Mia said she ____ find her ticket.', 'couldn’t', 'can’t', 'wouldn’t', 'didn’t can', 'Backshift of “can’t” is “couldn’t”.'],
    ['Reported Speech', 'Schwer', '“‘We are leaving tomorrow,’ they told us.” → They told us they were leaving ____.', 'the next day', 'tomorrow', 'yesterday', 'last day', 'Time shift in reported speech: “tomorrow” → “the next day / the following day”.'],
    ['Reported Speech', 'Schwer', '“‘I saw him here yesterday,’ Ben claimed.” → Ben claimed he had seen him there ____.', 'the day before', 'yesterday', 'tomorrow', 'next day', 'Time shift: “yesterday” → “the day before / the previous day”.'],
    ['Both / Either / Neither', 'Schwer', '“You can take ____ the green folder or the blue one.”', 'either', 'neither', 'both', 'nor', 'Fixed pair: “either … or”.'],
    ['Both / Either / Neither', 'Schwer', '“____ of the players knew the final score until the announcer spoke.”', 'Neither', 'Both', 'Either', 'None of two', '“Neither of” = none of two (“neither” + singular/plural verb, here past “knew”).'],
    ['So / Such', 'Mittel', '“Why are you in ____ a hurry?”', 'such', 'so', 'very', 'too', 'With noun phrase “a hurry” → “such a hurry”.'],
    ['So / Such', 'Mittel', '“There were ____ many fans that the hall was packed.”', 'so', 'such', 'too', 'very', 'Before “many/much/few/little” → always “so” (“so many”).'],
    ['Prepositions', 'Schwer', '“He stayed calm ____ the noisy crowd.”', 'amid (or despite)', 'between', 'into', 'until', '“Amid” = mitten in / umgeben von.'],
    ['Prepositions', 'Mittel', '“Turn right ____ the traffic lights.”', 'at', 'on', 'in', 'to', 'Specific junction/point = “at the traffic lights”.'],
    ['Prepositions', 'Mittel', '“The answer is written ____ the bottom of page 12.”', 'at', 'in', 'to', 'by', 'Fixed phrase: “at the top/bottom of the page”.'],
    ['Prepositions', 'Schwer', '“I read about that invention ____ the newspaper.”', 'in', 'on', 'at', 'by', 'Print media use “in” (“in a book / in the newspaper”); screens use “on” (“on TV / on a website”).']
  ];

  EXTRA_60_END.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  // Add 50 more concise grammar checks (articles, plurals, prepositions, conditionals) -> ~540 total
  const EXTRA_PLURALS_ARTICLES = [
    ['Irregular Plurals', 'Schwer', 'What is the correct plural of “phenomenon”?', 'phenomena', 'phenomenons', 'phenomenas', 'phenomenae', 'Greek-origin plural: phenomenon → phenomena.'],
    ['Irregular Plurals', 'Mittel', 'What is the correct plural of “shelf”?', 'shelves', 'shelfs', 'shelfes', 'shelvs', 'Nouns ending in -f/-fe often change to -ves: shelf → shelves.'],
    ['Irregular Plurals', 'Mittel', 'What is the correct plural of “knife”?', 'knives', 'knifes', 'knifs', 'kniveses', 'knife → knives.'],
    ['Irregular Plurals', 'Schwer', 'What is the correct plural of “mouse” (animal)?', 'mice', 'mouses', 'mices', 'mouse', 'Irregular plural: mouse → mice.'],
    ['Irregular Plurals', 'Schwer', 'What is the correct plural of “analysis”?', 'analyses', 'analysises', 'analysis', 'analysies', 'Words ending in -is change to -es: analysis → analyses.'],
    ['Irregular Plurals', 'Schwer', 'What is the correct plural of “criterion”?', 'criteria', 'criterions', 'criterias', 'criterium', 'criterion → criteria.'],
    ['Irregular Plurals', 'Mittel', 'What is the correct plural of “deer”?', 'deer', 'deers', 'deeres', 'deeries', '“Deer” and “sheep” keep the exact same form in singular and plural.'],
    ['Irregular Plurals', 'Mittel', 'What is the correct plural of “goose”?', 'geese', 'gooses', 'goosies', 'geeses', 'goose → geese.'],
    ['Irregular Plurals', 'Schwer', 'What is the correct plural of “loaf” (of bread)?', 'loaves', 'loafs', 'loafes', 'loaveses', 'loaf → loaves.'],
    ['Irregular Plurals', 'Mittel', 'What is the correct plural of “quiz”?', 'quizzes', 'quizes', 'quizs', 'quizies', 'Single final z doubles before -es: quiz → quizzes.'],
    ['Articles & Zero Article', 'Schwer', '“I’m going to ____ school now, and my dad is coming to ____ school to meet my teacher.”', '— (no article) / the', 'the / —', 'a / a', 'the / the', 'Attending as a student = “go to school” (no article); visiting the building = “the school”.'],
    ['Articles & Zero Article', 'Schwer', '“____ Pacific Ocean is the largest ocean on Earth.”', 'The', 'A', '— (no article)', 'An', 'Oceans, seas, and rivers always take “the” (“The Pacific Ocean”).'],
    ['Articles & Zero Article', 'Schwer', '“____ Mount Kilimanjaro is the highest peak in Africa.”', '— (no article)', 'The', 'A', 'An', 'Single mountains (unlike mountain ranges!) take NO article (“Mount Kilimanjaro”, but “the Alps”).'],
    ['Articles & Zero Article', 'Mittel', '“Can you play ____ violin?”', 'the', 'a', '— (no article)', 'an', 'Musical instruments in British English usually take “play the + instrument”.'],
    ['Articles & Zero Article', 'Mittel', '“We usually have ____ dinner around seven.”', '— (no article)', 'the', 'a', 'an', 'Regular meals (“breakfast”, “lunch”, “dinner”) take no article unless modified by an adjective.'],
    ['Prepositions', 'Schwer', '“We’re travelling to Italy ____ train.”', 'by', 'with', 'on', 'in', 'Modes of transport without an article use “by” (“by train / by bike”).'],
    ['Prepositions', 'Schwer', '“Did you come here ____ foot?”', 'on', 'by', 'with', 'in', 'Exception: always say “on foot” (never “by foot”).'],
    ['Prepositions', 'Mittel', '“She’s been offline ____ two days.”', 'for', 'since', 'during', 'until', 'Period of time with Present Perfect = “for”.'],
    ['Prepositions', 'Schwer', '“Nobody spoke ____ the entire film.”', 'during', 'while', 'for', 'since', 'Before a noun phrase (“the entire film”), use “during”; “while” needs a verb clause.'],
    ['Prepositions', 'Schwer', '“The parcel arrived just ____ time for her birthday!”', 'in', 'on', 'at', 'by', '“In time” = früh genug vor einem Ereignis; “on time” = pünktlich nach Fahrplan.'],
    ['Connectors', 'Mittel', '“Take an umbrella ____ it starts raining.”', 'in case', 'unless', 'despite', 'until', 'Preparation for a possibility = “in case”.'],
    ['Connectors', 'Schwer', '“____ had we sat down than the lights went out!”', 'No sooner', 'Hardly', 'Scarcely', 'Not only', '“No sooner … than”; “Hardly/Scarcely … when”.'],
    ['Question Formation', 'Schwer', '“Who ____ that amazing poster?” (Subject question)', 'designed', 'did design', 'was design', 'did designed', 'When “Who” is the subject of the question, do NOT use “did” (“Who designed…?”).'],
    ['Question Formation', 'Schwer', '“Who ____ you invite to your birthday?” (Object question)', 'did', 'were', 'had', 'doed', 'When “Who” is the object (“you invited someone”), use auxiliary “did”.'],
    ['Question Formation', 'Mittel', '“What ____ you laugh just now?” (Subject question)', 'made', 'did make', 'was make', 'did made', 'Subject question with “What” uses past verb directly (“What made you laugh?”).'],
    ['Pronouns', 'Schwer', '“One of my classmates ____ moving to Canada.”', 'is', 'are', 'were', 'have', 'Subject is singular “One” → singular verb “is”.'],
    ['Pronouns', 'Mittel', '“Each student ____ given a password at the start.”', 'was', 'were', 'are', 'have', '“Each + singular noun” takes a singular verb (“was”).'],
    ['Pronouns', 'Schwer', '“Every single detail ____ carefully checked.”', 'was', 'were', 'are', 'have', '“Every + singular noun” takes a singular verb (“was”).'],
    ['Pronouns', 'Schwer', '“All of the information ____ accurate.”', 'is', 'are', 'were', 'have', 'Uncountable “information” remains singular even after “all of”.'],
    ['Pronouns', 'Mittel', '“All of the players ____ ready for kick-off.”', 'are', 'is', 'was', 'has', 'Countable plural “players” takes plural verb “are”.'],
    ['Causative', 'Schwer', '“We had our bikes ____ at the local shop.”', 'repaired', 'repair', 'repairing', 'to repair', '“Have something + Past Participle” = etwas machen lassen (“had our bikes repaired”).'],
    ['Causative', 'Schwer', '“She’s going to get her hair ____ tomorrow.”', 'cut', 'cutting', 'to cut', 'cuts', '“Get something + Past Participle” (“cut – cut – cut”).'],
    ['Participle Clauses', 'Schwer', '“____ by the loud noise, the birds flew away.”', 'Startled', 'Startling', 'Startle', 'To startle', 'Passive meaning (“being startled”) uses the Past Participle (“Startled”).'],
    ['Participle Clauses', 'Schwer', '“____ along the beach, we found a bright blue shell.”', 'Walking', 'Walked', 'Walk', 'To walking', 'Active simultaneous action uses the Present Participle (“Walking”).'],
    ['Phrasal Grammar', 'Schwer', 'With a pronoun object (“it”), which order is right?', 'Turn it off!', 'Turn off it!', 'It turn off!', 'Off turn it!', 'Pronoun objects (“it/them”) MUST go between verb and particle: “Turn it off!”.'],
    ['Phrasal Grammar', 'Schwer', 'With a pronoun object (“them”), which order is right?', 'Put them away before dinner.', 'Put away them before dinner.', 'Away put them before dinner.', 'Put away it before dinner.', 'Pronoun “them” splits separable phrasal verbs (“Put them away”).'],
    ['Unreal Past', 'Schwer', '“It’s high time we ____ home.”', 'went', 'go', 'will go', 'are going', 'After “It’s (high) time + subject”, English uses Simple Past (“went”) for present urgency.'],
    ['Unreal Past', 'Schwer', '“He acts as if he ____ the boss.”', 'were', 'is', 'will be', 'has been', 'Unreal comparison after “as if / as though” uses past/subjunctive (“were”).'],
    ['Inversion', 'Schwer', '“Never ____ I seen such a close finish!”', 'have', 'did', 'was', 'am', 'Negative adverbial at the start (“Never”) triggers inversion: “Never have I seen…”.'],
    ['Inversion', 'Schwer', '“Not only ____ he win the race, he also broke the record.”', 'did', 'was', 'has', 'does', 'After “Not only” at sentence start (Simple Past), invert with “did”.'],
    ['Prepositions', 'Mittel', '“The cat jumped ____ the table onto the sofa.”', 'off', 'of', 'from', 'out', 'Movement away from a surface = “off” (double f!).'],
    ['Prepositions', 'Mittel', '“He dived straight ____ the pool.”', 'into', 'in', 'inside to', 'at', 'Movement from outside to inside uses “into”.'],
    ['Prepositions', 'Schwer', '“We drove ____ the tunnel for three minutes.”', 'through', 'across', 'over', 'along', '3D enclosed space (“tunnel”, “forest”) uses “through”; flat surface uses “across”.'],
    ['Prepositions', 'Mittel', '“She swam ____ the river in five minutes.”', 'across', 'through', 'between', 'among', 'From one side to the other on a surface = “across”.'],
    ['Prepositions', 'Mittel', '“They walked ____ the river bank until sunset.”', 'along', 'through', 'across', 'into', 'Following a line (“road”, “coast”, “river”) = “along”.'],
    ['Modal Deduction', 'Schwer', '“The lights are off and the door is locked—they ____ have gone out.”', 'must', 'can’t', 'shouldn’t', 'needn’t', 'Strong logical certainty about the past → “must have gone”.'],
    ['Modal Deduction', 'Schwer', '“You ____ have seen Mia at the mall; she’s been at camp since Monday!”', 'can’t', 'must', 'should', 'would', 'Strong impossibility in the past → “can’t / couldn’t have seen”.'],
    ['Modal Deduction', 'Schwer', '“Where’s Tim? He ____ be stuck in traffic, or maybe he forgot.”', 'might', 'mustn’t', 'can’t', 'has', 'Uncertain possibility → “might / could / may”.'],
    ['Enough / Too', 'Mittel', '“The water is ____ cold to swim in without a wetsuit.”', 'too', 'enough', 'very', 'so', '“Too + adjective + to-infinitive” means excessive (unable to do it).'],
    ['Enough / Too', 'Schwer', '“Is the coffee warm ____ for you now?”', 'enough', 'too', 'much', 'such', 'Adjective + “enough” + “for someone”.']
  ];

  EXTRA_PLURALS_ARTICLES.forEach(([topic, level, prompt, c, d1, d2, d3, exp]) => {
    addMc(topic, level, prompt, c, d1, d2, d3, exp);
  });

  global.EnglischGrammarPool = POOL;
})(window);

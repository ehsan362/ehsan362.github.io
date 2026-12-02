/**
 * LevelUp 7 · Englisch Reading Comprehension Pool (54 Texts · Grade 7 · Medium to Hard)
 * Zusammen mit den 6 Basistexten = 60 Texte -> reicht für 60 Tage ohne Wiederholung.
 */
(function (global) {
  'use strict';

  const BLOCKS = [];
  let seq = 1;

  function addReading(title, tag, paragraphs, topic, level, prompt, c, d1, d2, d3, explanation) {
    const idNum = seq++;
    BLOCKS.push({
      passage: {
        title: title,
        tag: tag,
        paragraphs: Array.isArray(paragraphs) ? paragraphs : [paragraphs]
      },
      questions: [
        {
          id: 'er-' + idNum,
          type: 'mc',
          topic: 'Reading · ' + topic,
          level: level,
          prompt: prompt,
          options: [c, d1, d2, d3],
          answer: 0,
          explanation: explanation
        }
      ]
    });
  }

  const RAW = [
    [
      'Why Cities Paint Roofs White',
      'Reading · Environment',
      [
        'Dark asphalt roads and black roofs absorb up to ninety percent of the sunlight that hits them, turning busy cities into giant heat traps during July and August. By the late afternoon, indoor temperatures in top-floor apartments can climb far higher than in nearby parks.',
        'To fight this urban heat-island effect, several cities from Athens to Los Angeles have started coating flat roofs with reflective white paint. Measurements show that a white roof can stay up to 20 degrees cooler than a dark one, cutting the need for energy-hungry air conditioning.'
      ],
      'Cause & Effect',
      'Mittel',
      'How do white-painted roofs help reduce electricity use in summer?',
      'They reflect sunlight instead of absorbing it, keeping rooms cooler so less air conditioning is needed.',
      'They produce solar electricity directly from white paint.',
      'They block rain from entering top-floor apartments.',
      'They attract cool wind from distant oceans.',
      'Weiße Dächer reflektieren Sonnenlicht, bleiben bis zu 20 Grad kühler und senken so den Bedarf an Klimaanlagen.'
    ],
    [
      'The Silent Language of Honeybees',
      'Reading · Biology',
      [
        'When a scout honeybee discovers a rich patch of wildflowers, she does not fly back and lead the hive there one by one. Instead, she performs a figure-eight "waggle dance" on the dark honeycomb inside the hive.',
        'Amazingly, the angle of her dance relative to straight up shows the direction of the flowers compared to the sun, while the length of the waggle run tells the other bees roughly how far they need to fly.'
      ],
      'Detail',
      'Mittel',
      'What two pieces of information does a bee’s waggle dance communicate?',
      'The direction of the flowers (relative to the sun) and the approximate distance.',
      'The colour of the flowers and the current air temperature.',
      'How many predators live near the hive and when night falls.',
      'Which flower smells sweetest and which tree is tallest.',
      'Der Winkel zeigt die Richtung relativ zur Sonne an, die Dauer/Länge des Schwänzellaufs die ungefähre Entfernung.'
    ],
    [
      'Two Minutes Before Kick-Off',
      'Reading · Short Story',
      [
        'Rain hammered against the locker room window while Coach Miller pinned the starting lineup to the board. Maya scanned the list twice—her name was among the substitutes again, even though she had stayed late after training all month.',
        'For a second, she wanted to toss her shin guards back into her bag. Then she noticed the wet, muddy pitch outside and realized that tired legs wouldn’t last seventy minutes today; whoever came off the bench in the second half might actually decide the match.'
      ],
      'Inference',
      'Schwer',
      'Why does Maya’s mood change by the end of the passage?',
      'She realizes that coming on as a fresh substitute on a heavy, muddy pitch could still be decisive.',
      'She sees that Coach Miller actually wrote her name in the starting eleven.',
      'The referee cancels the match because of the heavy rain.',
      'Her teammates ask her to become the new team captain.',
      'Maya erkennt, dass ein schwerer, nasser Platz im zweiten Abschnitt frische Einwechselspieler entscheidend machen kann.'
    ],
    [
      'How Deep-Sea Fish Make Their Own Light',
      'Reading · Marine Science',
      [
        'Below two hundred metres in the ocean, sunlight fades completely into permanent darkness. Yet more than three-quarters of deep-sea creatures produce their own cool glow through a chemical reaction called bioluminescence.',
        'Different species use this living light for opposite goals: some flash bright patterns to startle predators and escape, while anglerfish dangle a glowing lure right in front of their jaws to attract curious prey.'
      ],
      'Compare & Contrast',
      'Mittel',
      'What are the two contrasting ways deep-sea creatures use bioluminescence?',
      'To scare away attackers and escape, or to lure prey closer.',
      'To warm up cold ocean water and melt deep-sea ice.',
      'To charge underwater cables and guide submarines.',
      'To help seaweed grow faster in total darkness.',
      'Einige Arten nutzen das Licht zur Abschreckung von Feinden, andere (wie der Anglerfisch) als Köder für Beute.'
    ],
    [
      'Why Paper Books Still Outlast Digital Files',
      'Reading · Technology',
      [
        'We often assume digital storage lasts forever, yet files saved on floppy disks thirty years ago are almost unreadable today simply because modern computers lack the drives and software to open them.',
        'By contrast, a well-printed book made with acid-free paper requires no battery, no operating system update, and no internet connection—anyone who knows the language can open a five-hundred-year-old volume and read it immediately.'
      ],
      'Main Idea',
      'Schwer',
      'According to the author, what is the biggest weakness of digital archives compared to printed books?',
      'Hardware and software formats quickly become outdated, making older digital files hard to access.',
      'Digital files always delete themselves after exactly ten years.',
      'Paper books are much faster to copy across the globe.',
      'Printed books can automatically translate foreign languages.',
      'Alte Datenträger und Formate werden unlesbar, sobald passende Laufwerke und Software fehlen.'
    ],
    [
      'The Mystery of the Missing Lunchbox',
      'Reading · School Life',
      [
        'Every Tuesday for three weeks, Jonah’s reusable stainless-steel lunchbox vanished from the hallway shelf before third period—only to reappear spotless on the lost-and-found table on Friday.',
        'It wasn’t a thief after all: Jonah’s little sister in Year 5 had the exact same silver box with a scratched sticker, and in her rush to catch the early bus she kept grabbing his by mistake until both siblings added bright neon tape.'
      ],
      'Comprehension',
      'Mittel',
      'Why did Jonah’s lunchbox keep disappearing on Tuesdays?',
      'His younger sister accidentally took it because hers looked identical.',
      'A hungry stray dog carried it out to the school yard.',
      'The caretaker threw away all metal boxes every Tuesday.',
      'Jonah kept leaving it on the bus on Monday evenings.',
      'Seine kleine Schwester hatte dieselbe silberne Dose und verwechselte sie in der Eile.'
    ],
    [
      'How Owls Fly Without a Sound',
      'Reading · Nature',
      [
        'Most birds create an audible whoosh when their wings slice through the air, warning small animals below. Barn owls, however, can glide centimetres above a mouse in near-total silence.',
        'Their secret lies in tiny comb-like fringes along the leading edge of their wing feathers, which break up noisy air turbulence into whisper-quiet micro-streams, while velvety feather surfaces absorb remaining sound.'
      ],
      'Detail',
      'Schwer',
      'What two feather adaptations give barn owls silent flight?',
      'Comb-like edges that break up air turbulence and soft, velvety surfaces that absorb sound.',
      'Extra-heavy bones and stiff plastic-like feathers that cut wind faster.',
      'Feathers coated in thick ice that block all air movement.',
      'Hollow ears that cancel out every sound in the forest.',
      'Kammartige Ränder zerstreuen Luftwirbel, während samtige Oberflächen restliche Geräusche dämpfen.'
    ],
    [
      'Why Your Voice Sounds Weird on a Recording',
      'Reading · Human Body',
      [
        'Almost everyone cringes the first time they hear a voice note of themselves. The recorded voice usually sounds higher and thinner than what we expect.',
        'That happens because when you speak, you hear your voice through two paths: airwaves entering your outer ear and vibrations travelling straight through the bones of your skull, which boost deeper tones. A microphone captures only the airborne sound—which is actually how everyone else hears you.'
      ],
      'Explanation',
      'Mittel',
      'Why does your own voice normally sound deeper to you than on a recording?',
      'Bone vibrations inside your skull amplify lower frequencies while you speak.',
      'Microphones automatically raise the pitch of human voices.',
      'Airwaves travel slower indoors than outdoors.',
      'Ears shut off completely whenever you start talking.',
      'Schädelknochen leiten Vibrationen direkt ans Innenohr und verstärken dabei tiefere Frequenzen.'
    ],
    [
      'A Bridge Woven from Living Roots',
      'Reading · Culture & Geography',
      [
        'In the misty hills of Meghalaya in northeast India, steel and wooden bridges rot quickly during fierce monsoon rains. Centuries ago, local communities found an extraordinary alternative: guiding the flexible aerial roots of rubber fig trees across streams.',
        'Over fifteen to thirty years, the roots grow thicker and weave together into sturdy natural walkways. Remarkably, instead of weakening with age like concrete, a living root bridge actually grows stronger as the trees mature.'
      ],
      'Contrast',
      'Mittel',
      'What makes living root bridges superior to wooden bridges in Meghalaya?',
      'They survive heavy monsoon rains and grow even stronger over time instead of rotting.',
      'They can be built completely in a single afternoon.',
      'They float on top of deep rivers like wooden rafts.',
      'They require zero sunlight or water to survive.',
      'Während Holz und Stahl im Monsun verrotten, wachsen lebende Wurzelbrücken über Jahre hinweg immer stabiler zusammen.'
    ],
    [
      'The 20-Second Rule for Breaking Bad Habits',
      'Reading · Psychology',
      [
        'Researchers studying everyday habits discovered that tiny amounts of friction strongly shape what we do after school. If a smartphone sits right next to your maths notebook, you will check notifications almost automatically.',
        'Adding just twenty seconds of extra effort—such as charging your phone in another room while keeping your guitar or sketchbook out on your desk—dramatically increases the chance you will focus on the hobby you actually chose.'
      ],
      'Application',
      'Mittel',
      'What does the "20-second rule" suggest you do if you want to practise an instrument more often?',
      'Make the instrument quick to grab and place distractions slightly farther away.',
      'Practise each song for exactly twenty seconds per day.',
      'Throw away your desk and study only while standing.',
      'Set twenty loud alarms on your smartphone every hour.',
      'Kleine Hürden (20 Sekunden Mehraufwand) bremsen Ablenkungen und erleichtern gewünschte Gewohnheiten.'
    ],
    [
      'Why Astronauts Grow Taller in Space',
      'Reading · Space',
      [
        'On Earth, gravity constantly pulls down on our bodies, gently compressing the soft, spongy discs between the bones of our spine throughout the day. In fact, most people are about one centimetre shorter at bedtime than when they wake up.',
        'Aboard the International Space Station, where astronauts experience microgravity, that downward squeeze disappears. As a result, their spines stretch out, making crew members up to five centimetres taller until they return to Earth.'
      ],
      'Cause & Effect',
      'Mittel',
      'What causes astronauts to gain height temporarily in orbit?',
      'Without strong downward gravity, the discs between the spine’s bones expand.',
      'Space food contains special hormones that lengthen leg bones.',
      'Spacesuits pull astronauts upward by their shoulders.',
      'Cold temperatures inside the station stretch muscles permanently.',
      'In der Schwerelosigkeit fehlt der Druck auf die Bandscheiben, sodass sich die Wirbelsäule streckt.'
    ],
    [
      'The Recycled Orchestra of Cateura',
      'Reading · Music & Society',
      [
        'Near a huge landfill in Paraguay, a music teacher named Favio Chávez wanted to offer violin and cello lessons to local children, even though a single standard violin cost more than a family’s house.',
        'Working with a local carpenter, he began crafting instruments from discarded oil drums, metal forks, wooden crates, and bottle caps. Today, the Recycled Orchestra tours international concert halls, proving creativity matters more than expensive gear.'
      ],
      'Main Idea',
      'Mittel',
      'What problem did Favio Chávez solve by building instruments from landfill materials?',
      'Real instruments were far too expensive for families in the neighbourhood.',
      'Traditional wooden violins were banned in Paraguay.',
      'Metal violins sounded much louder than concert grand pianos.',
      'The children preferred recycling plastic over playing music.',
      'Standardinstrumente waren unbezahlbar, weshalb aus Abfallmaterialien spielbare Instrumente gebaut wurden.'
    ],
    [
      'Why Popcorn Explodes',
      'Reading · Food Science',
      [
        'Not every type of corn pops in a hot pan. Popcorn kernels have a uniquely hard, waterproof outer shell—the pericarp—surrounding a dense core of starch and a tiny droplet of water.',
        'When heated above 180 °C, that trapped water turns into steam, building intense pressure until the shell suddenly bursts open. Instantly, the hot starch puffs up into airy white foam and cools into the crunchy shape we eat.'
      ],
      'Process',
      'Mittel',
      'What directly causes a popcorn kernel to burst open in the pan?',
      'Trapped water turns into high-pressure steam inside the tough outer shell.',
      'Butter melts through tiny holes and pushes the shell apart.',
      'Air from outside the pan rushes inside the kernel.',
      'The yellow colour expands when exposed to bright kitchen light.',
      'Eingeschlossenes Wasser wird zu Dampf, baut Druck in der harten Schale auf und lässt das Korn aufplatzen.'
    ],
    [
      'The Library That Lends Tools Instead of Books',
      'Reading · Community',
      [
        'Most people own an electric drill that gets used for roughly twelve minutes in its entire lifetime, while spending hundreds of euros storing tools they rarely touch.',
        'Across Europe, neighbourhood "libraries of things" let members borrow sewing machines, bike repair stands, waffle makers, and camping tents for a small fee—saving money, closet space, and raw materials all at once.'
      ],
      'Vocabulary in Context',
      'Schwer',
      'Why does the text mention that an average drill is used for only "twelve minutes" in its lifetime?',
      'To show how wasteful it is when every household buys rarely used tools separately.',
      'To warn readers that cheap electric drills break after twelve minutes.',
      'To prove that nobody repairs bicycles anymore.',
      'To explain why libraries banned DIY books.',
      'Das Beispiel verdeutlicht, wie wenig Sinn ein Einzelkauf selten genutzter Geräte macht.'
    ],
    [
      'How GPS Knows Where You Are',
      'Reading · Technology',
      [
        'When your phone’s map shows a blue dot on your street, it is not sending your location out to satellites. Instead, over two dozen GPS satellites high above Earth constantly broadcast their exact position and atomic-clock time.',
        'Your phone listens to signals from at least four satellites and measures the tiny fractions of a second each radio signal took to arrive. From those travel times, it calculates your exact distance to each satellite and pinpoints your spot.'
      ],
      'Misconception',
      'Schwer',
      'Which common belief about GPS does the passage correct?',
      'Your phone does not transmit to GPS satellites; it passively receives their timing signals.',
      'GPS only works when your phone screen is turned to full brightness.',
      'Only one satellite is needed to find an exact street address.',
      'GPS satellites float inside weather balloons two kilometres up.',
      'Das Smartphone empfängt Zeitsignale von mindestens vier Satelliten und berechnet selbst die Position.'
    ],
    [
      'The Secret Behind Gecko Feet',
      'Reading · Biomimicry',
      [
        'Geckos can sprint effortlessly up smooth glass windows and even hang upside down from ceilings without glue or suction cups. Under a powerful microscope, scientists found millions of microscopic hair-like structures on each toe.',
        'Each tiny hair splits into hundreds of even smaller pads that get so close to a surface that weak electrical attractions between molecules—called van der Waals forces—hold the lizard firmly in place until it peels its foot off at a slight angle.'
      ],
      'Detail',
      'Schwer',
      'How can a gecko detach its sticky foot so quickly while running?',
      'By peeling its toes off the surface at an angle, breaking the weak molecular grip.',
      'By spraying drops of water from glands on its tail.',
      'By retracting sharp metal-like claws inside its skin.',
      'By waiting for the glass to warm up in the sun.',
      'Durch leichtes Abwinkeln löst der Gecko die schwachen molekularen Anziehungskräfte sofort wieder.'
    ],
    [
      'Why Daylight Feels Longer on New Adventures',
      'Reading · Psychology',
      [
        'Have you ever noticed that a week at summer camp feels endless while an ordinary school week flies by in a blur? Psychologists say our sense of time depends heavily on how many fresh memories our brain encodes.',
        'During familiar routines, your brain runs on autopilot and skips recording repetitive details. When you visit a new city or learn a tricky skill, your brain captures rich new snapshots, making the period feel far fuller when you look back.'
      ],
      'Main Idea',
      'Schwer',
      'Why does a week of routine feel shorter in memory than a week of travel?',
      'Your brain stores fewer distinct new memories during repetitive routines.',
      'Clocks literally run faster inside school buildings.',
      'Travelling prevents people from sleeping deeply at night.',
      'Brains delete all memories formed on Mondays and Tuesdays.',
      'Bei neuen Erlebnissen speichert das Gehirn viele frische Eindrücke, wodurch der Rückblick länger wirkt.'
    ],
    [
      'Saltwater Crops in the Netherlands',
      'Reading · Agriculture',
      [
        'As sea levels rise, salty ocean water increasingly seeps into low-lying farmland along coastlines, ruining traditional wheat or bean fields. Rather than abandoning those plots, Dutch researchers started testing salt-tolerant varieties of potatoes, carrots, and cabbage.',
        'To their surprise, several coastal farms harvested crops that not only survived brackish water but even tasted slightly sweeter, because the plants stored extra natural sugars to balance the salt around their roots.'
      ],
      'Unexpected Outcome',
      'Schwer',
      'What surprising benefit appeared in some salt-tolerant vegetables?',
      'They tasted sweeter because the plants produced extra natural sugars to cope with the salt.',
      'They grew ten times larger than normal crops overnight.',
      'They turned bright blue and scared away insects.',
      'They removed all salt permanently from the Atlantic Ocean.',
      'Um dem Salz entgegenzuwirken, lagerten die Pflanzen zusätzlichen natürlichen Zucker ein.'
    ],
    [
      'The Skateboarder Who Designed Tactile Maps',
      'Reading · Innovation',
      [
        'After losing most of his sight at fourteen, British teenager Sam was frustrated that museum guides described paintings only with tiny printed labels. Working with his school’s design lab, he helped test 3D-printed raised maps.',
        'Visitors could trace bridges, river bends, and building shapes with their fingertips while listening to short audio clips—making exhibitions far more engaging not only for blind visitors, but for curious kids too.'
      ],
      'Detail',
      'Mittel',
      'Who benefits from the 3D-printed tactile maps described in the text?',
      'Both visually impaired visitors and sighted young visitors who enjoy hands-on learning.',
      'Only professional architects designing train stations.',
      'Only museum security guards working night shifts.',
      'Exclusively competitive skateboarders.',
      'Nicht nur sehbehinderte Gäste, sondern auch neugierige Kinder profitieren vom ertastbaren 3D-Erlebnis.'
    ],
    [
      'Why Penguins Don’t Freeze on Ice',
      'Reading · Biology',
      [
        'Emperor penguins stand barefoot on Antarctic ice at minus forty degrees Celsius without getting frostbite. If warm blood flowed straight down into their feet and cooled to zero, it would chill the rest of their body on the way back up.',
        'Instead, penguins use a clever counter-current heat exchange in their legs: warm arteries flowing downward run right beside cold veins returning upward, transferring heat so their feet stay just above freezing while their core stays cosy at 38 °C.'
      ],
      'Mechanism',
      'Schwer',
      'How does a penguin’s leg circulation protect its core body temperature?',
      'Warm downward blood passes heat directly to cold upward blood before it returns to the body.',
      'Penguins pump boiling oil through hollow bones in their flippers.',
      'Their feet have no blood vessels at all.',
      'They wear thick layers of snow packed inside their feathers.',
      'Beim Gegenstromprinzip wärmt herabfließendes Blut das zurückfließende kalte Blut wieder auf.'
    ],
    [
      'The Midnight Sun and Polar Night',
      'Reading · Geography',
      [
        'In Tromsø, northern Norway, June nights never get dark at all—families even play football or hike mountain trails at two in the morning under golden sunlight. Six months later, however, the sun does not rise above the horizon for weeks.',
        'Both extremes happen because Earth’s axis is tilted by about 23.5 degrees. While the northern hemisphere leans toward the sun in June, the Arctic circle stays continuously lit; in December it tilts away into winter twilight.'
      ],
      'Cause',
      'Mittel',
      'What causes both the midnight sun and polar night in northern Norway?',
      'The 23.5-degree tilt of Earth’s axis as it orbits the sun.',
      'The moon blocking sunlight for half of each year.',
      'Warm ocean currents pushing Norway closer to the equator.',
      'Thick clouds trapping daylight inside the Arctic circle.',
      'Die Neigung der Erdachse um etwa 23,5 Grad sorgt für Dauerlicht im Sommer und Dauerdämmerung im Winter.'
    ],
    [
      'How Noise-Cancelling Headphones Trick Your Brain',
      'Reading · Physics',
      [
        'Ordinary earplugs simply block sound waves with foam, which struggles against low engine rumbles on trains or planes. Active noise-cancelling headphones use tiny microphones on the outside to listen to background noise continuously.',
        'Within millionths of a second, a chip generates an exact "anti-noise" wave that is upside down compared to the incoming rumble. When the two opposite waves meet inside the earcup, their peaks and valleys cancel each other out.'
      ],
      'Process',
      'Schwer',
      'How does active noise cancellation silence steady background rumbles?',
      'It creates an inverted sound wave whose peaks cancel out the incoming noise.',
      'It heats up the earcups until sound waves bounce away.',
      'It plays loud rock music at twice the volume of the train.',
      'It turns off the microphone whenever a train enters a tunnel.',
      'Ein umgekehrtes Gegenschall-Signal (Anti-Noise) löscht die Störwellen durch Interferenz aus.'
    ],
    [
      'The Tree That Owns Itself',
      'Reading · History & Legend',
      [
        'In Athens, Georgia, stands a famous white oak known locally as "The Tree That Owns Itself". According to local legend, a nineteenth-century professor loved the tree’s shade so much that he wrote a deed granting the oak ownership of itself and the soil around it.',
        'Although lawyers point out that a tree cannot legally sign or own property, the town respected the spirit of the wish—building chains and stone markers around the plot and even planting an acorn from the original oak after it fell in a storm.'
      ],
      'Nuance',
      'Schwer',
      'What is the legal truth behind the famous Athens oak tree?',
      'A tree cannot legally own land, yet the town honoured the tradition and protected its space.',
      'The tree won a court case against the city council in 1942.',
      'Every oak tree in Georgia automatically owns three metres of soil.',
      'The professor chopped the tree down before leaving the town.',
      'Rechtlich kann ein Baum kein Eigentümer sein, die Stadt respektierte den Wunsch jedoch symbolisch.'
    ],
    [
      'Why Cats Always Land on Their Feet (Usually)',
      'Reading · Physics & Biology',
      [
        'If a cat slips off a bookshelf, it does not violate physics to twist upright mid-air. Because a cat has a remarkably flexible spine, it first tucks in its front legs while stretching out its back legs to rotate the upper half of its body fast.',
        'Next, it reverses the move—tucking its back paws and extending its front legs—so the lower half catches up cleanly, allowing all four cushioned paws to absorb the landing.'
      ],
      'Sequence',
      'Schwer',
      'What allows a falling cat to twist upright in mid-air without pushing off anything?',
      'A flexible spine lets it tuck and extend front and back legs separately to rotate in two steps.',
      'Fluffy tail fur acts like a helicopter propeller.',
      'Cats breathe out air jets through their noses while falling.',
      'Their whiskers grab onto invisible dust particles.',
      'Durch die biegsame Wirbelsäule dreht die Katze nacheinander Vorder- und Hinterkörper gegeneinander.'
    ],
    [
      'Why Old Sneakers Become Running Tracks',
      'Reading · Recycling',
      [
        'Hundreds of millions of athletic shoes end up in landfills each year because rubber, foam, and fabric are glued tightly together and hard to separate. Still, specialized recycling lines can shred worn-out trainers into clean granules.',
        'Once separated by magnets and air jets, the tough rubber soles get reborn as bouncy surfaces for school playgrounds, basketball courts, and stadium running tracks.'
      ],
      'Comprehension',
      'Mittel',
      'Why are worn-out sneakers difficult to recycle without specialized machines?',
      'Different materials like rubber, foam, and cloth are strongly glued together.',
      'Shoelaces melt whenever they touch cold water.',
      'Rubber soles turn into glass after one year of running.',
      'Nobody knows what material running shoes are made of.',
      'Gummi, Schaumstoff und Stoff sind fest verklebt und müssen erst zerkleinert und getrennt werden.'
    ],
    [
      'The Chess Match That Lasted Five Months',
      'Reading · History',
      [
        'Before instant video calls, players separated by oceans still challenged each other to chess by mail. In 1824, a famous match between London and Edinburgh took over four years because each postcard carrying a single move travelled by horse and sailing ship.',
        'Even today, correspondence chess thrives online with players allowed up to three days per move, turning every position into a deep detective puzzle rather than a race against a ticking clock.'
      ],
      'Contrast',
      'Mittel',
      'How does correspondence chess differ from standard tournament chess?',
      'Players have days per move to analyse deeply instead of rushing against a fast clock.',
      'Players are not allowed to move pawns or knights.',
      'Only horses and sailing ships may deliver the chessboard.',
      'Every game must finish in under five minutes.',
      'Beim Fernschach stehen pro Zug mehrere Tage zur Analyse statt Zeitdruck auf der Uhr.'
    ],
    [
      'Why Mountain Climbers Boil Eggs Differently',
      'Reading · Physics',
      [
        'At sea level, water boils at 100 °C because vapour bubbles inside the pot have to push against the full weight of the atmosphere above. High up on Mount Everest, however, the air is much thinner and presses down far less.',
        'As a result, water in a high mountain camp starts bubbling furiously at around 70 °C—too cool to cook dried pasta properly or harden a boiled egg quickly unless climbers use a sealed pressure cooker.'
      ],
      'Cause & Effect',
      'Schwer',
      'Why does cooking pasta take longer high in the mountains in an open pot?',
      'Lower air pressure lets water boil at a much lower temperature, so it isn’t as hot.',
      'Mountain snow makes metal pots conduct heat slower.',
      'Pasta absorbs oxygen faster at high altitudes.',
      'Water freezes before reaching 50 degrees Celsius.',
      'Wegen des geringeren Luftdrucks siedet Wasser schon weit unter 100 °C und gart Speisen langsamer.'
    ],
    [
      'The Dog Who Knew Over a Thousand Names',
      'Reading · Animal Cognition',
      [
        'Chaser, a border collie trained by a retired psychology professor in South Carolina, stunned researchers by learning the individual names of more than 1,000 stuffed toys. Even more impressive, she understood categories like "toy" versus "ball".',
        'In one famous test, researchers placed a completely unfamiliar toy among several known ones and asked Chaser to fetch the "new word". By process of elimination, she picked the strange object on her very first try.'
      ],
      'Inference',
      'Schwer',
      'How did Chaser figure out which object matched an unknown word in the test?',
      'She ruled out all the toys whose names she already knew and chose the remaining unfamiliar one.',
      'She sniffed a hidden dog biscuit taped inside the new toy.',
      'She always picked whichever toy was closest to the door.',
      'She could read printed labels sewn onto the toys.',
      'Durch Ausschlussverfahren (fast mapping) wählte sie das einzige Objekt, dessen Namen sie noch nicht kannte.'
    ],
    [
      'Why Bike Lanes Make Streets Safer for Drivers Too',
      'Reading · Urban Design',
      [
        'When city planners propose replacing a car parking strip with a protected bike lane, drivers often worry traffic jams will get worse. Yet studies from New York to Copenhagen regularly show the opposite.',
        'Protected bike lanes create clear, predictable space so cyclists do not weave into car lanes, while narrower car lanes encourage calmer speeds. Surprisingly, injury rates drop not only for cyclists, but for pedestrians and motorists as well.'
      ],
      'Main Idea',
      'Mittel',
      'Why do protected bike lanes often reduce accidents for motorists as well?',
      'They separate traffic predictably and encourage calmer driving speeds.',
      'They force all cars to drive on the pavement instead.',
      'They turn traffic lights green permanently.',
      'They forbid pedestrians from crossing streets.',
      'Klare Trennung und ruhigere Geschwindigkeiten erhöhen die Sicherheit für alle Verkehrsteilnehmer.'
    ],
    [
      'How Braille Was Inspired by a Night Code',
      'Reading · History',
      [
        'In 1821, French teenager Louis Braille, who had lost his sight in a childhood accident, learned about an army system called "night writing" that used twelve raised dots so soldiers could read silent messages in the dark.',
        'Twelve dots proved far too clumsy for quick reading, so fifteen-year-old Louis simplified the pattern to a neat six-dot cell fitting under a single fingertip—inventing the worldwide Braille alphabet still used on medicine boxes and elevator buttons today.'
      ],
      'Detail',
      'Mittel',
      'How did teenage Louis Braille improve the military "night writing" system?',
      'He reduced twelve raised dots down to a compact six-dot cell readable with one fingertip.',
      'He replaced raised dots with tiny glowing lightbulbs.',
      'He added forty extra punctuation dots per letter.',
      'He translated all French books into musical notes.',
      'Er kürzte das unhandliche 12-Punkte-System auf ein kompaktes 6-Punkte-Raster für eine Fingerkuppe.'
    ],
    [
      'The Island Powered Almost Entirely by Wind',
      'Reading · Renewable Energy',
      [
        'Back in 1997, the Danish island of Samsø depended on imported oil and coal cables from the mainland. Determined to change, local farmers, teachers, and mechanics teamed up to invest directly in community wind turbines and straw-burning heating plants.',
        'Within ten years, Samsø produced more clean electricity than its residents used—selling surplus power back to the mainland while turning local energy bills into community income.'
      ],
      'Comprehension',
      'Mittel',
      'What happened to Samsø’s electricity supply within ten years of the community project?',
      'The island generated a surplus of renewable power and exported extra electricity.',
      'The island ran out of straw and switched back to coal.',
      'Every resident had to turn off lights after 8 p.m.',
      'A single giant solar panel replaced all wind turbines.',
      'Die Insel erzeugte mehr erneuerbaren Strom als verbraucht wurde und verkaufte den Überschuss.'
    ],
    [
      'Why Yawning Is Contagious—Even for Wolves',
      'Reading · Animal Behaviour',
      [
        'Read the word "yawn" twice and you might already feel one coming on. Scientists know humans often catch yawns from friends—a sign of social empathy and shared alertness.',
        'Remarkably, field observations show wolves and chimpanzees also catch yawns much more often from close pack members than from strangers, suggesting contagious yawning helps groups synchronize rest and focus.'
      ],
      'Evidence',
      'Schwer',
      'Why do scientists link contagious yawning to social empathy rather than just tiredness?',
      'Animals catch yawns far more frequently from familiar group members than from strangers.',
      'Only animals that never sleep yawn during the daytime.',
      'Yawning occurs exclusively when someone runs a marathon.',
      'Strangers always yawn louder than close friends.',
      'Dass das Gähnen besonders bei vertrauten Gruppenmitgliedern ansteckend ist, spricht für soziale Verbundenheit.'
    ],
    [
      'The Hidden Cost of Free Smartphone Games',
      'Reading · Media Literacy',
      [
        'Many popular mobile games cost zero euros to download, yet earn millions every month. Designers often rely on small delays—like waiting four hours for energy to refill—or rare colourful loot boxes to nudge players toward quick micro-purchases.',
        'Spending two euros once feels harmless, yet tracking small in-app charges over a whole season helps gamers decide whether a "free" game is genuinely fun or mainly built to test their patience.'
      ],
      'Author’s Purpose',
      'Schwer',
      'What advice does the author give about "free-to-play" games?',
      'Keep track of small in-app purchases and notice how wait timers try to tempt you to spend.',
      'Delete every game that uses bright colours on its start screen.',
      'Always spend at least twenty euros on your first day playing.',
      'Play only games that require a four-hour download.',
      'Der Text rät, kleine Käufe im Blick zu behalten und Spielmechaniken kritisch zu hinterfragen.'
    ],
    [
      'Why Flamingos Stand on One Leg',
      'Reading · Science',
      [
        'For decades, visitors wondered how flamingos balance effortlessly on a single thin leg while sleeping. Surprisingly, researchers testing flamingo skeletons found that standing on one leg actually takes less muscular effort than standing on two.',
        'When a flamingo shifts its weight onto one leg, the joints automatically lock into a passive support position—much like a folding chair clicking open—so the bird stays upright even while half its brain rests.'
      ],
      'Finding',
      'Schwer',
      'What did scientists discover about a flamingo’s one-legged stance?',
      'Its joints lock passively on one leg, requiring less muscle energy than balancing on two.',
      'One leg freezes in cold water so the bird switches every five seconds.',
      'Flamingos hide spare shrimp under their raised foot.',
      'Two legs make the bird sink twice as fast into deep mud.',
      'Die Gelenke rasten auf einem Bein passiv ein und verbrauchen weniger Muskelkraft als beidbeiniges Stehen.'
    ],
    [
      'The Teen Who Built a Flood-Warning Sensor',
      'Reading · STEM',
      [
        'After heavy rain flooded streets in her town twice in one summer, sixteen-year-old Sofia noticed that official river gauges sat miles upstream, giving neighbours little warning when small local creeks overflowed.',
        'Using an inexpensive microcontroller, an ultrasonic distance sensor, and a solar battery mounted under a footbridge, she built a solar alert box that texts nearby residents the moment water rises rapidly.'
      ],
      'Problem & Solution',
      'Mittel',
      'Why weren’t existing official river sensors enough for Sofia’s neighbourhood?',
      'They were located too far upstream to warn quickly about local creek flooding.',
      'They could only measure snow depth during January.',
      'They sent messages only in ancient Morse code.',
      'They stopped working whenever sunlight hit them.',
      'Die offiziellen Messstellen lagen zu weit flussaufwärts, um vor lokalen Bächen rechtzeitig zu warnen.'
    ],
    [
      'Why Old Roman Concrete Survived Saltwater',
      'Reading · History & Chemistry',
      [
        'Modern steel-reinforced concrete piers often crack and crumble after fifty years in salty ocean waves. Yet Roman harbours built two thousand years ago still stand solid under the Mediterranean Sea.',
        'Chemists recently discovered the Romans mixed volcanic ash and quicklime at high heat, leaving tiny reactive pockets inside the stone. Whenever cracks form and seawater enters, new minerals crystallize and naturally seal the gap.'
      ],
      'Mechanism',
      'Schwer',
      'How does ancient Roman harbour concrete repair small cracks on its own?',
      'Seawater reacts with volcanic ash pockets to form new minerals that seal cracks.',
      'Roman divers still coat the harbours with fresh glue every spring.',
      'Saltwater turns modern steel rods into solid marble.',
      'Mediterranean waves are completely free of salt.',
      'Eindringendes Meerwasser reagiert mit Kalk-/Vulkanasche-Einschlüssen und lässt heilende Mineralkristalle wachsen.'
    ],
    [
      'The Art of Writing a Good Password',
      'Reading · Digital Safety',
      [
        'Replacing "e" with "3" in a short word like "p@ssw0rd" feels clever, yet modern password-cracking computers test billions of common substitutions per second. What truly stumps automated attacks is plain length.',
        'Security experts recommend a memorable "passphrase" of four unrelated words—such as "purple-bicycle-mango-thunder"—combined with a unique login per site so one leaked account never unlocks the rest.'
      ],
      'Best Practice',
      'Mittel',
      'Why is "purple-bicycle-mango-thunder" stronger than "P@ssw0rd!"?',
      'Length and unpredictability across multiple unrelated words resist cracking tools far better than predictable symbol swaps.',
      'Computers cannot read words that describe fruit or weather.',
      'Shorter passwords are always harder for humans to type.',
      'Hyphens automatically encrypt your entire Wi-Fi router.',
      'Entscheidend gegen moderne Knackprogramme ist vor allem Länge aus mehreren unzusammenhängenden Wörtern.'
    ],
    [
      'Why Leaves Turn Red and Gold in Autumn',
      'Reading · Nature',
      [
        'During spring and summer, green chlorophyll dominates tree leaves as it captures sunlight to make sugar. Yet yellow and orange pigments are already hiding underneath that green layer all summer long.',
        'As autumn days shorten, trees seal off their leaves and break down the green chlorophyll to store nutrients safely in their branches—revealing the warm yellows beneath, while crisp sunny days trigger extra red pigments as sunscreen.'
      ],
      'Comprehension',
      'Mittel',
      'Where do the yellow colours in autumn leaves come from?',
      'They were already present in the leaves during summer, hidden behind green chlorophyll.',
      'Cold rain washes orange paint down from mountain rocks.',
      'Insects paint the leaves yellow before migrating south.',
      'Tree roots pump yellow dye only in October.',
      'Gelbe und orange Farbstoffe sind schon im Sommer im Blatt und werden sichtbar, sobald grünes Chlorophyll abgebaut wird.'
    ],
    [
      'The Fastest Train Without Wheels',
      'Reading · Engineering',
      [
        'High-speed maglev trains—short for magnetic levitation—glide along a guideway without touching rails at all. Powerful electromagnets lift the carriages a few centimetres into the air and pull them smoothly forward.',
        'Because there is zero wheel friction against steel tracks, maglev prototypes have topped 600 kilometres per hour in test runs while staying noticeably quieter inside the cabin than conventional express trains.'
      ],
      'Cause & Effect',
      'Mittel',
      'What allows a maglev train to reach higher speeds with less cabin noise?',
      'Electromagnets float the train above the track, eliminating friction between wheels and rails.',
      'Maglev trains burn rocket fuel instead of using electricity.',
      'Their steel wheels are coated in slippery ice.',
      'They travel exclusively inside vacuum tubes underground.',
      'Da der Zug magnetisch schwebt, gibt es keine Rollreibung zwischen Rädern und Schienen.'
    ],
    [
      'Why Checking Twice Saves Half an Hour',
      'Reading · Everyday Wisdom',
      [
        'Packing for a weekend robotics competition, Lukas tossed his laptop, charger, and spare screws into his backpack in two minutes flat and sprinted for the tram. Two stops before the venue, he realized the tiny USB adapter needed to upload code was still sitting on his desk.',
        'Waiting for his dad to bring the cable cost the team forty minutes of practice time—teaching Lukas that a thirty-second checklist before leaving is the fastest shortcut in any project.'
      ],
      'Theme',
      'Mittel',
      'What lesson does Lukas learn by the end of the story?',
      'Taking thirty seconds to double-check essentials prevents costly delays later.',
      'Taking a tram is always slower than walking.',
      'Robotics competitions never allow USB adapters.',
      'Packing quickly always guarantees winning first place.',
      'Eine kurze Checkliste vor dem Losgehen spart oft viel Zeit und Ärger.'
    ],
    [
      'How Tardigrades Survive Almost Anything',
      'Reading · Extreme Biology',
      [
        'Tardigrades—nicknamed "water bears"—are microscopic eight-legged creatures smaller than a grain of sand. Despite their tiny size, they are among the toughest animals on Earth, surviving boiling water, deep-sea pressure, and even ten days exposed to open outer space.',
        'When their watery moss habitat dries out, tardigrades pull in their legs and replace almost all the water inside their cells with protective sugars, entering a paused "tun" state until a single drop of rain wakes them up again.'
      ],
      'Mechanism',
      'Schwer',
      'How do tardigrades survive complete drying out?',
      'They curl up and protect their cells with special sugars until water returns.',
      'They grow thick fur coats overnight.',
      'They fly to nearby oceans on wind currents.',
      'They drink melted rock underground.',
      'Im Trockenzustand (Tönnchenstadium) schützen spezielle Zucker ihre Zellen, bis wieder Wasser vorhanden ist.'
    ],
    [
      'Why Bridges Have Gaps in the Road',
      'Reading · Physics',
      [
        'If you look closely while walking across a long steel bridge, you will spot metal teeth or narrow gaps crossing the pavement every few dozen metres. These expansion joints are not signs of unfinished construction.',
        'Solid steel and concrete expand slightly on scorching August afternoons and shrink on freezing January nights. Without room to stretch and contract safely, the bridge deck would buckle or crack under its own thermal stress.'
      ],
      'Purpose',
      'Mittel',
      'Why do engineers build metal gaps (expansion joints) into long bridges?',
      'To give concrete and steel room to expand in summer heat and shrink in winter cold without cracking.',
      'To let rainwater wash old paint into the river below.',
      'To slow down speeding bicycles on windy days.',
      'To make bridges easier to fold up for boats.',
      'Materialien dehnen sich bei Hitze aus und ziehen sich bei Kälte zusammen – Dehnungsfugen verhindern Risse.'
    ],
    [
      'The City Where Bicycles Outnumber People',
      'Reading · Culture & Travel',
      [
        'In Utrecht in the Netherlands, morning rush hour sounds remarkably quiet: instead of endless car horns, you hear bicycle bells and spinning chains. Around half of all trips inside the city are made by bike.',
        'To handle the crowd, Utrecht built the world’s largest underground bicycle parking garage right beneath its central train station—holding over 12,500 bikes on three bright levels with digital screens showing free spaces in every aisle.'
      ],
      'Detail',
      'Mittel',
      'How does Utrecht’s main train station make cycling even easier for commuters?',
      'It features a massive three-level underground bike garage with digital indicators for open spots.',
      'It forbids trains from stopping near bicycle lanes.',
      'It gives every tourist a free electric scooter.',
      'It turns all car parks into outdoor swimming pools.',
      'Unter dem Hauptbahnhof liegt das größte Fahrradparkhaus der Welt mit digitaler Anzeige freier Plätze.'
    ],
    [
      'Why Onions Make You Cry',
      'Reading · Everyday Chemistry',
      [
        'Slice into a fresh onion and within seconds your eyes begin to sting and water. Inside intact onion cells, mild sulphur compounds and special enzymes sit in separate compartments.',
        'When your kitchen knife breaks those cell walls, the two mix and release a lightweight gas that floats upward. As soon as that gas touches the moisture on your eyeballs, it forms a mild acid—prompting tear glands to flush it away fast.'
      ],
      'Sequence',
      'Schwer',
      'What triggers tears when you chop an onion?',
      'Broken cells mix chemicals into an airborne gas that irritates moisture on your eyes.',
      'Onions absorb all oxygen from the kitchen.',
      'Cold juice splashes directly from the cutting board into your nose.',
      'Sharp knives reflect bright light into your pupils.',
      'Beim Schneiden reagieren getrennte Zellstoffe zu einem Gas, das mit der Augenflüssigkeit eine milde Säure bildet.'
    ],
    [
      'The Secret Behind 3D Movies',
      'Reading · Optics',
      [
        'Humans perceive depth because our two eyes sit roughly six centimetres apart, giving our brain two slightly different views of the same room. A 3D cinema projector mimics this trick by beaming two overlapping images onto one screen.',
        'Lightweight cinema glasses use polarized filters so your left eye sees only the left-camera image and your right eye sees only the right-camera image—letting your brain fuse both flat pictures into realistic depth.'
      ],
      'Process',
      'Mittel',
      'What job do 3D glasses perform in a movie theatre?',
      'They filter overlapping screen images so each eye receives its own separate angle.',
      'They double the brightness of dark night scenes.',
      'They project tiny holograms directly from the frames.',
      'They translate subtitles automatically.',
      'Polarisationsfilter sorgen dafür, dass jedes Auge nur eines der beiden leicht versetzten Bilder sieht.'
    ],
    [
      'Why Kangaroos Cannot Easily Walk Backwards',
      'Reading · Wildlife',
      [
        'Watch a red kangaroo move across the Australian outback and you will notice its huge, muscular tail trailing behind like a giant third leg. While hopping at 50 kilometres per hour, that tail balances every leap.',
        'At slow speeds, a kangaroo actually uses its tail like a stiff prop to push its hind feet forward—yet because those long feet and heavy tail get in the way behind it, stepping backwards is practically impossible.'
      ],
      'Comprehension',
      'Mittel',
      'What prevents a kangaroo from walking backwards smoothly?',
      'Its large tail and long feet physically block backward steps.',
      'Its eyesight only works when looking straight up.',
      'Australian grass grows too tall behind its legs.',
      'Its front paws are glued to its chest.',
      'Der kräftige Schwanz (als Stütze genutzt) und die langen Hinterfüße verhindern einfaches Rückwärtsgehen.'
    ],
    [
      'How Morse Code Crossed the Atlantic',
      'Reading · History & Communication',
      [
        'Long before smartphones or voice calls, Samuel Morse and Alfred Vail created a code of short dots and long dashes in the 1830s. Smartly, they assigned the shortest signals—just a single dot for "E"—to the most frequent letters in English.',
        'By 1866, engineers had laid a working telegraph cable across the floor of the Atlantic Ocean, cutting message delivery between London and New York from ten days by steamship down to just a couple of minutes.'
      ],
      'Design Choice',
      'Schwer',
      'Why did Morse code give the letter "E" the shortest possible signal (one dot)?',
      'Because "E" appears so often in English, making messages faster to send.',
      'Because "E" is the fifth letter of the alphabet.',
      'Because telegraph keys broke whenever people typed vowels.',
      'Because ships could only read dots at night.',
      'Häufige Buchstaben bekamen kürzeste Codes, um Telegramme deutlich schneller zu übertragen.'
    ],
    [
      'Why Squirrels Forget Half Their Hidden Nuts—and Help Forests',
      'Reading · Ecology',
      [
        'Every autumn, grey and red squirrels race to bury thousands of acorns and hazelnuts in shallow holes across parks and woodlands. They remember a surprisingly high number using landmarks like tree trunks and stones.',
        'Still, up to a quarter of those buried seeds are never dug up again. Left safely underground over winter, forgotten acorns sprout into young oak saplings each spring—making forgetful squirrels accidental forest planters.'
      ],
      'Consequence',
      'Mittel',
      'How do squirrels accidentally help forests grow?',
      'Unrecovered buried nuts sprout into new trees the following spring.',
      'Squirrels water dry oak roots during summer droughts.',
      'They chew down old weeds around every tall pine tree.',
      'They carry whole tree branches up into nests.',
      'Vergessene vergrabene Eicheln und Nüsse keimen im Frühjahr zu neuen Bäumen.'
    ],
    [
      'The Violinist Who Played at a Busy Metro Station',
      'Reading · Psychology & Art',
      [
        'In a famous real-life experiment, world-renowned violinist Joshua Bell dressed in jeans and a baseball cap and played complex classical pieces for 45 minutes inside a crowded Washington metro station during morning rush hour.',
        'Out of more than a thousand hurried commuters walking past, only seven stopped to listen for more than a minute—showing how easily daily stress makes us overlook extraordinary beauty right in front of us.'
      ],
      'Message',
      'Schwer',
      'What did the Washington metro experiment mainly demonstrate?',
      'Busy routines often prevent people from noticing remarkable art in ordinary surroundings.',
      'Commuters strongly dislike classical violin music.',
      'Street musicians earn more money wearing suits than jeans.',
      'Metro stations have terrible acoustics for string instruments.',
      'Im Alltagsstress übersehen viele Menschen selbst Weltklasse-Kunst, wenn sie nicht im gewohnten Rahmen stattfindet.'
    ],
    [
      'Why Boats Float Even When Made of Steel',
      'Reading · Physics',
      [
        'Drop a solid steel bolt into a bucket of water and it sinks like a stone, because steel is nearly eight times denser than water. Yet giant container ships built mostly of steel carry thousands of tonnes across oceans.',
        'The key is shape: a ship’s hollow hull encloses huge amounts of lightweight air, making the ship’s average density lower than water so the upward buoyant force holds the entire vessel afloat.'
      ],
      'Principle',
      'Mittel',
      'Why does a steel ship float while a solid steel bolt sinks?',
      'The hollow hull traps lots of air, lowering the ship’s overall density below that of water.',
      'Ocean water is made of thicker liquid than tap water.',
      'Ship propellers push water down faster than gravity pulls.',
      'Paint on ship hulls repels water magnetically.',
      'Durch den hohlen, luftgefüllten Rumpf ist die Gesamtdichte des Schiffs geringer als die von Wasser.'
    ],
    [
      'The Library Card That Unlocked a Coding Club',
      'Reading · Community',
      [
        'When thirteen-year-old Tariq moved to a new town over summer break, he didn’t know anyone yet and his old laptop had broken. Walking past the public library, he noticed a flyer offering free access to desktop computers and beginner Python workshops.',
        'By September, Tariq had not only built his first weather dashboard, he had also teamed up with two classmates he met at the workshop—proving public libraries are far more than quiet rooms full of dusty shelves.'
      ],
      'Main Idea',
      'Mittel',
      'What point does Tariq’s story illustrate about modern public libraries?',
      'They serve as free community hubs for technology, learning, and meeting people—not just books.',
      'They only allow teenagers inside during summer holidays.',
      'They sell repaired laptops to students every September.',
      'They forbid visitors from talking during coding clubs.',
      'Moderne Bibliotheken sind offene Lernorte mit Technik, Kursen und Gemeinschaft.'
    ],
    [
      'Why Honey Almost Never Spoils',
      'Reading · Food Science',
      [
        'Archaeologists opening sealed clay jars in ancient Egyptian tombs have discovered pots of honey thousands of years old that remained chemically edible. Unlike milk or fruit juice, pure honey resists bacteria remarkably well.',
        'Bees fan nectar with their wings until very little moisture remains, and natural enzymes make honey slightly acidic—creating an environment where bacteria and mould simply cannot survive or multiply.'
      ],
      'Detail',
      'Mittel',
      'What two qualities keep pure honey from spoiling for centuries?',
      'Extremely low water content and mild natural acidity that stop bacteria from growing.',
      'Bees add tiny crystals of sea salt inside every jar.',
      'Honey freezes solid whenever kept inside clay pots.',
      'Dark tombs block oxygen from ever touching the surface.',
      'Extrem wenig Restfeuchtigkeit und leichte Säure entziehen Bakterien die Lebensgrundlage.'
    ],
    [
      'How Sea Otters Protect Underwater Forests',
      'Reading · Marine Ecology',
      [
        'Along the Pacific coast, giant kelp grows into towering underwater forests that shelter fish, crabs, and seals. Yet spiny sea urchins love munching through the base of kelp stems—capable of wiping out entire reefs if left unchecked.',
        'Enter sea otters: by diving daily to feast on sea urchins, otters keep urchin numbers balanced, protecting the kelp forests that also lock away carbon from the atmosphere.'
      ],
      'Food Web',
      'Schwer',
      'How do sea otters help underwater kelp forests survive?',
      'By eating sea urchins, which would otherwise chew through and destroy the kelp.',
      'By planting fresh kelp seeds with their paws.',
      'By chasing large whales away from the coastline.',
      'By warming cold ocean currents with their fur.',
      'Seeotter halten die Zahl der Seeigel klein, die sonst die Kelpwälder abfressen würden.'
    ],
    [
      'Why We Shouldn’t Believe Every Viral Chart',
      'Reading · Data Literacy',
      [
        'Online posts often share dramatic bar charts showing a thin line skyrocketing upward. Before sharing one, smart readers always check the vertical y-axis first: if the axis starts at 96% instead of 0%, a tiny two-percent difference can look like a giant cliff.',
        'Spotting truncated axes, missing dates, or small sample sizes takes ten seconds—and protects you from getting fooled by misleading visuals.'
      ],
      'Critical Reading',
      'Schwer',
      'How can starting a y-axis at 96% instead of 0% mislead readers?',
      'It exaggerates tiny differences so they look huge at first glance.',
      'It turns positive numbers into negative percentages.',
      'It hides the colours of all bars on mobile screens.',
      'It makes large sample sizes appear smaller than ten.',
      'Eine abgeschnittene y-Achse (nicht bei 0 beginnend) bläht minimale Unterschiede optisch stark auf.'
    ]
  ];

  RAW.forEach((args) => addReading.apply(null, args));

  global.EnglischReadingPool = BLOCKS;
})(window);

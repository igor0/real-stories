// Real Stories data.
// Fields: id, title, category, playlistOrder, alreadyTold (optional: counts as told on first visit),
// connectsTo (story ids), sources ({label, url}), imageArticles (English Wikipedia titles whose lead
// picture is shown automatically; [] = none), images (optional hand-picked pictures, shown first),
// summary (cue-card bullets), story (paragraphs).
window.CATEGORY_ORDER = [
  "Medicine and public health",
  "Sky and Earth",
  "Matter, forces, and energy",
  "The living world",
  "Inventions and engineering",
  "How computers, the internet, and AI work",
  "Space exploration",
  "Voyages and maps",
  "Survival, rescue, and disasters",
  "Ancient and medieval worlds",
  "War and its consequences",
  "Politics and the making of nations",
  "How we found the past",
  "Arts, culture, and sport",
  "Why everyday things are the way they are"
];

window.STORIES = [
  {
    "id": "london-cholera-1854",
    "title": "The 1854 London Cholera Outbreak",
    "category": "Medicine and public health",
    "playlistOrder": 1,
    "connectsTo": [
      "great-stink-london-sewers-1858",
      "semmelweis-handwashing-childbed-fever"
    ],
    "sources": [
      {
        "label": "UCLA Fielding School of Public Health — John Snow Archive",
        "url": "https://www.ph.ucla.edu/epi/snow.html"
      },
      {
        "label": "Wikipedia — 1854 Broad Street cholera outbreak",
        "url": "https://en.wikipedia.org/wiki/1854_Broad_Street_cholera_outbreak"
      }
    ],
    "imageArticles": [],
    "images": [
      {
        "wikimediaFile": "File:Snow-cholera-map-1.jpg",
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/27/Snow-cholera-map-1.jpg",
        "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Snow-cholera-map-1.jpg/640px-Snow-cholera-map-1.jpg",
        "width": 2493,
        "height": 2352,
        "alt": "John Snow 1854 spot map of Soho showing black bars for cholera deaths around Broad Street",
        "caption": "John Snow's spot map (drawn for his report after the outbreak): black bars stack up near the Broad Street pump.",
        "credit": "John Snow (1854), Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg"
      }
    ],
    "summary": [
      "In late August 1854, dozens of people in London's Soho neighborhood suddenly fall violently ill and die within days.",
      "Most doctors blame 'miasma' (bad, smelly air), but Dr. John Snow suspects dirty drinking water because cholera attacks the stomach.",
      "Snow tracks deaths around the Broad Street pump and investigates two key clues: workers at the nearby Lion Brewery stay well because the brewery has its own private well (and they drink beer), while a widow miles away dies after having Broad Street water delivered by cart.",
      "On September 7, Snow presents his death tally to local officials, who remove the pump handle the next day—helping confirm the water link even as the outbreak was already tapering off as residents fled."
    ],
    "story": [
      "In late August of 1854, a sudden sickness hit a crowded part of London called Soho. People who woke up feeling fine were dangerously sick by afternoon, and within a few days more than a hundred neighbors on Broad Street alone had died.",
      "At the time, almost every doctor thought the disease, called cholera, spread through 'miasma'—foul, smelly air rising from garbage and dirty alleys. People closed their windows and held perfume-soaked cloths over their noses to keep the bad air out.",
      "A doctor named John Snow wasn't convinced. Cholera made people terribly sick in their stomachs rather than their lungs, which looked more like something people swallowed than something they breathed.",
      "In 1854, most homes didn't have running water inside. Neighbors walked out to shared iron hand-pumps on street corners with buckets and jugs. Snow went door to door asking where sick families got their water, tallying the deaths street by street.",
      "Nearly all the deaths clustered around one busy pump on Broad Street. Yet two clues made his case airtight.",
      "First, a large brewery right next to the pump had seventy workers, and none of them died. When Snow checked why, he found the brewery had its own private deep well on the property—and the workers drank beer brewed with boiled water rather than touching the street pump.",
      "Second, a widow who lived miles away in a clean, airy part of London came down with cholera and died even though nobody near her had it. Snow visited her family and learned she had once lived near Broad Street, loved the taste of that pump's water so much she had a cart driver bring big bottles of it to her house, and drank it right before getting sick.",
      "On September 7, Snow brought his tally of deaths to the local parish board and urged them to disable the pump. The next morning, workers removed the iron handle. The outbreak was already slowing down because so many terrified neighbors had fled the area, as Snow himself noted—and months later, he drew his famous bar-chart street map for his report, while digging beneath the street uncovered a leaking cesspit just three feet from the well."
    ]
  },
  {
    "id": "great-stink-london-sewers-1858",
    "title": "The Great Stink and London's Sewers",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 2,
    "connectsTo": [
      "london-cholera-1854",
      "great-fire-of-london-1666"
    ],
    "sources": [
      {
        "label": "UK Parliament — The Great Stink",
        "url": "https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/towns/tyburn-water/the-great-stink/"
      },
      {
        "label": "Wikipedia — Great Stink",
        "url": "https://en.wikipedia.org/wiki/Great_Stink"
      }
    ],
    "imageArticles": [
      "Great Stink"
    ],
    "images": [],
    "summary": [
      "A few years after the 1854 cholera outbreak, London's drains still poured raw waste straight into the River Thames.",
      "During a hot, dry summer in 1858, the stench in the river became so overwhelming that lawmakers inside Parliament could barely stand their rooms.",
      "Engineer Joseph Bazalgette built roughly 82 miles of large brick intercepting sewers along the river—linked to over a thousand miles of street sewers—to carry waste far downstream."
    ],
    "story": [
      "Even after the Broad Street pump handle came off, London still had a huge hidden problem: millions of people's toilets and drains emptied straight into the River Thames, which flowed right through the middle of the city.",
      "In the summer of 1858, the weather turned unusually hot and dry. The river water ran low and warm, and all that waste sitting in the sun began to rot and bubble.",
      "By June, the smell—soon called the Great Stink—grew so strong that people walked across bridges holding handkerchiefs over their faces, and members of Parliament inside the nearby building soaked their curtains in chloride of lime just to stand being in the room.",
      "Suddenly, cleaning up the waste wasn't just a health argument—it was an emergency right under the lawmakers' noses. They put engineer Joseph Bazalgette in charge of fixing it.",
      "Bazalgette designed a vast underground network: about 82 miles of wide brick main tunnels running alongside the riverbanks, connected to more than a thousand miles of smaller street sewers, catching the waste before it could enter the Thames and carrying it miles downstream.",
      "He even made the main tunnels wider than engineers thought necessary so London could grow without flooding the system again. Those Victorian brick sewers still carry much of London's waste today."
    ]
  },
  {
    "id": "magdeburg-hemispheres-1650s",
    "title": "The Magdeburg Hemispheres",
    "category": "Matter, forces, and energy",
    "playlistOrder": 3,
    "connectsTo": [
      "apollo-13-1970",
      "first-spacewalk-alexei-leonov-1965",
      "montgolfier-balloon-flights-1783"
    ],
    "sources": [
      {
        "label": "Wikipedia — Magdeburg hemispheres",
        "url": "https://en.wikipedia.org/wiki/Magdeburg_hemispheres"
      }
    ],
    "imageArticles": [
      "Magdeburg hemispheres"
    ],
    "images": [],
    "summary": [
      "In the 1650s, Otto von Guericke built an air pump and pumped the air out of two hollow metal half-spheres pressed together.",
      "With almost no air inside, the outside air pressed inward so hard that teams of horses pulling in opposite directions could not pull the halves apart.",
      "The demonstration showed that air has weight and pushes hard from every direction."
    ],
    "story": [
      "We walk around inside air all day without feeling it push us around, so it's easy to forget that air is made of real stuff with real weight.",
      "In the 1650s, a German inventor and mayor named Otto von Guericke built a machine to pump air out of containers—creating a space with almost no air inside, called a vacuum.",
      "To show what that meant, he joined two large hollow metal half-spheres together with a greased leather seal and used his pump to suck the air out from the inside.",
      "Nothing held the two metal bowls together with glue, bolts, or locks. Yet when teams of horses were hitched to rings on each half-sphere and whipped to pull in opposite directions, the halves stayed locked tight.",
      "Why? Because outside the metal ball, a tall column of air reaching high above Earth was pressing inward on every inch of the outside surface, while very little air was left inside to push back.",
      "As soon as Guericke opened a valve and let air rush back inside, the two halves came apart easily. He had proved that the invisible air around us presses with tremendous force."
    ]
  },
  {
    "id": "apollo-13-1970",
    "title": "Apollo 13",
    "category": "Space exploration",
    "playlistOrder": 4,
    "connectsTo": [
      "magdeburg-hemispheres-1650s",
      "priestley-lavoisier-and-oxygen",
      "apollo-11-first-moon-landing-1969",
      "velcro-george-de-mestral-1941"
    ],
    "sources": [
      {
        "label": "NASA — Apollo 13 Mission Overview",
        "url": "https://www.nasa.gov/mission/apollo-13/"
      },
      {
        "label": "Wikipedia — Apollo 13",
        "url": "https://en.wikipedia.org/wiki/Apollo_13"
      }
    ],
    "imageArticles": [
      "Apollo 13"
    ],
    "images": [],
    "summary": [
      "On the way to the Moon in April 1970, an oxygen tank inside the Apollo 13 spacecraft exploded.",
      "The crew moved into the smaller lunar lander to survive and needed a way to keep carbon dioxide from building up in the cabin air.",
      "Engineers on Earth figured out how to connect a square filter canister to a round opening using spare hoses, cardboard from flight manuals, plastic bags, and tape."
    ],
    "story": [
      "In April 1970, three astronauts—Jim Lovell, Jack Swigert, and Fred Haise—were flying toward the Moon aboard Apollo 13. More than two hundred thousand miles from home, a loud bang shook the spacecraft and warning lights lit up: an oxygen tank had ruptured.",
      "Without enough oxygen, power, or water in the main command ship, they couldn't land on the Moon. Their new mission was simply to get back to Earth alive.",
      "They climbed into the smaller lunar lander—built for two astronauts for a short Moon visit, not three men for a long cold trip home—and shut down most systems to save power.",
      "Then a quiet, deadly problem began rising: every breath the astronauts took added carbon dioxide to the cabin air. If too much built up, the air would become poisonous.",
      "The lunar lander had lithium hydroxide canisters that scrub carbon dioxide out of the air, but its supply was running out—and the extra canisters on board were square, while the lander's socket was round.",
      "Down in Mission Control in Houston, engineers dumped the exact same parts onto a table and raced against the clock. They designed a makeshift adapter using a plastic bag, a cut-up cover from a flight manual, a suit hose, and roll after roll of tape.",
      "They read the instructions step by step up to the crew, who taped the contraption together in zero gravity. The air scrubbers worked, and days later Apollo 13 splashed down safely in the Pacific Ocean."
    ]
  },
  {
    "id": "first-emperor-of-china",
    "title": "The First Emperor of China",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 5,
    "connectsTo": [
      "terracotta-army-1974",
      "last-emperor-of-china-puyi",
      "money-coins-and-paper-currency"
    ],
    "sources": [
      {
        "label": "Wikipedia — Qin Shi Huang",
        "url": "https://en.wikipedia.org/wiki/Qin_Shi_Huang"
      }
    ],
    "imageArticles": [
      "Qin Shi Huang"
    ],
    "images": [],
    "summary": [
      "After centuries of fighting among rival states, Ying Zheng conquered them all in 221 BC and took the title Qin Shi Huang, the First Emperor.",
      "To hold a huge land together, he standardized writing, coins, weights, and cart axle widths, and linked northern walls.",
      "While ruling, he also ordered a vast underground tomb complex built for himself."
    ],
    "story": [
      "For hundreds of years, different regions of China were ruled by rival lords who fought constant wars against one another. Each region often used different coins, different weights for measuring grain, and even slightly different written characters.",
      "In 221 BC, the ruler of the Qin state defeated the last of his rivals and united the lands under one rule. He declared himself Qin Shi Huang—meaning First Sovereign Emperor.",
      "Conquering the land was only half the job; keeping it together was another. His officials standardized the writing system across the empire, issued a single bronze coin, set uniform weights and measures, and even made cart axles the same width so wheels fit ruts on the roads.",
      "He also ordered armies and workers to link and strengthen defensive walls along the northern border against nomadic raiders.",
      "At the same time, hundreds of thousands of laborers worked on a giant underground tomb complex inside a man-made hill—complete with palaces, rivers of mercury described in ancient records, and a hidden army waiting below."
    ]
  },
  {
    "id": "terracotta-army-1974",
    "title": "The Terracotta Army",
    "category": "How we found the past",
    "playlistOrder": 6,
    "connectsTo": [
      "first-emperor-of-china"
    ],
    "sources": [
      {
        "label": "UNESCO World Heritage Centre — Mausoleum of the First Qin Emperor",
        "url": "https://whc.unesco.org/en/list/441/"
      },
      {
        "label": "Wikipedia — Terracotta Army",
        "url": "https://en.wikipedia.org/wiki/Terracotta_Army"
      }
    ],
    "imageArticles": [
      "Terracotta Army"
    ],
    "images": [],
    "summary": [
      "In 1974, farmers digging a well near Xi'an, China, struck hard clay fragments underground.",
      "Archaeologists uncovered massive underground pits filled with thousands of life-size terracotta soldiers, horses, and chariots.",
      "Each soldier had distinct facial features and hair styles, buried to guard the tomb of China's First Emperor."
    ],
    "story": [
      "In March 1974, a group of farmers in Shaanxi province in China were digging a well in a dry field to find water for their crops. Instead of hitting water, their shovels struck something hard and baked.",
      "When they dug further, they uncovered a life-size head and torso made of baked clay—terracotta.",
      "Archaeologists arrived and realized the farmers had stumbled onto the edge of a staggering underground army buried more than two thousand years earlier to guard the tomb of Qin Shi Huang, the First Emperor.",
      "Across huge underground vaults—some still filled with ash and timber beams from an ancient fire—teams have uncovered thousands of life-size warriors: archers kneeling with crossbows, armored infantry, officers, and clay horses pulling wooden chariots.",
      "What makes them extra striking is that they aren't identical cookie-cutter statues. Craftsmen shaped different hairstyles, armor patterns, and expressions, and painted them in bright colors before burying them—though much of the paint flaked off once exposed to air."
    ]
  },
  {
    "id": "columbus-size-of-the-world-1492",
    "title": "Columbus and the Size of the World",
    "category": "Voyages and maps",
    "playlistOrder": 7,
    "connectsTo": [
      "eratosthenes-measuring-earth",
      "vikings-in-america-lanse-aux-meadows",
      "magellan-voyage-1519",
      "zheng-he-treasure-fleets-1400s"
    ],
    "sources": [
      {
        "label": "Wikipedia — Voyages of Christopher Columbus",
        "url": "https://en.wikipedia.org/wiki/Voyages_of_Christopher_Columbus"
      }
    ],
    "imageArticles": [
      "Voyages of Christopher Columbus"
    ],
    "images": [],
    "summary": [
      "Educated people in 1492 already knew Earth was round, and ancient scholars like Eratosthenes had estimated its size fairly accurately.",
      "Christopher Columbus used much smaller estimates for Earth's size and larger estimates for Asia's width, convincing himself Japan and China lay only a short sail west across the Atlantic.",
      "His ships would have run out of food and water on an empty ocean if two whole continents—the Americas—had not been sitting in the way."
    ],
    "story": [
      "A popular myth says Christopher Columbus set out in 1492 to prove Earth was round while everyone else thought it was flat. In truth, sailors and scholars had known Earth was a sphere for nearly two thousand years.",
      "The real argument between Columbus and the royal advisors in Spain and Portugal was about how big Earth was.",
      "Centuries earlier, the Greek scholar Eratosthenes had measured shadows in Egypt and worked out Earth's circumference remarkably close to the real number. The scholars advising the monarchs knew Earth was huge—and warned Columbus that sailing west to Asia would take far longer than his wooden ships could carry food and fresh water.",
      "Columbus pieced together smaller distance numbers and assumed Asia stretched much farther east than it really did. By his math, Japan was only about three thousand miles west of Spain.",
      "In October 1492, after five weeks at sea, his crew spotted land right around the distance Columbus had predicted—and he insisted he had reached the edge of Asia. In reality, he had bumped into the Bahamas and the Americas, two vast continents nobody in Europe knew stood between Europe and Asia."
    ]
  },
  {
    "id": "magellan-voyage-1519",
    "title": "Magellan's Voyage Around the World",
    "category": "Voyages and maps",
    "playlistOrder": 8,
    "connectsTo": [
      "james-lind-scurvy-1747",
      "panama-canal-construction",
      "columbus-size-of-the-world-1492",
      "nellie-bly-72-day-race-1889",
      "calendar-and-missing-days-1582"
    ],
    "sources": [
      {
        "label": "Wikipedia — Magellan expedition",
        "url": "https://en.wikipedia.org/wiki/Magellan_expedition"
      }
    ],
    "imageArticles": [
      "Magellan expedition"
    ],
    "images": [],
    "summary": [
      "In 1519, Ferdinand Magellan led five ships and about 270 men west from Spain to find a sea route around South America to the Spice Islands.",
      "They found a treacherous strait at the tip of South America and crossed the vast Pacific Ocean—far wider than anyone had imagined.",
      "Magellan was killed in the Philippines, and only one ship, Victoria, with 18 survivors under Juan Sebastián Elcano returned to Spain in 1522—puzzled to find their logbook calendar was one day behind."
    ],
    "story": [
      "Once Europeans realized the Americas were a massive barrier blocking the way to Asia, explorers searched for a passage around them.",
      "In 1519, Portuguese navigator Ferdinand Magellan, sailing for the King of Spain, set out with five ships and about 270 men. He found a stormy, winding strait near the icy southern tip of South America—today called the Strait of Magellan—and emerged into an ocean so calm he named it the Pacific.",
      "Magellan expected Asia to lie just a few days or weeks across that water. Instead, the Pacific proved unimaginably vast. For more than three months the crew saw almost no land, running out of fresh food until they ate wormy biscuits and boiled leather.",
      "After reaching the Philippines, Magellan was killed in a local battle. Command of the last seaworthy ship, the Victoria, fell to Juan Sebastián Elcano, who steered west across the Indian Ocean and around Africa.",
      "In September 1522, three years after leaving, the battered Victoria limped back into Spain with just 18 starving survivors—the first people to sail all the way around Earth. When they checked the date ashore, they got one final surprise: their carefully kept ship's logbook was one full day behind Spain's calendar, because sailing west around the globe had cost them one sunrise."
    ]
  },
  {
    "id": "packet-switching-lo-message-1969",
    "title": "Packet Switching and the 1969 \"LO\" Message",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 9,
    "connectsTo": [
      "a-computer-in-every-home",
      "undersea-fiber-optic-cables",
      "how-ai-learns-pretraining-posttraining"
    ],
    "sources": [
      {
        "label": "UCLA — Birthplace of the Internet (October 29, 1969)",
        "url": "https://www.lk.cs.ucla.edu/internet_history.html"
      },
      {
        "label": "Wikipedia — ARPANET",
        "url": "https://en.wikipedia.org/wiki/ARPANET"
      },
      {
        "label": "Wikipedia — Packet switching",
        "url": "https://en.wikipedia.org/wiki/Packet_switching"
      }
    ],
    "imageArticles": [
      "ARPANET"
    ],
    "images": [],
    "summary": [
      "Early computer connections worked like a single telephone wire: if one link broke, the whole connection died.",
      "Engineers invented packet switching—chopping messages into tiny numbered packets that travel independently and reassemble at the destination.",
      "On October 29, 1969, UCLA tried to send LOGIN to Stanford over ARPANET; the system crashed after L and O, making 'LO' the internet's first message."
    ],
    "story": [
      "In the 1960s, if two computers wanted to share information, they usually needed one dedicated telephone line connecting them from end to end. If a storm knocked down one wire along the path, the entire link broke.",
      "Engineers Paul Baran in the United States and Donald Davies in Britain came up with a cleverer design called packet switching. Instead of sending a message in one long stream, the sending computer chops it into tiny pieces, wraps each piece in a digital envelope with a destination address and a sequence number, and sends them into a network of routers.",
      "Each packet can hop along whichever route is fastest or uncongested, and when all the packets reach the destination, the receiving computer puts them back in number order.",
      "On the night of October 29, 1969, UCLA student programmer Charley Kline sat down to test the first link of ARPANET—the ancestor of today's internet—connecting UCLA to a computer hundreds of miles north at Stanford Research Institute.",
      "Talking to a colleague at Stanford on a regular telephone headset, Kline typed the letter L and asked if they saw it. 'We see the L,' came the reply. He typed O. 'We see the O.' He typed G—and the Stanford computer crashed. The very first message ever sent across the future internet was simply 'LO.'"
    ]
  },
  {
    "id": "how-ai-learns-pretraining-posttraining",
    "title": "How AI Learns: Pretraining, Post-Training, and AlphaGo",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 10,
    "connectsTo": [
      "turing-and-enigma-code",
      "packet-switching-lo-message-1969"
    ],
    "sources": [
      {
        "label": "Google DeepMind — AlphaGo",
        "url": "https://deepmind.google/technologies/alphago/"
      },
      {
        "label": "Wikipedia — AlphaGo versus Lee Sedol",
        "url": "https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol"
      },
      {
        "label": "Wikipedia — Large language model",
        "url": "https://en.wikipedia.org/wiki/Large_language_model"
      }
    ],
    "imageArticles": [
      "Go (game)"
    ],
    "images": [],
    "summary": [
      "For decades, programmers tried to make computers smart by typing millions of rigid rules by hand, which failed on messy real-world tasks.",
      "In pretraining, a neural network reads billions of sentences from books and the web, playing 'guess the next word' trillions of times until patterns of language and facts emerge.",
      "In post-training, the AI enters practice environments ('gyms')—like AlphaGo playing millions of games of Go against itself before defeating world champion Lee Sedol—getting rewards for moves that work until it discovers new strategies."
    ],
    "story": [
      "For decades, programmers tried to teach computers to be smart by writing step-by-step instructions for every situation: if you see X, do Y. That worked great for calculators, but it fell apart when trying to get a computer to hold a conversation or recognize a dog in a photo—there are simply too many rules to write by hand.",
      "Modern artificial intelligence flips that approach upside down in two big stages.",
      "The first stage is called pretraining. Engineers build a giant digital network inspired loosely by brain connections and feed it billions of sentences from books, encyclopedias, and the internet. Over and over, the computer hides the next word in a sentence and tries to guess what comes next. At first it guesses complete nonsense, and each mistake nudges its internal numbers slightly. After trillions of guesses, patterns of grammar, facts, and reasoning emerge.",
      "Reading a whole library gives an AI broad knowledge, but knowing facts isn't the same as solving hard multi-step puzzles. That leads to the second stage: post-training.",
      "Here, engineers put the AI into practice environments—almost like digital gyms—where it tries tasks and gets a reward signal when it succeeds. A famous example happened in the ancient board game Go, which has more possible board positions than atoms in the universe. DeepMind's program AlphaGo studied human games first, then played millions of games against itself, learning from every win and loss.",
      "In 2016, AlphaGo faced world champion Lee Sedol and played 'Move 37'—a move so unusual that human commentators initially thought the computer had made a mistake, until they realized it had set up a winning trap dozens of moves later. Today's AI systems use that same two-step recipe: first read the library to learn the language, then practice in gyms to learn how to solve problems."
    ]
  },
  {
    "id": "cuban-missile-crisis-arkhipov-1962",
    "title": "The Cuban Missile Crisis and Vasili Arkhipov",
    "category": "War and its consequences",
    "playlistOrder": 11,
    "connectsTo": [
      "splitting-the-atom-meitner-frisch-1938",
      "berlin-airlift-1948-1949"
    ],
    "sources": [
      {
        "label": "National Security Archive — The Submarines of October",
        "url": "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB75/"
      },
      {
        "label": "Wikipedia — Cuban Missile Crisis",
        "url": "https://en.wikipedia.org/wiki/Cuban_Missile_Crisis"
      },
      {
        "label": "Wikipedia — Vasili Arkhipov",
        "url": "https://en.wikipedia.org/wiki/Vasili_Arkhipov"
      }
    ],
    "imageArticles": [
      "Cuban Missile Crisis"
    ],
    "images": [],
    "summary": [
      "In October 1962, the United States discovered Soviet nuclear missiles in Cuba, sparking a thirteen-day standoff.",
      "Near the U.S. naval blockade, American destroyers dropped practice depth charges to force a Soviet submarine, B-59, to surface.",
      "Trapped in suffocating heat without radio contact with Moscow, two senior officers wanted to fire a nuclear-tipped torpedo—but the third officer, Vasili Arkhipov, refused to agree, preventing a nuclear strike."
    ],
    "story": [
      "For thirteen days in October 1962, the United States and the Soviet Union stood closer to nuclear war than at any other time in history. American spy planes had photographed Soviet nuclear missile sites being built on the island of Cuba, just ninety miles from Florida, and President John F. Kennedy ordered a naval blockade around the island.",
      "One of the closest calls happened underwater, hidden from the news cameras. Four Soviet submarines had slipped toward Cuba, including submarine B-59, which carried a torpedo tipped with a nuclear warhead.",
      "On October 27, U.S. Navy ships spotted B-59 and began dropping small practice depth charges—loud underwater explosions meant to signal the submarine to come to the surface.",
      "Deep below, the Soviet crew had been cut off from radio news from Moscow for days. Inside the submarine, the air conditioning had failed, temperatures climbed past 110 degrees, and the crew barely had enough air to breathe. The captain feared World War III had already started above them and wanted to launch the nuclear torpedo.",
      "Usually, launching required agreement from the captain and the political officer. Because Vasili Arkhipov was the flotilla's chief of staff riding aboard B-59, all three men had to agree. Two said yes; Arkhipov said no, keeping calm and persuading the captain to surface and await orders from Moscow instead. That single refusal prevented a nuclear explosion that could have triggered all-out war."
    ]
  },
  {
    "id": "velcro-george-de-mestral-1941",
    "title": "Velcro",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 12,
    "connectsTo": [
      "apollo-13-1970"
    ],
    "sources": [
      {
        "label": "Wikipedia — Velcro",
        "url": "https://en.wikipedia.org/wiki/Velcro"
      }
    ],
    "imageArticles": [
      "Velcro"
    ],
    "images": [],
    "summary": [
      "In 1941, Swiss engineer George de Mestral went for a walk in the Alps with his dog and came home covered in sticky burdock burrs.",
      "Curious why they clung so tightly, he looked at a burr under a microscope and saw hundreds of tiny flexible hooks.",
      "He spent years developing a synthetic version with matching strips of tiny nylon hooks and soft loops, naming it Velcro."
    ],
    "story": [
      "One day in 1941, a Swiss electrical engineer named George de Mestral took his dog for a walk through the woods and meadows of the Jura Mountains.",
      "When they got home, both his wool pants and his dog's fur were covered in stubborn brown seed pods—burrs from the burdock plant. Most people would have grumbled, picked them off, and thrown them in the trash.",
      "De Mestral was curious. How could a tiny plant seed hold onto fur and fabric so tightly without any glue?",
      "He put one of the burrs under his microscope and saw the secret: the burr was covered in hundreds of tiny, springy hooks that caught inside the tiny loops of thread in his pants and the hairs of his dog's coat.",
      "He decided to copy nature's design. At first, weavers in France laughed at the idea, so he teamed up with a weaver to experiment—eventually discovering that nylon thread woven under heat formed tough, tiny hooks on one strip and soft loops on the other.",
      "He combined the French words velours (velvet) and crochet (hook) to name his invention Velcro—now used on everything from kids' shoes to astronaut gear inside spacecraft."
    ]
  },
  {
    "id": "semmelweis-handwashing-childbed-fever",
    "title": "Germ Theory and Ignaz Semmelweis",
    "category": "Medicine and public health",
    "playlistOrder": 13,
    "alreadyTold": true,
    "connectsTo": [
      "london-cholera-1854",
      "pasteur-rabies-joseph-meister-1885",
      "florence-nightingale-hospital-reform",
      "ether-day-1846"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ignaz Semmelweis",
        "url": "https://en.wikipedia.org/wiki/Ignaz_Semmelweis"
      }
    ],
    "imageArticles": [
      "Vienna General Hospital"
    ],
    "images": [],
    "summary": [
      "In the 1840s in Vienna, one maternity ward had a much higher death rate from childbed fever than a neighboring ward.",
      "Ignaz Semmelweis noticed doctors came straight from anatomy autopsies to examine mothers without washing their hands.",
      "After introducing handwashing with chlorinated lime solution, death rates dropped dramatically, though many doctors resisted the idea at first."
    ],
    "story": [
      "In the 1840s at a Vienna hospital, two maternity clinics stood side by side, yet one had a far higher death rate from childbed fever than the other. Doctors and midwives worked in the clinics, and mothers in the second ward—run by midwives—were much safer than those in the first ward, where doctors and medical students often came straight from dissecting bodies in the autopsy room.",
      "Ignaz Semmelweis tracked down the pattern and asked doctors to wash their hands and instruments in a chlorinated lime solution before examining mothers. Mortality plunged, proving cleanliness saved lives even before microscopes had identified the exact bacteria."
    ]
  },
  {
    "id": "pasteur-rabies-joseph-meister-1885",
    "title": "Pasteur and the Boy Bitten by a Dog",
    "category": "Medicine and public health",
    "playlistOrder": 14,
    "connectsTo": [
      "semmelweis-handwashing-childbed-fever",
      "smallpox-jenner-to-1977",
      "food-in-cans-appert-and-can-opener",
      "leeuwenhoek-microorganisms"
    ],
    "sources": [
      {
        "label": "Wikipedia — Louis Pasteur",
        "url": "https://en.wikipedia.org/wiki/Louis_Pasteur"
      },
      {
        "label": "Wikipedia — Rabies vaccine",
        "url": "https://en.wikipedia.org/wiki/Rabies_vaccine"
      }
    ],
    "imageArticles": [
      "Rabies vaccine"
    ],
    "images": [],
    "summary": [
      "Rabies is almost always fatal once symptoms begin, and Louis Pasteur had tested his rabies vaccine only on animals.",
      "In July 1885, nine-year-old Joseph Meister was severely bitten by a rabid dog in Alsace.",
      "Pasteur decided to give the boy a series of vaccine treatments, and Joseph survived—marking a major milestone for vaccines."
    ],
    "story": [
      "In July 1885, nine-year-old Joseph Meister was walking near his home in Alsace when a rabid dog attacked and bit him repeatedly. Untreated rabies was nearly a death sentence.",
      "Louis Pasteur had developed an experimental vaccine from weakened rabies virus in rabbits and tested it on dogs, but he was a chemist, not a licensed medical doctor, and had never treated a human patient. After consulting doctors, Pasteur gave Joseph a series of injections over ten days. The boy never developed rabies, turning a desperate gamble into a triumph for vaccination."
    ]
  },
  {
    "id": "james-lind-scurvy-1747",
    "title": "James Lind and Scurvy",
    "category": "Medicine and public health",
    "playlistOrder": 15,
    "connectsTo": [
      "magellan-voyage-1519",
      "captain-cook-transit-of-venus-and-tupaia"
    ],
    "sources": [
      {
        "label": "Wikipedia — James Lind",
        "url": "https://en.wikipedia.org/wiki/James_Lind"
      },
      {
        "label": "Wikipedia — Scurvy",
        "url": "https://en.wikipedia.org/wiki/Scurvy"
      }
    ],
    "imageArticles": [
      "James Lind"
    ],
    "images": [],
    "summary": [
      "On long sea voyages, scurvy weakened sailors with bleeding gums, exhaustion, and wounds that wouldn't heal.",
      "In 1747 aboard HMS Salisbury, ship's surgeon James Lind ran a side-by-side comparison of six different remedies on twelve sailors with scurvy.",
      "The two sailors given oranges and lemons recovered rapidly, though it took decades before vitamin C and fresh-produce rules became standard."
    ],
    "story": [
      "For centuries, scurvy killed more sailors on long voyages than shipwrecks or battles. After months without fresh food, sailors grew weak, their gums bled, and old scars could open up.",
      "In 1747, Scottish naval surgeon James Lind divided twelve sailors suffering from scurvy into six pairs and gave each pair a different daily supplement alongside the same base diet—cider, vinegar, seawater, a spicy paste, or two oranges and a lemon. The sailors eating citrus recovered quickly, showing how controlled comparisons could test a cure."
    ]
  },
  {
    "id": "smallpox-jenner-to-1977",
    "title": "Smallpox from Jenner to the Last Case",
    "category": "Medicine and public health",
    "playlistOrder": 16,
    "connectsTo": [
      "pasteur-rabies-joseph-meister-1885",
      "polio-vaccine-salk-1954",
      "tenochtitlan-and-cortes-1519-1521"
    ],
    "sources": [
      {
        "label": "Wikipedia — Edward Jenner",
        "url": "https://en.wikipedia.org/wiki/Edward_Jenner"
      },
      {
        "label": "Wikipedia — Eradication of smallpox",
        "url": "https://en.wikipedia.org/wiki/Eradication_of_smallpox"
      }
    ],
    "imageArticles": [
      "Edward Jenner"
    ],
    "images": [],
    "summary": [
      "In 1796, Edward Jenner tested whether cowpox protected against deadly smallpox by inoculating young James Phipps and later exposing him to smallpox.",
      "Vaccination spread globally, and a worldwide campaign used ring vaccination and tracking to stamp out wild smallpox.",
      "In October 1977, Ali Maow Maalin in Somalia became the last known person to catch smallpox naturally."
    ],
    "story": [
      "Smallpox once scarred or killed millions of people across the globe. In 1796, country doctor Edward Jenner tested a widely repeated observation that milkmaids who caught mild cowpox seemed spared from smallpox—inoculating eight-year-old James Phipps with cowpox matter and later testing protection against smallpox.",
      "Over the next two centuries, vaccination grew into a worldwide campaign. Health workers tracked outbreaks neighborhood by neighborhood, and in October 1977, Ali Maow Maalin in Somalia caught the last known natural case before the world declared smallpox wiped out."
    ]
  },
  {
    "id": "ether-day-1846",
    "title": "Ether Day",
    "category": "Medicine and public health",
    "playlistOrder": 17,
    "connectsTo": [
      "semmelweis-handwashing-childbed-fever"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ether Dome",
        "url": "https://en.wikipedia.org/wiki/Ether_Dome"
      },
      {
        "label": "Wikipedia — William T. G. Morton",
        "url": "https://en.wikipedia.org/wiki/William_T._G._Morton"
      }
    ],
    "imageArticles": [
      "Ether Dome"
    ],
    "images": [],
    "summary": [
      "Before anesthesia, patients undergoing surgery were wide awake and endured intense pain, often held down by assistants.",
      "On October 16, 1846, in Boston, dentist William T. G. Morton used inhaled sulfuric ether to put a patient to sleep during a neck tumor removal.",
      "Skeptical surgeons watched the patient feel no pain during the operation, transforming surgery."
    ],
    "story": [
      "Before the 1840s, surgery was fast and terrifying because patients were awake—relying on speed, liquor, or physical restraint while surgeons cut.",
      "On October 16, 1846, at Massachusetts General Hospital in Boston, dentist William T. G. Morton administered inhaled ether vapor from a glass flask to patient Edward Gilbert Abbott while surgeon John Collins Warren removed a vascular tumor from his neck. When Abbott woke without feeling the knife, surgeon John Collins Warren told the watching doctors, 'Gentlemen, this is no humbug,' launching modern anesthesia."
    ]
  },
  {
    "id": "florence-nightingale-hospital-reform",
    "title": "Florence Nightingale and Hospital Reform",
    "category": "Medicine and public health",
    "playlistOrder": 18,
    "connectsTo": [
      "semmelweis-handwashing-childbed-fever"
    ],
    "sources": [
      {
        "label": "Wikipedia — Florence Nightingale",
        "url": "https://en.wikipedia.org/wiki/Florence_Nightingale"
      }
    ],
    "imageArticles": [
      "Selimiye Barracks"
    ],
    "images": [],
    "summary": [
      "During the Crimean War in 1854, Florence Nightingale and her nurses arrived at the overcrowded military hospital at Scutari.",
      "Filthy conditions, poor sanitation, and bad ventilation fueled deadly diseases like typhus and cholera.",
      "Nightingale used clear data and polar-area ('coxcomb') diagrams to show that preventable disease killed far more soldiers than battlefield wounds."
    ],
    "story": [
      "When Florence Nightingale arrived at the British military hospital in Scutari during the Crimean War in 1854, wounded and sick soldiers lay in crowded, filthy wards plagued by rats, poor plumbing, and rampant infection.",
      "Nightingale worked to improve hygiene, nutrition, and nursing organization, and afterward she turned hospital records into vivid 'coxcomb' charts. Those diagrams made it unmistakable that unsanitary hospital conditions were killing far more troops than enemy fire."
    ]
  },
  {
    "id": "discovery-of-insulin-1921-1922",
    "title": "The Discovery of Insulin",
    "category": "Medicine and public health",
    "playlistOrder": 19,
    "connectsTo": [
      "penicillin-fleming-and-oxford"
    ],
    "sources": [
      {
        "label": "Wikipedia — Frederick Banting",
        "url": "https://en.wikipedia.org/wiki/Frederick_Banting"
      },
      {
        "label": "Wikipedia — Insulin (medication)",
        "url": "https://en.wikipedia.org/wiki/Insulin_(medication)"
      }
    ],
    "imageArticles": [
      "Insulin (medication)"
    ],
    "images": [],
    "summary": [
      "Type 1 diabetes was once a swift, fatal condition because bodies lacked insulin to move sugar from blood into cells.",
      "In 1921–1922 in Toronto, Frederick Banting, Charles Best, James Collip, and J. J. R. Macleod isolated usable pancreatic extract.",
      "After a first crude injection caused an allergic reaction in 14-year-old Leonard Thompson, a purer batch saved his life."
    ],
    "story": [
      "Before the 1920s, a diagnosis of severe diabetes meant a strict starvation diet and usually a short life, because the body couldn't process sugar properly without insulin.",
      "In Toronto in 1921 and early 1922, researchers Frederick Banting, Charles Best, James Collip, and J. J. R. Macleod worked to extract insulin from the pancreas. Fourteen-year-old Leonard Thompson became the first human patient treated; a first rough extract caused a reaction, but a purer preparation twelve days later brought his blood sugar down and gave people with diabetes a future."
    ]
  },
  {
    "id": "nome-serum-run-1925",
    "title": "The 1925 Nome Serum Run",
    "category": "Medicine and public health",
    "playlistOrder": 20,
    "connectsTo": [
      "race-to-the-south-pole-amundsen-scott"
    ],
    "sources": [
      {
        "label": "Wikipedia — 1925 serum run to Nome",
        "url": "https://en.wikipedia.org/wiki/1925_serum_run_to_Nome"
      }
    ],
    "imageArticles": [
      "1925 serum run to Nome"
    ],
    "images": [],
    "summary": [
      "In January 1925, a diphtheria outbreak threatened the isolated town of Nome, Alaska, where existing antitoxin had expired.",
      "Because planes were grounded by extreme winter weather, a relay of twenty mushers and about 150 sled dogs carried fresh serum over 674 miles from Nenana to Nome.",
      "Togo led a grueling stretch across dangerous ice, and Balto led the final leg into Nome through a blizzard."
    ],
    "story": [
      "In January 1925, diphtheria broke out in Nome, Alaska, an isolated gold-rush town cut off by frozen seas and subzero blizzards, with its supply of antitoxin serum nearly gone.",
      "With airplanes unsafe in the freezing fog and gale winds, officials organized a dog-sled relay from the railhead in Nenana, 674 miles away. Twenty mushers and roughly 150 dogs braved whiteouts and cracking sea ice in less than six days—including veteran lead dog Togo on a punishing stretch and Balto guiding the final team into Nome."
    ]
  },
  {
    "id": "penicillin-fleming-and-oxford",
    "title": "Discovery and Development of Penicillin",
    "category": "Medicine and public health",
    "playlistOrder": 21,
    "alreadyTold": true,
    "connectsTo": [
      "leeuwenhoek-microorganisms",
      "discovery-of-insulin-1921-1922"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of penicillin",
        "url": "https://en.wikipedia.org/wiki/History_of_penicillin"
      }
    ],
    "imageArticles": [
      "History of penicillin"
    ],
    "images": [],
    "summary": [
      "In 1928, Alexander Fleming noticed mold contaminating a Petri dish had killed surrounding Staphylococcus bacteria.",
      "Fleming identified penicillin, but isolating and producing enough of the unstable drug for patients proved difficult.",
      "Around 1940, Howard Florey, Ernst Chain, and their Oxford team developed methods to purify and mass-produce penicillin into a life-saving antibiotic."
    ],
    "story": [
      "In 1928, bacteriologist Alexander Fleming returned to his lab at St. Mary's Hospital in London and noticed a patch of Penicillium mold growing on a culture dish of Staphylococcus bacteria—with a clear ring around the mold where bacteria had been destroyed.",
      "Fleming named the active substance penicillin, though purifying it was tricky. Years later, Howard Florey, Ernst Chain, and colleagues at Oxford figured out how to extract and scale up penicillin, turning it into the first mass-produced antibiotic."
    ]
  },
  {
    "id": "polio-vaccine-salk-1954",
    "title": "The Polio Vaccine",
    "category": "Medicine and public health",
    "playlistOrder": 22,
    "connectsTo": [
      "smallpox-jenner-to-1977"
    ],
    "sources": [
      {
        "label": "Wikipedia — Polio vaccine",
        "url": "https://en.wikipedia.org/wiki/Polio_vaccine"
      },
      {
        "label": "Wikipedia — Jonas Salk",
        "url": "https://en.wikipedia.org/wiki/Jonas_Salk"
      }
    ],
    "imageArticles": [
      "Polio vaccine"
    ],
    "images": [],
    "summary": [
      "Polio outbreaks each summer frightened parents because the virus could cause paralysis or breathing failure in children.",
      "Jonas Salk developed an inactivated ('killed') polio vaccine, which was tested in 1954 in a massive trial involving about 1.8 million 'Polio Pioneers.'",
      "Announced safe and effective in 1955, Salk chose not to patent the vaccine so it could spread widely."
    ],
    "story": [
      "Through the 1940s and early 1950s, summer polio outbreaks closed pools and camps as parents worried about muscle paralysis and iron lungs.",
      "Jonas Salk developed an inactivated vaccine using polio virus killed with formaldehyde. In 1954, roughly 1.8 million schoolchildren—dubbed 'Polio Pioneers'—took part in a huge field trial, and in April 1955 results showed the vaccine worked. Asked who owned the patent, Salk famously remarked that it belonged to the people, helping speed global distribution."
    ]
  },
  {
    "id": "eratosthenes-measuring-earth",
    "title": "Measuring the Size of Earth",
    "category": "Sky and Earth",
    "playlistOrder": 23,
    "alreadyTold": true,
    "connectsTo": [
      "columbus-size-of-the-world-1492",
      "the-metre-french-revolution-measurement"
    ],
    "sources": [
      {
        "label": "Wikipedia — Eratosthenes",
        "url": "https://en.wikipedia.org/wiki/Eratosthenes"
      }
    ],
    "imageArticles": [
      "Eratosthenes"
    ],
    "images": [],
    "summary": [
      "Around 240 BC, Eratosthenes heard that at noon on the summer solstice in Syene, sunlight shone straight down a deep well.",
      "At the exact same time in Alexandria to the north, a vertical stick cast a shadow of about one-fiftieth of a full circle.",
      "Using geometry and the estimated distance between the two cities, he calculated Earth's circumference."
    ],
    "story": [
      "More than two thousand years ago in Egypt, Greek scholar Eratosthenes compared shadows at noon on the summer solstice in two cities—Syene (near modern Aswan) and Alexandria farther north.",
      "In Syene, the Sun stood nearly overhead, lighting the bottom of a deep well, while in Alexandria a vertical post cast a shadow at an angle of about 7.2 degrees—roughly one-fiftieth of a 360-degree circle. Multiplying the north-south distance between the cities by fifty gave a remarkably close estimate of how far it is around the entire planet."
    ]
  },
  {
    "id": "copernicus-tycho-and-kepler",
    "title": "Copernicus, Tycho, and Kepler",
    "category": "Sky and Earth",
    "playlistOrder": 24,
    "connectsTo": [
      "galileo-moons-of-jupiter-1610",
      "newton-gravity-apple-and-moon"
    ],
    "sources": [
      {
        "label": "Wikipedia — Copernican heliocentrism",
        "url": "https://en.wikipedia.org/wiki/Copernican_heliocentrism"
      },
      {
        "label": "Wikipedia — Kepler's laws of planetary motion",
        "url": "https://en.wikipedia.org/wiki/Kepler's_laws_of_planetary_motion"
      }
    ],
    "imageArticles": [
      "Copernican heliocentrism"
    ],
    "images": [],
    "summary": [
      "Nicolaus Copernicus proposed a Sun-centered model of the solar system in 1543.",
      "Tycho Brahe spent decades making precise naked-eye measurements of planetary positions without a telescope.",
      "Johannes Kepler used Tycho's data on Mars to discover that planets move in ellipses (stretched circles) rather than perfect circles."
    ],
    "story": [
      "For centuries, most astronomers placed Earth at the center of the heavens with planets moving in circles and smaller loops. In 1543, Nicolaus Copernicus published a model putting the Sun near the center instead.",
      "Decades later, Tycho Brahe built huge sighting instruments and recorded years of careful measurements of the stars and planets before telescopes were used in astronomy. After Tycho's death, Johannes Kepler studied his Mars data and realized planetary orbits aren't circles at all—they are ellipses, with the Sun at one focus."
    ]
  },
  {
    "id": "galileo-moons-of-jupiter-1610",
    "title": "Galileo's Observations of Jupiter",
    "category": "Sky and Earth",
    "playlistOrder": 25,
    "connectsTo": [
      "copernicus-tycho-and-kepler",
      "speed-of-light-ole-romer-1676",
      "galileo-falling-objects-apollo-15"
    ],
    "sources": [
      {
        "label": "Wikipedia — Galilean moons",
        "url": "https://en.wikipedia.org/wiki/Galilean_moons"
      }
    ],
    "imageArticles": [
      "Galilean moons"
    ],
    "images": [],
    "summary": [
      "In early 1610, Galileo Galilei pointed a refracting telescope at Jupiter and saw 'three little stars' lined up near it.",
      "Night after night, those points of light shifted positions and sometimes disappeared behind or in front of Jupiter.",
      "Galileo realized they were moons orbiting Jupiter—showing not everything in the sky orbited Earth."
    ],
    "story": [
      "When Galileo Galilei turned an improved telescope toward Jupiter in January 1610, he spotted three small, bright points of light lined up near the planet, and a few nights later he spotted a fourth.",
      "Watching night after night, he saw them move back and forth and vanish when passing behind Jupiter or into its shadow. They weren't distant fixed stars—they were moons circling Jupiter, proving there were centers of motion in the universe other than Earth."
    ]
  },
  {
    "id": "halleys-comet-prediction",
    "title": "Halley's Comet",
    "category": "Sky and Earth",
    "playlistOrder": 26,
    "connectsTo": [
      "newton-gravity-apple-and-moon",
      "rosetta-and-philae-comet-landing-2014"
    ],
    "sources": [
      {
        "label": "Wikipedia — Halley's Comet",
        "url": "https://en.wikipedia.org/wiki/Halley's_Comet"
      }
    ],
    "imageArticles": [
      "Halley's Comet"
    ],
    "images": [],
    "summary": [
      "Edmond Halley compared orbits of bright comets seen in 1531, 1607, and 1682 and noticed they looked like the same object returning.",
      "Using Isaac Newton's laws of gravity, Halley predicted the comet would return around late 1758.",
      "It reappeared as predicted—sixteen years after Halley had died—and was named after him."
    ],
    "story": [
      "For most of history, comets seemed like sudden, unpredictable visitors streaking across the sky. In the early 1700s, astronomer Edmond Halley studied records of comets from 1531, 1607, and 1682 and noticed their paths matched.",
      "Applying Isaac Newton's new laws of motion and gravity, Halley calculated that a single comet was looping around the Sun every 75 to 76 years and predicted it would return in late 1758. Astronomers spotted it on schedule in December 1758—sixteen years after Halley's death."
    ]
  },
  {
    "id": "discovery-of-neptune-1846",
    "title": "Discovery of Neptune",
    "category": "Sky and Earth",
    "playlistOrder": 27,
    "connectsTo": [
      "pluto-discovery-and-flyby",
      "voyager-missions-grand-tour"
    ],
    "sources": [
      {
        "label": "Wikipedia — Discovery of Neptune",
        "url": "https://en.wikipedia.org/wiki/Discovery_of_Neptune"
      }
    ],
    "imageArticles": [
      "Neptune"
    ],
    "images": [],
    "summary": [
      "After Uranus was discovered in 1781, astronomers noticed its observed path kept drifting slightly from gravity predictions.",
      "Urbain Le Verrier (and independently John Couch Adams) calculated where an unseen outer planet must be pulling on Uranus.",
      "In September 1846, Johann Galle and Heinrich d'Arrest pointed a telescope at the predicted spot in Berlin and found Neptune."
    ],
    "story": [
      "Even after William Herschel discovered Uranus in 1781, the seventh planet didn't quite follow the path astronomers calculated from the Sun and known planets alone.",
      "French mathematician Urbain Le Verrier (working independently of Britain's John Couch Adams) did grueling calculations to figure out where a hidden eighth planet must be tugging on Uranus. He sent the coordinates to Berlin Observatory, where Johann Galle and Heinrich d'Arrest looked at that patch of sky in September 1846 and spotted Neptune right near the predicted spot."
    ]
  },
  {
    "id": "pluto-discovery-and-flyby",
    "title": "Pluto",
    "category": "Sky and Earth",
    "playlistOrder": 28,
    "connectsTo": [
      "discovery-of-neptune-1846"
    ],
    "sources": [
      {
        "label": "Wikipedia — Pluto",
        "url": "https://en.wikipedia.org/wiki/Pluto"
      }
    ],
    "imageArticles": [
      "Pluto"
    ],
    "images": [],
    "summary": [
      "In 1930, Clyde Tombaugh discovered Pluto at Lowell Observatory by blinking photographic plates taken days apart.",
      "Eleven-year-old Venetia Burney in Oxford suggested the name Pluto, after the Roman god of the underworld.",
      "In 2006 astronomers reclassified Pluto as a dwarf planet, and NASA's New Horizons flew past it in 2015."
    ],
    "story": [
      "Searching for a 'Planet X' beyond Neptune, 24-year-old astronomer Clyde Tombaugh at Lowell Observatory in Arizona compared pairs of sky photographs taken a few days apart in 1930, looking for a tiny dot that shifted against the background stars.",
      "He found Pluto, and eleven-year-old schoolgirl Venetia Burney suggested naming it after the god of the underworld. Decades later, after finding many icy bodies in the outer Kuiper Belt, astronomers classified Pluto as a dwarf planet in 2006—just before New Horizons revealed its icy mountains and heart-shaped glacier in 2015."
    ]
  },
  {
    "id": "eddington-1919-eclipse-einstein",
    "title": "The 1919 Eclipse",
    "category": "Sky and Earth",
    "playlistOrder": 29,
    "connectsTo": [
      "newton-gravity-apple-and-moon",
      "gps-and-einsteins-clocks"
    ],
    "sources": [
      {
        "label": "Wikipedia — Eddington experiment",
        "url": "https://en.wikipedia.org/wiki/Eddington_experiment"
      }
    ],
    "imageArticles": [
      "Eddington experiment"
    ],
    "images": [],
    "summary": [
      "Albert Einstein's general theory of relativity predicted that mass curves spacetime and bends light passing near the Sun.",
      "Normally the Sun's glare hides nearby stars, so astronomers waited for a total solar eclipse on May 29, 1919.",
      "Expeditions led by Arthur Eddington and Andrew Crommelin measured star shifts during the eclipse, making Einstein world-famous."
    ],
    "story": [
      "Albert Einstein's general theory of relativity predicted something surprising: massive objects warp space and time, so light from a distant star passing close to the Sun should bend slightly.",
      "You can't easily see faint stars next to the blinding Sun on a normal day, so astronomers planned to measure stars during the total solar eclipse of May 29, 1919. Arthur Eddington's team on Príncipe and Andrew Crommelin's team in Brazil photographed the darkened sky, finding shifts matching Einstein's prediction and turning him into a household name."
    ]
  },
  {
    "id": "plate-tectonics-wegener-tharp",
    "title": "Discovery of Plate Tectonics",
    "category": "Sky and Earth",
    "playlistOrder": 30,
    "connectsTo": [
      "mount-st-helens-eruption-1980",
      "san-francisco-earthquake-1906",
      "tilly-smith-2004-tsunami"
    ],
    "sources": [
      {
        "label": "Wikipedia — Plate tectonics",
        "url": "https://en.wikipedia.org/wiki/Plate_tectonics"
      },
      {
        "label": "Wikipedia — Marie Tharp",
        "url": "https://en.wikipedia.org/wiki/Marie_Tharp"
      }
    ],
    "imageArticles": [
      "Plate tectonics"
    ],
    "images": [],
    "summary": [
      "In 1912, Alfred Wegener proposed 'continental drift,' pointing to matching coastlines, fossils, and rock layers across oceans.",
      "Many geologists doubted the idea at first because Wegener couldn't show what moved whole continents.",
      "Mid-20th-century seafloor mapping—including Marie Tharp's ocean-floor maps—and magnetic stripes along ridges revealed seafloor spreading and tectonic plates."
    ],
    "story": [
      "Look at a world map and the eastern edge of South America seems to fit toward western Africa like a puzzle piece. In 1912, Alfred Wegener argued that continents once formed a single supercontinent (Pangaea) before drifting apart, backing it up with matching fossils and rock belts.",
      "Many scientists pushed back until mid-century ocean exploration—including Marie Tharp's detailed maps of underwater mountain ranges and discovery of symmetrical magnetic stripes in ocean rock—showed new crust forming at mid-ocean ridges and moving tectonic plates across Earth."
    ]
  },
  {
    "id": "age-of-earth-clair-patterson-lead",
    "title": "The Age of Earth and the Lead in Gasoline",
    "category": "Sky and Earth",
    "playlistOrder": 31,
    "connectsTo": [
      "discovery-of-radioactivity-becquerel-curies"
    ],
    "sources": [
      {
        "label": "Wikipedia — Clair Cameron Patterson",
        "url": "https://en.wikipedia.org/wiki/Clair_Cameron_Patterson"
      },
      {
        "label": "Wikipedia — Age of Earth",
        "url": "https://en.wikipedia.org/wiki/Age_of_Earth"
      }
    ],
    "imageArticles": [
      "Canyon Diablo (meteorite)"
    ],
    "images": [],
    "summary": [
      "In the 1950s, geochemist Clair Patterson used uranium-lead dating on meteorites to determine Earth's age at about 4.55 billion years.",
      "Tiny amounts of everyday lead kept contaminating his lab samples and messing up his measurements.",
      "Tracing that contamination led Patterson to expose how tetraethyllead in gasoline was spreading lead across the atmosphere, ice sheets, and people."
    ],
    "story": [
      "In the early 1950s, geochemist Clair Patterson set out to measure the true age of Earth using ratios of uranium and lead in ancient meteorites—which formed at the same time as the solar system and hadn't been remelted like surface rocks.",
      "His biggest headache wasn't the math; it was stray lead dust everywhere in his lab and air. After building an ultra-clean lab and finding Earth's age is about 4.55 billion years, Patterson turned his attention to the lead pollution itself, helping push for the removal of lead from gasoline."
    ]
  },
  {
    "id": "chicxulub-impact-iridium-crater",
    "title": "Discovery of the Chicxulub Impact",
    "category": "Sky and Earth",
    "playlistOrder": 32,
    "connectsTo": [
      "the-bone-wars-cope-and-marsh",
      "rediscovery-of-the-coelacanth-1938"
    ],
    "sources": [
      {
        "label": "Wikipedia — Chicxulub crater",
        "url": "https://en.wikipedia.org/wiki/Chicxulub_crater"
      },
      {
        "label": "Wikipedia — Alvarez hypothesis",
        "url": "https://en.wikipedia.org/wiki/Alvarez_hypothesis"
      }
    ],
    "imageArticles": [
      "Chicxulub crater"
    ],
    "images": [],
    "summary": [
      "Geologists found a thin clay layer at the end of the Cretaceous period (66 million years ago) packed with iridium, an element rare in Earth's crust but common in asteroids.",
      "Luis and Walter Alvarez and colleagues proposed a giant asteroid impact caused global disruption tied to the non-avian dinosaur extinction.",
      "Researchers later identified the massive Chicxulub impact crater buried partly under Mexico's Yucatán Peninsula."
    ],
    "story": [
      "High up in rock cliffs around the world, geologists noticed a thin boundary line separating rock layers from the age of dinosaurs from younger layers above it.",
      "In 1980, Luis and Walter Alvarez and their team found unusually high levels of iridium—rare on Earth's surface but found in meteorites—right at that boundary, arguing a huge asteroid strike had thrown dust and debris worldwide. Years of geological and gravity clues pointed to the Chicxulub crater, over a hundred miles wide, centered near Mexico's Yucatán Peninsula."
    ]
  },
  {
    "id": "archimedes-crown-buoyancy",
    "title": "Archimedes and the Crown",
    "category": "Matter, forces, and energy",
    "playlistOrder": 33,
    "connectsTo": [
      "sinking-and-recovery-of-the-vasa"
    ],
    "sources": [
      {
        "label": "Wikipedia — Archimedes' principle",
        "url": "https://en.wikipedia.org/wiki/Archimedes'_principle"
      },
      {
        "label": "Wikipedia — Eureka (word)",
        "url": "https://en.wikipedia.org/wiki/Eureka_(word)"
      }
    ],
    "imageArticles": [
      "Archimedes' principle"
    ],
    "images": [],
    "summary": [
      "A ruler suspected a craftsman had mixed cheaper silver into a crown meant to be pure gold without damaging it.",
      "Archimedes realized an object displaces a volume of water equal to its own volume, letting you compare density (mass per volume).",
      "The famous 'Eureka!' bath story is a later legend, while the buoyancy and displacement principles are real physics."
    ],
    "story": [
      "According to ancient accounts, King Hiero II of Syracuse suspected a goldsmith had kept some gold and substituted silver in a crown—and asked Archimedes to check without melting the crown down.",
      "A later story says Archimedes hit on the answer while stepping into a bath and shouted 'Eureka!' Whatever the exact moment, comparing equal weights of pure gold and silver in water reveals a difference because silver is less dense and takes up more space for the same weight."
    ]
  },
  {
    "id": "galileo-falling-objects-apollo-15",
    "title": "Galileo and Falling Objects",
    "category": "Matter, forces, and energy",
    "playlistOrder": 34,
    "connectsTo": [
      "galileo-moons-of-jupiter-1610",
      "apollo-11-first-moon-landing-1969"
    ],
    "sources": [
      {
        "label": "Wikipedia — Galileo's Leaning Tower of Pisa experiment",
        "url": "https://en.wikipedia.org/wiki/Galileo's_Leaning_Tower_of_Pisa_experiment"
      }
    ],
    "imageArticles": [
      "Galileo's Leaning Tower of Pisa experiment"
    ],
    "images": [],
    "summary": [
      "Aristotle's physics was widely read as saying heavier objects fall faster than lighter ones.",
      "Galileo reasoned through thought experiments and incline tests that in the absence of air resistance, falling bodies accelerate equally regardless of mass.",
      "In 1971 on the airless Moon, Apollo 15 astronaut David Scott dropped a hammer and a falcon feather together, and both hit the ground at the same time."
    ],
    "story": [
      "If you drop a bowling ball and a sheet of paper on Earth, the bowling ball hits first—so for a long time people assumed heavier things naturally fall faster.",
      "Galileo argued that air resistance slows lighter or flatter objects down, and that without air, gravity pulls everything with the same acceleration. Three centuries later, in 1971 on the nearly airless Moon, Apollo 15 astronaut David Scott held up a geological hammer and a feather and dropped them together—and they landed side by side."
    ]
  },
  {
    "id": "newton-gravity-apple-and-moon",
    "title": "Newton and Gravity",
    "category": "Matter, forces, and energy",
    "playlistOrder": 35,
    "connectsTo": [
      "copernicus-tycho-and-kepler",
      "halleys-comet-prediction",
      "eddington-1919-eclipse-einstein"
    ],
    "sources": [
      {
        "label": "Wikipedia — Newton's law of universal gravitation",
        "url": "https://en.wikipedia.org/wiki/Newton's_law_of_universal_gravitation"
      },
      {
        "label": "Wikipedia — Woolsthorpe Manor",
        "url": "https://en.wikipedia.org/wiki/Woolsthorpe_Manor"
      }
    ],
    "imageArticles": [
      "Woolsthorpe Manor"
    ],
    "images": [],
    "summary": [
      "When plague hit England in 1665–1666, Cambridge University closed and Isaac Newton spent time at his family home in Woolsthorpe.",
      "Newton thought about gravity pulling a falling apple straight down and asked if that same pull keeps the Moon curving around Earth.",
      "He later formulated universal gravitation and the laws of motion in his 1687 Principia."
    ],
    "story": [
      "In 1665 and 1666, outbreaks of plague shut down classes in Cambridge, and young Isaac Newton spent extended stretches back at Woolsthorpe Manor in Lincolnshire.",
      "There he worked on early ideas in math, optics, and mechanics, asking a bold question: if gravity pulls an apple down toward Earth, could that same invisible pull reach all the way to the Moon and bend its straight-line motion into an orbit? He later proved how universal gravity ties falling apples and orbiting worlds to the same rule."
    ]
  },
  {
    "id": "speed-of-light-ole-romer-1676",
    "title": "The Speed of Light",
    "category": "Matter, forces, and energy",
    "playlistOrder": 36,
    "connectsTo": [
      "galileo-moons-of-jupiter-1610"
    ],
    "sources": [
      {
        "label": "Wikipedia — Rømer's determination of the speed of light",
        "url": "https://en.wikipedia.org/wiki/R%C3%B8mer's_determination_of_the_speed_of_light"
      }
    ],
    "imageArticles": [
      "Rømer's determination of the speed of light"
    ],
    "images": [],
    "summary": [
      "Many thinkers once wondered whether light traveled instantaneously across space or took time.",
      "In the 1670s, Danish astronomer Ole Rømer timed eclipses of Jupiter's moon Io as Earth moved closer to and farther from Jupiter.",
      "When Earth was on the far side of its orbit from Jupiter, eclipses arrived noticeably late—showing light has a finite speed."
    ],
    "story": [
      "For a long time, people debated whether light crossed space instantaneously or moved at a measurable speed.",
      "In the 1670s, while working at the Paris Observatory, astronomer Ole Rømer carefully timed when Jupiter's moon Io passed into Jupiter's shadow. He noticed that when Earth's orbit carried it farther away from Jupiter, the eclipses seemed to happen several minutes later than expected—because the light carrying that news had a longer trip across space to reach Earth."
    ]
  },
  {
    "id": "franklin-kite-and-lightning-rod",
    "title": "Franklin's Kite and the Lightning Rod",
    "category": "Matter, forces, and energy",
    "playlistOrder": 37,
    "connectsTo": [
      "galvani-frog-legs-volta-battery",
      "american-independence-and-statue-of-liberty"
    ],
    "sources": [
      {
        "label": "Wikipedia — Kite experiment",
        "url": "https://en.wikipedia.org/wiki/Kite_experiment"
      },
      {
        "label": "Wikipedia — Lightning rod",
        "url": "https://en.wikipedia.org/wiki/Lightning_rod"
      }
    ],
    "imageArticles": [
      "Kite experiment"
    ],
    "images": [],
    "summary": [
      "Eighteenth-century scientists knew about static electricity from lab machines, while lightning in storms was still a mystery.",
      "Benjamin Franklin proposed tests showing storm clouds carry electrical charge—famously tied to a kite experiment—and invented the pointed lightning rod.",
      "Lightning rods gave electricity a safe path to the ground, protecting buildings from catching fire."
    ],
    "story": [
      "In the 1700s, lightning bolts crashing out of thunderclouds looked like a wrathful force of nature completely separate from the tiny sparks people made with static-electricity machines in laboratories.",
      "Benjamin Franklin argued they were the same kind of electrical charge and proposed ways to test it during storms, alongside inventing the lightning rod. By connecting a metal rod on a roof down into moist earth, a strike could travel safely through the conductor instead of blasting through wooden beams and starting a fire."
    ]
  },
  {
    "id": "priestley-lavoisier-and-oxygen",
    "title": "Priestley, Lavoisier, and Oxygen",
    "category": "Matter, forces, and energy",
    "playlistOrder": 38,
    "connectsTo": [
      "apollo-13-1970",
      "french-revolution-1789-to-napoleon"
    ],
    "sources": [
      {
        "label": "Wikipedia — Joseph Priestley",
        "url": "https://en.wikipedia.org/wiki/Joseph_Priestley"
      },
      {
        "label": "Wikipedia — Antoine Lavoisier",
        "url": "https://en.wikipedia.org/wiki/Antoine_Lavoisier"
      }
    ],
    "imageArticles": [
      "Joseph Priestley"
    ],
    "images": [],
    "summary": [
      "In the 1770s, Joseph Priestley heated mercury calx with a burning lens and collected a gas in which a candle burned brightly and a mouse stayed lively longer.",
      "Priestley described the gas in terms of 'dephlogisticated air,' while Antoine Lavoisier repeated the experiments and showed combustion involves combining with a specific gas he named oxygen.",
      "Together their experiments helped overturn the old phlogiston theory and reveal the makeup of air."
    ],
    "story": [
      "In 1774, chemist Joseph Priestley focused sunlight through a large lens onto reddish mercury calx inside a glass vessel and released a gas that made a candle flame blaze up and kept a mouse active longer than ordinary air.",
      "Priestley explained it using the older 'phlogiston' idea of air, while French chemist Antoine Lavoisier examined the weight changes when metals burned and air was absorbed. Lavoisier proved burning and breathing involve a specific gas—which he named oxygen—helping launch modern chemistry."
    ]
  },
  {
    "id": "galvani-frog-legs-volta-battery",
    "title": "Frog Legs and the First Battery",
    "category": "Matter, forces, and energy",
    "playlistOrder": 39,
    "connectsTo": [
      "franklin-kite-and-lightning-rod",
      "michael-faraday-electromagnetic-induction-1831"
    ],
    "sources": [
      {
        "label": "Wikipedia — Luigi Galvani",
        "url": "https://en.wikipedia.org/wiki/Luigi_Galvani"
      },
      {
        "label": "Wikipedia — Voltaic pile",
        "url": "https://en.wikipedia.org/wiki/Voltaic_pile"
      }
    ],
    "imageArticles": [
      "Voltaic pile"
    ],
    "images": [],
    "summary": [
      "In the 1780s, Luigi Galvani saw dissected frog legs twitch when touched with two different metals.",
      "Galvani thought he had found 'animal electricity' inside the muscle and nerve tissue.",
      "Alessandro Volta argued the two different metals in a moist environment generated the current—and built the voltaic pile, the first electric battery, around 1800."
    ],
    "story": [
      "In the 1780s, Italian physician and physicist Luigi Galvani noticed a dead frog's leg twitching when touched with metal instruments—even during thunderstorms or when two different metals touched.",
      "Galvani believed the twitch came from 'animal electricity' stored in the frog's tissues. Fellow scientist Alessandro Volta took a different view: he argued the real spark came from two different metals touching across a moist conductor, and around 1800 he stacked discs of zinc and copper separated by brine-soaked cloth to build the voltaic pile—the first continuous electric battery."
    ]
  },
  {
    "id": "michael-faraday-electromagnetic-induction-1831",
    "title": "Michael Faraday",
    "category": "Matter, forces, and energy",
    "playlistOrder": 40,
    "connectsTo": [
      "galvani-frog-legs-volta-battery",
      "light-bulb-and-war-of-the-currents"
    ],
    "sources": [
      {
        "label": "Wikipedia — Michael Faraday",
        "url": "https://en.wikipedia.org/wiki/Michael_Faraday"
      },
      {
        "label": "Wikipedia — Electromagnetic induction",
        "url": "https://en.wikipedia.org/wiki/Electromagnetic_induction"
      }
    ],
    "imageArticles": [
      "Electromagnetic induction"
    ],
    "images": [],
    "summary": [
      "Hans Christian Ørsted had shown electric current could deflect a compass needle, creating a magnetic effect.",
      "In 1831, Michael Faraday—who had started as a bookbinder's apprentice and taught himself science—discovered electromagnetic induction: a changing magnetic field produces an electric current in a wire.",
      "That principle powers electric generators and transformers today."
    ],
    "story": [
      "Born into a working-class family in London, Michael Faraday became an apprentice to a bookbinder as a boy and read science books and attended lectures whenever he could.",
      "After electricity had been linked to magnetism, Faraday asked the reverse question: could magnetism make electricity flow? In August 1831, by moving a magnet through a coil of wire and changing magnetic fields in an iron ring, he produced an electric current—the basic trick behind modern electric generators."
    ]
  },
  {
    "id": "mendeleev-periodic-table-gallium",
    "title": "Mendeleev's Periodic Table",
    "category": "Matter, forces, and energy",
    "playlistOrder": 41,
    "connectsTo": [
      "discovery-of-radioactivity-becquerel-curies"
    ],
    "sources": [
      {
        "label": "Wikipedia — Mendeleev's predicted elements",
        "url": "https://en.wikipedia.org/wiki/Mendeleev's_predicted_elements"
      },
      {
        "label": "Wikipedia — Gallium",
        "url": "https://en.wikipedia.org/wiki/Gallium"
      }
    ],
    "imageArticles": [
      "Mendeleev's predicted elements"
    ],
    "images": [],
    "summary": [
      "In 1869, Dmitri Mendeleev organized the known chemical elements by atomic weight and repeating chemical properties into a periodic table.",
      "Rather than forcing elements to fit, he left blank spaces for undiscovered elements and predicted their properties.",
      "When Lecoq de Boisbaudran discovered gallium in 1875, Mendeleev pointed out his own density calculation was sharper than the initial measurement—and turned out right."
    ],
    "story": [
      "By the late 1860s, chemists knew more than sixty elements, and Dmitri Mendeleev arranged them in a grid where elements with similar chemical behavior lined up in columns.",
      "When the pattern didn't quite line up, Mendeleev left empty gaps and predicted the properties of elements nobody had found yet—such as 'eka-aluminum.' When Paul-Émile Lecoq de Boisbaudran discovered gallium in 1875 and reported its density, Mendeleev wrote back saying his own predicted density was closer to the truth—and re-measuring confirmed Mendeleev was right."
    ]
  },
  {
    "id": "discovery-of-x-rays-rontgen-1895",
    "title": "Discovery of X-rays",
    "category": "Matter, forces, and energy",
    "playlistOrder": 42,
    "connectsTo": [
      "discovery-of-radioactivity-becquerel-curies",
      "antikythera-mechanism-1901"
    ],
    "sources": [
      {
        "label": "Wikipedia — Wilhelm Röntgen",
        "url": "https://en.wikipedia.org/wiki/Wilhelm_R%C3%B6ntgen"
      },
      {
        "label": "Wikipedia — X-ray",
        "url": "https://en.wikipedia.org/wiki/X-ray"
      }
    ],
    "imageArticles": [
      "X-ray"
    ],
    "images": [],
    "summary": [
      "In November 1895, Wilhelm Conrad Röntgen was experimenting with electric currents in a covered glass vacuum tube in a darkened room.",
      "He noticed a nearby chemically coated screen glowing even though the tube was wrapped in black cardboard.",
      "Testing objects in the path of the invisible rays, he captured an image showing the bones and wedding ring of his wife, Anna Bertha Röntgen."
    ],
    "story": [
      "In November 1895, physicist Wilhelm Conrad Röntgen was running electric current through a glass tube in a darkened laboratory in Würzburg when he spotted a faint glow on a nearby fluorescent screen.",
      "The tube was covered in dark cardboard, yet something invisible passing right through it was lighting up the screen. Röntgen called the mystery rays X-rays and soon made a famous image of his wife Anna Bertha's hand, clearly showing her finger bones and wedding ring."
    ]
  },
  {
    "id": "discovery-of-radioactivity-becquerel-curies",
    "title": "Discovery of Radioactivity",
    "category": "Matter, forces, and energy",
    "playlistOrder": 43,
    "connectsTo": [
      "age-of-earth-clair-patterson-lead",
      "mendeleev-periodic-table-gallium",
      "discovery-of-x-rays-rontgen-1895",
      "rutherford-gold-foil-nucleus-1909"
    ],
    "sources": [
      {
        "label": "Wikipedia — Henri Becquerel",
        "url": "https://en.wikipedia.org/wiki/Henri_Becquerel"
      },
      {
        "label": "Wikipedia — Marie Curie",
        "url": "https://en.wikipedia.org/wiki/Marie_Curie"
      },
      {
        "label": "Wikipedia — Radioactive decay",
        "url": "https://en.wikipedia.org/wiki/Radioactive_decay"
      }
    ],
    "imageArticles": [
      "Radioactive decay"
    ],
    "images": [],
    "summary": [
      "In 1896, Henri Becquerel stored uranium salts near wrapped photographic plates in a dark drawer and found the plates fogged anyway.",
      "Unlike fluorescence needing sunlight first, uranium gave off penetrating rays on its own.",
      "Marie and Pierre Curie investigated the effect, coined 'radioactivity,' and discovered two new radioactive elements: polonium and radium."
    ],
    "story": [
      "In 1896, Henri Becquerel was testing whether uranium salts that glowed after exposure to sunlight would leave an image on photographic plates wrapped in black paper—and when overcast weather kept him from using sunlight, he put the plates and uranium away in a drawer.",
      "When he developed the plates anyway, they showed clear dark silhouettes from the uranium, proving the radiation came from the element itself. Marie and Pierre Curie took up the puzzle, named the phenomenon radioactivity, and isolated polonium and radium."
    ]
  },
  {
    "id": "rutherford-gold-foil-nucleus-1909",
    "title": "Rutherford and the Inside of the Atom",
    "category": "Matter, forces, and energy",
    "playlistOrder": 44,
    "connectsTo": [
      "discovery-of-radioactivity-becquerel-curies",
      "splitting-the-atom-meitner-frisch-1938"
    ],
    "sources": [
      {
        "label": "Wikipedia — Geiger–Marsden experiments",
        "url": "https://en.wikipedia.org/wiki/Geiger%E2%80%93Marsden_experiments"
      }
    ],
    "imageArticles": [
      "Geiger–Marsden experiments"
    ],
    "images": [],
    "summary": [
      "Around 1909, Ernest Rutherford's team—including Hans Geiger and Ernest Marsden—aimed alpha particles at a thin sheet of gold foil.",
      "Most alpha particles zipped straight through as expected, but a tiny fraction bounced back at wide angles.",
      "Rutherford compared it to firing a 15-inch artillery shell at tissue paper and having it bounce back—leading to the nuclear model of the atom."
    ],
    "story": [
      "In the early 1900s, many physicists pictured an atom as a soft, spread-out ball of positive charge with tiny negatively charged electrons scattered inside like plums in a pudding.",
      "In 1909, working with Ernest Rutherford, Hans Geiger and Ernest Marsden aimed tiny, fast alpha particles at ultra-thin gold foil. Almost all passed straight through, yet a tiny handful bounced sharply backward—prompting Rutherford to say it was almost as surprising as if you fired a large shell at a piece of tissue paper and it came back at you, revealing a tiny, dense atomic nucleus."
    ]
  },
  {
    "id": "splitting-the-atom-meitner-frisch-1938",
    "title": "Splitting the Atom",
    "category": "Matter, forces, and energy",
    "playlistOrder": 45,
    "connectsTo": [
      "rutherford-gold-foil-nucleus-1909",
      "cuban-missile-crisis-arkhipov-1962"
    ],
    "sources": [
      {
        "label": "Wikipedia — Discovery of nuclear fission",
        "url": "https://en.wikipedia.org/wiki/Discovery_of_nuclear_fission"
      },
      {
        "label": "Wikipedia — Lise Meitner",
        "url": "https://en.wikipedia.org/wiki/Lise_Meitner"
      }
    ],
    "imageArticles": [
      "Nuclear fission"
    ],
    "images": [],
    "summary": [
      "In late 1938, Otto Hahn and Fritz Strassmann bombarded uranium with neutrons in Berlin and found lighter barium among the products.",
      "Lise Meitner and her nephew Otto Frisch worked out the physics explanation during a winter walk in Sweden.",
      "They realized a heavy uranium nucleus had split into two smaller nuclei—nuclear fission—releasing substantial energy and opening the door to nuclear power and nuclear weapons."
    ],
    "story": [
      "In December 1938 in Berlin, chemists Otto Hahn and Fritz Strassmann fired neutrons at uranium and were startled to find barium—a much lighter element—forming afterward.",
      "Physicist Lise Meitner, who had been forced to leave Germany and was in Sweden, discussed the puzzle with her nephew Otto Frisch on a winter walk. Picturing a uranium nucleus like a wobbling liquid drop that could pinch in two, they realized the atom had split—a process Frisch called fission—unlocking both nuclear reactors and atomic bombs."
    ]
  },
  {
    "id": "leeuwenhoek-microorganisms",
    "title": "Antonie van Leeuwenhoek and Microorganisms",
    "category": "The living world",
    "playlistOrder": 46,
    "connectsTo": [
      "pasteur-rabies-joseph-meister-1885",
      "penicillin-fleming-and-oxford"
    ],
    "sources": [
      {
        "label": "Wikipedia — Antonie van Leeuwenhoek",
        "url": "https://en.wikipedia.org/wiki/Antonie_van_Leeuwenhoek"
      }
    ],
    "imageArticles": [
      "Antonie van Leeuwenhoek"
    ],
    "images": [],
    "summary": [
      "In the 1670s, Dutch draper and lensmaker Antonie van Leeuwenhoek ground tiny, high-magnification single lenses.",
      "Examining pond water, rain, and scrapings from teeth, he saw microscopic living creatures swimming around.",
      "He sent detailed letters and drawings to the Royal Society in London, opening the microbial world."
    ],
    "story": [
      "Working as a cloth merchant and official in Delft in the 1670s, Antonie van Leeuwenhoek crafted small, carefully shaped glass lenses that magnified far better than most microscopes of his day.",
      "He looked at drops of pond and canal water, pepper water, and scrapings from his own teeth, discovering tiny moving organisms he called 'animalcules'—the first clear look at bacteria and single-celled microbes, shared in long letters to the Royal Society."
    ]
  },
  {
    "id": "mary-anning-ichthyosaur",
    "title": "Mary Anning and the Ichthyosaur",
    "category": "The living world",
    "playlistOrder": 47,
    "connectsTo": [
      "the-bone-wars-cope-and-marsh",
      "darwin-wallace-natural-selection"
    ],
    "sources": [
      {
        "label": "Wikipedia — Mary Anning",
        "url": "https://en.wikipedia.org/wiki/Mary_Anning"
      }
    ],
    "imageArticles": [
      "Mary Anning"
    ],
    "images": [],
    "summary": [
      "Along the eroding cliffs of Lyme Regis in southern England, Mary Anning and her brother Joseph collected fossils in the early 1800s.",
      "Joseph found an ichthyosaur skull and Mary helped uncover much of the rest of the marine reptile skeleton.",
      "Anning's fossil discoveries helped scientists and the public imagine ancient seas filled with extinct reptiles and prehistoric life."
    ],
    "story": [
      "Along the crumbly cliffs and beaches of Lyme Regis in Dorset, England, storms constantly knocked loose rock layers rich with ancient fossils.",
      "In the early 1810s, Joseph Anning spotted an ichthyosaur skull and his sister Mary Anning helped excavate a long stretch of the skeleton—a streamlined, dolphin-like reptile from the age of dinosaurs. Mary Anning went on to unearth major prehistoric skeletons, including plesiosaurs and a pterosaur, while working in a field where women were often left out of scientific societies."
    ]
  },
  {
    "id": "darwin-wallace-natural-selection",
    "title": "Darwin, Wallace, and Natural Selection",
    "category": "The living world",
    "playlistOrder": 48,
    "connectsTo": [
      "mary-anning-ichthyosaur",
      "tiktaalik-discovery-2004",
      "rediscovery-of-the-coelacanth-1938"
    ],
    "sources": [
      {
        "label": "Wikipedia — Second voyage of HMS Beagle",
        "url": "https://en.wikipedia.org/wiki/Second_voyage_of_HMS_Beagle"
      },
      {
        "label": "Wikipedia — Alfred Russel Wallace",
        "url": "https://en.wikipedia.org/wiki/Alfred_Russel_Wallace"
      },
      {
        "label": "Wikipedia — On the Origin of Species",
        "url": "https://en.wikipedia.org/wiki/On_the_Origin_of_Species"
      }
    ],
    "imageArticles": [
      "HMS Beagle"
    ],
    "images": [],
    "summary": [
      "Charles Darwin observed mockingbirds, finches, and tortoises during the Beagle voyage (1831–1836), including on the Galápagos Islands.",
      "Back home, he spent years gathering evidence on how variations help organisms survive and reproduce in changing environments.",
      "In 1858, Alfred Russel Wallace sent an essay from the Malay Archipelago outlining a similar mechanism, prompting joint presentation and Darwin's 1859 book."
    ],
    "story": [
      "During his voyage aboard HMS Beagle in the 1830s, Charles Darwin saw species adapted to specific habitats—including subtle differences among finches and giant tortoises across the Galápagos Islands.",
      "For more than twenty years afterward, he collected evidence on how traits passed from parents to offspring could spread when they helped individuals survive and leave more descendants. In 1858, naturalist Alfred Russel Wallace sent a paper from Southeast Asia describing the same idea of natural selection, leading to a joint presentation and On the Origin of Species in 1859."
    ]
  },
  {
    "id": "the-bone-wars-cope-and-marsh",
    "title": "The Bone Wars",
    "category": "The living world",
    "playlistOrder": 49,
    "connectsTo": [
      "chicxulub-impact-iridium-crater",
      "mary-anning-ichthyosaur"
    ],
    "sources": [
      {
        "label": "Wikipedia — Bone Wars",
        "url": "https://en.wikipedia.org/wiki/Bone_Wars"
      }
    ],
    "imageArticles": [
      "Stegosaurus"
    ],
    "images": [],
    "summary": [
      "In the late 1800s, American paleontologists Edward Drinker Cope and Othniel Charles Marsh turned into fierce rivals.",
      "Competing for prestige, funding, and fossil beds across the American West, they rushed to dig up and name new species.",
      "Their bitter rivalry yielded huge dinosaur finds—including Stegosaurus, Triceratops, and Diplodocus—alongside rushed mistakes."
    ],
    "story": [
      "What started as friendly correspondence between two ambitious American fossil hunters, Edward Drinker Cope and Othniel Charles Marsh, soured into a decades-long feud known as the Bone Wars.",
      "From the 1870s into the 1890s, each man hired crews in the American West, spied on rival digs, insulted the other in print, and raced to publish dinosaur names first. Between them they brought famous dinosaurs like Stegosaurus, Triceratops, Allosaurus, and Diplodocus to light—even while occasionally putting the wrong skull on a skeleton in their rush."
    ]
  },
  {
    "id": "martha-last-passenger-pigeon",
    "title": "Martha, the Last Passenger Pigeon",
    "category": "The living world",
    "playlistOrder": 50,
    "connectsTo": [
      "wolves-return-to-yellowstone-1995",
      "monarch-butterfly-migration-urquhart"
    ],
    "sources": [
      {
        "label": "Wikipedia — Martha (pigeon)",
        "url": "https://en.wikipedia.org/wiki/Martha_(pigeon)"
      },
      {
        "label": "Wikipedia — Passenger pigeon",
        "url": "https://en.wikipedia.org/wiki/Passenger_pigeon"
      }
    ],
    "imageArticles": [
      "Passenger pigeon"
    ],
    "images": [],
    "summary": [
      "Passenger pigeons once migrated across North America in flocks numbering in the billions, sometimes darkening the sky for hours.",
      "Massive commercial hunting and forest clearing wiped out the flocks faster than people imagined possible.",
      "The last known passenger pigeon, named Martha, died at the Cincinnati Zoo on September 1, 1914."
    ],
    "story": [
      "In the 1800s, a single flock of passenger pigeons in North America could stretch for miles and pass overhead for hours, sounding like thunder as millions of wings beat together.",
      "Because there seemed to be endless birds, hunters netted and shot them by the wagonload for market while forests were cut down. Within just a few decades, the billions were gone—ending with a single bird named Martha, who died in the Cincinnati Zoo on September 1, 1914."
    ]
  },
  {
    "id": "rediscovery-of-the-coelacanth-1938",
    "title": "The Rediscovery of the Coelacanth",
    "category": "The living world",
    "playlistOrder": 51,
    "connectsTo": [
      "chicxulub-impact-iridium-crater",
      "darwin-wallace-natural-selection",
      "tiktaalik-discovery-2004"
    ],
    "sources": [
      {
        "label": "Wikipedia — Coelacanth",
        "url": "https://en.wikipedia.org/wiki/Coelacanth"
      },
      {
        "label": "Wikipedia — Marjorie Courtenay-Latimer",
        "url": "https://en.wikipedia.org/wiki/Marjorie_Courtenay-Latimer"
      }
    ],
    "imageArticles": [
      "Coelacanth"
    ],
    "images": [],
    "summary": [
      "Coelacanths were lobe-finned fish known from fossils going back hundreds of millions of years, thought extinct since the end of the Cretaceous.",
      "In December 1938, museum curator Marjorie Courtenay-Latimer spotted an unusual blue-gray fish in a trawler's catch at East London, South Africa.",
      "Ichthyologist J. L. B. Smith identified it as a living coelacanth, shocking scientists."
    ],
    "story": [
      "For sixty-six million years—since the disappearance of the non-avian dinosaurs—scientists thought coelacanths had vanished completely, known only from fossils in stone.",
      "Then on December 22, 1938, Marjorie Courtenay-Latimer, curator of a small museum in East London, South Africa, checked a local fishing boat's catch and found a strange, heavy fish with fleshy, limb-like fins. With help from ichthyologist J. L. B. Smith, it was identified as a living coelacanth—a 'living fossil' lineage still swimming in deep ocean waters."
    ]
  },
  {
    "id": "jane-goodall-chimpanzees-gombe",
    "title": "Jane Goodall and the Chimpanzees",
    "category": "The living world",
    "playlistOrder": 52,
    "connectsTo": [
      "lucy-and-laetoli-footprints"
    ],
    "sources": [
      {
        "label": "Wikipedia — Jane Goodall",
        "url": "https://en.wikipedia.org/wiki/Jane_Goodall"
      }
    ],
    "imageArticles": [
      "Gombe Stream National Park"
    ],
    "images": [],
    "summary": [
      "Starting in 1960 at Gombe Stream in Tanzania, Jane Goodall observed wild chimpanzees patiently rather than from afar.",
      "She watched a chimpanzee she named David Greybeard strip leaves off a twig and poke it into a termite mound to pull out insects.",
      "That observation challenged the assumption that only humans made or used tools."
    ],
    "story": [
      "In July 1960, Jane Goodall arrived at Gombe Stream on the shore of Lake Tanganyika in Tanzania to study wild chimpanzees, starting with few formal credentials and plenty of patience.",
      "Over months of quiet observation, wild chimps grew used to her presence, and she saw a male she called David Greybeard shape a grass stem or twig by stripping off leaves and poke it into a termite mound to 'fish' for termites. Showing that wild animals made and modified tools changed how researchers studied animal behavior."
    ]
  },
  {
    "id": "lucy-and-laetoli-footprints",
    "title": "Lucy and the Laetoli Footprints",
    "category": "The living world",
    "playlistOrder": 53,
    "connectsTo": [
      "jane-goodall-chimpanzees-gombe",
      "otzi-the-iceman-1991"
    ],
    "sources": [
      {
        "label": "Wikipedia — Lucy (Australopithecus)",
        "url": "https://en.wikipedia.org/wiki/Lucy_(Australopithecus)"
      },
      {
        "label": "Wikipedia — Laetoli",
        "url": "https://en.wikipedia.org/wiki/Laetoli"
      }
    ],
    "imageArticles": [
      "Lucy (Australopithecus)"
    ],
    "images": [],
    "summary": [
      "In 1974 in Hadar, Ethiopia, Donald Johanson and Tom Gray found a partial Australopithecus afarensis skeleton nicknamed 'Lucy,' about 3.2 million years old.",
      "Around 1976–1978 at Laetoli in Tanzania, Mary Leakey's team uncovered fossilized hominin footprints preserved in volcanic ash over 3.6 million years old.",
      "Together, bones and footprints showed early human ancestors walked upright long before large brains evolved."
    ],
    "story": [
      "How can scientists tell whether an ancient ancestor walked upright on two legs or moved mostly on all fours? Two famous East African discoveries answered that from different angles.",
      "In 1974 in Ethiopia's Afar region, researchers found the partial skeleton nicknamed 'Lucy,' showing hip, knee, and leg features built for upright walking more than three million years ago. A few years later, at Laetoli in Tanzania, Mary Leakey's team uncovered sets of ancient footprints pressed into wet volcanic ash and hardened into stone—literally freezing steps taken by early hominins."
    ]
  },
  {
    "id": "monarch-butterfly-migration-urquhart",
    "title": "Where the Monarch Butterflies Go",
    "category": "The living world",
    "playlistOrder": 54,
    "connectsTo": [
      "martha-last-passenger-pigeon"
    ],
    "sources": [
      {
        "label": "Wikipedia — Monarch butterfly migration",
        "url": "https://en.wikipedia.org/wiki/Monarch_butterfly_migration"
      },
      {
        "label": "Wikipedia — Fred Urquhart",
        "url": "https://en.wikipedia.org/wiki/Fred_Urquhart"
      }
    ],
    "imageArticles": [
      "Monarch butterfly migration"
    ],
    "images": [],
    "summary": [
      "Every autumn, millions of monarch butterflies in eastern North America fly south, yet nobody knew their exact winter home for decades.",
      "Fred and Norah Urquhart organized thousands of volunteers to place tiny numbered tags on monarch wings.",
      "In 1975, collaborators Cathy and Ken Brugger found overwintering colonies clustered in oyamel fir forests in the mountains of central Mexico."
    ],
    "story": [
      "Each autumn, fragile monarch butterflies weighing less than a gram travel thousands of miles south across eastern North America, while no one knew where the whole crowd spent the winter.",
      "Zoologists Fred and Norah Urquhart recruited thousands of volunteers to stick tiny paper tags onto monarch wings and report recoveries. After decades of searching, tag recoveries and mountain exploration in 1975 led to the overwintering groves high in the oyamel fir forests of Michoacán, Mexico, where millions of monarchs cloak the trees."
    ]
  },
  {
    "id": "wolves-return-to-yellowstone-1995",
    "title": "Wolves Return to Yellowstone",
    "category": "The living world",
    "playlistOrder": 55,
    "connectsTo": [
      "martha-last-passenger-pigeon",
      "the-teddy-bear-1902"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of wolves in Yellowstone",
        "url": "https://en.wikipedia.org/wiki/History_of_wolves_in_Yellowstone"
      }
    ],
    "imageArticles": [
      "History of wolves in Yellowstone"
    ],
    "images": [],
    "summary": [
      "Gray wolves were wiped out in Yellowstone National Park by the 1920s, and large elk herds grew without wolf predation.",
      "In 1995, wolves from Canada were reintroduced to Yellowstone.",
      "Ecologists tracked cascading changes as elk behavior and numbers shifted, allowing streamside willows and aspens to recover and support other wildlife."
    ],
    "story": [
      "By the 1920s, hunting and trapping had eliminated gray wolves from Yellowstone National Park. Without wolves, large elk herds grazed heavily in certain valleys, keeping young willow and aspen trees from growing tall.",
      "In 1995, biologists brought wolves back to the park. As wolves hunted elk and changed where herds lingered, streamside trees began rebounding in places, helping stabilize banks and creating habitat for beavers, songbirds, and other species in a complex web of ecological change."
    ]
  },
  {
    "id": "tiktaalik-discovery-2004",
    "title": "The Discovery of Tiktaalik",
    "category": "The living world",
    "playlistOrder": 56,
    "connectsTo": [
      "darwin-wallace-natural-selection",
      "rediscovery-of-the-coelacanth-1938"
    ],
    "sources": [
      {
        "label": "Wikipedia — Tiktaalik",
        "url": "https://en.wikipedia.org/wiki/Tiktaalik"
      }
    ],
    "imageArticles": [
      "Tiktaalik"
    ],
    "images": [],
    "summary": [
      "Scientists knew four-limbed land vertebrates (tetrapods) evolved from fish ancestors around 375 million years ago.",
      "Neil Shubin, Ted Daeschler, and Farish Jenkins picked Devonian-age rock layers of the right age on Ellesmere Island in the Canadian Arctic.",
      "In 2004 they uncovered Tiktaalik roseae, a fossil showing a mix of fish traits (scales, fins, gills) and tetrapod-like traits (flat head, neck, sturdy fin bones)."
    ],
    "story": [
      "To find a fossil showing how vertebrates began moving from water onto land, paleontologists Neil Shubin, Ted Daeschler, and Farish Jenkins used geology like a treasure map—hunting for exposed rock layers about 375 million years old formed in ancient river deltas.",
      "That search took them to Ellesmere Island in the far Canadian Arctic, where summer field seasons are short and cold. In 2004 they found Tiktaalik, an animal with fins and scales like a fish, yet a flattened crocodile-like head, eyes on top, a neck that could turn, and sturdy limb-like bones inside its fins."
    ]
  },
  {
    "id": "svalbard-global-seed-vault",
    "title": "The Svalbard Global Seed Vault",
    "category": "The living world",
    "playlistOrder": 57,
    "connectsTo": [
      "the-potato-andes-to-europe-and-ireland"
    ],
    "sources": [
      {
        "label": "Wikipedia — Svalbard Global Seed Vault",
        "url": "https://en.wikipedia.org/wiki/Svalbard_Global_Seed_Vault"
      }
    ],
    "imageArticles": [
      "Svalbard Global Seed Vault"
    ],
    "images": [],
    "summary": [
      "Opened in 2008 deep inside a permafrost mountain on Spitsbergen in Norway, the Svalbard Global Seed Vault backs up crop seeds from around the world.",
      "During the Syrian civil war, ICARDA's seed bank near Aleppo became hard to access.",
      "In 2015, ICARDA withdrew seed samples from Svalbard to grow new stocks and later returned fresh seeds to keep the backup going."
    ],
    "story": [
      "Across farms and research labs around the world, thousands of varieties of wheat, rice, barley, beans, and other crops are kept safe in seed banks in case disease, drought, or conflict threatens local collections.",
      "Deep inside a cold mountain on Svalbard in Norway, the Global Seed Vault acts as a backup vault for those collections. When war in Syria made it hard to reach a major crop gene bank near Aleppo, researchers requested seed samples from Svalbard in 2015 to grow out replacement seeds and replenish the collection."
    ]
  },
  {
    "id": "gutenberg-movable-type-and-jikji",
    "title": "Gutenberg and Movable-Type Printing",
    "category": "Inventions and engineering",
    "playlistOrder": 58,
    "connectsTo": [
      "shakespeare-globe-and-first-folio-1623",
      "the-alphabet-phoenician-to-roman",
      "money-coins-and-paper-currency",
      "dead-sea-scrolls-1947"
    ],
    "sources": [
      {
        "label": "Wikipedia — Printing press",
        "url": "https://en.wikipedia.org/wiki/Printing_press"
      },
      {
        "label": "Wikipedia — Jikji",
        "url": "https://en.wikipedia.org/wiki/Jikji"
      }
    ],
    "imageArticles": [
      "Gutenberg Bible"
    ],
    "images": [],
    "summary": [
      "Before movable metal type, books were copied by hand or carved onto whole wooden blocks page by page.",
      "Around 1450 in Mainz, Johannes Gutenberg combined cast metal movable type, an adjustable mold, oil-based ink, and a screw press to print books such as the Gutenberg Bible.",
      "Movable type had earlier roots in East Asia—including ceramic type by Bi Sheng and metal movable type used to print the Korean Buddhist text Jikji in 1377."
    ],
    "story": [
      "Long before Johannes Gutenberg's press in Mainz around 1450, craftspeople in East Asia had already invented movable type—from Bi Sheng's clay type in 11th-century China to metal movable type in Korea, where the surviving volume of Jikji was printed in 1377.",
      "Gutenberg brought together durable metal alloy type, a hand mold that cast uniform letters quickly, thick ink, and an adapted screw press to print books in Europe—starting with Bibles and helping ideas spread much faster and cheaper than hand-copied manuscripts."
    ]
  },
  {
    "id": "john-harrison-longitude-clocks",
    "title": "John Harrison and Longitude",
    "category": "Inventions and engineering",
    "playlistOrder": 59,
    "connectsTo": [
      "captain-cook-transit-of-venus-and-tupaia",
      "gps-and-einsteins-clocks",
      "time-zones-1883-railroads"
    ],
    "sources": [
      {
        "label": "Wikipedia — John Harrison",
        "url": "https://en.wikipedia.org/wiki/John_Harrison"
      },
      {
        "label": "Wikipedia — Longitude rewards",
        "url": "https://en.wikipedia.org/wiki/Longitude_rewards"
      }
    ],
    "imageArticles": [
      "John Harrison"
    ],
    "images": [],
    "summary": [
      "Finding latitude at sea was straightforward with the stars or Sun, but finding longitude required knowing the exact time difference from a reference port.",
      "Pendulum clocks swung wildly on rolling ships and lost accuracy with changing temperatures and humidity.",
      "Self-taught clockmaker John Harrison spent decades building sea clocks—culminating in his marine watch H4—to keep accurate time at sea."
    ],
    "story": [
      "Sailors crossing open ocean could tell how far north or south they were by measuring the height of the Sun or North Star, but figuring out east-west position—longitude—was much harder without an accurate clock.",
      "If you know it's noon right over your ship and your clock says it's 3:00 PM in London, you're three hours (45 degrees) west of London—but swinging ships, salt air, and temperature shifts ruined ordinary clocks. Carpenter and clockmaker John Harrison spent decades building marine timekeepers, culminating in his pocket-watch-sized H4 that kept remarkably steady time across ocean voyages."
    ]
  },
  {
    "id": "montgolfier-balloon-flights-1783",
    "title": "The First Montgolfier Balloon Flights",
    "category": "Inventions and engineering",
    "playlistOrder": 60,
    "connectsTo": [
      "magdeburg-hemispheres-1650s",
      "wright-brothers-first-powered-flights-1903"
    ],
    "sources": [
      {
        "label": "Wikipedia — Montgolfier brothers",
        "url": "https://en.wikipedia.org/wiki/Montgolfier_brothers"
      }
    ],
    "imageArticles": [
      "Montgolfier brothers"
    ],
    "images": [],
    "summary": [
      "In 1783, French brothers Joseph-Michel and Jacques-Étienne Montgolfier demonstrated large hot-air balloons.",
      "In September 1783 at Versailles, a balloon carrying a sheep, a duck, and a rooster lifted off and landed safely.",
      "Weeks later in November 1783, Jean-François Pilâtre de Rozier and the Marquis d'Arlandes made the first untethered human flight in a Montgolfier balloon over Paris."
    ],
    "story": [
      "In 1783, paper-making brothers Joseph-Michel and Jacques-Étienne Montgolfier in France showed that a huge fabric-and-paper bag filled with hot air could lift into the sky because warm air inside is lighter than cooler air outside.",
      "Before sending people up, they sent a sheep, a duck, and a rooster aloft in a basket at Versailles in September 1783—all three came down safely. Two months later, Pilâtre de Rozier and the Marquis d'Arlandes climbed into a Montgolfier balloon and drifted over Paris, launching human flight."
    ]
  },
  {
    "id": "steam-engine-watt-and-rainhill-trials",
    "title": "The Steam Engine and the Rainhill Trials",
    "category": "Inventions and engineering",
    "playlistOrder": 61,
    "connectsTo": [
      "time-zones-1883-railroads",
      "bertha-benz-road-trip-1888"
    ],
    "sources": [
      {
        "label": "Wikipedia — Watt steam engine",
        "url": "https://en.wikipedia.org/wiki/Watt_steam_engine"
      },
      {
        "label": "Wikipedia — Rainhill trials",
        "url": "https://en.wikipedia.org/wiki/Rainhill_trials"
      }
    ],
    "imageArticles": [
      "Stephenson's Rocket"
    ],
    "images": [],
    "summary": [
      "Early steam engines like Thomas Newcomen's pumped water out of deep mines, though they burned lots of coal.",
      "James Watt improved efficiency with a separate condenser, helping power factories and mills.",
      "In 1829, the Rainhill Trials tested steam locomotives on the Liverpool and Manchester Railway, where Robert Stephenson's Rocket won."
    ],
    "story": [
      "Steam engines began as heavy workhorses pumping water out of deep coal and tin mines so miners could dig deeper. James Watt improved the design in the late 1700s by adding a separate condenser so the main cylinder didn't have to cool and reheat every stroke, saving huge amounts of fuel.",
      "As steam engines grew more compact and powerful, engineers put them on wheels to pull rail cars. At the Rainhill Trials in 1829, crowds watched locomotives compete on a stretch of track, with Robert Stephenson's Rocket winning the contest and showing steam railways could haul passengers and freight reliably."
    ]
  },
  {
    "id": "transatlantic-telegraph-cable-1858-1866",
    "title": "The Transatlantic Telegraph Cable",
    "category": "Inventions and engineering",
    "playlistOrder": 62,
    "connectsTo": [
      "undersea-fiber-optic-cables",
      "marconi-radio-and-titanic",
      "the-telephone-sound-to-wire-1876"
    ],
    "sources": [
      {
        "label": "Wikipedia — Transatlantic telegraph cable",
        "url": "https://en.wikipedia.org/wiki/Transatlantic_telegraph_cable"
      }
    ],
    "imageArticles": [
      "Transatlantic telegraph cable"
    ],
    "images": [],
    "summary": [
      "Telegraphs sent messages across land in minutes, and engineers tried laying an insulated cable across the Atlantic floor.",
      "The first cable in 1858 carried a brief greeting from Queen Victoria to President James Buchanan before failing within weeks.",
      "Using the giant steamship SS Great Eastern, engineers laid a durable cable in 1866 that connected Europe and North America across the ocean."
    ],
    "story": [
      "Once electric telegraphs let people send coded clicks across entire continents in minutes, linking North America and Europe across the Atlantic became a bold engineering goal.",
      "A first cable laid in 1858 worked briefly—carrying a greeting between Britain's Queen Victoria and U.S. President James Buchanan—before insulation trouble cut it off. Engineers regrouped, and in 1866 the massive iron steamship SS Great Eastern laid a stronger cable across the seabed that established lasting transatlantic telegraph communication."
    ]
  },
  {
    "id": "elisha-otis-safety-elevator-1854",
    "title": "The Elevator That Didn't Fall",
    "category": "Inventions and engineering",
    "playlistOrder": 63,
    "connectsTo": [
      "eiffel-tower-1889-survival",
      "brooklyn-bridge-emily-warren-roebling"
    ],
    "sources": [
      {
        "label": "Wikipedia — Elisha Otis",
        "url": "https://en.wikipedia.org/wiki/Elisha_Otis"
      },
      {
        "label": "Wikipedia — Elevator",
        "url": "https://en.wikipedia.org/wiki/Elevator"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "Hoists existed long before the 1850s, but if a hoisting rope snapped, the platform plunged—making tall buildings risky.",
      "In 1854 at the New York Crystal Palace exhibition, Elisha Graves Otis rode a platform and had the rope cut in front of onlookers.",
      "A spring-loaded wagon-spring brake snapped outward into toothed rails, stopping the platform and helping make skyscrapers practical."
    ],
    "story": [
      "Buildings couldn't easily climb five, ten, or twenty stories high if getting people and heavy loads to the top meant riding a platform that would crash down if the rope broke.",
      "In 1854 at New York's Crystal Palace exhibition, inventor Elisha Graves Otis stood on an open elevator platform and ordered an assistant to chop the hoisting rope with an axe. Instead of falling, a clever safety brake caught onto side ratchets and held the platform steady, giving builders confidence to design taller buildings."
    ]
  },
  {
    "id": "the-telephone-sound-to-wire-1876",
    "title": "The Telephone",
    "category": "Inventions and engineering",
    "playlistOrder": 64,
    "connectsTo": [
      "transatlantic-telegraph-cable-1858-1866",
      "the-postage-stamp-rowland-hill-1840"
    ],
    "sources": [
      {
        "label": "Wikipedia — Invention of the telephone",
        "url": "https://en.wikipedia.org/wiki/Invention_of_the_telephone"
      }
    ],
    "imageArticles": [
      "Invention of the telephone"
    ],
    "images": [],
    "summary": [
      "Telegraphs sent short and long electrical pulses for Morse code, whereas a telephone needed to turn changing sound waves into varying electric current.",
      "In 1876, Alexander Graham Bell and Elisha Gray both filed telephone patent paperwork on the very same day.",
      "Bell's instrument transmitted recognizable speech—famously calling to Thomas Watson in the next room—and sparked a fast-growing phone network."
    ],
    "story": [
      "Telegraphs were great for sending coded dots and dashes, while inventors raced to send actual spoken words—with all their changing pitch and loudness—along a wire.",
      "In February 1876, Alexander Graham Bell and Elisha Gray both filed patent paperwork for telephone designs on the very same day. Soon after, Bell's apparatus carried clear speech to his assistant Thomas Watson, and within years telephone wires began lacing cities together."
    ]
  },
  {
    "id": "muybridge-horse-in-motion-1878",
    "title": "The Horse in Motion",
    "category": "Inventions and engineering",
    "playlistOrder": 65,
    "connectsTo": [
      "edisons-phonograph-1877"
    ],
    "sources": [
      {
        "label": "Wikipedia — The Horse in Motion",
        "url": "https://en.wikipedia.org/wiki/The_Horse_in_Motion"
      }
    ],
    "imageArticles": [
      "The Horse in Motion"
    ],
    "images": [],
    "summary": [
      "People debated whether a galloping horse ever had all four hooves off the ground at once, since the eye couldn't freeze fast motion.",
      "In 1878 at Palo Alto, California, Eadweard Muybridge set up a line of cameras triggered as a trotting or galloping horse broke tripwires.",
      "The photo sequence proved all four hooves can leave the ground at once and helped point toward motion pictures."
    ],
    "story": [
      "A galloping horse moves its legs so fast that human eyes blur the motion together, leaving a lively debate over whether all four hooves ever leave the ground at the same moment.",
      "In 1878, photographer Eadweard Muybridge—working with horse-racing backer Leland Stanford near Palo Alto, California—lined up a battery of cameras along a track with trip threads that snapped shutters as the horse passed. The sequence of crisp photos settled the question and helped pave the way for moving pictures."
    ]
  },
  {
    "id": "light-bulb-and-war-of-the-currents",
    "title": "The Light Bulb and the War of the Currents",
    "category": "Inventions and engineering",
    "playlistOrder": 66,
    "connectsTo": [
      "michael-faraday-electromagnetic-induction-1831",
      "edisons-phonograph-1877"
    ],
    "sources": [
      {
        "label": "Wikipedia — Incandescent light bulb",
        "url": "https://en.wikipedia.org/wiki/Incandescent_light_bulb"
      },
      {
        "label": "Wikipedia — War of the currents",
        "url": "https://en.wikipedia.org/wiki/War_of_the_currents"
      }
    ],
    "imageArticles": [
      "Incandescent light bulb"
    ],
    "images": [],
    "summary": [
      "Inventors had experimented with electric lighting before 1879, but making a practical, long-lasting bulb and power system was a major challenge.",
      "Thomas Edison's lab tested many filament materials to build a durable incandescent lamp and built direct-current (DC) power grids.",
      "George Westinghouse and Nikola Tesla championed alternating current (AC), which could step voltage up for long-distance transmission before stepping it back down for homes."
    ],
    "story": [
      "Making a glowing electric light is one thing; making a bulb that lasts hundreds of hours without burning out—and wiring whole neighborhoods to power it—is another.",
      "Thomas Edison's Menlo Park team tested thousands of materials and built direct-current (DC) systems for city blocks, while George Westinghouse and Nikola Tesla backed alternating current (AC). Because transformers could easily boost AC voltage for long-distance lines and lower it safely near homes, AC became the standard for wide power grids."
    ]
  },
  {
    "id": "brooklyn-bridge-emily-warren-roebling",
    "title": "The Construction of the Brooklyn Bridge",
    "category": "Inventions and engineering",
    "playlistOrder": 67,
    "connectsTo": [
      "panama-canal-construction",
      "elisha-otis-safety-elevator-1854"
    ],
    "sources": [
      {
        "label": "Wikipedia — Brooklyn Bridge",
        "url": "https://en.wikipedia.org/wiki/Brooklyn_Bridge"
      },
      {
        "label": "Wikipedia — Emily Warren Roebling",
        "url": "https://en.wikipedia.org/wiki/Emily_Warren_Roebling"
      }
    ],
    "imageArticles": [
      "Brooklyn Bridge"
    ],
    "images": [],
    "summary": [
      "Building a huge suspension bridge across the East River between Brooklyn and Manhattan in the 1870s involved deep underwater caissons and towering stone piers.",
      "Chief engineer John A. Roebling died after an injury early in the project, and his son Washington Roebling fell ill with decompression sickness ('the bends').",
      "Emily Warren Roebling stepped in to carry messages, track construction details, and help see the bridge through to opening in 1883."
    ],
    "story": [
      "Spanning the busy East River between Brooklyn and Manhattan with a long suspension bridge required sinking giant wooden caissons into the riverbed under compressed air and spinning thick steel wire cables high in the air.",
      "After John A. Roebling died from a dockside accident in 1869, his son Washington Roebling took over and became severely disabled from caisson disease (the bends). Emily Warren Roebling became his vital link to the project—reading engineering plans, visiting the site, and coordinating work until the bridge opened in 1883."
    ]
  },
  {
    "id": "bertha-benz-road-trip-1888",
    "title": "Bertha Benz's Road Trip",
    "category": "Inventions and engineering",
    "playlistOrder": 68,
    "connectsTo": [
      "steam-engine-watt-and-rainhill-trials",
      "the-bicycle-karl-drais-1817"
    ],
    "sources": [
      {
        "label": "Wikipedia — Bertha Benz",
        "url": "https://en.wikipedia.org/wiki/Bertha_Benz"
      },
      {
        "label": "Wikipedia — Bertha Benz Memorial Route",
        "url": "https://en.wikipedia.org/wiki/Bertha_Benz_Memorial_Route"
      }
    ],
    "imageArticles": [
      "Benz Patent-Motorwagen"
    ],
    "images": [],
    "summary": [
      "Early automobiles were noisy, unreliable contraptions tested mostly on short trips around town.",
      "In August 1888, Bertha Benz drove her husband Karl Benz's Patent-Motorwagen—with her sons Eugen and Richard—more than 60 miles from Mannheim to Pforzheim without telling him beforehand.",
      "Along the way she bought ligroin cleaning fuel at a town pharmacy, cleared a clogged fuel line with a hatpin, and had a cobbler tack leather onto worn brakes."
    ],
    "story": [
      "In 1888, early motor cars were still rare, sputtery machines that many people doubted could handle real roads or hills.",
      "Without telling her husband Karl Benz beforehand, Bertha Benz set off in August 1888 in their Patent-Motorwagen with her two teenage sons to visit her mother more than sixty miles away. When fuel ran low, she bought ligroin (a petroleum solvent) at a pharmacy; when a fuel pipe clogged, she cleared it with a hatpin; and when wooden brakes wore down, she asked a shoemaker to nail leather onto them—proving a car could make a real journey."
    ]
  },
  {
    "id": "eiffel-tower-1889-survival",
    "title": "The Eiffel Tower",
    "category": "Inventions and engineering",
    "playlistOrder": 69,
    "connectsTo": [
      "elisha-otis-safety-elevator-1854",
      "american-independence-and-statue-of-liberty",
      "marconi-radio-and-titanic"
    ],
    "sources": [
      {
        "label": "Wikipedia — Eiffel Tower",
        "url": "https://en.wikipedia.org/wiki/Eiffel_Tower"
      }
    ],
    "imageArticles": [
      "Eiffel Tower"
    ],
    "images": [],
    "summary": [
      "Gustave Eiffel's lattice iron tower was built as an entrance arch and centerpiece for the 1889 Paris World's Fair.",
      "Its permit ran for twenty years, after which it faced dismantling while critics disliked its look.",
      "Eiffel encouraged scientific experiments on the tower—meteorology, aerodynamics, and later radio—helping secure its future."
    ],
    "story": [
      "When Gustave Eiffel's 1,000-foot iron lattice tower rose for the 1889 World's Fair in Paris, it was the tallest structure in the world—and many Parisians complained it was an industrial eyesore meant to come down after twenty years.",
      "To make the tower indispensable rather than a fairground relic, Eiffel backed science atop it, including weather instruments, pendulum experiments, and early radio transmission tests. When long-distance radio proved vital for military and civilian communication in the 20th century, the tower had earned a permanent place on the skyline."
    ]
  },
  {
    "id": "marconi-radio-and-titanic",
    "title": "Marconi and Radio",
    "category": "Inventions and engineering",
    "playlistOrder": 70,
    "connectsTo": [
      "transatlantic-telegraph-cable-1858-1866",
      "eiffel-tower-1889-survival",
      "titanic-and-its-sister-ships"
    ],
    "sources": [
      {
        "label": "Wikipedia — Guglielmo Marconi",
        "url": "https://en.wikipedia.org/wiki/Guglielmo_Marconi"
      },
      {
        "label": "Wikipedia — Wireless telegraphy",
        "url": "https://en.wikipedia.org/wiki/Wireless_telegraphy"
      }
    ],
    "imageArticles": [
      "Wireless telegraphy"
    ],
    "images": [],
    "summary": [
      "Guglielmo Marconi worked on sending wireless telegraph signals using radio waves rather than wires.",
      "In December 1901 in Newfoundland, Marconi listened for faint Morse-code clicks—the letter S—transmitted across the Atlantic.",
      "Wireless telegraphy saved hundreds of lives in 1912 when ships near the sinking Titanic received its distress signals."
    ],
    "story": [
      "Long before voice broadcasts or car radios, 'wireless' meant sending Morse-code dots and dashes through the air using electromagnetic waves instead of stretching cables.",
      "Guglielmo Marconi pushed wireless range farther and farther, and in December 1901 in St. John's, Newfoundland, he listened with a receiver for faint signals—the three dots of the letter S—sent from across the Atlantic. Eleven years later, shipboard wireless operators picked up distress calls from the sinking Titanic and brought rescue ships to survivors."
    ]
  },
  {
    "id": "wright-brothers-first-powered-flights-1903",
    "title": "The Wright Brothers' First Powered Flights",
    "category": "Inventions and engineering",
    "playlistOrder": 71,
    "connectsTo": [
      "montgolfier-balloon-flights-1783",
      "mars-rovers-and-ingenuity-helicopter",
      "goddard-rocket-cabbage-field-1926"
    ],
    "sources": [
      {
        "label": "Wikipedia — Wright brothers",
        "url": "https://en.wikipedia.org/wiki/Wright_brothers"
      },
      {
        "label": "Wikipedia — Wright Flyer",
        "url": "https://en.wikipedia.org/wiki/Wright_Flyer"
      }
    ],
    "imageArticles": [
      "Wright Flyer"
    ],
    "images": [],
    "summary": [
      "Many inventors tried to build flying machines by adding strong engines, often crashing because control in three dimensions wasn't solved.",
      "Wilbur and Orville Wright focused first on controlling roll, pitch, and yaw using gliders at Kitty Hawk and a small home-built wind tunnel.",
      "On December 17, 1903, at Kill Devil Hills near Kitty Hawk, North Carolina, the Wright Flyer I achieved controlled, powered, sustained flights."
    ],
    "story": [
      "Before the Wright brothers, plenty of inventors built gliders or tried attaching motors to frames, only to run into a stubborn hurdle: staying balanced and steering smoothly once airborne.",
      "Wilbur and Orville Wright—bicycle makers in Dayton, Ohio—tested wing-warping and rudder control on gliders at Kitty Hawk and measured lift and drag inside a small wind tunnel they built themselves. On December 17, 1903, their engine-powered Wright Flyer I made its first controlled flights at Kill Devil Hills."
    ]
  },
  {
    "id": "panama-canal-construction",
    "title": "The Construction of the Panama Canal",
    "category": "Inventions and engineering",
    "playlistOrder": 72,
    "connectsTo": [
      "magellan-voyage-1519",
      "brooklyn-bridge-emily-warren-roebling"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of the Panama Canal",
        "url": "https://en.wikipedia.org/wiki/History_of_the_Panama_Canal"
      }
    ],
    "imageArticles": [
      "Panama Canal"
    ],
    "images": [],
    "summary": [
      "A French effort led by Ferdinand de Lesseps to dig a sea-level canal across Panama in the 1880s failed amid landslides, financial trouble, and tropical disease.",
      "The U.S.-led project (completed in 1914) used a system of locks to raise ships 85 feet above sea level across Gatún Lake and lower them back down.",
      "Sanitation campaigns led by William Gorgas to control mosquitoes carrying yellow fever and malaria were essential to keeping workers healthy."
    ],
    "story": [
      "Cutting a shortcut between the Atlantic and Pacific oceans through the narrow, mountainous, jungle-covered isthmus of Panama was one of the hardest engineering jobs ever attempted.",
      "After a French sea-level canal effort collapsed in the 1880s—devastated by yellow fever, malaria, and mudslides—the United States took over in 1904. Chief sanitary officer William Gorgas fought mosquito-borne disease by draining swamps and screening quarters, while engineers built giant lock chambers to lift ships up to man-made Gatún Lake and lower them to the other ocean when the canal opened in 1914."
    ]
  },
  {
    "id": "punch-cards-jacquard-and-hollerith",
    "title": "Punch Cards and Looms",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 73,
    "connectsTo": [
      "shannon-binary-logic-1s-and-0s"
    ],
    "sources": [
      {
        "label": "Wikipedia — Jacquard machine",
        "url": "https://en.wikipedia.org/wiki/Jacquard_machine"
      },
      {
        "label": "Wikipedia — Tabulating machine",
        "url": "https://en.wikipedia.org/wiki/Tabulating_machine"
      }
    ],
    "imageArticles": [
      "Jacquard machine"
    ],
    "images": [],
    "summary": [
      "In the early 1800s, Joseph Marie Jacquard used linked cards with punched holes to control which warp threads lifted on a weaving loom.",
      "Where a hole appeared, a needle passed through and changed the pattern—turning stiff cards into a programmable pattern machine.",
      "Herman Hollerith adapted punched cards and tabulating machines to speed up counting the 1890 U.S. Census."
    ],
    "story": [
      "Long before computers had screens or microchips, people stored instructions as holes punched in stiff paper cards.",
      "In the early 1800s, Joseph Marie Jacquard's loom attachment used chains of punched cards to lift specific threads automatically, letting weavers repeat complex patterns without making mistakes. Decades later, Herman Hollerith used punched cards and electrical contacts to sort and tally data for the 1890 U.S. Census far faster than hand-counting."
    ]
  },
  {
    "id": "shannon-binary-logic-1s-and-0s",
    "title": "Why Computers Think in 1s and 0s",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 74,
    "connectsTo": [
      "punch-cards-jacquard-and-hollerith",
      "zero-and-our-numbers",
      "vacuum-tubes-to-silicon-chip"
    ],
    "sources": [
      {
        "label": "Wikipedia — A Symbolic Analysis of Relay and Switching Circuits",
        "url": "https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits"
      },
      {
        "label": "Wikipedia — Binary number",
        "url": "https://en.wikipedia.org/wiki/Binary_number"
      }
    ],
    "imageArticles": [
      "Binary number"
    ],
    "images": [],
    "summary": [
      "Everyday life uses ten digits (0–9), while electrical switches naturally have two states: open/closed or on/off.",
      "In his 1937 master's thesis, Claude Shannon showed that Boolean logic (AND, OR, NOT) can be built using electrical switching circuits.",
      "Grouping binary bits (1s and 0s) lets machines represent numbers, letters, images, and sound."
    ],
    "story": [
      "Humans have ten fingers, which is one reason we count in tens—but a light switch or a tiny transistor is happiest with just two states: on or off, high voltage or low voltage.",
      "In 1937, 21-year-old Claude Shannon showed in his master's thesis that electrical switches wired together could carry out true-or-false logic—the building blocks of computation. Once you agree on a code for letters, colors, and sounds using 1s and 0s, a machine can store and manipulate all of them with switches."
    ]
  },
  {
    "id": "turing-and-enigma-code",
    "title": "Alan Turing and the Enigma Code",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 75,
    "connectsTo": [
      "vacuum-tubes-to-silicon-chip",
      "navajo-code-talkers-wwii",
      "how-ai-learns-pretraining-posttraining",
      "d-day-weather-forecast-and-inflatable-army-1944"
    ],
    "sources": [
      {
        "label": "Wikipedia — Cryptanalysis of the Enigma",
        "url": "https://en.wikipedia.org/wiki/Cryptanalysis_of_the_Enigma"
      },
      {
        "label": "Wikipedia — Bombe",
        "url": "https://en.wikipedia.org/wiki/Bombe"
      }
    ],
    "imageArticles": [
      "Enigma machine"
    ],
    "images": [],
    "summary": [
      "Germany's Enigma cipher machines scrambled military messages using rotating rotors and plugboard connections that changed every day.",
      "Polish cryptanalysts—Marian Rejewski, Jerzy Różycki, and Henryk Zygalski—made early breakthroughs in reading Enigma before World War II.",
      "At Bletchley Park during the war, Alan Turing and colleagues helped design 'bombe' machines to test rotor settings quickly while protecting intelligence sources."
    ],
    "story": [
      "During World War II, German forces sent radio messages scrambled by Enigma machines, where spinning rotors and plugboard cables changed the letter substitution with every keystroke and reset daily.",
      "Before the war, Polish mathematicians—Marian Rejewski, Jerzy Różycki, and Henryk Zygalski—had already worked out key parts of Enigma's wiring and shared their findings with British and French allies. At Bletchley Park in Britain, Alan Turing helped develop electromechanical 'bombe' machines that searched through possible rotor positions at high speed, giving Allied leaders crucial intelligence."
    ]
  },
  {
    "id": "vacuum-tubes-to-silicon-chip",
    "title": "From ENIAC's Vacuum Tubes to the Silicon Chip",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 76,
    "connectsTo": [
      "shannon-binary-logic-1s-and-0s",
      "turing-and-enigma-code",
      "a-computer-in-every-home",
      "katherine-johnson-and-john-glenn-1962"
    ],
    "sources": [
      {
        "label": "Wikipedia — ENIAC",
        "url": "https://en.wikipedia.org/wiki/ENIAC"
      },
      {
        "label": "Wikipedia — Transistor",
        "url": "https://en.wikipedia.org/wiki/Transistor"
      },
      {
        "label": "Wikipedia — Integrated circuit",
        "url": "https://en.wikipedia.org/wiki/Integrated_circuit"
      }
    ],
    "imageArticles": [
      "ENIAC"
    ],
    "images": [],
    "summary": [
      "Early electronic computers like ENIAC in the 1940s used thousands of glass vacuum tubes that took up whole rooms, used lots of power, and burned out.",
      "In 1947 at Bell Labs, John Bardeen, Walter Brattain, and William Shockley invented the point-contact transistor—a much smaller solid-state switch.",
      "Integrated circuits later packed many transistors onto a single sliver of silicon, making computers faster, smaller, and cheaper."
    ],
    "story": [
      "Early electronic computers like ENIAC in the 1940s filled entire rooms and relied on roughly 18,000 glass vacuum tubes—components that acted like tiny glowing light bulbs, generating heat and needing replacement whenever one failed.",
      "In late 1947 at Bell Labs, John Bardeen, Walter Brattain, and William Shockley demonstrated the transistor, a compact solid-state amplifier and switch. Putting multiple components onto one piece of silicon—the integrated circuit—let engineers pack millions, and eventually billions, of switches onto a tiny chip."
    ]
  },
  {
    "id": "a-computer-in-every-home",
    "title": "A Computer in Every Home",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 77,
    "connectsTo": [
      "vacuum-tubes-to-silicon-chip",
      "packet-switching-lo-message-1969"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of personal computers",
        "url": "https://en.wikipedia.org/wiki/History_of_personal_computers"
      }
    ],
    "imageArticles": [
      "Apple II"
    ],
    "images": [],
    "summary": [
      "Through the 1950s and 1960s, computers were expensive room-sized mainframes and minicomputers used mainly by businesses, universities, and governments.",
      "Microprocessors and 1970s hobbyist kits—followed by machines like the Apple II and IBM PC—brought personal computing onto desks and into homes.",
      "Easier-to-use interfaces and growing software turned computers from specialist tools into everyday household machines."
    ],
    "story": [
      "For decades after computers were invented, they were giant, expensive machines kept in air-conditioned rooms and run by specialists for banks, labs, or governments—not something a family had in the house.",
      "Once microprocessors put a computer's central processor on a single chip in the 1970s, hobbyists built early kits and companies released personal computers like the Apple II (1977) and IBM PC (1981). As keyboards, screens, and simpler programs improved over the 1980s and 1990s, computers moved steadily into homes."
    ]
  },
  {
    "id": "undersea-fiber-optic-cables",
    "title": "Undersea Fiber-Optic Cables",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 78,
    "connectsTo": [
      "transatlantic-telegraph-cable-1858-1866",
      "packet-switching-lo-message-1969"
    ],
    "sources": [
      {
        "label": "Wikipedia — Submarine communications cable",
        "url": "https://en.wikipedia.org/wiki/Submarine_communications_cable"
      }
    ],
    "imageArticles": [
      "Submarine communications cable"
    ],
    "images": [],
    "summary": [
      "Much of global internet traffic crosses oceans not through space satellites, but through submarine cables laid on the ocean floor.",
      "Modern cables use hair-thin optical fibers where pulses of laser light carry huge amounts of data across thousands of miles.",
      "Specialized cable ships lay and repair the armored cables along the seafloor."
    ],
    "story": [
      "When you video-call someone across an ocean or stream a show from another continent, the signal usually doesn't bounce off a satellite—it flashes as pulses of light inside a glass fiber no thicker than a human hair.",
      "Cable-laying ships slowly unspool thick, armored fiber-optic cables across the ocean floor, linking continents beneath miles of water. Repeaters along the line boost the light signals so data can zip across oceans in fractions of a second."
    ]
  },
  {
    "id": "gps-and-einsteins-clocks",
    "title": "GPS and Einstein's Clocks",
    "category": "How computers, the internet, and AI work",
    "playlistOrder": 79,
    "connectsTo": [
      "eddington-1919-eclipse-einstein",
      "john-harrison-longitude-clocks",
      "sputnik-1957"
    ],
    "sources": [
      {
        "label": "Wikipedia — Global Positioning System",
        "url": "https://en.wikipedia.org/wiki/Global_Positioning_System"
      },
      {
        "label": "Wikipedia — Error analysis for the Global Positioning System",
        "url": "https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System"
      }
    ],
    "imageArticles": [
      "Global Positioning System"
    ],
    "images": [],
    "summary": [
      "GPS receivers find your location by measuring how long radio signals take to travel from orbiting satellites equipped with precise atomic clocks.",
      "Because radio travels at the speed of light, even a tiny timing error of a millionth of a second would throw off position by hundreds of meters.",
      "Satellites move fast (slowing their clocks slightly per special relativity) and sit in weaker gravity (speeding their clocks slightly per general relativity), so engineers program relativity corrections into the system."
    ],
    "story": [
      "Your phone's map can pinpoint where you're standing within a few meters by listening to signals from GPS satellites orbiting high above Earth.",
      "Each satellite carries ultra-accurate atomic clocks and broadcasts the exact time its signal leaves; your receiver compares arrival times from several satellites to calculate distances. Because light moves so fast, a tiny clock error of just a billionth of a second equals about a foot—so engineers account for Einstein's relativity, where speed and weaker gravity in orbit change how fast clocks tick compared to clocks on the ground."
    ]
  },
  {
    "id": "goddard-rocket-cabbage-field-1926",
    "title": "Goddard's Rocket in the Cabbage Field",
    "category": "Space exploration",
    "playlistOrder": 80,
    "connectsTo": [
      "wright-brothers-first-powered-flights-1903",
      "sputnik-1957",
      "rockets-that-land-booster-recovery"
    ],
    "sources": [
      {
        "label": "Wikipedia — Robert H. Goddard",
        "url": "https://en.wikipedia.org/wiki/Robert_H._Goddard"
      }
    ],
    "imageArticles": [
      "Liquid-propellant rocket"
    ],
    "images": [],
    "summary": [
      "Robert Goddard studied rocket physics and tested liquid-propellant rockets—which could throttle and carry more energy than solid fireworks.",
      "On March 16, 1926, on his aunt Effie Ward's farm in Auburn, Massachusetts, Goddard launched the first liquid-fueled rocket, which flew for about 2.5 seconds and reached 41 feet.",
      "Later in 1969 during Apollo 11, a newspaper that had mocked his ideas published a correction."
    ],
    "story": [
      "Before space rockets existed, most rockets used solid gunpowder-like fuel that burned fast once lit and couldn't easily be turned down or shut off.",
      "Physicist Robert Goddard worked out the math of rockets in space and on March 16, 1926, launched the world's first liquid-fueled rocket—burning gasoline and liquid oxygen—from his aunt's farm in Auburn, Massachusetts. It flew for about two and a half seconds and climbed 41 feet, laying groundwork for later spaceflight even after critics mocked the idea at the time."
    ]
  },
  {
    "id": "sputnik-1957",
    "title": "Sputnik",
    "category": "Space exploration",
    "playlistOrder": 81,
    "connectsTo": [
      "gps-and-einsteins-clocks",
      "goddard-rocket-cabbage-field-1926",
      "first-animals-in-orbit-laika-and-enos"
    ],
    "sources": [
      {
        "label": "Wikipedia — Sputnik 1",
        "url": "https://en.wikipedia.org/wiki/Sputnik_1"
      }
    ],
    "imageArticles": [
      "Sputnik 1"
    ],
    "images": [],
    "summary": [
      "On October 4, 1957, the Soviet Union launched Sputnik 1, the first artificial Earth satellite.",
      "The polished metal sphere—about 23 inches across with four whip antennas—radioed rhythmic beeps back to Earth as it orbited every ~96 minutes.",
      "People around the world listened to the beeps on radios and looked up to spot it in the twilight sky, accelerating the Space Age."
    ],
    "story": [
      "On October 4, 1957, a rocket lifted a shiny metal sphere about the size of a beach ball—with four long antennas—into orbit around Earth.",
      "Sputnik 1 was the first artificial satellite, and as it circled the globe roughly every ninety-six minutes, its radio transmitter sent out steady 'beep-beep-beep' pulses. Amateur radio operators tuned in around the world and skywatchers scanned the dusk and dawn sky for a moving point of light, marking the start of the Space Age."
    ]
  },
  {
    "id": "first-animals-in-orbit-laika-and-enos",
    "title": "The First Animals in Orbit",
    "category": "Space exploration",
    "playlistOrder": 82,
    "alreadyTold": true,
    "connectsTo": [
      "sputnik-1957",
      "yuri-gagarin-vostok-1-1961"
    ],
    "sources": [
      {
        "label": "Wikipedia — Laika",
        "url": "https://en.wikipedia.org/wiki/Laika"
      },
      {
        "label": "Wikipedia — Enos (chimpanzee)",
        "url": "https://en.wikipedia.org/wiki/Enos_(chimpanzee)"
      }
    ],
    "imageArticles": [
      "Sputnik 2"
    ],
    "images": [],
    "summary": [
      "Before sending humans into orbit, space programs sent animals to test survival in launch vibration, weightlessness, and radiation.",
      "In November 1957, the dog Laika rode aboard Sputnik 2 into orbit; the spacecraft was not designed to return safely, and she died hours into the flight from overheating and stress.",
      "In November 1961, the chimpanzee Enos orbited Earth twice aboard Mercury-Atlas 5 and returned safely in his capsule."
    ],
    "story": [
      "Before sending people into orbit, engineers needed to see how living bodies handled rocket acceleration, weightlessness, and life-support cabins.",
      "In November 1957, the Soviet Union launched the dog Laika aboard Sputnik 2 into orbit; unlike later flights, the mission had no way to bring her back and she died within hours from cabin overheating and stress. Four years later, in November 1961, the chimpanzee Enos completed two orbits aboard a U.S. Mercury capsule and splashed down safely in the Atlantic."
    ]
  },
  {
    "id": "yuri-gagarin-vostok-1-1961",
    "title": "Yuri Gagarin's Orbital Flight",
    "category": "Space exploration",
    "playlistOrder": 83,
    "alreadyTold": true,
    "connectsTo": [
      "first-animals-in-orbit-laika-and-enos",
      "katherine-johnson-and-john-glenn-1962",
      "first-spacewalk-alexei-leonov-1965"
    ],
    "sources": [
      {
        "label": "Wikipedia — Vostok 1",
        "url": "https://en.wikipedia.org/wiki/Vostok_1"
      }
    ],
    "imageArticles": [
      "Vostok 1"
    ],
    "images": [],
    "summary": [
      "On April 12, 1961, Soviet cosmonaut Yuri Gagarin became the first human to orbit Earth aboard Vostok 1.",
      "He completed one orbit in about 108 minutes, experiencing weightlessness and seeing Earth from space.",
      "During reentry he ejected from the capsule as planned and parachuted down near the Volga River."
    ],
    "story": [
      "On April 12, 1961, 27-year-old cosmonaut Yuri Gagarin strapped into the spherical Vostok 1 spacecraft and became the first human to travel into space and orbit Earth.",
      "For about 108 minutes he floated in weightlessness and looked down at Earth's curve and oceans—a flight mostly controlled automatically from the ground. Near the end of the descent, Gagarin ejected from the cabin as designed for that spacecraft and landed safely by parachute near the Volga River."
    ]
  },
  {
    "id": "katherine-johnson-and-john-glenn-1962",
    "title": "Katherine Johnson and John Glenn",
    "category": "Space exploration",
    "playlistOrder": 84,
    "connectsTo": [
      "vacuum-tubes-to-silicon-chip",
      "yuri-gagarin-vostok-1-1961"
    ],
    "sources": [
      {
        "label": "Wikipedia — Katherine Johnson",
        "url": "https://en.wikipedia.org/wiki/Katherine_Johnson"
      },
      {
        "label": "Wikipedia — Mercury-Atlas 6",
        "url": "https://en.wikipedia.org/wiki/Mercury-Atlas_6"
      }
    ],
    "imageArticles": [
      "Friendship 7"
    ],
    "images": [],
    "summary": [
      "Mathematician Katherine Johnson worked at NACA/NASA calculating orbital trajectories and launch/return windows.",
      "Early electronic computers were new and unfamiliar to many astronauts and engineers.",
      "Before his February 1962 Friendship 7 orbital flight, John Glenn asked Johnson to double-check the computer's orbital numbers by hand."
    ],
    "story": [
      "Putting a spacecraft into orbit and bringing it down in the right spot takes exact orbital math—calculating paths, speeds, and reentry angles.",
      "At NASA, mathematician Katherine Johnson worked on orbital trajectory calculations, earning a reputation for careful, reliable numbers. Before astronaut John Glenn launched aboard Friendship 7 in February 1962 to become the first American to orbit Earth, he asked that Johnson personally verify the electronic computer's orbital coordinates—and he didn't want to lift off until she gave the go-ahead."
    ]
  },
  {
    "id": "first-spacewalk-alexei-leonov-1965",
    "title": "The First Spacewalk",
    "category": "Space exploration",
    "playlistOrder": 85,
    "connectsTo": [
      "magdeburg-hemispheres-1650s",
      "yuri-gagarin-vostok-1-1961"
    ],
    "sources": [
      {
        "label": "Wikipedia — Voskhod 2",
        "url": "https://en.wikipedia.org/wiki/Voskhod_2"
      }
    ],
    "imageArticles": [
      "Voskhod 2"
    ],
    "images": [],
    "summary": [
      "On March 18, 1965, cosmonaut Alexei Leonov exited Voskhod 2 for about 12 minutes, becoming the first person to walk in space.",
      "In the vacuum of space, his pressurized spacesuit expanded and stiffened, making it hard to re-enter the small airlock.",
      "Leonov carefully bled a little pressure from his suit so he could bend and pull himself back inside safely."
    ],
    "story": [
      "Going outside a spacecraft in the vacuum of space—an extravehicular activity, or spacewalk—tested whether a person in a spacesuit could move and get back inside safely.",
      "On March 18, 1965, Alexei Leonov floated outside Voskhod 2 tethered to the ship for about twelve minutes. When it was time to return through the narrow hatch, his suit had puffed up and stiffened in the vacuum; he had to release some air pressure inside his suit to make it flexible enough to squeeze back through."
    ]
  },
  {
    "id": "apollo-8-and-earthrise-1968",
    "title": "Apollo 8 and Earthrise",
    "category": "Space exploration",
    "playlistOrder": 86,
    "connectsTo": [
      "apollo-11-first-moon-landing-1969"
    ],
    "sources": [
      {
        "label": "Wikipedia — Apollo 8",
        "url": "https://en.wikipedia.org/wiki/Apollo_8"
      },
      {
        "label": "Wikipedia — Earthrise",
        "url": "https://en.wikipedia.org/wiki/Earthrise"
      }
    ],
    "imageArticles": [
      "Earthrise"
    ],
    "images": [],
    "summary": [
      "In December 1968, Apollo 8 became the first crewed spacecraft to leave Earth orbit and enter lunar orbit, carrying Frank Borman, Jim Lovell, and Bill Anders.",
      "As the crew orbited the Moon and came around from behind it, Earth appeared above the gray lunar horizon.",
      "Bill Anders captured the famous 'Earthrise' photograph, showing a fragile blue-and-white world rising over barren moonscape."
    ],
    "story": [
      "At the end of 1968, astronauts Frank Borman, Jim Lovell, and Bill Anders flew aboard Apollo 8—taking people beyond Earth orbit for the first time all the way to the Moon.",
      "Ten times they looped around the Moon, dipping out of radio contact behind the lunar far side before coming back into view. As the capsule swung around the horizon, astronaut Bill Anders snapped the iconic 'Earthrise' photo showing our colorful Earth rising above the stark, cratered gray surface of the Moon."
    ]
  },
  {
    "id": "apollo-11-first-moon-landing-1969",
    "title": "Apollo 11 and the First Moon Landing",
    "category": "Space exploration",
    "playlistOrder": 87,
    "alreadyTold": true,
    "connectsTo": [
      "galileo-falling-objects-apollo-15",
      "apollo-8-and-earthrise-1968",
      "apollo-13-1970"
    ],
    "sources": [
      {
        "label": "Wikipedia — Apollo 11",
        "url": "https://en.wikipedia.org/wiki/Apollo_11"
      }
    ],
    "imageArticles": [
      "Apollo Lunar Module"
    ],
    "images": [],
    "summary": [
      "On July 20, 1969, lunar module Eagle descended toward the Moon's Sea of Tranquility with Neil Armstrong and Buzz Aldrin while Michael Collins orbited above.",
      "Computer alarms flashed near the end of the descent, and Armstrong took manual control to steer past a boulder-strewn crater toward a smoother spot.",
      "Eagle landed with tens of seconds of fuel remaining, and Armstrong and Aldrin walked on the lunar surface."
    ],
    "story": [
      "On July 20, 1969, astronauts Neil Armstrong and Buzz Aldrin undocked the lunar module Eagle from the command ship where Michael Collins stayed in orbit and began descending toward the Moon.",
      "As Eagle neared the surface, guidance computer alarms sounded and Armstrong saw a rocky crater field with large boulders right where the autopilot was heading. He switched to manual control, flying horizontally to find a flatter patch while mission controllers called out low fuel remaining—touching down safely with little margin to spare before walking on the Moon."
    ]
  },
  {
    "id": "voyager-missions-grand-tour",
    "title": "The Voyager Missions",
    "category": "Space exploration",
    "playlistOrder": 88,
    "connectsTo": [
      "discovery-of-neptune-1846"
    ],
    "sources": [
      {
        "label": "Wikipedia — Voyager program",
        "url": "https://en.wikipedia.org/wiki/Voyager_program"
      }
    ],
    "imageArticles": [
      "Voyager program"
    ],
    "images": [],
    "summary": [
      "Launched in 1977, Voyager 1 and Voyager 2 set out to study the outer solar system and beyond.",
      "A rare alignment of the outer giant planets allowed Voyager 2 to visit Jupiter, Saturn, Uranus, and Neptune using gravity assists.",
      "Both probes continue sending data from interstellar space far beyond the planets."
    ],
    "story": [
      "Launched in 1977, the twin Voyager spacecraft took advantage of a once-every-176-years alignment of the giant outer planets that let a spacecraft swing past one world and use its gravity like a slingshot toward the next.",
      "Voyager 1 visited Jupiter and Saturn (including a close look at Titan), while Voyager 2 visited all four giant planets—Jupiter, Saturn, Uranus, and Neptune—giving humanity our first close-up views of Uranus and Neptune before both probes headed into interstellar space."
    ]
  },
  {
    "id": "hubble-space-telescope-repair-1993",
    "title": "The Repair of the Hubble Space Telescope",
    "category": "Space exploration",
    "playlistOrder": 89,
    "connectsTo": [
      "james-webb-space-telescope-unfolding"
    ],
    "sources": [
      {
        "label": "Wikipedia — Hubble Space Telescope",
        "url": "https://en.wikipedia.org/wiki/Hubble_Space_Telescope"
      },
      {
        "label": "Wikipedia — STS-61",
        "url": "https://en.wikipedia.org/wiki/STS-61"
      }
    ],
    "imageArticles": [
      "Hubble Space Telescope"
    ],
    "images": [],
    "summary": [
      "Launched in 1990, the Hubble Space Telescope avoided Earth's blurry atmosphere, but early images were soft due to a tiny grinding error in its main mirror.",
      "The mirror had been ground slightly too flat at the edge—by about 1/50th the width of a human hair.",
      "In December 1993, space shuttle astronauts on STS-61 installed corrective optics, bringing Hubble's views into sharp focus."
    ],
    "story": [
      "Putting a telescope above Earth's shimmering atmosphere promised crisp views of distant stars and galaxies—until the Hubble Space Telescope sent back blurry pictures after its 1990 launch.",
      "Engineers traced the fuzziness to 'spherical aberration': the main mirror had been ground to the wrong curve by a tiny fraction—about one-fiftieth the thickness of a human hair. Rather than abandon the telescope in orbit, NASA sent shuttle astronauts on a challenging repair mission in December 1993 to install corrective optics, turning Hubble into a sharp-eyed observatory."
    ]
  },
  {
    "id": "mars-rovers-and-ingenuity-helicopter",
    "title": "The Mars Rovers and Helicopter",
    "category": "Space exploration",
    "playlistOrder": 90,
    "connectsTo": [
      "wright-brothers-first-powered-flights-1903"
    ],
    "sources": [
      {
        "label": "Wikipedia — Opportunity (rover)",
        "url": "https://en.wikipedia.org/wiki/Opportunity_(rover)"
      },
      {
        "label": "Wikipedia — Ingenuity (helicopter)",
        "url": "https://en.wikipedia.org/wiki/Ingenuity_(helicopter)"
      }
    ],
    "imageArticles": [
      "Ingenuity (helicopter)"
    ],
    "images": [],
    "summary": [
      "NASA's rover Opportunity landed on Mars in 2004 for a planned 90-day mission and explored for more than 14 years.",
      "Later rovers like Curiosity and Perseverance studied ancient water environments and searched for signs of past habitability.",
      "In 2021, the Ingenuity helicopter—carrying a small swatch of fabric from the 1903 Wright Flyer—made the first powered, controlled flights on another planet."
    ],
    "story": [
      "Driving a robot across another planet means dealing with dust storms, freezing nights, and radio delays that can take many minutes each way.",
      "The rover Opportunity was designed for a 90-day mission on Mars in 2004, yet kept rolling across plains and craters for over fourteen years. Years later, Perseverance arrived in 2021 with Ingenuity, a tiny helicopter that proved powered flight was possible in Mars's thin air—carrying a small piece of wing fabric from the Wright brothers' 1903 airplane."
    ]
  },
  {
    "id": "rosetta-and-philae-comet-landing-2014",
    "title": "Rosetta and the Philae Comet Landing",
    "category": "Space exploration",
    "playlistOrder": 91,
    "connectsTo": [
      "halleys-comet-prediction",
      "rosetta-stone-and-hieroglyphs"
    ],
    "sources": [
      {
        "label": "Wikipedia — Rosetta (spacecraft)",
        "url": "https://en.wikipedia.org/wiki/Rosetta_(spacecraft)"
      },
      {
        "label": "Wikipedia — Philae (spacecraft)",
        "url": "https://en.wikipedia.org/wiki/Philae_(spacecraft)"
      }
    ],
    "imageArticles": [
      "Philae (spacecraft)"
    ],
    "images": [],
    "summary": [
      "ESA's Rosetta spacecraft chased Comet 67P/Churyumov-Gerasimenko for a decade before entering orbit around it in 2014.",
      "In November 2014, the Philae lander separated to touch down on the comet's low-gravity surface.",
      "Harpoons didn't fire as planned, so Philae bounced twice and settled in shadow, running on battery power before waking intermittently."
    ],
    "story": [
      "Landing on a comet hurtling through space is like trying to dock with a fast-moving, bumpy iceberg only a few miles across, where gravity is so weak that a gentle push could send a lander floating off.",
      "After a ten-year journey, the European Space Agency's Rosetta spacecraft reached Comet 67P in 2014 and released the Philae lander. When Philae's anchoring harpoons didn't fire on touchdown, it bounced twice and came to rest tilted in the shade of a cliff, giving scientists a tense race to gather data before its primary battery ran down."
    ]
  },
  {
    "id": "rockets-that-land-booster-recovery",
    "title": "Rockets That Land",
    "category": "Space exploration",
    "playlistOrder": 92,
    "connectsTo": [
      "goddard-rocket-cabbage-field-1926"
    ],
    "sources": [
      {
        "label": "Wikipedia — Falcon 9",
        "url": "https://en.wikipedia.org/wiki/Falcon_9"
      },
      {
        "label": "Wikipedia — Reusable launch vehicle",
        "url": "https://en.wikipedia.org/wiki/Reusable_launch_vehicle"
      }
    ],
    "imageArticles": [
      "Falcon 9"
    ],
    "images": [],
    "summary": [
      "For decades, orbital rocket boosters fell into the ocean or burned up after a single launch.",
      "Reusing boosters promised lower launch costs, requiring precision steering, reigniting engines, and landing upright on a pad or ocean droneship.",
      "After test crashes, SpaceX landed a Falcon 9 first-stage booster upright on solid ground in December 2015 and soon began landing boosters on ocean barges."
    ],
    "story": [
      "For almost the entire history of spaceflight, giant rocket boosters were one-use hardware—dropping away after pushing a payload toward orbit and getting used once.",
      "Landing a tall booster upright back on Earth takes careful balance, grid fins, and relighting engines in midair without tipping over. After fiery test failures, a Falcon 9 first stage nailed an upright ground landing in December 2015, and reusable boosters soon became routine for orbital launches."
    ]
  },
  {
    "id": "james-webb-space-telescope-unfolding",
    "title": "The James Webb Space Telescope",
    "category": "Space exploration",
    "playlistOrder": 93,
    "connectsTo": [
      "hubble-space-telescope-repair-1993"
    ],
    "sources": [
      {
        "label": "Wikipedia — James Webb Space Telescope",
        "url": "https://en.wikipedia.org/wiki/James_Webb_Space_Telescope"
      }
    ],
    "imageArticles": [
      "James Webb Space Telescope"
    ],
    "images": [],
    "summary": [
      "To observe faint infrared light from distant galaxies and dusty nurseries, the James Webb Space Telescope needed a large segmented mirror and a multi-layer sunshield.",
      "Its 6.5-meter gold-coated mirror was too wide to fit unfolded inside a rocket fairing.",
      "After launching in December 2021 toward a point about a million miles from Earth, it unfolded dozens of parts step by step far beyond astronaut reach."
    ],
    "story": [
      "A bigger telescope mirror gathers more faint light from deep space, but a mirror 21 feet (6.5 meters) across won't fit wide open inside a rocket nosecone.",
      "Engineers designed the James Webb Space Telescope to fold up neatly for launch in December 2021 and unfold itself on the way to an orbit about a million miles from Earth—far past where astronauts could ever go with a wrench. Tensioning a five-layer sunshield and locking eighteen hexagonal mirror segments into alignment made its deployment one of spaceflight's highest-stakes unfolding acts."
    ]
  },
  {
    "id": "polynesian-navigators-and-hokulea",
    "title": "The Polynesian Navigators",
    "category": "Voyages and maps",
    "playlistOrder": 94,
    "connectsTo": [
      "captain-cook-transit-of-venus-and-tupaia"
    ],
    "sources": [
      {
        "label": "Wikipedia — Polynesian navigation",
        "url": "https://en.wikipedia.org/wiki/Polynesian_navigation"
      },
      {
        "label": "Wikipedia — Hōkūleʻa",
        "url": "https://en.wikipedia.org/wiki/H%C5%8Dk%C5%ABle%CA%BBa"
      }
    ],
    "imageArticles": [
      "Hōkūleʻa"
    ],
    "images": [],
    "summary": [
      "Centuries ago, Polynesian voyagers settled islands across a vast triangle of the Pacific Ocean using open canoes.",
      "Wayfinders navigated without compasses or charts by reading stars, ocean swells, wind patterns, and seabirds.",
      "In 1976, the double-hulled canoe Hōkūleʻa sailed from Hawaii to Tahiti using traditional non-instrument navigation guided by Mau Piailug."
    ],
    "story": [
      "Across the huge expanse of the Pacific Ocean, tiny islands are separated by hundreds or thousands of miles of open water—yet ancestors of Polynesians found and settled them long before magnetic compasses or modern instruments.",
      "Wayfinders memorized star paths rising and setting on the horizon, felt subtle swells reflected off unseen islands, and watched bird flight paths at dawn and dusk. In 1976, master navigator Mau Piailug guided the voyaging canoe Hōkūleʻa from Hawaii to Tahiti without instruments, helping spark a cultural revival of traditional navigation."
    ]
  },
  {
    "id": "vikings-in-america-lanse-aux-meadows",
    "title": "The Vikings in America",
    "category": "Voyages and maps",
    "playlistOrder": 95,
    "connectsTo": [
      "columbus-size-of-the-world-1492"
    ],
    "sources": [
      {
        "label": "Wikipedia — L'Anse aux Meadows",
        "url": "https://en.wikipedia.org/wiki/L'Anse_aux_Meadows"
      },
      {
        "label": "Wikipedia — Vinland",
        "url": "https://en.wikipedia.org/wiki/Vinland"
      }
    ],
    "imageArticles": [
      "L'Anse aux Meadows"
    ],
    "images": [],
    "summary": [
      "Norse sagas told of Leif Erikson and other voyagers sailing west from Greenland to a place called Vinland around AD 1000.",
      "For centuries some wondered if Vinland was purely saga legend.",
      "In the 1960s, Helge and Anne Stine Ingstad excavated Norse-style turf buildings at L'Anse aux Meadows in Newfoundland, confirming Vikings reached North America centuries before Columbus."
    ],
    "story": [
      "Icelandic sagas written down centuries later told stories of Norse sailors—including Leif Erikson—sailing west from Greenland around the year 1000 to lands with timber, meadows, and wild grapes they called Vinland.",
      "Many historians wondered how much was myth until explorers Helge and Anne Stine Ingstad followed coastal clues to northern Newfoundland in the 1960s. Excavations at L'Anse aux Meadows uncovered Norse-style sod buildings, workshop remains, and artifacts proving Vikings had crossed to North America nearly five hundred years before Columbus."
    ]
  },
  {
    "id": "ibn-battuta-thirty-year-journeys",
    "title": "Ibn Battuta",
    "category": "Voyages and maps",
    "playlistOrder": 96,
    "connectsTo": [
      "mansa-musa-pilgrimage-to-mecca-1324",
      "zheng-he-treasure-fleets-1400s"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ibn Battuta",
        "url": "https://en.wikipedia.org/wiki/Ibn_Battuta"
      }
    ],
    "imageArticles": [
      "Ibn Battuta"
    ],
    "images": [],
    "summary": [
      "In 1325, 21-year-old scholar Ibn Battuta left Tangier in Morocco for the hajj pilgrimage to Mecca.",
      "Instead of heading straight home, he kept traveling across North Africa, East Africa, the Middle East, Central and South Asia, and China over nearly thirty years.",
      "His dictated travel account (the Rihla) offers a vivid window into medieval trade routes and societies."
    ],
    "story": [
      "In 1325, a 21-year-old legal scholar named Ibn Battuta set out from Tangier in Morocco on what he expected would be a pilgrimage to Mecca.",
      "Once on the road, he kept going—traveling roughly 75,000 miles over nearly three decades across much of the Islamic world and beyond, from Mali and East Africa to India and China. Recorded later in the Rihla, his travels show how caravan trails, sea lanes, and traveler networks linked distant regions long before modern travel."
    ]
  },
  {
    "id": "zheng-he-treasure-fleets-1400s",
    "title": "Zheng He's Treasure Fleets",
    "category": "Voyages and maps",
    "playlistOrder": 97,
    "connectsTo": [
      "columbus-size-of-the-world-1492",
      "ibn-battuta-thirty-year-journeys"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ming treasure voyages",
        "url": "https://en.wikipedia.org/wiki/Ming_treasure_voyages"
      },
      {
        "label": "Wikipedia — Zheng He",
        "url": "https://en.wikipedia.org/wiki/Zheng_He"
      }
    ],
    "imageArticles": [
      "Ming treasure voyages"
    ],
    "images": [],
    "summary": [
      "In the early 1400s under Ming emperors, Admiral Zheng He led large ocean voyages across the South China Sea and Indian Ocean.",
      "Massive multi-masted ships carried crew, diplomats, and trade goods as far as Arabia and the East African coast, returning with exotic gifts such as a giraffe.",
      "Later Ming court shifts ended the grand treasure voyages."
    ],
    "story": [
      "In the early 1400s, Ming China sent out huge maritime expeditions commanded by Zheng He, featuring large multi-decked ships and crews numbering in the tens of thousands across the series of voyages.",
      "Their routes reached Southeast Asia, India, the Persian Gulf, and East Africa, trading porcelain, silk, and goods while bringing back foreign envoys and curious animals—including a giraffe sent from East Africa that amazed onlookers at the imperial court before court priorities shifted away from ocean voyages."
    ]
  },
  {
    "id": "captain-cook-transit-of-venus-and-tupaia",
    "title": "Captain Cook and the Transit of Venus",
    "category": "Voyages and maps",
    "playlistOrder": 98,
    "connectsTo": [
      "james-lind-scurvy-1747",
      "john-harrison-longitude-clocks",
      "polynesian-navigators-and-hokulea"
    ],
    "sources": [
      {
        "label": "Wikipedia — First voyage of James Cook",
        "url": "https://en.wikipedia.org/wiki/First_voyage_of_James_Cook"
      },
      {
        "label": "Wikipedia — Tupaia (navigator)",
        "url": "https://en.wikipedia.org/wiki/Tupaia_(navigator)"
      },
      {
        "label": "Wikipedia — 1769 transit of Venus",
        "url": "https://en.wikipedia.org/wiki/1769_transit_of_Venus"
      }
    ],
    "imageArticles": [
      "First voyage of James Cook"
    ],
    "images": [],
    "summary": [
      "In 1769, James Cook sailed aboard HMS Endeavour to Tahiti to observe the transit of Venus across the Sun, a rare alignment used to help gauge solar system distances.",
      "At Tahiti, the skilled Polynesian navigator and priest Tupaia joined the expedition.",
      "Tupaia drew a detailed chart showing dozens of Pacific islands and sailing bearings across thousands of miles."
    ],
    "story": [
      "In 1769, astronomers around the world watched a rare 'transit of Venus'—when Venus passes directly across the face of the Sun—hoping combined measurements from different places would help calculate the distance from Earth to the Sun.",
      "Lieutenant James Cook sailed to Tahiti on HMS Endeavour for the observation, and there met Tupaia, a knowledgeable Polynesian navigator who came aboard. Working with Cook and others, Tupaia sketched a remarkable map of islands across a huge stretch of the Pacific, showing traditional geographic knowledge that surprised European officers."
    ]
  },
  {
    "id": "lewis-and-clark-and-sacagawea",
    "title": "Lewis and Clark",
    "category": "Voyages and maps",
    "playlistOrder": 99,
    "connectsTo": [
      "search-for-franklin-expedition-erebus-terror"
    ],
    "sources": [
      {
        "label": "Wikipedia — Lewis and Clark Expedition",
        "url": "https://en.wikipedia.org/wiki/Lewis_and_Clark_Expedition"
      },
      {
        "label": "Wikipedia — Sacagawea",
        "url": "https://en.wikipedia.org/wiki/Sacagawea"
      }
    ],
    "imageArticles": [
      "Lewis and Clark Expedition"
    ],
    "images": [],
    "summary": [
      "After the 1803 Louisiana Purchase, Meriwether Lewis and William Clark led the Corps of Discovery (1804–1806) from near St. Louis to the Pacific coast and back.",
      "The expedition mapped rivers and mountains, recorded plants and animals, and met many Indigenous nations.",
      "Sacagawea, a Lemhi Shoshone woman traveling with her infant son Jean Baptiste, helped translate and navigate key encounters, including obtaining horses in Shoshone country."
    ],
    "story": [
      "In 1804, Meriwether Lewis and William Clark set out up the Missouri River with the Corps of Discovery to map the newly expanded western lands of the United States and find a practical water route to the Pacific.",
      "Crossing prairies, the Bitterroot Mountains, and the Columbia River took more than two years of hard work, cold camps, and careful note-taking. Along the way, Sacagawea—a Shoshone woman traveling with her baby—helped with translation and local knowledge, and recognizing Shoshone people helped secure horses needed to cross the mountains."
    ]
  },
  {
    "id": "search-for-franklin-expedition-erebus-terror",
    "title": "The Search for the Franklin Expedition",
    "category": "Voyages and maps",
    "playlistOrder": 100,
    "connectsTo": [
      "lewis-and-clark-and-sacagawea",
      "race-to-the-south-pole-amundsen-scott"
    ],
    "sources": [
      {
        "label": "Wikipedia — Franklin's lost expedition",
        "url": "https://en.wikipedia.org/wiki/Franklin's_lost_expedition"
      }
    ],
    "imageArticles": [
      "HMS Erebus (1826)"
    ],
    "images": [],
    "summary": [
      "In 1845, Sir John Franklin sailed with HMS Erebus and HMS Terror to chart the final stretch of the Northwest Passage in the Arctic.",
      "Both ships became beset in sea ice near King William Island, and all 129 men were lost.",
      "Inuit oral histories preserved clues about the ships and surviving crew members, helping guide searches that located Erebus (2014) and Terror (2016)."
    ],
    "story": [
      "In May 1845, British explorer Sir John Franklin set off with two reinforced ships, HMS Erebus and HMS Terror, to find a navigable Northwest Passage linking the Atlantic and Pacific through Arctic ice.",
      "When the ships didn't return, dozens of search expeditions scoured the Arctic—and Inuit oral histories passed down over generations preserved crucial details about men walking south, camps, and wrecked ships. Modern sonar searches using those clues found the wreck of Erebus in 2014 and Terror in 2016."
    ]
  },
  {
    "id": "nellie-bly-72-day-race-1889",
    "title": "Nellie Bly's Race Around the World",
    "category": "Voyages and maps",
    "playlistOrder": 101,
    "connectsTo": [
      "magellan-voyage-1519"
    ],
    "sources": [
      {
        "label": "Wikipedia — Nellie Bly",
        "url": "https://en.wikipedia.org/wiki/Nellie_Bly"
      }
    ],
    "imageArticles": [
      "Around the World in Eighty Days"
    ],
    "images": [],
    "summary": [
      "In Jules Verne's 1873 novel Around the World in Eighty Days, Phileas Fogg travels around the globe in 80 days.",
      "In November 1889, investigative reporter Nellie Bly (Elizabeth Jane Cochran) set out from New York to beat 80 days using steamships and trains.",
      "She finished in 72 days, 6 hours, and 11 minutes—even visiting Jules Verne in Amiens along the way."
    ],
    "story": [
      "In Jules Verne's adventure novel Around the World in Eighty Days, the fictional traveler Phileas Fogg pulls off a globe-trotting trip in eighty days—a feat many readers thought was pure fiction.",
      "In November 1889, newspaper reporter Nellie Bly set out from New Jersey and New York on a real-world race to beat eighty days, traveling light with one small bag and catching steamers, trains, and ferries across oceans and continents. She stopped to visit Jules Verne in France and made it back in just over 72 days."
    ]
  },
  {
    "id": "race-to-the-south-pole-amundsen-scott",
    "title": "The Race to the South Pole",
    "category": "Voyages and maps",
    "playlistOrder": 102,
    "connectsTo": [
      "nome-serum-run-1925",
      "search-for-franklin-expedition-erebus-terror",
      "shackleton-endurance-expedition-1914",
      "everest-1953-hillary-and-tenzing"
    ],
    "sources": [
      {
        "label": "Wikipedia — Amundsen's South Pole expedition",
        "url": "https://en.wikipedia.org/wiki/Amundsen's_South_Pole_expedition"
      },
      {
        "label": "Wikipedia — Terra Nova Expedition",
        "url": "https://en.wikipedia.org/wiki/Terra_Nova_Expedition"
      }
    ],
    "imageArticles": [
      "South Pole"
    ],
    "images": [],
    "summary": [
      "In 1911, Roald Amundsen and Robert Falcon Scott raced to reach the geographic South Pole in Antarctica.",
      "Amundsen used ski travel, sled dogs, and carefully cached depots, reaching the pole in December 1911 and returning safely.",
      "Scott's team reached the pole weeks later in January 1912, but ran into severe weather, cold, and supply shortages on the return march and perished."
    ],
    "story": [
      "In 1911, two expeditions set out from opposite sides of Antarctica's Ross Ice Shelf in a tense race to reach the South Pole.",
      "Norwegian explorer Roald Amundsen relied on light sledges, skilled skiers, and sled dogs, laying food depots ahead of time and reaching the pole on December 14, 1911 before returning safely. Britain's Robert Falcon Scott reached the pole on January 17, 1912—only to find Amundsen's flag—and faced brutal blizzards, frostbite, and dwindling rations on the long walk back."
    ]
  },
  {
    "id": "everest-1953-hillary-and-tenzing",
    "title": "The 1953 Ascent of Mount Everest",
    "category": "Voyages and maps",
    "playlistOrder": 103,
    "connectsTo": [
      "deepest-place-in-the-ocean-trieste-1960",
      "race-to-the-south-pole-amundsen-scott"
    ],
    "sources": [
      {
        "label": "Wikipedia — 1953 British Mount Everest expedition",
        "url": "https://en.wikipedia.org/wiki/1953_British_Mount_Everest_expedition"
      }
    ],
    "imageArticles": [
      "Mount Everest"
    ],
    "images": [],
    "summary": [
      "Standing above 29,000 feet on the Nepal-Tibet border, Mount Everest had defeated earlier expeditions due to extreme altitude, wind, and ice.",
      "On May 29, 1953, New Zealander Edmund Hillary and Sherpa mountaineer Tenzing Norgay reached the summit as part of John Hunt's British expedition.",
      "Careful team support from climbers and Sherpas up the Khumbu Icefall and ridges made the final push possible."
    ],
    "story": [
      "For decades, climbers tried to reach the top of Mount Everest—the highest point on Earth above 29,000 feet—only to be turned back by thin air, subzero winds, steep icefalls, and exhaustion.",
      "In spring 1953, a large team led by John Hunt worked step by step up the treacherous Khumbu Icefall and high ridges, setting up camps and oxygen bottles. On May 29, 1953, Edmund Hillary and Tenzing Norgay climbed from the final high camp to stand together on the summit."
    ]
  },
  {
    "id": "deepest-place-in-the-ocean-trieste-1960",
    "title": "The Deepest Place in the Ocean",
    "category": "Voyages and maps",
    "playlistOrder": 104,
    "connectsTo": [
      "everest-1953-hillary-and-tenzing",
      "finding-the-titanic-robert-ballard-1985"
    ],
    "sources": [
      {
        "label": "Wikipedia — Trieste (bathyscaphe)",
        "url": "https://en.wikipedia.org/wiki/Trieste_(bathyscaphe)"
      },
      {
        "label": "Wikipedia — Challenger Deep",
        "url": "https://en.wikipedia.org/wiki/Challenger_Deep"
      }
    ],
    "imageArticles": [
      "Trieste (bathyscaphe)"
    ],
    "images": [],
    "summary": [
      "Challenger Deep in the Mariana Trench plunges nearly seven miles (about 11 km) beneath the ocean surface, where water pressure crushes ordinary hulls.",
      "On January 23, 1960, Jacques Piccard and Don Walsh descended in the bathyscaphe Trieste.",
      "During the descent a loud crack sounded in an outer viewing window, yet they reached the bottom safely and returned."
    ],
    "story": [
      "At the bottom of the Mariana Trench in the Pacific lies Challenger Deep—nearly seven miles down, where crushing water pressure presses with thousands of pounds per square inch.",
      "On January 23, 1960, Jacques Piccard and U.S. Navy Lieutenant Don Walsh rode inside the small spherical cabin of the bathyscaphe Trieste, suspended below a giant float filled with gasoline that resisted compression. Hearing a sharp crack in an outer acrylic window near 30,000 feet gave them a scare, yet they reached the ocean floor and came back up safely."
    ]
  },
  {
    "id": "eruption-of-vesuvius-ad-79-pliny",
    "title": "The Eruption of Vesuvius",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 105,
    "connectsTo": [
      "mount-st-helens-eruption-1980",
      "krakatoa-eruption-1883"
    ],
    "sources": [
      {
        "label": "Wikipedia — Eruption of Mount Vesuvius in 79 AD",
        "url": "https://en.wikipedia.org/wiki/Eruption_of_Mount_Vesuvius_in_79_AD"
      },
      {
        "label": "Wikipedia — Pliny the Younger",
        "url": "https://en.wikipedia.org/wiki/Pliny_the_Younger"
      }
    ],
    "imageArticles": [
      "Mount Vesuvius"
    ],
    "images": [],
    "summary": [
      "In AD 79, Mount Vesuvius erupted violently above the Bay of Naples, burying Pompeii and Herculaneum in ash and volcanic flows.",
      "Teenager Pliny the Younger watched the towering ash cloud from Misenum and later wrote two famous letters describing it.",
      "His uncle, Pliny the Elder, sailed across the bay to rescue friends and neighbors and died near Stabiae."
    ],
    "story": [
      "For centuries, people around the Bay of Naples farmed fertile slopes near Mount Vesuvius without realizing the quiet mountain was a volcano.",
      "In AD 79, Vesuvius erupted with a huge column of ash and rock, burying nearby towns like Pompeii and Herculaneum. Seventeen-year-old Pliny the Younger watched the dark cloud rise from across the bay and later wrote letters describing the ashfall and shaking, while his uncle Pliny the Elder sailed ships toward the coast to help evacuate people and never returned."
    ]
  },
  {
    "id": "sinking-and-recovery-of-the-vasa",
    "title": "The Sinking and Recovery of the Vasa",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 106,
    "connectsTo": [
      "archimedes-crown-buoyancy",
      "spanish-armada-1588"
    ],
    "sources": [
      {
        "label": "Wikipedia — Vasa (ship)",
        "url": "https://en.wikipedia.org/wiki/Vasa_(ship)"
      }
    ],
    "imageArticles": [
      "Vasa (ship)"
    ],
    "images": [],
    "summary": [
      "Built for King Gustav II Adolph of Sweden, the warship Vasa set sail on August 10, 1628, in Stockholm harbor.",
      "A gust of wind heeled the ship over, water poured through open lower gunports, and Vasa sank within minutes on its maiden voyage.",
      "Raised in 1961 and preserved in a Stockholm museum, the hull offers an extraordinary look at 17th-century shipbuilding and life aboard."
    ],
    "story": [
      "On August 10, 1628, crowds gathered in Stockholm harbor to watch the grand maiden voyage of the warship Vasa, decorated with carved wooden statues and armed with dozens of heavy bronze cannons.",
      "Barely a mile into the harbor, a breeze tilted the ship, water rushed in through open lower cannon ports, and Vasa sank in minutes right before onlookers' eyes. The ship was too top-heavy with too little ballast for its tall rig and heavy guns—and when engineers raised the well-preserved hull in 1961, it became a time capsule of 17th-century life."
    ]
  },
  {
    "id": "great-fire-of-london-1666",
    "title": "The Great Fire of London",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 107,
    "connectsTo": [
      "san-francisco-earthquake-1906",
      "great-stink-london-sewers-1858"
    ],
    "sources": [
      {
        "label": "Wikipedia — Great Fire of London",
        "url": "https://en.wikipedia.org/wiki/Great_Fire_of_London"
      }
    ],
    "imageArticles": [
      "Great Fire of London"
    ],
    "images": [],
    "summary": [
      "Starting early on September 2, 1666, in Thomas Farriner's bakery on Pudding Lane, a fire spread through closely packed timber houses and dry winds.",
      "It burned for four days, destroying tens of thousands of homes and landmarks like St. Paul's Cathedral.",
      "Diarist Samuel Pepys recorded the chaos—including burying his prized Parmesan cheese in his garden—and London rebuilt largely in brick and stone."
    ],
    "story": [
      "Early on Sunday, September 2, 1666, a spark in a baker's shop on Pudding Lane in London caught hold in dry weather and strong winds.",
      "Because so many houses were built of timber with overhanging upper floors packed close together, the fire jumped from roof to roof and burned for four days across much of the old city. Diarist Samuel Pepys wrote about people loading boats with goods—and burying a big wheel of Parmesan cheese and wine in his backyard to keep them safe before London rebuilt in brick and stone."
    ]
  },
  {
    "id": "krakatoa-eruption-1883",
    "title": "Krakatoa",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 108,
    "connectsTo": [
      "eruption-of-vesuvius-ad-79-pliny",
      "the-bicycle-karl-drais-1817",
      "tilly-smith-2004-tsunami"
    ],
    "sources": [
      {
        "label": "Wikipedia — 1883 eruption of Krakatoa",
        "url": "https://en.wikipedia.org/wiki/1883_eruption_of_Krakatoa"
      }
    ],
    "imageArticles": [
      "1883 eruption of Krakatoa"
    ],
    "images": [],
    "summary": [
      "In August 1883, the volcanic island of Krakatoa (Krakatau) between Java and Sumatra erupted catastrophically.",
      "Explosions were heard thousands of miles away, and tsunamis hit nearby coasts.",
      "Fine volcanic ash injected high into the atmosphere created vivid red and orange sunrises and sunsets around the world for months."
    ],
    "story": [
      "In August 1883, the volcano on the island of Krakatoa—between Java and Sumatra in what is now Indonesia—built to a series of massive explosions.",
      "The roar was heard astonishingly far away across the Indian Ocean, and towering tsunamis swept nearby shores. High-altitude volcanic dust spread around the globe, turning sunsets fiery red for months afterward and inspiring sky watchers and artists alike."
    ]
  },
  {
    "id": "san-francisco-earthquake-1906",
    "title": "The 1906 San Francisco Earthquake",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 109,
    "connectsTo": [
      "plate-tectonics-wegener-tharp",
      "great-fire-of-london-1666"
    ],
    "sources": [
      {
        "label": "Wikipedia — 1906 San Francisco earthquake",
        "url": "https://en.wikipedia.org/wiki/1906_San_Francisco_earthquake"
      }
    ],
    "imageArticles": [
      "1906 San Francisco earthquake"
    ],
    "images": [],
    "summary": [
      "At 5:12 AM on April 18, 1906, a major earthquake struck along the San Andreas Fault near San Francisco.",
      "Strong shaking toppled buildings and ruptured underground water mains.",
      "Fires broke out across the city and burned for days without full water pressure before rebuilding reshaped San Francisco."
    ],
    "story": [
      "At 5:12 in the morning on April 18, 1906, a powerful earthquake tore along the San Andreas Fault, shaking San Francisco violently for roughly forty-five seconds.",
      "The ground movement damaged many buildings and snapped water mains underground. Without steady water pressure to fight spreading blazes, fires burned for three days across neighborhoods and the waterfront—followed by a massive rebuilding effort that reshaped the city."
    ]
  },
  {
    "id": "titanic-and-its-sister-ships",
    "title": "The Titanic and Its Sister Ships",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 110,
    "alreadyTold": true,
    "connectsTo": [
      "marconi-radio-and-titanic",
      "finding-the-titanic-robert-ballard-1985",
      "shackleton-endurance-expedition-1914"
    ],
    "sources": [
      {
        "label": "Wikipedia — Olympic-class ocean liner",
        "url": "https://en.wikipedia.org/wiki/Olympic-class_ocean_liner"
      },
      {
        "label": "Wikipedia — Violet Jessop",
        "url": "https://en.wikipedia.org/wiki/Violet_Jessop"
      }
    ],
    "imageArticles": [
      "Olympic-class ocean liner"
    ],
    "images": [],
    "summary": [
      "Between 1910 and 1914, the White Star Line launched three giant sister ships from the same shipyard in Belfast: Olympic, Titanic, and Britannic.",
      "Olympic sailed for 24 years and earned the nickname \"Old Reliable\"; Titanic struck an iceberg on its first voyage in April 1912 and sank with more than 1,500 people lost.",
      "Britannic became a hospital ship in the First World War and sank after hitting a mine in 1916, but most people aboard were rescued."
    ],
    "story": [
      "In a shipyard in Belfast, workers built three enormous sister ships for the White Star Line, one after another: Olympic, Titanic, and Britannic. They were among the biggest moving objects people had ever made.",
      "Olympic went to sea first, in 1911, and carried passengers across the Atlantic for twenty-four years, earning the nickname \"Old Reliable.\" Titanic was next. On its very first voyage, late on the night of April 14, 1912, it struck an iceberg in the North Atlantic and sank early the next morning. There were not enough lifeboats for everyone, and more than 1,500 people died.",
      "Britannic was finished during the First World War and became a hospital ship. In 1916 it hit a mine in the Aegean Sea and sank in under an hour, but this time there were plenty of lifeboats, and almost everyone aboard was rescued. One stewardess, Violet Jessop, was on Olympic when it collided with a warship, survived Titanic, and survived Britannic too."
    ]
  },
  {
    "id": "shackleton-endurance-expedition-1914",
    "title": "Shackleton's Endurance Expedition",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 111,
    "connectsTo": [
      "race-to-the-south-pole-amundsen-scott",
      "titanic-and-its-sister-ships"
    ],
    "sources": [
      {
        "label": "Wikipedia — Imperial Trans-Antarctic Expedition",
        "url": "https://en.wikipedia.org/wiki/Imperial_Trans-Antarctic_Expedition"
      },
      {
        "label": "Wikipedia — Endurance (1912 ship)",
        "url": "https://en.wikipedia.org/wiki/Endurance_(1912_ship)"
      }
    ],
    "imageArticles": [
      "Endurance (1912 ship)"
    ],
    "images": [],
    "summary": [
      "In 1914, Ernest Shackleton's ship Endurance sailed for Antarctica, but it froze into the sea ice of the Weddell Sea before the crew could land.",
      "After the ice crushed and sank the ship in November 1915, the 28 men camped on drifting ice and then rowed lifeboats to Elephant Island.",
      "Shackleton and five others sailed a small lifeboat about 800 miles to South Georgia, crossed its mountains on foot, and returned to rescue every man in August 1916."
    ],
    "story": [
      "In 1914, the explorer Ernest Shackleton sailed for Antarctica aboard a wooden ship called Endurance. His plan was to be the first to cross the whole continent on foot. But before his crew could even land, the sea froze around the ship and held it tight in the ice of the Weddell Sea.",
      "For months the ice drifted and squeezed, until in November 1915 it crushed Endurance and the ship sank. The 28 men camped on floating ice, then rowed three small lifeboats to a rocky, empty place called Elephant Island.",
      "Nobody would ever look for them there, so Shackleton and five others set off in one lifeboat, the James Caird, across about 800 miles of the stormiest ocean on Earth to the island of South Georgia. They then hiked over its icy mountains to a whaling station. In August 1916, Shackleton came back for the men on Elephant Island, and every member of the Endurance crew survived. In 2022, explorers found the wreck of Endurance nearly 10,000 feet down, still remarkably whole."
    ]
  },
  {
    "id": "mount-st-helens-eruption-1980",
    "title": "The 1980 Eruption of Mount St. Helens",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 112,
    "connectsTo": [
      "plate-tectonics-wegener-tharp",
      "eruption-of-vesuvius-ad-79-pliny"
    ],
    "sources": [
      {
        "label": "Wikipedia — 1980 eruption of Mount St. Helens",
        "url": "https://en.wikipedia.org/wiki/1980_eruption_of_Mount_St._Helens"
      }
    ],
    "imageArticles": [
      "1980 eruption of Mount St. Helens"
    ],
    "images": [],
    "summary": [
      "In spring 1980, magma pushing up inside Mount St. Helens in Washington caused a noticeable bulge on the north flank and frequent earthquakes.",
      "On May 18, 1980, an earthquake triggered a massive landslide on the bulge, releasing a lateral blast and tall ash column.",
      "Scientists watched how plants, insects, and animals gradually returned to the blasted landscape over subsequent years."
    ],
    "story": [
      "In the spring of 1980, scientists monitoring Mount St. Helens in Washington state saw a huge bulge swelling on the mountain's north side as magma pushed upward, accompanied by earthquakes and small steam puffs.",
      "On the morning of May 18, 1980, a magnitude 5.1 earthquake sent the weakened north face sliding away in a giant landslide, uncorking a sideways blast that leveled forests and sending a towering ash plume into the sky. In the decades since, ecologists have watched hardy plants, burrowing creatures, and streams slowly return to the reshaped slopes."
    ]
  },
  {
    "id": "tilly-smith-2004-tsunami",
    "title": "Tilly Smith and the Tsunami",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 113,
    "connectsTo": [
      "plate-tectonics-wegener-tharp",
      "krakatoa-eruption-1883"
    ],
    "sources": [
      {
        "label": "Wikipedia — Tilly Smith",
        "url": "https://en.wikipedia.org/wiki/Tilly_Smith"
      },
      {
        "label": "Wikipedia — 2004 Indian Ocean earthquake and tsunami",
        "url": "https://en.wikipedia.org/wiki/2004_Indian_Ocean_earthquake_and_tsunami"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "On December 26, 2004, a massive Indian Ocean earthquake triggered devastating tsunamis across coastal regions.",
      "Ten-year-old British schoolgirl Tilly Smith was on Maikhao Beach in Thailand when she saw the water pull back sharply and bubble.",
      "Remembering a school geography lesson on tsunamis and earthquakes, she alerted her parents and hotel staff to get people off the beach."
    ],
    "story": [
      "On December 26, 2004, a huge undersea earthquake off Sumatra sent powerful tsunami waves racing across the Indian Ocean.",
      "On Maikhao Beach in Thailand, ten-year-old Tilly Smith noticed the ocean water drawing way back and bubbling strangely with foam. She had just learned in a school geography class how undersea earthquakes can cause the sea to pull back before a tsunami arrives—and telling her parents and beach staff helped clear people away from the shore in time."
    ]
  },
  {
    "id": "miracle-on-the-hudson-2009",
    "title": "The Landing on the Hudson River",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 114,
    "connectsTo": [
      "chilean-mine-rescue-2010"
    ],
    "sources": [
      {
        "label": "Wikipedia — US Airways Flight 1549",
        "url": "https://en.wikipedia.org/wiki/US_Airways_Flight_1549"
      }
    ],
    "imageArticles": [
      "US Airways Flight 1549"
    ],
    "images": [],
    "summary": [
      "On January 15, 2009, US Airways Flight 1549 took off from LaGuardia Airport in New York and hit a flock of Canada geese shortly after climbout.",
      "The bird strike caused severe thrust loss in both engines, leaving the plane too low and slow to make a runway safely.",
      "Captain Chesley 'Sully' Sullenberger and First Officer Jeffrey Skiles glided the airliner onto the Hudson River, and ferries and boats rescued all 155 people aboard."
    ],
    "story": [
      "Just minutes after taking off from New York's LaGuardia Airport on January 15, 2009, US Airways Flight 1549 flew into a flock of large birds that knocked out thrust in both jet engines.",
      "With the plane losing altitude over busy neighborhoods and lacking enough energy to reach a nearby airport runway, Captain Chesley 'Sully' Sullenberger and First Officer Jeffrey Skiles aimed for the wide Hudson River. They set the airliner down smoothly on the water, and nearby ferries and boats quickly pulled all 155 passengers and crew to safety."
    ]
  },
  {
    "id": "chilean-mine-rescue-2010",
    "title": "The 2010 Chilean Mine Rescue",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 115,
    "connectsTo": [
      "miracle-on-the-hudson-2009",
      "tham-luang-cave-rescue-2018"
    ],
    "sources": [
      {
        "label": "Wikipedia — 2010 Copiapó mining accident",
        "url": "https://en.wikipedia.org/wiki/2010_Copiap%C3%B3_mining_accident"
      }
    ],
    "imageArticles": [
      "2010 Copiapó mining accident"
    ],
    "images": [],
    "summary": [
      "On August 5, 2010, a rockfall trapped 33 miners about 2,300 feet underground inside the San José copper-gold mine in northern Chile.",
      "For 17 days rescuers didn't know if anyone had survived until a narrow borehole reached a refuge room and a note arrived taped to a drill bit.",
      "Engineers drilled a wider rescue shaft ('Plan B') and hoisted all 33 miners up in a narrow capsule on October 13, 2010."
    ],
    "story": [
      "On August 5, 2010, a cave-in at the San José mine in Chile's Atacama Desert trapped thirty-three miners roughly 2,300 feet underground.",
      "For seventeen tense days, families and crews waited while narrow boreholes were drilled toward an underground refuge room; when a small drill bit broke through and was pulled up, a note taped to it read that all thirty-three men were well inside. Over the next weeks, engineers sent food and supplies down a narrow pipe and drilled a wide escape shaft to lift every miner to the surface."
    ]
  },
  {
    "id": "tham-luang-cave-rescue-2018",
    "title": "The 2018 Tham Luang Cave Rescue",
    "category": "Survival, rescue, and disasters",
    "playlistOrder": 116,
    "connectsTo": [
      "chilean-mine-rescue-2010"
    ],
    "sources": [
      {
        "label": "Wikipedia — Tham Luang cave rescue",
        "url": "https://en.wikipedia.org/wiki/Tham_Luang_cave_rescue"
      }
    ],
    "imageArticles": [
      "Tham Luang cave rescue"
    ],
    "images": [],
    "summary": [
      "In June 2018, twelve boys from a youth football (soccer) team and their coach explored the Tham Luang cave system in northern Thailand when monsoon rain flooded the exit.",
      "They retreated deeper inside as water rose, sparking an international search and diving operation.",
      "British cave divers found them alive after more than a week, and a complex multi-day rescue brought all thirteen out safely."
    ],
    "story": [
      "In June 2018, twelve boys from a local soccer team and their 25-year-old coach went into the Tham Luang cave in northern Thailand, and a sudden heavy monsoon rainstorm flooded the tunnels behind them.",
      "Water blocked their path out, sending the group deeper into a dry shelf inside the mountain as divers from Thailand and around the world searched muddy, zero-visibility passages. After more than a week, two British cave divers surfaced to find all thirteen alive—followed by a carefully planned operation that guided every boy and the coach out through flooded caves."
    ]
  },
  {
    "id": "building-great-pyramid-merer-logbook",
    "title": "Building the Great Pyramid",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 117,
    "connectsTo": [
      "deir-el-medina-workers-strike"
    ],
    "sources": [
      {
        "label": "Wikipedia — Diary of Merer",
        "url": "https://en.wikipedia.org/wiki/Diary_of_Merer"
      },
      {
        "label": "Wikipedia — Great Pyramid of Giza",
        "url": "https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza"
      }
    ],
    "imageArticles": [
      "Great Pyramid of Giza"
    ],
    "images": [],
    "summary": [
      "Built for Pharaoh Khufu at Giza around 2560 BC, the Great Pyramid required millions of stone blocks moved and set with precision.",
      "In 2013 archaeologists found papyrus logbooks from the Red Sea coast written by an inspector named Merer.",
      "Merer's logs describe his boat crew hauling fine limestone from Tura to Giza and receiving food rations—showing organized logistics."
    ],
    "story": [
      "The Great Pyramid of Khufu at Giza has stood for around 4,500 years, built from more than two million stone blocks without modern cranes or trucks.",
      "In 2013, archaeologists excavating near the Red Sea at Wadi al-Jarf discovered papyrus sheets from the logbook of a boat captain named Merer, dating to Khufu's reign. The logs record his team transporting white limestone blocks by boat and tracking grain and food rations for the workers, offering a rare firsthand glimpse into how ancient building projects were organized."
    ]
  },
  {
    "id": "deir-el-medina-workers-strike",
    "title": "The Workers' Village at Deir el-Medina",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 118,
    "connectsTo": [
      "building-great-pyramid-merer-logbook",
      "tutankhamuns-tomb-1922"
    ],
    "sources": [
      {
        "label": "Wikipedia — Deir el-Medina",
        "url": "https://en.wikipedia.org/wiki/Deir_el-Medina"
      }
    ],
    "imageArticles": [
      "Deir el-Medina"
    ],
    "images": [],
    "summary": [
      "Skilled artisans, stonemasons, and painters lived at Deir el-Medina in ancient Egypt while carving and decorating royal tombs in the Valley of the Kings.",
      "Thousands of everyday notes on limestone flakes ('ostraca') and papyrus survive from the village, recording workdays, absences, and pay.",
      "During the reign of Ramesses III in the 12th century BC, delayed grain rations sparked one of history's earliest recorded labor strikes."
    ],
    "story": [
      "High-ranking pharaohs left grand temples and monuments, while the skilled craftsmen who carved and painted royal tombs lived in a tucked-away desert village called Deir el-Medina.",
      "Because workers scribbled notes, lists, and receipts on broken limestone chips and papyrus, we know remarkable details about their lives—including one of the earliest documented strikes in history, when delayed grain rations led workers to walk off the job and stage a sit-in until supplies were delivered."
    ]
  },
  {
    "id": "siddhartha-gautama-turning-point",
    "title": "The Life of Siddhartha Gautama",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 119,
    "connectsTo": [
      "ashoka-kalinga-and-rock-edicts"
    ],
    "sources": [
      {
        "label": "Wikipedia — The Buddha",
        "url": "https://en.wikipedia.org/wiki/The_Buddha"
      }
    ],
    "imageArticles": [
      "The Buddha"
    ],
    "images": [],
    "summary": [
      "Traditional accounts tell of Siddhartha Gautama growing up sheltered inside a royal palace in northern India.",
      "Venturing outside, he confronted old age, illness, and death—leading him to leave palace life to seek understanding of suffering.",
      "After years of austere practice and meditation under a bodhi tree, he taught a path centered on mindful living, ethics, and wisdom."
    ],
    "story": [
      "According to Buddhist tradition, Siddhartha Gautama grew up inside comfortable palace walls in northern India, shielded from hardships so he wouldn't turn away from a royal future.",
      "When he went out beyond the palace gates and saw old age, sickness, and death firsthand, the reality of human suffering stayed with him. He gave up his princely life to search for an answer, eventually developing teachings on reducing suffering through ethical action, mental discipline, and insight that spread across Asia."
    ]
  },
  {
    "id": "battle-of-marathon-490-bc",
    "title": "Marathon",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 120,
    "connectsTo": [
      "thermopylae-and-salamis-480-bc",
      "olympic-games-ancient-and-modern",
      "democracy-in-athens-and-ostracism"
    ],
    "sources": [
      {
        "label": "Wikipedia — Battle of Marathon",
        "url": "https://en.wikipedia.org/wiki/Battle_of_Marathon"
      }
    ],
    "imageArticles": [
      "Battle of Marathon"
    ],
    "images": [],
    "summary": [
      "In 490 BC, King Darius I of Persia sent a naval force across the Aegean Sea, landing near Marathon in Attica.",
      "Athenians—joined by a small force from Plataea—faced a larger Persian army.",
      "Using a strong flank formation and a fast charge, the Greeks won the battle, inspiring the modern marathon race named after the run announcing victory."
    ],
    "story": [
      "In 490 BC, a Persian expedition sailed across the Aegean Sea and came ashore at the bay of Marathon, about twenty-five miles from Athens.",
      "Outnumbered and with only a small contingent of allies from Plataea, Athens chose to fight rather than wait behind city walls. By thinning the center of their line and strengthening the flanks, Greek hoplites closed the distance quickly and drove the Persian force back to their ships—giving rise to the legend of a runner carrying word to Athens and the 26.2-mile marathon race."
    ]
  },
  {
    "id": "thermopylae-and-salamis-480-bc",
    "title": "Thermopylae and Salamis",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 121,
    "connectsTo": [
      "battle-of-marathon-490-bc",
      "alexander-the-great-conquests"
    ],
    "sources": [
      {
        "label": "Wikipedia — Battle of Thermopylae",
        "url": "https://en.wikipedia.org/wiki/Battle_of_Thermopylae"
      },
      {
        "label": "Wikipedia — Battle of Salamis",
        "url": "https://en.wikipedia.org/wiki/Battle_of_Salamis"
      }
    ],
    "imageArticles": [
      "Battle of Salamis"
    ],
    "images": [],
    "summary": [
      "Ten years after Marathon, Xerxes led a massive Persian invasion of Greece by land and sea in 480 BC.",
      "A small Greek force led by Sparta's King Leonidas held the narrow coastal pass of Thermopylae for days before being outflanked.",
      "Soon after, allied Greek ships—led largely by Athenian vessels—lured the larger Persian fleet into the narrow strait of Salamis and won a decisive sea battle."
    ],
    "story": [
      "When Persia returned to Greece in 480 BC under King Xerxes with a huge army and fleet, Greek city-states faced a tough choice of where to make a stand.",
      "At the narrow pass of Thermopylae, a small force including Spartans under King Leonidas held off the advancing army for days until a mountain path let Persians get behind them. Weeks later, at the strait of Salamis, Greek warships drew the bigger Persian fleet into tight waters where their numbers couldn't maneuver cleanly, turning the tide of the invasion."
    ]
  },
  {
    "id": "alexander-the-great-conquests",
    "title": "Alexander the Great",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 122,
    "connectsTo": [
      "thermopylae-and-salamis-480-bc",
      "rosetta-stone-and-hieroglyphs"
    ],
    "sources": [
      {
        "label": "Wikipedia — Alexander the Great",
        "url": "https://en.wikipedia.org/wiki/Alexander_the_Great"
      }
    ],
    "imageArticles": [
      "Alexander the Great"
    ],
    "images": [],
    "summary": [
      "Becoming king of Macedon at twenty in 336 BC after Philip II's assassination, Alexander inherited a disciplined army.",
      "He defeated Persian forces, marched through Egypt and Mesopotamia into Central Asia and northwestern India, and never lost a pitched battle.",
      "He founded dozens of cities—most famously Alexandria in Egypt—before dying young in Babylon in 323 BC."
    ],
    "story": [
      "At age twenty in 336 BC, Alexander became king of Macedon after his father Philip II was assassinated, taking command of a battle-tested army.",
      "Over roughly ten years of campaigns, Alexander crossed into Asia, defeated Persian armies, took Egypt—where he founded Alexandria near the Nile delta—and pushed all the way to the edge of India. He died of a fever in Babylon in 323 BC at thirty-two, leaving an empire that quickly split among his generals while spreading Greek culture across a vast region."
    ]
  },
  {
    "id": "ashoka-kalinga-and-rock-edicts",
    "title": "Ashoka",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 123,
    "connectsTo": [
      "siddhartha-gautama-turning-point"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ashoka",
        "url": "https://en.wikipedia.org/wiki/Ashoka"
      },
      {
        "label": "Wikipedia — Edicts of Ashoka",
        "url": "https://en.wikipedia.org/wiki/Edicts_of_Ashoka"
      }
    ],
    "imageArticles": [
      "Edicts of Ashoka"
    ],
    "images": [],
    "summary": [
      "Ashoka ruled the Maurya Empire in India in the 3rd century BC and waged a brutal war conquering Kalinga.",
      "Struck by the heavy loss of life and suffering caused by the campaign, he embraced Buddhist principles of dharma (righteousness and restraint).",
      "He had edicts carved onto stone pillars and rock faces across his realm encouraging kindness, respect, and public welfare."
    ],
    "story": [
      "Early in his reign over much of the Indian subcontinent in the 3rd century BC, Mauryan emperor Ashoka fought a fierce war to conquer the region of Kalinga, bringing huge bloodshed and suffering.",
      "In a famous turn, Ashoka expressed deep sorrow over the devastation and shifted toward ruling through moral conduct, religious tolerance, and care for subjects and animals. He had his messages carved onto durable rocks and tall stone pillars across his empire so people could read them."
    ]
  },
  {
    "id": "hannibal-war-elephants-alps-218-bc",
    "title": "Hannibal's Elephants",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 124,
    "connectsTo": [
      "assassination-of-julius-caesar-44-bc"
    ],
    "sources": [
      {
        "label": "Wikipedia — Hannibal's crossing of the Alps",
        "url": "https://en.wikipedia.org/wiki/Hannibal's_crossing_of_the_Alps"
      }
    ],
    "imageArticles": [
      "Hannibal's crossing of the Alps"
    ],
    "images": [],
    "summary": [
      "During the Second Punic War in 218 BC, Carthaginian general Hannibal marched from Iberia (Spain) toward Italy instead of waiting for a sea invasion.",
      "To reach northern Italy overland, he led an army—including war elephants—across the high, cold passes of the Alps.",
      "Harsh weather, steep cliffs, and mountain ambushes cost many animals and men, yet Hannibal emerged in Italy to surprise Roman forces."
    ],
    "story": [
      "When war broke out again between Rome and Carthage in 218 BC, Carthaginian commander Hannibal did something bold: instead of relying only on ships, he marched a large army—including dozens of war elephants—from Spain across southern France and high over the Alps into Italy.",
      "Crossing snow, steep rock ledges, and hostile mountain tribes in autumn cost many pack animals, elephants, and soldiers. Still, Hannibal made it down into northern Italy and caught Rome off guard with a series of sharp victories."
    ]
  },
  {
    "id": "assassination-of-julius-caesar-44-bc",
    "title": "The Assassination of Julius Caesar",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 125,
    "alreadyTold": true,
    "connectsTo": [
      "hannibal-war-elephants-alps-218-bc",
      "calendar-and-missing-days-1582"
    ],
    "sources": [
      {
        "label": "Wikipedia — Assassination of Julius Caesar",
        "url": "https://en.wikipedia.org/wiki/Assassination_of_Julius_Caesar"
      }
    ],
    "imageArticles": [
      "Assassination of Julius Caesar"
    ],
    "images": [],
    "summary": [
      "After winning civil war and becoming dictator for life in Rome, Julius Caesar concentrated power that many Roman senators felt threatened the Republic.",
      "A group of senators—including Brutus and Cassius—plotted to kill him, believing removing Caesar would restore traditional republican government.",
      "On the Ides of March (March 15), 44 BC, Caesar was assassinated in the Senate, yet Rome slid into further civil wars rather than a peaceful republic."
    ],
    "story": [
      "Julius Caesar was a brilliant general and popular leader in Rome, but as he marched his army into Italy, won civil war, and took the title dictator for life, many senators felt the old Roman Republic's shared power was gone.",
      "A plot formed among senators—including Marcus Junius Brutus and Gaius Cassius—who convinced themselves that removing Caesar would bring back republican freedom. On March 15, 44 BC, they attacked and killed Caesar at a Senate meeting, only to discover that his death sparked new power struggles and civil wars that ended the Republic anyway."
    ]
  },
  {
    "id": "secret-of-silk-silkworm-eggs",
    "title": "The Secret of Silk",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 126,
    "connectsTo": [
      "fall-of-constantinople-1453"
    ],
    "sources": [
      {
        "label": "Wikipedia — Byzantine silk",
        "url": "https://en.wikipedia.org/wiki/Byzantine_silk"
      },
      {
        "label": "Wikipedia — Silk Road",
        "url": "https://en.wikipedia.org/wiki/Silk_Road"
      }
    ],
    "imageArticles": [
      "Byzantine silk"
    ],
    "images": [],
    "summary": [
      "For centuries, Chinese silk cloth was prized across Eurasia while the process of raising silkworms and reeling silk thread was closely guarded.",
      "According to 6th-century Byzantine writer Procopius, two monks brought live silkworm eggs to Constantinople hidden inside hollow bamboo walking staffs.",
      "Those silkworms helped establish silk production in the Byzantine world and Mediterranean."
    ],
    "story": [
      "For hundreds of years, merchants carried bolts of smooth, shimmering silk along the Silk Road from China to Persia and the Mediterranean, while outsiders knew very little about how silk was actually made.",
      "According to a story told by the 6th-century historian Procopius, two monks traveled to the eastern lands and returned to Constantinople around the 550s carrying silkworm eggs tucked inside hollow bamboo canes. Whether every detail is legend or lore, silk-making took root in the Byzantine Empire, ending China's monopoly on the craft."
    ]
  },
  {
    "id": "muhammad-and-the-hijra-622",
    "title": "Muhammad and the Hijra",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 127,
    "connectsTo": [
      "mansa-musa-pilgrimage-to-mecca-1324"
    ],
    "sources": [
      {
        "label": "Wikipedia — Hijrah",
        "url": "https://en.wikipedia.org/wiki/Hijrah"
      }
    ],
    "imageArticles": [
      "Al-Masjid an-Nabawi"
    ],
    "images": [],
    "summary": [
      "In early 7th-century Mecca, Muhammad began preaching monotheism and social fairness, facing growing opposition from powerful local leaders.",
      "In AD 622, Muhammad and his followers migrated north to Yathrib, soon known as Medina, where he helped mediate disputes and build a community.",
      "This migration—the Hijra—became the starting point (Year 1 AH) of the Islamic lunar calendar."
    ],
    "story": [
      "In early 7th-century Mecca, Muhammad began preaching devotion to one God and calling for care for the poor and vulnerable, which put him at odds with influential Meccan leaders who saw their status and trade threatened.",
      "In AD 622, facing rising pressure and danger, Muhammad and his followers made the journey—the Hijra—north to the oasis town of Medina, where leaders had invited him to help settle local feuds. That move shaped the first Muslim community and was later chosen as Year 1 of the Islamic calendar."
    ]
  },
  {
    "id": "genghis-khan-and-mongol-empire",
    "title": "Genghis Khan",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 128,
    "connectsTo": [
      "inca-empire-chasquis-and-atahualpa"
    ],
    "sources": [
      {
        "label": "Wikipedia — Genghis Khan",
        "url": "https://en.wikipedia.org/wiki/Genghis_Khan"
      },
      {
        "label": "Wikipedia — Yam (route)",
        "url": "https://en.wikipedia.org/wiki/Yam_(route)"
      }
    ],
    "imageArticles": [
      "Genghis Khan"
    ],
    "images": [],
    "summary": [
      "Born Temüjin on the Mongolian steppe around 1162, he faced early hardship and betrayal before uniting rival nomadic clans.",
      "Proclaimed Genghis Khan in 1206, he organized warriors into disciplined decimal units and built a fast courier relay system (the Yam).",
      "Mongol campaigns created a vast Eurasian empire that linked distant regions and trade routes."
    ],
    "story": [
      "Growing up as a boy named Temüjin on the windswept Mongolian steppe in the late 1100s, he faced raids, capture, and hard survival after his father's death.",
      "Through alliances, strategy, and fierce determination, he united rival steppe tribes and was named Genghis Khan in 1206. He organized his army by tens, hundreds, and thousands, set up fast horse-relay stations called the Yam to carry messages quickly across vast distances, and launched conquests that built the largest contiguous land empire in history."
    ]
  },
  {
    "id": "mansa-musa-pilgrimage-to-mecca-1324",
    "title": "Mansa Musa's Pilgrimage to Mecca",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 129,
    "connectsTo": [
      "ibn-battuta-thirty-year-journeys",
      "muhammad-and-the-hijra-622",
      "money-coins-and-paper-currency"
    ],
    "sources": [
      {
        "label": "Wikipedia — Mansa Musa",
        "url": "https://en.wikipedia.org/wiki/Mansa_Musa"
      }
    ],
    "imageArticles": [
      "Mansa Musa"
    ],
    "images": [],
    "summary": [
      "Mansa Musa ruled the wealthy Mali Empire in West Africa in the 14th century, prospering from gold and trans-Saharan trade.",
      "In 1324, he set out on a grand pilgrimage to Mecca across the Sahara and through Cairo with a huge caravan and gold.",
      "Generous spending and gifts of gold in Cairo temporarily lowered the value of gold there for years and put Mali on world maps."
    ],
    "story": [
      "In the 1300s, the Mali Empire in West Africa grew wealthy from goldfields and caravan trade crossing the Sahara Desert, with cities like Timbuktu becoming centers of learning and commerce.",
      "In 1324, ruler Mansa Musa set out on a famous pilgrimage to Mecca with a massive caravan of attendants, camels, and gold. Stopping in Cairo, he handed out and spent so much gold that its market value in Egypt dropped for years—and travelers' tales of his wealth drew wider attention to West Africa on maps of the world."
    ]
  },
  {
    "id": "joan-of-arc-1429-1431",
    "title": "Joan of Arc",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 130,
    "connectsTo": [
      "why-english-has-two-words-cow-beef-pig-pork"
    ],
    "sources": [
      {
        "label": "Wikipedia — Joan of Arc",
        "url": "https://en.wikipedia.org/wiki/Joan_of_Arc"
      },
      {
        "label": "Wikipedia — Siege of Orléans",
        "url": "https://en.wikipedia.org/wiki/Siege_of_Orl%C3%A9ans"
      }
    ],
    "imageArticles": [
      "Joan of Arc"
    ],
    "images": [],
    "summary": [
      "During the Hundred Years' War in 1429, teenage peasant girl Joan of Arc persuaded the French dauphin (heir) Charles to let her accompany forces to Orléans.",
      "Her arrival boosted French morale and helped lift the English siege of Orléans in May 1429, paving the way for Charles's coronation at Reims.",
      "Captured by Burgundian forces in 1430, sold to English authorities, and tried for heresy, she was executed at Rouen in 1431."
    ],
    "story": [
      "By 1429, much of northern France was under English or Burgundian control during the long Hundred Years' War, and the French royal heir Charles had not yet been crowned king.",
      "A teenage girl from Domrémy named Joan of Arc—saying divine voices called her to help lift the siege of Orléans and see Charles crowned—convinced the prince to give her a place with the army. She inspired troops at Orléans in 1429, but in 1430 she was captured in battle, handed over to her enemies, and burned at the stake in Rouen in 1431."
    ]
  },
  {
    "id": "fall-of-constantinople-1453",
    "title": "The Fall of Constantinople",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 131,
    "connectsTo": [
      "secret-of-silk-silkworm-eggs"
    ],
    "sources": [
      {
        "label": "Wikipedia — Fall of Constantinople",
        "url": "https://en.wikipedia.org/wiki/Fall_of_Constantinople"
      }
    ],
    "imageArticles": [
      "Fall of Constantinople"
    ],
    "images": [],
    "summary": [
      "For a thousand years, Constantinople's thick land walls and a boom chain across the Golden Horn harbor had protected the Byzantine capital.",
      "In spring 1453, 21-year-old Ottoman Sultan Mehmed II besieged the city using heavy cannons and an audacious move: dragging ships overland on greased logs behind the harbor chain.",
      "After weeks of bombardment and assaults, the city fell in May 1453, ending the Byzantine Empire."
    ],
    "story": [
      "For a thousand years, Constantinople stood behind towering double land walls and guarded its Golden Horn inlet with a heavy iron chain, turning away many would-be conquerors.",
      "In 1453, 21-year-old Ottoman Sultan Mehmed II laid siege with huge cannons that battered the walls—and when the harbor chain blocked his ships, he had wooden tracks laid and greased so crews could haul dozens of ships over a hill right into the Golden Horn. After intense fighting in May 1453, the city fell, bringing the Byzantine Empire to an end."
    ]
  },
  {
    "id": "tenochtitlan-and-cortes-1519-1521",
    "title": "Tenochtitlan and Cortés",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 132,
    "connectsTo": [
      "smallpox-jenner-to-1977",
      "chocolate-cacao-to-chocolate-bar",
      "inca-empire-chasquis-and-atahualpa"
    ],
    "sources": [
      {
        "label": "Wikipedia — Tenochtitlan",
        "url": "https://en.wikipedia.org/wiki/Tenochtitlan"
      },
      {
        "label": "Wikipedia — Fall of Tenochtitlan",
        "url": "https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan"
      }
    ],
    "imageArticles": [
      "Tenochtitlan"
    ],
    "images": [],
    "summary": [
      "Founded on an island in Lake Texcoco, the Aztec capital Tenochtitlan linked to shore by causeways and fed by chinampa floating gardens.",
      "In 1519, Hernán Cortés and his men arrived and were met by Emperor Moctezuma II, while forming alliances with rival Indigenous groups such as the Tlaxcalans.",
      "Fighting, siege, and newly introduced diseases like smallpox devastated the city before Tenochtitlan fell in 1521."
    ],
    "story": [
      "Rising from an island in Lake Texcoco in central Mexico, the Aztec capital Tenochtitlan amazed visitors with causeways, aqueducts, bustling markets, and chinampas—productive raised garden plots built on the lakebed.",
      "When Hernán Cortés arrived with Spanish forces in 1519, he navigated delicate diplomacy with Emperor Moctezuma II and teamed up with Indigenous rivals who resented Aztec rule. As conflict escalated, an outbreak of smallpox—a disease with no prior history in the Americas—hit Tenochtitlan hard before the city fell in 1521."
    ]
  },
  {
    "id": "inca-empire-chasquis-and-atahualpa",
    "title": "The Inca Empire",
    "category": "Ancient and medieval worlds",
    "playlistOrder": 133,
    "connectsTo": [
      "genghis-khan-and-mongol-empire",
      "tenochtitlan-and-cortes-1519-1521",
      "machu-picchu-1911",
      "the-potato-andes-to-europe-and-ireland"
    ],
    "sources": [
      {
        "label": "Wikipedia — Inca road system",
        "url": "https://en.wikipedia.org/wiki/Inca_road_system"
      },
      {
        "label": "Wikipedia — Battle of Cajamarca",
        "url": "https://en.wikipedia.org/wiki/Battle_of_Cajamarca"
      }
    ],
    "imageArticles": [
      "Queshuachaca",
      "Inca road system"
    ],
    "images": [],
    "summary": [
      "Stretching along the Andes mountains, the Inca Empire relied on an extensive road network, stone masonry, suspension bridges, and knotted cords (quipus) for records.",
      "Relay runners called chasquis carried messages rapidly from station to station across rugged terrain.",
      "In 1532, Francisco Pizarro's small expedition captured Emperor Atahualpa at Cajamarca, demanding a room filled with gold and silver before executing him in 1533."
    ],
    "story": [
      "High in the Andes mountains, Inca builders connected steep valleys and high plateaus with thousands of miles of roads, fitted stone walls that stood firm in earthquakes, and woven grass suspension bridges—one of which, Q'eswachaka, is still rewoven each year.",
      "Fast relay runners called chasquis sprinted between stations to pass messages along the network. In 1532, Spanish conquistador Francisco Pizarro and a small force ambushed and captured Emperor Atahualpa at Cajamarca; Atahualpa offered a room filled with gold and silver as ransom, yet Pizarro still had him executed in 1533."
    ]
  },
  {
    "id": "spanish-armada-1588",
    "title": "The Spanish Armada",
    "category": "War and its consequences",
    "playlistOrder": 134,
    "connectsTo": [
      "sinking-and-recovery-of-the-vasa"
    ],
    "sources": [
      {
        "label": "Wikipedia — Spanish Armada",
        "url": "https://en.wikipedia.org/wiki/Spanish_Armada"
      }
    ],
    "imageArticles": [
      "Spanish Armada"
    ],
    "images": [],
    "summary": [
      "In 1588, King Philip II of Spain sent a large fleet—the Spanish Armada—toward the English Channel to link up with an army in the Netherlands and invade England.",
      "English ships used long-range gunnery and sent burning 'fireships' into the anchored fleet off Calais, scattering its tight crescent formation.",
      "Severe storms wrecked many ships as the Armada sailed north around Scotland and Ireland to get home."
    ],
    "story": [
      "In the summer of 1588, King Philip II of Spain sent a grand fleet of roughly 130 ships—the Spanish Armada—north toward England to help carry an invading army across the Channel.",
      "In the Channel, agile English vessels harassed the fleet and, off Calais, sent blazing fireships drifting toward the anchored ships at night, breaking their tight defensive formation. Forced to sail home the long way around stormy Scotland and Ireland, many Spanish ships were battered by gales and shipwrecked."
    ]
  },
  {
    "id": "napoleon-march-to-moscow-1812",
    "title": "Napoleon's March to Moscow",
    "category": "War and its consequences",
    "playlistOrder": 135,
    "connectsTo": [
      "french-revolution-1789-to-napoleon",
      "food-in-cans-appert-and-can-opener"
    ],
    "sources": [
      {
        "label": "Wikipedia — French invasion of Russia",
        "url": "https://en.wikipedia.org/wiki/French_invasion_of_Russia"
      }
    ],
    "imageArticles": [
      "French invasion of Russia"
    ],
    "images": [],
    "summary": [
      "In June 1812, Napoleon Bonaparte invaded Russia with a huge 'Grande Armée' of over half a million troops from across Europe.",
      "Russian forces repeatedly pulled back rather than risk losing their main army in one decisive battle, leaving little food or shelter behind.",
      "After reaching a mostly burned Moscow in September and finding no peace offer, the long retreat in freezing winter cost enormous numbers of lives."
    ],
    "story": [
      "By 1812, Napoleon's armies dominated much of continental Europe, and he gathered a massive force—over half a million men across the campaign—to invade Russia and force Tsar Alexander I to comply with his trade blockade.",
      "Instead of fighting a single knockout battle near the border, Russian commanders retreated deep into the country, straining Napoleon's supply lines. When Napoleon entered Moscow in September, much of the city burned and no peace came—turning the autumn and winter retreat back west into a grueling disaster."
    ]
  },
  {
    "id": "how-first-world-war-began-1914",
    "title": "How the First World War Began",
    "category": "War and its consequences",
    "playlistOrder": 136,
    "connectsTo": [
      "christmas-truce-1914",
      "from-enemies-to-european-union-coal-steel"
    ],
    "sources": [
      {
        "label": "Wikipedia — Assassination of Archduke Franz Ferdinand",
        "url": "https://en.wikipedia.org/wiki/Assassination_of_Archduke_Franz_Ferdinand"
      },
      {
        "label": "Wikipedia — July Crisis",
        "url": "https://en.wikipedia.org/wiki/July_Crisis"
      }
    ],
    "imageArticles": [
      "Assassination of Archduke Franz Ferdinand"
    ],
    "images": [],
    "summary": [
      "On June 28, 1914, Archduke Franz Ferdinand of Austria-Hungary was assassinated in Sarajevo by Gavrilo Princip.",
      "After a first bomb missed, a wrong turn placed the archduke's open car right near Princip.",
      "A web of alliances, mobilizations, and ultimatums quickly pulled major European powers into World War I."
    ],
    "story": [
      "In June 1914, Europe already had tense rivalries and interlocking military alliances, yet peace still held—until a single day in Sarajevo.",
      "On June 28, 1914, Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, survived a grenade attack in the city, but later that morning his driver took a wrong turn and stopped near a café where conspirator Gavrilo Princip happened to be—and Princip shot him. Within weeks, blame, ultimatums, and chain-reaction mobilizations drew major European powers into the First World War."
    ]
  },
  {
    "id": "christmas-truce-1914",
    "title": "The Christmas Truce of 1914",
    "category": "War and its consequences",
    "playlistOrder": 137,
    "connectsTo": [
      "how-first-world-war-began-1914"
    ],
    "sources": [
      {
        "label": "Wikipedia — Christmas truce",
        "url": "https://en.wikipedia.org/wiki/Christmas_truce"
      }
    ],
    "imageArticles": [
      "Christmas truce"
    ],
    "images": [],
    "summary": [
      "By December 1914, trench warfare had settled along much of the Western Front in mud, cold, and stalemate.",
      "Around Christmas, soldiers along several sectors stopped firing, sang carols, exchanged small gifts, and met in no-man's-land.",
      "Accounts from letters and diaries describe informal kickabouts with a ball before officers restored formal fighting."
    ],
    "story": [
      "By December 1914, the first months of World War I had bogged down into cold, muddy trenches facing each other across 'no-man's-land' on the Western Front.",
      "As Christmas approached, quiet along parts of the line turned into an informal truce: soldiers called across the trenches, sang songs, traded chocolate, cigarettes, or buttons, and stepped out into no-man's-land to bury the dead and even kick a ball around. High commands on both sides soon cracked down to keep the war going, making the truce a brief human pause."
    ]
  },
  {
    "id": "evacuation-of-dunkirk-1940",
    "title": "Evacuation of Dunkirk",
    "category": "War and its consequences",
    "playlistOrder": 138,
    "alreadyTold": true,
    "connectsTo": [
      "d-day-weather-forecast-and-inflatable-army-1944",
      "rescue-of-danish-jews-1943"
    ],
    "sources": [
      {
        "label": "Wikipedia — Dunkirk evacuation",
        "url": "https://en.wikipedia.org/wiki/Dunkirk_evacuation"
      }
    ],
    "imageArticles": [
      "Dunkirk evacuation"
    ],
    "images": [],
    "summary": [
      "In May–June 1940, advancing German forces pinned British, French, and Belgian troops near the coast at Dunkirk.",
      "Allied rear guards held a defensive perimeter around the town while the Royal Navy and hundreds of 'little ships'—ferries, fishing boats, and pleasure craft—ferried troops off beaches and moles.",
      "More than 338,000 Allied soldiers were evacuated, saving a core army to fight on."
    ],
    "story": [
      "In May 1940, fast German armored thrusts cut through northern France and pushed hundreds of thousands of British, French, and Belgian soldiers back toward the English Channel port of Dunkirk.",
      "While rear-guard units held a tight defensive perimeter around the town and harbor, the Royal Navy organized Operation Dynamo—aided by hundreds of smaller 'little ships' including ferries, fishing boats, and private craft able to reach shallow beaches and piers. Over nine days, more than 338,000 troops were pulled off the coast, preserving a vital fighting force."
    ]
  },
  {
    "id": "navajo-code-talkers-wwii",
    "title": "The Navajo Code Talkers",
    "category": "War and its consequences",
    "playlistOrder": 139,
    "connectsTo": [
      "turing-and-enigma-code",
      "sequoyah-and-cherokee-writing-system"
    ],
    "sources": [
      {
        "label": "Wikipedia — Code talker",
        "url": "https://en.wikipedia.org/wiki/Code_talker"
      }
    ],
    "imageArticles": [
      "Code talker"
    ],
    "images": [],
    "summary": [
      "During World War II in the Pacific, U.S. Marines recruited Navajo speakers to create a tactical radio code based on the complex Navajo language.",
      "Code talkers used everyday Navajo words and creative substitutions for military terms, encoding and decoding messages rapidly under fire.",
      "Their service contrasted with past policies that punished Native American children for speaking Indigenous languages in boarding schools."
    ],
    "story": [
      "In fast-moving Pacific island battles during World War II, military commanders needed a way to send radio orders quickly without enemy listeners cracking the cipher.",
      "The U.S. Marine Corps recruited Navajo speakers who built a code around their tonal, complex language—using everyday words or clever metaphors for military terms like planes, ships, and commands—translating messages in seconds without slow machines. Afterward, many code talkers returned home to a country where federal boarding schools had once tried to stamp out their native language."
    ]
  },
  {
    "id": "rescue-of-danish-jews-1943",
    "title": "The Rescue of Danish Jews in 1943",
    "category": "War and its consequences",
    "playlistOrder": 140,
    "connectsTo": [
      "evacuation-of-dunkirk-1940"
    ],
    "sources": [
      {
        "label": "Wikipedia — Rescue of the Danish Jews",
        "url": "https://en.wikipedia.org/wiki/Rescue_of_the_Danish_Jews"
      }
    ],
    "imageArticles": [
      "Rescue of the Danish Jews"
    ],
    "images": [],
    "summary": [
      "In October 1943, German authorities in occupied Denmark planned a roundup and deportation of Danish Jews.",
      "Word leaked ahead of time, prompting Danish citizens, resistance helpers, and fishermen to hide people and ferry them across the water.",
      "Roughly seven thousand Danish Jews reached safety in neutral Sweden."
    ],
    "story": [
      "For much of the German occupation of Denmark during World War II, Danish institutions and citizens pushed back against harsh anti-Jewish measures until German officials planned a mass roundup in early October 1943.",
      "A German diplomat tipped off Danish contacts, and the warning spread fast—leading neighbors, doctors, church leaders, and resistance helpers to hide families and arrange boat crossings across the narrow sound to Sweden. Thanks to that collective effort, around seven thousand Danish Jews escaped to safety in Sweden."
    ]
  },
  {
    "id": "d-day-weather-forecast-and-inflatable-army-1944",
    "title": "D-Day, the Weather Forecast, and the Inflatable Army",
    "category": "War and its consequences",
    "playlistOrder": 141,
    "connectsTo": [
      "turing-and-enigma-code",
      "evacuation-of-dunkirk-1940"
    ],
    "sources": [
      {
        "label": "Wikipedia — Normandy landings",
        "url": "https://en.wikipedia.org/wiki/Normandy_landings"
      },
      {
        "label": "Wikipedia — James Stagg",
        "url": "https://en.wikipedia.org/wiki/James_Stagg"
      },
      {
        "label": "Wikipedia — Operation Fortitude",
        "url": "https://en.wikipedia.org/wiki/Operation_Fortitude"
      }
    ],
    "imageArticles": [
      "Operation Fortitude"
    ],
    "images": [],
    "summary": [
      "The June 1944 Allied invasion of Normandy (D-Day) required calm enough seas and skies for landing craft, paratroopers, and naval support.",
      "Chief meteorologist James Stagg's team spotted a brief window of calmer weather on June 6 amid stormy Atlantic conditions.",
      "Meanwhile, deception operations ('Fortitude') used dummy tanks, fake radio traffic, and decoys to mislead German planners about where the main strike would land."
    ],
    "story": [
      "Launching an amphibious invasion across the English Channel onto the beaches of Normandy in June 1944 depended heavily on the weather—rough surf could swamp landing craft, and low clouds could scatter paratroopers.",
      "When storms spoiled an initial June 5 target, chief weather forecaster Group Captain James Stagg and his team spotted a brief break of calmer weather for June 6, leading General Eisenhower to give the go-ahead. At the same time, Allied deception units used inflatable tanks, fake camps, and phony radio chatter to keep German forces guessing about where the real blow would fall."
    ]
  },
  {
    "id": "berlin-airlift-1948-1949",
    "title": "The Berlin Airlift",
    "category": "War and its consequences",
    "playlistOrder": 142,
    "connectsTo": [
      "fall-of-the-berlin-wall-1989",
      "cuban-missile-crisis-arkhipov-1962"
    ],
    "sources": [
      {
        "label": "Wikipedia — Berlin Blockade",
        "url": "https://en.wikipedia.org/wiki/Berlin_Blockade"
      }
    ],
    "imageArticles": [
      "Berlin Blockade"
    ],
    "images": [],
    "summary": [
      "In June 1948, Soviet forces blocked road, rail, and barge access to Allied-controlled West Berlin deep inside Soviet-occupied territory.",
      "Rather than abandon West Berlin or force a ground convoy through the blockade, Western Allies launched a massive airlift of food, coal, and supplies.",
      "Cargo planes landed around the clock at Tempelhof and Gatow (and later Tegel) until the blockade lifted in May 1949."
    ],
    "story": [
      "In June 1948, with tensions rising between the Soviet Union and Western Allies after World War II, Soviet authorities cut off road, rail, and canal routes into West Berlin—leaving over two million residents and Allied garrisons cut off from overland supplies.",
      "Western leaders answered with a massive airlift: hundreds of transport planes flew in day and night carrying flour, coal, medicine, and everyday goods, landing at tight intervals even in winter fog. After nearly a year and hundreds of thousands of flights, the blockade ended in May 1949."
    ]
  },
  {
    "id": "democracy-in-athens-and-ostracism",
    "title": "Democracy in Athens",
    "category": "Politics and the making of nations",
    "playlistOrder": 143,
    "connectsTo": [
      "battle-of-marathon-490-bc",
      "magna-carta-1215"
    ],
    "sources": [
      {
        "label": "Wikipedia — Athenian democracy",
        "url": "https://en.wikipedia.org/wiki/Athenian_democracy"
      },
      {
        "label": "Wikipedia — Ostracism",
        "url": "https://en.wikipedia.org/wiki/Ostracism"
      }
    ],
    "imageArticles": [
      "Ostracism"
    ],
    "images": [],
    "summary": [
      "In classical Athens (5th century BC), free male citizens gathered in the Assembly to debate and vote directly on laws and war.",
      "Citizens also served on juries and by lot in council roles rather than relying solely on professional politicians.",
      "Through 'ostracism,' citizens could scratch a leader's name on a broken pottery shard (ostrakon) to exile someone seen as overly ambitious for ten years."
    ],
    "story": [
      "In 5th-century BC Athens, citizens didn't just pick representatives once every few years—eligible citizens met in open assemblies on the Pnyx hill to speak, debate, and vote directly on decrees and policies.",
      "To keep any single leader from turning into a tyrant, Athenians used a practice called ostracism: if a vote was called, citizens scratched a name onto a piece of broken pottery—an ostrakon—and the person with the most votes against them had to leave Athens for ten years without losing property or honor."
    ]
  },
  {
    "id": "magna-carta-1215",
    "title": "Magna Carta",
    "category": "Politics and the making of nations",
    "playlistOrder": 144,
    "connectsTo": [
      "democracy-in-athens-and-ostracism",
      "american-independence-and-statue-of-liberty"
    ],
    "sources": [
      {
        "label": "Wikipedia — Magna Carta",
        "url": "https://en.wikipedia.org/wiki/Magna_Carta"
      }
    ],
    "imageArticles": [
      "Magna Carta"
    ],
    "images": [],
    "summary": [
      "Facing heavy taxes, military setbacks, and disputes over royal rights, English barons rebelled against King John in 1215.",
      "At Runnymede in June 1215, John agreed to Magna Carta ('Great Charter'), placing written limits on royal power and arbitrary arrest or taxation without consent.",
      "The 1215 agreement collapsed into civil war quickly, but reissued versions gave Magna Carta lasting legal influence."
    ],
    "story": [
      "By 1215, England's King John had angered many barons and church leaders with steep taxes, costly war losses, and harsh punishments.",
      "Armed barons forced John to meet at Runnymede by the Thames in June 1215 and agree to Magna Carta—a charter stating that even the king was subject to the law and could not simply seize property or imprison free men without lawful judgment. Fighting broke out again within months, yet later kings reissued revised versions that kept the charter's principles alive."
    ]
  },
  {
    "id": "american-independence-and-statue-of-liberty",
    "title": "The American War of Independence and the Statue of Liberty",
    "category": "Politics and the making of nations",
    "playlistOrder": 145,
    "alreadyTold": true,
    "connectsTo": [
      "franklin-kite-and-lightning-rod",
      "eiffel-tower-1889-survival",
      "magna-carta-1215",
      "french-revolution-1789-to-napoleon"
    ],
    "sources": [
      {
        "label": "Wikipedia — Statue of Liberty",
        "url": "https://en.wikipedia.org/wiki/Statue_of_Liberty"
      },
      {
        "label": "Wikipedia — Siege of Yorktown",
        "url": "https://en.wikipedia.org/wiki/Siege_of_Yorktown"
      }
    ],
    "imageArticles": [
      "Statue of Liberty"
    ],
    "images": [],
    "summary": [
      "Unveiled in New York Harbor in 1886, the Statue of Liberty was a gift from the people of France celebrating Franco-American friendship and liberty.",
      "That alliance grew out of the American Revolutionary War (1775–1783), when thirteen colonies broke from Britain's King George III.",
      "French support—supplies, troops, and naval action culminating at Yorktown in 1781—helped secure American independence."
    ],
    "story": [
      "When the Statue of Liberty rose in New York Harbor in 1886, it was a gift from France—designed by Frédéric Auguste Bartholdi with an internal iron framework engineered by Gustave Eiffel—marking friendship between two republics.",
      "That bond reached back to the American War of Independence, when colonists clashed with British rule over taxes and self-government and declared independence in 1776. Crucial French money, weapons, soldiers, and naval forces helped turn the tide, culminating in the 1781 victory at Yorktown that led to peace and independence."
    ]
  },
  {
    "id": "french-revolution-1789-to-napoleon",
    "title": "The French Revolution",
    "category": "Politics and the making of nations",
    "playlistOrder": 146,
    "connectsTo": [
      "priestley-lavoisier-and-oxygen",
      "napoleon-march-to-moscow-1812",
      "american-independence-and-statue-of-liberty",
      "haitian-revolution-1791-1804",
      "the-metre-french-revolution-measurement"
    ],
    "sources": [
      {
        "label": "Wikipedia — French Revolution",
        "url": "https://en.wikipedia.org/wiki/French_Revolution"
      },
      {
        "label": "Wikipedia — Storming of the Bastille",
        "url": "https://en.wikipedia.org/wiki/Storming_of_the_Bastille"
      }
    ],
    "imageArticles": [
      "Storming of the Bastille"
    ],
    "images": [],
    "summary": [
      "Facing deep debt, bad harvests, high bread prices, and sharp class inequality, France entered crisis in 1789.",
      "On July 14, 1789, Parisians stormed the Bastille fortress, and revolutionaries overthrew the absolute monarchy and declared a republic.",
      "Years of political upheaval, radical shifts, and war eventually gave way to Napoleon Bonaparte taking power as First Consul in 1799."
    ],
    "story": [
      "In 1789, France was deep in debt, ordinary people struggled with high bread prices after poor harvests, and commoners carried heavy taxes while nobles and clergy held sweeping privileges.",
      "In July 1789, crowds in Paris attacked the Bastille—a royal fortress and prison—sparking sweeping changes that ended feudal privileges, toppled the monarchy, and created a republic. After years of turmoil, fierce political swings, and wars with neighboring monarchies, general Napoleon Bonaparte seized power in 1799 and soon crowned himself emperor."
    ]
  },
  {
    "id": "haitian-revolution-1791-1804",
    "title": "The Haitian Revolution",
    "category": "Politics and the making of nations",
    "playlistOrder": 147,
    "connectsTo": [
      "french-revolution-1789-to-napoleon",
      "harriet-tubman-lincoln-and-end-of-slavery"
    ],
    "sources": [
      {
        "label": "Wikipedia — Haitian Revolution",
        "url": "https://en.wikipedia.org/wiki/Haitian_Revolution"
      }
    ],
    "imageArticles": [
      "Haitian Revolution"
    ],
    "images": [],
    "summary": [
      "Saint-Domingue (modern Haiti) was a wealthy sugar colony built on brutal enslaved labor under French rule.",
      "Starting with a major uprising of enslaved people in 1791, leaders like Toussaint Louverture and later Jean-Jacques Dessalines fought for freedom and independence.",
      "On January 1, 1804, Haiti declared independence as the world's first Black republic and the second independent nation in the Americas."
    ],
    "story": [
      "In the late 1700s, the Caribbean colony of Saint-Domingue produced a huge share of the world's sugar and coffee through brutal plantation slavery.",
      "Inspired by ideals of liberty and driven by resistance to bondage, enslaved people launched a massive revolt in 1791, with skilled commander Toussaint Louverture rising to lead forces in a complex struggle against French, Spanish, and British armies. Even after Louverture was captured and died in French imprisonment, Jean-Jacques Dessalines and his forces prevailed, declaring Haiti independent on January 1, 1804."
    ]
  },
  {
    "id": "harriet-tubman-lincoln-and-end-of-slavery",
    "title": "Harriet Tubman, Lincoln, and the End of Slavery",
    "category": "Politics and the making of nations",
    "playlistOrder": 148,
    "connectsTo": [
      "haitian-revolution-1791-1804",
      "montgomery-bus-boycott-1955-1956"
    ],
    "sources": [
      {
        "label": "Wikipedia — Harriet Tubman",
        "url": "https://en.wikipedia.org/wiki/Harriet_Tubman"
      },
      {
        "label": "Wikipedia — Thirteenth Amendment to the United States Constitution",
        "url": "https://en.wikipedia.org/wiki/Thirteenth_Amendment_to_the_United_States_Constitution"
      }
    ],
    "imageArticles": [
      "Thirteenth Amendment to the United States Constitution"
    ],
    "images": [],
    "summary": [
      "Born enslaved in Maryland, Harriet Tubman escaped to freedom in 1849 and returned about a dozen or thirteen times to guide others north via the Underground Railroad.",
      "During the Civil War, she served as a scout, spy, and nurse for the Union—including helping guide the 1863 Combahee River Raid.",
      "Abraham Lincoln's Emancipation Proclamation (1863) and the Thirteenth Amendment (ratified in December 1865) ended chattel slavery across the United States."
    ],
    "story": [
      "Born into slavery in Maryland, Harriet Tubman escaped north to freedom in 1849—and then risked arrest and capture again and again by returning to guide roughly seventy people (by her own account, across about thirteen trips) along the Underground Railroad.",
      "During the American Civil War, she worked with Union forces as a scout, nurse, and intelligence gatherer, helping lead a raid along South Carolina's Combahee River that freed hundreds of enslaved people. President Abraham Lincoln issued the Emancipation Proclamation in 1863, and the Thirteenth Amendment abolished slavery nationwide in December 1865."
    ]
  },
  {
    "id": "last-emperor-of-china-puyi",
    "title": "The Last Emperor of China",
    "category": "Politics and the making of nations",
    "playlistOrder": 149,
    "connectsTo": [
      "first-emperor-of-china"
    ],
    "sources": [
      {
        "label": "Wikipedia — Puyi",
        "url": "https://en.wikipedia.org/wiki/Puyi"
      }
    ],
    "imageArticles": [
      "Forbidden City"
    ],
    "images": [],
    "summary": [
      "In November 1908, two-year-old Puyi became the Qing dynasty's last emperor after the deaths of Emperor Guangxu and Empress Dowager Cixi.",
      "The Xinhai Revolution in 1911–1912 ended over two thousand years of imperial rule in China and established a republic.",
      "Puyi later became a puppet ruler of Japanese-backed Manchukuo and eventually lived out his later years as an ordinary citizen in Beijing."
    ],
    "story": [
      "In 1908, a toddler named Puyi—not yet three years old—was placed on the Dragon Throne as the last emperor of China's Qing dynasty.",
      "China was already straining under rebellions, foreign pressure, and calls for reform, and in 1911–1912 a revolution toppled the imperial system that had lasted more than two thousand years. After later years as a figurehead ruler under Japanese control in Manchuria and time in custody, Puyi spent his final years as an ordinary citizen working in Beijing."
    ]
  },
  {
    "id": "gandhis-salt-march-1930",
    "title": "Gandhi's Salt March",
    "category": "Politics and the making of nations",
    "playlistOrder": 150,
    "connectsTo": [
      "montgomery-bus-boycott-1955-1956",
      "south-africa-1994-election",
      "malala-yousafzai-right-to-education"
    ],
    "sources": [
      {
        "label": "Wikipedia — Salt March",
        "url": "https://en.wikipedia.org/wiki/Salt_March"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "Under British colonial rule in India, laws restricted making or selling salt and taxed an everyday necessity used by everyone.",
      "In spring 1930, Mahatma Gandhi led a 240-mile march from Sabarmati Ashram to the coast at Dandi.",
      "Picking up natural salt from the shore became a powerful act of nonviolent civil disobedience joined by people across India."
    ],
    "story": [
      "Salt is something every person needs to live, yet under British colonial rule in India, salt laws and taxes barred Indians from freely making or selling it on their own coasts.",
      "In March 1930, Mahatma Gandhi set out on a 240-mile march on foot from his ashram near Ahmedabad to the sea at Dandi, joined along the route by growing crowds. Reaching the shore in April and picking up salt formed by evaporating seawater was a simple, unmistakable act of peaceful defiance that sparked nationwide protests."
    ]
  },
  {
    "id": "from-enemies-to-european-union-coal-steel",
    "title": "From Enemies to the European Union",
    "category": "Politics and the making of nations",
    "playlistOrder": 151,
    "connectsTo": [
      "how-first-world-war-began-1914",
      "fall-of-the-berlin-wall-1989"
    ],
    "sources": [
      {
        "label": "Wikipedia — European Coal and Steel Community",
        "url": "https://en.wikipedia.org/wiki/European_Coal_and_Steel_Community"
      }
    ],
    "imageArticles": [
      "European Coal and Steel Community"
    ],
    "images": [],
    "summary": [
      "France and Germany had fought devastating wars in 1870–1871, World War I, and World War II.",
      "In 1951, six countries—France, West Germany, Italy, Belgium, the Netherlands, and Luxembourg—signed the Treaty of Paris creating the European Coal and Steel Community.",
      "Pooling coal and steel—key raw materials for weapons and industry—helped bind economies together and grew into today's European Union."
    ],
    "story": [
      "Within seventy-five years, France and Germany fought three major wars—in 1870, 1914, and 1939—leaving cities in ruins and millions dead across Europe.",
      "In 1951, six nations—France, West Germany, Italy, Belgium, the Netherlands, and Luxembourg—took a practical step toward lasting peace by creating a shared market for coal and steel, the essential materials of heavy industry and war. That economic cooperation expanded over decades into the European Union."
    ]
  },
  {
    "id": "montgomery-bus-boycott-1955-1956",
    "title": "The Montgomery Bus Boycott",
    "category": "Politics and the making of nations",
    "playlistOrder": 152,
    "connectsTo": [
      "harriet-tubman-lincoln-and-end-of-slavery",
      "gandhis-salt-march-1930",
      "jackie-robinson-breaking-baseball-color-barrier-1947"
    ],
    "sources": [
      {
        "label": "Wikipedia — Montgomery bus boycott",
        "url": "https://en.wikipedia.org/wiki/Montgomery_bus_boycott"
      },
      {
        "label": "Wikipedia — Rosa Parks",
        "url": "https://en.wikipedia.org/wiki/Rosa_Parks"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "In December 1955 in Montgomery, Alabama, Rosa Parks refused to give up her bus seat to a white passenger and was arrested.",
      "Black community leaders—including Jo Ann Robinson, E. D. Nixon, and Martin Luther King Jr.—organized a 381-day boycott of city buses.",
      "Organizers ran carpools while a federal court ruling (Browder v. Gayle) ended bus segregation."
    ],
    "story": [
      "On December 1, 1955, in Montgomery, Alabama, Rosa Parks refused a bus driver's order to give up her seat in the 'colored section' when the front filled up, leading to her arrest.",
      "Local organizers—including the Women's Political Council, E. D. Nixon, and young pastor Martin Luther King Jr.—called for a boycott of city buses that lasted 381 days. Because buses were vital for work and school, neighbors organized carpools and walked miles while legal challenges led to a Supreme Court affirmation ending segregated seating on Montgomery buses."
    ]
  },
  {
    "id": "fall-of-the-berlin-wall-1989",
    "title": "The Fall of the Berlin Wall",
    "category": "Politics and the making of nations",
    "playlistOrder": 153,
    "connectsTo": [
      "berlin-airlift-1948-1949",
      "from-enemies-to-european-union-coal-steel"
    ],
    "sources": [
      {
        "label": "Wikipedia — Fall of the Berlin Wall",
        "url": "https://en.wikipedia.org/wiki/Fall_of_the_Berlin_Wall"
      }
    ],
    "imageArticles": [
      "Fall of the Berlin Wall"
    ],
    "images": [],
    "summary": [
      "Built in 1961 by East Germany, the Berlin Wall divided families and neighbors across Cold War Berlin for twenty-eight years.",
      "On the evening of November 9, 1989, East German official Günter Schabowski misspoke at a press conference, saying travel rules were taking effect immediately.",
      "Crowds gathered at checkpoints such as Bornholmer Strasse, and overwhelmed border guards opened the gates without shots fired."
    ],
    "story": [
      "For twenty-eight years after August 1961, the Berlin Wall of concrete, barbed wire, and watchtowers cut through Berlin, separating families and keeping East Germans from traveling freely to the West.",
      "On the evening of November 9, 1989, East German spokesman Günter Schabowski announced new travel rules at a live press conference and, when pressed on timing, said they applied 'immediately, without delay.' News flashed on television, thousands of people gathered at checkpoints like Bornholmer Strasse, and stressed border guards eventually swung the gates open."
    ]
  },
  {
    "id": "south-africa-1994-election",
    "title": "South Africa's 1994 Election",
    "category": "Politics and the making of nations",
    "playlistOrder": 154,
    "connectsTo": [
      "gandhis-salt-march-1930"
    ],
    "sources": [
      {
        "label": "Wikipedia — 1994 South African general election",
        "url": "https://en.wikipedia.org/wiki/1994_South_African_general_election"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "For decades under apartheid, South Africa's Black majority and other non-white citizens were denied national voting rights and lived under strict racial laws.",
      "After years of struggle, negotiation, and Nelson Mandela's release from prison in 1990, South Africa held its first multiracial democratic election in April 1994.",
      "Long lines stretched across the country as millions voted, and Nelson Mandela became president."
    ],
    "story": [
      "Under South Africa's apartheid system, laws divided people by race and barred the Black majority from voting in national elections or choosing their government.",
      "Following decades of resistance, international pressure, and negotiations after Nelson Mandela was freed in 1990 after twenty-seven years in prison, South Africa held its first open, multiracial election in April 1994. Millions of first-time voters waited in long, patient lines around the country to cast ballots, electing Nelson Mandela as the country's first Black president."
    ]
  },
  {
    "id": "malala-yousafzai-right-to-education",
    "title": "Malala Yousafzai",
    "category": "Politics and the making of nations",
    "playlistOrder": 155,
    "connectsTo": [
      "gandhis-salt-march-1930"
    ],
    "sources": [
      {
        "label": "Wikipedia — Malala Yousafzai",
        "url": "https://en.wikipedia.org/wiki/Malala_Yousafzai"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "Growing up in Pakistan's Swat Valley, Malala Yousafzai spoke out for girls' right to go to school when the Taliban banned girls' education there.",
      "In October 2012, a gunman boarded her school bus and shot her in the head.",
      "She survived after emergency care and surgery, continued advocating worldwide for girls' education, and became a Nobel Peace Prize laureate in 2014 at age seventeen."
    ],
    "story": [
      "In Pakistan's Swat Valley, Malala Yousafzai loved going to school—until militants gained control and ordered girls' schools shut down.",
      "Writing under a pen name for the BBC as a young girl and later speaking publicly, she insisted girls deserved an education; in October 2012, a gunman stopped her school bus and shot her. Treated first in Pakistan and then in Birmingham, England, she recovered and went on to champion schooling for girls worldwide, winning the Nobel Peace Prize in 2014 at seventeen."
    ]
  },
  {
    "id": "rosetta-stone-and-hieroglyphs",
    "title": "The Rosetta Stone and the Decipherment of Hieroglyphs",
    "category": "How we found the past",
    "playlistOrder": 156,
    "connectsTo": [
      "rosetta-and-philae-comet-landing-2014",
      "alexander-the-great-conquests",
      "the-alphabet-phoenician-to-roman"
    ],
    "sources": [
      {
        "label": "Wikipedia — Rosetta Stone",
        "url": "https://en.wikipedia.org/wiki/Rosetta_Stone"
      },
      {
        "label": "Wikipedia — Decipherment of ancient Egyptian scripts",
        "url": "https://en.wikipedia.org/wiki/Decipherment_of_ancient_Egyptian_scripts"
      }
    ],
    "imageArticles": [
      "Rosetta Stone"
    ],
    "images": [],
    "summary": [
      "Found in 1799 in Egypt, the Rosetta Stone carries the same 196 BC royal decree in three scripts: hieroglyphs, Demotic, and Ancient Greek.",
      "Because scholars could read Ancient Greek, it offered a key to ancient Egyptian writing.",
      "Building on clues from scholars including Thomas Young, Jean-François Champollion cracked how hieroglyphs combined sound signs and meaning signs in 1822."
    ],
    "story": [
      "For over a thousand years after ancient Egyptian writing fell out of use, nobody could read the carved hieroglyphs covering temple walls and tombs.",
      "In 1799, soldiers in Egypt found a dark stone slab—the Rosetta Stone—bearing a priestly decree written in three scripts: hieroglyphs, everyday Demotic script, and Ancient Greek. Using the Greek text as a guide, Thomas Young made key early steps on phonetic spellings in royal names, and in 1822 Jean-François Champollion broke through by showing how hieroglyphs used both sound symbols and meaning signs."
    ]
  },
  {
    "id": "schliemann-and-troy",
    "title": "Schliemann and Troy",
    "category": "How we found the past",
    "playlistOrder": 157,
    "connectsTo": [
      "antikythera-mechanism-1901",
      "tutankhamuns-tomb-1922"
    ],
    "sources": [
      {
        "label": "Wikipedia — Heinrich Schliemann",
        "url": "https://en.wikipedia.org/wiki/Heinrich_Schliemann"
      },
      {
        "label": "Wikipedia — Troy",
        "url": "https://en.wikipedia.org/wiki/Troy"
      }
    ],
    "imageArticles": [
      "Troy"
    ],
    "images": [],
    "summary": [
      "Many people in the 1800s treated the Trojan War in Homer's Iliad as poetic legend rather than a real place.",
      "Heinrich Schliemann excavated at Hisarlık in northwestern Turkey starting in the 1870s, uncovering remains of an ancient fortified city.",
      "Because Troy was built on top of earlier and later settlements, his rapid trenching dug right through the Homeric-era layer he sought."
    ],
    "story": [
      "For centuries, readers debated whether the walled city of Troy in Homer's Iliad was purely a story or stood on real ground.",
      "Starting in the 1870s, Heinrich Schliemann—working with Frank Calvert, who had identified Hisarlık in Turkey as a strong candidate—dug into the mound and found stone walls and artifacts of an ancient city. However, because ancient settlements piled up layer after layer on the same hill, his wide, fast trenches cut straight through the Bronze Age level matching the Trojan War era."
    ]
  },
  {
    "id": "antikythera-mechanism-1901",
    "title": "The Antikythera Mechanism",
    "category": "How we found the past",
    "playlistOrder": 158,
    "connectsTo": [
      "discovery-of-x-rays-rontgen-1895",
      "schliemann-and-troy"
    ],
    "sources": [
      {
        "label": "Wikipedia — Antikythera mechanism",
        "url": "https://en.wikipedia.org/wiki/Antikythera_mechanism"
      }
    ],
    "imageArticles": [
      "Antikythera mechanism"
    ],
    "images": [],
    "summary": [
      "In 1901, sponge divers exploring a Roman-era shipwreck off the Greek island of Antikythera recovered a corroded bronze lump.",
      "Inside were interlocking toothed bronze gears—an ancient geared astronomical calculator from around the 2nd or 1st century BC.",
      "X-rays and imaging later revealed how its gear ratios tracked lunar phases, eclipses, and astronomical cycles."
    ],
    "story": [
      "In 1901, Greek sponge divers sheltered from a storm near the small island of Antikythera and explored a sunken ancient shipwreck, bringing up statues and a corroded lump of bronze.",
      "Inside that green crust were delicate interlocking bronze gearwheels—an ancient geared device from around two thousand years ago that nobody expected to find from antiquity. Later X-ray scans showed its intricate gear train modeled cycles of the Sun, Moon, lunar phases, and eclipses with remarkable precision."
    ]
  },
  {
    "id": "machu-picchu-1911",
    "title": "Machu Picchu",
    "category": "How we found the past",
    "playlistOrder": 159,
    "connectsTo": [
      "inca-empire-chasquis-and-atahualpa",
      "hidden-city-of-angkor-lidar"
    ],
    "sources": [
      {
        "label": "Wikipedia — Machu Picchu",
        "url": "https://en.wikipedia.org/wiki/Machu_Picchu"
      }
    ],
    "imageArticles": [
      "Machu Picchu"
    ],
    "images": [],
    "summary": [
      "High on a forested Andean ridge above the Urubamba River in Peru stood the stone citadel of Machu Picchu, built in the 15th century for the Inca.",
      "Local Quechua-speaking farmers lived and farmed on terraces there, and in July 1911 local guides—including Melchor Arteaga and a boy named Pablito Alvarez—led Hiram Bingham's party up to the ruins.",
      "Terraced slopes and dry-stone walls of Machu Picchu became one of the best-known archaeological sites in South America."
    ],
    "story": [
      "High above the rushing Urubamba River in Peru, Inca stonemasons shaped fitted granite blocks into walls, plazas, and agricultural terraces along a steep mountain ridge.",
      "While local farmers knew the site and farmed nearby land, it remained largely unknown to the wider outside world until July 1911, when local guides—including a young boy named Pablito Alvarez—led Hiram Bingham's expedition up the overgrown slope to the stone ruins of Machu Picchu."
    ]
  },
  {
    "id": "tutankhamuns-tomb-1922",
    "title": "Tutankhamun's Tomb",
    "category": "How we found the past",
    "playlistOrder": 160,
    "connectsTo": [
      "deir-el-medina-workers-strike",
      "schliemann-and-troy"
    ],
    "sources": [
      {
        "label": "Wikipedia — Discovery of the tomb of Tutankhamun",
        "url": "https://en.wikipedia.org/wiki/Discovery_of_the_tomb_of_Tutankhamun"
      }
    ],
    "imageArticles": [
      "Mask of Tutankhamun"
    ],
    "images": [],
    "summary": [
      "After years of searching Egypt's Valley of the Kings with little luck, Howard Carter's team—funded by Lord Carnarvon—was down to what he treated as a final season in late 1922.",
      "In November 1922, workers uncovered a step cut into the rock leading to a sealed doorway and the nearly intact tomb of Pharaoh Tutankhamun.",
      "The find brought a flood of golden objects, chariots, and everyday items from ancient Egypt."
    ],
    "story": [
      "By 1922, archaeologists had searched Egypt's Valley of the Kings for years, and most royal tombs had already been robbed in antiquity—leaving Howard Carter with little to show for long seasons of digging.",
      "In early November 1922, right as a season backed by Lord Carnarvon was getting underway, workers uncovered a stone step cut into the valley floor leading to a plastered door. Inside lay the remarkably intact tomb of young King Tutankhamun, filled with treasures that opened a vivid window into ancient Egypt."
    ]
  },
  {
    "id": "sutton-hoo-ship-burial-1939",
    "title": "The Sutton Hoo Ship Burial",
    "category": "How we found the past",
    "playlistOrder": 161,
    "connectsTo": [
      "why-english-has-two-words-cow-beef-pig-pork"
    ],
    "sources": [
      {
        "label": "Wikipedia — Sutton Hoo",
        "url": "https://en.wikipedia.org/wiki/Sutton_Hoo"
      }
    ],
    "imageArticles": [
      "Sutton Hoo helmet"
    ],
    "images": [],
    "summary": [
      "In 1939 at Sutton Hoo in Suffolk, England, archaeologist Basil Brown and his team excavated an Anglo-Saxon burial mound.",
      "The wooden ship itself had rotted away in acidic soil, leaving a clear 'sand ship' imprint of planks and rivets.",
      "Inside lay rich metalwork—including a helmet, shield, sword, and purse lid—pointing to an early medieval king, likely Raedwald of East Anglia."
    ],
    "story": [
      "In the summer of 1939, as war clouds gathered in Europe, excavator Basil Brown carefully dug into a grassy mound at Sutton Hoo in Suffolk, England.",
      "Beneath the soil lay the ghost of a 90-foot wooden ship—the wood had decayed away, yet iron rivets and stained sand preserved its exact curved shape—holding a dazzling hoard of Anglo-Saxon jewelry, coins, weapons, and a decorated helmet. The burial showed early medieval England was far from a dark age of crude crafts."
    ]
  },
  {
    "id": "lascaux-cave-paintings-1940",
    "title": "The Lascaux Cave Paintings",
    "category": "How we found the past",
    "playlistOrder": 162,
    "connectsTo": [
      "michelangelo-and-sistine-ceiling",
      "otzi-the-iceman-1991"
    ],
    "sources": [
      {
        "label": "Wikipedia — Lascaux",
        "url": "https://en.wikipedia.org/wiki/Lascaux"
      }
    ],
    "imageArticles": [
      "Lascaux"
    ],
    "images": [],
    "summary": [
      "In September 1940 in southwestern France, four teenagers—Marcel Ravidat, Jacques Marsal, Georges Agnel, and Simon Coencas—explored a wooded hill after a dog named Robot went into a hole.",
      "Climbing down a narrow shaft, they discovered walls covered in vivid prehistoric paintings of bulls, horses, and stags about 17,000 years old.",
      "Because visitors' breath and lights harmed the pigments, the original cave was closed to the public and replicas were built."
    ],
    "story": [
      "In September 1940, four French teenagers—Marcel Ravidat, Jacques Marsal, Georges Agnel, and Simon Coencas—were out in the woods near Montignac when a dog named Robot disappeared into a hole near an uprooted tree.",
      "Crawling down a steep shaft into the dark, they found vast chambers painted with charging aurochs, horses, and deer made roughly 17,000 years ago using mineral pigments. Later, breathing, mold, and light threatened the delicate art, so the original cave was closed and faithful replicas were created for visitors."
    ]
  },
  {
    "id": "dead-sea-scrolls-1947",
    "title": "The Dead Sea Scrolls",
    "category": "How we found the past",
    "playlistOrder": 163,
    "connectsTo": [
      "gutenberg-movable-type-and-jikji"
    ],
    "sources": [
      {
        "label": "Wikipedia — Dead Sea Scrolls",
        "url": "https://en.wikipedia.org/wiki/Dead_Sea_Scrolls"
      }
    ],
    "imageArticles": [
      "Dead Sea Scrolls"
    ],
    "images": [],
    "summary": [
      "Around 1946–1947 near Qumran by the Dead Sea, a young Ta'amireh shepherd searching for a stray goat or sheep tossed a stone into a cave opening.",
      "The sound of breaking clay led to jars containing ancient leather and papyrus scrolls.",
      "The manuscripts—dating mostly from around the 3rd century BC to the 1st century AD—preserved early biblical texts and community writings."
    ],
    "story": [
      "Near the rugged cliffs above the Dead Sea in 1946 or 1947, a young shepherd searching for a stray animal threw a stone into a dark cave opening and heard the clink and crack of breaking clay.",
      "Inside were tall pottery jars holding old leather and papyrus scrolls wrapped in linen—the first of the Dead Sea Scrolls. Dating mostly from roughly two thousand years ago, the scrolls became one of the most important manuscript discoveries for studying ancient history and scripture."
    ]
  },
  {
    "id": "finding-the-titanic-robert-ballard-1985",
    "title": "Finding the Titanic",
    "category": "How we found the past",
    "playlistOrder": 164,
    "connectsTo": [
      "deepest-place-in-the-ocean-trieste-1960",
      "titanic-and-its-sister-ships"
    ],
    "sources": [
      {
        "label": "Wikipedia — Wreck of the Titanic",
        "url": "https://en.wikipedia.org/wiki/Wreck_of_the_Titanic"
      },
      {
        "label": "Wikipedia — Robert Ballard",
        "url": "https://en.wikipedia.org/wiki/Robert_Ballard"
      }
    ],
    "imageArticles": [
      "Wreck of the Titanic"
    ],
    "images": [],
    "summary": [
      "After the Titanic sank in April 1912, searchers looked for years without finding the wreck in deep North Atlantic waters.",
      "In 1985, oceanographer Robert Ballard led an expedition that also carried out a Cold War U.S. Navy task to inspect two sunken nuclear submarines (Thresher and Scorpion).",
      "Ballard changed tactics—looking for a trail of debris carried by currents rather than searching blindly for the hull—and spotted the Titanic's boilers and hull on September 1, 1985."
    ],
    "story": [
      "More than seventy years after the RMS Titanic sank in April 1912, nobody knew its exact resting place on the deep ocean floor more than two miles down.",
      "In 1985, oceanographer Robert Ballard led a search using deep-sea imaging gear, aided by a Cold War agreement with the U.S. Navy to inspect two sunken submarines while searching for Titanic. Realizing that debris from a sinking ship trails behind it in currents, Ballard's team tracked a line of wreckage first—leading straight to Titanic's boilers and broken hull on September 1, 1985."
    ]
  },
  {
    "id": "otzi-the-iceman-1991",
    "title": "Ötzi the Iceman",
    "category": "How we found the past",
    "playlistOrder": 165,
    "connectsTo": [
      "lucy-and-laetoli-footprints",
      "lascaux-cave-paintings-1940"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ötzi",
        "url": "https://en.wikipedia.org/wiki/%C3%96tzi"
      }
    ],
    "imageArticles": [
      "Ötzi"
    ],
    "images": [],
    "summary": [
      "In September 1991, hikers Erika and Helmut Simon found a preserved body emerging from melting glacial ice in the Ötztal Alps on the Italy-Austria border.",
      "Radiocarbon dating showed 'Ötzi' lived roughly 5,300 years ago in the Copper Age.",
      "His fur and leather clothing, copper axe, bow and arrows, tattoos, and stomach contents revealed rich clues about prehistoric life."
    ],
    "story": [
      "In September 1991, German hikers Erika and Helmut Simon were walking near a high ridge in the Ötztal Alps along the Italian-Austrian border when they spotted the upper body of a figure frozen in melting ice.",
      "Scientists realized he wasn't a modern mountaineer—he was a Copper Age traveler who lived around 5,300 years ago, preserved by cold and ice. His stitched hide clothing, grass-insulated shoes, copper-bladed axe, and clues from tests and scans turned him into a remarkable time capsule of prehistoric life."
    ]
  },
  {
    "id": "king-under-the-car-park-richard-iii-2012",
    "title": "The King Under the Car Park",
    "category": "How we found the past",
    "playlistOrder": 166,
    "connectsTo": [
      "shakespeare-globe-and-first-folio-1623"
    ],
    "sources": [
      {
        "label": "Wikipedia — Exhumation and reburial of Richard III of England",
        "url": "https://en.wikipedia.org/wiki/Exhumation_and_reburial_of_Richard_III_of_England"
      }
    ],
    "imageArticles": [
      "Richard III of England"
    ],
    "images": [],
    "summary": [
      "King Richard III of England was killed at the Battle of Bosworth Field in 1485, and his burial site in Leicester was lost after friaries dissolved.",
      "In 2012, archaeologists led by Richard Buckley excavated under a Leicester council car park where Grey Friars church once stood.",
      "A skeleton with battle injuries and pronounced scoliosis matched historical clues, and DNA testing with living maternal-line relatives confirmed it was Richard III."
    ],
    "story": [
      "After King Richard III died fighting at the Battle of Bosworth Field in 1485, his body was taken to Leicester and buried in the church of the Grey Friars—but centuries later, after the friary was torn down, nobody knew where his grave lay.",
      "In 2012, archaeologists began digging trenches inside a city council car park in Leicester and soon uncovered a skeleton showing severe curvature of the spine (scoliosis) and battle wounds. Genetic comparison with living descendants on his sister's line confirmed the remains belonged to King Richard III."
    ]
  },
  {
    "id": "hidden-city-of-angkor-lidar",
    "title": "The Hidden City of Angkor",
    "category": "How we found the past",
    "playlistOrder": 167,
    "connectsTo": [
      "machu-picchu-1911"
    ],
    "sources": [
      {
        "label": "Wikipedia — Angkor",
        "url": "https://en.wikipedia.org/wiki/Angkor"
      }
    ],
    "imageArticles": [
      "Angkor Wat"
    ],
    "images": [],
    "summary": [
      "Angkor in Cambodia was the heart of the Khmer Empire (9th–15th centuries), famous for temples like Angkor Wat.",
      "Dense forest cover hid much of the surrounding layout of roads, canals, ponds, and neighborhoods from ground surveys.",
      "Using airborne LIDAR (laser scanning from helicopters), researchers mapped the ground beneath the tree canopy and revealed a sprawling urban network."
    ],
    "story": [
      "Visitors to Angkor in Cambodia see towering stone temples like Angkor Wat, yet those temples once sat inside a vast medieval metropolis that supported hundreds of thousands of people.",
      "Thick tropical forest canopy hid much of the ground beneath it from traditional mapping until archaeologists used LIDAR—firing laser pulses from a helicopter to measure ground height through gaps in leaves. The resulting maps revealed straight roads, canals, water reservoirs, and house mounds spreading far around the temples."
    ]
  },
  {
    "id": "olympic-games-ancient-and-modern",
    "title": "The Olympic Games, Ancient and Modern",
    "category": "Arts, culture, and sport",
    "playlistOrder": 168,
    "connectsTo": [
      "battle-of-marathon-490-bc",
      "jesse-owens-1936-berlin-olympics"
    ],
    "sources": [
      {
        "label": "Wikipedia — Ancient Olympic Games",
        "url": "https://en.wikipedia.org/wiki/Ancient_Olympic_Games"
      },
      {
        "label": "Wikipedia — 1896 Summer Olympics",
        "url": "https://en.wikipedia.org/wiki/1896_Summer_Olympics"
      }
    ],
    "imageArticles": [
      "Ancient Olympic Games"
    ],
    "images": [],
    "summary": [
      "Ancient Greek athletes gathered every four years at Olympia for footraces, wrestling, chariot racing, and other contests honoring Zeus.",
      "The ancient games ran for centuries before ending in late antiquity as Roman and Christian rules shifted.",
      "Inspired by revival efforts—especially Pierre de Coubertin—the first modern Olympics opened in Athens in 1896, where water carrier Spyridon Louis won the marathon."
    ],
    "story": [
      "Starting in 776 BC according to ancient tradition, Greeks gathered every four years at Olympia to compete in footraces, wrestling, discus, javelin, and chariot races during a sacred truce.",
      "The ancient games carried on for roughly a thousand years before fading out in late antiquity. In 1896, driven by revival efforts led by Pierre de Coubertin, the modern Olympic Games opened in Athens—where Greek water carrier Spyridon Louis thrilled the crowd by winning the marathon."
    ]
  },
  {
    "id": "michelangelo-and-sistine-ceiling",
    "title": "Michelangelo and the Sistine Ceiling",
    "category": "Arts, culture, and sport",
    "playlistOrder": 169,
    "connectsTo": [
      "lascaux-cave-paintings-1940",
      "theft-of-the-mona-lisa-1911"
    ],
    "sources": [
      {
        "label": "Wikipedia — Sistine Chapel ceiling",
        "url": "https://en.wikipedia.org/wiki/Sistine_Chapel_ceiling"
      }
    ],
    "imageArticles": [
      "Sistine Chapel ceiling"
    ],
    "images": [],
    "summary": [
      "Michelangelo Buonarroti thought of himself first and foremost as a sculptor in marble rather than a fresco painter.",
      "Around 1508, Pope Julius II pressed him to paint the vast ceiling of the Sistine Chapel in Rome.",
      "Working for about four years on tall scaffolding and painting wet lime plaster ('buon fresco'), Michelangelo created iconic biblical scenes."
    ],
    "story": [
      "Michelangelo saw himself primarily as a sculptor who freed figures from blocks of marble, so when Pope Julius II urged him to paint the huge ceiling of the Sistine Chapel in 1508, Michelangelo wasn't eager.",
      "Painting in true fresco ('buon fresco') meant laying fresh wet plaster each day and painting fast before it dried, standing and craning upward on wooden scaffolding for roughly four years. The finished vault—with scenes from Genesis including The Creation of Adam—became one of art history's landmarks."
    ]
  },
  {
    "id": "shakespeare-globe-and-first-folio-1623",
    "title": "Shakespeare, the Globe, and the First Folio",
    "category": "Arts, culture, and sport",
    "playlistOrder": 170,
    "connectsTo": [
      "gutenberg-movable-type-and-jikji",
      "king-under-the-car-park-richard-iii-2012"
    ],
    "sources": [
      {
        "label": "Wikipedia — Globe Theatre",
        "url": "https://en.wikipedia.org/wiki/Globe_Theatre"
      },
      {
        "label": "Wikipedia — First Folio",
        "url": "https://en.wikipedia.org/wiki/First_Folio"
      }
    ],
    "imageArticles": [
      "Globe Theatre"
    ],
    "images": [],
    "summary": [
      "William Shakespeare's plays were written for live stage performance in London's theaters, including the Globe.",
      "In June 1613, a cannon fired during a performance of Henry VIII ignited the Globe's thatched roof and burned the theater down.",
      "In 1623, fellow actors John Heminges and Henry Condell published the First Folio, preserving thirty-six plays—about half of which might otherwise have been lost."
    ],
    "story": [
      "In William Shakespeare's day, playwrights didn't usually publish polished collected books of their plays—scripts belonged to acting companies and were meant to be spoken on stage.",
      "In June 1613, a theatrical cannon shot during a performance of Henry VIII set the thatched roof of the Globe Theatre ablaze, burning the playhouse to the ground. Seven years after Shakespeare died, two of his fellow actors, John Heminges and Henry Condell, gathered scripts to print the 1623 First Folio—saving eighteen plays that had never appeared in print before."
    ]
  },
  {
    "id": "beethovens-ninth-symphony-1824",
    "title": "Beethoven's Ninth Symphony",
    "category": "Arts, culture, and sport",
    "playlistOrder": 171,
    "connectsTo": [
      "louis-braille-and-raised-dot-writing",
      "edisons-phonograph-1877"
    ],
    "sources": [
      {
        "label": "Wikipedia — Symphony No. 9 (Beethoven)",
        "url": "https://en.wikipedia.org/wiki/Symphony_No._9_(Beethoven)"
      }
    ],
    "imageArticles": [
      "Symphony No. 9 (Beethoven)"
    ],
    "images": [],
    "summary": [
      "Ludwig van Beethoven began losing his hearing in his late twenties and was almost completely deaf by the time he composed his Ninth Symphony.",
      "The Ninth premiered in Vienna in May 1824 and ended with the soaring choral 'Ode to Joy.'",
      "Accounts tell of contralto Caroline Unger gently turning Beethoven around to face the cheering, applauding audience he couldn't hear."
    ],
    "story": [
      "Imagine writing music of sweeping power and delicate detail when your own hearing has faded to near silence.",
      "By the time Ludwig van Beethoven finished his Ninth Symphony in 1824, he was almost entirely deaf, relying on ear trumpets, memory, and an inner musical ear. At the premiere in Vienna, Beethoven stood near the stage—and when the hall erupted in applause at the end, a singer turned him gently around so he could see the waving hands and cheering crowd."
    ]
  },
  {
    "id": "sequoyah-and-cherokee-writing-system",
    "title": "Sequoyah and the Cherokee Writing System",
    "category": "Arts, culture, and sport",
    "playlistOrder": 172,
    "connectsTo": [
      "navajo-code-talkers-wwii",
      "the-alphabet-phoenician-to-roman"
    ],
    "sources": [
      {
        "label": "Wikipedia — Sequoyah",
        "url": "https://en.wikipedia.org/wiki/Sequoyah"
      },
      {
        "label": "Wikipedia — Cherokee syllabary",
        "url": "https://en.wikipedia.org/wiki/Cherokee_syllabary"
      }
    ],
    "imageArticles": [
      "Cherokee syllabary"
    ],
    "images": [],
    "summary": [
      "Sequoyah—a silversmith and Cherokee citizen—did not read English or other written languages, yet saw how 'talking leaves' (writing) stored knowledge.",
      "Over roughly twelve years of experimentation, he created a syllabary of 86 characters representing syllables in the Cherokee language.",
      "The system spread rapidly, enabling widespread Cherokee literacy, books, and the Cherokee Phoenix newspaper."
    ],
    "story": [
      "Watching how Europeans used written marks on paper to keep records and send messages across miles, Sequoyah became determined to create a writing system for his own Cherokee language—even though he couldn't read any language himself.",
      "At first neighbors thought he was chasing a strange hobby, and he tried picture signs and complex marks before realizing a smaller set of symbols for spoken syllables worked cleanly. His 86-character syllabary caught on so quickly that thousands of Cherokee people learned to read and write within a few years."
    ]
  },
  {
    "id": "louis-braille-and-raised-dot-writing",
    "title": "Louis Braille",
    "category": "Arts, culture, and sport",
    "playlistOrder": 173,
    "connectsTo": [
      "beethovens-ninth-symphony-1824",
      "the-alphabet-phoenician-to-roman"
    ],
    "sources": [
      {
        "label": "Wikipedia — Louis Braille",
        "url": "https://en.wikipedia.org/wiki/Louis_Braille"
      },
      {
        "label": "Wikipedia — Braille",
        "url": "https://en.wikipedia.org/wiki/Braille"
      }
    ],
    "imageArticles": [
      "Braille"
    ],
    "images": [],
    "summary": [
      "After an accident with a tool in his father's harness workshop around age three, Louis Braille lost his sight.",
      "At a school for blind youth in Paris, he learned about Charles Barbier's 'night writing' system of raised dots and dots punched into paper.",
      "As a teenager, Braille refined the system into a compact six-dot cell (two columns of three) that allowed blind readers to read and write quickly."
    ],
    "story": [
      "Around age three in Coupvray, France, Louis Braille injured one eye with a sharp awl in his father's leatherworking shop, and infection spread to affect both eyes, leaving him blind.",
      "Attending the Royal Institute for Blind Youth in Paris, he found raised-letter books slow and bulky to read—until an army officer demonstrated 'night writing,' a code of raised dots designed for reading messages in the dark. Working from that idea as a teenager, Braille created a neat six-dot pattern that let people read smoothly and write with a stylus."
    ]
  },
  {
    "id": "edisons-phonograph-1877",
    "title": "Edison's Phonograph",
    "category": "Arts, culture, and sport",
    "playlistOrder": 174,
    "connectsTo": [
      "muybridge-horse-in-motion-1878",
      "light-bulb-and-war-of-the-currents",
      "beethovens-ninth-symphony-1824"
    ],
    "sources": [
      {
        "label": "Wikipedia — Phonograph",
        "url": "https://en.wikipedia.org/wiki/Phonograph"
      }
    ],
    "imageArticles": [
      "Phonograph"
    ],
    "images": [],
    "summary": [
      "Before sound recording existed, music and speech vanished into thin air the moment they were made unless written in notes or words.",
      "In 1877, Thomas Edison's team built a cylinder device wrapped in thin tinfoil with a stylus that indented vibrations as sound waves hit a diaphragm.",
      "Speaking 'Mary had a little lamb' into the mouthpiece and turning the crank again played the recorded voice back."
    ],
    "story": [
      "Before the late 1870s, no machine could capture a human voice or a song and play it back later—every performance was gone as soon as the sound waves faded.",
      "In 1877, working at his Menlo Park laboratory, Thomas Edison sketched a cylinder machine wrapped in a sheet of tinfoil: sound vibrations moved a diaphragm and needle to press tiny grooves into the foil. When Edison spoke 'Mary had a little lamb' and turned the crank back to the start, the machine played his voice back, astonishing listeners who wondered if a trick was being played."
    ]
  },
  {
    "id": "theft-of-the-mona-lisa-1911",
    "title": "The Theft of the Mona Lisa",
    "category": "Arts, culture, and sport",
    "playlistOrder": 175,
    "connectsTo": [
      "michelangelo-and-sistine-ceiling"
    ],
    "sources": [
      {
        "label": "Wikipedia — Mona Lisa",
        "url": "https://en.wikipedia.org/wiki/Mona_Lisa"
      },
      {
        "label": "Wikipedia — Vincenzo Peruggia",
        "url": "https://en.wikipedia.org/wiki/Vincenzo_Peruggia"
      }
    ],
    "imageArticles": [
      "Mona Lisa"
    ],
    "images": [],
    "summary": [
      "Before 1911, Leonardo da Vinci's Mona Lisa was well known to art lovers, though not yet the global tourist magnet it is today.",
      "In August 1911, former Louvre worker Vincenzo Peruggia hid inside the museum, slipped the painting under his smock, and walked out.",
      "The two-year mystery made headlines worldwide—and crowds flocked to stare at the empty space on the wall until the painting was recovered in 1913."
    ],
    "story": [
      "Before August 1911, the Mona Lisa hung in the Louvre in Paris as a famous Renaissance portrait, though plenty of other paintings drew just as much attention.",
      "Then on a Monday when the museum was closed for cleaning, former staffer Vincenzo Peruggia hid in a closet, lifted the painting from its frame, tucked it under his work smock, and walked out. The theft sparked massive newspaper coverage and police searches—and curious visitors even came to look at the empty spot on the wall before the painting was recovered in Italy two years later."
    ]
  },
  {
    "id": "jesse-owens-1936-berlin-olympics",
    "title": "Jesse Owens at the 1936 Olympics",
    "category": "Arts, culture, and sport",
    "playlistOrder": 176,
    "connectsTo": [
      "olympic-games-ancient-and-modern",
      "jackie-robinson-breaking-baseball-color-barrier-1947",
      "four-minute-mile-roger-bannister-1954"
    ],
    "sources": [
      {
        "label": "Wikipedia — Jesse Owens",
        "url": "https://en.wikipedia.org/wiki/Jesse_Owens"
      },
      {
        "label": "Wikipedia — Luz Long",
        "url": "https://en.wikipedia.org/wiki/Luz_Long"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "The 1936 Summer Olympics took place in Berlin under Nazi Germany's regime, which promoted false ideas of racial superiority.",
      "African American track-and-field star Jesse Owens won four gold medals—in the 100m, 200m, long jump, and 4x100m relay.",
      "German long jumper Luz Long offered helpful advice during qualifying and stood beside Owens on the medal stand, forming a lasting friendship."
    ],
    "story": [
      "When the 1936 Olympic Games opened in Berlin, the host regime wanted the games to showcase its ideology of racial hierarchy.",
      "American sprinter and jumper Jesse Owens—who had once set world records in a single afternoon at a college meet in Ann Arbor—won four gold medals in Berlin: the 100-meter dash, 200-meter dash, long jump, and 4x100-meter relay. During the long jump, German competitor Luz Long offered encouraging advice that helped Owens qualify and showed sportsmanship across political divides."
    ]
  },
  {
    "id": "jackie-robinson-breaking-baseball-color-barrier-1947",
    "title": "Jackie Robinson",
    "category": "Arts, culture, and sport",
    "playlistOrder": 177,
    "connectsTo": [
      "montgomery-bus-boycott-1955-1956",
      "jesse-owens-1936-berlin-olympics"
    ],
    "sources": [
      {
        "label": "Wikipedia — Jackie Robinson",
        "url": "https://en.wikipedia.org/wiki/Jackie_Robinson"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "For decades, Major League Baseball operated with an unwritten 'color line' excluding Black players, leading to the Negro leagues.",
      "Brooklyn Dodgers executive Branch Rickey signed Jackie Robinson, a standout multi-sport athlete, to break the modern MLB color barrier.",
      "Debuting in April 1947, Robinson faced hostility and tough pressure while excelling on the field, and MLB later retired his number 42 across all teams."
    ],
    "story": [
      "By the mid-1940s, talented Black baseball players starred in the Negro leagues while an unwritten color barrier kept them out of Major League Baseball.",
      "Brooklyn Dodgers president Branch Rickey chose Jackie Robinson—an accomplished athlete known for grit and poise—to cross that line, asking him to stay steady under intense scrutiny and hostility. Debuting in April 1947, Robinson won Rookie of the Year and helped change baseball, leading Major League Baseball to retire his number 42 across every club."
    ]
  },
  {
    "id": "four-minute-mile-roger-bannister-1954",
    "title": "The Four-Minute Mile",
    "category": "Arts, culture, and sport",
    "playlistOrder": 178,
    "connectsTo": [
      "jesse-owens-1936-berlin-olympics"
    ],
    "sources": [
      {
        "label": "Wikipedia — Four-minute mile",
        "url": "https://en.wikipedia.org/wiki/Four-minute_mile"
      },
      {
        "label": "Wikipedia — Roger Bannister",
        "url": "https://en.wikipedia.org/wiki/Roger_Bannister"
      }
    ],
    "imageArticles": [],
    "images": [],
    "summary": [
      "For years, running a mile in under four minutes was treated by many runners and observers as an almost impossible barrier.",
      "On May 6, 1954, at Iffley Road track in Oxford, medical student and middle-distance runner Roger Bannister ran a mile in 3:59.4.",
      "Just 46 days later, John Landy broke Bannister's record in 3:58.0, showing how belief and pacing shifted once the mark fell."
    ],
    "story": [
      "For a long time, running a mile in under four minutes sounded like a physical wall no human could break.",
      "On a breezy evening on May 6, 1954, at the Iffley Road track in Oxford, 25-year-old medical student Roger Bannister—fitting training around hospital shifts—paced his race with teammates and sprinted the final lap to finish in 3 minutes 59.4 seconds. Just forty-six days later, Australian runner John Landy ran 3:58.0, showing how quickly a 'limit' can fall once someone proves it's possible."
    ]
  },
  {
    "id": "the-alphabet-phoenician-to-roman",
    "title": "The Alphabet",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 179,
    "connectsTo": [
      "gutenberg-movable-type-and-jikji",
      "rosetta-stone-and-hieroglyphs",
      "sequoyah-and-cherokee-writing-system",
      "louis-braille-and-raised-dot-writing"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of the alphabet",
        "url": "https://en.wikipedia.org/wiki/History_of_the_alphabet"
      },
      {
        "label": "Wikipedia — Phoenician alphabet",
        "url": "https://en.wikipedia.org/wiki/Phoenician_alphabet"
      }
    ],
    "imageArticles": [
      "Phoenician alphabet"
    ],
    "images": [],
    "summary": [
      "Early writing systems often used thousands of pictographs or hundreds of syllable signs, which took years to master.",
      "Phoenician traders used a compact set of consonant signs around 1000 BC, and Greeks adapted signs to include vowels.",
      "Romans shaped the Latin alphabet used in English today—where 'A' traces back to an early symbol for an ox head ('aleph')."
    ],
    "story": [
      "Imagine having to memorize thousands of picture symbols or hundreds of different signs just to write a grocery list.",
      "Around 1000 BC, Phoenician traders used a compact set of around twenty-two symbols mostly for consonant sounds, which made writing much easier to learn for trade. Greeks adapted the letters and added clear signs for vowels, and Romans refined the shapes into the capitals we use today—where the letter A began as a sketch of an ox's head tipped sideways."
    ]
  },
  {
    "id": "money-coins-and-paper-currency",
    "title": "Money",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 180,
    "connectsTo": [
      "gutenberg-movable-type-and-jikji",
      "first-emperor-of-china",
      "mansa-musa-pilgrimage-to-mecca-1324",
      "zero-and-our-numbers"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of money",
        "url": "https://en.wikipedia.org/wiki/History_of_money"
      },
      {
        "label": "Wikipedia — Lydia",
        "url": "https://en.wikipedia.org/wiki/Lydia"
      }
    ],
    "imageArticles": [
      "History of money"
    ],
    "images": [],
    "summary": [
      "Before standardized coins, people traded goods directly (barter) or weighed out pieces of precious metal each time.",
      "Around the 7th century BC in Lydia (western Anatolia), people began stamping metal pieces of set weight and purity into early coins.",
      "Paper money appeared first in Song-era China—and surprised travelers like Marco Polo who were used to heavy metal coins."
    ],
    "story": [
      "Trading goods directly works fine until you have shoes to trade and want bread from a baker who already has enough shoes—or until you have to weigh bits of silver on a scale every time you buy something.",
      "In the kingdom of Lydia in western Anatolia around the 600s BC, rulers stamped small lumps of electrum (a natural gold-silver alloy) with official marks so people could trust their weight and value without re-weighing every time. Centuries later in China, merchants and governments began using paper money, which amazed European travelers like Marco Polo."
    ]
  },
  {
    "id": "zero-and-our-numbers",
    "title": "Zero and Our Numbers",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 181,
    "connectsTo": [
      "shannon-binary-logic-1s-and-0s",
      "money-coins-and-paper-currency"
    ],
    "sources": [
      {
        "label": "Wikipedia — Hindu–Arabic numeral system",
        "url": "https://en.wikipedia.org/wiki/Hindu%E2%80%93Arabic_numeral_system"
      },
      {
        "label": "Wikipedia — 0",
        "url": "https://en.wikipedia.org/wiki/0"
      },
      {
        "label": "Wikipedia — Liber Abaci",
        "url": "https://en.wikipedia.org/wiki/Liber_Abaci"
      }
    ],
    "imageArticles": [
      "Hindu–Arabic numeral system"
    ],
    "images": [],
    "summary": [
      "Roman numerals (like I, V, X, L, C, D, M) are awkward for adding, subtracting, or multiplying large numbers.",
      "Indian mathematicians developed place-value decimal numerals including zero as both a placeholder and a number.",
      "Scholars in the Islamic world such as al-Khwarizmi expanded math with these numerals, and Fibonacci's 1202 book Liber Abaci helped introduce them to Europe."
    ],
    "story": [
      "Try multiplying CXXIV by XVIII in your head using Roman numerals—even keeping columns straight gets messy fast.",
      "Mathematicians in India developed a place-value system using nine digits plus zero—a breakthrough that lets the same digit mean ones, tens, or hundreds depending on its spot and treats zero as a real value. Through scholars in Baghdad like al-Khwarizmi and later Leonardo of Pisa (Fibonacci) in his 1202 book Liber Abaci, these numerals spread through Europe and made everyday arithmetic vastly simpler."
    ]
  },
  {
    "id": "why-english-has-two-words-cow-beef-pig-pork",
    "title": "Why English Has Two Words for Everything",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 182,
    "connectsTo": [
      "joan-of-arc-1429-1431",
      "sutton-hoo-ship-burial-1939"
    ],
    "sources": [
      {
        "label": "Wikipedia — Influence of French on English",
        "url": "https://en.wikipedia.org/wiki/Influence_of_French_on_English"
      },
      {
        "label": "Wikipedia — Norman Conquest",
        "url": "https://en.wikipedia.org/wiki/Norman_Conquest"
      }
    ],
    "imageArticles": [
      "Bayeux Tapestry"
    ],
    "images": [],
    "summary": [
      "After William the Conqueror won the Battle of Hastings in 1066, a French-speaking Norman ruling class governed England alongside an Old English-speaking population.",
      "Everyday farmers and herders tended live animals using Old English words like 'cow,' 'pig,' and 'sheep.'",
      "Norman nobles and cooks served the meat at table using words rooted in Old French—giving us 'beef' (boeuf), 'pork' (porc), and 'mutton' (mouton)."
    ],
    "story": [
      "Ever wonder why a farm animal has one name in English—cow, pig, sheep, calf—but the meat on a plate has a different name: beef, pork, mutton, veal?",
      "After the Norman Conquest of England in 1066, French-speaking Norman lords became the ruling class while most farmers and herders kept speaking Old English. English speakers who cared for the animals kept words like cow and pig, while French words—boeuf, porc, mouton—became the names for meat served at noble tables."
    ]
  },
  {
    "id": "calendar-and-missing-days-1582",
    "title": "The Calendar and the Missing Days",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 183,
    "connectsTo": [
      "magellan-voyage-1519",
      "assassination-of-julius-caesar-44-bc"
    ],
    "sources": [
      {
        "label": "Wikipedia — Gregorian calendar",
        "url": "https://en.wikipedia.org/wiki/Gregorian_calendar"
      },
      {
        "label": "Wikipedia — Julian calendar",
        "url": "https://en.wikipedia.org/wiki/Julian_calendar"
      }
    ],
    "imageArticles": [
      "Gregorian calendar"
    ],
    "images": [],
    "summary": [
      "Earth takes about 365.2422 days to orbit the Sun, slightly longer than the 365.25-day average of Julius Caesar's Julian calendar.",
      "Over centuries, that tiny difference shifted calendar dates slowly out of step with the seasons and spring equinox.",
      "In October 1582, Pope Gregory XIII introduced the Gregorian calendar and skipped ten days in that month—so October 4 was followed directly by October 15."
    ],
    "story": [
      "Earth doesn't take an exact whole number of days to go around the Sun—it takes about 365 and a quarter days, a little bit less.",
      "Julius Caesar's Julian calendar added a leap day every four years, which was close, yet still a few minutes too long each year—causing the calendar to drift by roughly a day every century and a quarter until spring arrived earlier on the calendar. When Pope Gregory XIII introduced the Gregorian calendar in 1582, ten calendar days were skipped in places adopting it right away, so October 4, 1582, was followed by October 15."
    ]
  },
  {
    "id": "the-potato-andes-to-europe-and-ireland",
    "title": "The Potato",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 184,
    "connectsTo": [
      "svalbard-global-seed-vault",
      "inca-empire-chasquis-and-atahualpa"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of the potato",
        "url": "https://en.wikipedia.org/wiki/History_of_the_potato"
      }
    ],
    "imageArticles": [
      "History of the potato"
    ],
    "images": [],
    "summary": [
      "Indigenous farmers in the Andes domesticated potatoes thousands of years ago in a wide variety of shapes and colors.",
      "Spanish voyages brought potatoes to Europe in the 1500s, where they were initially viewed with suspicion or curiosity before becoming a staple crop.",
      "Heavy reliance on a narrow set of potato varieties in Ireland made farming vulnerable when the water mold Phytophthora infestans caused late blight and the Great Famine starting in 1845."
    ],
    "story": [
      "Long before anyone in Europe had ever seen a potato, farmers in the Andes mountains of South America had cultivated hundreds of potato varieties adapted to cool mountain weather.",
      "After Spanish ships carried potatoes across the Atlantic in the 1500s, Europeans were slow to accept them—sometimes suspecting them because they belonged to the nightshade family—before realizing how nutritious and high-yielding they were. Yet relying heavily on one main crop carried steep risk: when a blight fungus-like organism struck in 1845, crop failure triggered a devastating famine in Ireland."
    ]
  },
  {
    "id": "chocolate-cacao-to-chocolate-bar",
    "title": "Chocolate",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 185,
    "connectsTo": [
      "tenochtitlan-and-cortes-1519-1521"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of chocolate",
        "url": "https://en.wikipedia.org/wiki/History_of_chocolate"
      }
    ],
    "imageArticles": [
      "History of chocolate"
    ],
    "images": [],
    "summary": [
      "Mesoamerican civilizations—including the Maya and Aztecs—harvested cacao beans and prepared frothy, unsweetened, often spiced or bitter drinks.",
      "Spanish explorers brought cacao back to Europe, where sugar, vanilla, and warm spices were added to sweeten the drink.",
      "In the 1800s, advances like cocoa presses and eating chocolate recipes—including Fry's in 1847—turned cocoa into solid chocolate bars."
    ],
    "story": [
      "Today's sweet chocolate bar started out thousands of years ago in Mesoamerica as a bitter, earthy drink made from roasted, ground cacao beans—often seasoned with chili, spices, or cornmeal rather than sugar.",
      "When cacao reached Europe via Spanish voyages in the 1500s, people began sweetening the hot drink with sugar and honey. Later, presses that squeezed out cocoa butter and new mixing techniques allowed makers—such as J. S. Fry & Sons in 1847—to produce solid eating chocolate bars."
    ]
  },
  {
    "id": "the-metre-french-revolution-measurement",
    "title": "The Metre",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 186,
    "connectsTo": [
      "eratosthenes-measuring-earth",
      "french-revolution-1789-to-napoleon"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of the metre",
        "url": "https://en.wikipedia.org/wiki/History_of_the_metre"
      }
    ],
    "imageArticles": [
      "History of the metre"
    ],
    "images": [],
    "summary": [
      "Before standard metric units, length measurements like feet, cubits, or ells varied from town to town and ruler to ruler.",
      "During the French Revolution in the 1790s, scientists aimed to define a universal unit of length—the metre—based on nature (one ten-millionth of the quadrant from North Pole to Equator).",
      "Astronomers Jean-Baptiste Delambre and Pierre Méchain spent years surveying the meridian arc between Dunkirk and Barcelona amid war and suspicion."
    ],
    "story": [
      "Before standard metric units, a 'foot' or 'yard' or 'ell' wasn't always the same length from one town or kingdom to the next—making trade and science messy.",
      "During the French Revolution in the 1790s, reformers wanted a unit of length tied to Earth itself rather than a king's foot, defining the metre as one ten-millionth of the distance from the Equator to the North Pole along the Paris meridian. Surveyors Jean-Baptiste Delambre and Pierre Méchain spent years measuring angles and distances from Dunkirk to Barcelona through wartime suspicion to establish that baseline."
    ]
  },
  {
    "id": "food-in-cans-appert-and-can-opener",
    "title": "Food in Cans",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 187,
    "connectsTo": [
      "pasteur-rabies-joseph-meister-1885",
      "napoleon-march-to-moscow-1812"
    ],
    "sources": [
      {
        "label": "Wikipedia — Nicolas Appert",
        "url": "https://en.wikipedia.org/wiki/Nicolas_Appert"
      },
      {
        "label": "Wikipedia — Canning",
        "url": "https://en.wikipedia.org/wiki/Canning"
      },
      {
        "label": "Wikipedia — Can opener",
        "url": "https://en.wikipedia.org/wiki/Can_opener"
      }
    ],
    "imageArticles": [
      "Canning"
    ],
    "images": [],
    "summary": [
      "Spoilage made storing food for armies, navies, and long journeys difficult.",
      "Around 1810, Nicolas Appert won a French government prize by sealing food in glass jars and heating them in boiling water to preserve them.",
      "Metal cans followed soon after, yet handy mechanical can openers weren't invented until decades later—so people used knives, chisels, or hammers to open cans at first."
    ],
    "story": [
      "Keeping meat, soups, and vegetables from spoiling without refrigeration was a major challenge for armies and sailors on long campaigns.",
      "Responding to a French government prize offer, confectioner and chef Nicolas Appert showed around 1810 that sealing food tightly inside glass bottles and boiling them kept it good for months—before Louis Pasteur later explained how heat destroyed spoilage microbes. Tin-plated iron cans soon replaced fragile glass, though convenient geared can openers didn't arrive for decades, leaving people to pry cans open with knives or chisels."
    ]
  },
  {
    "id": "the-bicycle-karl-drais-1817",
    "title": "The Bicycle",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 188,
    "connectsTo": [
      "bertha-benz-road-trip-1888",
      "krakatoa-eruption-1883"
    ],
    "sources": [
      {
        "label": "Wikipedia — Dandy horse",
        "url": "https://en.wikipedia.org/wiki/Dandy_horse"
      },
      {
        "label": "Wikipedia — Year Without a Summer",
        "url": "https://en.wikipedia.org/wiki/Year_Without_a_Summer"
      }
    ],
    "imageArticles": [
      "Dandy horse"
    ],
    "images": [],
    "summary": [
      "In 1815, Mount Tambora in Indonesia erupted violently, injecting ash that contributed to cool weather and poor harvests in 1816 ('the year without a summer').",
      "Food and oat shortages made keeping horses expensive in parts of Europe.",
      "In 1817, German inventor Karl Drais built the 'Laufmaschine' (draisine)—a two-wheeled steerable wooden running machine pushed along with the feet, an early ancestor of the bicycle."
    ],
    "story": [
      "After the massive 1815 eruption of Mount Tambora in Indonesia sent volcanic ash high into the atmosphere, unusual weather and crop failures hit parts of Europe in 1816—remembered as the 'year without a summer.'",
      "With harvests poor and grain and horse feed scarce and costly, German inventor Karl Drais built a two-wheeled wooden machine with a handlebar in 1817 that a rider straddled and pushed along with their feet. That 'running machine' (draisine) laid a key stepping stone toward pedals, chains, and modern bicycles."
    ]
  },
  {
    "id": "the-postage-stamp-rowland-hill-1840",
    "title": "The Postage Stamp",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 189,
    "connectsTo": [
      "the-telephone-sound-to-wire-1876"
    ],
    "sources": [
      {
        "label": "Wikipedia — Penny Black",
        "url": "https://en.wikipedia.org/wiki/Penny_Black"
      },
      {
        "label": "Wikipedia — Rowland Hill (postal reformer)",
        "url": "https://en.wikipedia.org/wiki/Rowland_Hill_(postal_reformer)"
      }
    ],
    "imageArticles": [
      "Penny Black"
    ],
    "images": [],
    "summary": [
      "Before 1840 in Britain, mail delivery was often paid by the person receiving the letter—based on distance and page count—and recipients sometimes refused costly letters.",
      "Rowland Hill proposed cheap, uniform postage paid in advance by the sender.",
      "In May 1840, Britain issued the Penny Black, the world's first adhesive postage stamp."
    ],
    "story": [
      "Before the 1840s, sending a letter in Britain could be surprisingly expensive and awkward because the person receiving the letter usually paid the fee based on how many sheets of paper were used and how far it traveled.",
      "Sometimes people refused deliveries they couldn't afford, leaving postal workers with unpaid letters. Reformer Rowland Hill proposed low, uniform rates paid upfront by the sender—leading to the Penny Black in 1840, the world's first sticky postage stamp showing Queen Victoria."
    ]
  },
  {
    "id": "time-zones-1883-railroads",
    "title": "Time Zones",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 190,
    "connectsTo": [
      "john-harrison-longitude-clocks",
      "steam-engine-watt-and-rainhill-trials"
    ],
    "sources": [
      {
        "label": "Wikipedia — History of time in the United States",
        "url": "https://en.wikipedia.org/wiki/History_of_time_in_the_United_States"
      },
      {
        "label": "Wikipedia — Standard time",
        "url": "https://en.wikipedia.org/wiki/Standard_time"
      }
    ],
    "imageArticles": [
      "Time zone"
    ],
    "images": [],
    "summary": [
      "For centuries, towns set their clocks by local solar noon—when the Sun was highest overhead—so neighboring towns had slightly different times.",
      "Fast trains and telegraphs exposed the confusion of dozens of local times and complicated timetables.",
      "On November 18, 1883 ('the day of two noons'), North American railroads adopted four standard time zones, which gradually became standard practice."
    ],
    "story": [
      "Before time zones, almost every town kept its own 'sun time,' setting noon when the Sun stood highest overhead—meaning clocks in Chicago were about fifty minutes behind clocks in New York.",
      "Once fast trains and telegraph lines linked cities across hundreds of miles, dozens of local times made train schedules confusing and risky. On Sunday, November 18, 1883, North American railroads switched to four standard time zones—giving many towns 'two noons' that day as clocks adjusted to shared railway time."
    ]
  },
  {
    "id": "the-teddy-bear-1902",
    "title": "The Teddy Bear",
    "category": "Why everyday things are the way they are",
    "playlistOrder": 191,
    "connectsTo": [
      "wolves-return-to-yellowstone-1995"
    ],
    "sources": [
      {
        "label": "Wikipedia — Teddy bear",
        "url": "https://en.wikipedia.org/wiki/Teddy_bear"
      }
    ],
    "imageArticles": [
      "Teddy bear"
    ],
    "images": [],
    "summary": [
      "In November 1902, President Theodore Roosevelt went on a bear hunt in Mississippi and declined to shoot an older, injured bear tied up for him.",
      "Political cartoonist Clifford Berryman drew the moment for the Washington Post, helping popularize 'Teddy's bear.'",
      "Shopkeepers Morris and Rose Michtom in Brooklyn made plush bears and got Roosevelt's permission to use 'Teddy,' while Margarete Steiff's company in Germany also launched jointed plush bears."
    ],
    "story": [
      "During a hunting trip in Mississippi in November 1902, President Theodore Roosevelt hadn't had much luck until guides cornered an older, worn-out bear and tied it to a tree so he could take a shot.",
      "Roosevelt refused to shoot it as unsportsmanlike, and editorial cartoonist Clifford Berryman drew a popular cartoon of the scene in the Washington Post. Soon after, shopkeepers in Brooklyn made stuffed bears called 'Teddy's bears'—around the same time toy maker Steiff in Germany introduced jointed plush bears—turning a political moment into a classic toy."
    ]
  }
];

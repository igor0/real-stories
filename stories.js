// Real Stories: the book's contents.
// Each story: id, title, chapter, year (for ordering; negative = BC), when (shown under the title),
// kids (one short sentence per page), kidPictures (for each page, the picture to show), story (paragraphs for a grown-up to read or retell),
// connectsTo (related story ids), sources, imageArticles (Wikipedia articles to take a picture from),
// images (optional hand-picked pictures).

// The home page groups the chapters onto shelves.
window.SHELVES = [
  {
    "name": "Science",
    "chapters": [
      "Stars and Planets",
      "Planet Earth",
      "Living Things",
      "Medicine",
      "Physics and Chemistry"
    ]
  },
  {
    "name": "Technology",
    "chapters": [
      "Inventions",
      "Computers",
      "Space Travel",
      "Everyday Things"
    ]
  },
  {
    "name": "Adventures",
    "chapters": [
      "Explorers",
      "Disasters and Rescues",
      "Great Discoveries"
    ]
  },
  {
    "name": "History",
    "chapters": [
      "Prehistory",
      "Ancient World",
      "Middle Ages",
      "Renaissance and Discovery",
      "Age of Revolutions",
      "The Modern World",
      "Art, Music, and Words"
    ]
  }
];
window.CHAPTERS = window.SHELVES.reduce(function (all, shelf) { return all.concat(shelf.chapters); }, []);

window.STORIES = [
  {
    "id": "how-big-is-the-sky",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, people thought the sky was a big dome over a flat Earth.",
      "Then the Greeks saw Earth’s round shadow on the Moon. The Earth is a ball!",
      "People thought the Sun, Moon, and stars all went around the Earth.",
      "Then Copernicus said: the Earth goes around the Sun!",
      "With a telescope, Galileo saw that the Milky Way is made of countless stars.",
      "The stars are other suns, so far away their light takes years to reach us!",
      "Then they found that our Milky Way is just one of many galaxies!",
      "Every time we look closer, the universe turns out to be even bigger!"
    ],
    "kidPictures": [
      [
        "File:FlammarionWoodcut.jpg"
      ],
      [
        "File:Lunar eclipse of 2017 August 7 Kuwait.jpg"
      ],
      [
        "File:Cellarius ptolemaic system.jpg"
      ],
      [
        "File:1661 Cellarius's chart illustrating Copernicus' heliocentric model of the universe.jpg"
      ],
      [
        "File:036 Milky Way during Perseids seen from Oeschinensee with water reflections Photo by Giles Laurent.jpg"
      ],
      [
        "File:The bright star Alpha Centauri and its surroundings.jpg"
      ],
      [
        "File:Andromeda Galaxy (with h-alpha).jpg"
      ],
      [
        "File:Hubble ultra deep field.jpg"
      ]
    ],
    "title": "How Big Is the Sky?",
    "chapter": "Stars and Planets",
    "year": -2000,
    "when": "From ancient times to today",
    "sources": [
      {
        "title": "History of astronomy",
        "url": "https://en.wikipedia.org/wiki/History_of_astronomy"
      }
    ],
    "grown": [
      "Look up on a clear night and the sky looks like a great dark bowl, sprinkled with lights, turning slowly over our heads. For most of history, that is what people thought it was. Many ancient peoples, in Mesopotamia, Egypt and elsewhere, imagined the sky as a dome, not very far above a flat Earth, with the stars fixed onto it like lamps.",
      "The ancient Greeks worked out that the Earth is a ball. During an eclipse of the Moon, the Earth’s shadow slides across the Moon, and its edge is always curved, whichever way the Earth is turned. Only a ball casts a round shadow from every side.",
      "Most Greeks believed the Earth sat still in the middle of everything, with the Sun, Moon, planets and stars carried around it on giant invisible spheres, like layers of an onion. One astronomer, Aristarchus, suggested more than 2,200 years ago that the Sun was in the middle instead, but hardly anyone agreed.",
      "In 1543, Nicolaus Copernicus brought that idea back: the Earth is just one of the planets, going around the Sun. It took more than a century for most astronomers to accept it.",
      "In 1610, Galileo pointed one of the first telescopes at the sky. He saw that the hazy band of the Milky Way was made of countless faint stars, far more than anyone had imagined. Some thinkers began to wonder: are the stars other suns, very far away?",
      "They are. But they are so far away that measuring the distance to even one took two more centuries. In 1838, a German astronomer, Friedrich Bessel, finally did it, for a star called 61 Cygni. Its light takes about eleven years to reach us, even though light could go around the Earth seven times in one second.",
      "In the 1920s, astronomers discovered that our whole Milky Way, with its hundreds of billions of stars, is just one galaxy. The faint, fuzzy patches some telescopes showed were other galaxies, each with billions of stars of its own, millions of light years away.",
      "Today, astronomers think there are hundreds of billions of galaxies, perhaps more. So every time people looked more carefully, the sky turned out to be bigger. The cozy dome above a flat Earth became a universe so vast that nobody has found its edge."
    ]
  },
  {
    "id": "copernicus-tycho-and-kepler",
    "title": "Does the Earth Go Around the Sun?",
    "chapter": "Stars and Planets",
    "year": 1543,
    "when": "1543–1609",
    "kids": [
      "Planets wander across the sky. Sometimes Mars even turns around and goes backwards!",
      "Long ago, people thought the Sun and planets went around the Earth.",
      "Copernicus said: Earth goes around the Sun. When Earth passes Mars, Mars seems to go backwards!",
      "Many people didn’t believe him. The ground doesn’t feel like it’s moving!",
      "Tycho Brahe, a man with a metal nose, measured the planets night after night.",
      "A king gave Tycho a whole island, where he built giant tools to measure the sky.",
      "Kepler used Tycho’s numbers. For years, he tried to fit Mars into a circle. It never fit!",
      "At last he found it: planets go around the Sun in stretched circles!",
      "Every birthday, you have traveled all the way around the Sun!"
    ],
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
    "kidPictures": [
      [
        "File:Apparent retrograde motion of Mars in 2003-frame-78.png"
      ],
      [
        "File:1660 illustration of Claudius Ptolemy's geocentric model of the Universe.jpg"
      ],
      [
        "File:Copernican heliocentrism diagram-2.jpg"
      ],
      [
        "File:Meadow with poppies at sunset.jpg"
      ],
      [
        "File:Tycho Brahe.JPG"
      ],
      [
        "File:Uraniborgskiss 90.jpg"
      ],
      [
        "File:OSIRIS Mars true color.jpg"
      ],
      [
        "File:Kepler 2nd Law Ellipse.png"
      ],
      [
        "File:Italy - birthday cake with candles 5.jpg"
      ]
    ],
    "grown": [
      "For thousands of years, the sky had a puzzle in it. The stars wheeled smoothly around the Earth every night, but the planets didn’t. Mars, for example, would drift one way across the stars for months, then slow down, go backwards for a while, and then turn forward again. Photographs taken over many weeks show it making a loop.",
      "Most astronomers believed everything circled the Earth. To explain the backwards loops, they added smaller circles on top of bigger circles, until the whole system was a tangle.",
      "In 1543, a Polish astronomer named Nicolaus Copernicus published a book with a bold idea: the Sun is in the middle, and the Earth is just one of the planets going around it. Then the backwards loops are simply what you see when the Earth overtakes a slower planet, the way a car you pass on a highway seems to slip backwards.",
      "It was a simpler idea, but it still didn’t predict the planets very well, and many people didn’t believe it. If the Earth spins and races around the Sun, why don’t we feel it, or fall off? Someone had to measure the sky more carefully than ever before.",
      "That person was Tycho Brahe, a Danish nobleman with a metal nose: he had lost part of his real one in a sword fight as a young man.",
      "The king of Denmark gave Tycho an entire island, and there he built an observatory with giant measuring instruments, years before telescopes were invented. For twenty years, he and his assistants measured the planets night after night, more accurately than anyone in history.",
      "Near the end of his life, Tycho hired a brilliant young mathematician named Johannes Kepler, who got his precious records. Kepler set out to find the path of Mars, and it took him years. Every time he tried a circle, his predictions missed Tycho’s measurements by a tiny amount. Kepler trusted Tycho’s numbers, so he kept going.",
      "At last he found the answer: planets travel around the Sun in ellipses, stretched-out circles, moving faster when close to the Sun and slower when far away. Suddenly everything fitted. A few decades later, Isaac Newton would explain why.",
      "Today we know that the Earth goes once around the Sun every year, at about 30 kilometers every second, though we never feel it. So on every birthday, you have traveled all the way around the Sun once more."
    ]
  },
  {
    "id": "bruno-stars-are-suns-exoplanets",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, a man named Giordano Bruno had a big idea.",
      "He said: every star is a sun, like ours!",
      "Maybe they have planets, and maybe living things too!",
      "But planets are too small and dark to see around faraway stars.",
      "In 1995, astronomers saw a star wobble. A planet was pulling it!",
      "It was a giant planet, zooming around its star in just four days!",
      "Now we know of thousands of planets around other stars!",
      "Does any of them have life? Nobody knows yet. Maybe you’ll find out!"
    ],
    "kidPictures": [
      [
        "File:Bronze statue of Giordano Bruno by Ettore Ferrari , Campo de' Fiori, Roma.jpg"
      ],
      [
        "File:036 Milky Way during Perseids seen from Oeschinensee with water reflections Photo by Giles Laurent.jpg"
      ],
      [
        "File:Exoplanet K2-18 b (Illustration).jpg"
      ],
      [
        "File:Very Large Telescope against a beautiful twilight on Cerro Paranal.jpg"
      ],
      [
        "File:Radial Velocity Exoplanet Detection.png"
      ],
      [
        "File:Artist’s Illustration of Ultra-Hot Jupiter (noirlab2609a).tiff"
      ],
      [
        "File:Comparing the TRAPPIST-1 planets (eso1706o).tiff"
      ],
      [
        "File:First Potentially Habitable Earth-Sized Planet Confirmed By Gemini And Keck Observatories (gemini1403a).jpg"
      ]
    ],
    "title": "Are the Stars Other Suns?",
    "chapter": "Stars and Planets",
    "year": 1584,
    "when": "1584 and 1995",
    "sources": [
      {
        "title": "Giordano Bruno",
        "url": "https://en.wikipedia.org/wiki/Giordano_Bruno"
      },
      {
        "title": "51 Pegasi b",
        "url": "https://en.wikipedia.org/wiki/51_Pegasi_b"
      }
    ],
    "grown": [
      "More than four hundred years ago, in Italy, there lived a monk named Giordano Bruno. He was restless, clever and stubborn, and he loved big ideas. He read Copernicus’s book, which said that the Earth goes around the Sun, and he took the idea much further.",
      "In 1584, Bruno wrote that the universe has no edge at all, and that every star in the sky is a sun, like ours. Almost nobody at the time believed that, and nobody could check it.",
      "And if the stars are suns, he said, perhaps they have planets going around them, and perhaps some of those planets have living things on them too. Bruno also disagreed with the Church about religion, which was very dangerous then. He was arrested, refused to take back his beliefs, and in 1600 he was put to death in Rome. Historians say it was mostly for his religious ideas. Today a statue of him stands where he died.",
      "For centuries, Bruno’s question stayed open. Astronomers learned that the stars really are suns. But planets are tiny and dark next to their bright stars, and so far away that no telescope could see them.",
      "Scientists came up with a clever trick. A planet going around a star pulls on the star a tiny bit, making it wobble back and forth. With a very sensitive instrument, you can measure that wobble in the star’s light. In 1995, two Swiss astronomers, Michel Mayor and Didier Queloz, found a star called 51 Pegasi wobbling.",
      "A big planet, about half as heavy as Jupiter, was racing around the star every four days, much closer to it than Mercury is to our Sun. Nobody had expected a giant planet so close. It was the first planet ever found around a star like our Sun, and they later won the Nobel Prize.",
      "Since then, astronomers have found more than six thousand planets around other stars, and they think most stars have planets. Some are giant balls of gas, some are rocky like Earth, and some may be covered in oceans.",
      "A few are just the right distance from their star for liquid water, which all life on Earth needs. New telescopes are now studying the air of some of these planets, looking for signs of life. Bruno’s question is still waiting for an answer."
    ]
  },
  {
    "id": "galileo-moons-of-jupiter-1610",
    "title": "The Moons of Jupiter",
    "chapter": "Stars and Planets",
    "year": 1610,
    "when": "1610",
    "kids": [
      "Long ago, someone invented a tube with glass inside that made faraway things look close.",
      "Galileo built his own telescope, and pointed it at the night sky.",
      "He saw mountains and craters on the Moon, and stars nobody had ever seen!",
      "Then he looked at Jupiter, a big, bright planet.",
      "Next to Jupiter he saw three tiny stars in a line.",
      "The next night, the little stars had moved!",
      "They were moons going around Jupiter!",
      "You can see them too, with binoculars!"
    ],
    "connectsTo": [
      "copernicus-tycho-and-kepler",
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
    "kidPictures": [
      [
        "File:Emblemata 1624.jpg"
      ],
      [
        "File:Galileo telescope replica.jpg"
      ],
      [
        "File:Galileos Original Moon Drawings (3053656871).jpg"
      ],
      [
        "File:Jupiter OPAL 2024.png"
      ],
      [
        "File:Medicean Stars.png"
      ],
      [
        "File:Jupiter-and-its-moons-amateur.jpg"
      ],
      [
        "File:Jupiter Family of Moons by Juno.png"
      ],
      [
        "File:2020 Lornetka Baigish 8x30.jpg"
      ]
    ],
    "grown": [
      "In 1609, an Italian professor named Galileo Galilei heard about a Dutch invention: a tube with glass lenses that made faraway things look close. Sailors and soldiers thought it would be useful for spotting ships and armies.",
      "Galileo worked out how it must work and built his own, then better ones, until he had a telescope that made things look twenty times closer. Then he did something new: he pointed it at the night sky.",
      "He saw that the Moon was not a smooth, perfect ball, as people thought. It had mountains and craters, and he could see the shadows of the mountains change as sunlight moved across them. He saw thousands of stars too faint for anyone’s eyes, and drew everything carefully.",
      "On January 7, 1610, he looked at Jupiter, the brightest planet in the evening sky.",
      "Next to it were three tiny points of light, in a neat line. He assumed they were faraway stars.",
      "The next night, he looked again, and the three little stars were on the other side of Jupiter. That made no sense for stars. Night after night he drew what he saw. Sometimes there were two, sometimes three, and a few nights later he spotted a fourth. They were always in a line, and always stayed close to Jupiter as it moved across the sky.",
      "Galileo realized these were four moons, circling Jupiter, just as our Moon circles the Earth. That was a big deal. Most people believed that everything in the heavens went around the Earth. Here were four worlds that clearly went around something else. Today they are called the Galilean moons: Io, Europa, Ganymede and Callisto.",
      "And here is the best part: you can see them yourself. On a clear night, hold a pair of binoculars very steady and point them at Jupiter. You will see the same little line of lights that Galileo drew more than 400 years ago, and if you look again the next night, they will have moved."
    ]
  },
  {
    "id": "galileo-on-trial-1633",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "With his telescope, Galileo saw that the Earth goes around the Sun.",
      "But powerful people said the Earth stood still in the middle of everything.",
      "He was told to stop teaching it. Years later, his friend became pope. Galileo felt hopeful.",
      "Galileo wrote a book about the moving Earth.",
      "He was put on trial in Rome, and made to say he was wrong.",
      "A story says he whispered: “And yet it moves!”",
      "He had to stay in his house for the rest of his life. But he kept working!",
      "Today, everyone knows Galileo was right."
    ],
    "kidPictures": [
      [
        "File:Galilei telescopes, Museo Galileo, Florence, Inv. 242, 2428, 224088.jpg"
      ],
      [
        "File:Bartolomeu Velho 1568.jpg"
      ],
      [
        "File:Portrait of Pope Urban VIII, by Gian Lorenzo Bernini.jpg"
      ],
      [
        "File:Galileos Dialogue Title Page.png"
      ],
      [
        "File:Galileo before the Holy Office.jpg"
      ],
      [
        "File:North America from low orbiting satellite Suomi NPP.jpg"
      ],
      [
        "File:Villa il gioiello, veduta sul monastero di san matteo in arcetri.JPG"
      ],
      [
        "File:Statue of Galileo Galilei (Uffizi Gallery).jpg"
      ]
    ],
    "title": "Galileo on Trial",
    "chapter": "Stars and Planets",
    "year": 1633,
    "when": "1633",
    "sources": [
      {
        "title": "Galileo affair",
        "url": "https://en.wikipedia.org/wiki/Galileo_affair"
      }
    ],
    "grown": [
      "With his telescope, Galileo Galilei had seen moons going around Jupiter, and Venus changing shape like our Moon. He became convinced that Copernicus was right: the Earth goes around the Sun.",
      "But many people, including powerful leaders of the Catholic Church, believed that the Earth stood still at the center of everything, and that the Bible said so.",
      "In 1616, the Church declared the idea that the Earth moves to be false, and Galileo was warned not to teach it as true. For years he kept quiet. Then a new pope, Urban VIII, who had been his friend and admired his work, came to power.",
      "In 1632, Galileo published a book called the Dialogue, in which three friends argue about whether the Earth moves. He said it was just a discussion of both sides. But the arguments for the moving Earth were clever and convincing, and the man defending the old view was named Simplicio, which sounded like \"simpleton\". The Pope was furious, believing Galileo had made fun of him.",
      "Galileo, nearly seventy and not well, was ordered to Rome to stand trial before a church court. In June 1633, to avoid a far worse punishment, he knelt and declared that he gave up the idea that the Earth moves.",
      "A famous legend says that as he stood up he muttered \"Eppur si muove\": \"And yet it moves.\" Historians don’t think he really said it, at least not out loud, but it shows what people believed he was thinking.",
      "Galileo spent the rest of his life under house arrest at his villa near Florence, and his book was banned. But he kept working. He wrote another book, about how things move and how strong materials are, which was smuggled out and printed in the Netherlands. It helped prepare the way for Isaac Newton.",
      "Over time, the evidence that the Earth moves became overwhelming. In 1992, more than 350 years after the trial, Pope John Paul II said the Church had been wrong to condemn Galileo. Today he is often called the father of modern science, because he trusted careful observation, even when it went against what everyone believed."
    ]
  },
  {
    "id": "halleys-comet-prediction",
    "title": "The Comet That Came Back",
    "chapter": "Stars and Planets",
    "year": 1705,
    "when": "1705–1758",
    "kids": [
      "Long ago, people were scared when a comet appeared in the sky.",
      "Edmond Halley’s friend Newton found the law of gravity. Halley paid to print his book!",
      "Halley studied old records of comets.",
      "He found that one comet came back about every 76 years!",
      "He said: it will come back in 1758.",
      "Halley didn’t live to see it, but on Christmas night 1758, the comet came back!",
      "When it came in 1910, some people bought silly “comet pills” to stay safe!",
      "It will come again in 2061. Maybe you will see it!"
    ],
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
    "kidPictures": [
      [
        "File:Bayeux Tapestry 32-33 comet Halley Harold.jpg"
      ],
      [
        "File:Newton - Principia (1687), title, p. 5, cropped.jpg"
      ],
      [
        "File:Edmond Halley 072 old version.jpg"
      ],
      [
        "File:PSM V76 D021 Orbit of the planets and halley comet.png"
      ],
      [
        "File:Komeet, RP-P-OB-103.449.jpg"
      ],
      [
        "File:Smyth Daylight View over Table Bay Showing the Great Comet of 1843.jpg"
      ],
      [
        "File:Halley's Comet - May 29 1910.jpg"
      ],
      [
        "File:Lspn comet halley.jpg"
      ]
    ],
    "grown": [
      "For most of history, comets were frightening. They appeared without warning, glowing with long tails, and people took them as signs of disaster. In 1066, a comet blazed in the sky just before the Normans conquered England, and it was even stitched into the famous Bayeux Tapestry.",
      "In the early 1700s, an English astronomer named Edmond Halley had a new tool for thinking about comets. His friend Isaac Newton had worked out the law of gravity, and Halley had helped him publish it, even paying for the printing himself. If gravity pulled on comets the same way it pulled on planets, then comets should follow paths around the Sun too.",
      "Halley collected old records of comets, from all over Europe, and worked out their paths through space, a huge amount of calculation.",
      "Three comets, seen in 1531, 1607 and 1682, followed almost exactly the same path. He had seen the 1682 one himself. They were about 76 years apart. Halley decided they weren’t three comets at all, but the same comet, coming back again and again.",
      "He made a daring prediction: the comet would return around the end of 1758. He knew he would not live to see it.",
      "Halley died in 1742. As 1758 went by, astronomers all over Europe watched the sky. On Christmas night, a German farmer who studied the stars, Johann Palitzsch, spotted a faint smudge right where it should be. For the first time, people understood that comets were icy visitors on long, regular journeys around the Sun. The comet was named after Halley.",
      "It has come back every 75 or 76 years since. When it returned in 1910, the Earth passed through its tail. Some people panicked that the tail would poison the air, and salesmen sold \"comet pills\" to protect them. Nothing happened, of course.",
      "It came again in 1986, when a spacecraft flew right into its head and photographed its dark, potato-shaped core of ice and dust. Its next visit is in 2061. A child today might well see it."
    ]
  },
  {
    "id": "discovery-of-neptune-1846",
    "title": "Finding a Planet with Math",
    "chapter": "Stars and Planets",
    "year": 1846,
    "when": "1846",
    "kids": [
      "In 1781, an astronomer found a new planet with his telescope: Uranus!",
      "But Uranus kept going the wrong way, as if something was pulling it.",
      "In France, Le Verrier did giant sums by hand for months, to find the hidden planet.",
      "He wrote a letter: look right here!",
      "That night, astronomers in Berlin pointed this telescope at the spot.",
      "Within an hour, they saw a “star” that wasn’t on their map. The next night, it moved!",
      "It was Neptune, the blue planet, found with math!",
      "Long before, Galileo had drawn Neptune in his notebook, without knowing it was a planet!"
    ],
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
    "kidPictures": [
      [
        "File:Uranus - Voyager 2.jpg"
      ],
      [
        "File:22. Orbits of outer planets, with their positions (22722062366).jpg"
      ],
      [
        "File:Urbain Jean Joseph Leverrier. Line engraving. Wellcome V0003533.jpg"
      ],
      [
        "File:NHP 1879 Berlin Sternwarte Nordseite Tafel VI.jpg"
      ],
      [
        "File:Deutsches Museum München - 15803973590.jpg"
      ],
      [
        "File:Discovery of Neptune1846.png"
      ],
      [
        "File:Neptune Full.jpg"
      ],
      [
        "File:Galileo Galilei (1564 - 1642) - Manuscipt observations of Jupiter, its four moons and stars.jpg"
      ]
    ],
    "grown": [
      "In 1781, the astronomer William Herschel found a new planet, Uranus, the first ever discovered with a telescope. Astronomers used Newton’s law of gravity to work out exactly where Uranus should be, year after year.",
      "But Uranus wouldn’t behave. It drifted ahead of where it should have been, then started falling behind. The difference was tiny, but real. Some people wondered if Newton’s law of gravity was wrong. Others had a different idea: maybe an unknown planet, even farther out, was tugging on Uranus.",
      "If so, where was it? Finding out meant working backwards: from the small wobbles in Uranus’s path, calculate the position of a planet nobody had ever seen. It was a huge job, with months of calculation by hand. In France, a young mathematician named Urbain Le Verrier took it on. In England, a student named John Couch Adams worked on it too.",
      "By the summer of 1846, Le Verrier knew where to look. But French astronomers weren’t interested in searching, so he wrote to Johann Galle at the Berlin Observatory, which had new, detailed star maps.",
      "The letter arrived on September 23. That very night, Galle and his student Heinrich d’Arrest pointed their telescope at the spot. D’Arrest read out the stars on the map while Galle called out what he saw.",
      "Within an hour, Galle found a \"star\" that wasn’t on the map. The next night, it had moved. It was a planet, almost exactly where Le Verrier had said.",
      "The new planet was named Neptune. A French scientist said Le Verrier had discovered it \"with the point of his pen\". In England, an astronomer had actually seen it twice while searching with Adams’s figures, but didn’t check his notes in time to notice.",
      "And long before, in 1612 and 1613, Galileo had drawn Neptune in his notebook while watching Jupiter’s moons. He even noticed it seemed to move a little, but didn’t realize it was a planet. It took mathematics to know where to look."
    ]
  },
  {
    "id": "hubble-andromeda-var-1923",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Through telescopes, people saw fuzzy spirals in the sky.",
      "Were they little clouds nearby, or something much bigger, far away?",
      "Henrietta Leavitt measured stars on thousands of glass photos of the sky.",
      "The slower some stars blink, the brighter they really are. So a dim one must be far away!",
      "Edwin Hubble found one of those stars in the Andromeda spiral.",
      "He was so excited, he wrote “VAR!” on his photo.",
      "The spiral was a whole other galaxy, with billions of stars!",
      "Today, a space telescope named after Hubble photographs galaxies far, far away."
    ],
    "kidPictures": [
      [
        "File:Andromeda Galaxy (with h-alpha).jpg"
      ],
      [
        "File:Messier51 sRGB.jpg"
      ],
      [
        "File:Williamina Fleming's discovery plate of the Horsehead Nebula B02312.tiff"
      ],
      [
        "File:Cepheid Variable Star in Galaxy M100 (2005-12-1694).jpg"
      ],
      [
        "File:Hooker Telescope Mount Wilson 2019.jpg"
      ],
      [
        "File:Snapshots of the star that changed the Universe (opo1115d).jpg"
      ],
      [
        "File:Antennae galaxies xl.jpg"
      ],
      [
        "File:HST over Bahamas.jpg"
      ]
    ],
    "title": "Other Galaxies",
    "chapter": "Stars and Planets",
    "year": 1923,
    "when": "1923",
    "sources": [
      {
        "title": "Andromeda Galaxy",
        "url": "https://en.wikipedia.org/wiki/Andromeda_Galaxy"
      },
      {
        "title": "Henrietta Swan Leavitt",
        "url": "https://en.wikipedia.org/wiki/Henrietta_Swan_Leavitt"
      }
    ],
    "grown": [
      "A hundred years ago, astronomers argued about a big question. Through telescopes, they could see faint, fuzzy patches of light in the sky, some shaped like spirals. The brightest, in the constellation Andromeda, can even be seen without a telescope on a dark night.",
      "Were these spiral clouds small and nearby, inside our own Milky Way? Or were they whole other \"island universes\", huge collections of stars far beyond it? To find out, you needed to know how far away they were, and that is very hard to measure.",
      "The key came from Henrietta Swan Leavitt. She worked at Harvard College Observatory, one of a team of women hired to measure stars on thousands of glass photographs of the sky, a job that needed great patience and care.",
      "She studied a kind of star called a Cepheid, which grows brighter and dimmer, again and again, like a slow heartbeat. In 1912 she discovered a rule: the slower a Cepheid pulses, the brighter it truly is. So if you time its pulse, you know how bright it really is, and from how dim it looks, you can work out how far away it is, the way a dim streetlight looks far away.",
      "In the 1920s, Edwin Hubble was using the biggest telescope in the world, on Mount Wilson in California. On the night of October 5, 1923, he took a long photograph of the Andromeda spiral on a glass plate. He marked a few new points of light \"N\", for nova, an exploding star. But comparing with older photographs, he realized one of them brightened and dimmed regularly. It was a Cepheid.",
      "Hubble crossed out the N, and wrote in red ink: \"VAR!\", for variable star, with an exclamation mark. That glass plate still exists.",
      "He timed its pulse and used Leavitt’s rule. Andromeda was far, far beyond the edge of our Milky Way: today we know it is about two and a half million light years away. The fuzzy spiral was a whole galaxy, with hundreds of billions of stars. Our Milky Way was just one galaxy among countless others.",
      "Hubble went on to discover that the galaxies are moving away from each other, because the universe is growing. The Hubble Space Telescope, launched in 1990, is named after him. It has photographed thousands of galaxies, each one a city of stars."
    ]
  },
  {
    "id": "pluto-discovery-and-flyby",
    "title": "Pluto, the Little Planet",
    "chapter": "Stars and Planets",
    "year": 1930,
    "when": "1930",
    "kids": [
      "Astronomers wondered: is there another planet past Neptune?",
      "A farm boy named Clyde, who built his own telescopes, came to work here.",
      "He took photos of the stars, and looked for a tiny dot that moved.",
      "In 1930, he saw a faint dot jump back and forth. A new planet!",
      "An eleven-year-old girl named Venetia gave it a name: Pluto!",
      "Pluto turned out to be tiny, smaller than our Moon. Now it’s called a dwarf planet.",
      "In 2015, a spacecraft flew all the way to Pluto.",
      "Pluto has a giant heart on it!"
    ],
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
    "kidPictures": [
      [
        "File:Flagstaff-Lowell Observatory-1894-McAllister Dome-1995.jpg"
      ],
      [
        "File:The Telescope that Discovered Pluto.jpg"
      ],
      [
        "File:Pluto discovery plates.png"
      ],
      [
        "File:Lowell blink comparator.jpg"
      ],
      [
        "File:Pluto in True Color - High-Res.jpg"
      ],
      [
        "File:Pluto, Earth & Moon size comparison.jpg"
      ],
      [
        "File:PIA19703-PlutoFlyby-NewHorizons-ArtistConcept-20150709.jpg"
      ],
      [
        "File:Pluto-01 Stern 03 Pluto Color TXT.jpg"
      ]
    ],
    "grown": [
      "After Neptune was found, some astronomers suspected there might be yet another planet, even farther out. An American named Percival Lowell called it \"Planet X\" and built an observatory in Arizona partly to search for it. He died in 1916 without finding it.",
      "In 1929, the observatory hired a young man named Clyde Tombaugh. He had grown up on a farm in Kansas, where hail ruined his family’s crops, and he couldn’t afford to go to college. He built his own telescopes out of farm machinery and old car parts, and sent drawings of Jupiter and Mars to the observatory. They were so good that he got the job.",
      "His task was slow and lonely. He photographed the same small patches of sky a few nights apart. Stars stay still; a planet moves. But each photo had hundreds of thousands of tiny dots.",
      "He put each pair of photos in a machine that flicked back and forth between them, and checked them one patch at a time, for months. On February 18, 1930, he saw a faint dot jumping back and forth. He had found it.",
      "The observatory received more than a thousand suggestions for a name. The winner came from an eleven-year-old girl in England, Venetia Burney, who suggested Pluto, the Roman god of the cold, dark underworld. Her grandfather passed the idea on to an astronomer, and it was chosen.",
      "Pluto turned out to be much smaller than anyone expected, smaller than our own Moon. Later, astronomers found many other icy worlds out beyond Neptune, some almost as big as Pluto. In 2006 they decided Pluto should be called a dwarf planet.",
      "In July 2015, the spacecraft New Horizons flew past Pluto after a nine-year journey of nearly five billion kilometers, the fastest spacecraft ever launched at the time.",
      "It sent back the first close-up pictures: icy mountains, glaciers of frozen nitrogen, a thin blue sky, and a giant pale heart on its surface. Aboard the spacecraft was a small portion of Clyde Tombaugh’s ashes, traveling past the world he discovered."
    ]
  },
  {
    "id": "we-are-made-of-star-stuff",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Everything is made of tiny building blocks called elements.",
      "A young astronomer, Cecilia Payne, split starlight into rainbows, to see what stars are made of.",
      "She found stars are made mostly of hydrogen. People said she was wrong, but she was right!",
      "Deep inside stars, it’s so hot that little atoms smash together into bigger ones!",
      "When a big star dies, it explodes, and throws them out into space.",
      "From that star dust, new stars and planets are born, like our Earth.",
      "Even gold is made in space, when two dead stars crash together!",
      "The stuff in your bones and blood was made in stars. You are made of star stuff!"
    ],
    "kidPictures": [
      [
        "File:The Elements Sampled light.jpg"
      ],
      [
        "File:Spectrum of the sun.jpg"
      ],
      [
        "File:Solar Orbiter’s widest high-res view of the Sun ESA508430.jpg"
      ],
      [
        "File:Magnificent CME Erupts on the Sun - August 31.jpg"
      ],
      [
        "File:Crab Nebula.jpg"
      ],
      [
        "File:Pillars of creation 2014 HST WFC3-UVIS full-res denoised.jpg"
      ],
      [
        "File:Illustration of Colliding Neutron Stars (2005-grb050709-more-3).jpg"
      ],
      [
        "File:The Blue Marble, AS17-148-22727.jpg"
      ]
    ],
    "title": "Everything Is Made in Stars",
    "chapter": "Stars and Planets",
    "year": 1957,
    "when": "1925–1957, and 2017",
    "sources": [
      {
        "title": "Stellar nucleosynthesis",
        "url": "https://en.wikipedia.org/wiki/Stellar_nucleosynthesis"
      },
      {
        "title": "Cecilia Payne-Gaposchkin",
        "url": "https://en.wikipedia.org/wiki/Cecilia_Payne-Gaposchkin"
      },
      {
        "title": "B2FH paper",
        "url": "https://en.wikipedia.org/wiki/B2FH_paper"
      }
    ],
    "grown": [
      "Everything around you, and you yourself, is made of tiny building blocks called elements. The air has oxygen and nitrogen. Your bones have calcium. Your blood has iron. A pencil has carbon. There are about ninety elements in nature. But where did they all come from?",
      "The first clue came from a young astronomer named Cecilia Payne. In 1925, at Harvard, she studied the light of stars split into rainbows called spectra. Each element leaves its own pattern of dark lines in the rainbow, like a fingerprint, so a spectrum shows what a star is made of.",
      "Most experts believed stars were made of the same stuff as the Earth, mostly iron and rock. Payne found that stars are made almost entirely of the two lightest elements, hydrogen and helium. Her answer seemed so impossible that a famous astronomer told her she must be wrong, and she had to write that her result was \"almost certainly not real.\" A few years later, everyone agreed she had been right.",
      "So where did all the other elements come from? Soon after the universe began, there was almost nothing but hydrogen and helium. Scientists worked out that stars are giant furnaces. Deep inside, it is so hot and squeezed that the tiny centers of atoms crash together and stick, making new, heavier elements: helium, then carbon, oxygen, silicon, all the way to iron in the biggest stars.",
      "When a big star runs out of fuel, it collapses and explodes in a supernova, so bright it can outshine a whole galaxy. The explosion scatters all those new elements out into space. The Crab Nebula is what is left of a star that exploded almost a thousand years ago; people in China saw it shining even in daytime.",
      "The elements mix into clouds of gas and dust, and from those clouds, new stars and planets form. Our Sun, the Earth and everything on it formed from such a cloud about four and a half billion years ago.",
      "Some of the rarest elements, like gold, are made in even more violent crashes, when two collapsed, dead stars collide. In 2017, astronomers saw one of these collisions for the first time, and saw the glow of new gold being made.",
      "So the carbon in your body, the oxygen you breathe, the calcium in your bones and the iron in your blood were all made inside stars that exploded long before the Earth existed. As the astronomer Carl Sagan liked to say: \"We are made of star stuff.\""
    ]
  },
  {
    "id": "big-bang-hiss-penzias-wilson",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Scientists found that the universe is growing bigger and bigger.",
      "Maybe long ago, it all began as a tiny, hot burst: the Big Bang!",
      "Two scientists heard a strange hiss in their giant antenna.",
      "They found pigeons nesting inside! But after they cleaned it, the hiss was still there.",
      "The hiss was the faint glow left over from the Big Bang!",
      "It is the oldest light there is. It has traveled for almost 14 billion years!",
      "Some of the fuzz on an old TV comes from the very beginning of the universe!"
    ],
    "kidPictures": [
      [
        "File:Hubble Ultra Deep Field part.jpg"
      ],
      [
        "File:Cosmic timeline (opo0318c).jpg"
      ],
      [
        "File:Horn Antenna-in Holmdel, New Jersey - restoration1.jpg"
      ],
      [
        "File:Feral Pigeon Columba livia, Bangalore, Karnataka, India.jpg"
      ],
      [
        "File:Cosmic Microwave Background (CMB).jpeg"
      ],
      [
        "File:Model of the Planck Satellite.jpg"
      ],
      [
        "File:TV noise.jpg"
      ]
    ],
    "title": "The Hiss from the Beginning",
    "chapter": "Stars and Planets",
    "year": 1964,
    "when": "1964–1965",
    "sources": [
      {
        "title": "Cosmic microwave background",
        "url": "https://en.wikipedia.org/wiki/Cosmic_microwave_background"
      },
      {
        "title": "Holmdel Horn Antenna",
        "url": "https://en.wikipedia.org/wiki/Holmdel_Horn_Antenna"
      }
    ],
    "grown": [
      "In the 1920s, astronomers discovered that the galaxies are all flying apart from each other: the universe is growing. If you imagine running the film backwards, everything gets closer and closer, hotter and hotter, until long ago it was all squeezed together.",
      "Some scientists said the universe must have begun in a gigantic hot burst, which a doubter mockingly called the \"Big Bang\". Others thought the universe had always existed. There was no way to tell for sure.",
      "In 1964, two young radio astronomers, Arno Penzias and Robert Wilson, were working in New Jersey with a strange antenna shaped like a giant horn lying on its side, as big as a house. Wherever they pointed it, they heard a faint, steady hiss: day and night, summer and winter, in every direction in the sky.",
      "Then they found that a pair of pigeons had been nesting inside the horn, and had covered it with droppings, which the scientists politely called \"white dielectric material.\" They cleaned the horn carefully and had the pigeons taken away, though the birds kept trying to come back. But the hiss was still there.",
      "Just a short drive away, at Princeton University, a team led by Robert Dicke had predicted that if there had been a Big Bang, its leftover heat should still fill the whole universe, cooled to a faint glow of radio waves from every direction. They were building an antenna to search for it. When Penzias called Dicke about his hiss, Dicke hung up and told his team, \"Boys, we’ve been scooped.\"",
      "The hiss is the afterglow of the Big Bang, light that has been traveling across space for about 13.8 billion years. It convinced almost every scientist that the universe really did have a beginning. Satellites have since mapped it across the whole sky, and its tiny ripples show the seeds that grew into galaxies.",
      "Penzias and Wilson won the Nobel Prize in 1978. And on an old-fashioned television tuned between channels, a tiny part of the fuzzy static on the screen comes from that same afterglow of the beginning of the universe."
    ]
  },
  {
    "id": "where-the-moon-came-from",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "The Moon is our closest neighbor in space. But where did it come from?",
      "Astronauts brought back rocks from the Moon.",
      "The rocks showed the Moon was once covered in melted rock!",
      "Scientists think a small planet crashed into the young Earth!",
      "Bits flew off, and came together to make the Moon.",
      "When it was new, the Moon was much closer, and looked huge in the sky!",
      "The Moon is still slowly moving away from us, a tiny bit every year!",
      "Astronauts left mirrors on the Moon. Scientists time how long laser light takes to bounce back!"
    ],
    "kidPictures": [
      [
        "File:Full Moon Luc Viatour.jpg"
      ],
      [
        "File:Lunar sample 10017 Armstrong Museum.jpg"
      ],
      [
        "File:Lava Lake Nyiragongo 2.jpg"
      ],
      [
        "File:Artist's concept of collision at HD 172555.jpg"
      ],
      [
        "File:Moon formation from ring around early earth 1 r 1 1 1 1.png"
      ],
      [
        "File:042 Full Moon rising behind Chasseral during sunset Photo by Giles Laurent.jpg"
      ],
      [
        "File:Full moon partially obscured by atmosphere.jpg"
      ],
      [
        "File:Apollo 11 Lunar Laser Ranging Experiment.jpg"
      ]
    ],
    "title": "Where Did the Moon Come From?",
    "chapter": "Stars and Planets",
    "year": 1975,
    "when": "1969–1975",
    "sources": [
      {
        "title": "Giant-impact hypothesis",
        "url": "https://en.wikipedia.org/wiki/Giant-impact_hypothesis"
      },
      {
        "title": "Moon rock",
        "url": "https://en.wikipedia.org/wiki/Moon_rock"
      }
    ],
    "grown": [
      "The Moon is our closest neighbor in space, about 384,000 kilometers away, and big for a moon: about a quarter as wide as the Earth. Scientists had three main ideas about where it came from. Maybe it formed alongside the Earth. Maybe it was a wanderer the Earth captured. Or maybe the young Earth spun so fast that a blob flew off.",
      "Nobody could be sure, because nobody had ever held a piece of the Moon. Then, between 1969 and 1972, the Apollo astronauts brought back 382 kilograms of Moon rocks and soil, and scientists all over the world studied them.",
      "The Moon rocks were full of surprises. They were very like rocks on Earth, almost twins. But they had almost no water and very little iron. And they showed that long ago, the Moon’s surface had been completely melted, an ocean of glowing liquid rock hundreds of kilometers deep. None of the three old ideas could explain all of this.",
      "In 1975, two scientists, William Hartmann and Donald Davis, proposed a dramatic new idea. About four and a half billion years ago, when the Earth was very young, another young planet, about the size of Mars, crashed into it. Scientists have named this lost planet Theia.",
      "The crash melted much of the Earth and blasted a giant cloud of hot rock into space. Theia’s iron core sank into the Earth. The rest formed a ring around the Earth, which quickly clumped together into the Moon, still glowing hot. That explains why the Moon is made of rock like the Earth’s outer layers, why it has so little iron, and why it was once melted.",
      "When it formed, the Moon was much closer to the Earth, perhaps ten or twenty times closer than today, and would have looked enormous in the sky. The young Earth also spun much faster: a day was only a few hours long.",
      "The Moon has been slowly drifting away ever since, and is still moving away about 3.8 centimeters every year, about as fast as your fingernails grow. As it moves away, the Earth’s spin slowly gets slower, so days get very slightly longer.",
      "How do we know? Apollo astronauts left special mirrors on the Moon. Observatories on Earth fire laser beams at them and time how long the light takes to bounce back, about two and a half seconds. They can measure the Moon’s distance to within a few millimeters."
    ]
  },
  {
    "id": "first-photo-of-a-black-hole-2019",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "A black hole pulls so hard that not even light can escape!",
      "That makes black holes almost impossible to see.",
      "Scientists joined telescopes all over the world, to make one giant Earth-sized telescope!",
      "They all looked at the same spot, at the same time.",
      "There was too much to send over the internet! They flew a thousand hard drives instead.",
      "They put all the pieces together, for two whole years.",
      "In 2019, the world saw the first photo of a black hole!",
      "In 2022, they showed the black hole in the middle of our own galaxy!"
    ],
    "kidPictures": [
      [
        "File:Black hole (artist's impression) (heic0211h).jpg"
      ],
      [
        "File:M87-full jpg.jpg"
      ],
      [
        "File:The Atacama Large Millimeter Array (ALMA) by night, under the Magellanic Clouds.jpg"
      ],
      [
        "File:Submillimeter Array on Mauna Kea.JPG"
      ],
      [
        "File:Seagate ST33232A hard disk inner view.jpg"
      ],
      [
        "File:Virginia Tech - data center.jpg"
      ],
      [
        "File:Black hole - Messier 87.jpg"
      ],
      [
        "File:EHT Sagittarius A black hole.tif"
      ]
    ],
    "title": "A Photo of a Black Hole",
    "chapter": "Stars and Planets",
    "year": 2019,
    "when": "2019",
    "sources": [
      {
        "title": "Event Horizon Telescope",
        "url": "https://en.wikipedia.org/wiki/Event_Horizon_Telescope"
      }
    ],
    "grown": [
      "A black hole is a place where so much stuff is squeezed into so small a space that its gravity is overwhelming. Anything that falls in, even light, can never get out again. That makes black holes black, and very hard to see.",
      "In the middle of a giant galaxy called M87, about 55 million light years away, there is a monster black hole, billions of times heavier than our Sun. Gas swirling around it glows hot and bright, and the black hole should cast a dark shadow in that glow. But from Earth it looks incredibly small, like trying to see an orange on the Moon. You would need a telescope as big as the whole Earth.",
      "Scientists couldn’t build that, so they did something clever. They linked together radio telescopes all over the world: in Hawaii, Arizona, Mexico, Chile, Spain, and at the South Pole. They called it the Event Horizon Telescope.",
      "In April 2017, for several nights, the telescopes all pointed at M87 at exactly the same time, recording with super-precise atomic clocks. A computer could then combine their data as if it came from one telescope the size of the Earth.",
      "They recorded so much data that it couldn’t be sent over the internet. It was stored on about a thousand hard drives and flown to computer centers in the United States and Germany. The drives from the South Pole had to wait months, until the Antarctic winter ended and planes could fly.",
      "Then more than two hundred scientists spent two years combining and checking the data. To make sure they weren’t fooling themselves, they split into separate groups that worked without talking to each other, to see if they got the same picture. They did.",
      "On April 10, 2019, they showed the world the first picture of a black hole: a glowing orange ring around a dark center, exactly as Einstein’s theory predicted more than a hundred years before.",
      "In 2022, the same team showed a picture of Sagittarius A*, the black hole at the center of our own Milky Way, about four million times heavier than the Sun. It was harder to photograph, because gas swirls around it in minutes, not days."
    ]
  },
  {
    "id": "eratosthenes-measuring-earth",
    "title": "Measuring the Earth with Shadows",
    "chapter": "Planet Earth",
    "year": -240,
    "when": "About 240 BC",
    "kids": [
      "Long ago in Alexandria, Egypt, a man named Eratosthenes ran a giant library.",
      "He wondered: how big is the whole Earth?",
      "In a town far to the south, the noon Sun shone straight down a deep well.",
      "In his city, on the same day, a stick still made a shadow.",
      "That meant the ground curved between the two cities.",
      "The shadow showed the cities were one-fiftieth of the way around the Earth.",
      "He knew how far apart the cities were. He multiplied by fifty, and got the whole Earth!",
      "He was almost exactly right, with just a stick and a shadow!"
    ],
    "connectsTo": [
      "columbus-size-of-the-world-1492"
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
    "kidPictures": [
      [
        "File:Illustration showing the coast at Alexandria Wellcome L0051909.jpg"
      ],
      [
        "File:Le Globe Terrestre presenté d'une maniere nouvelle.jpg"
      ],
      [
        "File:Aswan Nile R23.jpg"
      ],
      [
        "File:Extending Shadow by using a hat on a stick.jpg"
      ],
      [
        "File:Eratosthenes.png"
      ],
      [
        "File:Eratosthenes measurement.jpg"
      ],
      [
        "File:Egyptian camel transport3.jpg"
      ],
      [
        "File:The Earth seen from Apollo 17.jpg"
      ]
    ],
    "grown": [
      "About 2,200 years ago, in the Egyptian city of Alexandria, there was a library so big that scholars came from all over the world to read in it. Its chief librarian was a Greek man named Eratosthenes, who was interested in everything: maps, poetry, mathematics and the stars.",
      "He wondered about something nobody had ever measured: how big is the whole Earth? Greek thinkers already knew the Earth was round. They had seen its curved shadow on the Moon during eclipses. But walking all the way around it was impossible.",
      "Eratosthenes heard a curious report from Syene, a town far to the south, near today’s Aswan. At noon on the longest day of the year, the Sun shone straight down to the bottom of a deep well there, and upright posts cast no shadow at all. The Sun was directly overhead.",
      "On that same day and hour, Eratosthenes looked at a tall upright stick in Alexandria. It did cast a short shadow.",
      "If the Earth were flat, the Sun’s rays would hit the ground the same way everywhere, and both places would have the same shadows. The only explanation was that the ground curved between the two cities, tilting the stick in Alexandria a little away from the Sun.",
      "He measured the angle of the shadow. It was about one-fiftieth of a full circle. That meant the distance from Alexandria to Syene must be one-fiftieth of the way around the whole Earth.",
      "Travelers said the two cities were about 5,000 stadia apart, a stadion being an old measure of length. So he multiplied by fifty and got about 250,000 stadia.",
      "Nobody is quite sure how long his stadion was, but his answer was probably within a few thousand kilometers of the true distance around the Earth, about 40,000 kilometers. With a stick, a shadow and some clever thinking, he had measured the planet without leaving home."
    ]
  },
  {
    "id": "compass-and-earth-magnet",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago in China, people found a stone that pulled on iron.",
      "A needle rubbed on it always pointed north and south!",
      "Sailors used compasses to find their way, even in fog and clouds.",
      "Why north? A doctor named William Gilbert made a little Earth out of magnet stone to find out.",
      "He found out: the whole Earth is a giant magnet!",
      "Deep inside the Earth, hot liquid iron swirls around. That makes the Earth’s magnet!",
      "Near the poles, the Earth’s magnet helps make the northern lights!",
      "Some birds and sea turtles can feel the Earth’s magnet, and use it to find their way!"
    ],
    "kidPictures": [
      [
        "File:Lodestone (Magnet Cove Complex, mid-Cretaceous, 96-102 Ma; Magnet Cove, Arkansas, USA) 4.jpg"
      ],
      [
        "File:Chinese compass-CnAM 7460-IMG 6450-black.jpg"
      ],
      [
        "File:Compass Study (4925267732).jpg"
      ],
      [
        "File:Gilbert De Magnete Illo082.jpg"
      ],
      [
        "File:Bar-magnets-attracting-iron-filings max.jpg"
      ],
      [
        "File:Earth cutaway.png"
      ],
      [
        "File:Aurora borealis over Eielson Air Force Base, Alaska.jpg"
      ],
      [
        "File:Loggerhead Sea Turtle (Caretta caretta) (3149756764).jpg"
      ]
    ],
    "title": "The Earth Is a Giant Magnet",
    "chapter": "Planet Earth",
    "year": 1600,
    "when": "About 1100 and 1600",
    "sources": [
      {
        "title": "Compass",
        "url": "https://en.wikipedia.org/wiki/Compass"
      },
      {
        "title": "De Magnete",
        "url": "https://en.wikipedia.org/wiki/De_Magnete"
      }
    ],
    "grown": [
      "More than two thousand years ago, people in China noticed something strange about a kind of rock called lodestone. It attracted iron. And if a piece of lodestone was shaped like a spoon and set spinning on a smooth bronze plate, it always came to rest with its handle pointing south.",
      "At first these \"south-pointers\" were used for fortune-telling and for deciding how to lay out buildings. Later, Chinese craftsmen found that an iron needle rubbed on lodestone would point north and south too. Around the year 1088, the scholar Shen Kuo described a magnetic needle hanging from a single silk thread.",
      "By about 1100, Chinese sailors were using compasses to find their way when clouds hid the Sun and stars. Within a century, sailors in Europe and the Islamic world were using them too.",
      "But why did the needle point north? Some people thought it was pulled by the North Star, or by a magnetic mountain somewhere far in the north. An English doctor, William Gilbert, decided to find out by experiment. He carved a ball out of lodestone, a little model of the Earth. When he moved a small compass needle over it, the needle pointed toward the ball’s poles, and near the poles it tipped downward, exactly as sailors had seen compasses do in the far north.",
      "In 1600, Gilbert published his book, On the Magnet. His conclusion: the Earth itself is a giant magnet.",
      "Today we know why. Deep inside the Earth, around its solid center, is an ocean of hot liquid iron. As the Earth spins, the iron swirls and churns, and the moving metal makes the Earth’s magnetism, which stretches far out into space.",
      "That magnetism shields us from a wind of tiny particles blowing from the Sun. Near the North and South Poles, some of those particles get through and make the air glow green, pink and purple: the northern and southern lights.",
      "Some animals use the Earth’s magnet too. Young sea turtles hatch on a beach, swim across a whole ocean, and years later come back to the same beach to lay their eggs, partly by sensing the Earth’s magnetism. Birds, salmon and even some bacteria can feel it."
    ]
  },
  {
    "id": "ice-ages-louis-agassiz",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Giant boulders sit alone in fields, far from where they came from.",
      "How did they get there?",
      "In Switzerland, people saw that glaciers carry big rocks and scratch the ground.",
      "Louis Agassiz said: long ago, giant sheets of ice covered the land!",
      "People laughed. So he lived in a hut on a glacier, to study the ice.",
      "He pushed stakes into the ice. Later, they had moved! The glacier was slowly flowing.",
      "In the Ice Age, woolly mammoths walked on the cold land!",
      "When the ice melted, it left lakes, hills, and those lonely boulders."
    ],
    "kidPictures": [
      [
        "File:Bigrock.jpg"
      ],
      [
        "File:Three erratic boulders on the Jesse Gerard Trail in Peoples State Forest.jpg"
      ],
      [
        "File:Glacial striation 21149.JPG"
      ],
      [
        "File:Greenland-ice sheet hg.jpg"
      ],
      [
        "File:Hotelneuchatelois2.jpg"
      ],
      [
        "File:Grosser Aletschgletscher 3196.JPG"
      ],
      [
        "File:Woolly mammoth (Mammuthus primigenius) - Mauricio Antón.jpg"
      ],
      [
        "File:Great Lakes from space crop labeled.jpg"
      ]
    ],
    "title": "When Ice Covered the Land",
    "chapter": "Planet Earth",
    "year": 1837,
    "when": "1837",
    "sources": [
      {
        "title": "Louis Agassiz",
        "url": "https://en.wikipedia.org/wiki/Louis_Agassiz"
      },
      {
        "title": "Glacial erratic",
        "url": "https://en.wikipedia.org/wiki/Glacial_erratic"
      }
    ],
    "grown": [
      "In many parts of Europe and North America, there are giant boulders sitting alone in fields and forests, sometimes as big as a house. Often they are made of a completely different kind of rock from the ground around them, and the nearest matching rock is far away, sometimes hundreds of kilometers.",
      "How did they get there? People told stories of giants throwing them, or said they were carried by the great flood in the Bible.",
      "In Switzerland, people who lived near the mountains had another idea. They watched their glaciers, huge rivers of ice that creep slowly down mountain valleys. Glaciers carry rocks along with them, and leave them behind when they melt. They also scrape and scratch the rock underneath. Some locals and scientists noticed the same scratches and boulders far from any glacier. Perhaps the glaciers had once been much bigger.",
      "A young Swiss scientist named Louis Agassiz, an expert on fossil fish, went to see, expecting to prove them wrong. Instead, he became convinced they were right, and went further. In 1837 he said that long ago, a great sheet of ice had covered much of Europe, burying it like Greenland today. He called it an \"Ice Age\".",
      "Many scientists thought the idea was ridiculous. So Agassiz built a stone hut on top of a glacier, which his friends jokingly called the \"Hotel of the Neuchâtelois\", and lived there in the summers to study the ice up close. He even had himself lowered on a rope deep into a hole in the glacier.",
      "He drove a line of stakes across the glacier and came back to measure them. The stakes had moved, the middle ones farthest, proving that ice really flows, slowly, like very thick honey.",
      "Later Agassiz moved to America and found the same signs there. Slowly, other scientists agreed. During the last ice age, about twenty thousand years ago, ice more than a kilometer thick covered Canada, the northern United States and northern Europe. Woolly mammoths roamed the cold lands nearby, and the sea was so low that people could walk from Asia to America.",
      "When the ice melted, it left behind the Great Lakes, countless ponds, hills of gravel and those lonely boulders, called erratics, which means \"wanderers\". If you find one, you are looking at a rock that rode on a glacier."
    ]
  },
  {
    "id": "first-weather-forecast-fitzroy",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, nobody knew what the weather would be tomorrow.",
      "Storms caught ships at sea, and wrecked them.",
      "In 1859, one terrible storm sank more than a hundred ships.",
      "Captain Robert FitzRoy wanted to warn sailors before a storm came.",
      "Weather stations sent him messages by telegraph every morning.",
      "He drew weather maps, and made the first weather forecast!",
      "Today, forecasters use satellites to tell us if it will rain or shine."
    ],
    "kidPictures": [
      [
        "File:Cloud cumulonimbus at baltic sea(1).jpg"
      ],
      [
        "File:Ivan Aivazovsky - Ship in the Stormy Sea.jpg"
      ],
      [
        "File:StateLibQld 1 186783 Royal Charter (ship).jpg"
      ],
      [
        "File:FitzRoy Barometer (01).jpg"
      ],
      [
        "File:Telegraph Key & Relay - Victorian Telegraph Service, 1860s.jpg"
      ],
      [
        "File:1909 London Weather Map 7am 16 Feb 1909.png"
      ],
      [
        "File:Himawari 8 Full Disk Aug 21 2015 0210Z.jpg"
      ]
    ],
    "title": "The First Weather Forecast",
    "chapter": "Planet Earth",
    "year": 1861,
    "when": "1861",
    "sources": [
      {
        "title": "Robert FitzRoy",
        "url": "https://en.wikipedia.org/wiki/Robert_FitzRoy"
      },
      {
        "title": "Royal Charter Storm",
        "url": "https://en.wikipedia.org/wiki/Royal_Charter_Storm"
      }
    ],
    "grown": [
      "For most of history, nobody knew what the weather would do tomorrow. Sailors and farmers watched the clouds and the wind, and repeated old sayings, like \"red sky at night, sailor’s delight\".",
      "But storms often came without warning. Ships were caught far from shelter, and many were wrecked.",
      "In October 1859, a terrible storm struck Britain. A ship called the Royal Charter, almost home from Australia, was wrecked on the coast of Wales, and around 450 people died. Altogether, more than a hundred ships were lost.",
      "Robert FitzRoy was a British navy captain: years before, his ship, the Beagle, had carried Charles Darwin around the world. He knew how dangerous storms could be, and he now ran a new government office collecting weather information for sailors. He was sure that if ships had been warned, many could have stayed safely in port.",
      "He had an idea. The new electric telegraph could carry messages across the country in minutes, much faster than a storm moves. So FitzRoy set up weather stations around the coast. Every morning, they measured air pressure with barometers, as well as wind and temperature, and sent their readings to London by telegraph.",
      "There FitzRoy drew maps of the weather and worked out where storms were going. On August 1, 1861, The Times newspaper printed his predictions for the next day, the first public weather forecast. FitzRoy invented the word \"forecast\" for it. He also sent storm warnings to the ports, which raised big black cones on tall masts that sailors could see from far away.",
      "His forecasts weren’t always right, and newspapers made fun of him when he got it wrong. After he died they were stopped, but people missed them so much that they soon started again. Today, weather forecasts use satellites, which watch clouds and storms from space, and supercomputers. And forecasters still use the word FitzRoy invented."
    ]
  },
  {
    "id": "plate-tectonics-wegener-tharp",
    "title": "Moving Continents",
    "chapter": "Planet Earth",
    "year": 1912,
    "when": "1912–1960s",
    "kids": [
      "Look at a map: South America and Africa fit like puzzle pieces!",
      "Alfred Wegener found the same fossils on both sides of the ocean.",
      "He said the continents were once joined, then drifted apart.",
      "Most scientists laughed. Wegener kept looking for proof, even in icy Greenland.",
      "Years later, Marie Tharp mapped the ocean floor and found a giant crack running through it.",
      "In Iceland, you can stand in the crack, between two pieces of the Earth!",
      "Now we know the land moves, as slowly as your fingernails grow!",
      "When pieces of the Earth push together, they make giant mountains, like the Himalayas!"
    ],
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
    "kidPictures": [
      [
        "File:Political Map of South America and Africa Adapted to Woodbridge's Geography.jpg"
      ],
      [
        "File:Mesosaurus fossil (Cropped).jpg"
      ],
      [
        "File:Pangaea Breakup.gif"
      ],
      [
        "File:Wegener Expedition-1929 10.jpg"
      ],
      [
        "File:Iceland's Mid-Atlantic Ridge during snow.jpg"
      ],
      [
        "File:Silfra Fissure.jpg"
      ],
      [
        "File:Tectonic plates.png"
      ],
      [
        "File:Himalayas, Cholatse, Nepal.jpg"
      ]
    ],
    "grown": [
      "Look at a map of the world. The bulge of South America looks as if it would fit neatly into the curve of Africa, like two pieces of a jigsaw puzzle. People had noticed this for centuries, but it seemed like a coincidence. Continents are giant slabs of rock. They can’t move.",
      "A German scientist named Alfred Wegener didn’t think it was a coincidence. He collected clues. Fossils of the same small freshwater reptile, Mesosaurus, turned up in Brazil and in southern Africa, with a whole ocean between them. It couldn’t have swum across. Mountain ranges and rock layers seemed to continue from one continent to the next.",
      "In 1912, he proposed that all the continents had once been joined in a single giant landmass, which he called Pangaea, \"all lands\", and had slowly drifted apart over millions of years.",
      "Most geologists laughed at him. Wegener couldn’t explain what force could push whole continents through the solid rock of the ocean floor. He kept searching for evidence, and in 1930 he died during an expedition across the ice of Greenland. His idea seemed to have died with him.",
      "The answer came from the bottom of the sea. After the Second World War, ships measured the ocean’s depth with echoes. In New York, Marie Tharp turned the measurements into maps; as a woman she wasn’t allowed on the research ships at first. In the middle of the Atlantic she found a long mountain range with a deep valley down its center, like a giant crack. Her colleague dismissed it at first as \"girl talk\". But the crack was real.",
      "New sea floor was forming at the crack, as hot rock welled up and spread outwards, pushing the continents apart. In Iceland, the crack rises above the sea. You can walk through a rift valley there, or even dive in clear water between the American and European plates.",
      "Today we know the Earth’s surface is broken into giant plates that move a few centimeters a year, about as fast as your fingernails grow. Wegener had been right that the continents move, even if he had guessed wrong about how.",
      "Where plates push together, pull apart or grind past each other, we get mountains, earthquakes and volcanoes. The Himalayas, the highest mountains on Earth, are still being pushed up as India slowly crashes into the rest of Asia."
    ]
  },
  {
    "id": "inside-the-earth-inge-lehmann",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "The Earth is hot inside. Volcanoes show it!",
      "Nobody can dig deep enough to see the middle of the Earth.",
      "But earthquakes send waves through the whole Earth, like ripples in a pond.",
      "Machines called seismographs record the waves all around the world.",
      "Inge Lehmann saw waves arriving where they shouldn’t. They had bounced off a solid ball at the center!",
      "The center is iron, as hot as the Sun’s surface! It’s squeezed so hard it stays solid.",
      "The Earth has layers, like a peach: a skin, the fruit, and a pit in the middle!"
    ],
    "kidPictures": [
      [
        "File:Glowing Lava at Kilauea Vulcano4.jpg"
      ],
      [
        "File:Кольская сверхглубокая скважина crop.jpg"
      ],
      [
        "File:Black alder twig and water ripples at Wolfsberger Mühle, 2019-06-29.jpg"
      ],
      [
        "File:Kinemetrics seismograph.jpg"
      ],
      [
        "File:Earth-crust-cutaway-az.png"
      ],
      [
        "File:Molten Metal Pouring from a Ladle.jpg"
      ],
      [
        "File:USDA Eat Healthy Food Group Gallery serving size half large peach.jpg"
      ]
    ],
    "title": "What’s Inside the Earth?",
    "chapter": "Planet Earth",
    "year": 1936,
    "when": "1936",
    "sources": [
      {
        "title": "Inge Lehmann",
        "url": "https://en.wikipedia.org/wiki/Inge_Lehmann"
      },
      {
        "title": "Earth's inner core",
        "url": "https://en.wikipedia.org/wiki/Earth's_inner_core"
      }
    ],
    "grown": [
      "The Earth is hot inside. Miners find that the deeper they dig, the warmer the rock gets. Hot springs bubble up from underground. And volcanoes pour out rock so hot that it has melted and glows red. But what is really down there, thousands of kilometers below our feet?",
      "Nobody can go and look. The deepest hole ever dug, in Russia, reached about twelve kilometers before the rock got too hot and the drill had to stop. That is not even half of one percent of the way to the center, about 6,370 kilometers down.",
      "But there is another way to see inside the Earth: earthquakes. A big earthquake sends waves through the whole planet, like the ripples when you drop a stone in a pond. The waves bend and bounce when they pass from one kind of rock to another, a bit like light bending in water.",
      "Instruments called seismographs, in places all around the world, record when the waves arrive. By studying when and where they arrive, scientists can work out what they passed through, a bit like an X-ray of the Earth. They found a thin rocky crust, a thick layer of hot rock called the mantle, and a core of iron in the middle, which they decided must be liquid.",
      "Inge Lehmann was a Danish scientist who studied earthquake records, at a time when few women were scientists. In the records of a big earthquake in New Zealand in 1929, she noticed faint waves arriving where, if the core were all liquid, there should have been none. In 1936 she explained it: inside the liquid core there must be another, solid core, bouncing the waves.",
      "She was right. Today we know the Earth has a solid ball of iron and nickel at its very center, about two-thirds as wide as the Moon, and about as hot as the surface of the Sun. It stays solid only because it is squeezed so hard by the weight of everything above it. Around it swirls the liquid outer core, which makes the Earth’s magnetism.",
      "So the Earth is a bit like a peach: a thin skin, the crust, where we live; a thick middle, the mantle; and a hard pit in the center. Inge Lehmann kept working into her old age, and lived to be 104."
    ]
  },
  {
    "id": "age-of-earth-clair-patterson-lead",
    "title": "How Old Is the Earth?",
    "chapter": "Planet Earth",
    "year": 1953,
    "when": "1953",
    "kids": [
      "How old is the Earth? A scientist named Clair Patterson wanted to find out.",
      "In rocks, a metal slowly turns into lead, like a ticking clock. He tested a space rock.",
      "But tiny bits of lead dust from the air kept getting into his tests, and spoiling the count.",
      "So he built the cleanest lab in the world.",
      "The answer: the Earth is about four and a half billion years old!",
      "Where did all that lead come from? He found it even in the snow of Greenland.",
      "It came from car fuel! He fought to take it out.",
      "Today, gasoline has no lead, and children are healthier."
    ],
    "connectsTo": [],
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
    "kidPictures": [
      [
        "File:Hadean.png"
      ],
      [
        "File:Canyon-diablo-meteorite.jpg"
      ],
      [
        "File:Dust storm in Black Rocks Desert nn.jpg"
      ],
      [
        "File:Cleanroom suit.jpg"
      ],
      [
        "File:Earth imaged by DSCOVR in 2021.png"
      ],
      [
        "File:GISP2 1855m ice core layers.png"
      ],
      [
        "File:EthylCorporationSign.jpg"
      ],
      [
        "File:UK Imperial gallon petrol pump C.1989.png"
      ]
    ],
    "grown": [
      "How old is the Earth? For a long time, nobody could say. Some people guessed a few thousand years; others guessed hundreds of millions. In the late 1940s, a young American scientist named Clair Patterson was given a job that would answer the question.",
      "Some kinds of lead are made slowly by uranium, which breaks down at a steady rate, like a clock that has been ticking since a rock formed. Count the right kinds of lead, and you can work out the time. The best rocks to test were meteorites, chunks of space rock left over from when the planets formed, which had never been melted and changed the way rocks on Earth have.",
      "But every time Patterson measured, he found far too much lead, and the answers were nonsense. Lead was everywhere: in the air, in the dust, on the lab benches, even on his own skin and hair. It kept getting into his samples.",
      "So he built one of the cleanest laboratories in the world, scrubbing every surface, filtering the air and boiling his chemicals clean.",
      "In 1953 he finally measured lead from a meteorite that had crashed in Arizona. The answer was that the Earth is about 4.55 billion years old. Patterson later said he was so excited that he drove to his mother’s house, and she thought he was having a heart attack. His number is still accepted today.",
      "But Patterson couldn’t stop thinking about all that lead. Where was it coming from? He measured lead in deep ocean water, and in layers of snow and ice from the middle of Greenland, where each year’s snow is kept like a page in a book. Old ice had almost no lead. Recent snow had hundreds of times more.",
      "Most of it came from car exhaust: oil companies were adding lead to gasoline to make engines run smoothly. It was in the air children breathed, and lead harms growing brains. The industry fought him hard, and he lost funding, but he kept going.",
      "In the 1970s the United States began removing lead from gasoline, and by 1996 it was banned for cars; today almost no country uses it. The amount of lead in American children’s blood dropped by more than three-quarters. A scientist who set out to measure the age of the Earth ended up protecting millions of children."
    ]
  },
  {
    "id": "chicxulub-impact-iridium-crater",
    "title": "What Happened to the Dinosaurs?",
    "chapter": "Planet Earth",
    "year": 1980,
    "when": "1980",
    "kids": [
      "Dinosaurs lived for millions of years, and then they disappeared.",
      "Scientists found a thin layer of clay in the rocks, from just when the dinosaurs vanished.",
      "It was full of iridium, a metal that comes from space rocks.",
      "A giant asteroid must have hit the Earth!",
      "Oil explorers found a giant buried ring under Mexico. It was the crater!",
      "Pools like this one dot the crater’s edge.",
      "Dust blocked the Sun. It got cold and dark, and many plants and animals died.",
      "Some dinosaurs survived. Today we call them birds!"
    ],
    "connectsTo": [],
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
    "kidPictures": [
      [
        "File:Naturalis-Trix-Trex-1.jpg"
      ],
      [
        "File:Stevns Klint, Cretaceous-Paleogene boundary.jpg"
      ],
      [
        "File:BennuAsteroid.jpg"
      ],
      [
        "File:Chicxulub impact - artist impression.jpg"
      ],
      [
        "File:Chicxulub Free-Air Gravity anomaly.png"
      ],
      [
        "File:Cenote Zaci Yucatan 2008.jpg"
      ],
      [
        "File:Sun through smoke (54555742201).jpg"
      ],
      [
        "File:Erithacus rubecula with cocked head.jpg"
      ]
    ],
    "grown": [
      "For 165 million years, dinosaurs ruled the Earth. Then, about 66 million years ago, they vanished, along with about three-quarters of all kinds of living things. For a long time, nobody knew why.",
      "In the 1970s, a geologist named Walter Alvarez was studying rock layers in a gorge in Italy. Rock builds up in layers over millions of years, so going up a cliff is like going forward in time. Right where the dinosaur-age fossils stopped, there was a thin layer of clay, about as thick as a finger. The same layer has since been found all over the world.",
      "Walter and his father, Luis Alvarez, a Nobel-prize-winning physicist, measured a rare metal called iridium in the clay. To their surprise, it had around thirty times the normal amount. On Earth’s surface iridium is rare, but it is common in asteroids.",
      "In 1980 they announced a startling idea: a giant asteroid, about ten kilometers wide, had smashed into the Earth. Many scientists doubted it. If an asteroid that big had hit, where was the crater?",
      "Part of the answer was already known. In 1978, two geophysicists searching for oil for Mexico’s state oil company had found a huge buried ring under the Yucatán Peninsula, but hardly anyone else noticed. Around 1990, scientists connected the dots. The crater, named Chicxulub, is about 180 kilometers wide, buried under more than a kilometer of later rock.",
      "On the surface, you can hardly see it. But along the rim of the buried crater, the rock is cracked, and there is a curved line of cenotes: deep, round pools of water where the ground has fallen in.",
      "The impact set off fires and giant waves, and threw so much dust and gas into the sky that the Sun was dimmed for years and the climate turned cold. Many plants died, and the animals that ate them starved.",
      "Not everything died. Small mammals survived, and over millions of years their descendants grew into all kinds of animals, including us. Some dinosaurs survived too, the small, feathered ones. Their descendants are still here today: we call them birds."
    ]
  },
  {
    "id": "robert-hooke-cells-1665",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "What are you made of? You have to look very, very closely to find out!",
      "Long ago, Robert Hooke built a microscope to see tiny things.",
      "He looked at everything: the point of a needle, snowflakes, a fly’s eye!",
      "Then he looked at a very thin slice of cork, from tree bark.",
      "It was full of little boxes, like a honeycomb! He called them cells.",
      "Later, people saw cells in leaves, onions, and blood. Living cells are full of busy stuff!",
      "Every plant and animal is made of cells. You have trillions of them!",
      "Cells split in two to make new cells. That’s how you grow, and how a scrape heals!"
    ],
    "kidPictures": [
      [
        "File:Convex lens (magnifying glass) and upside-down image.jpg"
      ],
      [
        "File:Robert Hooke's microscope.png"
      ],
      [
        "File:Robert Hooke, Micrographia, head and eyes of drone-fly Wellcome L0034687.jpg"
      ],
      [
        "File:Wine corks, Rostov-on-Don, Russia.jpg"
      ],
      [
        "File:RobertHookeMicrographia1665.jpg"
      ],
      [
        "File:Red onion cells (microscope observation).jpg"
      ],
      [
        "File:Red Blood Cells observed with scanning electron microscope (SEM). Left spherocyte. Right normal red blood cell.png"
      ],
      [
        "File:Dividing Cell Fluorescence-uk.jpg"
      ]
    ],
    "title": "What Are You Made Of?",
    "chapter": "Living Things",
    "year": 1665,
    "when": "1665",
    "sources": [
      {
        "title": "Micrographia",
        "url": "https://en.wikipedia.org/wiki/Micrographia"
      },
      {
        "title": "Cell theory",
        "url": "https://en.wikipedia.org/wiki/Cell_theory"
      }
    ],
    "grown": [
      "Look at the back of your hand. It looks smooth and all in one piece. But what is it really made of? For thousands of years, nobody could see small enough to find out.",
      "In the 1660s, microscopes were a new invention. Robert Hooke, an English scientist who was brilliant at building instruments, made one of the best. It had several glass lenses in a tube, and to light up what he was looking at, he shone the light of an oil lamp through a glass ball full of water.",
      "He looked at everything he could find, and drew it all in amazing detail: the point of a needle, which turned out to be blunt and rough; the edge of a razor; snowflakes; mold; and a fly’s eye, covered in hundreds of tiny lenses.",
      "One day he cut a very thin slice of cork, the light, springy bark of the cork oak tree, which is used to stop bottles.",
      "Under the microscope it looked like a honeycomb: full of tiny empty boxes, packed side by side, each with walls around it. He called them \"cells\", a word that then meant a small, plain room, like a monk’s. In 1665 he published his drawings in a big book called Micrographia, \"Small Drawings\", and people were amazed by this hidden world.",
      "The cells in cork were empty, because cork is made of dead cells. But over the next two hundred years, with better microscopes, scientists found cells everywhere they looked: in leaves, in onion skins, in muscles, in blood. Living cells are not empty. They are full of busy, moving stuff, and each one is alive.",
      "In the 1830s, two German scientists, Matthias Schleiden and Theodor Schwann, put it all together: every plant and every animal is built out of cells. You are made of about thirty-seven trillion of them, of hundreds of different kinds: skin cells, bone cells, blood cells, nerve cells.",
      "Then a German doctor, Rudolf Virchow, added one more idea: new cells only come from other cells. A cell grows, then splits in two. You started as just one single cell, too small to see. It split, and split, and split. When you scrape your knee, the cells around the scrape split to make new ones and patch it up."
    ]
  },
  {
    "id": "leeuwenhoek-microorganisms",
    "title": "Tiny Creatures in a Drop of Water",
    "chapter": "Living Things",
    "year": 1676,
    "when": "1670s",
    "kids": [
      "Antonie van Leeuwenhoek made tiny, tiny glass lenses.",
      "He looked through them at a drop of lake water.",
      "It was full of tiny swimming creatures!",
      "He found them in rain, in pepper water, and even on his teeth.",
      "Scientists in London didn’t believe him. So people in his town looked, and signed letters: it’s true!",
      "At last, the scientists in London saw them too.",
      "Today we call them microbes. They are everywhere!"
    ],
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
    "kidPictures": [
      [
        "File:Réplica del microscopio de Leeuwenhoek.jpg"
      ],
      [
        "File:Delft lake in febr..JPG"
      ],
      [
        "File:Mikrofoto.de-Vorticella 4.jpg"
      ],
      [
        "File:Plate XXVIII - Illustrations to Leeuwenhoeks Letter on the animalcules found on Duckweed.jpg"
      ],
      [
        "File:View of Delft, by Johannes Vermeer.jpg"
      ],
      [
        "File:Gresham College from Record of RS.jpg"
      ],
      [
        "File:Diatoms through the microscope.jpg"
      ]
    ],
    "grown": [
      "In the 1670s, in the Dutch town of Delft, there lived a cloth merchant named Antonie van Leeuwenhoek. Cloth sellers used small magnifying glasses to count threads, and he became fascinated by lenses. He taught himself to make tiny ones, beads of glass no bigger than a lentil, mounted between two small metal plates. His best lenses made things look more than two hundred times bigger, far better than any other microscope of his time.",
      "He looked at everything: the eye of a bee, a strand of hair, a drop of blood. One day in 1674 he collected some cloudy water from a lake near Delft and looked at a drop.",
      "It was full of life. Tiny creatures were swimming, spinning and wriggling everywhere, so small that thousands could fit in a grain of sand. Nobody had ever seen anything like them. He called them \"animalcules\", little animals.",
      "He kept looking. He found them in rainwater that had stood in a pot, in water with crushed pepper soaked in it, and in the white stuff he scraped from between his own teeth. \"There are more animals living in the scum on the teeth in a man’s mouth,\" he wrote, \"than there are men in a whole kingdom.\" Some of what he saw were bacteria, which no person had ever seen before.",
      "He wrote long, chatty letters about his discoveries to the Royal Society, the group of scientists in London. They didn’t believe him: their own microscopes showed nothing of the kind, and he kept his lens-making methods secret. So he asked eight respectable people in Delft, including ministers and a lawyer, to look through his lenses and sign letters saying they had seen the creatures with their own eyes.",
      "Finally, in November 1677, Robert Hooke built a microscope strong enough, and showed the members of the Royal Society the little animals swimming in pepper water. They were convinced. A few years later they made Leeuwenhoek, the cloth seller who had never been to university, one of their members.",
      "Leeuwenhoek kept looking through his lenses until he died at ninety. He had opened a door into a hidden world. Two hundred years later, scientists showed that some of those tiny living things cause diseases, and that many more are helpful: they make soil, bread and cheese, and live in our own stomachs, keeping us healthy."
    ]
  },
  {
    "id": "darwin-wallace-natural-selection",
    "title": "How Living Things Change",
    "chapter": "Living Things",
    "year": 1835,
    "when": "1835–1859",
    "kids": [
      "Charles Darwin sailed around the world on a ship called the Beagle.",
      "On the Galápagos Islands, he saw giant tortoises.",
      "Each island had its own kinds of birds, with different beaks.",
      "Baby animals are all a bit different. The ones that fit their home best survive, and have babies.",
      "He spent twenty years collecting clues. He even raised fancy pigeons!",
      "Then another explorer, Alfred Russel Wallace, had the same idea!",
      "In 1859, Darwin published a book about it. People argued about it everywhere!",
      "Their idea explains how all living things are related."
    ],
    "connectsTo": [
      "tiktaalik-discovery-2004"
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
    "kidPictures": [
      [
        "File:HMS Beagle by Conrad Martens.jpg"
      ],
      [
        "File:Galápagos tortoise (Chelonoidis nigra) Santa Cruz.jpg"
      ],
      [
        "File:Darwin's finches by Gould.jpg"
      ],
      [
        "File:Darwin tree cut.png"
      ],
      [
        "File:Fantail(yellow self).jpg"
      ],
      [
        "File:Magnificent Bird of Paradise Mivart.png"
      ],
      [
        "File:Origin of Species title page.jpg"
      ],
      [
        "File:Tree of life by Haeckel.jpg"
      ]
    ],
    "grown": [
      "In 1831, a young Englishman named Charles Darwin set off on a ship called HMS Beagle. He was twenty-two. The ship was going to map the coasts of South America, and Darwin went along as a naturalist, collecting rocks, plants, insects, birds and fossils. The voyage was supposed to take two years. It took nearly five, and went all the way around the world.",
      "In 1835 the Beagle stopped at the Galápagos Islands, far out in the Pacific Ocean. There were giant tortoises, lizards that swam in the sea, and birds so tame they let people walk right up to them. A local official told Darwin he could tell which island a tortoise came from just by the shape of its shell.",
      "Back home, a bird expert showed Darwin that the plain little birds he had collected there were many different kinds of finches, each with a beak suited to a different food: thick beaks for cracking seeds, thin ones for catching insects.",
      "Why would each island have its own kind? Darwin began to think that living things change over many generations. Animals have more babies than can survive, and each is a little different. The ones whose differences help them, like a beak just right for the seeds on their island, are more likely to survive and pass those differences on. Over a very long time, this can make new kinds of animals. He called it natural selection.",
      "Darwin knew his idea would upset many people, and he wanted to be sure. For twenty years he gathered evidence. He studied barnacles, wrote to experts all over the world, and bred fancy pigeons, to show how much breeders could change an animal in just a few generations, by choosing which birds had babies.",
      "Then, in June 1858, a letter arrived from Alfred Russel Wallace, a naturalist collecting animals, like these birds of paradise, on the islands of Southeast Asia. Wallace had worked out the very same idea, while lying sick with fever. Darwin was stunned. Friends arranged for both men’s ideas to be presented together, and the two men respected each other for the rest of their lives.",
      "The next year, Darwin finally published his book, On the Origin of Species. It was a sensation and caused fierce arguments, in newspapers, in churches and among scientists.",
      "Today, the idea that living things change over time, and are all related, like twigs on one enormous tree, is the foundation of modern biology. You are a distant cousin of chimpanzees, of birds, of fish, and even of the trees outside."
    ]
  },
  {
    "id": "iguanodon-thumb-on-its-nose",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "How do we know what dinosaurs looked like? Nobody has ever seen one alive!",
      "Long ago, a doctor found giant teeth, like an iguana’s. He named the dinosaur Iguanodon.",
      "He found a pointy bone too. He thought it was a horn on its nose!",
      "People built a giant model, and had a dinner party inside it!",
      "Then miners found a whole herd of Iguanodon skeletons, deep underground!",
      "The pointy bone wasn’t on its nose. It was its thumb!",
      "The old models are still in the park today, with the thumb still on the nose!"
    ],
    "kidPictures": [
      [
        "File:Iguanodon skeleton NHM.JPG"
      ],
      [
        "File:Iguanodon Teeth - Natural History Museum, London - Joy of Museums.jpg"
      ],
      [
        "File:Iguanodon thumb spike.jpg"
      ],
      [
        "File:Iguanodon Crystal Palace Park 2026.jpg"
      ],
      [
        "File:Iguanodon.001 - MSNBrussel.JPG"
      ],
      [
        "File:Iguanodonte.jpg"
      ],
      [
        "File:Crystal Palace dinosaurs across the lake.jpg"
      ]
    ],
    "title": "The Dinosaur with Its Thumb on Its Nose",
    "chapter": "Living Things",
    "year": 1853,
    "when": "1822–1878",
    "sources": [
      {
        "title": "Iguanodon",
        "url": "https://en.wikipedia.org/wiki/Iguanodon"
      },
      {
        "title": "Crystal Palace Dinosaurs",
        "url": "https://en.wikipedia.org/wiki/Crystal_Palace_Dinosaurs"
      },
      {
        "title": "Bernissart",
        "url": "https://en.wikipedia.org/wiki/Bernissart"
      }
    ],
    "grown": [
      "How do we know what dinosaurs looked like? Nobody has ever seen one alive. All we have are their fossil bones, usually broken and scattered. Working out the whole animal from a few pieces is like doing a jigsaw puzzle with most of the pieces missing, and no picture on the box.",
      "In the early 1820s, in southern England, a doctor named Gideon Mantell collected fossils. A family story says his wife, Mary Ann, found some unusual teeth in a pile of road-building stones. They were large, and worn flat from chewing plants, like the teeth of an iguana, a plant-eating lizard, only many times bigger. In 1825 he named the animal Iguanodon, \"iguana tooth\". It was one of the very first dinosaurs ever named.",
      "Mantell imagined it as a giant lizard, as long as a bus. Among the bones was a pointed bone spike, shaped like a horn. Where did it go? Like a rhinoceros, he decided: on the end of its nose.",
      "In 1854, in Crystal Palace Park in London, a sculptor named Benjamin Waterhouse Hawkins built the first life-size dinosaur models in the world, following the best ideas of the time. His Iguanodon was a huge, heavy beast on four legs, with the spike on its nose. On New Year’s Eve 1853, before it was finished, he held a dinner party for about twenty scientists inside the mold of its body. They ate, drank and sang songs inside the dinosaur.",
      "Then, in 1878, coal miners in the village of Bernissart, in Belgium, digging more than 300 meters underground, hit fossil bones. It was a whole herd of Iguanodons, at least thirty-eight of them, many almost complete. For the first time, scientists could see the whole puzzle. A Belgian scientist named Louis Dollo spent years putting the skeletons together.",
      "The skeletons showed that the spike wasn’t on the nose at all. It was on the hand: a big, pointed thumb spike, one on each hand, perhaps for defense or for grabbing food. Iguanodon was not a giant lizard either; it could walk on four legs or on two.",
      "The skeletons still stand in a museum in Brussels. And the old Crystal Palace dinosaurs are still in the park in London, wrong but much loved, with the thumb still on the nose, reminding us that scientists change their minds when they find new evidence."
    ]
  },
  {
    "id": "mendel-peas-and-dna",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Why do children look like their parents, but not exactly?",
      "A monk named Gregor Mendel grew peas in his garden to find out.",
      "He crossed tall pea plants with short ones.",
      "Their children were all tall. But some grandchildren were short again!",
      "Each plant gets two instructions for height, one from each parent. Tall wins, but short can hide!",
      "But nobody paid attention. Thirty-five years later, other scientists found his rules again!",
      "Today we know the instructions are in DNA, a twisty ladder in our cells!"
    ],
    "kidPictures": [
      [
        "File:Hands with Fingers Outstretched.png"
      ],
      [
        "File:Mendel´s statue.jpg"
      ],
      [
        "File:Pisum sativum MHNT.BOT.2010.12.9.jpg"
      ],
      [
        "File:Green pea pods.jpg"
      ],
      [
        "File:Gregor Mendel - characteristics of pea plants - english.png"
      ],
      [
        "File:Mendel, Gregor – Versuche über Pflanzen-hybriden, 1911 – BEIC 3921411.jpg"
      ],
      [
        "File:DNA double helix horizontal.png"
      ]
    ],
    "title": "Why You Look Like Your Parents",
    "chapter": "Living Things",
    "year": 1865,
    "when": "1856–1865 and 1953",
    "sources": [
      {
        "title": "Gregor Mendel",
        "url": "https://en.wikipedia.org/wiki/Gregor_Mendel"
      },
      {
        "title": "DNA",
        "url": "https://en.wikipedia.org/wiki/DNA"
      }
    ],
    "grown": [
      "Children often look like their parents: the same color hair, the same nose, the same laugh. But not exactly. A child can have a grandparent’s curly hair that neither parent has. People have always wondered how this works, but for a long time nobody could explain it.",
      "Gregor Mendel was a monk at a monastery in Brno, in what is now the Czech Republic. He had studied science and mathematics, and in the monastery garden he set out to understand how plants pass things on. He chose pea plants, which grow quickly and come in clear varieties: tall or short, with purple or white flowers, round or wrinkled peas, yellow or green peas.",
      "Mendel carefully moved pollen from one plant to another with a small brush, so he could choose exactly which plants were the parents. He crossed tall plants with short ones.",
      "All the children were tall. The shortness seemed to have vanished. But when he let those tall children have children of their own, some of the grandchildren were short again! And it happened in a regular pattern: about three tall plants for every short one.",
      "From 1856 to 1863, Mendel grew tens of thousands of pea plants and counted everything. He worked out that each plant carries two \"factors\" for each feature, one from each parent. One can hide the other, but it doesn’t disappear, and can show up again in the grandchildren.",
      "In 1865 he presented his results to a local science society, and published them. Hardly anyone understood how important they were. Mendel became the head of his monastery and died in 1884, unknown as a scientist. In 1900, three other scientists, working separately, found the same rules, and then found Mendel’s paper. His \"factors\" came to be called genes.",
      "Genes are made of a long, twisty molecule called DNA. In 1953, using X-ray photographs taken by Rosalind Franklin, James Watson and Francis Crick worked out its shape: a twisted ladder, a double helix. DNA is an instruction book, written in a code of four letters, inside nearly every cell. You got half your instructions from your mother and half from your father. That is why you look like them, but not exactly like either one."
    ]
  },
  {
    "id": "messenger-pigeons-siege-of-paris",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "A homing pigeon always flies back home, even from very far away!",
      "So people took pigeons with them when they traveled.",
      "To send news, they tied a tiny message to a pigeon’s leg, and let it go. It flew home!",
      "Pigeons were fast! One man used them to send news faster than the train.",
      "Once, Paris was surrounded by an army. Balloons carried pigeons out of the city.",
      "The pigeons flew home with thousands of letters, shrunk onto tiny film!",
      "In Paris, the tiny letters were shone big on a wall, and copied out for everyone.",
      "Today we send messages with phones. But people still race pigeons for fun!"
    ],
    "kidPictures": [
      [
        "File:A homing pigeon.jpg"
      ],
      [
        "File:Pigeon basket - geograph.org.uk - 2990575.jpg"
      ],
      [
        "File:Pigeon post with messages small tube.jpg"
      ],
      [
        "File:Altes Komödienhaus (Aachen).jpg"
      ],
      [
        "File:Siege of Paris 1870 Balloon.jpg"
      ],
      [
        "File:NPM-pigeon-post-microfilm-0 260305 10 36 3 095.jpg"
      ],
      [
        "File:Magic Lantern.jpg"
      ],
      [
        "File:Postduiven.jpg"
      ]
    ],
    "title": "Messages by Pigeon",
    "chapter": "Living Things",
    "year": 1870,
    "when": "Ancient times to 1871",
    "sources": [
      {
        "title": "Homing pigeon",
        "url": "https://en.wikipedia.org/wiki/Homing_pigeon"
      },
      {
        "title": "Pigeon post",
        "url": "https://en.wikipedia.org/wiki/Pigeon_post"
      },
      {
        "title": "Siege of Paris (1870–1871)",
        "url": "https://en.wikipedia.org/wiki/Siege_of_Paris_(1870–1871)"
      }
    ],
    "grown": [
      "Pigeons have an amazing talent. If you take a homing pigeon far from home, even hundreds of kilometers, to a place it has never been, and let it go, it will fly straight back. Scientists still aren’t completely sure how. They seem to use the position of the Sun, the Earth’s magnetism, smells, and even landmarks like roads and rivers.",
      "People discovered this talent thousands of years ago. The trick works only one way: a pigeon always flies home. So you take pigeons from your home in a basket on your journey.",
      "When you have news, you tie a tiny message to a pigeon’s leg and let it go, and it carries your message home. The ancient Egyptians, Persians and Romans used pigeon messengers, and in ancient Greece, pigeons are said to have carried news of Olympic winners home.",
      "Pigeons were faster than any horse. In 1850, a businessman named Paul Julius Reuter used pigeons to carry news between the German city of Aachen and Brussels, in Belgium, where the new telegraph lines didn’t yet connect. His pigeons beat the train by hours. His news business, Reuters, still exists.",
      "Pigeons’ most famous job came in 1870, during a war between France and Prussia. The Prussian army surrounded Paris, cutting off the roads, the railways and the telegraph wires. Two million people were trapped. So the Parisians sent people out of the city in hot-air balloons, floating over the enemy lines, carrying cages full of Paris pigeons.",
      "Outside the city, people wrote messages to friends and family inside Paris. To fit as many as possible onto a pigeon, a photographer named René Dagron shrank them onto tiny pieces of film, so that thousands of messages fitted on a piece smaller than a stamp, rolled up in a feather quill tied to a pigeon’s tail.",
      "In Paris, the film was shone through a magic lantern, an early projector, onto a big screen. Clerks copied the messages out by hand, and they were delivered. Cold, hawks and enemy soldiers caught many pigeons, but those that made it home carried many thousands of messages during the four-month siege.",
      "Pigeons kept carrying important messages in both World Wars. But as telegraphs, radio and telephones spread, people no longer needed them. Today, you can send a message across the world in a second with a phone. But many people still keep homing pigeons for fun, and race them, timing how fast they fly home."
    ]
  },
  {
    "id": "bee-dance-von-frisch",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "When one bee finds flowers, soon many bees come. How do they know where to go?",
      "A scientist named Karl von Frisch marked bees with little dots of paint.",
      "He watched them inside a hive with glass walls.",
      "When a bee came back, it did a little dance!",
      "The dance was a map! Its direction showed which way to fly. A longer wiggle meant farther.",
      "Dancing straight up the honeycomb means: fly toward the Sun!",
      "The other bees followed the directions, and found the flowers!"
    ],
    "kidPictures": [
      [
        "File:Honeybee landing on milkthistle02.jpg"
      ],
      [
        "File:Apis mellifera scutellata 1355021.jpg"
      ],
      [
        "File:Display Hive, Cumberland House - 55465763241.jpg"
      ],
      [
        "File:Waggle dance photo.png"
      ],
      [
        "File:National Pollinator Festival (20180622-FS-WashingtonDC-KTC-024).jpg"
      ],
      [
        "File:Morning sun over field near Balloch - geograph.org.uk - 567459.jpg"
      ],
      [
        "File:Bee on Lavender Blossom 2.jpg"
      ]
    ],
    "title": "The Dance of the Bees",
    "chapter": "Living Things",
    "year": 1945,
    "when": "1919–1946",
    "sources": [
      {
        "title": "Karl von Frisch",
        "url": "https://en.wikipedia.org/wiki/Karl_von_Frisch"
      },
      {
        "title": "Waggle dance",
        "url": "https://en.wikipedia.org/wiki/Waggle_dance"
      }
    ],
    "grown": [
      "When one honeybee finds a good patch of flowers, soon many more bees from its hive arrive at the same flowers. How do they know where to go? Bees can’t talk, and they can’t draw maps. For a long time, nobody knew.",
      "Karl von Frisch was an Austrian scientist who spent his life studying bees. He had already shown, with clever experiments, that bees can see colors, which many scientists doubted. He set out small dishes of sugar water, and marked the bees that visited them with tiny dots of paint, so he could tell them apart.",
      "He built special hives with glass walls, so he could watch what happened inside.",
      "When a marked bee came back from the sugar water, he saw it do something remarkable on the honeycomb: a little dance. Other bees crowded around, following it and touching it with their antennae. Then they flew off and found the food. If the food was close, the bee danced in small circles. If it was far away, it did a \"waggle dance\": a straight run, waggling its body from side to side, then a loop back, again and again, like a figure eight.",
      "Over many years, he worked out the code. The waggle dance was a map. The longer the bee waggled on its straight run, the farther away the food was.",
      "And the direction of the straight run showed which way to fly. Inside the dark hive, the bees dance on the up-and-down honeycomb, and \"straight up\" means \"fly toward the Sun\". If the bee waggles a little to the right of straight up, the food is that much to the right of the Sun. Bees even change the angle as the Sun moves across the sky during the day.",
      "Many scientists found it hard to believe that tiny insects could share such detailed directions, but others repeated the experiments and found he was right. In 1973 von Frisch won the Nobel Prize. Bees also dance when the whole colony is choosing a new home, until they all agree."
    ]
  },
  {
    "id": "jane-goodall-chimpanzees-gombe",
    "title": "Chimpanzees That Use Tools",
    "chapter": "Living Things",
    "year": 1960,
    "when": "1960",
    "kids": [
      "Jane Goodall went to an African forest to watch wild chimpanzees.",
      "At first, the chimps ran away from her.",
      "She waited patiently, day after day, until they trusted her.",
      "The first chimp to trust her had a gray chin. She named him David Greybeard.",
      "One day she saw him poke a stick into a termite mound.",
      "He pulled it out covered in termites, and ate them!",
      "People had thought only humans could make tools.",
      "She saw chimps hug, kiss, tickle, and comfort each other, just like a family."
    ],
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
    "kidPictures": [
      [
        "File:Lake Tanganyika shores.jpg"
      ],
      [
        "File:Chimpanzee Tree.jpg"
      ],
      [
        "File:Jos Schippers - Portrait of a chimpanzee.jpg"
      ],
      [
        "File:Chimpanzee close up - DPLA - 47b85f5fbaf5e83d6d63b35eceba643b.jpg"
      ],
      [
        "File:Termite mound-Tanzania.jpg"
      ],
      [
        "File:Stick tool use by chimpanzees.png"
      ],
      [
        "File:Chimpanzee mother with baby.jpg"
      ],
      [
        "File:Chimpanzee mother and child (14682690082).jpg"
      ]
    ],
    "grown": [
      "In 1960, a twenty-six-year-old Englishwoman named Jane Goodall arrived at Gombe, a forest on the shore of Lake Tanganyika, in what is now Tanzania. She had no university degree. She had loved animals since she was a little girl and had saved up to travel to Africa, where a famous scientist, Louis Leakey, hired her to study wild chimpanzees. The authorities wouldn’t let a young woman live in the forest alone, so for the first months her mother came with her.",
      "At first the chimpanzees ran away whenever they saw her, even from far off.",
      "For months she climbed the steep hills every day and sat quietly, watching through binoculars. Slowly, the chimps got used to her and let her come a little closer.",
      "The first one to trust her was an older male with a gray chin. She named him David Greybeard. Most scientists gave the animals they studied numbers, not names, but Jane saw each chimpanzee as an individual with its own personality.",
      "One day in late 1960, she watched David Greybeard crouching by a termite mound. He picked a long stem of grass and poked it carefully into a hole in the mound.",
      "He pulled it out covered with termites, which had grabbed on, and ate them. Then she saw him pick a leafy twig and strip off the leaves to make it into a tool.",
      "Scientists had believed that only humans made tools. Here was a wild animal doing it. She sent a telegram to Louis Leakey, who replied that now they would have to change the meaning of \"tool\", or change the meaning of \"human\", or accept chimpanzees as humans.",
      "Jane Goodall studied the Gombe chimpanzees for decades, and scientists still study them today. She discovered that chimpanzees hunt, use tools, hug, kiss, tickle and comfort each other, and have families and friendships that last their whole lives. Later she traveled the world, teaching people to protect chimpanzees and their forests."
    ]
  },
  {
    "id": "monarch-butterfly-migration-urquhart",
    "title": "Where the Butterflies Go",
    "chapter": "Living Things",
    "year": 1975,
    "when": "1975",
    "kids": [
      "Every autumn, monarch butterflies fly south. But where to?",
      "Scientists put tiny tags on butterfly wings.",
      "Thousands of helpers tagged butterflies and looked for them.",
      "A man and a woman spent two years searching the mountains of Mexico.",
      "At last, they found millions of butterflies covering the trees!",
      "A branch fell. On it was a butterfly with a tag, from far away in Minnesota!",
      "The butterflies that fly to Mexico have never been there. Their great-grandparents went!",
      "Each winter, the monarchs still fly to the same mountains."
    ],
    "connectsTo": [],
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
    "kidPictures": [
      [
        "File:Monarch Butterfly Danaus plexippus on Milkweed Hybrid 2800px.jpg"
      ],
      [
        "File:Monarch Tagging - Summer of 2019 (e627dbc5-0e5c-45b8-a30e-792d63175c98).jpg"
      ],
      [
        "File:Monarch Migration map.jpg"
      ],
      [
        "File:Cerro Pelón (San Luis de la Paz, Guanajuato).jpg"
      ],
      [
        "File:Monarch butterfly rush 2.jpg"
      ],
      [
        "File:Monarch butterfly with tracking tag.jpg"
      ],
      [
        "File:Monarch Butterfly Chrysalis (45553422001).jpg"
      ],
      [
        "File:Monarch butterflies cluster in SC 3.jpg"
      ]
    ],
    "grown": [
      "Every autumn, monarch butterflies, orange and black and lighter than a paperclip, fly south from Canada and the United States. Some travel more than four thousand kilometers. But for a long time, nobody knew where the eastern monarchs went for the winter. They seemed to vanish.",
      "A Canadian scientist named Fred Urquhart had wondered about it since he was a boy. In the 1940s he and his wife Norah began sticking tiny paper tags on the wings of monarchs, each asking whoever found it to send it back to the University of Toronto.",
      "They asked the public for help, and thousands of volunteers, many of them children and teachers, tagged butterflies and reported where tagged ones turned up. Year by year, the reports pointed south and southwest, toward Texas and then Mexico. But there the trail went cold.",
      "In 1972 the Urquharts put an advertisement in Mexican newspapers asking for helpers. It was answered by Ken Brugger, an American living in Mexico City. He and Catalina Aguado, a young Mexican woman, spent two years driving the mountains in a camper, asking local people and following butterflies.",
      "On January 2, 1975, they climbed a mountain more than three thousand meters high. Catalina got there first. In a forest of tall fir trees, she found millions of monarch butterflies, covering the branches and trunks so thickly that the trees looked orange. People who lived nearby knew about them, but scientists had never seen it.",
      "A year later, the Urquharts made the trip themselves. While they were there, a branch heavy with butterflies broke and fell, and one of the monarchs on it had a tag. It had been tagged the summer before by a volunteer in Minnesota. It was the proof they had searched for.",
      "Here is the most amazing part. Monarchs live only a few weeks in summer, so it takes three or four generations, each hatching from an egg, growing as a caterpillar and changing inside a chrysalis, to fly north in spring. The butterflies that fly to Mexico in autumn have never been there. They are the great-great-grandchildren of the ones that left. Scientists are still working out how they find the way.",
      "Today the forests are protected, and every winter, millions of monarchs return to the same mountains, to the same trees. You can help them by planting milkweed, the only plant their caterpillars eat."
    ]
  },
  {
    "id": "deep-sea-vents-1977",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Deep, deep down in the ocean, it is completely dark.",
      "Scientists thought hardly anything could live there.",
      "In 1977, a little submarine dove down to look at warm water coming out of the sea floor.",
      "They turned on their lights, and saw giant clams, crabs, and huge red tube worms!",
      "Nobody had expected to find life there. There wasn’t even a biologist on the trip!",
      "Tiny germs make food from chemicals in the hot water, instead of sunlight.",
      "Later, they found chimneys pouring out black water, hotter than an oven!",
      "Maybe there is life in dark oceans on other worlds too!"
    ],
    "kidPictures": [
      [
        "File:Deep sea corals, Wagner Seamount.jpg"
      ],
      [
        "File:The fauna of the deep sea (1894) (14576801340).jpg"
      ],
      [
        "File:ALVIN submersible.jpg"
      ],
      [
        "File:Gollner Riftia pachyptila.png"
      ],
      [
        "File:Fauna on hydrothermal vents.jpg"
      ],
      [
        "File:Loki's Castle Vent Chimney 2008-07-15.jpg"
      ],
      [
        "File:The-Sound-Generated-by-Mid-Ocean-Ridge-Black-Smoker-Hydrothermal-Vents-pone.0000133.g002.jpg"
      ],
      [
        "File:PIA19048 realistic color Europa mosaic edited.jpg"
      ]
    ],
    "title": "Life Without Sunlight",
    "chapter": "Living Things",
    "year": 1977,
    "when": "1977",
    "sources": [
      {
        "title": "Hydrothermal vent",
        "url": "https://en.wikipedia.org/wiki/Hydrothermal_vent"
      },
      {
        "title": "Riftia pachyptila",
        "url": "https://en.wikipedia.org/wiki/Riftia_pachyptila"
      }
    ],
    "grown": [
      "Almost all life on Earth depends on sunlight. Plants use it to make food, and animals eat plants, or eat animals that eat plants. Deep in the ocean, below about a thousand meters, there is no sunlight at all. It is pitch dark and cold.",
      "Scientists thought the deep sea floor was mostly empty, like a desert, with only a few creatures living on scraps that drifted down from above.",
      "In 1977, a team of geologists went to look at the sea floor near the Galápagos Islands, in the Pacific. They were studying the cracks where the Earth’s plates pull apart, and looking for places where hot water leaked out of the rock. On February 17, three scientists squeezed into the little submarine Alvin and dove down about 2,500 meters.",
      "When they reached the bottom and turned on their lights, they were amazed. Around cracks where warm, shimmering water seeped out of the rocks, there was a crowded oasis of life: clams as big as dinner plates, mussels, crabs, fish, and strange animals nobody had ever seen. Later expeditions found giant tube worms, as tall as a person, with bright red plumes.",
      "There were no biologists on the expedition, because nobody expected life. The geologists had nothing to preserve the animals they collected, so they used vodka from the ship’s supplies.",
      "How could anything live there, with no sunlight? The answer turned out to be tiny bacteria. The hot water is full of chemicals from deep inside the Earth, including one that smells like rotten eggs. The bacteria use those chemicals to make food. The tube worms have no mouth or stomach: billions of bacteria live inside them and feed them.",
      "Two years later, scientists found \"black smokers\": chimneys of minerals pouring out black, shimmering water hotter than 350 degrees Celsius. It doesn’t boil only because of the huge pressure of the ocean above.",
      "The discovery showed that life can exist in places once thought impossible. Some scientists think life on Earth may even have started at vents like these. And it makes them wonder whether there might be life in dark oceans hidden under the ice of moons like Jupiter’s Europa and Saturn’s Enceladus."
    ]
  },
  {
    "id": "wolves-return-to-yellowstone-1995",
    "title": "Wolves Come Home to Yellowstone",
    "chapter": "Living Things",
    "year": 1995,
    "when": "1995",
    "kids": [
      "Long ago, people got rid of all the wolves in Yellowstone Park.",
      "Without wolves, elk nibbled the young trees in the valleys.",
      "In 1995, people brought wolves back to the park.",
      "The wolves made families and spread through the park.",
      "The elk moved around more, and some trees grew tall again.",
      "Beavers and birds came back too.",
      "Ravens, eagles, and bears ate what the wolves left. Everything in nature is connected!",
      "Today, people come from all over the world, hoping to see the wolves."
    ],
    "connectsTo": [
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
    "kidPictures": [
      [
        "File:Hayden Valley Yellowstone River 01.jpg"
      ],
      [
        "File:Elk herd (7545398724).jpg"
      ],
      [
        "File:Reintroduced wolves being carried to acclimation pens, Yellowstone National Park, January, 1995.jpg"
      ],
      [
        "File:Yellowstone Delta Pack wolf (15273417887).jpg"
      ],
      [
        "File:Fig. 1 -Riparian willow recovery (26485120926).jpg"
      ],
      [
        "File:Beaver, Yellowstone River (32977426504).jpg"
      ],
      [
        "File:Raven portrait (89387).jpg"
      ],
      [
        "File:Lamar Valley, Wyoming, 2007, looking east.jpg"
      ]
    ],
    "grown": [
      "Yellowstone, in the western United States, became the world’s first national park in 1872. It has geysers, hot springs, bison, bears and elk. Wolves used to live there too. But people saw wolves as dangerous pests that killed cattle and sheep, and government hunters were paid to get rid of them. By 1926, the last wolves in Yellowstone were gone.",
      "Without wolves, the elk had nothing to fear except people and the winter. The herds grew large and spent a lot of time in the river valleys, nibbling the young willow and aspen trees. In some places, the trees could hardly grow.",
      "Over the years, scientists came to understand that predators like wolves are an important part of nature. After long arguments, the government decided to bring wolves back. In January 1995, fourteen wolves were caught in Canada and driven to Yellowstone in big metal crates. They were kept in large fenced pens for a few weeks to get used to their new home, and then the gates were opened.",
      "The wolves did well. They formed packs, had pups, and spread through the park.",
      "They hunted elk, and the elk herds got smaller and began to move around more, staying away from places where wolves could easily catch them. In some valleys, willows and aspens began to grow taller again.",
      "More beavers made their homes along the streams, using the willows for food and dams, and songbirds came back to the trees.",
      "Scavengers like ravens, eagles, coyotes and bears fed on what the wolves left behind. Scientists still argue about how much of all this was caused by the wolves, and how much by other things, like weather and people hunting elk outside the park. But everyone agrees that it helped people understand how everything in nature is connected.",
      "Today about a hundred wolves live in Yellowstone. Visitors come from around the world, and wait with telescopes in the park’s wide valleys, hoping to see a pack."
    ]
  },
  {
    "id": "dinosaurs-had-feathers",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "People used to think all dinosaurs looked like giant scaly lizards.",
      "Then workers found a fossil with teeth, claws, and feathers!",
      "Was it a dinosaur, or a bird? It was a bit of both!",
      "Later, scientists found fast, light dinosaurs, built a lot like birds.",
      "In China, a farmer found a dinosaur covered in fluffy feathers!",
      "Scientists even worked out its colors: a striped ginger tail, like a raccoon’s!",
      "Since then, people have found many feathered dinosaurs.",
      "Birds are dinosaurs too! A chicken is a living dinosaur!"
    ],
    "kidPictures": [
      [
        "File:Iguanodon Crystal Palace Park 2026.jpg"
      ],
      [
        "File:Berlin Archaeopteryx.jpg"
      ],
      [
        "File:Archaeopteryx model, Bristol Museum, England.jpg"
      ],
      [
        "File:Deinonychus FMNH.jpg"
      ],
      [
        "File:Sinosauropteryx prima.JPG"
      ],
      [
        "File:Sinosauropteryx color.jpg"
      ],
      [
        "File:Feathered theropod dinosaur model - Canadian Museum of Nature (2010).jpg"
      ],
      [
        "File:Rooster04 adjusted.jpg"
      ]
    ],
    "title": "Dinosaurs with Feathers",
    "chapter": "Living Things",
    "year": 1996,
    "when": "1861 and 1996",
    "sources": [
      {
        "title": "Archaeopteryx",
        "url": "https://en.wikipedia.org/wiki/Archaeopteryx"
      },
      {
        "title": "Sinosauropteryx",
        "url": "https://en.wikipedia.org/wiki/Sinosauropteryx"
      },
      {
        "title": "Feathered dinosaur",
        "url": "https://en.wikipedia.org/wiki/Feathered_dinosaur"
      }
    ],
    "grown": [
      "For a long time, people pictured dinosaurs as giant scaly lizards, dragging their tails on the ground. But a series of amazing fossils changed that picture completely.",
      "In 1861, quarry workers near Solnhofen, in Germany, were splitting slabs of very fine limestone, used for printing pictures. In one slab they found a fossil about the size of a crow, 150 million years old. It had a long bony tail, teeth in its jaws and claws on its wings. But all around it, pressed into the stone, were the clear outlines of feathers.",
      "It was named Archaeopteryx, \"ancient wing\". It was found just two years after Charles Darwin published his book about how living things change, and it looked like an animal halfway between dinosaurs and birds. The English scientist Thomas Henry Huxley suggested that birds came from dinosaurs. But for about a hundred years, most experts thought that was unlikely.",
      "Then, in 1964, a scientist named John Ostrom found a dinosaur in Montana called Deinonychus: fast and agile, with a light skeleton, long arms and a big claw on each foot, very bird-like. The idea came back.",
      "The proof came from China. In 1996, a farmer who collected fossils in Liaoning province split open a slab of rock and found a small dinosaur, about a meter long, with a long tail. Along its back and tail was a fuzzy coat, like fluff or downy hair. It was named Sinosauropteryx. It was clearly a dinosaur, not a bird, and it had simple feathers.",
      "Later, scientists found tiny color-making structures still preserved in the fossil feathers, and compared them with those in living birds. They worked out that Sinosauropteryx had a ginger-brown back and a tail with ginger and white stripes, like a raccoon’s.",
      "Since then, scientists have found dozens of feathered dinosaurs: little Microraptor, with long feathers on its arms and legs, like four wings; and Yutyrannus, a relative of Tyrannosaurus rex as long as a bus, covered in shaggy feathers.",
      "Today, scientists agree: birds are a kind of dinosaur, the only dinosaurs that survived when the giant asteroid hit. So when you see a pigeon, a chicken or an eagle, you are looking at a living dinosaur."
    ]
  },
  {
    "id": "tiktaalik-discovery-2004",
    "title": "When Fish Came onto Land",
    "chapter": "Living Things",
    "year": 2004,
    "when": "2004",
    "kids": [
      "Long ago, some fish began to crawl out of the water.",
      "Scientists used a map of rocks to choose where to look: an island near the North Pole.",
      "It was very cold, and they had to watch out for polar bears.",
      "After four summers, they found a fossil snout poking out of the rock!",
      "They named it Tiktaalik. It had fins, but also a neck and strong arm bones.",
      "It could prop itself up in shallow water, and poke its head out to breathe air!",
      "Your arm bones are a bit like Tiktaalik’s fin bones!"
    ],
    "connectsTo": [
      "darwin-wallace-natural-selection"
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
    "kidPictures": [
      [
        "File:Ichthyostega BW (flipped).jpg"
      ],
      [
        "File:Ellesmere Island 03.jpg"
      ],
      [
        "File:Polar Bear - Alaska.jpg"
      ],
      [
        "File:Tiktaalik fossil.JPG"
      ],
      [
        "File:Tiktaalik roseae life restor.jpg"
      ],
      [
        "File:Mudskipper in Sundarbans National Park March 2024 by Tisha Mukherjee 05.jpg"
      ],
      [
        "File:Fins to hands.png"
      ]
    ],
    "grown": [
      "Long ago, all animals with backbones lived in water. Then, about 375 million years ago, some fish began crawling out onto land. All land animals with backbones, from frogs to dinosaurs to people, came from them. Scientists wanted to find a fossil from right in the middle of that change: part fish, part land animal.",
      "Paleontologists Neil Shubin, Ted Daeschler and Farish Jenkins worked out where to look. They needed rocks of exactly the right age, rocks that had formed in shallow streams where such animals lived, and rocks exposed at the surface, not covered by soil or forests. A geology map showed them a place that fit: Ellesmere Island, in the far north of Canada.",
      "Getting there wasn’t easy. The team could only work for a few weeks each summer, flown in by small plane. It was freezing, windy and snowy even in July, and they carried rifles in case of polar bears. They searched for four summers, and found some fish fossils, but not the one they were looking for.",
      "Then, in July 2004, they spotted a flat snout sticking out of the rock in a cliff. They cut out the block and took it home, and spent many months carefully chipping away the stone. Inside was the animal they had hoped for. The team asked the Inuit elders of Nunavut to name it. They chose Tiktaalik, \"large freshwater fish\".",
      "It had scales and fins like a fish. But it also had a flat head like a crocodile, eyes on top of its head, and a neck, which fish don’t have. Inside its front fins were bones like the bones of an arm, with an elbow and a wrist.",
      "It had gills, but also lungs. It could probably prop itself up in shallow water on its strong fins and poke its head out to breathe air, a bit like some fish alive today, such as mudskippers and lungfish.",
      "Inside your own arm, you have the same pattern of bones that Tiktaalik had in its fin: one bone near the shoulder, then two bones, then lots of little bones in the wrist and fingers."
    ]
  },
  {
    "id": "svalbard-global-seed-vault",
    "title": "The Seed Vault in the Ice",
    "chapter": "Living Things",
    "year": 2008,
    "when": "2008–2015",
    "kids": [
      "Most of our food comes from plants that grow from seeds.",
      "People keep seeds in safe, cold places called seed banks.",
      "There is a backup seed vault deep inside a frozen mountain!",
      "Inside, seeds from almost every country sit frozen, like a spare key kept with a friend.",
      "When war came to Syria, a seed bank there had to close.",
      "The seeds they had sent to the vault were sent back to them.",
      "They planted them and grew new seeds, saving their crops!"
    ],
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
    "kidPictures": [
      [
        "File:Seed variety.jpg"
      ],
      [
        "File:Beans in gene bank, with closeup.jpg"
      ],
      [
        "File:Entrance to the Seed Vault (cropped).jpg"
      ],
      [
        "File:Agriculture Secretary Vilsack tours Genetic Resources Preservation (20131106-OSEC-LSC-0076).jpg"
      ],
      [
        "File:Beshindlaye (بشندلايا), Syria - Wheat field - PHBZ024 2016 5278 - Dumbarton Oaks.jpg"
      ],
      [
        "File:Svalbard Global Seed Vault, inside the vault - panoramio - Dag Endresen.jpg"
      ],
      [
        "File:Sunset-over-the-wheat-field-featured.jpg"
      ]
    ],
    "grown": [
      "Most of our food comes from plants grown from seeds, and so does the food for the animals that give us milk, eggs and meat. Over thousands of years, farmers all over the world grew many different kinds of each crop: wheats that survive drought, rices that grow in floods, beans that resist disease. If one kind is lost, it can never be brought back.",
      "So countries keep collections of seeds, called seed banks, in cold storage, where seeds can stay alive for decades. But seed banks can be destroyed by floods, fires, power cuts or war.",
      "So in 2008, Norway opened a backup for all of them: the Svalbard Global Seed Vault. It is dug about 120 meters deep into a mountain on Svalbard, a group of icy islands far north of Norway, about 1,300 kilometers from the North Pole.",
      "Inside, the seeds are sealed in foil packets in boxes on shelves, kept at minus eighteen degrees Celsius. Even if the power failed, the frozen mountain would keep them cold. Countries send copies of their seeds there, like keeping a spare key with a friend. They still own them, and only they can take them back. It holds more than a million seed samples from almost every country.",
      "One important seed bank was in Aleppo, in Syria. It held seeds of wheat, barley, lentils and chickpeas that grow well in hot, dry places. When war came to Syria, the scientists had to leave, and they couldn’t look after the seeds.",
      "Luckily, they had sent copies to Svalbard. In 2015, they asked for some back. It was the first time anyone had taken seeds out of the vault.",
      "They planted the seeds in fields in Lebanon and Morocco, grew new plants, collected fresh seeds, and rebuilt their collection. Then they sent new copies back to Svalbard. The vault is a gift to the future: even if something terrible happens, the seeds of the world’s crops will be waiting, frozen and safe."
    ]
  },
  {
    "id": "william-harvey-heart-1628",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Put your hand on your chest. Can you feel your heart beating?",
      "Long ago, doctors thought blood was made in the body and then used up.",
      "A doctor named William Harvey studied hearts, and saw that the heart is a pump.",
      "He worked out that in one hour, the heart pumps more blood than a whole person weighs!",
      "With a band on someone’s arm, he showed blood flows only one way, back to the heart.",
      "Many doctors didn’t believe him. Some people even thought he was crazy!",
      "Later, a microscope showed tiny tubes, thinner than a hair, joining it all up.",
      "The same blood goes around and around your body, all day long!"
    ],
    "kidPictures": [
      [
        "File:Heart anterior normal anatomy.jpg"
      ],
      [
        "File:Galen detail.jpg"
      ],
      [
        "File:'De Motu Cordis', by William Harvey, Frankfurt, Germany, 162 Wellcome L0060483.jpg"
      ],
      [
        "File:Circulation of blood through the heart.png"
      ],
      [
        "File:William Harvey, De Motu Cordis- valves in veins (11291149393).jpg"
      ],
      [
        "File:William Harvey demonstrating his theory of circulation of th Wellcome M0000851.jpg"
      ],
      [
        "File:Marcello Malpighi, De pulmonibus observation Wellcome L0031660.jpg"
      ],
      [
        "File:Sankey diagram human circulatory system esp.png"
      ]
    ],
    "title": "How Blood Goes Around",
    "chapter": "Medicine",
    "year": 1628,
    "when": "1628",
    "sources": [
      {
        "title": "William Harvey",
        "url": "https://en.wikipedia.org/wiki/William_Harvey"
      },
      {
        "title": "De Motu Cordis",
        "url": "https://en.wikipedia.org/wiki/De_Motu_Cordis"
      }
    ],
    "grown": [
      "Put your hand on your chest, and you can feel your heart beating. It beats about a hundred thousand times every day. But what is it doing?",
      "For about 1,400 years, doctors in Europe and the Middle East followed the ideas of a famous Greek doctor named Galen. He taught that blood was made fresh in the liver from the food we eat, flowed out to the body, and was used up there, like water soaking into a garden.",
      "William Harvey was an English doctor who served King James I and King Charles I. He studied hearts in every animal he could, from fish and frogs to snakes and deer, and watched the slow-beating hearts of cold animals, which were easier to see. He became convinced that the heart is a pump, squeezing blood out with every beat.",
      "Then he did a simple calculation. He estimated how much blood the heart pushes out with each beat, and multiplied by the number of beats. In just an hour, the heart pumps out more blood than the weight of a whole person. Nobody could eat enough food to make that much new blood. So the blood couldn’t be used up. It must go around and around.",
      "He showed it with an experiment you can try on your own arm. He tied a band around a person’s upper arm, and the veins below it swelled up. When he pressed his finger along a vein, the blood would only flow one way: toward the heart. Little valves inside the veins work like one-way doors.",
      "In 1628 Harvey published his discovery in a short book. Many doctors refused to believe it, because it went against everything they had been taught, and Harvey said he lost patients because people thought he was crazy. He even showed King Charles the beating heart of a deer. Slowly, the evidence won.",
      "One piece was missing: how did blood get from the arteries, carrying it out, to the veins, bringing it back? Harvey guessed there must be tiny passages. In 1661, after his death, the Italian scientist Marcello Malpighi saw them with a microscope in a frog’s lung: tiny tubes thinner than a hair, called capillaries.",
      "Today we know your heart pumps blood out through arteries to every part of your body, carrying oxygen and food, and veins bring it back to the heart and lungs to pick up more. The whole trip around your body takes about a minute."
    ]
  },
  {
    "id": "james-lind-scurvy-1747",
    "title": "The Sailors Who Needed Oranges",
    "chapter": "Medicine",
    "year": 1747,
    "when": "1747",
    "kids": [
      "Long ago, sailors spent months and months at sea.",
      "There was no fresh food, only hard, dry biscuits.",
      "Many sailors got sick with a sickness called scurvy.",
      "A ship’s doctor named James Lind tried giving them different foods.",
      "One pair got cider, one got vinegar, one got seawater, and one got oranges and lemons!",
      "The sailors who ate oranges and lemons got better fast!",
      "It took fifty years, but then every navy sailor got lemon juice every day!",
      "Fruit has vitamin C, which keeps us healthy."
    ],
    "kidPictures": [
      [
        "File:Lady Penrhyn (sailing ship).jpg"
      ],
      [
        "File:SU-1 Hardtack 9048.jpg"
      ],
      [
        "File:James Lind-conqueror of scurvy.jpg"
      ],
      [
        "File:James Lind by Chalmers.jpg"
      ],
      [
        "File:02023 0257 Apple cider vinegar.jpg"
      ],
      [
        "File:Citrus fruits.jpg"
      ],
      [
        "File:A ROYAL NAVY FOURTH-RATE SHIP OF THE LINE HEADING UP TO ANCHOR IN THE DOWNS OFF DEAL, KENT .jpg"
      ],
      [
        "File:20241117 Fruit Platter anagoria.jpg"
      ]
    ],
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
    "grown": [
      "Three hundred years ago, sailors spent months or even years at sea, on voyages of exploration, trade and war. The most dangerous thing about a long voyage was often not storms or battles.",
      "There were no fridges, so ships carried food that wouldn’t rot: salted meat, dried peas, and hard, dry biscuits, often full of weevils. After a few weeks, there was no fresh fruit or vegetables at all.",
      "After a few months, sailors got a sickness called scurvy. They grew tired and weak, their gums bled, and old wounds opened up again. On some voyages, more than half the crew died of it. Nobody knew what caused it, so everyone had a favorite cure.",
      "In 1747, a Scottish ship’s surgeon named James Lind decided to test the cures instead of guessing. Aboard the warship HMS Salisbury, he took twelve sailors who all had scurvy, gave them all the same meals, and split them into six pairs.",
      "Each pair got one extra treatment every day: cider, a few drops of a weak acid, vinegar, seawater, a spicy paste, or two oranges and a lemon.",
      "Within six days, one of the two sailors eating citrus fruit was fit for duty again, and the other was well enough to help nurse the rest. The others barely improved. Comparing treatments side by side like this, with everything else kept the same, is called a fair test, and Lind’s is one of the first we know of.",
      "But Lind didn’t understand why the fruit worked, and the navy was slow to act. It took nearly fifty years before British sailors were given lemon juice every day. Later, they used lime juice, and that is why British sailors got the nickname \"limeys\".",
      "In the 1930s, scientists found the reason: fresh fruit and vegetables contain vitamin C, which our bodies need and cannot make for themselves. Oranges, strawberries, peppers and broccoli are all full of it."
    ]
  },
  {
    "id": "smallpox-jenner-to-1977",
    "title": "How We Got Rid of Smallpox",
    "chapter": "Medicine",
    "year": 1796,
    "when": "1796–1977",
    "kids": [
      "Long ago, a sickness called smallpox spread all over the world.",
      "Milkmaids sometimes caught cowpox from their cows. It was like smallpox, but much milder.",
      "People noticed: milkmaids who had had cowpox never caught smallpox!",
      "Doctor Jenner gave cowpox to a boy named James.",
      "Fighting cowpox taught James’s body to fight smallpox too. Jenner called it a vaccine, from vacca, “cow”!",
      "Some people were scared it would turn them into cows! But the vaccine spread everywhere.",
      "Health workers went village to village, giving the vaccine to everyone near a sick person.",
      "In 1977, the last person caught smallpox. It was gone for good!"
    ],
    "kidPictures": [
      [
        "File:1794 Samuel Dunn Wall Map of the World in Hemispheres - Geographicus - World2-dunn-1794.jpg"
      ],
      [
        "File:George Morland (1763-1804) - Cowherd and Milkmaid - N02640 - National Gallery.jpg"
      ],
      [
        "File:Johann Georg Pforr - A landscape with a young woman milking a cow.jpg"
      ],
      [
        "File:Edward Jenner vaccinating a boy. Oil painting by E.-E. Hille Wellcome L0029094 (cropped).jpg"
      ],
      [
        "File:Statue of Edward Jenner - geograph.org.uk - 1452436.jpg"
      ],
      [
        "File:The cow pock.jpg"
      ],
      [
        "File:Smallpox vaccine.jpg"
      ],
      [
        "File:United Nations 1978 Postage Stamp - Global Smallpox Eradication.png"
      ]
    ],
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
    "grown": [
      "For thousands of years, smallpox was one of the most feared sicknesses on Earth. It spread from person to person, covered the body in painful spots, and killed about three out of every ten people who caught it. Those who survived were often left with scars.",
      "In the English countryside, milkmaids often caught cowpox from the cows they milked. Cowpox is a cousin of smallpox, but much milder: a few sores on the hands, a slight fever, and then you get better.",
      "People had noticed something curious: milkmaids who had had cowpox never seemed to get smallpox. A country doctor named Edward Jenner decided to test this.",
      "In May 1796, he took a little material from a cowpox sore on the hand of a milkmaid named Sarah Nelmes and scratched it into the arm of James Phipps, the eight-year-old son of his gardener. James had a slight fever and recovered. (Doctors would never test something on a child this way today.)",
      "Weeks later, Jenner exposed James to smallpox itself. James did not get sick. Having cowpox had taught his body to fight smallpox. Jenner called his method vaccination, from vacca, the Latin word for cow. Every vaccine we have today takes its name from those cows.",
      "Some people were frightened of putting something from a cow into a person, and a famous cartoon showed vaccinated people sprouting little cows. But vaccination worked, and within a few years it had spread around the world.",
      "Still, smallpox didn’t give up easily. In the 1960s and 1970s, health workers from many countries began a worldwide campaign. Whenever a case appeared, they found everyone nearby and vaccinated them, closing a ring around the sickness so it had nowhere to go.",
      "In October 1977, a hospital cook in Somalia named Ali Maow Maalin caught smallpox. He recovered, and he was the last person in the world to catch it naturally. In 1980, smallpox was declared gone for good, the first human disease ever wiped out."
    ]
  },
  {
    "id": "laennec-stethoscope-1816",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, doctors listened to people’s hearts with an ear on their chest.",
      "Doctor Laennec remembered children playing with a long piece of wood.",
      "One scratched one end. The other could hear it at the far end!",
      "He rolled up some paper into a tube, and listened to a heart through it.",
      "He could hear much better! He made a wooden one, called a stethoscope.",
      "He learned the sounds of sick hearts and lungs: crackles, wheezes, and rattles.",
      "Today, doctors still listen to your heart with a stethoscope."
    ],
    "kidPictures": [
      [
        "File:Egbert van Heemskerck II (1634-1635-1704) - Interior with a Doctor, an Assistant, an Old Woman and a Girl - 44706i - Wellcome Collection.jpg"
      ],
      [
        "File:Two children playing with a dog.jpg"
      ],
      [
        "File:Pine log cross-sections, Teutendorf, 2016-09-17.jpg"
      ],
      [
        "File:Laennec - Théobald Chartran.jpg"
      ],
      [
        "File:Stethoscope, Laennac type. Wellcome M0003245.jpg"
      ],
      [
        "File:Laennec stethoscope lungs.jpg"
      ],
      [
        "File:2023 Stetoskop.jpg"
      ]
    ],
    "title": "Listening to the Heart",
    "chapter": "Medicine",
    "year": 1816,
    "when": "1816",
    "sources": [
      {
        "title": "René Laennec",
        "url": "https://en.wikipedia.org/wiki/René_Laennec"
      },
      {
        "title": "Stethoscope",
        "url": "https://en.wikipedia.org/wiki/Stethoscope"
      }
    ],
    "grown": [
      "Two hundred years ago, doctors had very few ways to find out what was wrong inside a person’s chest. They could ask questions, look, feel the pulse, and tap the chest to hear whether it sounded hollow or full. Sometimes they pressed an ear right against the patient’s chest to listen to the heart and lungs.",
      "René Laennec was a young doctor at a hospital in Paris, and also a flute player and woodworker. One day in 1816, a young woman came to him with chest pains. Tapping her chest didn’t tell him much, and it would have been awkward to put his ear on her chest. Then he remembered something he had seen in the courtyard of the Louvre palace: children playing with a long piece of wood.",
      "One child scratched one end of the wood with a pin, and another child, with an ear pressed to the other end, could hear the scratch clearly. Sound travels well through solid things.",
      "Laennec took a few sheets of paper, rolled them up tightly into a tube, and put one end on the patient’s chest and the other to his ear.",
      "He was amazed: he could hear her heartbeat much more clearly than he ever had with his ear alone. He spent the next three years making better tubes out of wood. He named his invention the stethoscope, from Greek words meaning \"chest\" and \"to look\": a way to look inside the chest with your ears.",
      "He listened carefully to the chests of hundreds of patients, and learned to recognize the different sounds of healthy and sick hearts and lungs: crackles, wheezes and rattles. In 1819 he published a book about it, and doctors everywhere began to use it.",
      "Laennec’s stethoscope was a single wooden tube. Later inventors added rubber tubes and two earpieces, making the stethoscope doctors wear around their necks today. When a doctor listens to your chest and says \"breathe in\", they are doing what Laennec did with his rolled-up paper."
    ]
  },
  {
    "id": "ether-day-1846",
    "title": "The Day Surgery Stopped Hurting",
    "chapter": "Medicine",
    "year": 1846,
    "when": "1846",
    "kids": [
      "Long ago, people were wide awake during operations. Ouch!",
      "A dentist named William Morton made a glass jar for a gas called ether.",
      "A patient breathed in the ether and fell into a deep sleep.",
      "The doctors operated, and he didn’t feel a thing!",
      "The surgeon told the crowd of doctors: “This is no trick!”",
      "The news crossed the ocean, and soon doctors everywhere used it.",
      "Today, people sleep through operations, and don’t feel any pain."
    ],
    "kidPictures": [
      [
        "File:BLW 19th Century Operating Table.jpg"
      ],
      [
        "File:Copy of Morton's inhaler, England, 1870-1920 Wellcome L0058159.jpg"
      ],
      [
        "File:Morton Ether 1846.jpg"
      ],
      [
        "File:Ether Day, or The First Operation with Ether by Robert C. Hinckley.jpg"
      ],
      [
        "File:Bulfinch Building at Massachusetts General Hospital, 2024.jpg"
      ],
      [
        "File:Snow's Chloroform Inhaler Wellcome L0018260.jpg"
      ],
      [
        "File:Inside the Ether Dome at Massachusetts General Hospital.jpg"
      ]
    ],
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
    "grown": [
      "Imagine needing an operation and being wide awake for it. Before 1846, that is how surgery worked. Patients were held down, and the best surgeons were the fastest ones, because every second hurt. Many people chose to stay sick rather than face the knife.",
      "A Boston dentist named William Morton had been experimenting with ether, a liquid whose vapor could make people unconscious. He made a glass flask with a mouthpiece to breathe it through, and asked to show it in front of the doctors at Massachusetts General Hospital.",
      "On October 16, 1846, in a round operating room under a high dome, a young man named Edward Gilbert Abbott waited to have a lump removed from his neck. Morton arrived late, still fixing his glass flask. Abbott breathed the ether vapor and drifted into a deep sleep.",
      "The surgeon, John Collins Warren, began to operate, and Abbott didn’t cry out or move. When he woke, he said he had felt hardly anything.",
      "Warren turned to the doctors packed into the seats and said, \"Gentlemen, this is no humbug,\" meaning it was no trick. Many in the room had seen other demonstrations fail before.",
      "News spread across the Atlantic within weeks. Soon surgeons everywhere were putting patients to sleep before operating, with ether and then another gas, chloroform. Queen Victoria herself was given chloroform when she had a baby, and after that, many more people accepted it.",
      "Today, anyone who needs an operation is given medicine so they sleep through it or feel nothing, and doctors who specialize in this are called anesthesiologists. The room where it happened is still at the hospital, and people call it the Ether Dome."
    ]
  },
  {
    "id": "semmelweis-handwashing-childbed-fever",
    "title": "Why Doctors Wash Their Hands",
    "chapter": "Medicine",
    "year": 1847,
    "when": "1847",
    "kids": [
      "In a big hospital in Vienna, many new mothers got sick.",
      "In one room, far more mothers got sick than in the other.",
      "Doctor Semmelweis checked everything: the beds, the food, even the priest’s bell!",
      "Then a doctor friend cut his finger while studying a dead body, and got the same fever.",
      "The doctors came straight from studying bodies. Germs were traveling on their hands!",
      "So he made every doctor wash their hands.",
      "After that, far fewer mothers got sick.",
      "Many doctors didn’t believe him. But today, doctors and nurses wash their hands all the time."
    ],
    "kidPictures": [
      [
        "File:Wiener AKH zur Zeit der Eroffnung im Jahre 1784.jpg"
      ],
      [
        "File:Hedon Road Maternity Hospital in Kingston upon Hull.jpg"
      ],
      [
        "File:Monument à la gloire de Semmelweis à BUDAPEST.jpg"
      ],
      [
        "File:The Anatomy Lecture Theatre (geograph 2615701).jpg"
      ],
      [
        "File:Methicillin-Resistant Staphylococcus Aureus (MRSA) Bacteria colorized scanning electron micrograph - 11.jpg"
      ],
      [
        "File:Washing hands with soap (1).jpg"
      ],
      [
        "File:Wilhelm Alexander Meyerheim Mother and baby in an interior.jpg"
      ],
      [
        "File:OldCharityHospitalSurgeonsLavatory1906.jpg"
      ]
    ],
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
    "grown": [
      "In the 1840s, the big hospital in Vienna had two rooms where mothers gave birth. In one, the babies were delivered by midwives. In the other, they were delivered by doctors and medical students.",
      "Strangely, in the doctors’ room, about one mother in ten caught a deadly fever after giving birth, far more than in the midwives’ room. Women begged not to be sent there.",
      "A young doctor named Ignaz Semmelweis was determined to find out why. He checked everything: the beds, the food, the way mothers lay when giving birth, even the priest who walked through the wards ringing a bell. Nothing explained it.",
      "Then, in 1847, a doctor friend of his cut his finger with a student’s knife while studying a body in the hospital’s autopsy room, and soon died of an illness that looked just like the mothers’ fever. Semmelweis had his clue.",
      "The doctors and students went straight from the autopsy room to the mothers, without washing. Something invisible was traveling on their hands. The midwives never went to the autopsy room.",
      "Semmelweis ordered every doctor and student to scrub their hands in a strong chlorine solution before touching a mother.",
      "Deaths in the doctors’ room fell sharply, to about the same as in the midwives’ room.",
      "Yet many doctors refused to believe him. Nobody had yet discovered germs, and some were insulted at the idea that their own hands were dirty. It took another twenty years, and the work of scientists like Louis Pasteur, before the world understood what Semmelweis had seen. That is why doctors and nurses wash their hands so carefully today."
    ]
  },
  {
    "id": "london-cholera-1854",
    "title": "The Water Pump That Made People Sick",
    "chapter": "Medicine",
    "year": 1854,
    "when": "1854",
    "kids": [
      "One summer in London, many people suddenly got very sick.",
      "Most doctors thought bad smells made people sick.",
      "Doctor John Snow thought the water from the street pumps was to blame.",
      "He asked every sick family where they got water. Almost all used one pump!",
      "Workers at the brewery next door didn’t get sick. They drank beer, not pump water!",
      "The town took the handle off the pump.",
      "Later, workers found dirty sewage leaking into the well, right next to the pump.",
      "Doctor Snow was right. Today, cities keep their water clean."
    ],
    "kidPictures": [
      [
        "File:Rookery St Giles.jpg"
      ],
      [
        "File:111418-25-History-Poverty-Victorian-England-London-768x989.jpg"
      ],
      [
        "File:Victorian Water Pump - Queen Square, WC1 - geograph.org.uk - 2356566.jpg"
      ],
      [
        "File:Snow-cholera-map-1.jpg"
      ],
      [
        "File:19th century brewery.jpg"
      ],
      [
        "File:John Snow memorial and pub.jpg"
      ],
      [
        "File:Sewage pipes under London, 19th century Wellcome L0000616.jpg"
      ],
      [
        "File:Providing clean, safe water (7179618715).jpg"
      ]
    ],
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
        "url": "https://upload.wikimedia.org/wikipedia/commons/2/27/Snow-cholera-map-1.jpg",
        "thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Snow-cholera-map-1.jpg/640px-Snow-cholera-map-1.jpg",
        "width": 2493,
        "height": 2352,
        "caption": "John Snow's spot map (drawn for his report after the outbreak): black bars stack up near the Broad Street pump.",
        "credit": "John Snow (1854), Public domain",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Snow-cholera-map-1.jpg"
      }
    ],
    "grown": [
      "At the end of August 1854, a terrible sickness called cholera swept through Soho, a crowded part of London. People who felt fine in the morning were dangerously ill by the afternoon, and within days hundreds of people living near Broad Street had died.",
      "Most doctors believed cholera spread through \"miasma\", the bad-smelling air that hung over dirty streets. London did smell terrible.",
      "A doctor named John Snow disagreed. Cholera attacked the stomach, not the lungs, so he thought people must be swallowing it, most likely in their water. Few homes had taps in those days. Families carried buckets to iron hand pumps on the street corners.",
      "Snow went door to door, asking where each sick family got its water, and marked each death on a map. Almost every trail led to one pump on Broad Street.",
      "Two puzzles nearly spoiled his idea. A brewery right next to the pump had about seventy workers, and none died: the brewery had its own well, and the workers mostly drank beer. And a widow living miles away died of cholera: she had once lived near Broad Street and liked its water so much that a cart brought her bottles of it every day. Both puzzles pointed back to the pump.",
      "On September 7, Snow showed his findings to the local officials, and the next day they took the handle off the pump. The outbreak was already fading, partly because so many people had fled.",
      "Later, workers dug down beside the well and found a leaking cesspit, a pit for toilet waste, just a few feet away. A baby in a house next door had fallen sick with cholera just before the outbreak began, and the waste had seeped into the drinking water.",
      "Snow’s careful detective work is one reason cities today keep sewage far away from drinking water, and clean their water before it reaches our taps. A copy of the Broad Street pump, without a handle, still stands in London."
    ]
  },
  {
    "id": "florence-nightingale-hospital-reform",
    "title": "The Nurse with the Lamp",
    "chapter": "Medicine",
    "year": 1854,
    "when": "1854",
    "kids": [
      "Soldiers were hurt and sick in a war far from home.",
      "They were sent to a big hospital, but it was so dirty that many got even sicker.",
      "Florence Nightingale and her nurses cleaned and cared for them, day and night.",
      "But the real danger was hidden under the hospital: broken drains.",
      "Workers fixed the drains and let in fresh air. Soon, far fewer soldiers died.",
      "Florence’s chart showed that dirt had killed more soldiers than battles.",
      "Since then, hospitals everywhere have worked hard to stay clean."
    ],
    "kidPictures": [
      [
        "File:The Crimean War 1854-1856 Q69792.jpg"
      ],
      [
        "File:'One of the wards in the hospital at Scutari'. Wellcome M0007724 - restoration, cropped.jpg"
      ],
      [
        "File:Florence Nightingale. Coloured lithograph. Wellcome V0006579.jpg"
      ],
      [
        "File:Sketch of the Barrack Hospital, Scutari Wellcome L0017911.jpg"
      ],
      [
        "File:New Barrack-Hospital at Scutari. Wellcome L0000970.jpg"
      ],
      [
        "File:Nightingale-mortality.jpg"
      ],
      [
        "File:\"Florence Nightingale\" ward, St. Thomas's Hospital Wellcome L0014151.jpg"
      ]
    ],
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
    "grown": [
      "In 1854, Britain was at war in Crimea, on the far side of the Black Sea. Wounded and sick soldiers were shipped across the sea to a huge army hospital at Scutari, in what is now Istanbul.",
      "They were sent there to get better. Instead, it was one of the most dangerous places they could be. Men lay in filthy uniforms, crawling with lice, often without blankets or proper food, and sicknesses spread from bed to bed. In the worst month of that winter, about four in every ten soldiers brought there died.",
      "Florence Nightingale arrived that November with thirty-eight nurses. The army doctors didn’t want them at first, but soon there were far too many patients to turn help away. The nurses scrubbed floors, set up a laundry and a kitchen, and bought shirts, blankets and food. At night Nightingale walked the long, dark corridors with a lamp, and the soldiers called her \"the Lady with the Lamp\".",
      "Even so, soldiers kept dying all that winter. The real killer was hidden in the building itself: it sat on top of broken, clogged sewers, and the smell filled the wards.",
      "In March 1855, a team of engineers sent by the government arrived. They flushed out the sewers, cleaned up the water supply, whitewashed the walls and opened up the wards to fresh air. Within a few months, deaths at the hospital fell to a small fraction of what they had been.",
      "After the war, Nightingale studied the army’s records with a statistician named William Farr. The numbers told a shocking story: far more soldiers had died from diseases spread by dirt than from wounds in battle. She turned the numbers into colorful circle diagrams so that anyone could see it at a glance, and used them to persuade the Queen and the government to change how army hospitals were built and run.",
      "She also founded a school to train nurses, and nursing became a respected profession. Her rules sound simple now: fresh air, clean water, working drains, cleanliness and light. In her time they saved thousands of lives, and hospitals still follow them today."
    ]
  },
  {
    "id": "pasteur-swan-neck-flasks",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Leave soup out for a few days, and it gets full of germs.",
      "Long ago, people thought germs just popped up out of nothing.",
      "Long ago, a doctor covered meat with cloth. Flies couldn’t get in, and no maggots grew!",
      "Louis Pasteur boiled some broth in flasks with long, bendy necks.",
      "Germs from the air got stuck in the bend, and the broth stayed clear!",
      "When he broke the neck, germs got in, and the broth went cloudy.",
      "So germs come from other germs. That’s why we keep food covered and clean!",
      "Some of his flasks are still clear today, more than 150 years later!"
    ],
    "kidPictures": [
      [
        "File:02026 Tomato soup with Italian pasta on a bone broth base.jpg"
      ],
      [
        "File:Воздух. Колонии бактерий.tif"
      ],
      [
        "File:Esperimento abiogenesi.jpg"
      ],
      [
        "File:Swan neck Flask replica in the Museum Meiji Mura.png"
      ],
      [
        "File:Swan-necked flask used by Pasteur. Wellcome M0012521.jpg"
      ],
      [
        "File:Albert Edelfelt - Louis Pasteur - 1885.jpg"
      ],
      [
        "File:Glass Milk Bottles.tif"
      ],
      [
        "File:Glass flask used by Louis Pasteur, 1860s. (9660573541).jpg"
      ]
    ],
    "title": "Where Do Germs Come From?",
    "chapter": "Medicine",
    "year": 1859,
    "when": "1859–1862",
    "sources": [
      {
        "title": "Swan neck flask",
        "url": "https://en.wikipedia.org/wiki/Swan_neck_flask"
      },
      {
        "title": "Spontaneous generation",
        "url": "https://en.wikipedia.org/wiki/Spontaneous_generation"
      }
    ],
    "grown": [
      "Leave a bowl of soup out for a few days, and it goes cloudy and smelly. Under a microscope, it is full of tiny living things: germs.",
      "For a long time, many people believed that germs, and even maggots, mice and frogs, could appear by themselves out of things like rotting food or mud. This idea was called spontaneous generation.",
      "Some scientists doubted it. In 1668 an Italian doctor, Francesco Redi, put meat in jars. Some he left open; some he covered with fine cloth. Flies landed on the open meat, and maggots appeared. On the covered meat, there were none: maggots hatch from flies’ eggs. But tiny germs were harder. Did they come from the air, or from nothing? Scientists argued for two hundred years.",
      "Louis Pasteur, a French chemist, decided to settle it. He knew that heating a liquid kills the germs in it. So he boiled broth in glass flasks. But first he heated their long necks in a flame and bent them into an S shape, like the neck of a swan. Air could still get in and out freely.",
      "But dust and germs floating in the air got stuck in the low bend of the neck, and never reached the broth. He waited. Days passed, then weeks. The broth stayed perfectly clear.",
      "When he snapped off the neck of a flask, or tipped it so the broth touched the dusty bend, it soon turned cloudy, full of germs. The germs had not appeared from nothing. They came from other germs, carried in the air and dust.",
      "Knowing that germs come from other germs changed everything. It explains why we cover food and keep it cold, why doctors clean their tools and wash their hands, and why milk is heated to kill germs, a process named after Pasteur: pasteurization.",
      "In 1864, Pasteur showed his results to a crowd at the Sorbonne in Paris. \"Never will the doctrine of spontaneous generation recover from the mortal blow of this simple experiment,\" he declared. Some of his flasks are kept in a museum at the Pasteur Institute in Paris, and the broth inside is said to be clear still."
    ]
  },
  {
    "id": "pasteur-rabies-joseph-meister-1885",
    "title": "Saving a Boy from Rabies",
    "chapter": "Medicine",
    "year": 1885,
    "when": "1885",
    "kids": [
      "A boy named Joseph was bitten by a sick dog.",
      "The dog had rabies, a very dangerous sickness.",
      "Louis Pasteur had a medicine he had tested on dogs.",
      "He had never tried it on a person before.",
      "Joseph got thirteen shots of weakened germs in ten days, to teach his body to fight rabies.",
      "Joseph never got rabies! Soon people came from all over the world for the medicine.",
      "When Joseph grew up, he worked right here!"
    ],
    "kidPictures": [
      [
        "File:India, Company School, 19th century - Dog - 2005.74 - Cleveland Museum of Art.jpg"
      ],
      [
        "File:Colorized transmission electron micrograph of rabies virus particles (green) image captured at the NIAID Integrated Research Facility in Fort Detrick, Maryland - 2.jpg"
      ],
      [
        "File:Albert Edelfelt - Louis Pasteur - 1885.jpg"
      ],
      [
        "File:Louis Pasteur and his rabies patients. Wood engraving, 1886. Wellcome V0016522.jpg"
      ],
      [
        "File:Alexander Wood's Hypodermic syringe, 19th century Wellcome S0004181.jpg"
      ],
      [
        "File:Institut Pasteur médaille Roty.jpg"
      ],
      [
        "File:Institut Pasteur, Paris 28 November 2016.jpg"
      ]
    ],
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
      "Pasteur Institute",
      "Rabies vaccine"
    ],
    "grown": [
      "On July 6, 1885, a mother arrived at Louis Pasteur’s laboratory in Paris with her nine-year-old son, Joseph Meister. Two days earlier, a dog had knocked Joseph down and bitten him many times.",
      "The dog had rabies, a disease spread by bites from infected animals. Once someone showed signs of rabies, it was almost always fatal. There was no cure.",
      "Pasteur, a French scientist, had shown that many diseases are caused by germs, and had learned how to make vaccines by weakening germs. He had been working on one for rabies, made from the dried spinal cords of rabbits that had been given rabies, and it had protected dogs.",
      "But it had never been given to a human. Pasteur was a chemist, not a doctor, and he knew what could happen if it failed. After talking with two doctors, who thought Joseph would surely die otherwise, he decided to try.",
      "The doctors gave Joseph thirteen injections over ten days, starting with the weakest and ending with the strongest. Rabies grows slowly after a bite, so the vaccine had time to teach Joseph’s body to fight it.",
      "Joseph never developed rabies, and went home to his family. News of the treatment spread quickly. People bitten by rabid animals soon arrived from around the world, including a group of Russians bitten by a rabid wolf, and money was raised to build the Pasteur Institute in Paris.",
      "When Joseph grew up, he went to work at the Pasteur Institute as its caretaker, for most of his life. The institute still makes vaccines and studies diseases today."
    ]
  },
  {
    "id": "ronald-ross-mosquitoes-malaria",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, a sickness called malaria gave people terrible fevers.",
      "People thought it came from bad, smelly air. “Mal aria” means “bad air.”",
      "Then a doctor saw tiny germs inside the blood of sick people. But how did they spread?",
      "Doctor Ronald Ross thought mosquitoes might spread it.",
      "For two years, he looked inside mosquitoes with a microscope, and found nothing.",
      "Then, inside a different kind of mosquito, he found the malaria germs!",
      "The germs travel to the mosquito’s mouth, ready for its next bite.",
      "Now people sleep under nets to keep mosquitoes away."
    ],
    "kidPictures": [
      [
        "File:Болотные Кипарисы.jpg"
      ],
      [
        "File:(1)Asgard Swamp 107 morning mist B&W.jpg"
      ],
      [
        "File:Malaria parasites in blood smear.jpg"
      ],
      [
        "File:Mosquito 2007-2.jpg"
      ],
      [
        "File:Man with microscope in lab.jpg"
      ],
      [
        "File:Anopheles gambiae mosquito feeding 1354.p lores.jpg"
      ],
      [
        "File:Proboscis Penetration.jpg"
      ],
      [
        "File:Children under mosquito net (26483462482).jpg"
      ]
    ],
    "title": "The Mosquito Mystery",
    "chapter": "Medicine",
    "year": 1897,
    "when": "1897",
    "sources": [
      {
        "title": "Ronald Ross",
        "url": "https://en.wikipedia.org/wiki/Ronald_Ross"
      },
      {
        "title": "Malaria",
        "url": "https://en.wikipedia.org/wiki/Malaria"
      }
    ],
    "grown": [
      "Malaria is a sickness that causes terrible fevers and chills. For thousands of years it was one of the deadliest diseases in the world, especially in hot, swampy places.",
      "People thought it came from bad, smelly air rising from swamps. Its name even comes from the Italian \"mala aria\", which means \"bad air\".",
      "In 1880, a French army doctor in Algeria, Alphonse Laveran, looked at the blood of sick soldiers under a microscope and saw tiny living parasites inside their blood cells. That was the cause. But how did the parasites get from one person to another? A Scottish doctor named Patrick Manson had a guess: mosquitoes.",
      "Ronald Ross was a British army doctor working in India. He had wanted to be a writer and poet, but his father made him study medicine. Manson told him about the mosquito idea, and Ross set out to prove it.",
      "It was slow, frustrating work. In the heat, he caught mosquitoes, let them bite patients with malaria, and then cut the tiny mosquitoes open, one by one, to search their insides under his microscope. Sweat dripped onto his microscope, and mosquitoes bit him while he worked. For two years he found nothing. He had been studying the wrong kind of mosquito.",
      "Then he tried a different kind, which he called \"dapple-winged\", now called Anopheles. On August 20, 1897, he looked into the stomach of one of these mosquitoes, several days after it had bitten a patient, and found the malaria parasite growing there. That night he wrote a poem about it. August 20 is still celebrated as World Mosquito Day.",
      "The next year, studying malaria in birds, Ross traced the parasite’s whole journey: into a mosquito with a bite, growing in its stomach, then moving to its mouth, ready to be passed on with the next bite. In 1902 he won the Nobel Prize.",
      "Knowing that mosquitoes spread malaria meant people could fight back: draining the puddles where mosquitoes breed, putting screens on windows, and sleeping under mosquito nets. Malaria has been wiped out in many countries, and new vaccines are helping children in Africa, where it is still common."
    ]
  },
  {
    "id": "discovery-of-insulin-1921-1922",
    "title": "A Medicine Called Insulin",
    "chapter": "Medicine",
    "year": 1921,
    "when": "1921–1922",
    "kids": [
      "Some children had a sickness called diabetes. Their bodies couldn’t use the sugar in their food.",
      "Doctors could only give them a tiny bit of food, so they got very thin.",
      "Then doctors in Toronto made a new medicine called insulin.",
      "A very sick five-year-old named Teddy took the train to Toronto to get it.",
      "Insulin worked! Teddy could eat real meals again and grew strong.",
      "A year later, he wrote: I can climb a tree!",
      "Today, insulin helps millions of people."
    ],
    "kidPictures": [
      [
        "File:Blausen 0301 Diabetes GlucoseMonitoring.png"
      ],
      [
        "File:Empty plate with fork.jpg"
      ],
      [
        "File:InsulinMultimediaExhibit.jpg"
      ],
      [
        "File:Steam locomotive hauling a passenger train ATLIB 340453.png"
      ],
      [
        "File:NCI Visuals Food Meal Dinner.jpg"
      ],
      [
        "File:Muchachos trepando a un árbol.jpg"
      ],
      [
        "File:Inzulínová pera.jpg"
      ]
    ],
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
    "grown": [
      "A hundred years ago, a child who got the most serious kind of diabetes had little hope. Their body had stopped making insulin, which lets us use the sugar in our food. Without it, the sugar built up in the blood while the body slowly starved.",
      "The only treatment was a diet with barely any food, which bought a little time but left children terribly thin and weak.",
      "In 1921, in Toronto, a young surgeon named Frederick Banting and a student named Charles Best set out to collect insulin from the pancreas of animals, working in the laboratory of Professor John Macleod. A chemist named James Collip joined the team to make the extract pure enough to use. In January 1922, fourteen-year-old Leonard Thompson, who weighed only 65 pounds, became the first person treated. With a purer second dose twelve days later, his blood sugar fell almost to normal and he began to recover. News spread fast, and desperate families wrote to Toronto.",
      "One was the family of Teddy Ryder, from New Jersey. Teddy was five. He had been on a near-starvation diet for more than a year, weighed only 26 pounds, and could barely walk. Banting replied that there wasn’t enough insulin yet, and asked them to come in September. Teddy’s uncle, a doctor, wrote back: \"He won’t be alive in September.\" So Teddy and his mother took the train to Toronto.",
      "On July 10, 1922, Teddy had his first injection of insulin. He could eat real meals again. By the autumn he was strong enough to go home.",
      "The next year he sent Banting a letter: \"I am a fat boy now and I feel fine. I can climb a tree.\" Teddy lived with diabetes for more than seventy years.",
      "The discoverers sold their patent rights to the University of Toronto for one dollar each, so that insulin could be made for everyone who needed it. Millions of people with diabetes use it today, often with small pens instead of syringes."
    ]
  },
  {
    "id": "nome-serum-run-1925",
    "title": "The Dog Sled Race to Save the Children",
    "chapter": "Medicine",
    "year": 1925,
    "when": "1925",
    "kids": [
      "In a snowy town in Alaska, children were getting sick.",
      "The medicine was far away, and planes couldn’t fly in the storm.",
      "A train took the medicine part of the way. That still left 674 miles of snow!",
      "So twenty dog sled teams raced it across the snow, passing it from team to team.",
      "A dog named Togo led his team across cracking sea ice, the longest, hardest part.",
      "In a blizzard, a dog named Balto led the last team into town.",
      "In less than six days, the medicine arrived, and the children were saved!",
      "Balto got a statue in New York. Today, Togo has one too!"
    ],
    "kidPictures": [
      [
        "File:Front St in winter, Nome, Alaska, ca 1901 (HEGG 478).jpeg"
      ],
      [
        "File:Streets of Nome after winter storm, Nome, Alaska, circa 1909 (AL+CA 5824).jpg"
      ],
      [
        "File:NENANA DEPOT.jpg"
      ],
      [
        "File:Dog sled team in the snow, Alaska, between 1914 and 1924 (AL+CA 2661).jpg"
      ],
      [
        "File:20130606-Leonhard-Seppala-Statyn - Leonhard-&-Constance.jpg"
      ],
      [
        "File:Balto 1925.jpg"
      ],
      [
        "File:Diphtheria antitoxin 1925 (cropped).jpg"
      ],
      [
        "File:Balto (4688256007).jpg"
      ]
    ],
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
      "Balto",
      "1925 serum run to Nome"
    ],
    "grown": [
      "In January 1925, a doctor in Nome, a small town on the frozen coast of Alaska, realized that a dangerous throat sickness called diphtheria was spreading among the children. There was a medicine that could stop it, but the town’s supply was old and almost gone.",
      "The nearest medicine was in Anchorage, about a thousand miles away. The sea was frozen, so no ship could reach Nome, and in the bitter winter storms the few small planes of the time could not fly safely.",
      "The medicine went by train as far as the tracks went, to a town called Nenana. That still left 674 miles of snow and ice to Nome, along an old mail trail.",
      "So the people of Alaska organized a relay of dog sleds. Twenty mushers and about 150 dogs passed the package from team to team, day and night, in temperatures far below freezing. The mushers wrapped it in fur to keep it from freezing.",
      "The longest and most dangerous stretch was run by Leonhard Seppala and his lead dog, Togo, who was twelve years old. They crossed miles of frozen sea, where the ice could break apart in the wind and carry them out to sea.",
      "The last team was driven by Gunnar Kaasen, with a dog named Balto in front. In a blizzard so thick that Kaasen could hardly see his own dogs, Balto kept to the trail, and on February 2 the team pulled into Nome.",
      "The whole journey took less than six days; mail usually took about twenty-five. The medicine stopped the outbreak. Newspapers all over the world followed the race.",
      "A statue of Balto was put up in Central Park in New York that same year, and it still stands there; children climb on it. Many mushers felt Togo deserved more of the credit, and today there is a statue of Togo in New York too. The Iditarod sled dog race still follows part of the old trail."
    ]
  },
  {
    "id": "penicillin-fleming-and-oxford",
    "title": "The Mold That Kills Germs",
    "chapter": "Medicine",
    "year": 1928,
    "when": "1928",
    "kids": [
      "Alexander Fleming came back from holiday to a messy lab.",
      "Fuzzy mold had grown on one of his dishes.",
      "Around the mold, the germs had disappeared!",
      "The mold made a germ-killer called penicillin. But it was very hard to collect.",
      "Years later, a team in Oxford grew the mold in bedpans and milk cans!",
      "The best mold for making lots of it came from a moldy melon at a market!",
      "Then factories learned to make lots of it.",
      "Penicillin has saved millions of lives."
    ],
    "kidPictures": [
      [
        "File:YPD petri dishes.jpg"
      ],
      [
        "File:Penicillium sp. Bytom.jpg"
      ],
      [
        "File:Growth inhibition zone of Aspergillus.jpg"
      ],
      [
        "File:Penicillin Past, Present and Future- the Development and Production of Penicillin, England, 1943 D16959.jpg"
      ],
      [
        "File:Old Milk Churns.jpg"
      ],
      [
        "File:Cantaloupe cut and whole.jpg"
      ],
      [
        "File:A Penicillin Factory, Girls filling bottles (1945) (Art.IWM ART LD 5020).jpg"
      ],
      [
        "File:Penicillin poster 5.40.tif"
      ]
    ],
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
    "grown": [
      "In September 1928, a scientist in London named Alexander Fleming came back from a holiday and began sorting through a pile of glass dishes he had left in his lab. He had been growing bacteria in them, the kind that cause infections.",
      "On one dish, a blob of greenish mold had grown. A mold spore had probably floated in from a lab downstairs.",
      "All around the mold, the bacteria had vanished. Fleming realized the mold was making something that killed bacteria.",
      "He called it penicillin. But it was very hard to collect in any useful amount, and it didn’t last long, so for years it was mostly a curiosity.",
      "Ten years later, a team at Oxford University led by Howard Florey and Ernst Chain took up the puzzle again. With the Second World War under way, they had little money, so they improvised, growing mold in bedpans, milk churns and bathtubs. In 1941 they treated their first patient, a policeman with a badly infected scratch. He began to recover, but they ran out of penicillin, and sadly he did not survive.",
      "They needed far more. Scientists in the United States searched for a mold that made more penicillin, and asked people to bring in moldy food. One of the best came from a moldy cantaloupe melon bought at a market in Illinois. Most penicillin today comes from the descendants of that mold.",
      "Factories began making it in huge tanks, and by 1944 there was enough to treat soldiers wounded in battle.",
      "Penicillin became the first antibiotic made in large amounts. Before it, a scratch or a sore throat could kill. Medicines like it have saved many millions of lives. But germs can learn to resist antibiotics, so doctors say to use them only when needed, and finish the whole course."
    ]
  },
  {
    "id": "polio-vaccine-salk-1954",
    "title": "Stopping Polio",
    "chapter": "Medicine",
    "year": 1954,
    "when": "1954",
    "kids": [
      "Every summer, parents worried about a sickness called polio.",
      "Polio could make it hard for children to walk, or even breathe.",
      "Jonas Salk made a vaccine, and children lined up to test it.",
      "In 1955, the news came: the vaccine worked!",
      "He didn’t sell it for money. “Could you patent the sun?” he asked.",
      "Later, another polio vaccine came as drops, on a lump of sugar!",
      "Today, polio is almost gone from the world."
    ],
    "kidPictures": [
      [
        "File:Ahvenisto open air swimming pool 1955 (JOKAUAS6C-83).tif"
      ],
      [
        "File:Iron Lung (PSF).png"
      ],
      [
        "File:NFB Photostory 003 - Canada Will Start Trials of Polio Vaccine April 18.jpg"
      ],
      [
        "File:Salk headlines.jpg"
      ],
      [
        "File:Solar Orbiter’s widest high-res view of the Sun ESA508430.jpg"
      ],
      [
        "File:Bundesarchiv B 145 Bild-F025952-0015, Bonn, Gesundheitsamt, Schutzimpfung.jpg"
      ],
      [
        "File:Polio Vaccination Campaign - Pakistan (16435085363).jpg"
      ]
    ],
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
    "grown": [
      "In the 1940s and early 1950s, summer was a worrying time for American parents. That was when polio spread. Swimming pools and summer camps closed, and families kept children at home.",
      "Polio could paralyze children’s legs, or even the muscles they used to breathe. Some children had to live inside big machines called iron lungs, which breathed for them.",
      "A scientist named Jonas Salk, working in Pittsburgh, made a vaccine using polio germs that had been killed with a chemical. A vaccine has to be tested carefully before it is given to everyone, so in 1954 the country held one of the biggest medical tests in history. About 1.8 million schoolchildren took part. They were called Polio Pioneers, and many got a little badge.",
      "On April 12, 1955, scientists announced the results: the vaccine was safe and it worked. Church bells rang, and newspapers printed the news in giant letters.",
      "When a television reporter asked Salk who owned the patent, he answered that it belonged to the people. \"Could you patent the sun?\" he asked.",
      "A few years later, another scientist, Albert Sabin, made a polio vaccine that could be swallowed instead of injected, as drops, often given on a sugar cube. It was cheap and easy to give, which helped vaccinate children all over the world.",
      "Health workers have carried polio vaccines to almost every village on Earth, and polio has disappeared from almost every country. Only a few places still have cases."
    ]
  },
  {
    "id": "archimedes-crown-buoyancy",
    "title": "The King's Golden Crown",
    "chapter": "Physics and Chemistry",
    "year": -250,
    "when": "About 250 BC",
    "kids": [
      "A king gave a goldsmith a lump of gold, to make a golden crown.",
      "He worried: had the goldsmith kept some gold, and mixed in cheaper silver?",
      "The crown weighed exactly as much as the gold. So how could anyone tell?",
      "He asked a clever man named Archimedes to find out.",
      "Gold is very heavy. Silver the same size weighs only about half as much!",
      "So silver would make the crown a bit bigger. But how do you measure a twisty crown?",
      "Climbing into a full bath, Archimedes saw water spill over the sides.",
      "“Eureka!” he shouted. “I found it!” Anything in water pushes out its own size in water.",
      "The crown spilled more water than gold just as heavy. It was too big. Silver was hidden inside!",
      "Archimedes also found that water pushes up on things. That’s how a giant steel ship floats!"
    ],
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
      "Archimedes"
    ],
    "kidPictures": [
      [
        "File:Ancient Greek gold wreath at the Benaki Museum 03.jpg"
      ],
      [
        "File:Gold-silver-quartz mass (17035579292).jpg"
      ],
      [
        "File:Bronze Balance Scale (27683996893).jpg"
      ],
      [
        "File:Domenico-Fetti Archimedes 1620.jpg"
      ],
      [
        "File:Silver and gold ingots.JPG"
      ],
      [
        "File:Golden chaplet of Macedonian tombs replica.jpg"
      ],
      [
        "File:Fotothek df tg 0001216 Mechanik ^ Kraft ^ Auftrieb ^ Gewicht.jpg"
      ],
      [
        "File:Eurêka - Archimède.jpg"
      ],
      [
        "File:Archimedes water balance.gif"
      ],
      [
        "File:MSC HARMONY III (container ship, 2006) in Port Koper (SIKOP, 2024).jpg"
      ]
    ],
    "grown": [
      "More than 2,200 years ago, King Hiero of Syracuse, a Greek city on the island of Sicily, weighed out a lump of pure gold and gave it to a goldsmith to make a golden crown, a wreath of leaves to offer to the gods.",
      "When the crown came back, it was beautiful. But the king heard a rumor: maybe the goldsmith had kept some of the gold for himself, and mixed in cheaper silver to make up the difference.",
      "The king weighed the crown on a balance. It weighed exactly the same as the gold he had handed over, so weighing alone couldn’t tell. And he didn’t want to melt down or scratch a crown made for the gods to find out.",
      "The king asked the cleverest man in the city, Archimedes, a mathematician and inventor, to solve the puzzle without harming the crown.",
      "Archimedes knew that every material has its own heaviness for its size. Today we call this density. Gold is very dense: a cube of gold weighs almost twice as much as a cube of silver the same size. Put the other way around, if you have a piece of gold and a piece of silver that weigh the same, the silver piece is almost twice as big.",
      "So if the goldsmith had swapped some gold for an equal weight of silver, the crown would weigh the same, but it would take up a bit more room. If Archimedes could measure exactly how much room the crown took up, its volume, he could compare it with a lump of pure gold of the same weight. A cube is easy to measure with a ruler. But a crown is twisty and full of thin leaves.",
      "The famous story, written down by a Roman author named Vitruvius about two hundred years later, says that Archimedes was puzzling over this as he climbed into a full bath. As he sank in, water spilled over the sides. The more of his body went into the water, the more spilled out.",
      "Suddenly he saw the answer. Anything you put into water pushes some water out of the way, exactly as much as its own volume. That works for any shape, however twisty. According to the story, he was so excited that he jumped out of the bath and ran home through the streets without his clothes, shouting \"Eureka!\", Greek for \"I have found it!\"",
      "Vitruvius says Archimedes filled a bowl to the brim, lowered in the crown, and measured how much water spilled out. Then he filled it again, and did the same with a lump of pure gold that weighed exactly as much as the crown. The crown pushed out more water than the gold. It was bigger, so it had to contain something lighter than gold: the goldsmith had cheated. Historians aren’t sure this exactly happened. The difference would be small: for a crown of about a kilogram with a quarter of the gold swapped for silver, it would be only a couple of spoonfuls of water. Centuries later, Galileo suggested Archimedes may have used a cleverer way: hang the crown and a lump of pure gold from the two ends of a balance, and lower both into water. Water pushes up harder on the bigger one, so the crown’s side would rise.",
      "That upward push is a real discovery of Archimedes, written in his own book, On Floating Bodies. Water pushes up on anything in it, as hard as the weight of the water it pushes aside. A thing floats if it can push aside its own weight of water before it sinks. That is why a giant steel ship can float: its hollow shape pushes aside a huge amount of water. You feel the same push when you float in a pool."
    ]
  },
  {
    "id": "galileo-falling-objects-apollo-15",
    "title": "The Hammer and the Feather",
    "chapter": "Physics and Chemistry",
    "year": 1590,
    "when": "1590s and 1971",
    "kids": [
      "Long ago, people thought heavy things fall faster than light things.",
      "Galileo said: everything falls the same, if air doesn’t get in the way.",
      "He rolled balls down long ramps to test it.",
      "A story says he dropped balls from the Leaning Tower of Pisa.",
      "In 1971, an astronaut dropped a hammer and a feather on the Moon, where there is no air.",
      "They landed at exactly the same time!",
      "Try it! Drop a book and a paper. Then put the paper on the book, and drop them together!"
    ],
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
    "kidPictures": [
      [
        "File:Aristotle Altemps Inv8575.jpg"
      ],
      [
        "File:Justus Sustermans - Portrait of Galileo Galilei (Uffizi).jpg"
      ],
      [
        "File:Piano inclinato, Museo Galileo, Florence, Inv. 104, 224108.jpg"
      ],
      [
        "File:The Leaning Tower of Pisa SB.jpeg"
      ],
      [
        "File:Apollo 15 F&H.jpg"
      ],
      [
        "File:A single white feather closeup.jpg"
      ],
      [
        "File:Falling Paper Pieces.jpg"
      ]
    ],
    "grown": [
      "Drop a stone and a feather, and the stone hits the ground first. For about two thousand years, people believed the great Greek thinker Aristotle, who taught that heavy things fall faster than light things, and that something twice as heavy falls twice as fast. It seemed obvious.",
      "In the late 1500s, a young Italian professor named Galileo Galilei wasn’t so sure. He came up with a clever puzzle. Tie a heavy ball to a light ball. If light things fall slowly, the light ball should hold the heavy one back. But the pair together is heavier, so it should fall faster. It can’t do both. Galileo decided that, apart from the push of the air, everything must fall at the same speed.",
      "Falling things are too fast to time by eye, so he slowed them down by rolling balls down long, smooth ramps, and timed them with water clocks, weighing how much water dripped out.",
      "A famous story, told by one of his students, says he also dropped balls of different weights from the top of the Leaning Tower of Pisa. Nobody knows if that really happened, but his ramp experiments did. A feather still falls slowly, because air pushes against it. To prove Galileo right completely, you would need a place with no air at all.",
      "In 1971, astronaut David Scott stood on the Moon during the Apollo 15 mission. There is no air on the Moon. In front of the TV camera, he held up a geology hammer in one hand and a falcon feather in the other, and let go.",
      "They fell side by side and hit the dusty ground at the same moment. \"Mr. Galileo was correct,\" he said.",
      "You can try a version at home. Drop a book and a flat sheet of paper side by side, and the book wins. Then put the paper on top of the book and drop them together. With the book blocking the air, the paper falls just as fast. Crumple the paper into a ball, and it falls almost as fast on its own."
    ]
  },
  {
    "id": "magdeburg-hemispheres-1650s",
    "title": "The Bowls the Horses Couldn’t Pull Apart",
    "chapter": "Physics and Chemistry",
    "year": 1650,
    "when": "1650",
    "kids": [
      "We live at the bottom of an ocean of air, but we don’t feel it pushing.",
      "Otto von Guericke built a pump that sucked the air out of things.",
      "He put two metal bowls together and pumped out the air inside.",
      "Then teams of horses tried to pull the bowls apart.",
      "They couldn’t! The air outside was pressing the bowls together.",
      "When he let the air back in, the bowls came apart easily.",
      "A suction cup sticks the same way: the air pushes it against the wall!"
    ],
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
    "kidPictures": [
      [
        "File:Top of Atmosphere.jpg"
      ],
      [
        "File:VGuericke1stAirPump.jpg"
      ],
      [
        "File:Magdeburg Hemispheres.jpg"
      ],
      [
        "File:Teams of horses trying unsuccessfully to pull apart vacuum-filled copper spheres, also depicted in detail above, in Magdeburg demonstration for Emperor Ferdinand III LCCN92518531.tif"
      ],
      [
        "File:Pranishnikoff Flammarion Experience des hemispheres de Magdeburg.jpg"
      ],
      [
        "File:Magdeburg hemispheres small.png"
      ],
      [
        "File:Suction Cup Arrow Stuck to Window.jpg"
      ]
    ],
    "grown": [
      "We walk around inside air all day without feeling it, so it’s easy to forget that air is real stuff, with real weight. Above us is a layer of air many kilometers thick, pressing down on everything. We don’t feel it because it pushes on us from every side, and from inside us too.",
      "In the 1650s, a German inventor named Otto von Guericke, who was also the mayor of the city of Magdeburg, built a machine to pump the air out of a container, leaving a space with almost no air inside: a vacuum. Many people at the time thought a vacuum was impossible.",
      "To show what it meant, he made two large hollow copper bowls that fitted together into a ball, with a greased leather ring between them to seal it. Then he used his pump to suck the air out from inside. Nothing held the two bowls together: no glue, no bolts, no locks.",
      "In 1654, in front of the emperor and his court, teams of horses were hitched to rings on each bowl, and whipped to pull in opposite directions.",
      "The horses strained and pulled, and the bowls stayed locked tight. Outside the ball, the air was pressing inward on every bit of its surface, while there was almost no air inside to push back. The force was like the weight of a car or two.",
      "Then von Guericke opened a little valve and let the air rush back inside. Now the air pushed equally from inside and out, and the two halves came apart in his hands. He had proved that the invisible air around us presses with tremendous force.",
      "You can see the same thing with a suction cup. When you press it flat, you squeeze the air out from underneath. Then the air outside pushes it against the wall and holds it there. Drinking through a straw works the same way: you suck out the air in the straw, and the air pushing on your drink pushes it up into your mouth."
    ]
  },
  {
    "id": "newton-gravity-apple-and-moon",
    "title": "Gravity",
    "chapter": "Physics and Chemistry",
    "year": 1666,
    "when": "1666",
    "kids": [
      "A sickness closed Isaac Newton’s school, so he went home to the family farm.",
      "He saw an apple fall and wondered: what pulls it down?",
      "Does the same pull reach all the way up to the Moon?",
      "Imagine a cannon on a giant mountain, firing faster and faster.",
      "Fire fast enough, and the ball falls all the way around the Earth!",
      "The Moon is falling around the Earth too. That’s gravity!",
      "Twenty years later, Newton wrote it all down in a famous book.",
      "Today, satellites and the space station fall around the Earth, just like Newton’s cannonball!"
    ],
    "connectsTo": [
      "copernicus-tycho-and-kepler",
      "halleys-comet-prediction"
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
    "kidPictures": [
      [
        "File:Woolsthorpe Manor - west facade.jpg"
      ],
      [
        "File:Newtons apple tree at Woolsthorpe Manor.jpg"
      ],
      [
        "File:Full Moon Luc Viatour.jpg"
      ],
      [
        "File:Newtonsmountainv=5000.gif"
      ],
      [
        "File:Newtonsmountainv=7300.gif"
      ],
      [
        "File:NASA-Apollo8-Dec24-Earthrise.jpg"
      ],
      [
        "File:Newton's Annotated copy of his Principia Mathematica.jpg"
      ],
      [
        "File:STS-134 International Space Station after undocking.jpg"
      ]
    ],
    "grown": [
      "In 1665, a terrible plague swept through England, and Cambridge University closed its doors. A young student named Isaac Newton went home to his family’s farmhouse at Woolsthorpe, in the countryside. With no teachers and no lectures, he spent the next year and a half thinking, and it turned into one of the most extraordinary times of discovery in history.",
      "Many years later, Newton told a friend how one idea started. He was sitting in the garden when an apple fell from a tree. Why, he wondered, does an apple always fall straight down, toward the center of the Earth? Something must be pulling it.",
      "And then the bigger question: how far up does that pull reach? To the top of the tree? To the clouds? All the way to the Moon? And if it does, why doesn’t the Moon fall down?",
      "Here is the clever part. Imagine a cannon on top of an impossibly tall mountain, above the air, firing a cannonball sideways. The ball curves down and lands some distance away. Fire it faster, and it lands farther away.",
      "Fire it fast enough, and the ground curves away beneath it as fast as it falls, so it never lands at all. It keeps falling all the way around the Earth. That is an orbit.",
      "Newton realized the Moon is doing exactly that. It is falling toward the Earth all the time, pulled by the same force that pulls the apple, but it is moving sideways so fast that it keeps missing. He worked out that the pull gets weaker with distance in a precise way, and that the numbers for the apple and the Moon fitted together.",
      "He kept most of this to himself for twenty years. Then the astronomer Edmond Halley persuaded him to write it all down, and in 1687 Newton published a book explaining that one law of gravity rules falling apples, the Moon, the planets and comets alike.",
      "Today, the space station and thousands of satellites circle the Earth exactly as Newton’s cannonball does: about 28,000 kilometers an hour, always falling, always missing. Astronauts float inside because they are falling along with the station."
    ]
  },
  {
    "id": "newton-prism-rainbow",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "People used to think sunlight was plain white light.",
      "Isaac Newton made a tiny hole in his window, to let in a beam of sunlight.",
      "He held up a glass prism, and a rainbow appeared on the wall!",
      "He let just the red light through to a second prism. It stayed red!",
      "So all the colors were hidden inside white light all along!",
      "Red, orange, yellow, green, blue, indigo, violet!",
      "Raindrops do the same thing. That’s how rainbows are made!"
    ],
    "kidPictures": [
      [
        "File:Sunlight in an old workshop.jpg"
      ],
      [
        "File:Camera obscura.png"
      ],
      [
        "File:Prism flat rainbow (cropped).jpg"
      ],
      [
        "File:Newton's Experimentum Crucis (Grusche 2015).jpg"
      ],
      [
        "File:Light dispersion conceptual waves.gif"
      ],
      [
        "File:Visible Light Spectrum and RGB Color Wheel.png"
      ],
      [
        "File:WhereRainbowRises.jpg"
      ]
    ],
    "title": "The Rainbow Hidden in Light",
    "chapter": "Physics and Chemistry",
    "year": 1666,
    "when": "1666",
    "sources": [
      {
        "title": "Opticks",
        "url": "https://en.wikipedia.org/wiki/Opticks"
      },
      {
        "title": "Isaac Newton's prism experiments",
        "url": "https://en.wikipedia.org/wiki/Isaac_Newton's_prism_experiments"
      }
    ],
    "grown": [
      "For thousands of years, people wondered about rainbows. When glass was cut into a triangle-shaped block, called a prism, sunlight shining through it made rainbow colors too. Most thinkers believed that sunlight was pure and white, and that the glass somehow added the colors, or stained the light, like a colored window.",
      "Isaac Newton was a young student at Cambridge, in England. In 1665, a plague closed the university, and he went home to his family’s farm. He had bought a glass prism at a country fair. He darkened his room and made a small round hole in the window shutter, so a single narrow beam of sunlight came in.",
      "He put the prism in the beam. On the far wall appeared a band of colors: red, orange, yellow, green, blue and violet. The hole was round, but the patch of color was long, about five times longer than wide. The glass was bending each color by a different amount, spreading them out.",
      "Then came his cleverest experiment. He let the rainbow fall on a board with a small hole in it, so only one color, say red, got through. Then he put a second prism in that red beam. If prisms added colors, the second prism should have made more. But the red stayed red.",
      "The colors weren’t made by the glass. They were already in the sunlight. White light is a mixture of all the colors together. To prove it, he turned it around: with a lens and another prism, he brought all the colors back together, and they made white light again.",
      "Newton named seven colors in the rainbow, adding \"indigo\", between blue and violet, partly because he liked the number seven, like the seven notes of a musical scale.",
      "This explains rainbows in the sky. When the Sun shines from behind you onto falling rain, each raindrop acts like a tiny prism, bending the sunlight and splitting it into its colors. Newton’s discovery also led to spectroscopes, which split the light of stars into rainbows, and showed astronomers what stars are made of."
    ]
  },
  {
    "id": "franklin-kite-and-lightning-rod",
    "title": "Catching Lightning",
    "chapter": "Physics and Chemistry",
    "year": 1752,
    "when": "1752",
    "kids": [
      "Long ago, lightning set houses and churches on fire.",
      "People rang church bells to scare the lightning away. It didn’t work!",
      "Ben Franklin wondered: is lightning a giant electric spark?",
      "In a storm, he flew a kite with a metal key on the string.",
      "A spark jumped from the key. Lightning is electricity!",
      "It was very dangerous. Never, ever try it!",
      "He invented the lightning rod: a metal rod and wire carry the lightning safely into the ground."
    ],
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
    "kidPictures": [
      [
        "File:Lightning striking the Eiffel Tower - NOAA.jpg"
      ],
      [
        "File:Bell ropes, St Mary's, Wallasey.jpg"
      ],
      [
        "File:Joseph Siffrein Duplessis - Benjamin Franklin - Google Art Project.jpg"
      ],
      [
        "File:Benjamin Franklin Lightning Experiment 1752.jpg"
      ],
      [
        "File:Benjamin West, English (born America) - Benjamin Franklin Drawing Electricity from the Sky - Google Art Project.jpg"
      ],
      [
        "File:Cloud cumulonimbus at baltic sea(1).jpg"
      ],
      [
        "File:Lightning rod, Woodland Plantation House, LaPlace, Louisiana.jpg"
      ]
    ],
    "grown": [
      "In the 1700s, lightning was a terrible danger. It struck church towers and houses and set them on fire, and nobody knew how to stop it.",
      "Many people rang church bells during storms, believing the sound would drive the lightning away. Bell-ringers, standing in tall towers holding wet ropes, were sometimes killed.",
      "In Philadelphia, a printer and inventor named Benjamin Franklin had been experimenting with electricity, which people made by rubbing glass tubes and stored in special jars. The sparks crackled and snapped, bright and zigzagging. Franklin thought: lightning looks just like a giant version of that spark. Maybe lightning is electricity.",
      "He suggested a way to test it, and in May 1752, scientists in France tried it, and it worked. That summer, Franklin and his grown-up son William flew a silk kite in a thunderstorm, with a pointed wire at the top. At the bottom of the wet string, Franklin tied a metal key, and he held the kite by a dry silk ribbon, standing in a doorway to stay dry.",
      "As the storm passed over, the loose threads of the string began to stand on end. Franklin moved his knuckle near the key, and a spark jumped across. Lightning was electricity.",
      "It was terribly dangerous. If lightning had struck the kite directly, Franklin would almost certainly have been killed, and the next year a scientist in Russia was killed doing a similar experiment. Nobody should ever try it.",
      "Franklin put his discovery to use straight away. He invented the lightning rod: a pointed metal rod on top of a building, connected by a wire down into the ground. When lightning strikes, the electricity runs harmlessly down the wire into the earth instead of through the roof. Lightning rods saved countless buildings, and you can still see them on church spires and tall buildings today."
    ]
  },
  {
    "id": "priestley-lavoisier-and-oxygen",
    "title": "Discovering Oxygen",
    "chapter": "Physics and Chemistry",
    "year": 1774,
    "when": "1774",
    "kids": [
      "Joseph Priestley focused sunlight with a big lens.",
      "He heated a red powder, and a new gas came out.",
      "In this gas, a candle burned extra bright!",
      "A mouse in a jar of this gas stayed lively for a long time.",
      "A French scientist named Lavoisier weighed everything carefully. He called the gas oxygen.",
      "When things burn or rust, they join up with oxygen from the air, and get heavier!",
      "Oxygen is in the air we breathe, every moment of every day!"
    ],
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
    "kidPictures": [
      [
        "File:Bernières' immense burning glass - DPLA - 4faca3a5c46791b9c5d493eca2258a0d.jpg"
      ],
      [
        "File:HgOpowder.jpg"
      ],
      [
        "File:2006-02-25 candle-flame with colour-shift B.jpg"
      ],
      [
        "File:Домовая мышь (Mus musculus), Москва.jpg"
      ],
      [
        "File:Portrait of Antoine-Laurent Lavoisier and his wife.jpg"
      ],
      [
        "File:Burning steel wool.jpg"
      ],
      [
        "File:Forest and river, air and water.jpg"
      ]
    ],
    "grown": [
      "In the 1770s, scientists knew that air was needed for fires to burn and for animals to breathe, but nobody knew what air actually was. In England, a minister and scientist named Joseph Priestley loved experimenting with \"airs\", as gases were called then. He used a big lens to focus sunlight, the way you might with a magnifying glass, to heat things up very hot.",
      "In August 1774, he took a red powder made from the metal mercury, put it under a glass jar, and focused sunlight on it. The powder gave off a gas.",
      "Priestley put a candle in the gas, and it burned with a dazzling, extra-bright flame.",
      "He put a mouse in a sealed jar of the gas, and it stayed lively far longer than a mouse in a jar of ordinary air. Then he breathed some himself. His chest, he wrote, felt \"peculiarly light and easy\", and he joked that it might one day become a fancy luxury.",
      "That autumn, Priestley described his new air at a dinner in Paris with a brilliant French chemist, Antoine Lavoisier. Lavoisier repeated the experiments, but he did something Priestley didn’t: he weighed everything very precisely, with the help of his wife Marie-Anne, who kept his records and drew his equipment. He named the gas oxygen.",
      "Most chemists believed that burning things gave off an invisible substance called \"phlogiston\". Lavoisier showed the opposite: when things burn, or rust, they combine with part of the air, the oxygen, and get heavier. Burning wool made of fine iron wire really does get heavier. It was the beginning of modern chemistry.",
      "Oxygen makes up about a fifth of the air. Every breath you take brings it into your body, where your blood carries it to every cell. Plants put it back into the air. (A Swedish chemist, Carl Scheele, had actually made oxygen a little earlier, but his report was published late.)"
    ]
  },
  {
    "id": "galvani-frog-legs-volta-battery",
    "title": "The First Battery",
    "chapter": "Physics and Chemistry",
    "year": 1780,
    "when": "1780–1800",
    "kids": [
      "Luigi Galvani was studying frogs in his lab.",
      "When metal touched a frog’s leg, the leg kicked!",
      "Galvani thought the electricity came from the frog.",
      "Alessandro Volta said: no, it comes from two different metals.",
      "Volta put silver and tin on his tongue. When they touched, it tingled!",
      "He stacked metal discs with salty cloth in between. It was the first battery!",
      "You can make a little battery from a lemon!",
      "Today, batteries power toys, flashlights, phones, and even cars."
    ],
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
    "kidPictures": [
      [
        "File:GALVANI; DE VIRIBUS ELECTRICITATIS Wellcome L0032018.jpg"
      ],
      [
        "File:Luigi Galvani Experiment.jpeg"
      ],
      [
        "File:Green Frog Rana clamitans Facing Left 3008px.jpg"
      ],
      [
        "File:ETH-BIB-Volta, Alessandro (1745-1827)-Portrait-Portr 02303.tif"
      ],
      [
        "File:17th century silver spoon TMK393.tif"
      ],
      [
        "File:Voltaic pile 2.jpg"
      ],
      [
        "File:Lemon battery experiment.JPG"
      ],
      [
        "File:Batteries.jpg"
      ]
    ],
    "grown": [
      "In the 1780s, in Bologna, Italy, a doctor named Luigi Galvani was studying how frogs’ legs move.",
      "One day, as an assistant touched a frog’s leg with a metal scalpel near a machine making electric sparks, the frog’s leg suddenly kicked, even though the frog was dead. Galvani tried again and again. He found the legs would twitch during thunderstorms, and even on a clear day when he hung them by brass hooks on an iron railing.",
      "Galvani decided the electricity must come from the frog itself. He called it \"animal electricity\", a hidden life force stored in the body.",
      "Another Italian scientist, Alessandro Volta, read Galvani’s work and was excited at first. But the more he experimented, the more he disagreed. The legs twitched when they touched two different metals, he noticed. Maybe the electricity came from the metals, and the frog’s leg was just a very sensitive detector.",
      "Volta tested this on himself: when he put a piece of silver and a piece of tin on his tongue and touched them together, he felt a sour tingle. The two scientists argued for years.",
      "To prove his point, Volta built something new. In 1800, he made a tall stack of discs: copper, then zinc, then cardboard soaked in salty water, then copper, zinc, cardboard, again and again. Connect a wire from the top to the bottom, and electricity flowed, steadily, for as long as the stack lasted. It was the first battery, and the volt is named after him.",
      "You can make one yourself. Push a copper coin and a zinc-coated nail into a lemon. The lemon juice does the job of Volta’s salty cardboard, and a few lemons joined together can light a tiny bulb. And Galvani was partly right after all: our nerves and muscles really do work with tiny electrical signals.",
      "Suddenly scientists had a steady supply of electricity to experiment with, and discoveries came fast. Today, batteries power toys, flashlights, phones and even cars."
    ]
  },
  {
    "id": "michael-faraday-electromagnetic-induction-1831",
    "title": "Making Electricity with Magnets",
    "chapter": "Physics and Chemistry",
    "year": 1831,
    "when": "1831",
    "kids": [
      "Michael Faraday was a poor boy who loved reading science books.",
      "He got a job washing bottles for a famous scientist, and learned everything.",
      "People knew electricity could make a magnet. Could a magnet make electricity?",
      "For years he tried, and nothing happened.",
      "Then he pushed a magnet into a coil of wire. While the magnet moved, electricity flowed!",
      "He spun a copper disc next to a magnet. It made electricity, on and on!",
      "Power stations still spin magnets inside coils of wire, to make the electricity in your home."
    ],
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
    "kidPictures": [
      [
        "File:Bookbinding of repeat foliate pattern MET DP-14636-043.jpg"
      ],
      [
        "File:M Faraday Lab H Moore.jpg"
      ],
      [
        "File:Horseshoe magnet metal shavings.jpg"
      ],
      [
        "File:Faraday's Magnetic Laboratory.jpg"
      ],
      [
        "File:Induction experiment.png"
      ],
      [
        "File:Gleichstrom-Unipolar-Maschine.jpg"
      ],
      [
        "File:2013-10-03 Fierza Hydroelectric Power Station, Albania 0632.jpg"
      ]
    ],
    "grown": [
      "Michael Faraday was born in 1791 into a poor family in London; his father was a blacksmith. At fourteen he became an apprentice to a bookbinder. It was the perfect job for him: he read the books he was binding, especially the ones about science, and did experiments in the back of the shop.",
      "When he was twenty, a customer gave him tickets to hear lectures by Humphry Davy, the most famous scientist in London. Faraday wrote careful notes, bound them into a beautiful book, and sent it to Davy, asking for a job. A few months later, Davy needed an assistant, and Faraday got his chance. He started by washing bottles.",
      "In 1820, a Danish scientist discovered that an electric current flowing through a wire could make a nearby compass needle swing. Electricity could make magnetism. Faraday asked the opposite question: could magnetism make electricity?",
      "For years, nothing worked. He tried putting magnets near wires, and wires near magnets, and the meters stayed still.",
      "Then, in the summer of 1831, he found the secret: the magnet has to move. He pushed a bar magnet into a coil of wire, and the needle on his meter jumped. He pulled it out, and it jumped the other way. A moving magnet made electricity flow.",
      "Faraday quickly built a copper disc that spun between the poles of a magnet and made a steady current, the first electric generator. He had very little mathematics, so he explained his ideas with drawings of invisible \"lines of force\" around magnets, an idea later scientists turned into the theory of electricity we use today.",
      "Every power station, whether it burns coal, uses falling water, or catches the wind, still works on Faraday’s discovery: spin magnets near coils of wire, and electricity flows. The lights in your home come from an idea a bookbinder’s apprentice proved in 1831."
    ]
  },
  {
    "id": "discovery-of-x-rays-rontgen-1895",
    "title": "Seeing Inside the Body",
    "chapter": "Physics and Chemistry",
    "year": 1895,
    "when": "1895",
    "kids": [
      "Wilhelm Röntgen was doing an experiment in a dark room.",
      "Across the room, a screen began to glow!",
      "Invisible rays were passing right through paper and wood!",
      "The rays went through his wife’s skin, but not her bones or ring. They made shadows!",
      "He called them X-rays, because X means “unknown.”",
      "At first, people didn’t know lots of X-rays can hurt. Now we use tiny, safe amounts.",
      "Today, doctors use X-rays to see broken bones."
    ],
    "connectsTo": [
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
      "Radiography",
      "Projectional radiography"
    ],
    "kidPictures": [
      [
        "File:Crookes tube-in use-lateral view-2 prPNr°09.jpg"
      ],
      [
        "File:Fluoroscopy procedure 1909.jpg"
      ],
      [
        "File:Typical \"Roentgen\" equipments (1905) (14571414038).jpg"
      ],
      [
        "File:First medical X-ray by Wilhelm Röntgen of his wife Anna Bertha Ludwig's hand - 18951222.jpg"
      ],
      [
        "File:Jaccoud arthropathy hand x-ray front.jpg"
      ],
      [
        "File:Darby X-Ray apron 20230316 105852.jpg"
      ],
      [
        "File:Anteroposterior ankle radiograph showing the comminuted Salter-Harris three distal tibia fracture, with a depressed articular ‘die-punch’fragment.jpg"
      ]
    ],
    "grown": [
      "On the evening of November 8, 1895, a German physicist named Wilhelm Röntgen was working alone in his darkened laboratory in Würzburg. He was experimenting with a glass tube that glowed when electricity passed through it. To block that glow, he had covered the tube completely in black cardboard.",
      "When he switched the current on, he noticed something strange: a screen coated with a special chemical, lying on a bench across the room, began to glow. No light could be escaping from the covered tube. Something invisible was crossing the room.",
      "Röntgen didn’t tell anyone. For weeks he ate and even slept in his laboratory, testing the mysterious rays. They passed through paper, wood, cloth and even a thick book. Metal stopped them. And when he held his hand in front of the screen, he saw the dark shadows of the bones inside his own fingers.",
      "Just before Christmas, he asked his wife, Anna Bertha, to put her hand on a photographic plate while he switched on the rays. The picture showed her finger bones and her wedding ring as a dark band. She is said to have exclaimed, \"I have seen my death!\" It was the first X-ray photograph of a human body.",
      "He called the rays X-rays, because in mathematics \"x\" stands for something unknown. When he announced his discovery, the news flew around the world, and within weeks doctors were using X-rays to find broken bones and swallowed objects without cutting anyone open. Röntgen refused to patent it, so that everyone could use it, and he won the very first Nobel Prize in Physics.",
      "Early on, people didn’t realize that X-rays could be harmful in large amounts, and some doctors and scientists who used them every day were badly burned. Today X-ray machines use tiny, carefully controlled amounts, and the people who work with them stand behind shields.",
      "Today, X-rays help doctors see broken bones, dentists check teeth, and airports look inside suitcases. Hospitals have machines that take X-ray pictures from all around the body, to see inside in three dimensions."
    ]
  },
  {
    "id": "cai-lun-paper",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago in China, people wrote on heavy strips of bamboo.",
      "Silk was easier to write on, but very expensive.",
      "Cai Lun mashed up tree bark, old rags, and fishing nets in water.",
      "He scooped the mush onto a screen, and let it dry. It was paper!",
      "Papermaking spread slowly, from China all the way to Baghdad, and then to Europe.",
      "Paper was light and cheap. Soon there were books everywhere.",
      "Today, paper is made from trees, in giant machines. But it’s the same idea!",
      "Books, drawings, and birthday cards all started with his idea!"
    ],
    "kidPictures": [
      [
        "File:Bamboo book - unfolded - UCR.jpg"
      ],
      [
        "File:Silk Painting Featuring Figure, Dragon and Phoenix.jpg"
      ],
      [
        "File:Florida Pulp and Paper Company mill, Cantonment, Florida.jpg"
      ],
      [
        "File:Papermaking by hand.jpg"
      ],
      [
        "File:Stände Amman Der Papyrer.png"
      ],
      [
        "File:Old book bindings.jpg"
      ],
      [
        "File:Fourdrinier paper machine, Frogmore Mills - geograph.org.uk - 1544694.jpg"
      ],
      [
        "File:Colored wood pencils 01.jpg"
      ]
    ],
    "title": "The Invention of Paper",
    "chapter": "Inventions",
    "year": 105,
    "when": "AD 105",
    "sources": [
      {
        "title": "Cai Lun",
        "url": "https://en.wikipedia.org/wiki/Cai_Lun"
      },
      {
        "title": "History of paper",
        "url": "https://en.wikipedia.org/wiki/History_of_paper"
      }
    ],
    "grown": [
      "Before paper, writing was hard work. In ancient China, people wrote on strips of bamboo, tied together with string into bundles, which were heavy and bulky. A story says that one emperor read so many reports that they had to be carried in by the cartload.",
      "Silk was light and smooth, but very expensive. In other parts of the world, people wrote on clay tablets, papyrus made from river reeds, or parchment made from animal skin.",
      "Cai Lun was an official at the court of the Han emperor, in charge of the palace workshops. According to the history books, in the year 105 he presented the emperor with a new writing material, light and cheap. Workers took plant fibers, from tree bark, hemp, old rags and worn-out fishing nets, and soaked, boiled and pounded them into a mushy pulp.",
      "They mixed the pulp with lots of water in a big vat. Then they dipped in a frame with a fine screen, lifted out a thin layer of fibers, let the water drain, and pressed and dried the sheet. The tangled fibers stuck together into a thin, flat sheet: paper. Bits of older paper have been found in China, so Cai Lun may have improved an idea that already existed. But he made paper practical, and in China he is remembered as its inventor.",
      "Paper spread slowly around the world, to Korea and Japan. In the 700s, papermaking reached Samarkand in Central Asia and then Baghdad, where paper mills made it cheap enough for great libraries full of books. From there it traveled to North Africa and Spain, and reached the rest of Europe by the 1100s and 1200s.",
      "Later, the printing press needed lots of cheap paper to print books. Paper made it possible for ordinary people to own books, write letters and keep records.",
      "Today, most paper is made from wood pulp, in machines as long as a football field that turn out rolls of paper many kilometers long. But the method is the same: fibers, water, a screen, and drying.",
      "Books, newspapers, drawings, birthday cards, cardboard boxes and tissues all began with that pulpy idea nearly two thousand years ago. When you recycle paper, it is soaked, mashed into pulp, and made into new paper, just like in Cai Lun’s workshop."
    ]
  },
  {
    "id": "john-harrison-longitude-clocks",
    "title": "A Clock for Sailors",
    "chapter": "Inventions",
    "year": 1761,
    "when": "1761",
    "kids": [
      "Long ago, sailors at sea often didn’t know exactly where they were.",
      "Ships got lost, or crashed onto rocks.",
      "A clock kept home time. Noon at sea, but three o’clock at home? You’re far west!",
      "The government offered a giant prize to anyone who could solve it.",
      "But clocks went wrong on rocking ships. John Harrison spent forty years building better ones.",
      "His first sea clock was big and heavy, full of springs and swinging balances.",
      "His best one looked like a giant pocket watch.",
      "On a long voyage, it was off by just a few seconds!"
    ],
    "connectsTo": [
      "captain-cook-transit-of-venus-and-tupaia",
      "gps-and-einsteins-clocks"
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
    "kidPictures": [
      [
        "File:Willem van de Velde II (1633-1707) - Dismasted Ship in Rough Sea - 1500 - Government Art Collection.jpg"
      ],
      [
        "File:Francis Danby - Shipwreck - Google Art Project.jpg"
      ],
      [
        "File:Frodsham chronometer mechanism.jpg"
      ],
      [
        "File:View of the Royal Observatory Greenwich from One Tree Hill in Greenwich Park, London, 20260719 0940 4508.jpg"
      ],
      [
        "File:John Harrison Uhrmacher.jpg"
      ],
      [
        "File:H1 low 250.jpg"
      ],
      [
        "File:Harrison H4 chronometer.jpg"
      ],
      [
        "File:Francis Holman - The Galley Frigate Jamaica off Dover.jpg"
      ]
    ],
    "grown": [
      "Three hundred years ago, sailors on the open ocean could work out how far north or south they were by measuring how high the Sun rose at noon. But they had no good way to tell how far east or west they were. That distance is called longitude.",
      "Ships got lost, ran out of food and water, or crashed onto rocks they thought were far away. In 1707, several British warships wrecked on rocks off the coast of England because they didn’t know where they were, and about 1,400 sailors died.",
      "There was a clever answer, if only you had a very good clock. The Earth turns all the way around once a day. So if it is noon where your ship is, but a clock that keeps your home port’s time says three o’clock, you know you are a quarter of the way around the world from home. But you need a clock that never goes wrong.",
      "In 1714 the British government offered a huge prize, enough to make someone rich for life, to anyone who could solve the problem. Many people thought the answer would come from astronomers at the Royal Observatory, watching the Moon and stars.",
      "The clocks of the time used swinging pendulums, which went wrong on a rocking ship, and heat, cold and damp sea air made them run fast or slow. A carpenter named John Harrison, who had taught himself to make clocks out of wood, decided to build a clock that could keep perfect time at sea. He spent more than forty years on it.",
      "His first sea clock, finished in 1735, was big and heavy, full of brass springs and balances that worked even when the ship rolled. It did well on a test voyage. He built a second, and a third, improving each one, for nearly twenty years.",
      "Then he had a new idea: a smaller, faster-ticking watch. His fourth timekeeper, called H4, looked like a big pocket watch, about the size of a saucer.",
      "In 1761 his son William took H4 on a voyage from England to Jamaica. After more than two months at sea, it was off by only about five seconds. But the prize officials kept asking for more tests. Only when Harrison was eighty, with help from King George III, did he receive most of the money. Soon copies of his watch were on ships everywhere, and Captain Cook called his \"our trusty friend\"."
    ]
  },
  {
    "id": "steam-engine-watt-and-rainhill-trials",
    "title": "The Steam Train Race",
    "chapter": "Inventions",
    "year": 1769,
    "when": "1769–1829",
    "kids": [
      "Long ago, mines kept filling up with water.",
      "Steam engines used boiling water to move a giant beam up and down, pumping the water out.",
      "Then people put steam engines on wheels. Trains!",
      "In 1829, steam trains had a race to win a prize.",
      "One racer wasn’t a steam engine at all. It was a horse, walking on a moving floor!",
      "The favorite, called Novelty, was fast, but it kept breaking down.",
      "A train called Rocket won!",
      "Soon, trains carried people everywhere."
    ],
    "connectsTo": [],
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
    "kidPictures": [
      [
        "File:Pumping engine house at Florence United Mine - geograph.org.uk - 2396445.jpg"
      ],
      [
        "File:Maquina vapor Watt ETSIIM.jpg"
      ],
      [
        "File:Locomotion No. 1 New Bridge.jpg"
      ],
      [
        "File:Rainhill Trials in the Illustrated London News.jpg"
      ],
      [
        "File:Cycloped horse-powered locomotive.jpg"
      ],
      [
        "File:Novelty locomotive.jpg"
      ],
      [
        "File:Rocket (locomotive) close up of the boiler lagging.jpg"
      ],
      [
        "File:Opening Liverpool and Manchester Railway.jpg"
      ]
    ],
    "grown": [
      "Three hundred years ago, mines in Britain had a big problem: water. The deeper the miners dug for coal and tin, the more water flooded in, and horses turning pumps couldn’t keep up.",
      "In 1712 Thomas Newcomen built a huge engine that used steam from boiling water to work a pump, but it wasted enormous amounts of coal. In 1765 a young Scottish instrument maker named James Watt worked out how to make it far more efficient, by cooling the steam in a separate container. Watt’s engines soon powered mills, factories and pumps all over Britain.",
      "Engineers began to wonder: could a steam engine move itself, on wheels, along a track? The first steam locomotives were slow, heavy and often broke. When a railway was being built between Liverpool and Manchester, its owners couldn’t decide whether to use locomotives, or to pull trains with ropes from engines beside the track.",
      "So in October 1829 they held a contest, the Rainhill Trials, with a prize of five hundred pounds. Thousands of people came to watch. Each locomotive had to run up and down a stretch of track again and again, about thirty-five miles in all, the distance from Liverpool to Manchester, pulling a heavy load.",
      "One entry, called Cycloped, wasn’t really a steam engine at all: it was powered by a horse walking on a moving belt inside the machine. It didn’t last long; the horse fell through the floor.",
      "The crowd’s favorite was a light, fast engine called Novelty, which sped along at nearly thirty miles an hour. But it kept breaking down, and couldn’t finish.",
      "The winner was Rocket, built by George Stephenson and his son Robert. Rocket had a clever boiler full of copper tubes that heated water quickly, and it was the only engine to finish the whole trial. Pulling its load, it went about twelve miles an hour, and running by itself it reached nearly thirty, faster than any person had traveled on land.",
      "The Liverpool and Manchester Railway opened the next year, in 1830, with steam trains. It was the first railway to carry passengers between two cities on a timetable. Within twenty years, railways crisscrossed Britain, and soon the whole world. Rocket is still in a museum."
    ]
  },
  {
    "id": "montgolfier-balloon-flights-1783",
    "title": "The First Balloon Ride",
    "chapter": "Inventions",
    "year": 1783,
    "when": "1783",
    "kids": [
      "Two brothers saw that smoke and hot air rise.",
      "Warm air is lighter than cold air, so it floats up, and can lift a balloon.",
      "They built a giant balloon of cloth and paper, and lit a fire underneath.",
      "First, a sheep, a duck, and a rooster went up! They all came down safely.",
      "Then two men flew over Paris. They were the first people to fly!",
      "Sparks burned little holes in the balloon! They put them out with wet sponges.",
      "Ten days later, another man flew a balloon filled with a very light gas, hydrogen.",
      "Today, a burner heats the air in a balloon, so it can float for hours."
    ],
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
      "Aerostat Réveillon",
      "Montgolfier brothers"
    ],
    "kidPictures": [
      [
        "File:Model Montgolfier balloon (Le Bourget).jpg"
      ],
      [
        "File:Hot air balloon hot air inflation 1.JPG"
      ],
      [
        "File:Early flight 02562u (2).jpg"
      ],
      [
        "File:Experience Aérostatique faite à Versailles le dix-neuf Septembre 1783.png"
      ],
      [
        "File:Early flight 02562u (5).jpg"
      ],
      [
        "File:Montgolfier 1783 LA2-Blitz-0246.jpg"
      ],
      [
        "File:First gas balloon Charles (1783).jpg"
      ],
      [
        "File:Flames from burner in hot air balloon.JPG"
      ]
    ],
    "grown": [
      "For thousands of years, people dreamed of flying. In France in 1782, two brothers named Joseph and Étienne Montgolfier, whose family made paper, noticed that smoke and hot air rise. Joseph made a little bag of thin silk, held it over a fire, and watched it float up to the ceiling.",
      "The brothers thought smoke itself had a special lifting power. In fact it’s the heat: warm air spreads out and is lighter than the cooler air around it, so it rises and carries the balloon with it, the way a beach ball pops up in water.",
      "They built bigger and bigger balloons of cloth lined with paper. In June 1783, in their hometown, they sent up a balloon as tall as a house in front of a crowd. It rose more than a mile high and came down more than a mile away.",
      "But could you breathe so high in the sky? So in September 1783, at the royal palace of Versailles, in front of King Louis XVI and Queen Marie Antoinette, a beautiful blue and gold balloon carried a basket with a sheep, a duck and a rooster. They flew for about eight minutes and landed safely in a forest. The sheep was given a home in the royal zoo.",
      "On November 21, 1783, two men climbed aboard: a young science teacher named Pilâtre de Rozier and a soldier, the Marquis d’Arlandes. They stood on a round gallery at the bottom of the balloon and fed straw into a fire in the middle to keep the air hot. They drifted over the rooftops of Paris for about twenty-five minutes.",
      "It wasn’t a calm ride. Sparks from the fire burned little holes in the cloth, and they had to put them out with wet sponges. They landed safely more than five miles away, the first people ever to fly.",
      "Just ten days later, a scientist named Jacques Charles flew a different kind of balloon, filled with hydrogen, a gas much lighter than air, and went much higher. The American inventor Benjamin Franklin was in Paris and watched. Someone asked him what use a balloon could possibly be. He is said to have answered: \"What is the use of a newborn baby?\"",
      "Today’s hot-air balloons still float up the same way the Montgolfiers’ did. Instead of a straw fire, a gas burner roars above the passengers’ heads, heating the air inside. The pilot turns it on to go up, and lets the air cool to come down."
    ]
  },
  {
    "id": "ice-king-frederic-tudor",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, there were no fridges. In hot places, nobody had ever had ice!",
      "A man named Frederic Tudor said: let’s take ice from frozen ponds to hot places!",
      "People laughed. His first ice melted!",
      "He learned to pack the ice in sawdust, so it stayed frozen.",
      "He gave away cold drinks, and taught people to make ice cream!",
      "Workers cut giant blocks of ice from frozen ponds every winter.",
      "His ice even sailed to India, four months away. Much of it arrived still frozen!",
      "Ice was kept cold all year in big icehouses. Later came the fridge!"
    ],
    "kidPictures": [
      [
        "File:Martinique-Anse-Couleuvre-Luc-Viatour.jpg"
      ],
      [
        "File:Fresh Pond, Cambridge, MA 08.jpg"
      ],
      [
        "File:Melting icecubes.gif"
      ],
      [
        "File:Saw dust (Zaagsel).jpg"
      ],
      [
        "File:Bowl ~ Ice cream.jpg"
      ],
      [
        "File:Cutting Ice on the river.jpg"
      ],
      [
        "File:The Ice House Calcutta by Frederick Fiebig 1851.jpg"
      ],
      [
        "File:Peoples Ice and Cold Storage, Co., Omaha, Nebraska (Architect and engineer, 1909).jpg"
      ]
    ],
    "title": "The Man Who Sold Ice",
    "chapter": "Inventions",
    "year": 1806,
    "when": "1806–1850s",
    "sources": [
      {
        "title": "Frederic Tudor",
        "url": "https://en.wikipedia.org/wiki/Frederic_Tudor"
      },
      {
        "title": "Ice trade",
        "url": "https://en.wikipedia.org/wiki/Ice_trade"
      }
    ],
    "grown": [
      "Two hundred years ago, there were no refrigerators. In hot places, like the islands of the Caribbean, nobody had ever had a cold drink in summer, or tasted ice cream on a hot day.",
      "In New England, in the northeastern United States, the ponds froze solid every winter. A young man from Boston named Frederic Tudor had a bold idea: cut ice from the frozen ponds and sell it in hot countries.",
      "People laughed at him. Ice melts! In 1806 he sent a ship loaded with ice to the island of Martinique, and newspapers in Boston joked about it. The ice arrived, but nobody there knew what to do with it, and he had nowhere to store it, so it melted. More shipments failed, and he ran up such big debts that he was put in prison for debt more than once.",
      "But Tudor didn’t give up, and he learned. He found that packing ice tightly in sawdust, a waste product from sawmills, kept it from melting for a long time. He built icehouses with thick, double walls in the hot ports.",
      "And he taught people how to use ice. He gave away cold drinks in bars, so that people would get used to them and want more, and he showed people how to make ice cream.",
      "Cutting the ice became a big business. Every winter, workers with horses marked out the frozen ponds in a grid, cut huge blocks with saws, and floated them to icehouses on the shore, where they were stacked and packed in sawdust. One of those ponds was Walden Pond, where the writer Henry David Thoreau watched the ice cutters at work.",
      "By the 1830s, Tudor’s ice was crossing the world. In 1833, a ship carried about 180 tons of ice from Boston all the way to Calcutta, in India, a voyage of four months, crossing the hot equator twice. About 100 tons arrived still frozen. People in Calcutta were amazed. Tudor became rich, and people called him the Ice King.",
      "In homes, people kept food in an \"icebox\", a wooden cupboard with a block of ice in it, delivered by the iceman. Later, inventors found ways to make things cold with machines, which led to the electric refrigerator. Today a fridge keeps cold all by itself, but some people still call it an icebox."
    ]
  },
  {
    "id": "elisha-otis-safety-elevator-1854",
    "title": "The Elevator That Didn’t Fall",
    "chapter": "Inventions",
    "year": 1854,
    "when": "1854",
    "kids": [
      "Long ago, buildings weren’t very tall. Nobody wanted to climb so many stairs!",
      "Elevators hung on ropes. What if the rope broke?",
      "Elisha Otis invented a brake: if the rope broke, a spring pushed hooks into notches in the wall.",
      "In front of a crowd, he had the rope cut.",
      "The elevator stopped. “All safe!” he said.",
      "In 1857, the first safe elevator for people went into a store in New York.",
      "Safe elevators made skyscrapers possible!"
    ],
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
    "kidPictures": [
      [
        "File:Broadway, looking north from Broome Street, Manhattan (circa 1853-1855).jpg"
      ],
      [
        "File:Hydraulic, electric, steam and belt elevators. (1893) (14593034118).jpg"
      ],
      [
        "File:Elisha Otis's Elevator Patent Drawing - NARA - 305889.jpg"
      ],
      [
        "File:A Beautiful Representation of the New York Crystal Palace (Gleason’s, Vol. IV, p. 9).jpg"
      ],
      [
        "File:Elisha OTIS 1854.jpg"
      ],
      [
        "File:Haughwout Building 1859.jpg"
      ],
      [
        "File:New York City (New York, USA), Empire State Building -- 2012 -- 6440.jpg"
      ]
    ],
    "grown": [
      "Before the 1850s, most buildings were only four or five stories tall. People had to climb stairs, and nobody wanted to live or work at the top of ten flights.",
      "There were hoists, platforms pulled up by ropes, for lifting goods. But if the rope broke, the platform crashed to the bottom. People were afraid to ride them.",
      "Elisha Otis was a mechanic in a bed factory in New York State. In 1852 he had to move heavy equipment upstairs, and he worried about the rope breaking, so he invented a safety brake. He fixed toothed iron strips, like the teeth of a comb, up both sides of the shaft, and put a strong spring on top of the platform, attached to the rope. If the rope broke, the spring snapped straight, pushing hooks out into the teeth, and the platform stopped.",
      "At first, hardly anyone wanted to buy one. So in 1854, at a great exhibition in New York’s Crystal Palace, Otis put on a show. He rode an open platform high above the crowd. Then he ordered the only rope holding it to be cut.",
      "The crowd gasped. The platform dropped a few inches and stopped. Otis took off his hat and called out: \"All safe, gentlemen, all safe!\"",
      "In 1857 the first passenger elevator with his safety brake was put into a five-story store on Broadway, in New York. Now people could ride up safely, and builders could make buildings taller and taller.",
      "Together with strong steel frames, safe elevators made skyscrapers possible. Today the tallest buildings in the world have more than a hundred floors, with elevators that zoom up at many meters every second, and they still have safety brakes that work much like the one Elisha Otis showed the crowd."
    ]
  },
  {
    "id": "transatlantic-telegraph-cable-1858-1866",
    "title": "A Cable Across the Ocean",
    "chapter": "Inventions",
    "year": 1858,
    "when": "1858",
    "kids": [
      "Long ago, news crossed the ocean by ship, and it took many days.",
      "People wanted to lay a cable under the ocean, all the way across.",
      "The cable broke again and again.",
      "In 1858, it worked! A message took sixteen hours. Then the cable went silent.",
      "The biggest ship in the world carried a new cable.",
      "When it broke, they fished it up from two miles deep, with a hook!",
      "In 1866, it worked! Messages crossed the ocean in minutes.",
      "Today, cables under the sea carry the internet."
    ],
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
    "kidPictures": [
      [
        "File:Packet Ship \"Hibernia\" Nyhs 1936 662.jpeg"
      ],
      [
        "File:Atlantic cable Map.jpg"
      ],
      [
        "File:HMS Agamemnon during cable laying operations on 21 June 1858, by Henry Clifford JCW.jpg"
      ],
      [
        "File:The celebration in San Francisco ; In commemoration of the successful laying of the Atlantic telegraph cable, Monday, September 27th, 1858 - - Sterett & Butler, printers, engravers and LCCN2011661687.jpg"
      ],
      [
        "File:The steamship Great Eastern laying the first successful Atlantic cable RMG BHC3380.tiff"
      ],
      [
        "File:Grappling for the Lost Cable MET ep92.10.45.bw.R.jpg"
      ],
      [
        "File:Heart's Content Cable Station.JPG"
      ],
      [
        "File:African undersea cables.png"
      ]
    ],
    "grown": [
      "In the 1850s, the electric telegraph could send messages along wires across a country in minutes, tapped out in a code of dots and dashes. But between Europe and America lay the Atlantic Ocean. News still crossed it by ship, which took ten days or more.",
      "An American businessman named Cyrus Field decided to lay a telegraph cable across the bottom of the ocean, more than two thousand miles long, from Ireland to Newfoundland. Nothing so long had ever been built.",
      "In 1857 ships set out from Ireland, unrolling the cable into the sea. After a few hundred miles, it snapped and sank. They tried again in 1858, with two ships starting from the middle of the ocean and sailing in opposite directions. The cable broke again, and again.",
      "Finally, in August 1858, the two ends were joined. The first message, from Queen Victoria to the American president, just ninety-eight words, took about sixteen hours to get through. Cities celebrated with fireworks and parades. But the signals grew weaker, and after three weeks the cable went silent, damaged by too much electricity pushed through it.",
      "Many people said it was impossible. Field didn’t give up. After the American Civil War, he tried again with the biggest ship in the world, the Great Eastern, which was so huge it could carry the entire cable by itself. In 1865 the cable broke in the middle of the ocean, and the end sank more than two miles deep.",
      "The crew lowered a grappling hook on a rope miles long, and dragged it across the sea floor, again and again, for days. They caught the cable three times, and three times it broke before they could lift it. They had to go home.",
      "In July 1866, the Great Eastern laid a new, stronger cable, and this time it worked. Then it sailed back, grappled again for the 1865 cable, and this time lifted it to the surface, joined it to a new piece, and finished it. Now there were two working cables. From then on, news could cross the ocean in minutes instead of weeks.",
      "Today, cables under the sea, made of glass fibers carrying flashes of light, cross every ocean. They carry almost all of the world’s internet, including, probably, this story."
    ]
  },
  {
    "id": "brooklyn-bridge-emily-warren-roebling",
    "title": "Building the Brooklyn Bridge",
    "chapter": "Inventions",
    "year": 1869,
    "when": "1869–1883",
    "kids": [
      "Long ago, people took boats across the river to New York. In winter, ice trapped them!",
      "An engineer planned a giant bridge, hanging from huge cables between two stone towers.",
      "But before building began, he died in an accident. His son, Washington, took over.",
      "Workers dug under the river, inside giant boxes full of pressed air.",
      "Coming up too fast made many workers very sick.",
      "Washington got so sick, he couldn’t go to the bridge anymore.",
      "So his wife Emily learned engineering, and carried his instructions to the workers.",
      "Washington watched the bridge grow, through a telescope at his window.",
      "Workers spun the giant cables from thousands of thin steel wires.",
      "When it opened, Emily was the first to ride across, holding a rooster!",
      "To show it was strong, twenty-one elephants walked across!",
      "Today, people still walk across it every day."
    ],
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
    "kidPictures": [
      [
        "File:Southhampton (steam ferry 1869).jpg"
      ],
      [
        "File:Brooklynbridge-1874.png"
      ],
      [
        "File:Brooklyn Bridge Under Construction 1878.jpg"
      ],
      [
        "File:ExteriorViewOfBrooklynBridgeCaisson HarpersWeekly 1870.jpg"
      ],
      [
        "File:AmCyc Caisson - Caisson of East River Bridge.jpg"
      ],
      [
        "File:Brooklyn Bridge tower in construction, from Robert N. Dennis collection of stereoscopic views.jpg"
      ],
      [
        "File:Brooklyn Museum - Portrait of Emily Warren Roebling - Charles-Émile-Auguste Carolus-Duran.jpg"
      ],
      [
        "File:Brass Telescope at Adler.jpg"
      ],
      [
        "File:1883 Frank Leslie's Illustrated Newspaper Brooklyn Bridge New York City.jpg"
      ],
      [
        "File:Brooklyn Museum - Bird's-Eye View of the Great New York and Brooklyn Bridge and Grand Display of Fire Works on Opening Night.jpg"
      ],
      [
        "File:Asian elephant walking in Tad Lo river at golden hour, Bolaven Plateau, Laos.jpg"
      ],
      [
        "File:Brooklyn bridge walkway Mar 2005.jpg"
      ]
    ],
    "grown": [
      "In the 1860s, the only way to travel between New York City and Brooklyn was by ferry boat across the East River. In winter, the river could fill with ice, and the ferries got stuck.",
      "An engineer named John Roebling designed a bridge to cross it: a suspension bridge, with the road hanging from giant cables strung between two tall stone towers. Its middle span would be longer than any bridge in the world.",
      "Before building could even start, in 1869, John Roebling’s foot was crushed in an accident at the docks, and he died a few weeks later. His son, Washington Roebling, also an engineer, took over.",
      "To build the towers, workers had to dig down to solid rock under the river. They worked inside caissons, giant wooden boxes with no bottoms, sunk into the riverbed and filled with pressed air to keep the water out. It was hot, damp and noisy inside.",
      "Many workers became sick with a mysterious illness when they came up too quickly from the pressed air, with terrible pains in their joints. We now call it \"the bends\". Divers today avoid it by coming up slowly.",
      "Washington Roebling went down into the caissons often. In 1872 he became so ill from the bends that he could hardly walk, and he couldn’t go to the bridge anymore.",
      "His wife, Emily Warren Roebling, stepped in. She studied engineering, mathematics and how cables are made. Every day she carried her husband’s instructions to the engineers at the bridge, and brought back their questions. She met with officials and answered their worries, and became the link that held the project together.",
      "For eleven years, Washington watched the bridge grow through a telescope from his window in Brooklyn.",
      "When the towers were finished, workers began spinning the four main cables. Wheels ran back and forth between the towers, high above the river, carrying one steel wire at a time. Each cable is made of more than five thousand wires, bundled together and wrapped tight. Washington insisted on testing the wire carefully, which was wise: a supplier was caught sneaking in bad wire.",
      "The bridge opened on May 24, 1883, with fireworks. Its towers were the tallest structures in New York. The first person to ride across it was Emily Roebling, holding a rooster as a symbol of victory.",
      "Some people still worried that the bridge wasn’t strong enough. So the next year, the showman P. T. Barnum led twenty-one elephants from his circus across it. The bridge didn’t budge.",
      "The Brooklyn Bridge still stands today, more than 140 years later, and thousands of people walk and cycle across it every day. A plaque on the bridge honors Emily Warren Roebling."
    ]
  },
  {
    "id": "the-telephone-sound-to-wire-1876",
    "title": "The First Telephone Call",
    "chapter": "Inventions",
    "year": 1876,
    "when": "1876",
    "kids": [
      "Long ago, the telegraph could only send clicks along a wire.",
      "Alexander Graham Bell wanted to send voices instead.",
      "Your voice makes the air shake, very fast.",
      "He turned the shakes into electricity, and sent it down a wire.",
      "On the very same day Bell got his papers in, another inventor came with the same idea!",
      "“Mr. Watson, come here!” It worked!",
      "At a big fair, visitors were amazed to hear voices coming out of a wire!",
      "Soon, telephones connected people everywhere."
    ],
    "connectsTo": [
      "transatlantic-telegraph-cable-1858-1866"
    ],
    "sources": [
      {
        "label": "Wikipedia — Invention of the telephone",
        "url": "https://en.wikipedia.org/wiki/Invention_of_the_telephone"
      }
    ],
    "imageArticles": [
      "Elisha Gray and Alexander Bell telephone controversy",
      "Telephone"
    ],
    "kidPictures": [
      [
        "File:Morse Telegraph 1837 cropped.jpg"
      ],
      [
        "File:First Bell telephone 1875.png"
      ],
      [
        "File:TimbroOnde.png"
      ],
      [
        "File:Bell liquid telephone transmitter 1876.png"
      ],
      [
        "File:Gray-telephone-notebook.gif"
      ],
      [
        "File:Alexander-graham-bell-telephone-notebook.jpg"
      ],
      [
        "File:Main Exhibition Building and Memorial Hall, Centennial Exposition, Philadelphia (LOC).jpg"
      ],
      [
        "File:Telephone operators at Weiss Collection.jpg"
      ]
    ],
    "grown": [
      "In the 1870s, the telegraph could send messages along a wire as clicks of code. But it couldn’t carry a voice. Many inventors were racing to change that.",
      "One of them was Alexander Graham Bell, a teacher of deaf children in Boston. His mother and his wife were both deaf, and he spent his life studying how sound and speech work.",
      "He knew that when you speak, your voice makes the air shake back and forth, very fast. You can feel it if you put your hand on your throat and hum.",
      "His idea was to turn those shakes into an electric current that changed in exactly the same way, send it along a wire, and turn it back into sound at the other end. Bell worked with a young electrician named Thomas Watson. For months, they heard only faint twangs and hums.",
      "On February 14, 1876, Bell’s lawyer filed his invention at the patent office. On that very same day, another inventor, Elisha Gray, filed papers for a similar idea. Bell’s got there a few hours earlier, and he was given the patent. People still argue about who should get the credit.",
      "On March 10, 1876, in Bell’s workshop, he spoke into his new instrument: \"Mr. Watson, come here, I want to see you.\" In the next room, Watson heard the words through the wire and came running.",
      "That summer, Bell showed his telephone at a great fair in Philadelphia, celebrating a hundred years of the United States. Visitors, including the emperor of Brazil, were amazed to hear voices come out of a wire.",
      "Within a few years, the first telephone exchanges were connecting people in cities, with operators plugging wires together by hand to put calls through. Bell thought the telephone might be used to listen to concerts from far away. Instead, it changed how people talk to each other. Today billions of people carry a telephone in their pocket."
    ]
  },
  {
    "id": "muybridge-horse-in-motion-1878",
    "title": "Does a Running Horse Fly?",
    "chapter": "Inventions",
    "year": 1878,
    "when": "1878",
    "kids": [
      "A galloping horse moves its legs very, very fast.",
      "People wondered: does a running horse ever fly, with all four feet in the air?",
      "But cameras then were slow. Anything moving came out as a blur.",
      "A photographer lined up twelve cameras beside a track.",
      "The horse ran past and snapped each camera, one after another.",
      "Yes! For a moment, all four feet were off the ground.",
      "His pictures helped lead to movies!"
    ],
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
    "kidPictures": [
      [
        "File:Edvard Munch - Galloping Horse - Google Art Project.jpg"
      ],
      [
        "File:Le Derby de 1821 à Epsom - Théodore Géricault - Musée du Louvre Peintures MI 708 - photo 2.jpg"
      ],
      [
        "File:04 rodeo motion blur experimental digital photography by Rick Doble.jpg"
      ],
      [
        "File:Muybridge – General view of experiment track, background and cameras (1881).png"
      ],
      [
        "File:The Horse in Motion high res.tiff"
      ],
      [
        "File:Muybridge race horse animated.gif"
      ],
      [
        "File:The zoopraxiscope-Horse galloping-Animated.gif"
      ]
    ],
    "grown": [
      "When a horse gallops, its legs move too fast for our eyes to follow.",
      "For centuries, painters showed galloping horses with their front legs stretched forward and their back legs stretched back, like a rocking horse. But nobody really knew what the legs did. People argued: are all four hooves ever off the ground at once? Leland Stanford, a rich railway owner in California who raced horses, wanted to know. In 1872 he hired a photographer named Eadweard Muybridge to find out.",
      "It was very hard. Cameras of that time needed a long time to take a picture, often a whole second or more, and anything moving came out as a blur. Muybridge worked for years on faster shutters and quicker photographic plates.",
      "In June 1878, at Stanford’s farm in Palo Alto, he was ready. He lined up twelve cameras in a row beside the racetrack, facing a white wall marked with lines.",
      "Threads were stretched across the track. As the horse, a mare named Sallie Gardner, galloped past, she broke the threads one after another, and each one snapped a camera’s shutter, taking a picture in a tiny fraction of a second.",
      "The pictures showed the answer: yes! For a moment, all four hooves were off the ground. But not stretched out, like in the paintings. They were tucked up under the horse’s belly. The painters had been wrong for hundreds of years.",
      "Muybridge then built a machine that spun his pictures around on a glass disc and shone them onto a wall, so the horse seemed to run. He went on to photograph people running and jumping, birds flying, and many animals moving. His work helped lead to the invention of movies, which are just many pictures shown very fast, one after another."
    ]
  },
  {
    "id": "light-bulb-and-war-of-the-currents",
    "title": "Inventing the Light Bulb",
    "chapter": "Inventions",
    "year": 1879,
    "when": "1879",
    "kids": [
      "Long ago, people lit candles and oil lamps at night.",
      "Electricity makes a thin thread glow hot. But the glowing thread burned up almost at once.",
      "Thomas Edison and his helpers pumped the air out of the bulbs, so the thread couldn’t catch fire.",
      "They tried thousands of threads: paper, wood, cotton, grass. Again and again, the bulbs burned out.",
      "At last, a baked cotton thread glowed for more than thirteen hours!",
      "Then they tried bamboo. It glowed for more than a thousand hours!",
      "Then they built power stations and wires, to bring electricity to homes.",
      "Today, electric lights glow all over the world!"
    ],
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
    "kidPictures": [
      [
        "File:Oil lamp 3.jpg"
      ],
      [
        "File:Demonstration light bulb, stated to be the first light bulb ever lit in public, 1879, from Henry Ford collections - Museum of Science and Industry (Chicago) - DSC06446.JPG"
      ],
      [
        "File:Menlo Park Laboratory building reconstructed at Dearborn, Michigan, interior. (fdd0b892-6ea6-46a6-854b-ec6a2c5859b0).jpg"
      ],
      [
        "File:Edison carbon filament lamps.jpg"
      ],
      [
        "File:Incandescent Lamp Filament.jpg"
      ],
      [
        "File:Light Bulb Bamboo.jpg"
      ],
      [
        "File:Edisons Jumbo dynamo in Pearl Street NYC.jpg"
      ],
      [
        "File:City Lights of the United States 2012.jpg"
      ]
    ],
    "grown": [
      "A hundred and fifty years ago, when it got dark, people lit candles, oil lamps or gas lamps. They were dim, smoky, and could start fires.",
      "Scientists knew that electricity could make a thin wire glow, but the glowing wire quickly burned up. Several inventors were working on the problem, including Joseph Swan in England and Thomas Edison in America.",
      "Edison had a big laboratory in Menlo Park, New Jersey, with a team of helpers. First they pumped the air out of the glass bulbs, because without air a glowing thread can’t catch fire. But the threads, called filaments, still burned out, sometimes in seconds, sometimes in minutes.",
      "So they tested one material after another: platinum and other metals, paper, wood, cork, fishing line, coconut fiber, cotton thread. They baked many of them into thin threads of carbon and tried each one. Thousands of tests failed. Edison is often quoted as saying that he hadn’t failed, he had just found thousands of ways that didn’t work, though nobody is sure he said it.",
      "In October 1879, a cotton thread baked into carbon glowed for more than thirteen hours.",
      "Then the team tried thin strips of bamboo, baked into carbon, and one glowed for well over a thousand hours. Edison sent people around the world to find the best bamboo. They had a light bulb that lasted.",
      "But a light bulb is no use without electricity to run it. So Edison’s team built a whole system: big generators, which they nicknamed \"Jumbo\" after a famous elephant, wires under the streets, switches, fuses and meters. In 1882 his power station on Pearl Street in New York began lighting buildings nearby. Soon cities everywhere were wiring up their streets and homes.",
      "Today, most light bulbs don’t use a glowing thread at all. They use LEDs, which make light from tiny electronic chips and use far less electricity. From space, you can see cities glowing at night. And people still draw a light bulb when they mean \"I’ve got an idea!\""
    ]
  },
  {
    "id": "eiffel-tower-1889-survival",
    "title": "The Eiffel Tower",
    "chapter": "Inventions",
    "year": 1889,
    "when": "1889",
    "kids": [
      "For a great fair in Paris, engineers built a giant iron tower, the tallest in the world!",
      "Some people thought it was ugly!",
      "It was built from thousands of iron pieces and millions of rivets.",
      "Workers climbed high in the wind, fitting the pieces together like a giant puzzle.",
      "It was supposed to come down after twenty years.",
      "But it was useful for sending radio messages, so it stayed.",
      "Today, the Eiffel Tower is one of the most famous buildings in the world!"
    ],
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
    "kidPictures": [
      [
        "File:Exposition Universelle de Paris 1889 - Universitäts- und Landesbibliothek Darmstadt.jpg"
      ],
      [
        "File:Construction of the Eiffel Tower, Visitors 01 (ZDF Info).jpg"
      ],
      [
        "File:Rivets on the Eiffel Tower (2741687755).jpg"
      ],
      [
        "File:Tour Eiffel, Juillet 1888.jpg"
      ],
      [
        "File:Antenne tour Eiffel 1914.jpg"
      ],
      [
        "File:Eiffel Tower and Pont Alexandre III at night.jpg"
      ],
      [
        "File:Eiffel Tower, full-view looking toward the Trocadero, Exposition Universal, 1900, Paris, France.jpg"
      ]
    ],
    "grown": [
      "In 1889, Paris held a great World’s Fair to celebrate the hundredth anniversary of the French Revolution. For its entrance, an engineering company run by Gustave Eiffel built an iron tower 300 meters tall, about a thousand feet. It would be the tallest structure in the world.",
      "Not everyone liked the idea. While it was being built, a group of famous artists and writers signed a letter calling it a useless and monstrous tower that would spoil the beauty of Paris.",
      "The tower was made from about eighteen thousand iron pieces, each one designed and drawn exactly at Eiffel’s workshops, and joined together with two and a half million rivets: hot metal pins, hammered tight so that they shrank and squeezed the pieces together as they cooled.",
      "The pieces were made so exactly that they fitted together on site like a giant construction kit. Workers climbed high in the wind to fit them, with safety rails and screens, and only one worker died, remarkable for the time. It took just over two years, and it was finished in time for the fair. Nearly two million people went up it during the fair.",
      "But the tower was only supposed to stand for twenty years. After that, it could be taken down.",
      "Gustave Eiffel wanted to save it. He knew it would last only if it was useful, so he turned it into a laboratory in the sky, with experiments on wind and weather. Most importantly, the tower was perfect for a new invention: radio. An antenna on top could send and receive messages over long distances. In 1909, when the twenty years were up, it was allowed to stay, and during the First World War it picked up enemy radio messages.",
      "Today the Eiffel Tower is the symbol of Paris, and one of the most visited places in the world. It is repainted by hand every seven years, using about sixty tons of paint, and it still carries radio and television antennas at the top."
    ]
  },
  {
    "id": "marconi-radio-and-titanic",
    "title": "Messages Through the Air",
    "chapter": "Inventions",
    "year": 1901,
    "when": "1901",
    "kids": [
      "Long ago, messages needed wires to travel.",
      "A young man named Guglielmo Marconi made a bell ring across a room, with no wire!",
      "He sent invisible radio waves farther and farther, over hills and across the sea.",
      "Scientists said radio waves could never curve around the round Earth.",
      "He built a giant station in England, with tall towers, to send a signal across the ocean.",
      "He flew a kite with a long wire, and heard three clicks, sent from across the ocean!",
      "Soon, ships carried radios, and could call for help. It saved many lives.",
      "Today, radio waves carry music, phone calls, and Wi-Fi all around us."
    ],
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
      "Cabot Tower (St. John's)",
      "Signal Hill, St. John's"
    ],
    "kidPictures": [
      [
        "File:Adelaide-Darwin Telegraph Line.jpg"
      ],
      [
        "File:Marconi spark transmitter on SS Minnetonka 1902.jpg"
      ],
      [
        "File:Marconi wireless pavilion Cape Cod MA1.jpg"
      ],
      [
        "File:ISS065-E-114723 - View of Mediterranean Sea - Italy and the long peninsula finger - Gargano - Adriatic Sea - Strait of Otranto - Apulia - Ionian Sea - Gulf of Taranto - curvature of the horizon - black space (cropped).jpg"
      ],
      [
        "File:Poldhu radio station.jpg"
      ],
      [
        "File:Marconi at newfoundland.jpg"
      ],
      [
        "File:Telefunken ship radio room 1919.jpg"
      ],
      [
        "File:AM radio transmission towers for WWRC and WSBN ESPN sports radio (3 June 2025).jpg"
      ]
    ],
    "grown": [
      "In the 1890s, messages could be sent quickly only along wires: telegraph wires on poles across the land, and cables under the sea. Where there were no wires, like a ship far out at sea, there was no way to send news at all.",
      "A German scientist named Heinrich Hertz had shown that electric sparks send out invisible waves through the air, which we now call radio waves. He thought they were a curious bit of science with no real use. A young Italian named Guglielmo Marconi had a different idea. Working in the attic of his family’s house, he made a bell ring across the room, with no wire connecting it.",
      "By switching the spark on and off, he could send the dots and dashes of Morse code through the air. He sent signals farther and farther: across his father’s estate and over a hill, then, in 1897, across water in England, and in 1899 across the English Channel to France.",
      "But many scientists said there was a limit. Radio waves travel in straight lines, they argued, so they couldn’t follow the curve of the round Earth. A signal could never cross a whole ocean.",
      "Marconi decided to prove them wrong. He built a huge station at Poldhu, in Cornwall, England, with a ring of tall masts. A storm blew the masts down, and he had to make do with a simpler antenna.",
      "Then he sailed to Newfoundland, in Canada. On December 12, 1901, on a windy hill, his helpers flew a kite carrying a long wire high into the air as an antenna. Through the crackle, Marconi said, he heard three faint clicks: dot, dot, dot, the letter S, sent from England, more than three thousand kilometers away. The waves had bounced off a layer high in the sky, which nobody knew about yet.",
      "Soon ships carried radios, and could call for help in an emergency. In 1912, when the Titanic hit an iceberg, its radio operators called for help, and a ship called the Carpathia rushed through the night and rescued more than seven hundred people from the lifeboats.",
      "Today, radio waves are all around us. They carry music to radios, pictures to televisions, calls to phones, and Wi-Fi to computers, all invisibly, through the air."
    ]
  },
  {
    "id": "wright-brothers-first-powered-flights-1903",
    "title": "The First Airplane",
    "chapter": "Inventions",
    "year": 1903,
    "when": "1903",
    "kids": [
      "Two brothers, Wilbur and Orville Wright, fixed bicycles.",
      "Birds twist their wingtips to balance. So the brothers built wings that could twist!",
      "They tested gliders on windy sand dunes.",
      "They built a little wind tunnel to test wing shapes.",
      "No one made a light enough engine, so their mechanic built one in six weeks.",
      "In 1903, their airplane flew, with an engine, for twelve seconds!",
      "Soon, airplanes flew all over the world."
    ],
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
    "kidPictures": [
      [
        "File:Wright Brothers Bicycle Shop - GPN-2003-00068.jpg"
      ],
      [
        "File:Seagull flying (4).jpg"
      ],
      [
        "File:1902 Wright Brothers' Glider Tests - GPN-2002-000125.jpg"
      ],
      [
        "File:Wright Brothers Wind Tunnel Replica.jpg"
      ],
      [
        "File:Wright 1903 engine-02.jpg"
      ],
      [
        "File:First flight3.jpg"
      ],
      [
        "File:Sky from United airliner (Orlando - NYC) May 2023.JPG"
      ]
    ],
    "grown": [
      "Wilbur and Orville Wright ran a bicycle shop in Dayton, Ohio, where they built and repaired bicycles. They were careful, clever mechanics. They had loved flying things since their father gave them a toy helicopter made of cork, bamboo and paper, powered by a rubber band. They played with it until it broke, then built their own. In the 1890s, they read about a German glider pilot, Otto Lilienthal, who had made thousands of glides. They decided to build a flying machine themselves.",
      "Many inventors were trying to make powerful engines. The Wrights thought the real problem was control: how do you keep a flying machine balanced and steer it? Watching birds, they saw that birds twist the tips of their wings. So they built wings that could be twisted, with wires, to tip the machine left or right.",
      "From 1900 to 1902, they tested gliders on the sand dunes at Kitty Hawk, in North Carolina, where strong, steady winds blew off the sea and the sand was soft for landing. But their gliders didn’t lift as well as the books said they should.",
      "So back in their shop, they built their own wind tunnel, a wooden box with a fan, and tested about two hundred little wing shapes made of metal. With their own measurements, they built a glider in 1902 that flew beautifully, and that they could steer.",
      "Now they needed an engine. No company could make one light enough, so their mechanic, Charlie Taylor, built one in six weeks, mostly of aluminum. The brothers designed their own propellers too.",
      "On December 17, 1903, on a cold, windy morning, Orville lay on the lower wing of their Flyer. The engine roared, the machine ran along a wooden rail, and it rose into the air. It flew for twelve seconds and landed 120 feet away, the first time a person had flown in a machine that took off under its own power and was steered by its pilot. On the last flight that day, Wilbur stayed up for fifty-nine seconds.",
      "Only five local men were there to see it, and one of them took the famous photograph. Newspapers barely noticed at first. But within a few years the Wrights were flying circles in front of amazed crowds in France and America. Sixty-six years after that first twelve-second flight, people walked on the Moon."
    ]
  },
  {
    "id": "panama-canal-construction",
    "title": "Digging the Panama Canal",
    "chapter": "Inventions",
    "year": 1904,
    "when": "1904–1914",
    "kids": [
      "Ships going from one ocean to the other had to sail all the way around South America.",
      "But in Panama, only a thin strip of land separates the two oceans.",
      "First, a team from France tried. Jungle, mud, and sickness made them give up.",
      "Then people tried again. But mosquitoes made the workers sick.",
      "A doctor got rid of the mosquitoes, and the digging went on.",
      "Workers blasted a path through the mountains, with dynamite and steam shovels.",
      "Locks are giant bathtubs. Water pours in and floats the ship up, or drains out to lower it.",
      "In 1914, the first ship sailed from one ocean to the other!"
    ],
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
    "kidPictures": [
      [
        "File:South America - Blue Marble orthographic.jpg"
      ],
      [
        "File:Panama relief location map.jpg"
      ],
      [
        "File:Old machinery from French Canal (3608379286).jpg"
      ],
      [
        "File:Aedes aegypti.jpg"
      ],
      [
        "File:227a-Steam Shovel Loading Flat cars.jpg"
      ],
      [
        "File:Labourers at work on the panama canal at Culebra Cut 1904.jpg"
      ],
      [
        "File:Panama Canal Gatun Locks opening.jpg"
      ],
      [
        "File:Opening of the Panama Canal SS Ancon approaching Gamboa Looking north Aug 15, 1914 - DPLA - 0c0baedc6b427a89406d5779c16b4205.jpg"
      ]
    ],
    "grown": [
      "A ship sailing from New York to San Francisco used to have to go all the way around the bottom of South America, a trip of about 13,000 miles through stormy seas.",
      "But at Panama, in Central America, only about fifty miles of land separate the Atlantic and Pacific Oceans. People dreamed of cutting a canal across it.",
      "In 1881 a French company tried, led by Ferdinand de Lesseps, who had built the Suez Canal through flat desert in Egypt. Panama was different: thick jungle, a mountain ridge, a river that flooded in the rainy season, and mud that kept sliding back into the ditches. Worst of all were diseases called yellow fever and malaria. Many thousands of workers died, and after eight years the company gave up. Its rusting machines lay in the jungle for years.",
      "In 1904 the United States took over. But yellow fever and malaria were still everywhere. Workers fell sick and many were afraid to stay.",
      "A doctor named William Gorgas knew that both diseases were spread by mosquitoes. His teams drained swamps, sprayed oil on puddles where mosquitoes laid eggs, put screens on windows and gave people clean water. By 1906, yellow fever was gone from the canal zone, and the digging went on.",
      "Through the mountains, workers dug the Culebra Cut with steam shovels and dynamite, while trains carried away the rock. Landslides kept filling it back in. Tens of thousands of workers came from all over the world, many from the islands of the Caribbean. The work was hard and dangerous, and thousands more lost their lives.",
      "Instead of digging all the way down to sea level, the engineers dammed a river to make a huge lake in the middle, then the largest man-made lake in the world. Ships are lifted up to the lake and lowered back to the sea by giant water staircases called locks. A ship goes into a huge concrete chamber, the gates close, and water flows in to float it up, like a toy boat rising in a bathtub.",
      "On August 15, 1914, the ship SS Ancon sailed through the canal, from one ocean to the other, in about nine hours. Today, more than ten thousand ships a year go through the Panama Canal, saving weeks at sea."
    ]
  },
  {
    "id": "ford-model-t-assembly-line",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, cars were built slowly, one at a time, so only rich people had them.",
      "Henry Ford made a simple, strong car called the Model T.",
      "He wanted to build cars much faster, so more people could have one.",
      "On his assembly line, the cars moved past the workers. Each worker did one job.",
      "A car was finished every few minutes, and cars got much cheaper!",
      "He paid his workers more, so they could buy cars too.",
      "For a while, they only came in black, because black paint dried fastest!",
      "Soon, families everywhere could go for a drive!"
    ],
    "kidPictures": [
      [
        "File:Driver and passengers in an early automobile.jpg"
      ],
      [
        "File:Ford T Jon Sullivan.jpg"
      ],
      [
        "File:Highland Park Ford plant.jpg"
      ],
      [
        "File:Ford assembly line - 1913.jpg"
      ],
      [
        "File:1924-1925 Ford Model T T4 Tourer (12703173263).jpg"
      ],
      [
        "File:Ford Motor Company change of worker shift.jpg"
      ],
      [
        "File:Ford \"Model T\" - 1922.jpg"
      ],
      [
        "File:Family and Ford Model T (4586513789).jpg"
      ]
    ],
    "title": "A Car for Everyone",
    "chapter": "Inventions",
    "year": 1913,
    "when": "1908–1913",
    "sources": [
      {
        "title": "Ford Model T",
        "url": "https://en.wikipedia.org/wiki/Ford_Model_T"
      },
      {
        "title": "Assembly line",
        "url": "https://en.wikipedia.org/wiki/Assembly_line"
      }
    ],
    "grown": [
      "In the early 1900s, cars were exciting new machines, but they were expensive toys for rich people. Each one was built slowly by a team of skilled workers, gathered around it in one spot. Most families still traveled by horse, by train, or on foot.",
      "Henry Ford, a car maker in Detroit, Michigan, wanted to build a car that ordinary families could afford. In 1908 he introduced the Model T. It was simple, tough enough for muddy country roads, and easy to repair. People nicknamed it the \"Tin Lizzie\".",
      "It sold well, but it took about twelve hours to build each one, and Ford couldn’t make enough. He and his engineers looked for ways to build faster, and got an idea from meat-packing plants in Chicago, where each worker did one job as things moved past on an overhead line.",
      "In 1913, at the Highland Park factory, they tried it with cars. Instead of workers moving around the car, the car moved past the workers. A rope pulled each car’s frame slowly along the floor. Each worker stood in one place and did one small job, like attaching wheels, over and over. Parts were made to be exactly the same, so they always fitted. This was the moving assembly line.",
      "The time to build a Model T’s frame and engine dropped from about twelve and a half hours to about an hour and a half. As it got cheaper to build, the price kept falling, from $850 in 1908 to under $300 in the 1920s.",
      "The work was boring and tiring, doing the same small job all day, and many workers quit. So in 1914, Ford doubled many workers’ pay to five dollars a day. Workers lined up for jobs, and now they could buy the cars they built.",
      "Ford made more than fifteen million Model T’s. For a while, about half the cars in the world were Model T’s. From 1914 to 1925 they came only in black, because black paint dried fastest. \"Any color you like,\" Ford is supposed to have said, \"so long as it is black.\"",
      "Families could now drive to the countryside, the seaside, or to visit relatives, and towns built new roads and gas stations. Today, almost everything, from cars to phones to toys, is made on assembly lines."
    ]
  },
  {
    "id": "breaking-the-sound-barrier-1947",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Sound moves fast, but not as fast as light. You see lightning before you hear thunder!",
      "Planes that flew almost as fast as sound shook terribly.",
      "People said nothing could fly faster than sound.",
      "Engineers built a rocket plane shaped like a bullet, because bullets fly faster than sound.",
      "It used fuel so fast that a big plane carried it up high, and dropped it!",
      "The pilot had broken ribs! A friend gave him a broom handle to close the door.",
      "He went faster than sound! On the ground, people heard a BOOM!",
      "Later, the Concorde carried passengers faster than sound!"
    ],
    "kidPictures": [
      [
        "File:Lightning Pritzerbe 01 (MK).jpg"
      ],
      [
        "File:Schlieren photograph of T-38 shock waves.jpg"
      ],
      [
        "File:FA-18 Hornet breaking sound barrier (7 July 1999).jpg"
      ],
      [
        "File:Bell X-1 \"Glamorous Glennis\" (10437170016).jpg"
      ],
      [
        "File:X-1-2 mated to B-29 (E49-007).jpg"
      ],
      [
        "File:A wooden broom in Sebele.jpg"
      ],
      [
        "File:Bell X-1 46-062 (in flight).jpg"
      ],
      [
        "File:British Airways Concorde G-BOAC 03.jpg"
      ]
    ],
    "title": "Faster Than Sound",
    "chapter": "Inventions",
    "year": 1947,
    "when": "1947",
    "sources": [
      {
        "title": "Bell X-1",
        "url": "https://en.wikipedia.org/wiki/Bell_X-1"
      },
      {
        "title": "Sound barrier",
        "url": "https://en.wikipedia.org/wiki/Sound_barrier"
      }
    ],
    "grown": [
      "Sound travels through the air in waves, fast, but not instantly. In a thunderstorm, you see the lightning before you hear the thunder, because light is much faster than sound. Sound goes about 1,200 kilometers an hour near the ground. Scientists call that speed Mach 1.",
      "During the Second World War, fighter planes got faster and faster. When pilots dived steeply and came close to the speed of sound, strange and frightening things happened. The air in front of the plane bunched up into shock waves, the planes shook violently, the controls stopped working properly, and some planes broke apart.",
      "People began to talk about a \"sound barrier\", an invisible wall in the sky. Some thought no plane could ever get through it.",
      "In the United States, engineers built a special rocket plane to try, called the Bell X-1. It was shaped like a bullet, because bullets were known to fly faster than sound without tumbling.",
      "Its rockets used fuel so fast that it couldn’t take off from the ground and still have enough to fly fast. So it was carried up under the belly of a big bomber and dropped, like a bomb, before lighting its rocket engines.",
      "The pilot chosen was Chuck Yeager, a young test pilot. Two nights before the big flight, he went horseback riding, fell off, and broke two ribs. He couldn’t close the plane’s door with his right arm. Afraid of being replaced, he told only one friend, the engineer Jack Ridley, who cut off a piece of broom handle so Yeager could use it as a lever to close the hatch with his left hand.",
      "On October 14, 1947, high over the desert in California, the bomber dropped the X-1. Yeager fired the rockets and climbed. As the needle passed Mach 1, the shaking suddenly stopped, and the flight became smooth. On the ground, people heard a loud boom, like thunder. The sound barrier wasn’t a wall after all. That boom, called a sonic boom, happens whenever something flies faster than sound.",
      "Today, many military jets fly faster than sound. From 1976 to 2003, a passenger plane called Concorde flew people across the Atlantic at twice the speed of sound, in about three and a half hours, and people on board could watch the speed on a screen. The X-1 hangs in the Smithsonian museum in Washington."
    ]
  },
  {
    "id": "punch-cards-jacquard-and-hollerith",
    "title": "Cards with Holes",
    "chapter": "Computers",
    "year": 1804,
    "when": "1804–1890",
    "kids": [
      "Long ago, weaving a pattern into cloth was slow work.",
      "Joseph Jacquard made cards with holes, to tell a loom what to weave.",
      "Where there was a hole, a rod poked through and lifted a thread. The holes made the pattern!",
      "One woven picture needed 24,000 cards!",
      "Ada Lovelace said a machine with cards could weave numbers, the way a loom weaves flowers.",
      "Counting everyone in America by hand took eight years! So people tried cards with holes.",
      "A machine read the holes and counted, very fast.",
      "Early computers used cards with holes too!"
    ],
    "connectsTo": [],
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
    "kidPictures": [
      [
        "File:Weaver at the loom, Kröller-Müller Museum.jpg"
      ],
      [
        "File:Jacquard loom, 6 of 6.jpg"
      ],
      [
        "File:Panel of lace-patterned silk MET DP266807.jpg"
      ],
      [
        "File:Jacquard Joseph Marie woven silk.jpg"
      ],
      [
        "File:Babbages Analytical Engine, 1834-1871. (9660574685).jpg"
      ],
      [
        "File:Hollerith punched card.jpg"
      ],
      [
        "File:The Hollerith census tabulator (2585340347).jpg"
      ],
      [
        "File:IBM card storage.NARA.jpg"
      ]
    ],
    "grown": [
      "Two hundred years ago, weaving cloth with a fancy pattern, like flowers or birds, was slow, careful work. For every row of the pattern, a helper had to lift exactly the right threads on the loom by hand, thousands of times, without making a mistake.",
      "In 1804, a French weaver named Joseph Marie Jacquard invented a better way. He made a chain of stiff cards with holes punched in them and fixed it to the top of the loom. For each row, the next card came into place.",
      "Where there was a hole, a rod could pass through and lift a thread; where there was no hole, the thread stayed down. The pattern was stored in the holes. Change the cards, and the same loom wove a completely different picture. Some weavers feared the machines would take their jobs, but within years, thousands of them were working in France.",
      "The looms could weave pictures so detailed they looked like paintings. One famous woven portrait of Jacquard himself, made in silk, took about 24,000 cards.",
      "The idea of storing instructions as holes inspired the English mathematician Charles Babbage, who designed a giant mechanical calculating machine, the Analytical Engine, that would be programmed with punched cards. It was never finished. But his friend Ada Lovelace, who wrote about it, said it would weave patterns of numbers the way the Jacquard loom weaves flowers and leaves. She is often called the first computer programmer.",
      "Eighty years later, the United States had a different problem. Every ten years the government counts everyone in the country, called the census. Counting the 1880 census by hand took about eight years. A young engineer named Herman Hollerith had an idea: punch each person’s answers as holes in a card.",
      "His machine pressed metal pins against each card. Wherever a pin went through a hole, it touched a cup of mercury underneath, completing an electric circuit and moving a counting dial forward. The 1890 census was counted in about a year.",
      "Hollerith’s company later grew into IBM. Punched cards were used to feed programs and data into computers until the 1970s, and boxes of them filled whole warehouses."
    ]
  },
  {
    "id": "turing-and-enigma-code",
    "title": "Breaking the Secret Code",
    "chapter": "Computers",
    "year": 1940,
    "when": "1940",
    "kids": [
      "In a war long ago, armies sent secret messages by radio.",
      "A machine called Enigma scrambled the messages into code.",
      "Polish mathematicians figured out how it worked.",
      "In Britain, codebreakers worked in a secret country house.",
      "Alan Turing helped build a big machine to find the secret settings.",
      "The trick: guess some of the words. Weather reports always started the same way!",
      "Thousands of people worked there, mostly women. They kept it secret for thirty years!",
      "Turing’s ideas helped lead to computers."
    ],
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
    "kidPictures": [
      [
        "File:A Sergeant Wireless Operator (1940).jpg"
      ],
      [
        "File:Enigma-IMG 0487-black.jpg"
      ],
      [
        "File:Polish Enigma double.jpg"
      ],
      [
        "File:Bletchley Park Mansion.jpg"
      ],
      [
        "File:The Bombe in Bletchley Park in 2022.jpg"
      ],
      [
        "File:June 23, 1944 weather map.png"
      ],
      [
        "File:Hut 8, Bletchley Park - geograph.org.uk - 956566.jpg"
      ],
      [
        "File:Statue of Alan Turing, Bletchley Park, Milton Keynes, Buckinghamshire - geograph.org.uk - 4407971.jpg"
      ]
    ],
    "grown": [
      "In the Second World War, the German army and navy sent their orders by radio. Anyone could listen to radio, so the messages had to be scrambled into secret code.",
      "They used a machine called Enigma, which looked like a typewriter in a wooden box. Every time a key was pressed, wheels inside turned, so the same letter came out differently each time. The settings changed every day. There were so many possible settings that the Germans believed no one could ever break it.",
      "The first people to crack it were three young Polish mathematicians: Marian Rejewski, Jerzy Różycki and Henryk Zygalski. Using clever mathematics, they worked out how the machine was wired, and built copies of it. In July 1939, just weeks before the war began, they shared everything with the British and French.",
      "In Britain, the codebreakers worked in secret at a country house called Bletchley Park. One of them was a brilliant, shy mathematician named Alan Turing.",
      "The Germans had made Enigma harder by then, so Turing, with another mathematician, Gordon Welchman, designed a big electric machine called the Bombe. It whirred through thousands of possible settings, looking for ones that could fit.",
      "The trick was to guess a few words that a message probably contained. German weather reports, for example, often began the same way every morning. The Bombe tested which settings could turn the scrambled letters into those words. Once it found the day’s settings, the codebreakers could read that day’s messages.",
      "By the end of the war, about ten thousand people worked at Bletchley Park, in the house and in rows of wooden huts, and most of them were women, running the machines, sorting messages and translating. Everyone had to keep it secret, even from their families, for about thirty years. Reading the enemy’s messages helped protect ships crossing the Atlantic, and historians think it helped shorten the war.",
      "Before the war, Alan Turing had imagined a machine that could carry out any calculation, if given the right instructions. Today we call that idea a computer, and Turing is often called the father of computer science."
    ]
  },
  {
    "id": "vacuum-tubes-to-silicon-chip",
    "title": "From Giant Computers to Tiny Chips",
    "chapter": "Computers",
    "year": 1946,
    "when": "1946–1958",
    "kids": [
      "The first computers were so big they filled a whole room!",
      "They used thousands of glowing glass tubes as switches, turning electricity on and off.",
      "To give it a new job, people plugged in hundreds of cables by hand!",
      "Once, a moth got stuck inside a computer. It was a real bug!",
      "Then scientists invented the transistor: a tiny switch, made of crystal, that never burned out.",
      "Later, they put many transistors together on one little chip.",
      "Today, a tiny chip has billions of switches!",
      "A phone is millions of times more powerful than that room-sized computer!"
    ],
    "connectsTo": [
      "turing-and-enigma-code",
      "a-computer-in-every-home"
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
    "kidPictures": [
      [
        "File:Two women operating ENIAC.gif"
      ],
      [
        "File:Glowing vacuum tubes of Reussenzehn tube audio amplifier c. from 1990s (cropped).jpg"
      ],
      [
        "File:Eniac-panel.jpg"
      ],
      [
        "File:First Computer Bug, 1947.jpg"
      ],
      [
        "File:A replica of the first working transistor 02.jpg"
      ],
      [
        "File:Replica IC.png"
      ],
      [
        "File:Hot off the press — the latest D-Wave wafer of quantum processors and TIME cover story.jpg"
      ],
      [
        "File:White work table with notes, smartphone and laptop (Unsplash).jpg"
      ]
    ],
    "grown": [
      "One of the first electronic computers, called ENIAC, was switched on in the United States in 1945. It was enormous: it filled a big room and weighed about thirty tons. It could do five thousand additions a second, far faster than any person.",
      "It used about eighteen thousand vacuum tubes, glass tubes that worked like electric switches and glowed like small light bulbs. It got so hot that the room needed special cooling, and tubes burned out so often that people had to keep replacing them.",
      "ENIAC didn’t have a keyboard or a screen. To give it a new job, people had to plug hundreds of cables and set thousands of switches by hand. The first programmers were six young women, mathematicians who worked out how to do it without any instructions, because nobody had ever programmed such a machine before.",
      "In 1947, a team at another early computer found a moth stuck in one of its switches, which had stopped it working. They taped the moth into their logbook with a note: \"First actual case of bug being found.\" Engineers already called problems \"bugs\", but the story made the word famous.",
      "That same year, at Bell Labs in New Jersey, three scientists, John Bardeen, Walter Brattain and William Shockley, invented the transistor. It did the same job as a vacuum tube, switching electricity on and off, but it was made from a solid crystal, was much smaller, used far less power and didn’t burn out.",
      "In 1958, an engineer named Jack Kilby had another idea: instead of wiring separate parts together, why not make all of them, transistors and wires, on one single piece of material? A few months later Robert Noyce found a way to do it on a flat chip of silicon, a material made from sand. This was the integrated circuit, or microchip.",
      "Since then, engineers have made transistors smaller and smaller. Chips are made many at a time on round, shiny slices of silicon called wafers. A chip the size of your fingernail can now hold billions of transistors, each far too small to see, even with an ordinary microscope.",
      "The phone in a grown-up’s pocket is millions of times more powerful than ENIAC, which filled a room, and it runs on a battery."
    ]
  },
  {
    "id": "packet-switching-lo-message-1969",
    "title": "The First Internet Message",
    "chapter": "Computers",
    "year": 1969,
    "when": "1969",
    "kids": [
      "Long ago, computers couldn’t talk to each other.",
      "Engineers had an idea: cut messages into little pieces, called packets.",
      "Each piece can travel along a different path.",
      "In 1969, one computer tried to send the word LOGIN to another.",
      "A student typed, while talking on the phone to the other computer’s room.",
      "It sent “L” and “O”, and then the computer crashed!",
      "That was the start of the internet!"
    ],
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
    "kidPictures": [
      [
        "File:NASAComputerRoom7090.NARA.jpg"
      ],
      [
        "File:Packet Switching.gif"
      ],
      [
        "File:A sketch of the ARPANET in December 1969.png"
      ],
      [
        "File:BBN IMP connected computers to Arpanet (7995221220).jpg"
      ],
      [
        "File:Boelter Hall, UCLA.jpg"
      ],
      [
        "File:First-arpanet-imp-log.jpg"
      ],
      [
        "File:Internet map 1024 - transparent, inverted.png"
      ]
    ],
    "grown": [
      "In the 1960s, if two computers wanted to share information, they usually needed one telephone line connecting them all the way from end to end. If one wire along the path was broken, the whole connection failed.",
      "Engineers Paul Baran in the United States and Donald Davies in Britain came up with a cleverer design called packet switching. The sending computer chops a message into small pieces, called packets. It wraps each piece in a digital envelope with an address and a number, and sends them into a network of computers that pass them along, like a relay of mail carriers.",
      "Each packet can travel by whichever path is free. If one road is blocked, it takes another. When all the packets arrive, the receiving computer puts them back in order, using the numbers.",
      "In 1969, the United States government paid for a network to try this out, called ARPANET. Its first two computers were at the University of California, Los Angeles, and at the Stanford Research Institute, about 350 miles away, each connected through a refrigerator-sized box that passed the packets along.",
      "On the night of October 29, 1969, a UCLA student programmer named Charley Kline sat down to send the first message: the word LOGIN. He talked to a programmer at Stanford on an ordinary telephone at the same time, to check that it was working. The room is now a little museum.",
      "He typed L. \"Did you get the L?\" \"We got the L.\" He typed O. \"We got the O.\" He typed G, and the Stanford computer crashed. So the very first message sent on the network that grew into the internet was just \"LO\", as in \"lo and behold\". About an hour later they fixed it and sent the whole word.",
      "Within a few years, the network linked computers across the country, and later across the world. Today the internet still sends everything, videos, messages and games, as little packets, just as Baran and Davies imagined."
    ]
  },
  {
    "id": "a-computer-in-every-home",
    "title": "A Computer in Every Home",
    "chapter": "Computers",
    "year": 1977,
    "when": "1970s–1980s",
    "kids": [
      "Long ago, computers were so big they filled whole rooms.",
      "Then the main part of a computer was squeezed onto one tiny chip.",
      "Two friends, both named Steve, used chips like this to build a little computer by hand.",
      "To buy the parts, one sold his van, and the other sold his calculator!",
      "A shop ordered fifty! They built them at home, partly in the garage.",
      "Next came a computer with a keyboard, a screen, and colors. Families could buy it!",
      "Today, almost every home has a computer."
    ],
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
    "kidPictures": [
      [
        "File:No original caption. (African-American woman computer operator) - NARA - 558656.tif"
      ],
      [
        "File:Intel 8080 1.jpg"
      ],
      [
        "File:Apple-1, 1976, Computer History Museum.jpg"
      ],
      [
        "File:1973 Volkswagen Type 2 (T2) facelift 1.7.jpg"
      ],
      [
        "File:Jobsmovie Los Altos.JPG"
      ],
      [
        "File:Apple II at Musée Bolo.jpg"
      ],
      [
        "File:IBM Thinkpad R51.jpg"
      ]
    ],
    "grown": [
      "For about thirty years after computers were invented, they were giant, expensive machines that filled whole rooms. Only governments, big companies and universities had them, and experts ran them. Most people never touched one.",
      "In the early 1970s, engineers squeezed the main thinking part of a computer, the processor, onto one small chip. Suddenly, a computer could be small enough to sit on a desk, and cheap enough for one person to own. Hobbyists in California started a club, the Homebrew Computer Club, to swap ideas about building their own.",
      "Two friends in the club were both named Steve: Steve Wozniak, a brilliant engineer, and Steve Jobs, who was good at selling ideas. In 1976 Wozniak designed a small computer and built it by hand.",
      "Jobs persuaded a local computer shop to order fifty of them. But they needed money for the parts. Jobs sold his Volkswagen van, and Wozniak sold his expensive calculator.",
      "They and a few friends assembled the computers at the Jobs family’s house, partly in the garage, and called their company Apple. That first computer was just a board of chips; buyers had to add their own keyboard, screen and case, often made of wood.",
      "So Wozniak designed a better one, the Apple II, which came out in 1977 ready to use, with a keyboard and color pictures on a TV screen. People could play games, write, draw and learn to program at home. Other companies made home computers too, and by the 1980s millions of families had one. Time magazine named the computer \"Machine of the Year\" for 1982.",
      "Today, almost every home has computers in it: laptops, tablets, game consoles, even in the television and the car. And the phone in a grown-up’s pocket is a computer far more powerful than the room-sized machines of the past."
    ]
  },
  {
    "id": "gps-and-einsteins-clocks",
    "title": "How a Phone Knows Where It Is",
    "chapter": "Computers",
    "year": 1978,
    "when": "1978",
    "kids": [
      "In 1957, the first satellite beeped as it flew around the Earth.",
      "Scientists listened to the beeps.",
      "As it came closer, the beeps sounded higher, like a passing ambulance siren!",
      "Then they turned it around: if you know where the satellite is, its beeps tell where YOU are!",
      "Today, about thirty GPS satellites circle the Earth.",
      "Each one has a super-accurate clock.",
      "Einstein said clocks up high tick a tiny bit faster. GPS has to fix that every day!",
      "A phone hears the time from several satellites. The tiny delays tell it exactly where it is!"
    ],
    "connectsTo": [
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
    "kidPictures": [
      [
        "File:Sputnik asm.jpg"
      ],
      [
        "File:Erdfunkstelle Raisting 2.jpg"
      ],
      [
        "File:Bedford J1 Ambulance 1966.jpg"
      ],
      [
        "File:Navstar-2F.jpg"
      ],
      [
        "File:GPS-constellation-3D-NOAA.jpg"
      ],
      [
        "File:Ytterbium Optical Lattice Clock purple and green light.png"
      ],
      [
        "File:Spacetime curvature.png"
      ],
      [
        "File:Olkhon Island, GPS navigation, Smartphone, Lake Baikal, Russia.jpg"
      ]
    ],
    "grown": [
      "In October 1957, the Soviet Union launched Sputnik, the first satellite, a shiny metal ball with long antennas. It sent out a steady beep-beep-beep by radio, which anyone with a radio could hear.",
      "At a lab in Maryland, two young scientists, William Guier and George Weiffenbach, listened to it carefully and recorded the beeps.",
      "As Sputnik raced toward them, the beeps sounded slightly higher, and as it moved away, slightly lower, just like the siren of a passing ambulance. By measuring that change, they could work out exactly where the satellite was.",
      "Then their boss asked a clever question: if you know where the satellite is, could you turn it around, and use the beeps to work out where you are? That idea led to the first satellite navigation system, used by the United States Navy to help ships and submarines find their position.",
      "In 1978 the first satellite of a new system, the Global Positioning System, or GPS, was launched. Today about thirty GPS satellites circle the Earth, about 20,000 kilometers up, arranged so that several are always above you, wherever you are.",
      "Each one carries extremely accurate atomic clocks, and constantly broadcasts the exact time and its own position. Timing is everything: light travels about thirty centimeters, about a foot, in a billionth of a second, so the clocks must be incredibly precise.",
      "And here Albert Einstein comes in. His theories say that clocks moving fast tick a little slower, and clocks where gravity is weaker tick a little faster. Up in orbit, the satellites’ clocks gain about 38 millionths of a second every day. If engineers didn’t correct for it, GPS positions would drift by about ten kilometers every day.",
      "A GPS receiver, like the one in a phone, listens to several satellites at once. Each signal takes a tiny moment to arrive, and each arrives at a slightly different time. From those tiny differences, the receiver works out where you are, usually to within a few meters. GPS helps planes, ships, farmers and families find their way, and it is proof that Einstein was right."
    ]
  },
  {
    "id": "undersea-fiber-optic-cables",
    "title": "The Internet Under the Sea",
    "chapter": "Computers",
    "year": 1988,
    "when": "Since 1988",
    "kids": [
      "Most of the internet travels under the sea!",
      "It goes through cables lying on the ocean floor.",
      "Inside are glass threads, thin as a hair, that carry flashes of light.",
      "Special ships lay the cables across the ocean.",
      "If a cable breaks, a ship pulls it up and fixes it.",
      "Sharks have even been seen biting the cables!",
      "Messages cross the ocean in less than a blink!"
    ],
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
    "kidPictures": [
      [
        "File:Submarine cable map umap.png"
      ],
      [
        "File:A steelworker works on an underwater cable. (14836087892).jpg"
      ],
      [
        "File:Optical patchcord.jpg"
      ],
      [
        "File:2024-10-22 01 CABLE INNOVATOR - IMO 9101132 – Victoria, BC CAN.jpg"
      ],
      [
        "File:20140311 Cable-Layer SUBARU at Port of Keelung.jpg"
      ],
      [
        "File:Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 14.jpg"
      ],
      [
        "File:Network equipment and cables organized in a server rack at a modern office environment during the afternoon.jpg"
      ]
    ],
    "grown": [
      "When you video-call someone across the ocean, or watch a show stored on a computer on another continent, the signal almost always travels along the bottom of the sea. Satellites carry only a small part of the world’s internet. Today there are more than five hundred undersea cables, enough to wrap around the Earth more than thirty times.",
      "Near the coast, the cable is buried in the seabed and wrapped in steel armor to protect it from fishing nets and ships’ anchors. In the deep ocean, where nothing disturbs it, it can be as thin as a garden hose.",
      "Inside each cable are fibers of extremely clear glass, each about as thin as a hair. Messages travel along them as flashes of laser light, millions of times a second. The light bounces along inside the fiber, trapped like a ball in a long tube, even around gentle bends.",
      "Laying a cable is a huge job. Special ships carry thousands of kilometers of cable coiled in giant tanks, and slowly unroll it as they cross the ocean, following a route mapped in advance to avoid underwater cliffs and volcanoes.",
      "Sometimes cables break, from earthquakes, landslides under the sea, or anchors. Then a repair ship goes out, hooks the cable from the sea floor, pulls it up to fix it, and lowers it again, just like the crew of the Great Eastern did in 1866.",
      "Sharks have been filmed biting cables, perhaps because they can sense tiny electric fields, which they use to find prey. Cable companies wrapped some cables in extra-tough material, just in case. But anchors and fishing nets cause far more damage than sharks.",
      "The first fiber-optic cable across the Atlantic, in 1988, could carry about forty thousand phone calls at once. Today’s cables carry many thousands of times more, and a message can cross the ocean in a few hundredths of a second, faster than you can blink."
    ]
  },
  {
    "id": "world-wide-web-1989",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Computers were connected by the internet, but finding things was very hard.",
      "At a big science lab, scientists from all over the world needed to share their work.",
      "Tim Berners-Lee had an idea: click on a word, and jump to another page!",
      "His boss wrote on his idea: “Vague but exciting.” And let him try!",
      "He made the first website, on a computer with a sign: DO NOT TURN OFF!",
      "His lab gave the web to everyone, for free.",
      "Today, billions of people use the web every day!"
    ],
    "kidPictures": [
      [
        "File:DEC VT100 terminal.jpg"
      ],
      [
        "File:The Globe of Science and Innovation at CERN photographed by Robbie Conceptuel.png"
      ],
      [
        "File:Araneus trifolium and its web with fog droplets at Twin Peaks in San Francisco.jpg"
      ],
      [
        "File:CERN Computer Center 01.jpg"
      ],
      [
        "File:First Web Server.jpg"
      ],
      [
        "File:Web Browser, Search Engine Page, Gear Cogwheel.png"
      ],
      [
        "File:Tablet computer.jpg"
      ]
    ],
    "title": "The World Wide Web",
    "chapter": "Computers",
    "year": 1989,
    "when": "1989–1993",
    "sources": [
      {
        "title": "World Wide Web",
        "url": "https://en.wikipedia.org/wiki/World_Wide_Web"
      },
      {
        "title": "Tim Berners-Lee",
        "url": "https://en.wikipedia.org/wiki/Tim_Berners-Lee"
      }
    ],
    "grown": [
      "By the 1980s, the internet already connected many computers at universities and labs around the world. But it was hard to use. Information was scattered across different computers, in different formats, and to find anything you had to know exactly where it was and type special commands.",
      "Tim Berners-Lee was a British computer scientist working at CERN, a huge physics laboratory near Geneva, on the border of Switzerland and France. Thousands of scientists from all over the world came and went, each with their own computers and documents. He saw how hard it was for them to share and find information.",
      "In March 1989, he wrote a proposal for a system to link documents together, so that you could click on a word in one document and jump straight to another, even if it was stored on a computer on the other side of the world. These were called links, and the whole system of linked pages was a \"web\", like a spider’s.",
      "His boss, Mike Sendall, wrote three words on the cover of the proposal: \"Vague but exciting.\" And he let Berners-Lee work on it.",
      "By the end of 1990, Berners-Lee had written everything needed: a way to write pages with links, called HTML; a way for computers to ask for pages and send them, called HTTP; an address for every page, a URL; the first web browser; and the first web server, a black computer in his office with a label stuck on it: \"This machine is a server. DO NOT POWER IT DOWN!!\"",
      "In August 1991, he made the web available to everyone on the internet. At first there were just a handful of websites. Then, in April 1993, CERN made an important decision: it gave the web to the world for free, without charging anyone to use the idea. Anyone could build a website or a browser. Soon there were millions of websites.",
      "Today, billions of people use the web every day, to learn, shop, watch videos, play games and keep in touch. When you click a link, you are using Tim Berners-Lee’s idea. You can still visit the very first website, at CERN."
    ]
  },
  {
    "id": "how-ai-learns-pretraining-posttraining",
    "title": "Teaching Computers to Learn",
    "chapter": "Computers",
    "year": 2016,
    "when": "2016",
    "kids": [
      "Computers used to follow rules that people wrote, step by step.",
      "But some things are too hard to write rules for, like spotting a dog in a photo.",
      "So scientists let computers learn from lots and lots of examples.",
      "First, a computer reads a giant library, guessing the next word, over and over.",
      "Then it practices! One computer learned Go by playing millions of games against itself.",
      "In 2016, it beat one of the best players in the world.",
      "Today, computers can learn to talk, draw, and help people.",
      "But they still make mistakes. So people check their work!"
    ],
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
    "kidPictures": [
      [
        "File:Code on computer monitor (Unsplash).jpg"
      ],
      [
        "File:DSC09611a Search and Rescue Dog, Austrian Red Cross Perchtoldsdorf, 2024-10.jpg"
      ],
      [
        "File:Artificial Neural Network with Chip.png"
      ],
      [
        "File:Bookshelves in Hove Library 2025-08-20.jpg"
      ],
      [
        "File:Go (13×13) -- 2021 -- 6737.jpg"
      ],
      [
        "File:Go match (2449562795).jpg"
      ],
      [
        "File:Toy Robot, large.jpg"
      ],
      [
        "File:Magnifying glass with focus on paper.png"
      ]
    ],
    "grown": [
      "For decades, programmers tried to make computers smart by writing step-by-step instructions for every situation: if you see this, do that. That worked well for calculators.",
      "But it fell apart when they tried to get a computer to hold a conversation or recognize a dog in a photo. Dogs come in every shape, color and pose. There are simply too many rules to write by hand.",
      "Modern artificial intelligence, or AI, works differently. Instead of being given rules, it learns from examples. Engineers build a giant network of numbers, loosely inspired by the connections in a brain, and adjust the numbers, a tiny bit at a time, every time it gets something wrong.",
      "The first stage is called pretraining. The computer is fed billions of sentences from books, encyclopedias and the internet. Over and over, it hides the next word in a sentence and tries to guess it. At first it guesses nonsense. After trillions of guesses, it has picked up grammar, facts and patterns of reasoning.",
      "Reading gives broad knowledge, but knowing facts isn’t the same as being good at solving problems. So the second stage is practice, called post-training: the AI is set tasks and rewarded when it does well. A famous example came from the ancient board game Go. A program named AlphaGo studied games played by people, then played millions of games against itself, learning from every win and loss.",
      "In March 2016, in Seoul, AlphaGo played Lee Sedol, one of the best Go players in the world. In one game it made a move so unusual that experts thought it was a mistake. It turned out to be brilliant. AlphaGo won four games to one, though Lee Sedol won one game with a brilliant surprise move of his own.",
      "Today’s AI systems, including ones that can talk with people, use a similar recipe: first read a library to learn the language, then practice to learn how to solve problems, while people teach them to be helpful and careful.",
      "They are powerful tools, but they still make mistakes, sometimes saying wrong things very confidently. So it is important to check their work, just as you would check anyone’s."
    ]
  },
  {
    "id": "goddard-rocket-cabbage-field-1926",
    "title": "The Rocket in the Cabbage Field",
    "chapter": "Space Travel",
    "year": 1926,
    "when": "1926",
    "kids": [
      "A boy named Robert Goddard dreamed of flying to Mars.",
      "Let go of a blown-up balloon, and it zooms away as the air rushes out.",
      "A rocket works the same way: hot gas rushes out the back, and the rocket shoots forward!",
      "People laughed. They said rockets could never work.",
      "So in 1926 he built a small rocket to show them. It flew, and landed in a cabbage field!",
      "He built bigger and bigger rockets in the desert, with fins to steer them.",
      "In 1969, rockets took people to the Moon. The newspaper finally said: sorry, he was right!",
      "Today, rockets fly to space all the time!"
    ],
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
    "kidPictures": [
      [
        "File:OSIRIS Mars true color.jpg"
      ],
      [
        "File:Toy balloons 2011 G2.jpg"
      ],
      [
        "File:RS-68 rocket engine test.jpg"
      ],
      [
        "File:Dr. Goddard Transports Rocket - GPN-2000-001693.jpg"
      ],
      [
        "File:First Flight of a Liquid Propellant Rocket (GSFC 20171208 Archive e002224).jpg"
      ],
      [
        "File:Dr. Goddard Series L-C rocket 1939 springs attached to swivel rocket mount.jpg"
      ],
      [
        "File:Apollo 11 Launch - GPN-2000-000628.jpg"
      ],
      [
        "File:2016 Falcon 9 at Vandenberg Air Force Base.jpg"
      ]
    ],
    "grown": [
      "When Robert Goddard was seventeen, in 1899, he climbed a cherry tree in his backyard in Massachusetts and daydreamed about a machine that could fly to Mars. He said later that when he climbed down, he was a different boy. He spent the rest of his life working on rockets.",
      "How does a rocket work? Blow up a balloon and let it go: the air rushes out of the back, and the balloon zooms forward.",
      "A rocket does the same thing. It burns fuel and blasts hot gas out of the back as hard as it can, and that pushes the rocket forward. It doesn’t need air to push against, so it works even in empty space. Goddard worked out that a rocket burning liquid fuel, gasoline mixed with very cold liquid oxygen, could be much more powerful than old powder rockets, and could be controlled.",
      "In 1920, he wrote a paper saying that a rocket could one day reach the Moon. A New York newspaper mocked him, saying he seemed to lack the knowledge taught in high school, because a rocket would have nothing to push against in space. Goddard, who was shy, mostly stopped talking about his ideas in public, and kept working.",
      "On a snowy day, March 16, 1926, on his aunt’s farm in Auburn, Massachusetts, he set up a strange-looking rocket inside a metal frame. An assistant lit it with a blowtorch on a long pole. For a moment nothing happened. Then it whooshed up, flew for two and a half seconds, rose about 41 feet, and crashed into a cabbage field. It was the first flight of a liquid-fueled rocket.",
      "Goddard went on to build bigger rockets in the deserts of New Mexico, with fins, steering vanes and gyroscopes to keep them flying straight. Some flew more than a mile high. Over his life he received more than two hundred patents.",
      "Goddard died in 1945. On July 17, 1969, the day after Apollo 11 lifted off for the Moon on a giant liquid-fueled rocket, the same newspaper printed a correction to its 1920 editorial, saying it regretted the error.",
      "Today, rockets launch from all over the world, carrying satellites, astronauts and space probes, many times every week. They all work just as Goddard said: by throwing hot gas out of the back."
    ]
  },
  {
    "id": "sputnik-1957",
    "title": "The First Satellite",
    "chapter": "Space Travel",
    "year": 1957,
    "when": "1957",
    "kids": [
      "In 1957, a rocket blasted off with a shiny ball on top.",
      "The ball was called Sputnik. It had four long antennas.",
      "It went so fast that it kept falling around the Earth, without ever hitting the ground!",
      "It went “beep, beep, beep” on the radio.",
      "People looked up at night to see it go by.",
      "After three months, it fell back down, and burned up like a shooting star.",
      "Today, thousands of satellites circle the Earth."
    ],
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
    "kidPictures": [
      [
        "File:Sputnik rocket.jpg"
      ],
      [
        "File:Sputnik-1 full scale model.jpg"
      ],
      [
        "File:The Earth seen from Apollo 17.jpg"
      ],
      [
        "File:Radio amateurs 1950 (262; JOKAVN4A1A49-1).tif"
      ],
      [
        "File:Satellite tracks over Germany 2018 (ann19035b).jpg"
      ],
      [
        "File:2014 Meteor.jpg"
      ],
      [
        "File:STS-134 International Space Station after undocking.jpg"
      ]
    ],
    "grown": [
      "For thousands of years, people looked up at the Moon going around the Earth. Isaac Newton had imagined that if you threw something fast enough, it would fall around the Earth forever, just like the Moon. In the 1950s, rockets finally became powerful enough to try. On October 4, 1957, the Soviet Union launched a rocket from the steppes of Kazakhstan.",
      "On top was a shiny metal ball, about the size of a beach ball, with four long antennas sticking out like whiskers. It was called Sputnik, which means \"fellow traveler\" in Russian.",
      "Sputnik reached orbit and began circling the Earth, about once every hour and a half, more than 200 kilometers up, falling around the Earth just as Newton had imagined.",
      "Inside, a small radio sent out a simple signal: beep, beep, beep. Radio amateurs all over the world tuned in and heard it.",
      "People went out at dawn and dusk to watch for a tiny moving star. Most of what they saw was actually the big empty rocket stage, which was flying around the Earth too, but Sputnik was up there, just ahead of it. In the United States, people were amazed and worried, and a race into space began. NASA was started the next year.",
      "Sputnik’s batteries ran out after three weeks, and it went silent. A few months later, the thin air high up slowed it down, and it fell back and burned up, like a shooting star.",
      "Today, thousands of satellites circle the Earth. They help us forecast the weather, watch over forests and oceans, find our way with GPS, and send phone calls and television around the world. It all started with one little beeping ball."
    ]
  },
  {
    "id": "first-animals-in-orbit-laika-and-enos",
    "title": "Animals in Space",
    "chapter": "Space Travel",
    "year": 1957,
    "when": "1957–1961",
    "kids": [
      "Before people went to space, animals went first.",
      "The first were tiny fruit flies!",
      "A dog named Laika was the first animal to go around the Earth.",
      "Two dogs, Belka and Strelka, flew around the Earth and came home safely.",
      "Later, Strelka had puppies. One was a present for the American president’s daughter!",
      "A chimpanzee named Ham flew into space too, and pulled levers on command.",
      "Animals showed that it was safe for people to go to space."
    ],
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
    "kidPictures": [
      [
        "File:Space Shuttle Columbia launching.jpg"
      ],
      [
        "File:Drosophila melanogaster 53362116.jpg"
      ],
      [
        "File:Albania-stamp-shqiperia-laika-dog.jpg"
      ],
      [
        "File:Belka and Strelka 2020 stamp of Transnistria.jpg"
      ],
      [
        "File:Pushinka, USSR \"Immigration\" Photo.jpg"
      ],
      [
        "File:Chimpanzee Ham in Biopack Couch - cropped.jpg"
      ],
      [
        "File:Vostok 6 capsule on display, 2016.jpg"
      ]
    ],
    "grown": [
      "Before anyone went to space, nobody knew what it would do to a living body. Could you survive the huge push of a rocket launch? Could you breathe, eat and swallow while floating weightless? So the first space travelers were animals.",
      "In 1947, American scientists sent fruit flies up on a rocket, along with some seeds, to see how they handled the radiation high above the air. The flies came back down by parachute, alive. They were the first animals in space.",
      "In November 1957, a month after Sputnik, the Soviet Union launched a dog named Laika. She had been a stray on the streets of Moscow; scientists chose street dogs because they were used to cold and hunger. Laika became the first animal to orbit the Earth. But her spacecraft had been built in a rush, with no way to bring it back, and Laika died after a few hours, when the cabin got too hot. Many people, including the scientists who trained her, felt very sad. Today there is a statue of her in Moscow.",
      "In August 1960, two more dogs, Belka and Strelka, flew around the Earth seventeen times, with mice, rats and plants, and came home safely by parachute. They became famous.",
      "Later, Strelka had puppies. The Soviet leader gave one of them, named Pushinka, \"Fluffy\", as a present to Caroline Kennedy, the daughter of the American president, even though the two countries were rivals. Pushinka had puppies too, in the White House.",
      "The Americans trained chimpanzees. In January 1961 a chimp named Ham flew up into space and back down, pulling levers when lights flashed, to show that a pilot could still do tasks in space. Later that year another chimp, Enos, orbited the Earth twice and splashed down safely in the ocean.",
      "These flights showed that living things could survive launch, floating and coming home. Just a few months after Belka and Strelka, the first person flew into space, in a capsule like this one."
    ]
  },
  {
    "id": "yuri-gagarin-vostok-1-1961",
    "title": "The First Person in Space",
    "chapter": "Space Travel",
    "year": 1961,
    "when": "1961",
    "kids": [
      "A pilot named Yuri Gagarin trained very hard to go to space.",
      "In 1961, he climbed into a little round spaceship on top of a rocket.",
      "“Let’s go!” he called, as the rocket lifted off.",
      "He was the first person ever to go to space!",
      "He flew all the way around the Earth, in less than two hours.",
      "Coming back, it rushed into the air so fast that the air around it glowed red hot!",
      "High above the ground, he jumped out, and came down by parachute in a field.",
      "A farmer saw him. “Don’t be afraid,” he said. “I’ve come from space!”"
    ],
    "connectsTo": [
      "first-animals-in-orbit-laika-and-enos",
      "first-spacewalk-alexei-leonov-1965"
    ],
    "sources": [
      {
        "label": "Wikipedia — Vostok 1",
        "url": "https://en.wikipedia.org/wiki/Vostok_1"
      }
    ],
    "imageArticles": [
      "Vostok (spacecraft)"
    ],
    "kidPictures": [
      [
        "File:Cosmonaut training at Star City.jpg"
      ],
      [
        "File:Vostok spacecraft replica2.jpg"
      ],
      [
        "File:Vostok 8K72K in VDNKh (1).jpg"
      ],
      [
        "File:Top of Atmosphere.jpg"
      ],
      [
        "File:Vostok 1 orbit english.png"
      ],
      [
        "File:Vostok1 descent module (cropped).jpg"
      ],
      [
        "File:Капсула в мемориале на месте приземления первого в мире космонавта Гагарина Ю. А.JPG"
      ],
      [
        "File:Atkarsky District, Saratov Oblast, Russia - panoramio.jpg"
      ]
    ],
    "grown": [
      "Yuri Gagarin grew up in a small village in the Soviet Union. As a boy, during the Second World War, he saw fighter planes land near his home and decided he wanted to fly. He became a jet pilot, and in 1960 he was chosen to train as one of the first cosmonauts, the Russian word for space travelers. The training was hard: spinning in machines, sitting in silent rooms for days, parachute jumps.",
      "Gagarin was short, which helped, because the capsule was small, and he was cheerful and calm. He was chosen to go first. On the morning of April 12, 1961, he climbed into Vostok 1, a ball-shaped capsule on top of a giant rocket.",
      "As it lifted off, he called out, \"Poyekhali!\", which means \"Let’s go!\"",
      "Minutes later he was in orbit, the first person in space, floating weightless and looking down at the Earth. He described the blue haze around its edge and the clouds casting shadows on the ground.",
      "He went once around the whole Earth in about 108 minutes. Most of the flight was controlled automatically from the ground, but he had a sealed envelope with a secret code that would let him take over if he needed to.",
      "Coming back was the most dangerous part. The capsule plunged into the air so fast that its outside glowed with heat, and it spun as it fell. Gagarin was pressed hard into his seat.",
      "As planned, a few miles up, an ejection seat threw him out of the capsule, and he came down under his own parachute, while the capsule landed nearby under a bigger one.",
      "A farmer’s wife and her granddaughter saw a man in an orange suit and a white helmet walking toward them across a field. He told them not to be afraid: \"I’m one of you, a Soviet. I’ve come from space!\" Every year on April 12, people around the world celebrate \"Yuri’s Night\" to remember the first human journey into space."
    ]
  },
  {
    "id": "first-spacewalk-alexei-leonov-1965",
    "title": "The First Spacewalk",
    "chapter": "Space Travel",
    "year": 1965,
    "when": "1965",
    "kids": [
      "Alexei Leonov wanted to do something no one had ever done.",
      "In 1965, he floated out of his spaceship, into space!",
      "He was the first person ever to take a spacewalk.",
      "With no air outside, his suit puffed up like a balloon. He couldn’t get back in!",
      "He let some air out of his suit, and squeezed back inside.",
      "Then they landed in the wrong place: a snowy forest! They waited two cold nights for help.",
      "He had taken colored pencils, and made the first drawing in space!",
      "Today, astronauts take spacewalks to fix the space station."
    ],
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
      "Voskhod (spacecraft)"
    ],
    "kidPictures": [
      [
        "File:1980 CPA 5064.jpg"
      ],
      [
        "File:Soviet Union-1965-Stamp-0.10. Voskhod-2. First Spacewalk.jpg"
      ],
      [
        "File:Bruce McCandless II during EVA in 1984.jpg"
      ],
      [
        "File:Leonov suit.jpg"
      ],
      [
        "File:Voskhod-2 airlock and spacesuit.jpg"
      ],
      [
        "File:Winter-boreal-forest-Trondheim.jpg"
      ],
      [
        "File:Colored pencils chevre.jpg"
      ],
      [
        "File:Sellers translating along truss during EVA-3 on STS-121.jpg"
      ]
    ],
    "grown": [
      "Alexei Leonov was a Soviet pilot who also loved to paint. In 1965 he was chosen for a daring new task: to be the first person ever to step outside a spaceship, into open space.",
      "On March 18, 1965, Leonov and his crewmate Pavel Belyayev flew into orbit in a spacecraft called Voskhod 2. It had a special inflatable tunnel on its side, called an airlock. Leonov climbed into it, the air was let out, and the outer hatch opened. He pushed off and floated out, tied to the ship by a cord about five meters long.",
      "Below him the Earth was turning; he could see the Black Sea and the Mediterranean. It was completely silent, except for his own breathing and heartbeat. He floated, spinning slowly, for about twelve minutes, the first human being outside a spacecraft.",
      "Then came the scary part. In the vacuum of space, his spacesuit had puffed up like a balloon. It was so stiff that his hands slid out of his gloves and his feet out of his boots, and he couldn’t fit back into the narrow airlock.",
      "Without telling the ground, he let some of the air out of his suit, which was dangerous, until it was soft enough to bend. He squeezed in head first, then had to curl around inside the tight tunnel to close the hatch. By the time he got back, he was soaked in sweat.",
      "Their troubles weren’t over. The automatic landing system failed, so they had to steer back to Earth by hand, and they landed far off course, deep in a snowy forest in the Ural Mountains. They spent two freezing nights in the woods, with wolves nearby, before rescuers on skis reached them.",
      "Leonov had taken colored pencils into space, and made the first drawing in space, of a sunrise over the Earth. Later in life he became a well-known painter of space scenes.",
      "Today, astronauts make spacewalks regularly, to build and repair the International Space Station, in suits designed with the lessons learned on that first walk."
    ]
  },
  {
    "id": "apollo-8-and-earthrise-1968",
    "title": "Earthrise",
    "chapter": "Space Travel",
    "year": 1968,
    "when": "1968",
    "kids": [
      "In 1968, three astronauts flew to the Moon for the first time.",
      "They were the first people to see the whole Earth, round like a ball.",
      "They flew around and around the Moon.",
      "Then they saw the Earth rising over the Moon!",
      "One of them took a picture. It’s one of the most famous pictures ever.",
      "On Christmas Eve, millions of people watched them on TV, from the Moon!",
      "It showed how small and beautiful our Earth is."
    ],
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
    "kidPictures": [
      [
        "File:Apollo 8 liftoff.jpg"
      ],
      [
        "File:AS08-16-2593 remastered.jpg"
      ],
      [
        "File:High altitude oblique view of lunar surface taken from Apollo 8 spacecraft (as08-12-2209).jpg"
      ],
      [
        "File:AS08-13-2329.jpg"
      ],
      [
        "File:Earthrise - Apollo 8 (39292646471).png"
      ],
      [
        "File:Bush TV62 television set, UK, 1956.jpg"
      ],
      [
        "File:The Earth seen from Apollo 17.jpg"
      ]
    ],
    "grown": [
      "By 1968, astronauts had flown around the Earth many times, but no one had ever left it behind. In December 1968, three American astronauts, Frank Borman, Jim Lovell and Bill Anders, set out to be the first people to fly all the way to the Moon. On December 21, the giant Saturn V rocket lifted them off.",
      "For three days they coasted through space. They were the first people to see the whole Earth as a round ball, small enough to cover with a thumb held at arm’s length.",
      "On December 24, they fired their engine to slow down and went into orbit around the Moon. When they went behind it, they lost radio contact with Earth, and everyone in Mission Control waited anxiously until their signal came back. They were the first people to see the far side of the Moon with their own eyes. They circled it ten times, photographing its gray, cratered surface.",
      "On their fourth orbit, Bill Anders suddenly saw something over the gray horizon: the Earth, blue and white, rising over the Moon. \"Oh my God! Look at that picture over there!\"",
      "He grabbed a camera loaded with color film and took a photograph. That photo, called Earthrise, became one of the most famous pictures ever taken.",
      "On Christmas Eve, the crew sent a television broadcast from Moon orbit, showing the Moon’s surface and reading from the Bible. It was watched by hundreds of millions of people around the world, at the end of a very troubled year.",
      "They splashed down safely in the Pacific Ocean on December 27. Anders later said: \"We came all this way to explore the Moon, and the most important thing is that we discovered the Earth.\" Many people say Earthrise helped people see the need to take care of our planet."
    ]
  },
  {
    "id": "apollo-11-first-moon-landing-1969",
    "title": "Landing on the Moon",
    "chapter": "Space Travel",
    "year": 1969,
    "when": "1969",
    "kids": [
      "In 1969, a giant rocket blasted off for the Moon.",
      "Two astronauts flew down to the Moon in a little lander called Eagle.",
      "On the way down, the computer kept beeping alarms! Engineers said: keep going!",
      "There were big rocks, so they had to find a flat place to land.",
      "With fuel running out: “The Eagle has landed!”",
      "Then they took the first steps on the Moon!",
      "They left a sign: “We came in peace for all mankind.”",
      "Their footprints are still there. A spacecraft has even photographed their tracks!"
    ],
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
    "kidPictures": [
      [
        "File:Apollo 11 Launch2.jpg"
      ],
      [
        "File:Eagle In Lunar Orbit - GPN-2000-001210.jpg"
      ],
      [
        "File:Apollo DSKY CHM.agr.jpg"
      ],
      [
        "File:Apollo 17 Harrison H. Schmitt and Tracy's Rock - AS17-140-21493+AS17-140-21497 2025.jpg"
      ],
      [
        "File:Apollo 11 Lunar Lander - 5927 NASA.jpg"
      ],
      [
        "File:Apollo 11 bootprint 2.jpg"
      ],
      [
        "File:Apollo 11 plaque closeup on Moon.jpg"
      ],
      [
        "File:Apollo 11 Landing site 2xenlarge.png"
      ]
    ],
    "grown": [
      "In 1961, the American president, John F. Kennedy, set a goal: to land a person on the Moon and bring them safely back before the end of the decade. Hundreds of thousands of people worked on it for eight years. On July 16, 1969, the giant Saturn V rocket, as tall as a 36-story building, lifted off with three astronauts: Neil Armstrong, Buzz Aldrin and Michael Collins.",
      "Four days later, they were orbiting the Moon. Collins stayed in the command ship, Columbia, while Armstrong and Aldrin climbed into the small lunar lander, named Eagle, and headed down.",
      "The landing nearly went wrong. Alarms kept going off on Eagle’s small computer, because it was overloaded with work. In Houston, a young engineer quickly worked out that it was still safe to keep going, and Mission Control told the astronauts to continue.",
      "Then Armstrong saw that the computer was taking them toward a crater full of boulders as big as cars. He took over the controls and flew Eagle low over the surface, looking for a flat place, while the fuel ran lower and lower.",
      "With less than a minute of fuel left, he set it down gently. \"Houston, Tranquility Base here. The Eagle has landed.\"",
      "A few hours later, Armstrong climbed down the ladder and stepped onto the Moon. \"That’s one small step for man, one giant leap for mankind,\" he said. About 600 million people watched on television. Aldrin followed him. They could bounce in the Moon’s low gravity, where everything weighs one-sixth as much as on Earth.",
      "They spent about two and a half hours outside. They planted a flag, set up experiments, and collected rocks and soil to bring home. On Eagle’s leg, they left a plaque that says: \"Here men from the planet Earth first set foot upon the Moon, July 1969 A.D. We came in peace for all mankind.\"",
      "Then they flew back up, joined Collins, and splashed down in the Pacific Ocean on July 24. Twelve people walked on the Moon between 1969 and 1972. Because there is no wind or rain on the Moon, their footprints are probably still there, and a spacecraft orbiting the Moon has photographed the landing sites, with the astronauts’ paths still visible."
    ]
  },
  {
    "id": "apollo-13-1970",
    "title": "Apollo 13: The Trip Home",
    "chapter": "Space Travel",
    "year": 1970,
    "when": "1970",
    "kids": [
      "In 1970, three astronauts blasted off for the Moon in Apollo 13.",
      "Far from Earth: bang! An oxygen tank exploded. “Houston, we’ve had a problem.”",
      "Their ship was losing air, power, and water. Now they just had to get home.",
      "They couldn’t turn around. They had to swing around the Moon to head back.",
      "They squeezed into the little Moon lander, built for two people for two days.",
      "To save power, they turned almost everything off. It got as cold as a fridge!",
      "Their breath was filling the air with a bad gas, and the air filters didn’t fit!",
      "Engineers on Earth invented a fix from a bag, cardboard, and tape. The astronauts built it!",
      "At last they fell back through the air, in a fiery ride. The radio went silent.",
      "Then: parachutes! They splashed down safely in the ocean. Everyone came home!"
    ],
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
    "kidPictures": [
      [
        "File:Apollo 13 liftoff-KSC-70PC-160HR.jpg"
      ],
      [
        "File:Apollo 13 Service Module - AS13-59-8500.jpg"
      ],
      [
        "File:Apollo 13 passing Moon.jpg"
      ],
      [
        "File:Back side of the Moon AS16-3021.jpg"
      ],
      [
        "File:Apollo 13 Lunar Module.jpg"
      ],
      [
        "File:Lunar module Eagle in Prague 05.jpg"
      ],
      [
        "File:APOLLO 13 LITHIUM HYDROXIDE CANISTER.jpg"
      ],
      [
        "File:Apollo 13 LM with Mailbox.jpg"
      ],
      [
        "File:Progress MS-02 reentry plasma trail.jpg"
      ],
      [
        "File:Apollo 13 Recovery Area - GPN-2002-000052.jpg"
      ]
    ],
    "grown": [
      "In April 1970, three astronauts, Jim Lovell, Jack Swigert and Fred Haise, were flying toward the Moon on Apollo 13. It was supposed to be the third Moon landing.",
      "On the third day, more than two hundred thousand miles from home, there was a loud bang, the spacecraft shook, and warning lights lit up. Swigert radioed: \"Houston, we’ve had a problem.\" An oxygen tank had blown apart, and part of the side of the ship was torn away.",
      "The main spaceship, Odyssey, was losing its oxygen, its electricity and its water. They couldn’t land on the Moon anymore. Their new mission was simply to get home alive.",
      "They couldn’t just turn around; they were going too fast. They had to swing around the Moon and use its gravity to sling them back toward Earth, passing behind the Moon, out of radio contact.",
      "They climbed into the small lunar lander, Aquarius, which became their lifeboat. It was built to keep two astronauts alive for two days on the Moon, not three men for four days in space.",
      "To save power, they shut almost everything off, even the heaters. It became very cold, close to freezing, and water dripped down the walls. They could hardly sleep.",
      "Then a quiet, dangerous problem began. Every breath the astronauts breathed out added carbon dioxide to the air. Too much would poison them. The lander’s canisters that soak it up were filling. The main ship had spare canisters, but they were square, and the lander’s holes were round: a square peg in a round hole.",
      "In Mission Control in Houston, engineers gathered every item the astronauts had on board and spread them on a table. They worked out a way to make an adapter using a plastic bag, the cardboard cover of a flight manual, a hose from a spacesuit, and lots of gray tape. They read the instructions up to the crew, step by step, and the astronauts built it. It worked.",
      "There were more problems to solve, like how to restart the cold, powered-down main ship for the trip through the air, using very little electricity. On April 17, millions of people held their breath as the capsule went silent behind its fiery reentry, for longer than expected.",
      "Then the parachutes opened, and Apollo 13 splashed down safely in the Pacific Ocean. It’s been called a \"successful failure\": they never reached the Moon, but everyone came home, thanks to teamwork and clever thinking."
    ]
  },
  {
    "id": "voyager-missions-grand-tour",
    "title": "A Tour of the Giant Planets",
    "chapter": "Space Travel",
    "year": 1977,
    "when": "1977",
    "kids": [
      "Once in a long, long time, the giant planets line up.",
      "In 1977, two spacecraft called Voyager set off to visit them.",
      "They saw Jupiter’s giant storm, and volcanoes on its moon!",
      "They flew past Saturn and its rings.",
      "Voyager 2 visited blue Uranus and Neptune too.",
      "They carry a golden record with sounds and music from Earth.",
      "From far away, Voyager took a picture of Earth: a tiny pale blue dot!",
      "The Voyagers are still flying between the stars, almost fifty years later!"
    ],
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
    "kidPictures": [
      [
        "File:Quartet of Ringed Giants - Jupiter, Saturn, Uranus and Neptune - NASA-ESA JWST Webb Space Telescope (53100897700).png"
      ],
      [
        "File:Voyager spacecraft.jpg"
      ],
      [
        "File:Great Red Spot From Voyager 1.jpg"
      ],
      [
        "File:Saturn during Equinox.jpg"
      ],
      [
        "File:Neptune Full.jpg"
      ],
      [
        "File:The Sounds of Earth Record Cover - GPN-2000-001978.jpg"
      ],
      [
        "File:Pale Blue Dot.png"
      ],
      [
        "File:Goldstone DSN antenna.jpg"
      ]
    ],
    "grown": [
      "In the 1960s, a young scientist named Gary Flandro noticed something special. In the late 1970s, the four giant outer planets, Jupiter, Saturn, Uranus and Neptune, would line up on the same side of the Sun, which happens only about once every 176 years. A spacecraft could fly past Jupiter and use its gravity like a slingshot to throw it on to Saturn, and from there to Uranus and Neptune. This was called the Grand Tour.",
      "NASA built two spacecraft, Voyager 1 and Voyager 2, each about the size of a small car, with a big dish antenna to talk to Earth. They were launched in 1977. Because the outer planets are so far from the Sun, they ran on electricity from a special nuclear battery instead of solar panels.",
      "In 1979 the Voyagers flew past Jupiter. They saw its Great Red Spot, a storm bigger than the Earth, up close. They discovered that Jupiter’s moon Io has active volcanoes, the first ever found anywhere except Earth, shooting material high into space.",
      "Then they flew on to Saturn, and sent back amazing pictures of its icy rings, which turned out to be made of thousands of thin ringlets.",
      "Voyager 1 then headed out of the solar system. Voyager 2 kept going on the Grand Tour. In 1986 it flew past Uranus, and in 1989 past Neptune, a deep blue world with the fastest winds in the solar system. It is still the only spacecraft ever to visit those two planets.",
      "Each Voyager carries a golden record, like an old music album, in case anyone out there ever finds it. It holds greetings in 55 languages, music from around the world, and sounds of Earth, like rain, birds, a baby crying and a kiss, with instructions on the cover for how to play it.",
      "In 1990, from about six billion kilometers away, Voyager 1 turned its camera back and took a picture of the Earth: a tiny pale blue dot, smaller than a pixel, in a ray of sunlight. The astronomer Carl Sagan said that everyone who ever lived, lived on that little dot.",
      "Voyager 1 is now the farthest human-made object, more than 25 billion kilometers away. A radio message from Earth takes nearly a day to reach it, sent by giant dish antennas. Both Voyagers have left the Sun’s neighborhood and are traveling between the stars, still sending faint signals home."
    ]
  },
  {
    "id": "hubble-space-telescope-repair-1993",
    "title": "Fixing a Telescope in Space",
    "chapter": "Space Travel",
    "year": 1993,
    "when": "1993",
    "kids": [
      "Stars look blurry through the air, so people put a telescope in space.",
      "But Hubble’s first pictures were blurry!",
      "Its big mirror was the wrong shape, by a tiny bit.",
      "Astronauts flew up to give it “glasses.”",
      "They fixed it on long spacewalks.",
      "Now Hubble takes amazing pictures of space!",
      "It looked at a tiny dark patch of sky for ten days, and found thousands of galaxies!"
    ],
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
    "kidPictures": [
      [
        "File:SM2 Hubble in Free Orbit (44823156584).jpg"
      ],
      [
        "File:Images of Spiral Galaxy M100 Before and After Hubble's First Servicing Mission (1995-49-376).jpg"
      ],
      [
        "File:The Hubble Space Telescope Mirror (stmirror).tiff"
      ],
      [
        "File:Hubble at the Close of Servicing Mission 1 (1993) (4539).jpg"
      ],
      [
        "File:Astronauts Thornton and Akers during STS-61 Spacewalk (28051113551).jpg"
      ],
      [
        "File:Pillars of creation 2014 HST WFC3-UVIS full-res denoised.jpg"
      ],
      [
        "File:The Hubble Deep Field (opo9601a1).jpg"
      ]
    ],
    "grown": [
      "When we look at the stars from the ground, we look through the air, which is always moving and shimmering. That’s why stars twinkle, and why even big telescopes on Earth see them a little blurry. In April 1990, the space shuttle Discovery carried the Hubble Space Telescope into orbit, above the air. It was the size of a school bus, with a mirror 2.4 meters across.",
      "Everyone was excited. But when the first pictures came back, they were blurry.",
      "The problem was the mirror. It had been ground to the wrong shape, too flat at the edges by about one-fiftieth of the thickness of a human hair. A tiny mistake in a measuring tool had caused it. Comedians made jokes about the billion-dollar telescope that couldn’t see.",
      "Hubble had been designed so astronauts could visit and repair it. Engineers couldn’t fix the mirror, but they could give Hubble glasses: a set of small mirrors bent in exactly the opposite way, to cancel out the error.",
      "In December 1993, seven astronauts flew up on the space shuttle Endeavour. They caught Hubble with the shuttle’s robot arm and held it in the cargo bay. Over five long spacewalks, working in bulky suits and gloves, they installed the corrective optics, a new camera and new solar panels.",
      "When the new pictures came back, they were sharp and beautiful. Scientists said it had been fixed beyond their wildest hopes. Astronauts visited four more times to repair and upgrade it. Hubble has photographed stars being born, planets around other stars and galaxies colliding.",
      "In 1995, Hubble stared for ten days at a tiny, dark, empty-looking patch of sky, about as big as a tennis ball seen from a hundred meters away. It found it full of about three thousand galaxies, some so far away that their light has been traveling for more than twelve billion years."
    ]
  },
  {
    "id": "mars-rovers-and-ingenuity-helicopter",
    "title": "Robots on Mars",
    "chapter": "Space Travel",
    "year": 2004,
    "when": "2004–2021",
    "kids": [
      "Mars is a cold, red, dusty planet.",
      "People sent robots with wheels, called rovers, to explore it.",
      "They landed inside giant airbags, bouncing across the ground like beach balls!",
      "One rover, Opportunity, was meant to last 90 days. It kept going for 14 years!",
      "It found rocks that showed Mars once had water.",
      "A bigger rover was lowered down on ropes by a flying rocket crane!",
      "A newer rover brought a tiny helicopter called Ingenuity.",
      "Ingenuity was the first helicopter to fly on another planet!"
    ],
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
    "kidPictures": [
      [
        "File:OSIRIS Mars true color.jpg"
      ],
      [
        "File:NASA Mars Rover.jpg"
      ],
      [
        "File:Airbags des rovers Spirit et Opportunity.jpg"
      ],
      [
        "File:PIA22928-MarsOpportunityRover-BackTrackView-20100804.jpg"
      ],
      [
        "File:Blueberries eagle.gif"
      ],
      [
        "File:Sky Crane - Curiosity.jpg"
      ],
      [
        "File:Mars 2020 selfie containing both perseverance rover and ingenuity.gif"
      ],
      [
        "File:Ingenuity's First Black-and-White Image From the Air.jpg"
      ]
    ],
    "grown": [
      "Mars is a cold, dusty desert planet, red because its soil is full of rust. Scientists wanted to know: did Mars ever have water, and could anything ever have lived there?",
      "To find out, NASA sent robots on wheels, called rovers. They are driven from Earth, but a message takes several minutes to get there, so rovers have to be careful and partly drive themselves.",
      "In January 2004, two rovers named Spirit and Opportunity landed on opposite sides of Mars. Each was about the size of a golf cart and ran on solar panels. They landed wrapped in giant airbags, bouncing across the ground like beach balls before rolling to a stop.",
      "They were designed to work for about ninety days. Opportunity kept going for more than fourteen years. Dust covered its solar panels, but sometimes the wind blew them clean again. It drove more than 45 kilometers, longer than a marathon. In 2018, a huge dust storm covered the whole planet and blocked the sunlight. Opportunity fell silent, and never woke up again.",
      "It found rocks and tiny round pebbles, nicknamed \"blueberries\", that could only have formed in water: proof that Mars once had lakes or wet ground.",
      "In 2012, a much bigger rover, Curiosity, as big as a car, landed. It was too heavy for airbags, so a hovering \"sky crane\" with rockets lowered it to the ground on cables, then flew away. Curiosity takes selfies with a camera on its arm.",
      "In February 2021, another rover, Perseverance, landed the same way. It is collecting rock samples in little tubes, which might one day be brought back to Earth. And it carried a passenger: a tiny helicopter called Ingenuity, weighing less than two kilograms.",
      "Flying on Mars is very hard because the air is so thin, about one percent as thick as on Earth, so the blades have to spin incredibly fast. On April 19, 2021, Ingenuity rose about three meters, hovered and landed: the first powered flight on another planet. It carried a tiny piece of fabric from the Wright brothers’ first airplane. It was supposed to fly five times. It flew 72 times."
    ]
  },
  {
    "id": "rosetta-and-philae-comet-landing-2014",
    "title": "Landing on a Comet",
    "chapter": "Space Travel",
    "year": 2014,
    "when": "2014",
    "kids": [
      "Comets are big balls of ice and dust flying through space.",
      "A spacecraft called Rosetta flew for ten years to reach one.",
      "The comet was shaped like a giant rubber duck!",
      "Rosetta dropped a little lander called Philae onto the comet.",
      "Philae bounced, and landed in the shadow of a cliff.",
      "It sent back pictures from the surface of a comet!",
      "Then its battery ran out. Two years later, Rosetta spotted it, stuck in a dark crack.",
      "At the end, Rosetta gently landed on the comet too, next to its little friend."
    ],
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
    "kidPictures": [
      [
        "File:Comet Hale-Bopp 1995O1.jpg"
      ],
      [
        "File:Rosetta spacecraft (transparent bg, rotated).png"
      ],
      [
        "File:Rosetta view of comet 67P-Churyumov–Gerasimenko (eso2001c).tiff"
      ],
      [
        "File:Rosetta and Philae at comet (11206755953).jpg"
      ],
      [
        "File:Philae’s primary landing site (15222687716).png"
      ],
      [
        "File:Philae s first touchdown seen by Rosetta s NavCam.gif"
      ],
      [
        "File:Philae found (36151637845).jpg"
      ],
      [
        "File:Comet 67P True color.jpg"
      ]
    ],
    "grown": [
      "Comets are big lumps of ice and dust left over from when the planets formed, more than four and a half billion years ago. When a comet comes close to the Sun, its ice turns to gas and blows out into a glowing tail. Scientists wanted to study one up close, to learn what the early solar system was made of.",
      "In 2004, the European Space Agency launched a spacecraft called Rosetta, with a small lander, about the size of a washing machine, called Philae, riding on its side. To catch the comet, Rosetta had to swing past Earth three times and Mars once, and travel for ten years. For part of the trip it was so far from the Sun that it was put to sleep for more than two and a half years to save power.",
      "In August 2014, Rosetta finally reached the comet, called 67P, and went into orbit around it. The comet turned out to be shaped like a giant rubber duck, about four kilometers long, with cliffs, boulders and pits.",
      "On November 12, 2014, Rosetta released Philae, which drifted down for seven hours. The comet’s gravity is so weak that Philae weighed about as much as a sheet of paper there, so it had harpoons to anchor itself.",
      "But the harpoons didn’t fire. Philae touched down, bounced up almost a kilometer high, floated for two hours, bounced again, and finally came to rest on its side, in the shadow of a cliff.",
      "In the shade, its solar panels couldn’t get enough sunlight. The team had about 60 hours of battery power, and they raced to run as many experiments as possible. Philae drilled, sniffed and measured, and sent back the first pictures from the surface of a comet.",
      "Then its battery ran out, and it went to sleep. It woke briefly the next year, as the comet came closer to the Sun. In September 2016, Rosetta finally spotted it in a photograph, wedged in a dark crack.",
      "Rosetta studied the comet for two years, and found ingredients of life, like simple building blocks of proteins. In September 2016, it ended its mission by gently landing on the comet too, sending pictures all the way down."
    ]
  },
  {
    "id": "rockets-that-land-booster-recovery",
    "title": "Rockets That Land",
    "chapter": "Space Travel",
    "year": 2015,
    "when": "2015",
    "kids": [
      "Rockets used to be thrown away after just one flight.",
      "Engineers wondered: could a rocket land and fly again?",
      "Landing a rocket is like balancing a giant broomstick!",
      "The first tries ended in crashes.",
      "In 2015, a rocket came down and landed standing up!",
      "Some even land on a ship, far out in the ocean!",
      "Now rockets land and fly again and again."
    ],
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
      "Falcon 9 booster B1019",
      "Falcon 9 Full Thrust"
    ],
    "kidPictures": [
      [
        "File:CRS-9 mission (28348649546).jpg"
      ],
      [
        "File:2016 Falcon 9 at Vandenberg Air Force Base.jpg"
      ],
      [
        "File:Launch of Falcon 9 carrying CRS-6 Dragon (17170624642).jpg"
      ],
      [
        "File:Falcon 9 first stage attempts landing on ASDS after CRS-6 (17170624412).jpg"
      ],
      [
        "File:CRS-6 first stage booster landing attempt.jpg"
      ],
      [
        "File:CRS-8 (26239020092).jpg"
      ],
      [
        "File:Falcon Heavy Side Boosters landing on LZ1 and LZ2 - 2018 (25254688767).jpg"
      ]
    ],
    "grown": [
      "For more than fifty years, rockets were used only once. After the big lower part, called the booster, burned its fuel and pushed the spaceship up, it dropped away and fell into the ocean, or burned up. Imagine building a new airplane for every flight and throwing it away afterwards. That’s one reason going to space was so expensive.",
      "Engineers had long dreamed of rockets that could land and fly again. In the 2000s, a few new companies set out to bring the booster back down and land it upright, standing on its legs, ready to fly again.",
      "It is a bit like balancing a broomstick on your hand, but the broomstick is as tall as a 14-story building, falling at hundreds of miles an hour. To land, the booster flips around, relights its engines to slow down, steers through the air with little metal fins shaped like waffles, unfolds four legs, and fires its engine one last time to touch down gently.",
      "The first tries ended in fiery crashes, tipping over or running out of fuel. The engineers learned something from every one.",
      "In November 2015, a small rocket called New Shepard flew to the edge of space and landed back upright. A month later, on December 21, 2015, the booster of a much bigger rocket, a Falcon 9 that had just sent satellites into orbit, came back down and landed standing up in Florida.",
      "When a rocket goes very far and fast, it doesn’t have enough fuel to fly back to the launch site. So it lands on a flat ship waiting far out in the ocean, which sails it home. The first ocean landing worked in 2016.",
      "Today, landing and reusing boosters is routine. Some boosters have flown more than twenty times, and sometimes two land side by side at the same moment. Like reusing an airplane instead of throwing it away, it has made launching satellites much cheaper."
    ]
  },
  {
    "id": "james-webb-space-telescope-unfolding",
    "title": "The Telescope That Unfolded Itself",
    "chapter": "Space Travel",
    "year": 2021,
    "when": "2021",
    "kids": [
      "Scientists wanted a giant telescope to see the very first stars.",
      "Its gold mirror was too big to fit in a rocket!",
      "So it was folded up, like paper.",
      "It launched on Christmas Day, far beyond the Moon. Nobody could go there to fix it!",
      "In space, it unfolded itself, one piece at a time.",
      "Everything worked!",
      "Now it takes amazing pictures of faraway space.",
      "It sees galaxies so far away, their light set off soon after the universe began!"
    ],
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
    "kidPictures": [
      [
        "File:JWST spacecraft model 2.png"
      ],
      [
        "File:James Webb Primary Mirror.jpg"
      ],
      [
        "File:JWST's Golden Mirror Revealed (26629435941).jpg"
      ],
      [
        "File:Ariane 5 with James Webb Space Telescope Prelaunch (ariane 5 rollout with jwst a).tiff"
      ],
      [
        "File:James Webb telescope sunshield.jpg"
      ],
      [
        "File:James Webb Space Telescope (webb telescope-orig).jpg"
      ],
      [
        "File:NASA’s Webb Reveals Cosmic Cliffs, Glittering Landscape of Star Birth - Flickr - James Webb Space Telescope (1).png"
      ],
      [
        "File:Webb's First Deep Field.jpg"
      ]
    ],
    "grown": [
      "The bigger a telescope’s mirror, the more faint light it can catch, and the farther it can see. After Hubble, astronomers wanted a telescope that could see the very first stars and galaxies, which formed soon after the universe began. Their light is so old and stretched that it has turned into infrared light, invisible to our eyes, a kind of heat.",
      "So engineers designed the James Webb Space Telescope, with a gold-coated mirror 6.5 meters across, almost three times as wide as Hubble’s. Gold reflects infrared light very well. But no rocket is wide enough to carry a mirror that big.",
      "So the engineers designed the telescope to fold up, like origami. The mirror was made of eighteen hexagon-shaped pieces, and its two sides folded back. The telescope also needed a giant sunshield, as big as a tennis court, to keep it extremely cold, about minus 230 degrees Celsius, so its own heat wouldn’t blind it. That folded up too.",
      "Webb was launched on Christmas Day 2021, on a rocket from French Guiana in South America. It was going to a spot about 1.5 million kilometers from Earth, much too far for astronauts to visit and fix it. Everything had to work perfectly the first time. Engineers counted 344 steps that, if any one failed, could ruin the mission.",
      "Over the next two weeks, the telescope unfolded itself, piece by piece. The sunshield unrolled, and its five thin layers stretched tight, one at a time. The mirror swung open.",
      "Then, over months, tiny motors adjusted the eighteen mirror pieces, by less than the width of a hair, until they worked together like one perfect mirror. Everything worked, and the engineers who had worked on it for more than twenty years cheered.",
      "In July 2022, Webb’s first pictures were released, showing glittering clouds where stars are born and thousands of galaxies in a tiny patch of sky.",
      "Since then, Webb has seen galaxies that formed only a few hundred million years after the universe began, much earlier than anyone expected, and has studied the air of planets around other stars, looking for water and other clues."
    ]
  },
  {
    "id": "vikings-in-america-lanse-aux-meadows",
    "title": "The Vikings Reach America",
    "chapter": "Explorers",
    "year": 1000,
    "when": "About 1000",
    "kids": [
      "Long ago, Viking sailors crossed the ocean in wooden ships.",
      "Erik the Red settled icy Greenland. He named it “green” so people would want to come!",
      "A sailor, blown off course in a storm, saw a strange forest coast to the west.",
      "Erik’s son, Leif Erikson, sailed west to see it.",
      "He found a land with forests and meadows. He called it Vinland.",
      "Vikings tried to live there. A baby was born! But after a few years, they went home.",
      "Old stories told all this. But was it true?",
      "In 1960, explorers found the Vikings’ houses in Canada!",
      "A storm on the Sun marked one tree ring. Counting from it, the wood was cut in 1021!"
    ],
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
    "kidPictures": [
      [
        "File:Osebergskipet 2016.jpg"
      ],
      [
        "File:Greenland southwest coast - 6.jpg"
      ],
      [
        "File:William Bradford - Labrador Coast - 1965.234 - Cleveland Museum of Art.tiff"
      ],
      [
        "File:Christian Krohg - Leiv Eirikson discovering America - Google Art Project.jpg"
      ],
      [
        "File:L'Anse Aux Meadows, Newfoundland (ASTER).jpg"
      ],
      [
        "File:Viking House outside of Selfoss (29223622317).jpg"
      ],
      [
        "File:Flateyjarbok Olaf Tryggvason.jpg"
      ],
      [
        "File:L'Anse aux Meadows, entrance to long house.jpg"
      ],
      [
        "File:Tree rings, Cairn Wood, Craigantlet (February 2015) - geograph.org.uk - 4350210.jpg"
      ]
    ],
    "grown": [
      "More than a thousand years ago, the Norse people of Scandinavia, often called Vikings, were some of the best sailors in the world. Their long wooden ships were light and flexible, and could cross open ocean or row up shallow rivers. They sailed west across the stormy North Atlantic and settled Iceland.",
      "Around the year 985, a man called Erik the Red led settlers from Iceland to Greenland. He gave it its friendly name, the stories say, so that others would want to come. They built farms along its southern fjords, where summers were just warm enough to keep cows and sheep.",
      "Old stories from Iceland, called sagas, written down about two hundred years later, tell what happened next. A sailor named Bjarni, blown off course on his way to Greenland, saw a strange, wooded coast further west. He didn’t land.",
      "Erik’s son, Leif Erikson, decided to go and see. Around the year 1000, he bought Bjarni’s ship and sailed west with a crew of about thirty-five.",
      "Leif found three lands. He called the first Helluland, \"flat-stone land\"; the second Markland, \"forest land\"; and the third Vinland, \"wine land\", because, the saga says, they found wild grapes there. They built houses and spent the winter.",
      "Other Norse sailors followed and tried to settle in Vinland, bringing cattle. A baby boy named Snorri was born there, the first European child born in America. But they quarreled and fought with the people who already lived there, and after a few years they gave up and sailed home.",
      "For centuries, many people thought Vinland was just a legend. The sagas were exciting stories, written long after the events, and nobody had ever found a trace of the Norse in America.",
      "In 1960, a Norwegian explorer, Helge Ingstad, and his wife, the archaeologist Anne Stine Ingstad, searched the coasts for a place that matched the sagas. At the northern tip of Newfoundland, in Canada, a local man led them to some grassy bumps by the shore. Underneath were the remains of eight Norse buildings with walls of turf, like houses in Iceland.",
      "They found iron boat nails, a bronze cloak pin and a stone for spinning wool. In 2021, scientists found that some of the wood had been cut with metal tools, which the local people didn’t have, in exactly the year 1021. How could they know the year? In 993, a huge storm on the Sun showered the Earth with particles that left a tiny chemical mark in that year’s tree ring, in trees all over the world. Scientists found the mark in the wood and counted the rings after it, to the outermost ring, the year the tree was cut: 1021. L’Anse aux Meadows is the only Norse settlement ever found in the Americas: proof they arrived almost five hundred years before Columbus."
    ]
  },
  {
    "id": "ibn-battuta-thirty-year-journeys",
    "title": "Thirty Years on the Road",
    "chapter": "Explorers",
    "year": 1325,
    "when": "1325",
    "kids": [
      "In 1325, a young man named Ibn Battuta left his home in Morocco, all alone.",
      "He was going to Mecca, a holy city far away. He thought he’d be home soon.",
      "He got so sick on the way, he tied himself to his saddle to keep going!",
      "In Egypt, a wise old man told him: “You will travel to India and China.”",
      "He reached Mecca. Then, instead of going home, he kept going!",
      "He sailed down the coast of Africa, and crossed deserts with camels.",
      "In India, the sultan made him a judge, and paid him a fortune.",
      "Then the sultan sent him to China, with a ship full of presents.",
      "But a storm smashed the ship, and it sank! He lost everything.",
      "He kept going anyway. In China, he saw people pay with paper money!",
      "After twenty-four years, he came home. Then he crossed the Sahara to Timbuktu!",
      "He told his story, and it became a book. You can still read it today!"
    ],
    "connectsTo": [
      "mansa-musa-pilgrimage-to-mecca-1324",
      "zheng-he-treasure-fleets-1400s"
    ],
    "sources": [
      {
        "title": "Ibn Battuta",
        "url": "https://en.wikipedia.org/wiki/Ibn_Battuta"
      },
      {
        "title": "Rihla",
        "url": "https://en.wikipedia.org/wiki/Rihla"
      },
      {
        "title": "Muhammad bin Tughluq",
        "url": "https://en.wikipedia.org/wiki/Muhammad_bin_Tughluq"
      },
      {
        "title": "Mali Empire",
        "url": "https://en.wikipedia.org/wiki/Mali_Empire"
      }
    ],
    "imageArticles": [
      "Ibn Battuta"
    ],
    "kidPictures": [
      [
        "File:Tangier Medina 4.JPG"
      ],
      [
        "File:Khalili Collection Hajj and Arts of Pilgrimage ARC.pt 0075 large.jpg"
      ],
      [
        "File:Cairo Donkey (1890) - TIMEA.jpg"
      ],
      [
        "File:Eduard Charlemont - Portrait of an Oriental man.jpg"
      ],
      [
        "File:Pilgrims Resting on Their Route to Mecca.png"
      ],
      [
        "File:Dhow znz.jpg"
      ],
      [
        "File:Qutb Minar 2011.jpg"
      ],
      [
        "File:A junk or jong in the Arabian Sea, from Catalan Atlas.jpg"
      ],
      [
        "File:Ivan Konstantinovich Aivazovsky - Gathering Storm, 1899.jpg"
      ],
      [
        "File:Yuan Paper Money 02.jpg"
      ],
      [
        "File:Djinguereber Mosque, Timbuktu, Mali.jpg"
      ],
      [
        "File:Manuscript Leaves from an Arabic Manuscript MET sf21-148-7s3.jpg"
      ]
    ],
    "grown": [
      "In June 1325, a young man named Ibn Battuta set out from his home city of Tangier, in Morocco, alone on a donkey. He was twenty-one and had studied religious law.",
      "Like many Muslims, he wanted to make the pilgrimage to Mecca, in Arabia, more than four thousand kilometers away. He thought he would be gone for a year or two. He didn’t come home for twenty-four years.",
      "The trip was hard from the start. Crossing North Africa he caught a fever so bad that, he wrote, he tied himself to his saddle with his turban so he wouldn’t fall off.",
      "In Alexandria, in Egypt, he visited a holy man who told him: \"I see that you love to travel. You will visit my brothers in India, in Sind, and in China.\" Ibn Battuta had no plans to go anywhere like that. But years later, he wrote, he met all three.",
      "He reached Mecca in 1326. Instead of going home, he kept going. He had made a promise, he said, never to travel the same road twice.",
      "He went to Iraq and Persia, and sailed down the east coast of Africa on trading ships to Mombasa and Kilwa, rich port cities that traded gold and ivory across the ocean. He crossed the grasslands of Central Asia with the court of a Mongol khan, and visited Constantinople.",
      "In 1334 he reached Delhi, in India. Its sultan, Muhammad bin Tughluq, was famous both for giving huge gifts and for punishing people terribly. He made Ibn Battuta a judge and paid him a fortune. Ibn Battuta stayed for eight years, half rich and half afraid.",
      "Then the sultan chose him to lead a mission to the emperor of China, with a ship full of presents: horses, silk, gold and silver, and two hundred servants. On the way he was captured by bandits, robbed of almost everything, and barely escaped.",
      "When the ships finally gathered in the port of Calicut, a storm struck at night while he was still on shore. The big ship with the presents was smashed and sank, and the other ship sailed away with his belongings. He was left on the beach with a prayer rug and ten gold coins.",
      "Afraid to go back to the sultan, he went on. He was a judge in the Maldives, islands in the Indian Ocean, for a year and a half, climbed a sacred mountain in Sri Lanka, and sailed through Southeast Asia. At last he reached China. He was amazed by its great cities, its huge ships, its fine porcelain, and its paper money: people paid with printed paper instead of gold coins.",
      "He came home to Morocco in 1349, passing through cities struck by the Black Death, a terrible plague. When he arrived he learned that his mother had died of it a few months before. Still he wasn’t finished. He crossed to Spain, and then crossed the Sahara Desert by camel caravan to the empire of Mali, in West Africa, and the city of Timbuktu.",
      "Finally, the sultan of Morocco asked him to tell his story. A young writer wrote it down as he spoke, in a book called the Rihla, \"The Journey\". He had traveled about 117,000 kilometers, farther than any known traveler before the age of steam. Historians think some parts may be borrowed or misremembered, but it is still read today, and Tangier’s airport is named after him."
    ]
  },
  {
    "id": "zheng-he-treasure-fleets-1400s",
    "title": "China’s Giant Treasure Ships",
    "chapter": "Explorers",
    "year": 1400,
    "when": "1400",
    "kids": [
      "Long ago, an emperor of China sent out a giant fleet of ships.",
      "It was led by an admiral named Zheng He.",
      "His biggest ships were huge, much bigger than other ships of the time.",
      "They sailed all the way to India, Arabia, and Africa.",
      "They brought silk and beautiful porcelain, as gifts from the emperor.",
      "They brought back amazing animals, like a giraffe!",
      "People in China had never seen a giraffe. Some thought it was a magical creature!",
      "Then the new emperors stopped the voyages. The great fleet was never seen again."
    ],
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
    "kidPictures": [
      [
        "File:IMMH Chinese treasure ship model.jpg"
      ],
      [
        "File:2016 Malakka, Stadhuys (09).jpg"
      ],
      [
        "File:Zheng He Treasure Ship Model (15829289311).jpg"
      ],
      [
        "File:Voyages of Zheng He.png"
      ],
      [
        "File:Ming Porcelain, Yongle Reign 19.jpg"
      ],
      [
        "File:Tribute Giraffe with Attendant cropped.jpg"
      ],
      [
        "File:Three giraffes 01.jpg"
      ],
      [
        "File:Nanjing Treasure Boat - P1070978.JPG"
      ]
    ],
    "grown": [
      "Six hundred years ago, China, ruled by the Ming emperors, was one of the richest and most powerful countries on Earth. In 1405, the emperor Yongle sent out a fleet like no other the world had ever seen: more than 300 ships and nearly 28,000 sailors, soldiers, doctors, translators and craftsmen.",
      "It was commanded by an admiral named Zheng He. He was born into a Muslim family in the far southwest of China. As a boy he was captured by the emperor’s army and became a servant of a prince. When that prince became emperor, Zheng He became one of his most trusted officials.",
      "The biggest ships, called treasure ships, had nine masts and were said to be more than a hundred meters long, several times bigger than any European ship of the time, though historians still argue about how large they really were. There were ships just for horses, ships for drinking water and ships for soldiers.",
      "Between 1405 and 1433, Zheng He led seven great voyages: to Southeast Asia, India and Sri Lanka, Arabia, and the east coast of Africa, as far as Mombasa.",
      "The purpose was not to conquer land, but to show the power and wealth of China. The ships carried silk, fine blue-and-white porcelain and other gifts, and Zheng He invited rulers everywhere to send presents and messengers to the emperor.",
      "They came back with spices, jewels, medicines and amazing animals: ostriches, zebras, lions and, in 1414, a giraffe from East Africa.",
      "The people in the capital had never seen a giraffe. Some thought it was a qilin, a magical animal from Chinese legends that appeared only in the time of a wise and good ruler, and the emperor was delighted. Court artists painted it.",
      "After Yongle died, the new rulers decided the voyages cost too much, and China turned its attention inward. Zheng He died around 1433, probably at sea, and many records of the voyages were later lost. Less than a century afterwards, small Portuguese ships arrived in the same waters, and European ships came to rule the oceans instead."
    ]
  },
  {
    "id": "columbus-size-of-the-world-1492",
    "title": "Columbus Sails West",
    "chapter": "Explorers",
    "year": 1492,
    "when": "1492",
    "kids": [
      "Long ago, people already knew the Earth was round.",
      "But nobody knew how big it was.",
      "A sailor named Columbus thought the Earth was small.",
      "He thought Asia was just across the ocean.",
      "For years, kings said no. At last, the king and queen of Spain said yes!",
      "In 1492, he sailed west with three small ships.",
      "Day after day, there was only ocean. The sailors got scared and wanted to turn back.",
      "After five weeks at sea, his sailors saw land!",
      "It wasn’t Asia. It was America!"
    ],
    "kidPictures": [
      [
        "File:Behaims Erdapfel.jpg"
      ],
      [
        "File:The Earth seen from Apollo 17.jpg"
      ],
      [
        "File:Portrait of a Man, Said to be Christopher Columbus.jpg"
      ],
      [
        "File:Atlantic Ocean, Toscanelli, 1474.jpg"
      ],
      [
        "File:Emanuel Gottlieb Leutze - Columbus Before the Queen.JPG"
      ],
      [
        "File:Santa Maria, Nina, and Pinta (replicas), Toledo, Ohio, 1913 - DPLA - d55abee1c8d88be84218982b3c66902a.jpg"
      ],
      [
        "File:Santa Maria replica ship.jpg"
      ],
      [
        "File:Landing of Columbus (2).jpg"
      ],
      [
        "File:Waldseemuller map 2.jpg"
      ]
    ],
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
    "grown": [
      "More than five hundred years ago, educated people in Europe already knew the Earth was round. Sailors watched ships disappear hull-first over the curve of the sea, and globes like this one, made in 1492, showed a round world.",
      "The real question was how big it was. Nearly two thousand years earlier, a Greek scholar named Eratosthenes had measured the Earth with shadows, and got close to the right answer. But other writers gave smaller numbers, and nobody was sure.",
      "A sailor named Christopher Columbus had a big idea. Ships from Europe reached the riches of Asia, its spices and silks, by long, dangerous routes to the east. If the Earth is round, why not sail west instead, and come around to Asia from the other side? He did his own sums, and picked the smallest numbers he could find.",
      "By his math, Japan was only about three thousand miles west of Spain. The experts shook their heads. The Earth was much bigger than that, they said, and the ships would run out of food and water long before reaching Asia. The experts were right about the size of the Earth. But none of them knew that two whole continents sat in the way.",
      "Columbus asked the king of Portugal to pay for the voyage, and was turned down. He asked the king and queen of Spain, Ferdinand and Isabella, and waited for years. At last, in 1492, they agreed.",
      "In August 1492, Columbus sailed west with three small ships, the Santa María, the Niña and the Pinta, and about ninety men.",
      "Day after day they saw only ocean. The sailors had never been so far from land, and grew afraid and angry. Columbus kept two logbooks, one secret and one showing shorter distances, so the crew wouldn’t know how far they had come. By early October, they were close to mutiny.",
      "On October 12, after five weeks at sea, a sailor on the Pinta shouted \"Land!\" They had reached an island in the Bahamas. Columbus was sure he had reached the edge of Asia, and called the people he met there \"Indians\".",
      "He hadn’t reached Asia. He had reached islands near two huge continents that nobody in Europe knew about. A few years later, mapmakers named them America. Columbus had made a big mistake, and found something far bigger than what he was looking for. His voyages changed the lives of the people already living there forever."
    ]
  },
  {
    "id": "magellan-voyage-1519",
    "title": "The First Trip Around the World",
    "chapter": "Explorers",
    "year": 1519,
    "when": "1519",
    "kids": [
      "In 1519, five ships set out from Spain to find a new way to Asia.",
      "They sailed down South America, looking for a way through to the other side.",
      "Some captains tried to take over the ships! Magellan stopped them.",
      "One ship was wrecked on the rocks, and another sailed back home.",
      "At last they found a narrow, twisty passage, with snowy mountains on both sides.",
      "They came out into a huge, calm ocean. Magellan named it the Pacific: “peaceful.”",
      "But the Pacific was enormous! For three months, they saw almost no land.",
      "They ran out of food. They even ate leather, soaked in seawater!",
      "Magellan was killed in a battle in the Philippines. The others sailed on.",
      "Only one ship, the Victoria, made it home, with just eighteen men.",
      "They were the first people ever to sail all the way around the world!",
      "Their logbook said Wednesday, but at home it was Thursday! They had lost a whole day!"
    ],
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
    "kidPictures": [
      [
        "File:Nao Victoria.jpg"
      ],
      [
        "File:Map of South America, 1593.jpg"
      ],
      [
        "File:Medieval carrack - detail by Pieter Bruegel the Elder.jpg"
      ],
      [
        "File:A Ship Wrecked off a Rocky Coast RMG BHC0773.tiff"
      ],
      [
        "File:StraitOfMagellan.jpg"
      ],
      [
        "File:Calm blue Pacific Ocean at the little arch, islands, South Mazatlan, Sinaloa, Mexico (4671242178).jpg"
      ],
      [
        "File:202408 The sea horizon was only two seabirds fishing at the distance in the morning.jpg"
      ],
      [
        "File:SU-1 Hardtack 9048.jpg"
      ],
      [
        "File:Heritage LAPU LAPU MONUMENT.jpg"
      ],
      [
        "File:Detail from a map of Ortelius - Magellan's ship Victoria.png"
      ],
      [
        "File:Magellan's voyage HE.png"
      ],
      [
        "File:Sunrise over the Pacific.jpg"
      ]
    ],
    "grown": [
      "After Columbus reached the Americas, Europeans realized two huge continents stood between them and the riches of Asia. A Portuguese sailor named Ferdinand Magellan believed there must be a passage through them, and that Asia lay just beyond. The King of Spain paid for the voyage, and in September 1519 Magellan set out with five ships and about 270 men.",
      "They sailed down the coast of South America, searching every bay and river mouth for a way through, into colder and colder waters.",
      "Some of the captains, who were Spanish and didn’t trust their Portuguese commander, tried a mutiny to take over the ships. Magellan crushed it, and punished the leaders harshly.",
      "One ship was wrecked on the rocks while scouting the coast. Later another ship turned around in secret and sailed back to Spain, taking much of the food with it.",
      "Near the icy southern tip of South America, they finally found a narrow, twisting channel. It took them more than a month to thread through it, with snowy mountains on both sides and the fires of the local people glowing on the shore at night. Today it is called the Strait of Magellan.",
      "When they came out into a calm, wide ocean, Magellan named it the Pacific, the \"peaceful\" sea. He thought Asia was just a few days away.",
      "Instead, the Pacific turned out to be enormous, far bigger than anyone in Europe imagined. For more than three months they sailed on and saw almost no land.",
      "Their food rotted. They ate crumbs of biscuit full of worms, sawdust, and the leather wrapped around the ships’ ropes, softened in seawater. Many men died of scurvy, a disease caused by having no fresh fruit or vegetables.",
      "At last they reached Guam and then the Philippines. There, Magellan took sides in a fight between local rulers, and he was killed in a battle on the island of Mactan, by warriors led by a chief named Lapulapu. Lapulapu is remembered as a hero in the Philippines today.",
      "With too few men left, the survivors burned one ship and sailed on with two. Only one, the Victoria, captained by Juan Sebastián Elcano, made it home, across the Indian Ocean and around Africa. In September 1522, three years after leaving, it limped into Spain with just eighteen exhausted men.",
      "They were the first people to sail all the way around the world. It proved that the oceans are all connected, and showed how truly huge the Earth is.",
      "When they landed, they found they had lost a day: by their careful logbook it was Wednesday, but on land it was Thursday. Sailing west, following the Sun around the globe, they had seen one sunrise fewer than the people at home. Today, there is a line on the map in the Pacific where the date changes, for exactly this reason."
    ]
  },
  {
    "id": "captain-cook-transit-of-venus-and-tupaia",
    "title": "The Navigator Who Sailed with Captain Cook",
    "chapter": "Explorers",
    "year": 1769,
    "when": "1769",
    "kids": [
      "Once in a long while, the planet Venus crosses the Sun, like a tiny black dot.",
      "Captain Cook sailed to the island of Tahiti, to watch it.",
      "They timed Venus crossing. Times from far-apart places showed how far away the Sun is!",
      "There he met Tupaia, a wise navigator who found islands by the stars and the waves.",
      "Tupaia joined the ship, and guided it to islands no one else on board knew.",
      "He drew a map of dozens of islands, from memory!",
      "In New Zealand, Tupaia could talk with the Māori people. Their languages were alike!",
      "Then the ship sailed on, and mapped the coast of Australia.",
      "Tupaia’s people had found islands across the ocean for thousands of years. They still do!"
    ],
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
    "kidPictures": [
      [
        "File:2012 Transit of Venus from SF.jpg"
      ],
      [
        "File:HMS Endeavour off the coast of New Holland, by Samuel Atkins c.1794.jpg"
      ],
      [
        "File:Point Venus lighthouse, Tahiti, 2017.jpg"
      ],
      [
        "File:Tahitian sailing canoes, painting by Henry Byam Martin.jpg"
      ],
      [
        "File:Tahaa raiatea.jpg"
      ],
      [
        "File:Tupaia's map, c. 1769.jpg"
      ],
      [
        "File:Wellington pirogues du Musée Te Papa Tongarewa (2).jpg"
      ],
      [
        "File:HMS Endeavour replica at Darling Harbour, Sydney.jpg"
      ],
      [
        "File:Waka Hourua arriving Māhia, Tuia 250 commemoration 15 Dec 2019.jpg"
      ]
    ],
    "grown": [
      "In the 1700s, astronomers wanted to measure the distance from the Earth to the Sun. Once or twice a century, the planet Venus passes exactly between the Earth and the Sun, and looks like a small black dot crossing its face. If people far apart on the Earth timed exactly when the dot started and finished crossing, geometry would give the answer.",
      "The next transit would be on June 3, 1769, and countries sent astronomers all over the world to watch. Britain sent a ship, the Endeavour, commanded by a skilled sailor and mapmaker named James Cook, to the island of Tahiti, in the middle of the Pacific Ocean.",
      "On the day, the sky over Tahiti was clear. But as Venus touched the edge of the Sun, the dot seemed to stretch and blur, like a drop of ink, so the times were hard to measure exactly. Still, combining measurements from around the world, astronomers worked out a distance of about 150 million kilometers, close to the true answer. The spot is still called Point Venus.",
      "On Tahiti, Cook met Tupaia, a high priest and expert navigator from the nearby island of Raiatea. Polynesian navigators like him crossed huge distances of open ocean without instruments, guided by the stars, the swells and the birds.",
      "Tupaia agreed to sail with Cook, and guided the Endeavour to nearby islands that no one else on board knew, talking with the people there.",
      "On the ship, Tupaia drew a remarkable map showing about seventy islands spread across thousands of kilometers of the Pacific, from his own knowledge and the knowledge of his people. Europeans had no map like it.",
      "Cook also had secret orders: to search for a great southern continent that many Europeans imagined. He sailed to New Zealand, where Tupaia could talk with the Māori people. Their languages were related, because the Māori’s ancestors had sailed there from islands near Tahiti centuries before. The Māori were amazed by him.",
      "There was no great southern continent. Cook mapped the coasts of New Zealand, and then the east coast of Australia, where the ship nearly sank on the Great Barrier Reef. Sadly, Tupaia fell ill and died on the voyage home, in 1770.",
      "Tupaia’s people had been finding islands across the Pacific for thousands of years, in great double canoes. Today, Polynesian sailors have brought the old skills back to life, and still cross the ocean in voyaging canoes, guided by the stars."
    ]
  },
  {
    "id": "lewis-and-clark-and-sacagawea",
    "title": "Across America to the Pacific",
    "chapter": "Explorers",
    "year": 1804,
    "when": "1804",
    "kids": [
      "In 1803, America bought a giant piece of land. Few Americans had ever seen it.",
      "Lewis and Clark set out to cross it, all the way to the Pacific Ocean!",
      "They rowed and pulled their boats up a long, muddy river.",
      "A Shoshone woman named Sacagawea joined them, and had a baby boy.",
      "She carried her baby on her back. It showed people they came in peace.",
      "Once, a grizzly bear chased the men right into the river!",
      "A giant waterfall blocked the river. They carried the boats around it for a month!",
      "In the mountains, they met a Shoshone chief. He was Sacagawea’s long-lost brother!",
      "He gave them horses. They crossed snowy mountains, and nearly starved.",
      "“Ocean in view! O! the joy!” At last, they saw the Pacific!",
      "Everyone voted on where to spend the winter, even Sacagawea, when women in America couldn’t vote.",
      "They came home with maps, and hundreds of new plants and animals!"
    ],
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
    "kidPictures": [
      [
        "File:Geography 028 - Map of the Louisiana Purchase - 1803.jpg"
      ],
      [
        "File:Little Missouri in Theodore Roosevelt NP ND1.jpg"
      ],
      [
        "File:Keelboat Replica Sides P7280445.JPG"
      ],
      [
        "File:Sakakawea-statue-inscription-bismarck-nd-2004.jpg"
      ],
      [
        "File:Cradleboard MET DP-15102-010.jpg"
      ],
      [
        "File:Grizzly Bear (Ursus arctos ssp.).jpg"
      ],
      [
        "File:Great falls of missouri river.jpg"
      ],
      [
        "File:Lemhi Pass.jpg"
      ],
      [
        "File:Saint Marys mountains at snow.jpg"
      ],
      [
        "File:Cape Disappointment and Cape Disappointment Light.jpg"
      ],
      [
        "File:Fort Clatsop replica 2007.jpg"
      ],
      [
        "File:Map of Lewis and Clark's Track, Across the Western Portion of North America, published 1814.jpg"
      ]
    ],
    "grown": [
      "In 1803, the United States bought a huge piece of land from France, the Louisiana Purchase, stretching west from the Mississippi River to the Rocky Mountains. It doubled the size of the country, but most Americans knew almost nothing about it, though many Native nations had lived there for thousands of years.",
      "President Thomas Jefferson asked his secretary, Meriwether Lewis, to lead an expedition to explore it, find a water route to the Pacific Ocean, and record the plants, animals and peoples they met. Lewis chose his friend William Clark to share command.",
      "In May 1804, their group of about forty men, called the Corps of Discovery, set off from near St. Louis up the Missouri River in a big keelboat and canoes, rowing, poling and pulling against the current. With them was York, a man enslaved by Clark, who did the same hard work as everyone else.",
      "They spent their first winter among the Mandan people, in what is now North Dakota. There they hired a French-Canadian trader, Toussaint Charbonneau, and his young Shoshone wife, Sacagawea, who had been kidnapped from her people as a girl. In February 1805, she gave birth to a baby boy, Jean Baptiste.",
      "Sacagawea carried her baby on her back, in a cradleboard, for the rest of the journey. A war party never traveled with a woman and a baby, so wherever they went, the peoples they met could see that the group came in peace.",
      "In the spring they pushed on into lands none of them had seen. Grizzly bears, bigger and fiercer than any bear they knew, charged them several times. Once, a wounded grizzly chased six men until they threw away their guns and jumped down a steep bank into the river.",
      "In June 1805, they reached the Great Falls of the Missouri: five waterfalls in a row. They had to carry their canoes and all their supplies around them, eighteen miles over rough ground covered in prickly-pear cactus. The whole job took almost a month.",
      "In the Rocky Mountains, they needed horses. Amazingly, the chief of the Shoshone band they met turned out to be Sacagawea’s own brother, Cameahwait, whom she had not seen since she was kidnapped years before.",
      "He gave them horses. Crossing the snowy Bitterroot Mountains, they nearly starved, and had to eat some of their horses, until the Nez Perce people fed them and helped them build new canoes.",
      "They paddled down the Columbia River, and in November 1805 Clark wrote in his journal: \"Ocean in view! O! the joy.\" They had crossed the continent.",
      "When they had to choose where to spend the winter, everyone voted, including York and Sacagawea, at a time when enslaved people and women couldn’t vote in the United States. They built a small fort near the coast and stayed until spring.",
      "They returned to St. Louis in September 1806, after more than two years and about eight thousand miles. They brought back maps and descriptions of more than two hundred plants and animals new to science. Their journey also opened the way for settlers moving west, which brought great hardship to the Native nations who had helped them."
    ]
  },
  {
    "id": "search-for-franklin-expedition-erebus-terror",
    "title": "The Lost Ships in the Ice",
    "chapter": "Explorers",
    "year": 1845,
    "when": "1845",
    "kids": [
      "In 1845, two ships sailed into the icy Arctic.",
      "They were looking for a way through the ice to the Pacific Ocean.",
      "The ships had iron to break ice, steam engines, and food for three years.",
      "But the ships got stuck in the ice, and never came home.",
      "For many years, people searched for them.",
      "Searchers found a note under a pile of stones. The men had left the ships.",
      "Inuit people remembered stories about the ships.",
      "In 2014, searchers using Inuit clues found the first ship under the sea!",
      "Then a hunter remembered a mast in the ice, and they found the second ship too!"
    ],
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
    "kidPictures": [
      [
        "File:HMS Erebus and Terror - ILN 1845.jpg"
      ],
      [
        "File:Northwest passage.jpg"
      ],
      [
        "File:Die Franklin-Expedition und ihr Ausgang (microform) - Entdeckung der nordwestlichen Durchfahrt durch Mac Clure (sic), sowie Auffindung der Ueberreste von Franklin's Expedition durch Kapitän Sir (20607433716).jpg"
      ],
      [
        "File:Ship Trapped in Pack Ice by William C. Bradford, c. 1871, oil on canvas, Saint Louis Art Museum.jpg"
      ],
      [
        "File:François Musin - The Search for Sir John Franklin in the Arctic.jpeg"
      ],
      [
        "File:Cairn where Schwatka's note was found in 1989 at Cape Felix, King William Island.jpg"
      ],
      [
        "File:Inuit Kayak frame (41307062230).jpg"
      ],
      [
        "File:RV David Thompson, Parks Canada Research & Survey Vessel, off King William Island, Canada, 2019.jpg"
      ],
      [
        "File:Ship's bell recovered from the HMS Erebus from Frankin's lost expedition, Nattilik Heritage Centre, Gjoa Haven, September 2019.jpg"
      ]
    ],
    "grown": [
      "For hundreds of years, sailors searched for the Northwest Passage, a sea route across the top of North America, through the frozen Arctic. In May 1845, the British Navy sent its best-equipped expedition yet, led by Sir John Franklin, with two strong ships, HMS Erebus and HMS Terror, and 129 men.",
      "The passage would let ships sail from the Atlantic to the Pacific without going all the way around South America. But it was a maze of channels and islands, choked with ice that hardly ever melted.",
      "The ships had iron plates on their bows to push through ice, steam engines taken from railway locomotives, and heating pipes. They carried food in tins for three years, a new invention then. In July 1845, whalers saw the two ships waiting for the ice to clear in Baffin Bay. Then they sailed into the icy channels.",
      "They were never seen by Europeans again. The ships became trapped in thick sea ice near King William Island, and stayed stuck, summer after summer.",
      "When years passed with no news, Franklin’s wife, Lady Jane Franklin, pushed the Navy to search, and paid for searches herself. Dozens of ships went looking, and while searching, they mapped much of the Arctic.",
      "In 1859, searchers found a note in a pile of stones. It said the ships had been trapped for nearly two years, that Franklin had died in 1847, and that the survivors had left the ships to walk south for help. None of them survived. Inuit people had seen them, starving, dragging boats across the ice.",
      "But where were the ships? For more than 150 years, nobody knew. Inuit people kept the memories in stories passed down through generations: ships in the ice, and a ship that sank near an island. An Inuit historian, Louie Kamookak, spent his life gathering these stories.",
      "Using those clues, Canadian searchers with sonar found the wreck of Erebus on the seabed in 2014, in shallow water, with its ship’s bell nearby.",
      "Two years later, an Inuk hunter named Sammy Kogvik remembered seeing a ship’s mast sticking out of the ice years before, in a place called Terror Bay. The searchers went there and found HMS Terror, upright and remarkably whole, with its windows still in place. Divers are still exploring both ships today."
    ]
  },
  {
    "id": "nellie-bly-72-day-race-1889",
    "title": "Around the World in 72 Days",
    "chapter": "Explorers",
    "year": 1889,
    "when": "1889",
    "kids": [
      "A famous book told about a trip around the world in 80 days.",
      "A reporter named Nellie Bly said: I can do it faster!",
      "She set off in 1889 with just one small bag.",
      "In France, she stopped to meet the man who wrote the book, Jules Verne!",
      "Another reporter raced her, going the other way around the world!",
      "Nellie went by ship and train, and even bought a monkey!",
      "In America, a special train rushed her home. Crowds cheered at every station!",
      "She won, in just 72 days!"
    ],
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
    "kidPictures": [
      [
        "File:Verne Tour du Monde.jpg"
      ],
      [
        "File:Around the World in Seventy-Two Days board game.jpg"
      ],
      [
        "File:Gladstone Bag.jpg"
      ],
      [
        "File:Amiens Maison Jules Verne 1.jpg"
      ],
      [
        "File:Antonio Nicolo Gasparo Jacobsen - Het ss. Oranje Nassau van de Koninklijke West Indische Maildienst - A.1652(03) - Het Scheepvaartmuseum.jpg"
      ],
      [
        "File:Macaque India 3.jpg"
      ],
      [
        "File:Triumphs and wonders of the 19th century, the true mirror of a phenomenal era, a volume of original, entertaining and instructive historic and descriptive writings, showing the many and marvellous (14760697956).jpg"
      ],
      [
        "File:Round the World Nellie Bly board game box.jpg"
      ]
    ],
    "grown": [
      "In 1873, the French writer Jules Verne published a famous adventure novel, Around the World in Eighty Days, about an English gentleman who bets he can travel around the whole world in just eighty days, by steamship and train. At the time it seemed amazingly fast.",
      "Sixteen years later, a young American newspaper reporter named Nellie Bly decided to beat it, for real. She was already famous for daring reporting. Her editor said a woman couldn’t go alone, and would bring too much luggage. She replied that if they sent a man instead, she would start the same day for another newspaper, and beat him.",
      "On November 14, 1889, she set off from New Jersey by steamship, carrying just one small bag, wearing one dress and a sturdy coat. She crossed the Atlantic to England.",
      "In France, she made a detour to the town of Amiens to visit Jules Verne himself. He showed her the map where he had traced his hero’s route, and wished her good luck. \"If you do it in seventy-nine days,\" he said, \"I shall applaud with both hands.\"",
      "What she didn’t know at first was that another magazine had sent a different reporter, Elizabeth Bisland, around the world in the opposite direction, starting the very same day, to race her.",
      "She traveled across Italy, through the Suez Canal, to Sri Lanka, to Singapore, where she bought a pet monkey, and on to Hong Kong and Japan. Along the way she faced storms and delays, and worried that she would lose.",
      "She crossed the Pacific to San Francisco, and her newspaper hired a special train to rush her across America. Crowds gathered at every station to cheer her, with bands and fireworks.",
      "She arrived home on January 25, 1890, after 72 days, 6 hours and 11 minutes, a world record. Bisland arrived four and a half days later. Nellie Bly became one of the most famous women in the world, and there was even a board game about her trip."
    ]
  },
  {
    "id": "race-to-the-south-pole-amundsen-scott",
    "title": "The Race to the South Pole",
    "chapter": "Explorers",
    "year": 1911,
    "when": "1911",
    "kids": [
      "In 1911, nobody had ever stood at the South Pole, in the middle of icy Antarctica.",
      "Two teams raced to get there first: one from Norway, and one from Britain.",
      "The Norwegian leader had learned from Arctic peoples how to live in the cold.",
      "His team wore loose furs, and traveled fast on skis, with sled dogs.",
      "The British team brought motor sledges and ponies.",
      "The sledges broke, and the ponies froze. So the men pulled the heavy sleds themselves.",
      "In December 1911, the Norwegians reached the Pole first! They left a tent and a flag.",
      "A month later, the British team arrived, and found the Norwegian flag already there.",
      "The Norwegians got home safely. But storms caught the British team, and none of them survived.",
      "Today, scientists live at the South Pole all year, in a station named after both leaders."
    ],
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
    "kidPictures": [
      [
        "File:Antarctica 6400px from Blue Marble.jpg"
      ],
      [
        "File:Antarctica 1912 edit.jpg"
      ],
      [
        "File:Tøj til mand fra inuit i Vestgrønland - Man’s clothing from Inuit in West Greenland (15143578630).jpg"
      ],
      [
        "File:Greenland 467 (35130903436).jpg"
      ],
      [
        "File:One of the Motor Sledges.jpg"
      ],
      [
        "File:A general view of sledges, and equipment with crew from Discovery (1901), Terra Nova (1884) and Morning (1871) RMG P49436.tiff"
      ],
      [
        "File:Aan de Zuidpool - p1913-160.jpg"
      ],
      [
        "File:Terra Nova Expedition a week after landing.jpg"
      ],
      [
        "File:Plateau-surface.jpg"
      ],
      [
        "File:Amundsen–Scott South Pole Station 01.jpg"
      ]
    ],
    "grown": [
      "By 1910, explorers had reached almost every corner of the Earth, but nobody had yet stood at the South Pole, in the middle of the frozen continent of Antarctica. It is a vast, high plateau of ice, the coldest and windiest place on Earth.",
      "Two expeditions set out to be first. The British team was led by Robert Falcon Scott, a navy officer who had explored Antarctica before. The Norwegian team was led by Roald Amundsen. Amundsen told everyone he was going to the North Pole. Only after he set sail did he send Scott a telegram: \"Beg to inform you Fram proceeding Antarctic.\" The race was on.",
      "Amundsen was an expert polar explorer. Years before, he had spent two winters in the Arctic with Inuit people, and learned how they survived the cold.",
      "His team wore loose fur clothing like the Inuit, which kept them warm without making them sweat. They traveled on skis, and their sledges were pulled by dogs. They had been skiing since they were children.",
      "The two teams camped on opposite sides of a vast sheet of floating ice, the Ross Ice Shelf. Through the dark winter they prepared, and in the spring they laid out stores of food along their routes. Scott planned to use motor sledges, a brand-new invention, and ponies.",
      "The motor sledges soon broke down in the cold, and the ponies suffered and had to be killed. In the end Scott’s men pulled their heavy sledges themselves, hundreds of kilometers, which was exhausting.",
      "Amundsen and four companions reached the South Pole on December 14, 1911. They put up a small tent with a Norwegian flag, left a letter inside, and headed home.",
      "Scott and four companions reached the Pole more than a month later, on January 17, 1912, exhausted, only to see the Norwegian flag flapping in the wind. \"Great God! This is an awful place,\" Scott wrote in his diary.",
      "Amundsen’s team traveled fast and returned safely in January. Scott’s team’s journey back was a terrible struggle against cold, hunger and storms, and none of the five survived. Searchers found their tent, with Scott’s diaries and letters, the next spring, only eleven miles from a big store of food.",
      "Today, a research station stands at the South Pole, named after both men: the Amundsen–Scott South Pole Station. Scientists live there all year round, even through the months of darkness, studying the stars, the weather and the ice."
    ]
  },
  {
    "id": "everest-1953-hillary-and-tenzing",
    "title": "The Top of the World",
    "chapter": "Explorers",
    "year": 1953,
    "when": "1953",
    "kids": [
      "Mount Everest is the highest mountain in the world.",
      "At the top, the air is thin and freezing cold.",
      "In 1953, a big team set out to climb it.",
      "They crossed giant cracks in the ice on ladders.",
      "Two climbers tried first, but their oxygen tanks broke. They had to turn back.",
      "Then Edmund Hillary and Tenzing Norgay tried.",
      "They were the first to reach the top of the world!",
      "Later, Hillary helped build schools and hospitals for the Sherpa people."
    ],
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
    "kidPictures": [
      [
        "File:Everest, Himalayas.jpg"
      ],
      [
        "File:Mount Everest as seen from Drukair2 PLW edit.jpg"
      ],
      [
        "File:Climbers' tents at Mt. Everest Base Camp, Tibet.jpg"
      ],
      [
        "File:Crossing a crevasse on a ladder bridge on Island Peak's glacier in the Himalayas.jpg"
      ],
      [
        "File:Everest, South Col, Himalayas.jpg"
      ],
      [
        "File:Hillary Step near Everest top.jpg"
      ],
      [
        "File:Sunset view of Everest.jpg"
      ],
      [
        "File:Khumjung town.jpg"
      ]
    ],
    "grown": [
      "Mount Everest, in the Himalaya mountains between Nepal and Tibet, is the highest mountain on Earth, 8,849 meters tall. Starting in the 1920s, team after team tried to climb it, and failed.",
      "Near the top, the air has only a third as much oxygen as at sea level, the wind can blow at hurricane speed, and the cold can freeze skin in minutes. Climbers call it the \"death zone\".",
      "In 1953, a large British expedition set out from Nepal, with hundreds of porters carrying supplies and a team of Sherpa climbers, people from the Everest region who are expert mountaineers. Among them was Tenzing Norgay, who had already been on six Everest expeditions.",
      "They worked their way up through the Khumbu Icefall, a maze of giant blocks of ice that shift and crack, crossing deep crevasses on aluminum ladders, and set up camps higher and higher.",
      "The first pair to try for the top, Tom Bourdillon and Charles Evans, got within about a hundred meters, but their oxygen equipment kept failing, they were exhausted, and they had to turn back.",
      "Then it was the turn of Edmund Hillary, a beekeeper from New Zealand, and Tenzing. They spent the night in a tiny tent at about 8,500 meters. In the morning, Hillary’s boots were frozen solid, and he had to thaw them over a stove. They climbed a narrow, snowy ridge with steep drops on both sides, and up a rock step, now called the Hillary Step.",
      "At about 11:30 in the morning on May 29, 1953, they stood on the top of the world. They shook hands, then hugged. Tenzing left some sweets in the snow as an offering, and Hillary took photographs. They stayed only fifteen minutes before heading down.",
      "Hillary spent much of the rest of his life helping the Sherpa people, building schools, hospitals and bridges in the villages below Everest. Tenzing became a hero in India and Nepal, and trained young mountaineers."
    ]
  },
  {
    "id": "deepest-place-in-the-ocean-trieste-1960",
    "title": "The Deepest Place in the Ocean",
    "chapter": "Explorers",
    "year": 1960,
    "when": "1960",
    "kids": [
      "The deepest place in the ocean is almost seven miles down!",
      "The water there presses down super hard.",
      "In 1960, two men climbed into a strong steel ball called Trieste.",
      "They sank down, down, down, into the dark.",
      "Deep down, there was a loud CRACK! A window had broken. They kept going!",
      "They reached the very bottom!",
      "Nobody went back for fifty years. Now new submarines go there.",
      "Even down there, scientists have found living creatures."
    ],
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
    "kidPictures": [
      [
        "File:Cross section of mariana trench.jpg"
      ],
      [
        "File:Deep blue Red Sea reefs.jpg"
      ],
      [
        "File:Bathyscaphe Trieste.jpg"
      ],
      [
        "File:USN 1044871 Bathyscaphe Trieste.jpg"
      ],
      [
        "File:Bathyscaphe Trieste sphere.jpg"
      ],
      [
        "File:Challenger Deep Dive 071222 by V Vescovo in DSV Limiting Factor - Southern Wall of Western Pool.jpg"
      ],
      [
        "File:Deepsea Challenger - Cité de la Mer-7935.jpg"
      ],
      [
        "File:Snailfish and cusk eels.jpg"
      ]
    ],
    "grown": [
      "The deepest place in all the oceans is called Challenger Deep, at the bottom of the Mariana Trench in the Pacific Ocean. It is almost eleven kilometers down. If you put Mount Everest there, its top would still be more than two kilometers underwater.",
      "The water pressure at the bottom is more than a thousand times greater than at the surface, like having the weight of an elephant pressing on every postage stamp of your skin. Sunlight never reaches it; it is completely dark and near freezing.",
      "To go there, a Swiss scientist, Auguste Piccard, and his son Jacques designed a diving machine called the Trieste. It worked like an underwater balloon: a big float full of gasoline, which is lighter than water and doesn’t squash, with a small, thick steel ball hanging underneath, just big enough for two people. To sink, it carried tons of iron pellets; to come back up, it dropped them.",
      "On January 23, 1960, Jacques Piccard and a U.S. Navy officer, Don Walsh, squeezed into the steel ball and began sinking. The light faded from blue to black. It was cold and damp inside, and they went down for almost five hours.",
      "At about nine thousand meters there was a loud crack, and the whole craft shook. They checked everything and decided to keep going. Later they found that one of the outer windows, not the one holding back the sea from their cabin, had cracked.",
      "At last they settled gently onto the soft bottom, about 10,900 meters down, raising a cloud of fine mud so thick they could hardly see. They stayed only twenty minutes, then dropped their iron weights and rose back to the surface.",
      "Nobody went back for more than fifty years. In 2012, the filmmaker James Cameron dived there alone in his own submarine, and since 2019 a new submarine has taken many more people to the bottom.",
      "Explorers have found living things even at the very bottom, in the dark and the cold: tiny shrimp-like creatures and worms, and, a little higher up, pale fish called snailfish, built to live under that huge pressure."
    ]
  },
  {
    "id": "polynesian-navigators-and-hokulea",
    "title": "Finding Islands by the Stars",
    "chapter": "Explorers",
    "year": 1976,
    "when": "1976",
    "kids": [
      "The Pacific Ocean has thousands of tiny islands, very far apart.",
      "Long ago, people sailed canoes to find them all.",
      "In 1976, people built a big canoe called Hōkūleʻa, to sail the old way.",
      "A master navigator guided it, with no map or compass.",
      "He read the stars, the waves, and the birds.",
      "After 34 days, they reached Tahiti! Thousands of people came to cheer.",
      "He taught new navigators, who taught others. The old way was alive again!",
      "Hōkūleʻa has now sailed all the way around the world, guided by the stars!"
    ],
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
    "kidPictures": [
      [
        "File:Triangular atoll in the western Pacific - NOAA - line0112.jpg"
      ],
      [
        "File:Polynesian double-hulled and outrigger canoes.jpg"
      ],
      [
        "File:Hokule'aSailing2009.jpg"
      ],
      [
        "File:Ocean of Stars.jpg"
      ],
      [
        "File:Male greater frigate bird displaying.jpg"
      ],
      [
        "File:Tahiti ISS007 14626.jpg"
      ],
      [
        "File:Mau-star-compass.png"
      ],
      [
        "File:Hokulea2.jpg"
      ]
    ],
    "grown": [
      "The Pacific Ocean covers almost a third of the Earth. Scattered across it are thousands of small islands, often hundreds or thousands of kilometers apart.",
      "Yet by about eight hundred years ago, people had found and settled almost all of them, from Hawaii to New Zealand and Rapa Nui, Easter Island. They sailed in large double-hulled canoes, carrying families, plants and animals. In the 1950s, some scholars argued they must have drifted there by accident. Many Pacific islanders were insulted.",
      "A group in Hawaii decided to prove it could be done on purpose. They built a voyaging canoe in the old style, named Hōkūleʻa, \"Star of Gladness\": about nineteen meters long, with two hulls joined by a deck and sails shaped like crab claws.",
      "By then, no one in Hawaii still knew the old art of navigating without instruments. So they asked Mau Piailug, a master navigator from the small island of Satawal in Micronesia, one of the last people who did. On May 1, 1976, Hōkūleʻa left Hawaii for Tahiti, about four thousand kilometers away, with no compass, map or instrument.",
      "At night Mau steered by the stars, which rise and set at particular points on the horizon. By day he used the Sun, the ocean swells, which he could feel through the hull, the color of the water and clouds, and seabirds, which fly out to sea to fish in the morning and back to land at night.",
      "After 34 days, Hōkūleʻa arrived in Tahiti. About seventeen thousand people, around half the island’s population, came to the beach to welcome it, singing and dancing.",
      "Mau then taught a young Hawaiian, Nainoa Thompson, who became a master navigator himself and taught many others, using a \"star compass\": the horizon divided into houses where stars rise and set. Across the Pacific, people have built new voyaging canoes.",
      "From 2014 to 2017, Hōkūleʻa sailed all the way around the world, about 75,000 kilometers, guided by the stars, the waves and the birds."
    ]
  },
  {
    "id": "eruption-of-vesuvius-ad-79-pliny",
    "title": "The Volcano Above Pompeii",
    "chapter": "Disasters and Rescues",
    "year": 79,
    "when": "AD 79",
    "kids": [
      "Long ago, Pompeii was a busy Roman town near a big mountain.",
      "People didn’t know the mountain was a volcano.",
      "One day, it exploded, with a giant cloud of ash!",
      "A boy named Pliny watched from across the bay. The cloud looked like a giant tree!",
      "His uncle, an admiral, sailed across the bay with warships, to rescue people.",
      "The ash buried the town for almost 1,700 years.",
      "Diggers found bread still in an oven, and drawings people had scratched on the walls!",
      "Today, people dig it out and see how Romans lived. Beware of the dog!"
    ],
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
    "kidPictures": [
      [
        "File:Forum (Pompeii) and the Vesuvio.jpg"
      ],
      [
        "File:Frans Vervloet - The Bay of Naples with the Lighthouse, and Vesuvius Beyond.jpg"
      ],
      [
        "File:J.C. Dahl - Eruption of the Volcano Vesuvius - Google Art Project.jpg"
      ],
      [
        "File:Capo Miseno.jpg"
      ],
      [
        "File:Trireme.jpg"
      ],
      [
        "File:Composition ruins Pompeii.jpg"
      ],
      [
        "File:Oven in the Bakery of Popidius Priscus (VI 2,22) excavated in the 1820s Pompeii Prowalk.jpg"
      ],
      [
        "File:Cave Canem Poeta Trágico 03.jpg"
      ]
    ],
    "grown": [
      "Two thousand years ago, Pompeii was a busy Roman town near the Bay of Naples, in southern Italy. It had bakeries, shops, bathhouses, a theater and an arena. Rich families had houses with painted walls and gardens. Above the town rose a green mountain covered in vineyards: Mount Vesuvius.",
      "Nobody living there knew it was a volcano. There were warnings: in AD 62, a strong earthquake damaged Pompeii, and seventeen years later workers were still repairing buildings. Small tremors shook the ground in the days before the eruption, but people were used to them.",
      "In AD 79, probably in the autumn, Vesuvius exploded. A huge column of ash, pumice and gas shot up more than thirty kilometers into the sky. Ash and pumice stones rained down on Pompeii for hours, piling up on roofs until they collapsed. Many people fled.",
      "Across the bay, in the town of Misenum, a seventeen-year-old named Pliny the Younger was staying with his uncle. Years later, Pliny wrote that the cloud was shaped like an umbrella pine tree: a tall trunk spreading into branches at the top.",
      "His uncle, Pliny the Elder, was an admiral and a scientist. He sailed across the bay with warships to rescue people trapped on the shore, and didn’t come back. The next morning, clouds of scorching hot gas and ash swept down the mountain and buried Pompeii and the nearby town of Herculaneum completely. In Misenum, Pliny and his mother escaped as darkness fell over everything.",
      "Pompeii lay hidden under about six meters of ash, and was forgotten. Grass and farms grew over it.",
      "When people began digging it out in the 1700s, they found a whole Roman town frozen in time: loaves of bread still in a bakery oven, paintings on the walls, and graffiti scratched by ordinary people, about their friends, their favorite gladiators and elections.",
      "By the door of one house there is a mosaic of a dog with the words \"Cave canem\": \"Beware of the dog\". Pliny’s letters are the first eyewitness description of an eruption. Vesuvius is still an active volcano, and scientists watch it closely, with plans to move people away if it wakes up again."
    ]
  },
  {
    "id": "sinking-and-recovery-of-the-vasa",
    "title": "The Ship That Sank on Its First Day",
    "chapter": "Disasters and Rescues",
    "year": 1628,
    "when": "1628",
    "kids": [
      "A king of Sweden ordered the grandest warship ever.",
      "It was covered in carved and painted statues.",
      "But it was too tall and too heavy on top.",
      "Sailors ran across the deck to test it. It rocked so much, they had to stop!",
      "On its very first trip, a gust of wind tipped it over, and it sank!",
      "Three hundred years later, a man searching the harbor pulled up a bit of old black wood.",
      "Divers dug tunnels under the ship, and lifted it up.",
      "Now you can visit it in a museum!"
    ],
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
    "kidPictures": [
      [
        "File:Vasa (ship, 1627), 64 Gun Warship, Stockholm, Sweden - Murat Özsoy 24.jpg"
      ],
      [
        "File:Vasa stern vase.jpg"
      ],
      [
        "File:Vasa model showing colour scheme of decorated stern.jpg"
      ],
      [
        "File:Vasa lower gun deck.jpg"
      ],
      [
        "File:Harbour of Stockholm - Bonaventura Peeters (1636).jpg"
      ],
      [
        "File:Vasalyften.jpeg"
      ],
      [
        "File:Vasa 14 maj 1961.jpg"
      ],
      [
        "File:Vasa museum In Stockholm.jpg"
      ]
    ],
    "grown": [
      "In the 1620s, King Gustavus Adolphus of Sweden was at war, and he wanted the mightiest warship in the Baltic Sea. He ordered a new ship, the Vasa, with two decks of heavy bronze cannons, sixty-four in all.",
      "It was covered in hundreds of carved and painted wooden statues: lions, warriors, mermaids and Roman emperors, to show off Sweden’s power.",
      "The king kept asking for changes, and the shipbuilders had no plans on paper to check their work, only rules of thumb. The ship ended up too tall and too heavy at the top, with not enough heavy stones, called ballast, in the bottom to keep it steady.",
      "Before it sailed, a captain tested its stability by having thirty sailors run back and forth across the deck. The ship rocked so much that he stopped the test after three runs. But nobody dared to tell the king, who was away at war.",
      "On August 10, 1628, crowds gathered on the shores of Stockholm to watch the Vasa set sail. Flags flew and cannons fired a salute. Then a gust of wind caught its sails, and it leaned over. A second gust tipped it further, and water poured in through the open gunports. In front of everyone, the Vasa sank, after sailing only about 1,300 meters. About thirty people died; most of the crew swam to safety.",
      "Over the next decades, divers raised most of the valuable cannons. Then the ship was forgotten. In 1956, a Swedish ship historian named Anders Franzén searched the harbor with a homemade tool that took samples from the bottom, and pulled up a plug of old black oak. The Vasa had been found.",
      "Divers spent years digging tunnels under the hull, in the cold, dark mud, to pass cables through. On April 24, 1961, after 333 years, the Vasa rose to the surface again. The water of the Baltic is cold and not very salty, so the shipworms that eat wooden wrecks in other seas couldn’t live there. It came up almost complete.",
      "Today it stands in its own museum in Stockholm, the best-preserved ship of its time in the world, and one of the most visited museums in Scandinavia. Many of its statues still have traces of their bright paint."
    ]
  },
  {
    "id": "great-fire-of-london-1666",
    "title": "The Great Fire of London",
    "chapter": "Disasters and Rescues",
    "year": 1666,
    "when": "1666",
    "kids": [
      "Long ago, London’s houses were made of wood, packed close together.",
      "One night, a fire started in a bakery on Pudding Lane.",
      "The wind blew the flames from house to house.",
      "A man named Samuel Pepys buried his cheese in the garden to save it!",
      "Sailors blew up houses with gunpowder, to make gaps the fire couldn’t jump.",
      "After four days, the fire was finally stopped.",
      "London was rebuilt with brick and stone, and a new St Paul’s.",
      "A tall column marks the spot. It is as tall as it is far from the bakery!"
    ],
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
    "kidPictures": [
      [
        "File:Old House in Grub Street, London, illustrating timber construction.jpg"
      ],
      [
        "File:Thomas Faryner shop plaque Pudding Lane City of London England.jpg"
      ],
      [
        "File:Lieve Verschuier - De grote brand van Londen in 1666 - 380 - Museum of Fine Arts, Budapest.jpg"
      ],
      [
        "File:Parmigiano Reggiano meules MIN Rungis.jpg"
      ],
      [
        "File:The Great Fire of London, with Ludgate and Old St. Paul's.JPG"
      ],
      [
        "File:Great Fire of London Map.png"
      ],
      [
        "File:St Paul's Cathedral Dome from One New Change - Square Crop.jpg"
      ],
      [
        "File:The Monument, London 3.jpg"
      ]
    ],
    "grown": [
      "In 1666, London was a crowded city of narrow streets and wooden houses, built so close together that the upper floors almost touched across the lanes. That summer had been hot and dry, and the wood was dry as tinder.",
      "Early on Sunday morning, September 2, a fire started in the bakery of Thomas Farriner, the king’s baker, on Pudding Lane. The family escaped through an upstairs window. The Lord Mayor was woken up and came to look, but he thought it was a small fire and went back to bed.",
      "A strong wind blew the flames from house to house. Near the river, warehouses full of oil, tar, coal and brandy caught fire. People fled with whatever they could carry, piling their things onto carts and boats on the Thames. Firefighting meant leather buckets of water and hooks to pull down burning houses, and it wasn’t enough.",
      "A young navy official named Samuel Pepys wrote about the fire in his diary. He saw pigeons that didn’t want to leave their homes, flying around the windows until their wings singed. As the flames came closer to his own house, he dug a hole in his garden and buried his important papers, his wine and his Parmesan cheese.",
      "Pepys advised King Charles II to pull down houses to stop the fire. The king and his brother joined in, passing buckets and directing the work. Finally, sailors blew up rows of houses with gunpowder, making gaps that the fire couldn’t jump.",
      "After four days the wind dropped, and the fire was stopped. By then, about 13,000 houses, 87 churches and the great old St Paul’s Cathedral had burned. Very few deaths were recorded, though historians think there may have been more.",
      "London was rebuilt with wider streets and houses of brick and stone instead of wood. The architect Christopher Wren designed a magnificent new St Paul’s Cathedral with a great dome, which still stands.",
      "Near Pudding Lane, a tall stone column called the Monument was built to remember the fire. It is 202 feet tall, and it stands exactly 202 feet from where the bakery was. You can climb its 311 steps to the top."
    ]
  },
  {
    "id": "krakatoa-eruption-1883",
    "title": "The Volcano Heard Around the World",
    "chapter": "Disasters and Rescues",
    "year": 1883,
    "when": "1883",
    "kids": [
      "Krakatoa was a volcano on an island in the sea.",
      "In 1883, it exploded with an enormous BANG!",
      "It was the loudest sound ever heard, thousands of miles away!",
      "Ash rose high into the sky and spread around the Earth.",
      "For months, sunsets all over the world glowed bright red!",
      "In America, the sky glowed so red that people called the fire engines!",
      "Today, a new volcano, the Child of Krakatoa, grows there."
    ],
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
    "kidPictures": [
      [
        "File:1801 Cary Map of the East Indies and Southeast Asia ( Singapore, Borneo, Sumatra, Java, Philippines) - Geographicus - EastIndies-cary-1801.jpg"
      ],
      [
        "File:Krakatoa eruption lithograph.jpg"
      ],
      [
        "File:Rodrigues Island Beach.jpg"
      ],
      [
        "File:Raikoke Volcano Erupts (48132762546).jpg"
      ],
      [
        "File:Vivid evening sky over Warton - geograph.org.uk - 4645938.jpg"
      ],
      [
        "File:Horse-drawn fire engine, 2018 Dombóvár.jpg"
      ],
      [
        "File:AnukKrakatau-volcanological-survey-of-Indonesia-1979.jpg"
      ]
    ],
    "grown": [
      "Krakatoa was a volcanic island in the narrow strait between the islands of Java and Sumatra, in what is now Indonesia. Ships sailed past it all the time. It had been quiet for two hundred years. In May 1883, it began to rumble and puff clouds of ash and steam. Some people even took a boat trip to look at it.",
      "On August 26 and 27, Krakatoa exploded in a series of tremendous blasts. Most of the island was blown apart and collapsed into the sea. The explosions caused enormous waves, called tsunamis, that swept over the coasts of Java and Sumatra, destroying many towns and villages, and tens of thousands of people lost their lives.",
      "The biggest blast, at about ten in the morning on August 27, was probably the loudest sound in recorded history. It was heard nearly 5,000 kilometers away, on the island of Rodrigues in the Indian Ocean, where people thought it was distant cannons. The air wave went around the whole Earth about seven times, recorded by instruments in cities all over the world.",
      "Ash and tiny droplets rose high into the sky and spread around the globe, carried by the winds.",
      "For months, sunsets everywhere glowed brilliant red, orange and purple. The glowing skies may even have inspired painters.",
      "In towns in New York State and Connecticut, the sky was so red one evening that people called out the fire engines, thinking there was a huge fire. It was the first great disaster that the whole world learned about within hours, thanks to telegraph cables.",
      "In 1927, a new volcano began to rise from the sea where Krakatoa had been. It is called Anak Krakatau, \"Child of Krakatoa\", and it is still growing and erupting today, watched closely by scientists."
    ]
  },
  {
    "id": "san-francisco-earthquake-1906",
    "title": "The San Francisco Earthquake",
    "chapter": "Disasters and Rescues",
    "year": 1906,
    "when": "1906",
    "kids": [
      "In 1906, a huge earthquake shook San Francisco.",
      "The ground moved along a giant crack, called a fault.",
      "Then fires started, and there was no water to put them out.",
      "Many people camped in tents in the parks.",
      "Lost friends left messages at a fountain. People still meet there every year!",
      "They rebuilt the city, better than before.",
      "Today, buildings are made to sway without falling down."
    ],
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
    "kidPictures": [
      [
        "File:Sanfranciscoearthquake1906.jpg"
      ],
      [
        "File:Aerial-SanAndreas-CarrizoPlain.jpg"
      ],
      [
        "File:San Francisco Earthquake of 1906, Burning of San Francisco. Mission District - NARA - 524395.tif"
      ],
      [
        "File:Camp in Golden Gate Park Under Military Control After the 1906 San Francisco Earthquake.jpg"
      ],
      [
        "File:Lotta's Fountain San Francisco.jpg"
      ],
      [
        "File:Palace of Fine Arts (16794p).jpg"
      ],
      [
        "File:SF Transamerica full CA.jpg"
      ]
    ],
    "grown": [
      "At 5:12 in the morning on April 18, 1906, a huge earthquake shook San Francisco, a city of 400,000 people. The shaking lasted about a minute. Buildings swayed and cracked, chimneys toppled, and streets buckled. People ran out into the streets in their nightclothes.",
      "California sits on the edge of two of the giant plates that make up the Earth’s surface. The line where they meet, the San Andreas Fault, runs for more than a thousand kilometers. The plates slide past each other, but not smoothly: they get stuck for years, building up strain, then suddenly slip. That morning, the ground along the fault jumped sideways by up to six meters.",
      "The worst was still to come. Broken gas pipes and overturned stoves started fires all over the city, and the earthquake had broken the water pipes, so firefighters had almost no water. For three days, fires spread. When they finally burned out, more than 28,000 buildings and most of the city center were destroyed, and thousands of people died.",
      "More than half the city’s people lost their homes. They camped in tents in parks, like Golden Gate Park, and cooked on stoves in the street, because indoor cooking was banned until chimneys could be checked.",
      "Friends and families who had lost each other left messages at a fountain on Market Street, Lotta’s Fountain, which survived. Every year on April 18, at 5:12 in the morning, people still gather there to remember.",
      "San Francisco rebuilt quickly, and in 1915 it held a great World’s Fair to show it was back. Scientists studying the 1906 earthquake worked out how faults build up strain and release it, which is still how we understand earthquakes today.",
      "Modern buildings in California are designed to sway without falling down, with steel frames and special foundations. Schools hold earthquake drills, and children learn to \"drop, cover and hold on\" under a table."
    ]
  },
  {
    "id": "titanic-and-its-sister-ships",
    "title": "The Titanic",
    "chapter": "Disasters and Rescues",
    "year": 1912,
    "when": "1911–1916",
    "kids": [
      "Workers built the biggest ship in the world: the Titanic.",
      "People said it could never sink.",
      "On its very first trip, it hit an iceberg in the dark.",
      "There were not enough lifeboats for everyone.",
      "Its radio called for help, and another ship raced to rescue people.",
      "Since then, every ship must carry enough lifeboats for everyone.",
      "Now planes and ships watch for icebergs, and warn other ships.",
      "One woman was on all three sister ships when they had accidents, and survived every time!"
    ],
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
    "kidPictures": [
      [
        "File:Olympic Titanic Belfast.jpg"
      ],
      [
        "File:Titanic leaving Southampton.png"
      ],
      [
        "File:North Atlantic iceberg 1912.jpg"
      ],
      [
        "File:Lifeboat on davits.JPG"
      ],
      [
        "File:RMS Carpathia.jpg"
      ],
      [
        "File:RMS Olympic arriving Jarrow for scrapping.jpg"
      ],
      [
        "File:Ice Patrol DVIDS1113963.jpg"
      ],
      [
        "File:HMHS Britannic.jpg"
      ]
    ],
    "grown": [
      "In a shipyard in Belfast, in Ireland, workers built three giant sister ships, one after another: Olympic, Titanic and Britannic. They were the biggest moving objects people had ever made, longer than three football fields, with grand staircases, restaurants and even a swimming pool.",
      "Their hulls were divided into compartments with watertight walls, so many people believed they were practically unsinkable. Titanic left Southampton, England, on April 10, 1912, on its first voyage, to New York, with more than 2,200 passengers and crew.",
      "Late at night on April 14, in the icy North Atlantic, the lookouts spotted an iceberg straight ahead. The ship turned, but not fast enough. The iceberg scraped along its side, opening up too many of the compartments, and seawater poured in.",
      "The ship carried only twenty lifeboats, enough for about half the people on board. The rules at the time hadn’t kept up with how big ships had become.",
      "The radio operators sent out calls for help, and the ship Carpathia raced through the night toward them, dodging icebergs. Titanic sank about two hours and forty minutes after hitting the iceberg. When Carpathia arrived, it rescued about 700 people from the lifeboats. More than 1,500 people did not survive.",
      "The disaster changed the rules of the sea. New laws said that every ship must carry enough lifeboats for everyone, hold lifeboat drills, and keep someone listening to the radio day and night. Titanic’s older sister, Olympic, got extra lifeboats, and sailed safely for twenty-four years, earning the nickname \"Old Reliable\".",
      "Countries also set up the International Ice Patrol, which still watches for icebergs in the North Atlantic today, from airplanes, ships and satellites, and warns ships where they are.",
      "Britannic became a hospital ship in the First World War. In 1916 it hit a sea mine and sank in under an hour, but this time there were plenty of lifeboats and almost everyone was saved. One stewardess, Violet Jessop, was on Olympic when it collided with another ship in 1911, survived Titanic in 1912, and survived Britannic too. People called her \"Miss Unsinkable\"."
    ]
  },
  {
    "id": "shackleton-endurance-expedition-1914",
    "title": "Trapped in the Ice",
    "chapter": "Disasters and Rescues",
    "year": 1914,
    "when": "1914",
    "kids": [
      "In 1914, a ship called Endurance sailed for Antarctica. The plan: cross it on foot!",
      "The sea froze around the ship, and it got stuck in the ice!",
      "For months they waited. They played football on the ice, and trained the sled dogs.",
      "Then the ice squeezed, and crushed the ship. It sank!",
      "The men camped on the floating ice for five months.",
      "When the ice broke up, they rowed little boats to a rocky island.",
      "Nobody would look for them there. So six men sailed a tiny boat for help.",
      "Huge waves soaked them for sixteen days. But they reached land!",
      "Then they hiked over icy mountains for 36 hours, with screws in their boots!",
      "It took four tries to reach their friends. “Are you all well?” “All safe, all well!”",
      "In 2022, explorers found the Endurance, deep under the sea, with its name still on it!"
    ],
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
    "kidPictures": [
      [
        "File:Endurance night 1915 SLNSW.jpg"
      ],
      [
        "File:Endurance trapped in pack ice.jpg"
      ],
      [
        "File:Dog teams scouting a way to the land, 1915 - photographed by Frank Hurley (3534651563).jpg"
      ],
      [
        "File:Endurance sink.jpg"
      ],
      [
        "File:South - the story of Shackleton's last expedition, 1914-1917 - Ocean Camp.jpg"
      ],
      [
        "File:Elephant Island with Iceberg.jpg"
      ],
      [
        "File:LaunchingTheJamesCaird2.jpg"
      ],
      [
        "File:InSightOfOurGoal-NearingSouthGeorgia.jpg"
      ],
      [
        "File:Glacier at south georgia.jpg"
      ],
      [
        "File:Yelcho-1906.png"
      ],
      [
        "File:END 22 EPK WRECK STILL IMAGES-4-Credit Falklands Maritime Heritage Trust and National Geographic Caption - The stern of the Endurance with the name and emblematic polestar.jpg"
      ]
    ],
    "grown": [
      "In August 1914, the explorer Ernest Shackleton sailed for Antarctica on a strong wooden ship called Endurance, with a crew of twenty-seven men. His plan was to be the first to cross the whole frozen continent on foot. In Buenos Aires, a young stowaway hid on board; when he was found, Shackleton told him that if anyone had to be eaten, he would be first, and then made him a steward.",
      "In January 1915, in the Weddell Sea, the sea froze around Endurance and trapped it, long before they could reach land. There was nothing to do but wait for the ice to let go.",
      "The ship drifted with the ice through the long, dark Antarctic winter. To stay cheerful, the men played football on the ice, trained the sled dogs, held races and put on concerts.",
      "Then the ice began to squeeze. In October 1915, it crushed the ship’s timbers, and the men moved onto the ice with everything they could carry. A month later, Endurance sank.",
      "The 28 men camped on the floating ice for five months, with three small lifeboats they had saved, living in tents and eating seals and penguins.",
      "When the ice finally broke up in April 1916, they rowed through freezing seas for a week to a rocky, empty place called Elephant Island. It was the first time they had stood on solid ground in 497 days.",
      "Nobody would ever look for them there. So Shackleton and five others set off in one of the lifeboats, the James Caird, less than seven meters long, across about 1,300 kilometers of the stormiest ocean on Earth, toward the island of South Georgia, where there were whaling stations.",
      "Their navigator, Frank Worsley, could see the Sun only four times on the whole journey to work out their position. Waves soaked them constantly, and ice formed on the boat, which they had to chip off. After sixteen days, they landed on South Georgia.",
      "But they had landed on the wrong side, and their boat was too battered to sail around. So Shackleton, Worsley and Tom Crean walked across the island’s unmapped, icy mountains, for 36 hours without stopping, with screws from the boat stuck through their boots for grip. At last they heard the whistle of the whaling station, and stumbled in, filthy and bearded.",
      "It took four tries to break through the ice to Elephant Island. On August 30, 1916, a Chilean ship, the Yelcho, finally got through. Shackleton called out, \"Are you all well?\" and the reply came back: \"All safe, all well!\" Every one of the 22 men left there had survived.",
      "In 2022, explorers using underwater robots found the wreck of Endurance, three kilometers deep in the Weddell Sea, still remarkably whole, with its name still clear on the stern. It is protected, and left where it lies."
    ]
  },
  {
    "id": "mount-st-helens-eruption-1980",
    "title": "The Mountain That Blew Its Top",
    "chapter": "Disasters and Rescues",
    "year": 1980,
    "when": "1980",
    "kids": [
      "Mount St. Helens was a snowy mountain with a lake at its foot.",
      "In 1980, it started to rumble and bulge.",
      "Scientists saw its side swelling up. They warned everyone to leave.",
      "Then its side slid away, and it exploded!",
      "The blast knocked down whole forests.",
      "Ash fell on towns far away. In some places, it was dark at noon!",
      "But soon, flowers grew back in the ash.",
      "Today, plants and animals are coming back to the mountain."
    ],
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
    "kidPictures": [
      [
        "File:St Helens before 1980 eruption.jpg"
      ],
      [
        "File:Steam Plume, Mount St Helens (4939).jpg"
      ],
      [
        "File:Mount St Helens North Face Collapse (Photo 4).png"
      ],
      [
        "File:MSH80 st helens eruption plume 07-22-80.jpg"
      ],
      [
        "File:800604-2-17 Blowdown, Mount St Helens, May 1980 - Hughes (21851831898).jpg"
      ],
      [
        "File:060 Ash from Mt St Helens eruption blankets Yakima, WA 5-18-1980 (36209261665).jpg"
      ],
      [
        "File:061 Fireweed and MSH resize (21851945358).jpg"
      ],
      [
        "File:Mt St Helens 8985.jpg"
      ]
    ],
    "grown": [
      "Mount St. Helens was a beautiful snow-capped mountain in Washington State, with a clear lake, Spirit Lake, at its foot, surrounded by thick forests. It hadn’t erupted for more than a hundred years.",
      "In March 1980, it began to wake up: small earthquakes shook it, and steam blasted out of new holes at the top.",
      "Scientists rushed to study it. They noticed something alarming: the north side of the mountain was bulging outward, growing about a meter and a half every day, as melted rock, called magma, pushed up inside. They warned that the bulge could collapse. The area around the volcano was closed, and people living nearby were told to leave.",
      "At 8:32 on Sunday morning, May 18, 1980, a small earthquake shook the mountain. The whole bulging north side slid away in the largest landslide ever recorded. With the side gone, the gas and magma trapped inside exploded sideways, like a shaken bottle of soda when the cap comes off.",
      "The blast flattened the forests for miles around, laying huge trees down like matchsticks. Melted snow and ash made rivers of mud that rushed down the valleys. The mountain lost about 400 meters of height, and now has a huge horseshoe-shaped crater. Fifty-seven people died, but scientists believe the warnings saved thousands of lives.",
      "A cloud of ash rose more than twenty kilometers into the sky, and the wind carried it across eleven states. In some towns, streetlights came on at midday, and people shoveled ash like snow.",
      "Many thought the land would be dead for a very long time. But life came back faster than expected. Pocket gophers and some frogs and fish had survived under the ground and under ice. Seeds blew in. Bright pink fireweed and purple lupine flowers grew in the gray ash, and their roots made the soil richer.",
      "Elk and deer returned, and young trees are growing tall. Today the area is a National Volcanic Monument, a giant outdoor laboratory where scientists study how nature recovers. The mountain is still active, and it’s one of the most closely watched volcanoes in the world."
    ]
  },
  {
    "id": "tilly-smith-2004-tsunami",
    "title": "The Girl Who Warned the Beach",
    "chapter": "Disasters and Rescues",
    "year": 2004,
    "when": "2004",
    "kids": [
      "Far away, an earthquake under the sea pushed up the water. Giant waves raced across the ocean.",
      "A girl named Tilly was on holiday at the beach.",
      "Suddenly, the sea pulled far back, and the water bubbled.",
      "Tilly had just learned about tsunamis in school.",
      "She knew: a giant wave was coming!",
      "Her family warned everyone, and they got off the beach just in time.",
      "Now, kids everywhere learn the signs of a tsunami."
    ],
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
    "kidPictures": [
      [
        "File:2004 Indonesia Tsunami Complete.gif"
      ],
      [
        "File:Banana beach Phuket 2017 - 06.jpg"
      ],
      [
        "File:Beach, Lydd on Sea - geograph.org.uk - 449281.jpg"
      ],
      [
        "File:Tsunami run-up, height, and inundation.png"
      ],
      [
        "File:Big wave breaking in Santa Cruz.jpg"
      ],
      [
        "File:Leaving Tsunami Hazard Zone Sign SBCA.jpg"
      ],
      [
        "File:Semporna Sabah Tsunami-Early-Warning-System-03.jpg"
      ]
    ],
    "grown": [
      "On the morning of December 26, 2004, a huge earthquake shook the floor of the Indian Ocean, off the coast of the island of Sumatra in Indonesia. It was one of the strongest earthquakes ever recorded. The sea floor jumped up along a line more than a thousand kilometers long, pushing up the water above it and sending giant waves, called tsunamis, racing across the ocean as fast as a jet plane.",
      "Far away, on Maikhao Beach in Thailand, a ten-year-old English girl named Tilly Smith was on holiday with her family. It was a sunny morning, and the beach was full of people.",
      "Tilly noticed something strange. The sea was pulling back, far out from the beach, and the water was frothing and bubbling, like the foam on a milkshake. Boats out on the water were bobbing oddly. People walked out onto the wet sand to look.",
      "Just two weeks before, in her geography class at school, her teacher had shown a video about tsunamis. He had explained that before a tsunami arrives, the sea often draws back suddenly from the shore, and that you have only minutes to get to high ground.",
      "Tilly recognized the signs. She told her mother, \"Mummy, we must get off the beach now. I think there’s going to be a tsunami.\" At first her mother didn’t understand, but Tilly kept insisting, becoming more and more upset.",
      "Her father listened, and told the hotel staff and a guard, who cleared the beach. Minutes later, a wall of water swept over the beach and into the hotel grounds. Thanks to Tilly, about a hundred people on that beach got away in time, and no one there was killed. Elsewhere around the Indian Ocean, a great many people lost their lives, because there was no warning system and few people knew the signs.",
      "After the disaster, countries around the Indian Ocean built a tsunami warning system, with sensors in the ocean and sirens on the coasts. Today, schools in many countries teach children what Tilly learned: if the sea suddenly pulls back, run to high ground."
    ]
  },
  {
    "id": "miracle-on-the-hudson-2009",
    "title": "The Plane That Landed on a River",
    "chapter": "Disasters and Rescues",
    "year": 2009,
    "when": "2009",
    "kids": [
      "A plane took off from New York with 155 people on board.",
      "It flew into a flock of geese, and both engines stopped!",
      "The captain also flew gliders, planes with no engines at all!",
      "He couldn’t reach an airport. So he landed on a river!",
      "The plane floated, and everyone climbed out onto the wings.",
      "Boats came quickly to pick them up.",
      "Before leaving, the captain checked the cabin twice, to make sure no one was left.",
      "Everyone was safe! Today, the plane is in a museum."
    ],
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
    "kidPictures": [
      [
        "File:N672AW Airbus A320 US Airways (8904141517).jpg"
      ],
      [
        "File:A flock of Canada Geese in Mechelen.jpg"
      ],
      [
        "File:Glider (sailplane) with front-end electric sustainer (FES).jpg"
      ],
      [
        "File:George Washington Bridge from Ross Point NJ1.jpg"
      ],
      [
        "File:US Airways Flight 1549 (N106US) after crashing into the Hudson River (crop 1).jpg"
      ],
      [
        "File:US Air Flight 1549 rescue efforts.jpg"
      ],
      [
        "File:Orlando Airport 12.jpg"
      ],
      [
        "File:N106US aviation museum.jpg"
      ]
    ],
    "grown": [
      "On the afternoon of January 15, 2009, US Airways Flight 1549 took off from LaGuardia Airport in New York, heading for Charlotte, North Carolina, with 155 people on board.",
      "Less than two minutes after takeoff, about 850 meters up, the plane flew straight into a flock of big Canada geese. Several hit the engines with loud bangs, and both engines lost power. The plane was over one of the most crowded cities in the world, with no engines.",
      "The captain was Chesley Sullenberger, called Sully, a pilot with more than forty years of experience who also flew gliders, planes that fly without any engine at all. A plane with no engines doesn’t fall like a stone; it glides, slowly coming down. His first officer, Jeff Skiles, worked through the emergency checklist to try to restart the engines.",
      "Air traffic control offered runways at two airports, but Sully quickly worked out that the plane was too low and slow to reach either one. \"We’re gonna be in the Hudson,\" he said: the wide river running along the side of Manhattan. He glided over the George Washington Bridge and touched down on the cold river, keeping the wings level and the nose up, so the plane skimmed along the water and stayed in one piece.",
      "It was about three and a half minutes after the birds hit. The flight attendants got everyone out through the doors onto the wings and the inflatable slides, standing in icy water as the plane slowly sank.",
      "Within minutes, ferry boats and rescue boats arrived and pulled everyone aboard.",
      "Before he left, Sully walked through the cabin twice, checking every row, to make sure no one was left inside.",
      "All 155 people survived. People called it the \"Miracle on the Hudson\". The pilots said it wasn’t a miracle but training, teamwork, and everyone doing their job, from the cabin crew to the ferry captains. The plane is now in a museum in Charlotte, the city it was flying to."
    ]
  },
  {
    "id": "chilean-mine-rescue-2010",
    "title": "Rescuing the Miners",
    "chapter": "Disasters and Rescues",
    "year": 2010,
    "when": "2010",
    "kids": [
      "Deep under a desert in Chile, miners were digging for copper and gold.",
      "The mine collapsed, and 33 miners were trapped deep underground.",
      "They had food for just a few days. Every two days, each got one spoonful of tuna!",
      "Rescuers drilled little holes, looking for them.",
      "Their families waited at the top, in a camp they called Camp Hope.",
      "After 17 days, a note came up: “We are well, the 33!”",
      "Engineers built a capsule to pull the miners up, one by one.",
      "After 69 days, all 33 miners came out safely!"
    ],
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
    "kidPictures": [
      [
        "File:San Jose Mine, Chile.jpg"
      ],
      [
        "File:Mine tunnel wall.jpg"
      ],
      [
        "File:Tuna can (2).jpg"
      ],
      [
        "File:Geotechnical Drilling Rig at Desert - By Eng. Fadi Fayyadh Al Toubeh - panoramio.jpg"
      ],
      [
        "File:Flag of Chile (1818) Variante.png"
      ],
      [
        "File:Paisaje cerca de la mina de Collahuasi, Chile, 2016-02-10, DD 16-21 PAN.JPG"
      ],
      [
        "File:Replica of the Fénix 2 Chilean Mine Rescue Capsule in Canberra.jpg"
      ],
      [
        "File:Chile Mine Rescue (5075430391).jpg"
      ]
    ],
    "grown": [
      "The San José mine is in the Atacama Desert in Chile, one of the driest places on Earth. Miners there dug for copper and gold deep inside the mountain, along a tunnel that spiraled down for kilometers.",
      "On August 5, 2010, a huge part of the mountain collapsed inside the mine, blocking the tunnel. Thirty-three miners were trapped about 700 meters underground, deeper than two Eiffel Towers stacked on top of each other. They gathered in a small emergency shelter.",
      "The shelter had food for only two or three days. The miners shared it out very carefully: every two days, each man got a spoonful of tuna, a sip of milk and a bite of biscuit. They organized themselves, took turns keeping watch, and prayed together.",
      "Above ground, nobody knew if they were alive. Rescue teams began drilling narrow holes, each about as wide as a grapefruit, trying to hit the shelter far below. It was like trying to hit a coin with a long needle.",
      "The miners’ families camped by the mine, in tents, waiting for news. They called their camp \"Camp Hope\", and put up a Chilean flag for each miner.",
      "On the seventeenth day, a drill broke through into a tunnel near the shelter. The miners banged on it and tied notes to it. When the drill was pulled up, rescuers found a note written in red: \"We are well in the shelter, the 33.\" The whole country celebrated. Through that narrow hole, rescuers sent down food, water, medicine, letters and a camera.",
      "Getting the men out needed a much bigger hole. Three teams drilled at the same time. Engineers from Chile’s navy, with advice from NASA, built a narrow steel capsule, painted red, white and blue, called the Fénix, just wide enough for one man.",
      "On October 12 and 13, the Fénix went down and came up again and again, carrying the miners one at a time, each ride taking about fifteen minutes. More than a billion people watched on television. After 69 days underground, all thirty-three miners came out alive. The last one out was their shift leader, who had helped keep them organized."
    ]
  },
  {
    "id": "tham-luang-cave-rescue-2018",
    "title": "The Boys in the Cave",
    "chapter": "Disasters and Rescues",
    "year": 2018,
    "when": "2018",
    "kids": [
      "Twelve boys from a soccer team and their coach went into a big cave.",
      "Heavy rain flooded the cave, and they were trapped inside.",
      "Deep inside, their coach taught them to sit quietly and stay calm, to save energy.",
      "Divers from all over the world came to help find them.",
      "After nine days, divers found them all, alive!",
      "Workers pumped water out of the cave. Farmers let their fields flood, to help.",
      "The divers carried them out through the flooded tunnels, one by one.",
      "Everyone came home safe!"
    ],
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
    "kidPictures": [
      [
        "File:Tham Luang Nang Non, cave mouth.jpg"
      ],
      [
        "File:Monsoon rain in Yangon, Myanmar, 20160812 082637.jpg"
      ],
      [
        "File:DARK CAVES,BELUM,AP - panoramio.jpg"
      ],
      [
        "File:Cave Diver.png"
      ],
      [
        "File:Divers in Suhadolca 2021.jpg"
      ],
      [
        "File:Water pumps and hoses are laid out in anticipation of flooding in Calgary, Alberta, Canada in June 2022.jpg"
      ],
      [
        "File:Full face diving mask - ocean reef.JPG"
      ],
      [
        "File:Tham Luang - monument2.jpg"
      ]
    ],
    "grown": [
      "On June 23, 2018, twelve boys from a soccer team called the Wild Boars, aged eleven to sixteen, and their 25-year-old coach went to explore the Tham Luang cave in northern Thailand after practice.",
      "While they were inside, heavy monsoon rain began to pour, and water rushed into the cave, flooding the tunnels behind them. They retreated deeper and deeper into the mountain, until they found a dry, muddy ledge, about four kilometers from the entrance.",
      "Inside, the coach, who had once trained as a Buddhist monk, taught the boys to meditate, to stay calm and save energy. They drank water dripping from the cave walls and dug at the rock, hoping to find a way out.",
      "When the boys didn’t come home, their families raised the alarm. Thai Navy divers began searching, and soon volunteers and experts came from all over the world: cave divers from Britain, Australia and elsewhere, engineers, doctors and soldiers. The passages were narrow, full of muddy water with no visibility at all, and fast currents.",
      "After nine days, two British cave divers came up out of the water near the ledge and saw thirteen thin, muddy faces in the light of their headlamps. \"How many of you?\" one asked. \"Thirteen.\" \"Brilliant.\" All of them were alive.",
      "But getting them out seemed almost impossible. The boys couldn’t dive, and more rain was coming. Workers pumped millions of liters of water out of the cave, and farmers let their rice fields be flooded so the water had somewhere to go. A former Thai Navy diver, Saman Kunan, died while placing air tanks along the route, showing how dangerous it was.",
      "The divers made a daring plan. An Australian doctor who was also a cave diver gave each boy medicine to make him sleep calmly. Then the divers, each guiding one boy in a full-face mask, swam and carried them through the flooded passages, passing them from team to team along a rope.",
      "Over three days, July 8 to 10, all twelve boys and their coach were brought out alive. Thousands of people from many countries had worked together to save them. A statue of Saman Kunan stands near the cave today."
    ]
  },
  {
    "id": "rosetta-stone-and-hieroglyphs",
    "title": "The Stone That Unlocked Hieroglyphs",
    "chapter": "Great Discoveries",
    "year": 1799,
    "when": "1799–1822",
    "kids": [
      "Long ago, Egyptians wrote with little pictures called hieroglyphs.",
      "For many hundreds of years, nobody could read them.",
      "Then soldiers found a stone with writing in three kinds of script.",
      "One kind was Greek, which scholars could read!",
      "Kings’ names were inside ovals. Matching them with the Greek names showed what sound each picture made!",
      "A young man named Champollion worked on the puzzle for years.",
      "When he figured it out, he shouted “I’ve got it!”, and fainted!",
      "Now we can read hieroglyphs."
    ],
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
    "kidPictures": [
      [
        "File:Hieroglyphs from the tomb of Seti I.jpg"
      ],
      [
        "File:Temple of Horus at Edfu, wall carving- Egypt Wellcome M0002874.jpg"
      ],
      [
        "File:Rosetta Stone.JPG"
      ],
      [
        "File:Greek Script from Rosetta Stone (36536704245).jpg"
      ],
      [
        "File:Cartouche Ptolemy XII Kom Ombo.jpg"
      ],
      [
        "File:Leon Cogniet - Jean-Francois Champollion.jpg"
      ],
      [
        "File:Champollion table.jpg"
      ],
      [
        "File:Edfu cartouche Cleopatra 2.JPG"
      ]
    ],
    "grown": [
      "The walls of ancient Egyptian temples and tombs are covered in hieroglyphs: little pictures of birds, eyes, snakes, feet and reeds. For more than three thousand years, Egyptians wrote with them.",
      "But by about AD 400, the last people who could read them were gone. For fourteen hundred years, nobody in the world could understand a single word. Some scholars guessed the pictures were secret symbols full of hidden wisdom.",
      "In July 1799, French soldiers who had invaded Egypt were rebuilding an old fort near the town of Rashid, which Europeans called Rosetta. In the wall they found a large slab of dark stone covered in writing. It had the same message written three times, in three scripts: hieroglyphs at the top; Demotic, the everyday handwriting of Egypt, in the middle; and ancient Greek at the bottom.",
      "Scholars could read Greek. It was a decree from 196 BC about honoring a young king, Ptolemy V. If the same words were in all three scripts, the Greek could be used as a key to unlock the others. The British took the stone, which is now in the British Museum in London, and copies were sent to scholars across Europe.",
      "It was still a fiendish puzzle. An English scientist, Thomas Young, worked out that some hieroglyphs inside oval rings, called cartouches, spelled the names of kings, like Ptolemy. The Greek text on the stone mentioned Ptolemy too, so the pictures inside the oval had to spell out the sounds P-T-O-L-M-Y-S, the way he is named in Greek. Each picture was a clue to a sound, and other royal names, like Cleopatra, which shares some of the same letters, helped check the guesses.",
      "A young Frenchman named Jean-François Champollion had been fascinated by Egypt since he was a boy, and had learned many languages, including Coptic, a late form of the Egyptian language. Comparing royal names like Ptolemy and Cleopatra, he worked out the sounds of many signs. Then he realized the key secret: some signs stood for sounds, like letters, and others for whole ideas.",
      "On September 14, 1822, Champollion reportedly rushed into his brother’s office, shouted \"Je tiens l’affaire!\", \"I’ve got it!\", and fainted from excitement. Soon he could read whole hieroglyphic texts.",
      "The voices of ancient Egypt could be heard again: their prayers, stories, letters and lists. Today, \"a Rosetta Stone\" means any key that unlocks a mystery."
    ]
  },
  {
    "id": "schliemann-and-troy",
    "title": "Digging for Troy",
    "chapter": "Great Discoveries",
    "year": 1871,
    "when": "1871",
    "kids": [
      "An old Greek poem told about a great city called Troy.",
      "A story said soldiers hid inside a giant wooden horse!",
      "People wondered: was Troy real, or just a story?",
      "A man named Schliemann started digging in a big hill in Turkey.",
      "He found many cities, one on top of another, like layers of a cake!",
      "He found gold, and called it the treasure of Troy’s king. But it was much older!",
      "Later diggers worked slowly and carefully. One city had strong walls, and had been burned.",
      "Today, you can walk among the walls of Troy."
    ],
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
    "kidPictures": [
      [
        "File:Iliad - 14th Century.jpg"
      ],
      [
        "File:Trojan horse in Canakkale, Turkey.jpg"
      ],
      [
        "File:Hisarlık (City of Troy).jpg"
      ],
      [
        "File:Troy Schliemann trench 2650.jpg"
      ],
      [
        "File:Walls of Troy (2).jpg"
      ],
      [
        "File:Priam's treasure (r).jpg"
      ],
      [
        "File:Walls of Troy (3).jpg"
      ],
      [
        "File:Troy ramp 2665.jpg"
      ]
    ],
    "grown": [
      "Almost three thousand years ago, the Greek poet Homer told the story of the Trojan War in a long poem called the Iliad. It tells of the great walled city of Troy, besieged by Greek heroes for ten years.",
      "Another story tells how the Greeks finally got into the city: they built a giant wooden horse, hid soldiers inside, and pretended to sail away. The Trojans pulled the horse into the city as a prize. At night, the soldiers climbed out and opened the gates.",
      "For a long time, many scholars thought Troy was only a legend, like the gods and monsters in the same stories.",
      "Heinrich Schliemann was a German businessman who had grown rich trading. He loved Homer and was determined to find Troy. A British man who lived in Turkey, Frank Calvert, had become convinced that Troy lay under a big mound called Hisarlik, and showed him. In 1871, Schliemann began digging there with large teams of workers. He was in a hurry, and cut a huge trench right through the mound, destroying a lot as he went.",
      "He found that the mound was made of many cities, built one on top of another over thousands of years, like layers of a cake. When a city was destroyed, people leveled the ruins and built again on top.",
      "In 1873 he announced he had found \"Priam’s Treasure\", a collection of gold jewelry, cups and weapons, named after the king of Troy in the Iliad. His wife Sophia was photographed wearing some of it. But the treasure turned out to be about a thousand years older than Homer’s Troy, and some people doubted his stories about how he found it.",
      "Later archaeologists, digging more carefully, counted at least nine main cities in the mound. One of them, from around 1200 BC, was a large city with mighty walls, and shows signs of fire and destruction. Many archaeologists think it might be the city behind Homer’s story, though no one can be sure the Trojan War really happened as the poem tells it.",
      "Schliemann made mistakes and sometimes stretched the truth. But he showed that the world of Homer’s stories had a real place behind it. Today Troy is a World Heritage Site, and visitors can walk among its ancient walls, and climb a big wooden horse built for tourists."
    ]
  },
  {
    "id": "antikythera-mechanism-1901",
    "title": "The Ancient Computer from the Sea",
    "chapter": "Great Discoveries",
    "year": 1901,
    "when": "1901",
    "kids": [
      "Long ago, divers looking for sponges found an old shipwreck.",
      "A diver came up shaking: he’d seen people on the sea floor! But they were statues.",
      "They also found a lumpy green rock.",
      "Inside were tiny gear wheels!",
      "Scientists X-rayed it, and found dozens of gears, and tiny writing inside!",
      "It was a machine for showing the Sun, Moon, and stars.",
      "Turn the handle, and it showed eclipses, and even when the Olympic Games were!",
      "It’s more than 2,000 years old, the oldest computer ever found!"
    ],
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
    "kidPictures": [
      [
        "File:Antikythera island seen from ferry from Kissamos.jpg"
      ],
      [
        "File:Antikythera Ephebe Upper Body.jpg"
      ],
      [
        "File:Antikythera Fragment G (Front).webp"
      ],
      [
        "File:Antikythera Fragment A (Front).webp"
      ],
      [
        "File:41598 2021 84310 Fig4 HTML.jpg"
      ],
      [
        "File:Antikythera model front panel Mogi Vicentini 2007.JPG"
      ],
      [
        "File:Reconstruction of the Antikythera mechanism (7751351552).jpg"
      ],
      [
        "File:Archäologisches Nationalmuseum Athen.jpg"
      ]
    ],
    "grown": [
      "In the spring of 1900, Greek sponge divers sailing home were caught in a storm and sheltered near the small island of Antikythera, between Crete and mainland Greece. When the weather cleared, one diver went down to look for sponges.",
      "He came up shaking, saying he had seen a heap of dead bodies on the seabed. They turned out to be bronze and marble statues, lying around the wreck of an ancient ship. Over the next year, the divers brought up statues, glass bowls, pottery and coins. Diving then was very dangerous, in heavy suits with air pumped from above.",
      "Among the finds was a shapeless lump of corroded bronze and wood, about the size of a shoebox, that nobody paid much attention to.",
      "In 1902, an archaeologist noticed that it had cracked open, and inside he saw a gear wheel, with tiny triangular teeth. No one had thought the ancient Greeks could make anything like it.",
      "Over the next century, scientists studied it with X-rays, and in 2005 with powerful scanners that could see inside the fragments in 3D. They counted about thirty bronze gears, some with more than two hundred teeth, and found thousands of tiny engraved letters: the machine’s instruction manual.",
      "It turned out to be an astronomical calculator, made about 2,100 years ago. By turning a handle, you could see on its dials where the Sun and Moon would be in the sky on any date, and the phase of the Moon. It probably showed the planets too.",
      "It could predict when eclipses would happen. One dial even showed the four-year cycle of the Olympic Games and other athletic contests. Scientists and clockmakers have built working copies to understand how it worked.",
      "The Antikythera Mechanism is often called the world’s oldest known computer. Nothing as complex has been found from the next thousand years. It is now in the National Archaeological Museum in Athens, and scientists are still working out its secrets."
    ]
  },
  {
    "id": "machu-picchu-1911",
    "title": "The City in the Mountains",
    "chapter": "Great Discoveries",
    "year": 1911,
    "when": "1911",
    "kids": [
      "High in the mountains of Peru, the Incas built a city on a mountaintop.",
      "Their stone walls fit together perfectly.",
      "In earthquakes, the stones bounce, and settle back into place!",
      "Stone channels brought spring water to sixteen fountains.",
      "Later, people left, and the jungle grew over it.",
      "Local farmers knew it was there.",
      "In 1911, a farmer and a local boy led an explorer up to see it.",
      "Now, people from all over the world come to visit!"
    ],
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
    "kidPictures": [
      [
        "File:80 - Machu Picchu - Juin 2009 - edit.jpg"
      ],
      [
        "File:Machu Picchu, Perú, 2015-07-30, DD 43.JPG"
      ],
      [
        "File:Cusco Piedra de los doce angulos.jpg"
      ],
      [
        "File:079 Fountain Machu Picchu Peru 2337 (14976819640).jpg"
      ],
      [
        "File:Peru Machu Picchu Sunrise.jpg"
      ],
      [
        "File:Llama on Machu Picchu.jpg"
      ],
      [
        "File:Machu Picchu.png"
      ],
      [
        "File:Peru Machu Picchu Sunrise 2.jpg"
      ]
    ],
    "grown": [
      "High in the Andes mountains of Peru, on a narrow ridge between two peaks, far above a roaring river, lies Machu Picchu. It was built by the Incas around 1450, probably as a royal estate for the emperor Pachacuti, with palaces, temples, houses and hundreds of stepped farming terraces clinging to the steep slopes.",
      "Its stone walls are a marvel. Inca masons shaped big granite blocks so carefully that they fit together without any mortar, so tightly that you can’t slip a knife blade between them.",
      "Peru has many earthquakes. Because the blocks are not glued together, and the walls lean slightly inward, when the ground shakes the stones jiggle and settle back into place. Walls built later by the Spanish have often fallen down, while the Inca walls still stand.",
      "Inca engineers brought water from a mountain spring in a stone channel, down through the city to sixteen stone fountains, one after another. The first fountain was next to the emperor’s house, so he got the cleanest water.",
      "Machu Picchu was used for less than a hundred years. After the Spanish conquered the Inca Empire in the 1530s, it was abandoned. Remarkably, the Spanish never found it, so it was never looted or destroyed. Over the centuries the forest grew over much of it.",
      "Local farmers knew it was there. A few families even lived and farmed on its terraces. But the outside world knew almost nothing about it.",
      "In July 1911, an American explorer named Hiram Bingham was searching for the last Inca strongholds. A local farmer, Melchor Arteaga, guided him up the steep mountainside in pouring rain. At the top, a family farming there sent a young boy, Pablito Alvarez, to lead Bingham to the ruins. Bingham came back to study it, and his photographs made it famous around the world.",
      "Bingham took thousands of objects back to Yale University in the United States; after a long dispute, they were returned to Peru in 2011 and 2012. Today, Machu Picchu is one of the most famous places on Earth, and visitors share it with the llamas that graze on its terraces."
    ]
  },
  {
    "id": "tutankhamuns-tomb-1922",
    "title": "Tutankhamun’s Tomb",
    "chapter": "Great Discoveries",
    "year": 1922,
    "when": "1922",
    "kids": [
      "Kings of Egypt were buried with treasures, in secret tombs.",
      "Robbers found most of them. But one tomb was still hidden.",
      "Howard Carter searched for years. Then he had money for just one more try.",
      "Workers found a stone step, then stairs going down.",
      "Carter peeked in with a candle: “I see wonderful things!”",
      "Inside were golden treasures for a young king named Tutankhamun.",
      "There were 5,000 things, even toys and board games! It took ten years to sort them.",
      "His beautiful golden mask is in a museum today."
    ],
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
    "kidPictures": [
      [
        "File:Luxor Valley of the Kings R01.jpg"
      ],
      [
        "File:Tourists outside Tutankhamun's tomb, February 1923.jpg"
      ],
      [
        "File:Thebes, Luxor, Egypt, Valley of the Kings from above.jpg"
      ],
      [
        "File:Tut-ench-Amun - ein agyptisches Konigsgrab Bd. 1 1924 (151709708).jpg"
      ],
      [
        "File:Tutankhamun tomb photographs 2 020.jpg"
      ],
      [
        "File:Tutankhamun throne 3.jpg"
      ],
      [
        "File:Senet game pieces (Tutankhamun).jpg"
      ],
      [
        "File:Mask of Tutankhamun in 2025.jpg"
      ]
    ],
    "grown": [
      "The pharaohs of ancient Egypt were buried with treasures to take into the afterlife. Many were buried in tombs cut into the rock of the Valley of the Kings, near the city of Luxor.",
      "But almost all of those tombs had been broken into and robbed, often in ancient times. A British archaeologist named Howard Carter believed that one king’s tomb was still missing: Tutankhamun, a young pharaoh who ruled about 3,300 years ago and died at about nineteen.",
      "For years, paid by a wealthy Englishman, Lord Carnarvon, Carter searched the valley, moving tons of rubble and finding almost nothing. In 1922, Lord Carnarvon told him there was money for just one more season.",
      "On November 4, 1922, just days into that last season, a workman uncovered a stone step cut into the rock. Workers cleared a staircase of sixteen steps leading down to a sealed doorway. Carter covered it back up and sent a telegram to Lord Carnarvon in England, who hurried to Egypt.",
      "On November 26, Carter made a small hole in the second sealed door, held up a candle, and peered in. Hot air rushed out, making the flame flicker. As his eyes adjusted, details emerged from the darkness: strange animals, statues and gold, everywhere the glint of gold. Lord Carnarvon asked, \"Can you see anything?\" Carter replied, \"Yes, wonderful things.\"",
      "Tutankhamun was not one of Egypt’s greatest pharaohs. He is famous because his tomb, small and hidden under rubble from later tombs, was almost untouched. In 1925 they opened the king’s nested coffins. The innermost one was made of solid gold.",
      "The tomb held more than five thousand objects: golden couches shaped like animals, chariots, a golden throne, jewelry, weapons, clothes, toys, board games, food, and even a lock of his grandmother’s hair. It took Carter and his team about ten years to record and remove everything carefully.",
      "On the young king’s head was a gold mask with blue stripes of glass and the blue stone lapis lazuli. Newspapers made up stories about a \"mummy’s curse\", but there was no curse: Carter lived for many more years. Today Tutankhamun’s treasures are in the Grand Egyptian Museum near the pyramids of Giza."
    ]
  },
  {
    "id": "sutton-hoo-ship-burial-1939",
    "title": "The Ghost Ship in the Ground",
    "chapter": "Great Discoveries",
    "year": 1939,
    "when": "1939",
    "kids": [
      "A woman wondered what was inside the grassy hills on her land.",
      "A digger named Basil Brown found rows of old iron rivets.",
      "It was the shape of a giant ship, buried in the sand!",
      "Inside were treasures for a king.",
      "There was even a helmet with a face mask!",
      "A war was coming, so the treasures were hidden in an underground train tunnel.",
      "Today, you can see the treasures in a museum."
    ],
    "connectsTo": [],
    "sources": [
      {
        "label": "Wikipedia — Sutton Hoo",
        "url": "https://en.wikipedia.org/wiki/Sutton_Hoo"
      }
    ],
    "imageArticles": [
      "Sutton Hoo helmet"
    ],
    "kidPictures": [
      [
        "File:Reconstructed burial mound at Sutton Hoo - geograph.org.uk - 5581449.jpg"
      ],
      [
        "File:Old iron and rivets - geograph.org.uk - 7962285.jpg"
      ],
      [
        "File:SHIP MED.jpg"
      ],
      [
        "File:Anglo-Saxon Shoulder Clasp from Sutton Hoo Burial, 625-630 AD.jpg"
      ],
      [
        "File:Replica of Sutton Hoo helmet - geograph.org.uk - 7020637.jpg"
      ],
      [
        "File:Aldwych tube station when open.jpg"
      ],
      [
        "File:British Museum Great Court, London, UK - Diliff.jpg"
      ]
    ],
    "grown": [
      "In Suffolk, in the east of England, there is a place called Sutton Hoo, with a group of low, grassy mounds overlooking a river. The land belonged to a widow named Edith Pretty. She wondered what might be inside the mounds, and in 1938 she hired a local self-taught archaeologist, Basil Brown, to dig into them.",
      "Basil Brown had left school at twelve, but he had taught himself astronomy, geology and archaeology, and he was very skillful. In 1939, he began digging into the biggest mound. He soon found iron rivets, the kind used to hold the planks of a wooden ship together, still in neat rows.",
      "The wood of the ship had rotted away completely over 1,300 years, but it had left its exact shape as a \"ghost\" in the sand: dark stains where the planks had been, with the rivets still in place. Brown carefully uncovered it with a trowel and even a paintbrush. It was a ship about 27 meters long, dragged up from the river and buried, with a burial chamber in the middle.",
      "Expert archaeologists arrived and dug the chamber. They found an astonishing treasure: gold buckles and shoulder clasps decorated with red garnets, a sword, a shield, silver bowls from the eastern Mediterranean, drinking horns and coins from France. It was the richest burial ever found in Britain. Most experts think it was the grave of Raedwald, a king of the East Angles, who died around 624.",
      "There was a magnificent iron helmet, decorated with bronze, with a face mask, but it had been crushed into hundreds of rusty pieces. Experts spent years putting it back together like a jigsaw puzzle. The treasures showed that the so-called Dark Ages in England were not so dark after all: these people were skilled craftsmen who traded across Europe.",
      "The discovery came just weeks before the Second World War began. For safety, the treasures were hidden in a London Underground tunnel until the war was over. Edith Pretty generously gave them all to the nation.",
      "Today they are in the British Museum, and the helmet is one of the most famous objects in Britain. At Sutton Hoo, you can walk among the mounds, and climb a tower to look down on them."
    ]
  },
  {
    "id": "lascaux-cave-paintings-1940",
    "title": "The Painted Cave",
    "chapter": "Great Discoveries",
    "year": 1940,
    "when": "1940",
    "kids": [
      "Four teenagers and a dog found a hole in the woods.",
      "They crawled down into a dark cave, with a little lamp.",
      "The walls were covered with paintings of animals!",
      "People painted them more than 17,000 years ago!",
      "They used colors made from rocks, and their fingers.",
      "The boys told their teacher. Experts came, and couldn’t believe their eyes.",
      "So many visitors came that their breath made mold grow. The cave had to close.",
      "To keep the paintings safe, people now visit a copy of the cave."
    ],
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
    "kidPictures": [
      [
        "File:Sous-bois Dordogne.jpg"
      ],
      [
        "File:Lascaux entrance.jpg"
      ],
      [
        "File:Lascaux painting.jpg"
      ],
      [
        "File:Lascaux horse replica.jpg"
      ],
      [
        "File:Red Ochre 2.jpg"
      ],
      [
        "File:Montignac.jpg"
      ],
      [
        "File:Montignac - Grotte de Lascaux - PA00082696 - 001.jpg"
      ],
      [
        "File:Lascaux II, Salle des taureaux-4970.jpg"
      ]
    ],
    "grown": [
      "On September 8, 1940, an eighteen-year-old named Marcel Ravidat was walking in the woods on a hill above the town of Montignac, in southwest France, with his dog, Robot. The dog ran over to a hole left where a tree had fallen. Marcel had heard legends of a secret tunnel that led to treasure.",
      "On September 12, he came back with three younger friends. They widened the hole, slid down a steep shaft, and found themselves in the dark, with only a little oil lamp.",
      "As they lifted the lamp, they saw them: paintings of animals all over the walls and ceiling. Huge black bulls, red cows, horses, deer, and even a strange spotted creature, seeming to run and leap in the flickering light.",
      "The paintings were made about 17,000 years ago, during the last Ice Age, by people who hunted the animals they painted. There are about six hundred paintings and fifteen hundred engravings. They used the bumps of the cave walls to make the animals look rounded and alive, and worked by the light of little stone lamps burning animal fat. Some paintings are high up, so they must have built scaffolding.",
      "The artists made paints from minerals, like red and yellow ochre and black manganese, ground into powder. They painted with their fingers, with pads of moss or fur, and by blowing paint through hollow bones.",
      "The boys promised to keep it a secret, and explored for a few days. Then they told their teacher, who called in experts. One of them, a priest who studied prehistory, called it \"the Sistine Chapel of prehistory\".",
      "After the war, the cave was opened to visitors, and more than a thousand people a day came. But their breath, the warmth of their bodies, and the lights caused green mold and white crystals to grow on the walls, threatening the paintings. In 1963 the cave was closed to the public forever.",
      "So that people can still see the art, exact copies have been built nearby, with every painting carefully reproduced. One of the four boys, Jacques Marsal, became one of the cave’s guardians and spent much of his life looking after it."
    ]
  },
  {
    "id": "dead-sea-scrolls-1947",
    "title": "Scrolls in a Cave",
    "chapter": "Great Discoveries",
    "year": 1947,
    "when": "1947",
    "kids": [
      "Near the Dead Sea, there are dry cliffs full of caves.",
      "A young shepherd threw a stone into a cave, and heard something break.",
      "Inside were old clay jars, with scrolls inside them!",
      "The scrolls were about 2,000 years old.",
      "In other caves, there were thousands of tiny pieces, like a giant jigsaw puzzle!",
      "They had copies of very old books, written very carefully.",
      "Today, they are kept in a museum with a roof shaped like a jar lid."
    ],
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
      "Qumran Caves",
      "Qumran"
    ],
    "kidPictures": [
      [
        "File:Qumran cliffs.jpg"
      ],
      [
        "File:Cave in Qumran historical place bible scrolls.jpg"
      ],
      [
        "File:Dead Sea Scrolls jars.jpg"
      ],
      [
        "File:Psalms Scroll.jpg"
      ],
      [
        "File:Genesis 1 Dead Sea Scroll.jpg"
      ],
      [
        "File:Psalms Scroll 11Q5.jpg"
      ],
      [
        "File:Shrine of the Book 20180705.jpg"
      ]
    ],
    "grown": [
      "The Dead Sea, between Israel, the West Bank and Jordan, is the lowest place on land on Earth, and so salty that people float in it. Along its western shore rise dry, rocky cliffs, full of caves.",
      "In late 1946 or early 1947, a young Bedouin shepherd named Muhammad edh-Dhib was looking for a lost goat near a place called Qumran. He threw a stone into a cave opening and heard something break, like pottery.",
      "When he and his cousins climbed in later, they found tall clay jars, and inside some of them were rolled-up scrolls wrapped in linen. They didn’t know what they had, and sold the scrolls to an antiques dealer in Bethlehem. From there they passed to scholars, who realized they were extremely old.",
      "The scrolls were written mostly about two thousand years ago, between about 250 BC and AD 68, in Hebrew, Aramaic and Greek, on animal skin and papyrus. The very dry desert air had preserved them.",
      "In the following years, archaeologists and Bedouin searched the other caves of the area, and found pieces of about nine hundred scrolls in eleven caves, many in tens of thousands of tiny fragments. Scholars spent decades fitting them together.",
      "Many are copies of books of the Hebrew Bible, a thousand years older than any copies known before. One, the Great Isaiah Scroll, is more than seven meters long and almost complete. Comparing them with later copies, scholars found that the texts had been copied with remarkable care over a thousand years.",
      "Today, many of the scrolls are kept in a special building in Jerusalem called the Shrine of the Book, whose white roof is shaped like the lid of one of the jars they were found in. Scientists have photographed them in very high detail and put the images online, so anyone in the world can see them."
    ]
  },
  {
    "id": "terracotta-army-1974",
    "title": "The Clay Army",
    "chapter": "Great Discoveries",
    "year": 1974,
    "when": "1974",
    "kids": [
      "Farmers in China were digging a well to find water.",
      "Instead, they found pieces of a clay man!",
      "It was part of a huge army of clay soldiers, buried long ago.",
      "They were made to guard the First Emperor of China.",
      "Every soldier has a different face!",
      "There are even clay horses and chariots!",
      "They were once painted bright colors. But the paint flakes off fast in the air!",
      "The emperor’s own tomb has never been opened. What’s inside? Nobody knows!"
    ],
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
    "kidPictures": [
      [
        "File:Shaanxi Countryside (9911312203).jpg"
      ],
      [
        "File:Qin Terracotta Warrior 08.jpg"
      ],
      [
        "File:51714-Terracota-Army.jpg"
      ],
      [
        "File:Terracotta Army General Sculpture.jpg"
      ],
      [
        "File:2011 Qin Terracotta Kneeling Archer.jpg"
      ],
      [
        "File:Qin Terracotta Army Horses, Pit 1.jpg"
      ],
      [
        "File:Painted Terracotta Warriors.jpg"
      ],
      [
        "File:Tomb of the First Emperor Qin Shi Huang Di, Xi'an, China - panoramio.jpg"
      ]
    ],
    "grown": [
      "In March 1974, during a drought, a group of farmers in Lintong, near the city of Xi’an in China, were digging a well to find water for their crops.",
      "Instead of water, their shovels struck pieces of baked clay, called terracotta: a life-size head and body. A local museum worker realized it might be important, and started gluing the pieces together. Soon archaeologists arrived and realized the farmers had found the edge of something extraordinary.",
      "In huge pits, lined up in battle formation, stood thousands of life-size soldiers made of terracotta. So far, archaeologists have found around two thousand, and estimate there are about eight thousand in all, still mostly buried.",
      "They were buried more than two thousand years ago, near the giant tomb mound of Qin Shi Huang, the First Emperor of China, who united China and died in 210 BC. They were placed there to guard him in the afterlife.",
      "There are archers kneeling and standing, foot soldiers in armor, cavalrymen and generals. No two faces seem quite the same: craftsmen shaped different hairstyles, beards, armor and expressions. Many of them held real bronze weapons, some still sharp.",
      "There are life-size clay horses too, and the remains of wooden chariots, and in a nearby pit, two beautiful bronze chariots with horses, at half size.",
      "When they were made, the soldiers were painted in bright colors, red, green, blue and purple, with pink faces. But when they are dug up, the paint, exposed to the dry air, can curl and flake off in minutes. That is one reason archaeologists dig very slowly, waiting for better ways to protect the colors.",
      "The emperor’s own tomb, under the nearby mound, has never been opened. An ancient historian described it as a model of his empire, with rivers of mercury, and scientists have found high levels of mercury in the soil there. Today, the Terracotta Army is one of the most famous archaeological sites in the world."
    ]
  },
  {
    "id": "finding-the-titanic-robert-ballard-1985",
    "title": "Finding the Titanic",
    "chapter": "Great Discoveries",
    "year": 1985,
    "when": "1985",
    "kids": [
      "The Titanic sank long ago, deep in the ocean.",
      "Nobody knew exactly where it was.",
      "An explorer learned a trick: look for the trail of bits a sinking ship leaves behind.",
      "Scientists towed a camera sled close to the sea floor.",
      "In 1985, a giant round boiler appeared on the screen. They found it!",
      "They cheered. Then they were quiet, remembering the people who died.",
      "A little submarine went down to look.",
      "Now the Titanic is slowly turning to rust on the sea floor."
    ],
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
    "kidPictures": [
      [
        "File:Titanic leaving Southampton.png"
      ],
      [
        "File:Atlantic ocean waves and wind patterns.jpg"
      ],
      [
        "File:Sail Scorpion.jpg"
      ],
      [
        "File:RV Knorr-port side (2012 Woods Hole).jpg"
      ],
      [
        "File:Olympic's boilers.jpg"
      ],
      [
        "File:Wreath at the Titanic Memorial in Holyrood Church, Southampton.jpg"
      ],
      [
        "File:ALVIN submersible.jpg"
      ],
      [
        "File:Detached rusticles hires.jpg"
      ]
    ],
    "grown": [
      "The Titanic sank in the North Atlantic in April 1912, after hitting an iceberg. It lies nearly four kilometers deep, in total darkness.",
      "For more than seventy years, no one knew exactly where it lay. The position its crew had radioed that night turned out to be a few miles off. Several expeditions searched and failed.",
      "Robert Ballard was an American ocean scientist. In the 1980s, the U.S. Navy paid for his new deep-sea camera system, but first gave him a secret mission: to photograph the wrecks of two sunken navy submarines. Studying them, he learned something important. When a ship sinks, it leaves a long trail of smaller pieces scattered by the currents. A trail is much easier to find than one ship.",
      "In 1985, working with a French team led by Jean-Louis Michel, who had first searched with sonar, Ballard towed a sled of video cameras back and forth just above the sea floor, watching the pictures in shifts, day and night. He had only about twelve days left.",
      "At about one o’clock in the morning on September 1, 1985, pieces of metal appeared on the screen. Then a huge round boiler, like the ones in the Titanic. They had found it.",
      "The crew cheered. Then, remembering that more than 1,500 people had died there, they held a moment of silence.",
      "They found that the Titanic had broken in two as it sank, and the halves lay about 600 meters apart. The next year, Ballard went down himself in a small submarine called Alvin, and a little robot peered inside. He asked people not to take things from the wreck, to respect it as a grave.",
      "Today, tiny iron-eating bacteria are slowly turning the wreck into long rusty icicles, called rusticles, and one day it will crumble away."
    ]
  },
  {
    "id": "otzi-the-iceman-1991",
    "title": "The Iceman",
    "chapter": "Great Discoveries",
    "year": 1991,
    "when": "1991",
    "kids": [
      "Two hikers were walking high in the snowy mountains.",
      "They saw someone frozen in the melting ice.",
      "He was more than 5,000 years old! People called him Ötzi.",
      "He had a coat of animal skin, and shoes stuffed with grass.",
      "He carried a copper axe, a bow, and arrows.",
      "Scientists even found his last meal: wild goat meat and bread!",
      "He was found right on a border. Measurers checked: just inside Italy!",
      "Today, scientists study him in a museum, kept as cold as ice."
    ],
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
    "kidPictures": [
      [
        "File:Blick vom Signalgipfel des Wilden Freigers nach Westen.jpg"
      ],
      [
        "File:Similaun 7.jpg"
      ],
      [
        "File:Oetzi Memorial.jpg"
      ],
      [
        "File:Ötzi shoe (replica), bearskin with deerskin upper, internal cage of twined linden bark, padded grass insulation - Bata Shoe Museum - DSC00004.JPG"
      ],
      [
        "File:ReconstructedOetziAxe.jpg"
      ],
      [
        "File:Alpensteinbock Capra ibex-0801.jpg"
      ],
      [
        "File:Fundstelle Ötzi.jpg"
      ],
      [
        "File:SouthTyrolArchaeologyMuseum.JPG"
      ]
    ],
    "grown": [
      "On September 19, 1991, two hikers from Germany, Erika and Helmut Simon, were walking high in the Ötztal Alps, on the border between Austria and Italy, more than 3,200 meters up. That summer had been unusually warm, and the glaciers had melted back more than usual.",
      "In a rocky gully, they saw a brown shape sticking out of the melting ice: the head and shoulders of a person. At first, everyone thought it was a mountaineer who had died in an accident in recent years.",
      "But when an archaeologist looked at the axe found next to him, he realized it was thousands of years old. The man in the ice was about 5,300 years old, older than the pyramids of Egypt. He was nicknamed Ötzi, after the valley. The cold and the ice had preserved him, with his clothes and equipment, the oldest naturally preserved human body ever found in Europe.",
      "His clothes show how people lived then. He wore a coat made of strips of goat and sheep skin, leggings, a bearskin hat, and shoes stuffed with grass to keep his feet warm. He had more than sixty small tattoos, mostly on his joints, which may have been a treatment for aches.",
      "He carried a copper axe, which was rare and valuable, a flint knife, a quiver of arrows, an unfinished longbow, a backpack, birch-bark containers, one used to carry glowing embers to start a fire, and mushrooms that may have been medicine.",
      "By studying the food in his stomach, scientists learned that his last meal was ibex, a wild mountain goat, with grains. Pollen in his body even told them which season he died in: late spring. Scans showed an arrowhead in his shoulder. How and why it happened is still a mystery.",
      "The border between Austria and Italy runs along the mountain ridge there. Both countries wanted him, so surveyors measured carefully, and found that Ötzi had been lying about 90 meters inside Italy.",
      "Today he lies in a special cold room at the South Tyrol Museum of Archaeology in Bolzano, Italy, kept at the same temperature as a glacier, where visitors can see him through a small window. Scientists still study him, and have even read his DNA."
    ]
  },
  {
    "id": "king-under-the-car-park-richard-iii-2012",
    "title": "The King Under the Parking Lot",
    "chapter": "Great Discoveries",
    "year": 2012,
    "when": "2012",
    "kids": [
      "Long ago, a king named Richard was killed in a battle.",
      "He was buried in a church, but later the church was knocked down.",
      "Over time, everyone forgot where he was buried.",
      "In 2012, people dug in a parking lot, right under a painted letter R!",
      "They found a skeleton with a curved back, just like old stories said.",
      "Scientists checked his DNA. It matched his family today!",
      "Now he is buried in a grand church, with a proper funeral."
    ],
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
    "kidPictures": [
      [
        "File:British - Richard III - Google Art Project.jpg"
      ],
      [
        "File:The ruins of a medieval Franciscan Friary - geograph.org.uk - 7392902.jpg"
      ],
      [
        "File:Leicester Cathedral south facade.jpg"
      ],
      [
        "File:Greyfriars Car Park, Cardiff - geograph.org.uk - 5503383.jpg"
      ],
      [
        "File:Richard III Visitor Centre - geograph.org.uk - 4394193.jpg"
      ],
      [
        "File:DNA double helix horizontal.png"
      ],
      [
        "File:Tomb of Richard III (2).jpg"
      ]
    ],
    "grown": [
      "In 1485, King Richard III of England was killed fighting at the Battle of Bosworth Field, the last English king to die in battle. The winner, Henry Tudor, became King Henry VII.",
      "Richard’s body was taken to the nearby town of Leicester and buried quickly in the church of a group of friars, called the Greyfriars, without much ceremony. About fifty years later, King Henry VIII closed the monasteries, and the friary was torn down.",
      "Over the centuries, houses, gardens and roads were built over the land, and people forgot exactly where the church had been. There was even a legend that Richard’s bones had been dug up and thrown into the river.",
      "In the 2000s, a writer named Philippa Langley became determined to find him. Using old maps, historians worked out that the friary church had probably stood under a parking lot. In August 2012, archaeologists began cutting trenches through it. Langley had felt a strange feeling at one spot, marked with a painted letter \"R\", meaning \"reserved\". On the very first day, almost under that spot, they found human leg bones.",
      "The skeleton belonged to a man in his early thirties, with a strongly curved spine, a condition called scoliosis, which matched old descriptions of Richard’s uneven shoulders. The skull had several battle wounds.",
      "Most amazingly, scientists compared its DNA with two living relatives from Richard’s family, descendants of his sister, including a furniture maker in London. They matched. In February 2013, the University of Leicester announced that, beyond reasonable doubt, the skeleton was King Richard III.",
      "In 2015, more than 500 years after he died, Richard III was reburied in Leicester Cathedral, with a royal funeral, watched by crowds and on television. The parking lot became a visitor center telling his story, built around the very spot where he was found."
    ]
  },
  {
    "id": "hidden-city-of-angkor-lidar",
    "title": "The Hidden City in the Jungle",
    "chapter": "Great Discoveries",
    "year": 2012,
    "when": "2012",
    "kids": [
      "In Cambodia, there is a giant temple called Angkor Wat.",
      "Around it, there was once a huge city.",
      "But the jungle grew over it, and hid it.",
      "Scientists flew over it, shining lasers down through the trees.",
      "Some laser flashes slipped between the leaves and bounced off the ground. That made a map!",
      "They found streets, ponds, and canals of a lost city!",
      "Now people use lasers to find lost cities in jungles all over the world."
    ],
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
    "kidPictures": [
      [
        "File:Angkor Wat with its reflection (cropped).jpg"
      ],
      [
        "File:2016 Angkor, Angkor Thom, Bajon (14).jpg"
      ],
      [
        "File:Tree roots and temple, Ta Prohm, Angkor, Cambodia.jpg"
      ],
      [
        "File:Helicopter passing low over forest Helena Valley June 2020.jpg"
      ],
      [
        "File:LIDAR image of the City of Durham, 1m resolution.tiff"
      ],
      [
        "File:Angkor Wat - 012 Moat (8580652653).jpg"
      ],
      [
        "File:El Tintal Plateau Lidar Map PAET.jpg"
      ]
    ],
    "grown": [
      "Angkor Wat, in Cambodia, is the largest religious building in the world. It was built in the early 1100s by a king of the Khmer Empire, first as a Hindu temple and later used by Buddhists. Its five towers, shaped like lotus buds, rise over a huge moat, and its walls are covered with carvings of gods, dancers, battles and stories.",
      "Angkor Wat is just one of many temples in the area. For centuries, Angkor was the capital of the Khmer Empire, which ruled much of Southeast Asia.",
      "In the 1400s the capital moved away, and the jungle grew over much of the land, with huge trees wrapping their roots around some temples. Monks kept using Angkor Wat, and local people always knew about the temples. But the houses, palaces and markets had been built of wood, which rotted away, and the canals and roads were hidden under thick forest.",
      "How big had the city really been? The jungle made it almost impossible to map the ground. In 2012, a team led by an Australian archaeologist, Damian Evans, tried a new tool called lidar. A helicopter flew back and forth over the forest, firing hundreds of thousands of laser pulses every second toward the ground.",
      "Most pulses bounced off the leaves, but some found tiny gaps and reached the ground. Computers measured how long each pulse took to bounce back, and removed the trees, creating a 3D map of the bare ground underneath, as if the forest had vanished.",
      "The maps revealed a whole hidden city, laid out in a grid of streets and blocks, with house mounds, ponds, canals and fields, spreading far beyond the temples. Angkor had been one of the largest cities in the world before modern times. The maps also showed a huge system of canals and reservoirs for storing monsoon rain.",
      "Lidar is now used to discover lost cities, roads and fields hidden under forests all around the world, from the Maya cities of Central America to the Amazon rainforest, where scientists have found towns that nobody knew existed."
    ]
  },
  {
    "id": "first-stone-tools-lomekwi",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long, long ago, our ancestors had no knives or tools at all.",
      "Someone hit one stone against another, and knocked off a sharp piece!",
      "The sharp stone could cut, like a knife.",
      "For years, the oldest tools anyone knew came from a deep gorge in Africa.",
      "In 2011, scientists exploring in Kenya spotted sharp stones lying on the ground.",
      "They were more than three million years old, the oldest tools ever found!",
      "Later, people made better and better tools, like this hand axe.",
      "Every tool you use, from a spoon to a computer, started with a sharp stone!"
    ],
    "kidPictures": [
      [
        "File:Turkana scrubland.jpg"
      ],
      [
        "File:Oldowan toolkit.jpg"
      ],
      [
        "File:Oldowan tradition chopper.jpg"
      ],
      [
        "File:Olduvai gorge - Flickr - gailhampshire.jpg"
      ],
      [
        "File:Turkana County, Naipekarr.jpg"
      ],
      [
        "File:Oldowan Core or Chopper — Early Stone Tool Technology.jpg"
      ],
      [
        "File:Acheulean hand axe (FindID 73844).jpg"
      ],
      [
        "File:FORK. KNIFE. SPOON..jpg"
      ]
    ],
    "title": "The First Tools",
    "chapter": "Prehistory",
    "year": -3300000,
    "when": "About 3.3 million years ago",
    "sources": [
      {
        "title": "Lomekwi",
        "url": "https://en.wikipedia.org/wiki/Lomekwi"
      },
      {
        "title": "Oldowan",
        "url": "https://en.wikipedia.org/wiki/Oldowan"
      }
    ],
    "grown": [
      "Long before there were cities, farms or even people quite like us, our ancestors lived in East Africa. They had no metal, no wheels and no fire to cook with.",
      "But at some point, one of them picked up a stone and hit it hard against another stone, knocking off a sharp flake. The stone used for hitting is called a hammerstone, and the stone that the flakes come off is called a core. People today still practice the skill, called knapping.",
      "That flake could cut meat from a bone, or slice a tough plant. It was the first knife. With heavier stones, our ancestors could crack bones open to get at the rich marrow inside.",
      "For a long time, the oldest stone tools known came from Olduvai Gorge in Tanzania, where Louis and Mary Leakey searched for decades. In the 1960s they found tools there about 1.8 million years old, along with bones of an early human they called Homo habilis, \"handy man\". People thought toolmaking began with our own group, Homo.",
      "Then, one morning in July 2011, a team led by the archaeologists Sonia Harmand and Jason Lewis was exploring the dry, rocky land west of Lake Turkana in Kenya. They climbed a slope to look around, and within about an hour, sharp eyes on the team noticed something: stone flakes and cores lying on the ground, with the telltale scars of being struck on purpose. Stones broken by nature look different: a toolmaker leaves a pattern of flake scars all chipped from the same edge.",
      "They called the place Lomekwi 3, and dug carefully into the hillside. Using the layers of volcanic ash around the stones, scientists worked out how old they were: about 3.3 million years, 700,000 years older than any stone tools found before, and older than the first members of Homo. Whoever made them was probably an earlier kind of ancestor, perhaps something like Lucy.",
      "Over hundreds of thousands of years, our ancestors learned to shape stones more carefully, into beautiful teardrop-shaped hand axes, then spear points, scrapers, needles made of bone, and much later, tools of metal.",
      "Every tool you use today, from a spoon to a computer, is a great-great-great-grandchild of a sharp stone flake knocked off in Africa more than three million years ago."
    ]
  },
  {
    "id": "lucy-and-laetoli-footprints",
    "title": "The First Upright Walkers",
    "chapter": "Prehistory",
    "year": -3200000,
    "when": "1974 (about 3.2 million years ago)",
    "kids": [
      "How long ago did our ancestors start walking on two legs?",
      "In 1974, scientists spotted a small bone in the dusty ground.",
      "They found much of a skeleton. A song called “Lucy” was playing, so they named her Lucy!",
      "Lucy lived more than three million years ago, and walked upright!",
      "In Ethiopia, she is called Dinkinesh. It means: “You are marvelous!”",
      "Later, scientists were throwing elephant poop for fun. One fell, and saw footprints in the rock!",
      "They were made in old volcano ash, long, long ago.",
      "They look a lot like your footprints!"
    ],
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
    "kidPictures": [
      [
        "File:Fonds Raymonde Bonnefille - Ethiopie, Hadar - Mission 1973 - Paysage Hadar avec voiture (MédiHAL 5354623).jpg"
      ],
      [
        "File:Excavation of a large animal fossil bone at Nesher Ramla.jpg"
      ],
      [
        "File:Reconstruction of the fossil skeleton of \"Lucy\" the Australopithecus afarensis.jpg"
      ],
      [
        "File:\"Lucy\" Australopithecus.jpg"
      ],
      [
        "File:National museum of Ethiopia New facility.JPG"
      ],
      [
        "File:Elephant feces in the wildlife.jpg"
      ],
      [
        "File:NHM - Laetoli Fußspuren.jpg"
      ],
      [
        "File:Footprints to follow at the beach of Gopalpur on the sea.jpg"
      ]
    ],
    "grown": [
      "People walk on two legs. Chimpanzees and gorillas, our closest animal relatives, mostly walk on all fours. Scientists wondered: when did our ancient ancestors first start walking upright? Did they first grow big brains, and then stand up? Or the other way around?",
      "On November 24, 1974, scientists Donald Johanson and Tom Gray were searching a dry, crumbly gully near Hadar, in Ethiopia. It was hot, and they were about to head back to camp when Johanson spotted a small piece of arm bone on the ground. Then they saw more: a bit of skull, a thigh bone, ribs, part of a hip.",
      "Over the next weeks, the team gathered several hundred pieces, about forty percent of one skeleton. That was very rare: most ancient fossils of our ancestors are just a tooth or a bit of jaw. That night in camp, everyone was celebrating, and a Beatles song, \"Lucy in the Sky with Diamonds\", kept playing. So they called her Lucy.",
      "Lucy lived about 3.2 million years ago. She was small, about a meter tall, with a small brain like a chimpanzee’s. But the shape of her hip and knee showed that she walked upright on two legs.",
      "In Ethiopia she is also called Dinkinesh, which means \"you are marvelous\". Her bones are kept in the National Museum of Ethiopia, in Addis Ababa.",
      "A few years later, at Laetoli in Tanzania, Mary Leakey’s team made another amazing find, by accident. In 1976 some of the scientists were joking around, throwing dried elephant dung at each other. One of them, dodging, fell to the ground, and noticed that the rock was full of fossil animal footprints.",
      "In 1978 the team found a trail of about seventy footprints made by upright walkers like Lucy. About 3.66 million years ago, they had walked across wet ash from a volcano, perhaps an adult with a child. More ash covered their tracks, and they turned to stone.",
      "The footprints look surprisingly like ours, with a heel and a big toe in line with the others. Together, Lucy and the Laetoli footprints showed that our ancestors walked upright long before they had big brains."
    ]
  },
  {
    "id": "first-dogs-oberkassel-puppy",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, there were no dogs, only wild wolves.",
      "Some wolves came close to people’s camps, looking for scraps.",
      "The friendliest ones stayed, and slowly became dogs.",
      "Long ago in Germany, people buried a puppy with great care.",
      "The puppy had been very sick, and people had looked after it.",
      "Today, dogs herd sheep, guide people who can’t see, and find people lost in snow!",
      "Dogs have been people’s friends ever since!"
    ],
    "kidPictures": [
      [
        "File:Grey Wolf Portrait.jpg"
      ],
      [
        "File:Guardians of the Forest. The Wolves and Bears of Finland. 15.png"
      ],
      [
        "File:Sled dog on Svalbard with heterochromia.jpg"
      ],
      [
        "File:Dog skeleton oberkassel.jpg"
      ],
      [
        "File:Sleeping puppy 09212019.jpg"
      ],
      [
        "File:Border collie penning at Ballogie.jpg"
      ],
      [
        "File:Happy Dog (2593900179).jpg"
      ]
    ],
    "title": "The First Dogs",
    "chapter": "Prehistory",
    "year": -14000,
    "when": "About 14,000 years ago",
    "sources": [
      {
        "title": "Bonn–Oberkassel dog",
        "url": "https://en.wikipedia.org/wiki/Bonn–Oberkassel_dog"
      },
      {
        "title": "Domestication of the dog",
        "url": "https://en.wikipedia.org/wiki/Domestication_of_the_dog"
      }
    ],
    "grown": [
      "Dogs were the very first animals that people tamed, long before cows, sheep or horses, and long before anyone grew crops. Every dog alive today, from a tiny chihuahua to a huge Great Dane, comes from wolves that lived alongside people during the last Ice Age.",
      "Nobody knows exactly how it happened. Scientists think that some wolves began hanging around the camps of hunter-gatherers, eating scraps and bones.",
      "The ones that were calmer and less afraid of people did best, and their pups grew up near humans. Over many generations, these wolves became tamer and friendlier, and people found them useful: they helped with hunting, guarded the camp, and kept people company. Slowly, wolves turned into dogs.",
      "One of the oldest dogs we know about was found in 1914, near the village of Oberkassel in Germany. Workers at a stone quarry dug up a grave, about 14,000 years old, holding a man and a woman, some carved objects, and the bones of a dog.",
      "A century later, scientists studied the dog’s bones and teeth closely. It was a puppy, about seven months old, and its teeth showed it had been very sick, with a dog disease called distemper. Without help, it would have died within weeks. But it had lived for several more weeks. People must have looked after it, keeping it warm and giving it food and water. They cared for it, it seems, because they loved it.",
      "Today, hundreds of millions of dogs live with people all over the world. Dogs herd sheep, guide blind people, sniff out people buried in snow after avalanches, and help police and doctors with their amazing noses.",
      "And of course, they play, and curl up on sofas. The friendship between people and dogs is the oldest friendship between people and any animal."
    ]
  },
  {
    "id": "gobekli-tepe",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "On a hill in Turkey, farmers found big carved stones in their fields.",
      "An archaeologist came to look. He stayed and dug for twenty years!",
      "Under the hill were rings of giant stone pillars.",
      "They were carved with foxes, boars, snakes, and birds!",
      "Some pillars have carved arms and hands, like giant stone people!",
      "They were built more than 11,000 years ago, even before people learned to farm!",
      "It was built by hunters, who gathered for big feasts. They ate lots of gazelle!",
      "It is the oldest temple we know of."
    ],
    "kidPictures": [
      [
        "File:Göbekli Tepe - landscape.jpg"
      ],
      [
        "File:Göbeklitepe.jpg"
      ],
      [
        "File:Standing T-shaped pillar with a relief in a stone wall, Göbekli Tepe, Şanlıurfa Province, Turkey, 2024.jpg"
      ],
      [
        "File:Reliefs of animals, Göbekli Tepe Layer III, circa 9000 BCE.jpg"
      ],
      [
        "File:Gobekli Tepe, enclosure D stela. Şanlıurfa Museum.jpg"
      ],
      [
        "File:Vulture Stone, Gobekli Tepe, Sanliurfa, South-east Anatolia, Turkey.jpg"
      ],
      [
        "File:Female goitered gazelle, Shirvan National Park, Azerbaijan.jpg"
      ],
      [
        "File:Göbekli Tepe, Urfa.jpg"
      ]
    ],
    "title": "The Oldest Temple",
    "chapter": "Prehistory",
    "year": -9600,
    "when": "About 11,600 years ago",
    "sources": [
      {
        "title": "Göbekli Tepe",
        "url": "https://en.wikipedia.org/wiki/Göbekli_Tepe"
      }
    ],
    "grown": [
      "For a long time, archaeologists thought they knew the order of things. First, people learned to farm. Farming let them settle down in villages. Only then did they have the time and the numbers of people to build big stone temples. In southeastern Turkey there is a hill called Göbekli Tepe, \"potbelly hill\", where farmers plowing sometimes turned up big flat stones.",
      "Researchers in the 1960s thought the stones were from a medieval graveyard, and moved on. In 1994, a German archaeologist named Klaus Schmidt came to look again. When he saw the huge stones and thousands of flint pieces scattered on the hill, he realized it was something much older. He later said he knew at once he could either walk away and tell no one, or spend the rest of his life there. He stayed, and dug for twenty years.",
      "Under the hill, his team found great rings of massive stone pillars, shaped like the letter T. The biggest are more than five meters tall and weigh several tonnes, as much as an elephant.",
      "Many are carved with animals: foxes, wild boars, snakes, scorpions, cranes and vultures, some so finely that you can see their teeth and feathers.",
      "Some pillars have carved arms running down their sides, with long fingers meeting over a belt, as if the T-shaped pillars were giant stylized people, perhaps ancestors or spirits.",
      "The amazing thing was their age. Göbekli Tepe was built about 11,600 years ago, about seven thousand years before Stonehenge and the pyramids. And it was built before anyone in the world farmed.",
      "It was built by hunter-gatherers. They hunted gazelles and wild animals and gathered wild plants. Archaeologists found huge amounts of animal bones there, and think big groups came together to carve and raise the pillars, with feasts and ceremonies.",
      "Not far away is where scientists think wheat was first grown as a crop. Some archaeologists wonder whether gathering so many people together to build places like this helped push people toward farming, to feed everyone. Maybe it wasn’t only farming that led to temples. Maybe temples helped lead to farming."
    ]
  },
  {
    "id": "first-farmers-wheat",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, people hunted animals and gathered wild plants to eat.",
      "They picked the seeds of wild grasses, like wheat.",
      "Wild wheat drops its seeds. People picked the plants that kept them, and planted those!",
      "Then people started planting the seeds themselves. They were the first farmers!",
      "They tamed animals too: goats, sheep, cows, and pigs.",
      "In Mexico, corn grew from a wild grass with a cob smaller than your finger!",
      "With farms, people could live in villages, and later, cities!",
      "Almost everything you eat comes from plants and animals the first farmers tamed."
    ],
    "kidPictures": [
      [
        "File:Colin Hunter (1841-1904) - Kelp Gatherers - 1991.63 - Burton at Bideford.jpg"
      ],
      [
        "File:Triticum monococcum MHNT.BOT.2015.2.37.jpg"
      ],
      [
        "File:Wild wheat (Triticum dicoccoides).jpg"
      ],
      [
        "File:Einkorn von Westen.jpg"
      ],
      [
        "File:Goats herd in Nahal Hashiva (10).JPG"
      ],
      [
        "File:Maize-teosinte.jpg"
      ],
      [
        "File:Orkney Skara Brae.jpg"
      ],
      [
        "File:Produce, Farmers' Market - Twickenham - London, UK - DSC07025.jpg"
      ]
    ],
    "title": "The First Farmers",
    "chapter": "Prehistory",
    "year": -9500,
    "when": "About 11,500 years ago",
    "sources": [
      {
        "title": "Neolithic Revolution",
        "url": "https://en.wikipedia.org/wiki/Neolithic_Revolution"
      },
      {
        "title": "Einkorn wheat",
        "url": "https://en.wikipedia.org/wiki/Einkorn_wheat"
      }
    ],
    "grown": [
      "For almost all of human history, people did not farm. They were hunter-gatherers: they hunted wild animals, fished, and gathered wild fruits, nuts, seeds and roots. Most moved from place to place with the seasons, following the food.",
      "About 11,500 years ago, in a region of the Middle East called the Fertile Crescent, curving from what is now Israel and Jordan up through Syria and Turkey and down into Iraq, people had long been gathering wild grasses, like wild wheat and barley, and grinding the seeds into flour.",
      "Wild wheat has a trick: when its seeds are ripe, the seed head shatters and the seeds fall to the ground, so new plants can grow. But once in a while, a plant keeps its seeds. When people harvested, those plants ended up in their baskets, and those were the seeds they planted. Over many generations, without meaning to, people changed the plants, until the wheat waited to be harvested.",
      "People began planting fields on purpose, and settled down beside them. The wheat now needed people to plant it, and people needed the wheat.",
      "Around the same time and place, people tamed animals: wild goats and sheep first, then cattle from huge wild aurochs, and pigs from wild boar. Instead of hunting animals, they could keep them nearby, for meat, milk, wool and leather.",
      "Farming was invented separately in other places too: rice and millet in China, potatoes in the Andes, bananas in New Guinea, and corn in Mexico, which farmers slowly changed from a wild grass called teosinte, with a cob smaller than your little finger, into big ears of corn.",
      "Farming was hard work, and early farmers were often less healthy than hunter-gatherers. But a field could feed many more people. Villages grew, and some people could become potters, builders, priests or traders instead of farmers. Villages became towns, and towns became the first cities.",
      "Nearly everything you eat today, bread, rice, corn, potatoes, milk, eggs and meat, comes from plants and animals that ancient farmers first tamed, thousands of years ago."
    ]
  },
  {
    "id": "invention-of-writing-sumer",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, in one of the first cities in the world, people needed to keep track of things.",
      "How many sheep? How much grain? It was too much to remember!",
      "First, they used little clay tokens to count.",
      "Then they pressed marks into soft clay with a reed. It was the first writing!",
      "One tablet counts barley, signed by Kushim: maybe the first person whose name we know!",
      "Later, their writing turned into wedge-shaped marks called cuneiform.",
      "With writing, people could remember things forever. That is where history begins!"
    ],
    "kidPictures": [
      [
        "File:Uruk Archaeological site at Warka.jpg"
      ],
      [
        "File:Flock of sheep.jpg"
      ],
      [
        "File:Clay accounting tokens Susa Louvre n1.jpg"
      ],
      [
        "File:Proto cuneiform tablet OIM A12259.jpg"
      ],
      [
        "File:Kushim Illustration.png"
      ],
      [
        "File:Cuneiform script.jpg"
      ],
      [
        "File:GilgameshTablet.jpg"
      ]
    ],
    "title": "The First Writing",
    "chapter": "Prehistory",
    "year": -3300,
    "when": "About 3300 BC",
    "sources": [
      {
        "title": "Cuneiform",
        "url": "https://en.wikipedia.org/wiki/Cuneiform"
      },
      {
        "title": "Uruk",
        "url": "https://en.wikipedia.org/wiki/Uruk"
      }
    ],
    "grown": [
      "About 5,300 years ago, in Mesopotamia, the land between the Tigris and Euphrates rivers in what is now Iraq, there was a city called Uruk. It was one of the first cities in the world, with perhaps tens of thousands of people, great temples, and farms all around growing barley and keeping sheep and goats.",
      "Running a city like that took a lot of keeping track. How much barley did each farmer bring to the temple? How many sheep were in each flock? How much bread and beer did each worker get as pay? It was far too much to remember.",
      "For thousands of years, people in the region had kept count with little clay tokens, small cones, balls and disks, each standing for an amount of something, like a measure of grain or one sheep.",
      "At Uruk, by about 3300 BC, people began drawing little pictures and number marks into flat tablets of wet clay with a pointed reed: a sheep’s head for sheep, an ear of barley for barley, a bowl for food. When a tablet dried in the sun, or was baked, it lasted for thousands of years.",
      "Almost all the earliest tablets are lists and accounts, a bit like receipts and shopping lists. One, which records a large amount of barley over three years, is signed \"Kushim\". Kushim may be the first person in history whose name we know from writing, and they were an accountant counting barley, perhaps for making beer.",
      "Over time, the pictures became simpler, made by pressing the end of a reed into the clay to make little wedge shapes. This writing is called cuneiform, from the Latin for \"wedge-shaped\". Scribes went to school for years to learn hundreds of signs.",
      "Over the next centuries, scribes used cuneiform to write laws, letters, prayers, school lessons and stories, like the Epic of Gilgamesh, one of the oldest stories in the world. Writing was invented separately in Egypt, China and Central America too. With writing, people could leave words for people thousands of years in the future. That is where history begins."
    ]
  },
  {
    "id": "stonehenge",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "In England stands Stonehenge, a giant ring of huge stones.",
      "It was built about 5,000 years ago, by people with no machines and no metal tools.",
      "Some stones came from mountains far away, in Wales.",
      "The biggest stones weigh as much as four elephants! People dragged them on wooden sledges.",
      "A worker kept a piece of stone for 60 years. Giving it back solved a mystery!",
      "In 2024, scientists found the middle stone came all the way from Scotland!",
      "On the longest day of the year, the Sun rises right over one stone.",
      "People still gather there to watch the sunrise!"
    ],
    "kidPictures": [
      [
        "File:Stonehenge from the north.jpg"
      ],
      [
        "File:Stonehenge trilithons.jpg"
      ],
      [
        "File:Preseli.jpg"
      ],
      [
        "File:Sarsen Stones at Stonehenge - geograph.org.uk - 1627241.jpg"
      ],
      [
        "File:Sarsen stones, beside Delling Copse - geograph.org.uk - 408882.jpg"
      ],
      [
        "File:Stonehenge-Altar-Stone P1110732.jpg"
      ],
      [
        "File:Sun behind the Heel Stone.jpg"
      ],
      [
        "File:2024 Summer Solstice at Stonehenge (49).jpg"
      ]
    ],
    "title": "Building Stonehenge",
    "chapter": "Prehistory",
    "year": -2500,
    "when": "About 3000–2000 BC",
    "sources": [
      {
        "title": "Stonehenge",
        "url": "https://en.wikipedia.org/wiki/Stonehenge"
      }
    ],
    "grown": [
      "On a wide, grassy plain in southern England stands Stonehenge: a great ring of enormous stones, some standing upright with others laid across their tops, like giant doorways.",
      "It was built and rebuilt over about a thousand years, starting about five thousand years ago, by farmers who had no metal tools, no wheels for heavy loads, and no writing. For centuries, people told legends about it: one said the wizard Merlin flew the stones there by magic.",
      "Inside the ring are smaller \"bluestones\", each still heavier than a car. Scientists have found that they came from the Preseli Hills in Wales, about 225 kilometers away, and have even found the rocky outcrops where they were pried loose.",
      "The biggest stones, called sarsens, are as tall as two grown-ups and weigh about as much as four elephants each. People must have dragged them, perhaps on wooden sledges sliding over log tracks, pulled by teams with ropes.",
      "But where did the sarsens come from? In 1958, during repairs, workers drilled through one of the big stones, and one of them, Robert Phillips, kept a long piece of the drilled rock as a souvenir. Sixty years later, when he was nearly ninety, he gave it back. Scientists tested it and compared it with rocks around England. The match was West Woods, about 25 kilometers north.",
      "And in 2024, scientists tested tiny crystals in the big stone in the middle, the Altar Stone, and found it came all the way from the northeast of Scotland, more than 700 kilometers away. Nobody knows how it was moved so far, perhaps by boat.",
      "Stonehenge is lined up with the Sun. On the longest day of the year, in midsummer, the Sun rises right over a big stone outside the circle, called the Heel Stone. On the shortest day, in midwinter, the Sun sets exactly in line on the other side. Nearby, archaeologists found a huge village where people gathered for great midwinter feasts, roasting pigs.",
      "Nobody knows for sure what Stonehenge was for. It may have been a temple, a calendar for the seasons, a place for burials, or a place to celebrate. Today, thousands of people still gather there to watch the sunrise at midsummer."
    ]
  },
  {
    "id": "building-great-pyramid-merer-logbook",
    "title": "Building the Great Pyramid",
    "chapter": "Ancient World",
    "year": -2560,
    "when": "About 2560 BC",
    "kids": [
      "Long ago in Egypt, people built a giant pyramid for their king.",
      "It has more than two million huge stone blocks!",
      "Workers lived in a town nearby, and ate bread and drank beer.",
      "A man named Merer wrote a diary on papyrus, about bringing stones on boats.",
      "They floated the stones down the river Nile.",
      "They dragged blocks on wooden sledges, pouring water on the sand to make it slide!",
      "Once, the pyramid was covered in smooth white stone that gleamed in the sun!",
      "The Great Pyramid still stands today, after 4,500 years!"
    ],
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
    "kidPictures": [
      [
        "File:Great Pyramid of Giza - Pyramid of Khufu.jpg"
      ],
      [
        "File:Pyramid of Cheops - side.jpg"
      ],
      [
        "File:Model of Brewers, Bakers, and Butchers MET 11.150.12 view 2.jpg"
      ],
      [
        "File:Papyrus of Ani, plate 31 - Basti.jpg"
      ],
      [
        "File:Nile River, Felucca boats, Aswan, Egypt.jpg"
      ],
      [
        "File:C+B-Egypt-Fig8-DraggingDhnthotepStatue.PNG"
      ],
      [
        "File:Top of the Khafre's Pyramid - panoramio.jpg"
      ],
      [
        "File:All Gizah Pyramids.jpg"
      ]
    ],
    "grown": [
      "The Great Pyramid at Giza, in Egypt, was built about 4,500 years ago as a tomb for a king, or pharaoh, named Khufu. It was 146 meters tall, and for nearly four thousand years it was the tallest building in the world.",
      "It is made of more than two million blocks of stone, many weighing as much as a car, and it was built without iron tools, wheels for heavy loads, or cranes.",
      "For a long time, people imagined it was built by armies of slaves. But archaeologists found a whole town nearby where the workers lived, with bakeries, breweries and fish stores. The workers were mostly paid laborers, in teams with names like \"Friends of Khufu\", fed with bread, beer and meat. Some were buried in tombs near the pyramid, an honor for those who built it.",
      "In 2013, archaeologists digging at an ancient harbor on the Red Sea found papyrus scrolls, the oldest ever found with writing on them. They were the diary of a man named Merer, an inspector in charge of a team of about forty men, written while the Great Pyramid was being built.",
      "Merer’s diary tells exactly what his team did. They collected blocks of fine white limestone from quarries across the Nile, loaded them on boats, and sailed them down the river and along canals to Giza. Each round trip took a few days. It is like finding a page from a builder’s logbook from 4,500 years ago.",
      "Exactly how the blocks were raised so high is still debated. Most experts think workers dragged them up long ramps on wooden sledges. An ancient Egyptian painting shows a giant statue on a sledge, with a man pouring water on the sand in front of it; experiments show that wet sand makes dragging much easier.",
      "Merer’s white limestone blocks were used for the outside of the pyramid, polished smooth so it gleamed in the sunshine. Much later, most of that casing was taken away to build other buildings, which is why the pyramid looks stepped and rough today. A little of the casing is still on top of the pyramid next door.",
      "The Great Pyramid is the only one of the Seven Wonders of the Ancient World that still stands today."
    ]
  },
  {
    "id": "deir-el-medina-workers-strike",
    "title": "The Village of the Tomb Builders",
    "chapter": "Ancient World",
    "year": -1157,
    "when": "About 1157 BC",
    "kids": [
      "Kings of Egypt were buried in tombs in a desert valley.",
      "The workers who painted the tombs lived in a little village.",
      "They wrote notes on pieces of broken pottery and stone.",
      "One man missed work because he was “brewing beer”!",
      "Another missed work because a scorpion stung him!",
      "They were paid with bread and food. One year, the food didn’t come.",
      "So they stopped work, until they got their food!"
    ],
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
    "kidPictures": [
      [
        "File:Luxor Valley of the Kings R01.jpg"
      ],
      [
        "File:Deir el-Medina ruins (2009a).jpg"
      ],
      [
        "File:Hieratic Ostracon with accounts MET LC-26 3 167 EGDP027779.jpg"
      ],
      [
        "File:Beer jar, baked clay - Museo Egizio, Turin S 14967 p01.jpg"
      ],
      [
        "File:Leiurus quinquestriatus Giftstachel.jpg"
      ],
      [
        "File:Egyptian harvest.jpg"
      ],
      [
        "File:Arbre sennedjem tombe.jpg"
      ]
    ],
    "grown": [
      "The pharaohs of ancient Egypt were buried in secret tombs dug deep into the rock of a desert valley, the Valley of the Kings.",
      "The craftsmen who dug, carved and painted those tombs lived nearby, in a little walled village now called Deir el-Medina. About seventy families lived there for hundreds of years, from about 1500 to 1100 BC.",
      "Unusually for that time, many of the villagers could read and write. Paper made from papyrus was expensive, so they scribbled notes on pieces of broken pottery and flat chips of limestone, called ostraca. Archaeologists have found thousands of them: shopping lists, letters, homework and diaries.",
      "They tell us about ordinary life: laundry lists, receipts for buying a donkey, love poems, prayers and children’s writing practice. There is even a register of workers who missed work, with reasons. One man was \"brewing beer\".",
      "Another was stung by a scorpion, another had eye trouble, and another was busy preparing his brother’s body for burial. Just like today, people had all sorts of reasons for a day off.",
      "The workers were paid not in money but in food: wheat for bread, barley for beer, fish, vegetables and oil, delivered every month by the government. Around 1157 BC, during the reign of the pharaoh Ramesses III, the deliveries came late, again and again. The workers were hungry.",
      "So they did something remarkable: they stopped working and marched out of their village, and sat down behind a temple. \"We are hungry,\" they said, according to the records. \"Send to the pharaoh, our good lord, about it.\" It is one of the earliest strikes in history that we know about. The officials listened, and the workers were given their food."
    ]
  },
  {
    "id": "olympic-games-ancient-and-modern",
    "title": "The Olympic Games",
    "chapter": "Ancient World",
    "year": -776,
    "when": "776 BC and 1896",
    "kids": [
      "Long ago in Greece, people held races at a place called Olympia.",
      "Athletes ran, wrestled, and threw the discus.",
      "During the Games, wars stopped, so people could travel safely to watch.",
      "Winners got a crown made of olive leaves.",
      "After a thousand years, the Games stopped. Floods buried Olympia for centuries.",
      "Much later, the Olympic Games started again, in 1896.",
      "Now athletes come from all over the world.",
      "The Olympic flame is still lit in Olympia, by the Sun!"
    ],
    "connectsTo": [
      "battle-of-marathon-490-bc"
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
    "kidPictures": [
      [
        "File:Ancient Olympia Stadium in Greece (51224128585).jpg"
      ],
      [
        "File:Greek vase with runners at the panathenaic games 530 bC.jpg"
      ],
      [
        "File:Temple of Zeus in Olympia - 2.jpg"
      ],
      [
        "File:Kotinos light background.jpg"
      ],
      [
        "File:Krypte monumental entrance at the Stadium in Olympia, Greece (51222344712).jpg"
      ],
      [
        "File:Athens 1896-The Pan-Athenian stadium from the top of the tiers.jpg"
      ],
      [
        "File:Olympic rings on the Eiffel Tower 2024 (21).jpg"
      ],
      [
        "File:The Olympic Flame lighting ceremony will take place at Ancient Olympia (51224127695).jpg"
      ]
    ],
    "grown": [
      "According to ancient Greek tradition, the first Olympic Games were held in 776 BC at Olympia, a holy place in southern Greece dedicated to Zeus, the king of the gods. At first, there was just one event: a sprint of about 190 meters, the length of the stadium.",
      "The Games were held every four years, in summer. Over time, more events were added: longer races, wrestling, boxing, the pentathlon with discus and javelin, a race in armor, and chariot races.",
      "Greek cities often fought each other, but during the Games there was a sacred truce, so athletes and fans could travel safely to Olympia, even if their cities were at war. Only men could compete.",
      "Winners didn’t get gold medals. They received a crown of olive leaves, cut from a sacred tree at Olympia. But back home they were treated as heroes, with statues, poems, and sometimes free meals for life.",
      "The ancient Games went on for more than a thousand years. They ended around AD 393, when a Christian Roman emperor banned the old religious festivals. Over the centuries, Olympia was buried by floods and earthquakes, and forgotten. In the 1870s, archaeologists dug it out, uncovering the stadium and temples. You can still walk through the old stone tunnel the athletes used.",
      "A French educator, Pierre de Coubertin, believed sport could bring nations together in peace. The first modern Olympics were held in Athens in 1896, in a rebuilt ancient marble stadium, with about 240 athletes from fourteen countries. The marathon, a new race, was won by a Greek water carrier, Spyridon Louis, to the joy of the crowd.",
      "Today, the Summer and Winter Olympics bring together thousands of athletes from more than two hundred countries. The five Olympic rings stand for the inhabited continents of the world, joined together.",
      "Before every Games, the Olympic flame is still lit at Olympia, by focusing the rays of the Sun with a curved mirror. Then it is carried by a relay of runners, sometimes for months, to the host city."
    ]
  },
  {
    "id": "siddhartha-gautama-turning-point",
    "title": "The Prince Who Left the Palace",
    "chapter": "Ancient World",
    "year": -500,
    "when": "About 500 BC",
    "kids": [
      "Long ago, a prince named Siddhartha lived in a beautiful palace.",
      "One day, he went outside and saw that people grow old and sick.",
      "He left the palace to find out why people are sad, and how to help.",
      "He tried eating almost nothing. It didn’t help. So he chose a middle way.",
      "He sat under a tree and thought for a long, long time.",
      "He became known as the Buddha, “the one who woke up.”",
      "He taught people to be kind and calm."
    ],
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
    "kidPictures": [
      [
        "File:Siddardha Ragodayam.jpg"
      ],
      [
        "File:Four Heavenly Messengers.jpg"
      ],
      [
        "File:The Great Departure of the Buddha, Gandhara School of Art, circa 100-200 CE, Schist, housed in the V&A Museum , London.jpg"
      ],
      [
        "File:Sujata offering Madhupayas rice to the Gautama Buddha (Borobudur) - Bangkok National Museum 02.jpg"
      ],
      [
        "File:Bodhi Tree Maha Bodhi Temple Bodh Gaya India - panoramio.jpg"
      ],
      [
        "File:Afghanistan, Gandhara, Hadda, late Kushan Period - Seated Buddha - 1967.39 - Cleveland Museum of Art.jpg"
      ],
      [
        "File:Buddhist monks walking in front of the temple Haw Pha Bang in Luang Prabang.jpg"
      ]
    ],
    "grown": [
      "About 2,500 years ago, in the foothills of the Himalayas, in what is now Nepal and northern India, a boy named Siddhartha Gautama was born into a royal family. According to Buddhist tradition, a wise man predicted he would become either a great king or a great spiritual teacher. His father wanted him to be king, so he kept him inside the palace, surrounded by every comfort, and made sure he never saw anything sad.",
      "Siddhartha grew up, married, and had a son. But the story says that one day, when he was about twenty-nine, he went out of the palace and saw four things he had never seen before: a very old man, a sick man, a dead man being carried away, and a calm, wandering holy man who owned nothing.",
      "Siddhartha was deeply troubled. Everyone, even a prince, would grow old, get sick and die. He wanted to understand why people suffer, and whether there was a way to be free of it. So one night he left the palace, gave away his fine clothes, cut off his long hair, and became a wandering seeker.",
      "For years he studied with teachers, and tried living with almost nothing, eating so little that he became as thin as a skeleton. But that didn’t bring the answer either. A young woman named Sujata offered him a bowl of rice cooked in milk, and he ate it. He decided the right path was a \"Middle Way\": neither too much comfort, nor too much hardship.",
      "He sat down under a fig tree, in a place now called Bodh Gaya, and promised not to get up until he understood.",
      "After a long night of meditation, Buddhists believe, he reached enlightenment, a deep understanding of life and suffering. From then on he was called the Buddha, which means \"the awakened one\".",
      "He spent the next forty-five years walking across northern India, teaching anyone who would listen, rich or poor: to be kind, not to harm living things, to be honest, and to calm and understand their own minds. Today, hundreds of millions of people follow his teachings, and a descendant of the tree he sat under still grows at Bodh Gaya."
    ]
  },
  {
    "id": "battle-of-marathon-490-bc",
    "title": "The Battle of Marathon",
    "chapter": "Ancient World",
    "year": -490,
    "when": "490 BC",
    "kids": [
      "Long ago, a huge army sailed across the sea to attack the Greek city of Athens.",
      "They landed at a beach called Marathon.",
      "A runner went to Sparta for help. He ran 240 kilometers in two days!",
      "The Athenians were outnumbered, but they were brave and clever.",
      "They won!",
      "Then they marched straight home, in time to stop the enemy ships from attacking Athens!",
      "A story says a runner raced all the way to Athens to tell the news.",
      "That’s why a long race today is called a marathon!"
    ],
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
    "kidPictures": [
      [
        "File:The trireme Olympias on 23 February 2019.jpg"
      ],
      [
        "File:Marathon, Greece (1).jpg"
      ],
      [
        "File:Grèce. Vue de Sparte Avec le Taygete LCCN2017658135.jpg"
      ],
      [
        "File:Corinthian helmet 15153 NAMAthens.jpg"
      ],
      [
        "File:Tumulus (tomb) in Marathon.jpg"
      ],
      [
        "File:1029 Acropolis of Athens in Greece at night Photo by Giles Laurent.jpg"
      ],
      [
        "File:Statue of Pheidippides along the Marathon Road.jpg"
      ],
      [
        "File:Athens Marathon 1980-01.jpg"
      ]
    ],
    "grown": [
      "In 490 BC, the Persian Empire was the largest empire the world had ever seen, stretching from Egypt to India. Its king, Darius, was angry with Athens, a small Greek city that had helped a rebellion against him. He sent a great fleet across the Aegean Sea.",
      "It landed on a beach at Marathon, about forty kilometers from Athens. The Athenian army hurried to Marathon and camped in the hills above the beach.",
      "They also sent a runner, a messenger named Pheidippides, to the city of Sparta to ask for help. According to the historian Herodotus, he ran about 240 kilometers in two days. But the Spartans said they were in the middle of a religious festival and couldn’t march until the full moon.",
      "The Athenians, with a small group from the town of Plataea, were outnumbered. For several days the armies watched each other. Then the Athenian generals decided to attack. They made the middle of their line thin and the two ends strong. Wearing heavy bronze armor and carrying big round shields, they ran across the plain toward the Persians.",
      "The Persians pushed back the thin center, but the strong Greek wings beat the Persians on either side, then turned inward. The Persians ran back to their ships and sailed away.",
      "But the Persian fleet was sailing around the coast toward Athens itself, which was now unguarded. So the tired Athenian army marched straight back home, about forty kilometers, and arrived in time. When the Persians saw them waiting, they gave up and sailed home.",
      "A famous story, written down hundreds of years later, says a messenger ran all the way from Marathon to Athens to announce the victory, shouted \"We have won!\", and then collapsed. Historians aren’t sure it really happened.",
      "When the modern Olympic Games began in Athens in 1896, organizers created a long race from Marathon to Athens to remember the story. A Greek water carrier, Spyridon Louis, won it. Ever since, a long running race, today 42 kilometers, has been called a marathon."
    ]
  },
  {
    "id": "thermopylae-and-salamis-480-bc",
    "title": "The Narrow Pass and the Sea Battle",
    "chapter": "Ancient World",
    "year": -480,
    "when": "480 BC",
    "kids": [
      "Ten years later, an even bigger army came to conquer Greece.",
      "A few Greeks blocked a narrow pass between the mountains and the sea.",
      "A king named Leonidas and 300 Spartans fought bravely.",
      "“Their arrows will block out the Sun!” “Good,” said a Spartan. “Then we’ll fight in the shade.”",
      "Then the Greeks fought at sea, in a narrow strait.",
      "The Persian king sat on a golden throne to watch. He saw his ships lose!",
      "The fast Greek ships, called triremes, won the battle!",
      "Greece was saved, and Athens built the Parthenon."
    ],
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
    "kidPictures": [
      [
        "File:Persepolis The Persian Soldiers-edit1.jpg"
      ],
      [
        "File:Thermopylae ancient coastline large.jpg"
      ],
      [
        "File:Leonidas Statue 01.jpg"
      ],
      [
        "File:Corinthian helmet 15153 NAMAthens.jpg"
      ],
      [
        "File:Strait of Salamis.jpg"
      ],
      [
        "File:ISS075-E-73930 - View of Greece - Skaramangas Hellenic Shipyards - Limne Koumoundourou - Aigaleo Oros Koukos - Chaidari - Egaleo - Acropolis of Athens (cropped).jpg"
      ],
      [
        "File:Olympias.1.JPG"
      ],
      [
        "File:Parthenon from west.jpg"
      ]
    ],
    "grown": [
      "Ten years after Marathon, the Persians came back, with a much bigger army and fleet. Their new king, Xerxes, was Darius’s son. His engineers built a bridge of boats across the sea between Asia and Europe. The Greek cities, which often quarreled, had to decide whether to fight together.",
      "Some of them did. They decided to block the Persian army at Thermopylae, a narrow pass between steep mountains and the sea, where a huge army couldn’t spread out.",
      "A few thousand Greeks were sent there, led by Leonidas, one of the two kings of Sparta, with his bodyguard of 300 Spartans. For two days, the Greeks held the pass against wave after wave of Persian soldiers.",
      "The historian Herodotus tells that a Greek was warned that the Persian arrows would be so many they would block out the Sun. \"Good,\" said a Spartan named Dienekes, \"then we shall fight in the shade.\" But a local man showed the Persians a secret path over the mountains. Leonidas sent most of the Greeks away, and stayed behind with his Spartans to hold the pass. They were all killed, but their stand became one of the most famous in history.",
      "The Persian army marched on and burned Athens. But the Athenians had left their city and taken their families to safety. Their leader, Themistocles, believed their best defense was their fleet. He even sent a secret message to Xerxes, pretending to be on his side, to tempt the Persian fleet into the narrow strait next to the island of Salamis.",
      "Xerxes set up a golden throne on a hillside above the strait to watch his fleet win. Instead, in the cramped strait, his big fleet couldn’t move freely.",
      "The Greek ships were triremes, fast warships each rowed by 170 oarsmen in three rows, with a bronze ram on the front. They rammed and broke the Persian ships. The Persians lost, and Xerxes went home.",
      "A year later the Greeks won again on land. Free from the Persian threat, Athens went on to a golden age, building the Parthenon temple on its hill, the Acropolis, and producing great plays, philosophy and science."
    ]
  },
  {
    "id": "democracy-in-athens-and-ostracism",
    "title": "Voting in Ancient Athens",
    "chapter": "Ancient World",
    "year": -450,
    "when": "400s BC",
    "kids": [
      "Long ago in Athens, the people decided things together.",
      "They met on a hill to talk and vote.",
      "Anyone could stand up and say what he thought.",
      "Some jobs were picked by lottery, with a stone machine, so everyone took turns!",
      "To stop anyone from becoming too powerful, they voted with bits of broken pottery!",
      "Whoever got the most votes had to leave the city for ten years.",
      "A man asked Aristides to write a name for him: “Aristides!” And he did!",
      "We call it democracy: power of the people."
    ],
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
      "Ostracon",
      "Pnyx"
    ],
    "kidPictures": [
      [
        "File:Attica 06-13 Athens 50 View from Philopappos - Acropolis Hill.jpg"
      ],
      [
        "File:Speaker's Platform, Pnyx Hill, Athens (4695990765).jpg"
      ],
      [
        "File:Discurso funebre pericles.PNG"
      ],
      [
        "File:Reconstructed Kleroterions in the Ure Museum.JPG"
      ],
      [
        "File:Ostracon of Themistocles - Museum of the Ancient Agora - Joy of Museum.jpg"
      ],
      [
        "File:Ostraka for Ostracism, 5th century BC, Museum of the Ancient Agora, Athens, Greece (13896440260).jpg"
      ],
      [
        "File:AGMA Ostrakon Aristide.jpg"
      ],
      [
        "File:Wooden ballot box - Smithsonian.jpg"
      ]
    ],
    "grown": [
      "About 2,500 years ago, the Greek city of Athens tried something new. Instead of being ruled by a king or a few rich families, the citizens would make the decisions themselves. They called it \"demokratia\", from \"demos\", the people, and \"kratos\", power.",
      "Around forty times a year, the citizens met in the open air on a hill called the Pnyx, sitting on the rocky slope. Thousands came, and voted, usually by raising their hands, on laws, taxes, and whether to go to war.",
      "Anyone could stand on the speaker’s platform and give his opinion. Juries in Athens were huge, often 500 citizens or more, so that no one could bribe them all, and a water clock timed the speeches so everyone got a fair turn.",
      "Many public jobs were filled not by election but by lottery, using a stone machine called a kleroterion, with slots for each citizen’s name tag and a tube of black and white balls. That way, ordinary citizens took turns running the city.",
      "The Athenians were afraid that one powerful man might take over and become a tyrant. So once a year, they could hold an \"ostracism\". Each citizen scratched the name of a man he thought was becoming too powerful onto a broken piece of pottery, called an ostrakon.",
      "If enough votes were cast, the man with the most had to leave Athens for ten years. He wasn’t otherwise punished, and kept his property. Archaeologists have found thousands of these pottery pieces with names on them, some in the same handwriting, as if someone had prepared them in advance.",
      "A story is told about a politician named Aristides, nicknamed \"the Just\". A citizen who couldn’t write, not knowing who he was, asked him to scratch \"Aristides\" on his pottery. Aristides asked why. \"I’m tired of hearing him called the Just,\" the man said. Aristides wrote his own name.",
      "Athenian democracy had big limits. Only adult men whose parents were Athenian could vote. Women, enslaved people and foreigners, most of the population, could not. Still, the idea that ordinary people could govern themselves has inspired people ever since, and today we vote with paper ballots, or machines, instead of pottery."
    ]
  },
  {
    "id": "alexander-the-great-conquests",
    "title": "Alexander’s Long March",
    "chapter": "Ancient World",
    "year": -336,
    "when": "336 BC",
    "kids": [
      "A boy named Alexander tamed a wild horse no one else could ride.",
      "He grew up to be king, when he was only twenty.",
      "People said: whoever unties this knot will rule Asia. Alexander cut it with his sword!",
      "In Egypt, he started a great city named after himself: Alexandria.",
      "He led his army across mountains and deserts, all the way to India.",
      "His tired soldiers wanted to go home, so he turned back.",
      "He built the biggest empire the world had ever seen.",
      "He started many cities named Alexandria. The biggest is still a great city today!"
    ],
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
    "kidPictures": [
      [
        "File:Alexander & Bucephalus by John Steell.JPG"
      ],
      [
        "File:Alexander the Great mosaic.jpg"
      ],
      [
        "File:Jean-François Godefroy Alexandre et le noeud gordien.JPG"
      ],
      [
        "File:Lighthouse - Thiersch.png"
      ],
      [
        "File:Hindu Kush mountains (30357238428).jpg"
      ],
      [
        "File:Alexander Sarcophagus, Istanbul Archaeological Museums 2020.jpg"
      ],
      [
        "File:Map-alexander-empire.png"
      ],
      [
        "File:Harbor in Alexandria, Egypt.jpg"
      ]
    ],
    "grown": [
      "Alexander was born in 356 BC in Macedonia, a kingdom just north of Greece. A famous story says that when he was a boy, his father was offered a magnificent black horse named Bucephalus that no one could ride. Alexander noticed that the horse was afraid of its own shadow. He turned its head toward the Sun, so the shadow fell behind it, calmed it, and rode it.",
      "His teacher was the great Greek thinker Aristotle, who taught him about science, medicine, poetry and philosophy. When Alexander was twenty, his father was killed, and he became king. Two years later, he crossed into Asia with an army to attack the Persian Empire.",
      "According to legend, in the town of Gordium there was a rope tied in a knot so complicated that no one could untie it, and it was said that whoever did would rule Asia. Alexander drew his sword and sliced it in two. Today, \"cutting the Gordian knot\" means solving a hard problem in a bold, simple way.",
      "He won battle after battle against the Persian king. In Egypt, the people welcomed him as a pharaoh, and near the mouth of the Nile he founded a new city named after himself: Alexandria. It became one of the greatest cities of the ancient world, with a famous lighthouse and library.",
      "He kept going, east across Persia, over mountains and deserts, until he reached India, more than five thousand kilometers from home.",
      "There, after eight years away, his tired soldiers refused to go any farther, and Alexander had to turn back.",
      "His empire, the largest in the world at that time, stretched from Greece and Egypt to India. In 323 BC, in the city of Babylon, he fell ill and died, at just thirty-two years old, and his empire split apart among his generals.",
      "But the cities he founded, many of them named Alexandria, spread the Greek language, art and ideas across a huge part of the world. Alexandria in Egypt is still one of the biggest cities in Africa, with a new great library built near where the old one stood."
    ]
  },
  {
    "id": "ashoka-kalinga-and-rock-edicts",
    "title": "The King Who Chose Peace",
    "chapter": "Ancient World",
    "year": -261,
    "when": "About 261 BC",
    "kids": [
      "Long ago, an emperor of India named Ashoka fought a big war.",
      "When he saw how much sadness it caused, he was very sorry.",
      "He decided never to make war again, and to rule with kindness.",
      "He carved messages on rocks and pillars, telling people to be kind.",
      "He built hospitals for people and even for animals.",
      "He sent his own children far away, to teach the Buddha’s ideas.",
      "Later, people forgot how to read his writing. In 1837, a scholar finally figured it out!",
      "Today, his lions and wheel are on India’s flag and money."
    ],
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
    "kidPictures": [
      [
        "File:Ashoka Maurya Empire 250 BCE.jpg"
      ],
      [
        "File:Dhauli Peace Pagoda.jpg"
      ],
      [
        "File:The Eastern Gateway of the Sanchi Stupa No. 1.jpg"
      ],
      [
        "File:Ashoka pillar at Vaishali, Bihar, India.jpg"
      ],
      [
        "File:Ashoka Rock Edict at Junagadh.jpg"
      ],
      [
        "File:SL Anuradhapura asv2020-01 img11 Ruwanwelisaya Stupa.jpg"
      ],
      [
        "File:Ashoka edict khalsi1.png"
      ],
      [
        "File:Lion Capital of Ashoka.jpg"
      ]
    ],
    "grown": [
      "About 2,300 years ago, most of India was ruled by the Maurya Empire. Around 268 BC, a prince named Ashoka became emperor. In his early years, he was a fierce and ambitious ruler. About eight years into his reign, he invaded Kalinga, a kingdom on the east coast of India.",
      "The war was terrible. Ashoka himself later wrote that about a hundred thousand people were killed, and many more were taken from their homes. He had won. But when he saw what the war had done, he was filled with sorrow.",
      "He wrote that he deeply regretted the suffering. He decided he would never again conquer with war. Instead, he would rule by \"dhamma\", goodness and right living, and he became a follower of the Buddha’s teachings.",
      "He wanted all his people to know what he had learned. So he had messages carved into great rocks and on tall, polished stone pillars across his empire, in the languages people used. They told people to be kind to their parents, to treat servants and the poor well, to tell the truth, to respect people of other religions, and not to harm animals.",
      "Ashoka wrote that he had ordered hospitals built for people and for animals, wells dug, and shade trees planted along roads for travelers.",
      "He sent teachers far and wide, including his own son and daughter to Sri Lanka, which helped spread Buddhism across Asia. Some of the oldest stupas in Sri Lanka date from that time.",
      "After he died, his empire broke apart, and over the centuries people forgot how to read the old writing on the pillars. In 1837, a British scholar named James Prinsep finally deciphered it, and the world rediscovered Ashoka’s words.",
      "Today, the top of one of Ashoka’s pillars, four lions sitting back to back, is the national emblem of India, printed on its money. And the wheel carved below them is in the middle of India’s flag."
    ]
  },
  {
    "id": "first-emperor-of-china",
    "title": "The First Emperor of China",
    "chapter": "Ancient World",
    "year": -221,
    "when": "221 BC",
    "kids": [
      "Long ago, China was split into kingdoms that fought each other.",
      "A king named Qin Shi Huang joined them all together.",
      "He made everyone use the same writing and the same coins.",
      "Even carts had to be the same width, to fit the same tracks in the road!",
      "He built roads, and long walls to protect his land.",
      "He wanted to live forever, and searched for a magic potion.",
      "Nobody has opened his tomb under a giant hill. Stories say it has rivers of mercury!",
      "He was buried with an army of clay soldiers!"
    ],
    "connectsTo": [
      "terracotta-army-1974",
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
    "kidPictures": [
      [
        "File:Warring States Bronze Map of Palace.jpg"
      ],
      [
        "File:Qin Shi Huang statue.jpg"
      ],
      [
        "File:Banliang Coins of Qin and Han Dynasties 03.jpg"
      ],
      [
        "File:Qin Bronze Chariot (14370300775).jpg"
      ],
      [
        "File:Great Wall of China July 2006.JPG"
      ],
      [
        "File:Park at the Mausoleum of the First Qin Emperor (93324).jpg"
      ],
      [
        "File:Pouring liquid mercury bionerd.jpg"
      ],
      [
        "File:51714-Terracota-Army.jpg"
      ]
    ],
    "grown": [
      "For hundreds of years, the land of China was divided into rival kingdoms that fought constant wars. This time is called the Warring States period. Each kingdom had its own coins, its own weights for measuring grain, even its own ways of writing some words.",
      "One kingdom, Qin, grew very strong. In 246 BC, a boy became its king at the age of thirteen. When he grew up, his armies conquered the other kingdoms one by one. In 221 BC he defeated the last of them, and declared himself the First Emperor: Qin Shi Huang. China may even take its name from his kingdom, Qin.",
      "He wanted to hold his huge empire together, so he made everything the same. Everyone had to write characters the same way, so people across the empire could read the same documents. There was one kind of coin, round with a square hole, and the same weights and measures everywhere.",
      "He even set the same distance between cart wheels, so all carts could run in the same ruts on the dirt roads. Archaeologists found two beautiful bronze model chariots near his tomb.",
      "He built thousands of kilometers of roads and canals, and joined up walls along the northern border to keep out raiders, an early part of what became the Great Wall. He was also harsh, forcing hundreds of thousands of people to work on his projects, and punishing people who criticized him.",
      "The First Emperor was afraid of dying. He sent expeditions across the sea to search for a potion that would let him live forever. He died in 210 BC, while traveling across his empire.",
      "He was buried in an enormous tomb under a man-made hill. An ancient historian wrote that it held a model of his empire, with rivers of flowing mercury, a shiny liquid metal that is poisonous. Scientists have found high levels of mercury in the soil of the hill. The tomb has never been opened.",
      "In 1974, farmers digging a well nearby found something amazing: an army of thousands of life-size soldiers made of clay, guarding the emperor in the afterlife."
    ]
  },
  {
    "id": "hannibal-war-elephants-alps-218-bc",
    "title": "Elephants over the Alps",
    "chapter": "Ancient World",
    "year": -218,
    "when": "218 BC",
    "kids": [
      "Long ago, Rome and Carthage were enemies, fighting to rule the sea.",
      "Carthage had a bold general named Hannibal.",
      "Rome expected him to attack by sea. Instead, he marched from Spain, the long way!",
      "He brought an army, horses, and thirty-seven war elephants!",
      "But the elephants were scared to cross a wide river.",
      "So soldiers built rafts covered with dirt, so they looked like solid ground!",
      "Then came the Alps: snowy mountains, icy paths, and steep cliffs.",
      "The story goes that a giant rock blocked the way, so they cracked it with fire!",
      "It was very hard. Many soldiers and animals didn’t make it.",
      "After fifteen days, they came down into Italy. Rome was shocked!",
      "Hannibal won battles for years. But Rome never gave up, and won in the end.",
      "People still talk about Hannibal’s march over the Alps with elephants!"
    ],
    "connectsTo": [],
    "sources": [
      {
        "label": "Wikipedia — Hannibal's crossing of the Alps",
        "url": "https://en.wikipedia.org/wiki/Hannibal's_crossing_of_the_Alps"
      }
    ],
    "imageArticles": [
      "Hannibal's crossing of the Alps"
    ],
    "kidPictures": [
      [
        "File:Punic Ruins, Carthage.jpg"
      ],
      [
        "File:Hannibal Barca bust from Capua photo.jpg"
      ],
      [
        "File:Map of Rome and Carthage at the start of the Second Punic War-nl.png"
      ],
      [
        "File:Hannibal traversant les Alpes à dos d'éléphant - Nicolas Poussin.jpg"
      ],
      [
        "File:Saint-benezet in southeastern France.jpg"
      ],
      [
        "File:Hannibal's army crossing the Rhone.jpg"
      ],
      [
        "File:Julian Alps from Vrsic Pass (3).jpg"
      ],
      [
        "File:Cairn and perched boulder beside mountain path - geograph.org.uk - 2956949.jpg"
      ],
      [
        "File:Col de la Traversette @ Lancebranlette 01.jpg"
      ],
      [
        "File:Susa valley from Sacra di San Michele.jpg"
      ],
      [
        "File:La Bataille de Zama Jules Romain 1688 1690.jpg"
      ],
      [
        "File:African bush elephants (Loxodonta africana) female with six-week-old baby.jpg"
      ]
    ],
    "grown": [
      "More than two thousand years ago, two powers fought to control the Mediterranean Sea: Rome, in Italy, and Carthage, a rich trading city in North Africa, in what is now Tunisia. They fought three long wars.",
      "Hannibal was a general of Carthage. The Roman historian Livy wrote that when Hannibal was nine years old, his father made him swear never to be a friend of Rome.",
      "In 218 BC, a new war began. The Romans expected Hannibal to attack by sea. Instead, he did something nobody expected: he marched his army from Spain over the Pyrenees mountains, across southern France, and over the Alps, to attack Rome from the north.",
      "He brought tens of thousands of soldiers, thousands of horses, and thirty-seven war elephants, which could charge and scatter enemy soldiers.",
      "Getting the elephants across the wide, fast Rhône River in France was a problem: they were afraid of the water.",
      "Hannibal’s engineers built huge rafts, and covered them with earth so they looked like solid ground. They led the elephants on, and floated them across. A few panicked and fell in, but swam across.",
      "They reached the Alps in the autumn, as the first snow fell. The paths were narrow and icy, with steep drops below. Mountain tribes attacked them from above.",
      "At one point, the story goes, a giant rock blocked the way. The soldiers built a huge fire around it, then poured sour wine on the hot rock to crack it, and broke it apart. Historians aren’t sure this really happened.",
      "Landslides swept away men and animals, and many froze or starved. Hannibal lost about half of his soldiers crossing the mountains.",
      "After about fifteen days, Hannibal’s army came down into northern Italy. Nobody had imagined an army could come that way. Most of the elephants died soon after in the cold winter.",
      "For fifteen years Hannibal marched around Italy, winning famous battles, but he never captured Rome, which kept raising new armies. Finally, a Roman general named Scipio attacked Carthage itself, and Hannibal had to sail home to defend it. In 202 BC, at Zama, Scipio defeated him. Rome won, and went on to rule the whole Mediterranean.",
      "But Hannibal’s march over the Alps with elephants is still remembered as one of the boldest journeys in history. People still argue about exactly which mountain pass he used."
    ]
  },
  {
    "id": "frontinus-water-of-rome",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, Rome was the biggest city in the world. It needed lots of water!",
      "Romans built aqueducts: long channels that carried water downhill from the mountains.",
      "The water flowed downhill all the way, so the slope had to be just right!",
      "To cross valleys, they built tall stone bridges. This one is 2,000 years old!",
      "They built straight stone roads across the whole empire too.",
      "A man named Frontinus measured the water coming in and going out. Lots was missing!",
      "Water thieves were stealing it with secret pipes!",
      "He stopped them. And one old aqueduct still fills this fountain today!"
    ],
    "kidPictures": [
      [
        "File:Maquette de Rome (musée de la civilisation romaine, Rome) (5911810278).jpg"
      ],
      [
        "File:Aqueduct of Segovia 08.jpg"
      ],
      [
        "File:Specus 1.1 - Anthony Rich, Illustrated Companion to the Latin Dictionary, and Greek Lexicon, p. 612.jpg"
      ],
      [
        "File:Pont du Gard 004.jpg"
      ],
      [
        "File:Appian Way, Rome (6681676803).jpg"
      ],
      [
        "File:Inscripted lead pipe (Ancient Roman) - Museo Nazionale di Ravenna - Ravenna 2016.jpg"
      ],
      [
        "File:Lead water pipe, Roman, 20-47 CE Wellcome L0058475.jpg"
      ],
      [
        "File:Fontaine Trevi - Rome.jpg"
      ]
    ],
    "title": "The Water Thieves of Rome",
    "chapter": "Ancient World",
    "year": 97,
    "when": "AD 97",
    "sources": [
      {
        "title": "Frontinus",
        "url": "https://en.wikipedia.org/wiki/Frontinus"
      },
      {
        "title": "Roman aqueduct",
        "url": "https://en.wikipedia.org/wiki/Roman_aqueduct"
      },
      {
        "title": "Roman roads",
        "url": "https://en.wikipedia.org/wiki/Roman_roads"
      }
    ],
    "grown": [
      "Two thousand years ago, Rome was the biggest city in the world, with about a million people. They needed enormous amounts of water: for drinking, for cooking, for hundreds of public fountains, for the great public baths, and for flushing the city’s sewers. The river Tiber was too dirty.",
      "So the Romans brought clean water from springs and lakes in the hills, sometimes more than 80 kilometers away, along channels called aqueducts. Rome had eleven of them in the end.",
      "An aqueduct had no pumps. The water simply flowed downhill all the way, so the engineers had to make the channel slope down very gently and evenly, sometimes dropping only a few centimeters every hundred meters. Most of the channel ran underground, covered over to keep the water clean and cool.",
      "Where the channel had to cross a valley, they built tall bridges of stone arches to carry it. One of them, the Pont du Gard in France, is still standing after two thousand years, built of stones fitted without mortar.",
      "The Romans were great road builders too. They built about 80,000 kilometers of paved roads, with layers of stone and gravel underneath and a curved top so rain would run off. Armies, messengers and traders could travel quickly across the empire, which is why people still say \"all roads lead to Rome\".",
      "In AD 97, a senator and former general named Frontinus was put in charge of Rome’s water. He took the job very seriously. He studied all nine aqueducts of his time, and measured how much water came into the city and how much was delivered. The numbers didn’t match. A lot of water was disappearing.",
      "Frontinus found that it was being stolen. Some people had secretly drilled into the aqueduct pipes and attached pipes of their own, to bring water to their houses, gardens and businesses without paying. Some water workers took bribes to help them, and some secret pipes ran hidden under the streets.",
      "He cracked down on the thieves, repaired leaks, and made sure the water went to the public fountains and baths, so everyone could have it. He wrote a book about Rome’s water, which still survives. Today, one Roman aqueduct, built in 19 BC, still brings water to Rome’s famous Trevi Fountain, where visitors throw coins."
    ]
  },
  {
    "id": "secret-of-silk-silkworm-eggs",
    "title": "The Secret of Silk",
    "chapter": "Middle Ages",
    "year": 552,
    "when": "About AD 552",
    "kids": [
      "Silk is a smooth, shiny cloth. Long ago, only China knew how to make it.",
      "It comes from caterpillars called silkworms!",
      "Each silkworm spins a cocoon from one long, long thread.",
      "People unwind the cocoons, and twist the threads together to weave cloth.",
      "Traders carried silk across deserts on the Silk Road.",
      "Some people far away thought silk grew on trees, like fluffy leaves!",
      "A story says monks hid silkworm eggs in hollow walking sticks.",
      "Then people far from China learned to make silk too."
    ],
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
    "kidPictures": [
      [
        "File:Silk cloth 01.jpg"
      ],
      [
        "File:Bombyx mori Caterpillar 30days 02.jpg"
      ],
      [
        "File:Cocoon - Bombyx mori - Kolkata 2013-06-04 8545.JPG"
      ],
      [
        "File:Soaking the cocoons and reeling the silk (Sericulture by Liang Kai, 1200s).jpg"
      ],
      [
        "File:Taklamakan-d08.jpg"
      ],
      [
        "File:The Mulberry Tree by Vincent van Gogh.jpg"
      ],
      [
        "File:Hosios Loukas (nave, north-west bay) - Luke Gournikiotes.jpg"
      ],
      [
        "File:Thai Silk Weaving 1 - Ban Tha Sawang.jpg"
      ]
    ],
    "grown": [
      "Silk is a smooth, shining cloth, light and strong, that takes dye in beautiful colors. For thousands of years, only China knew how to make it. A Chinese legend says an empress discovered it about five thousand years ago, when a cocoon fell into her cup of hot tea and began to unravel into a long, fine thread.",
      "Silk comes from the silkworm, the caterpillar of a moth. It eats only mulberry leaves, munching day and night, and grows thousands of times heavier in a few weeks.",
      "When it is ready to change into a moth, it spins a cocoon around itself from a single thread of silk, up to a kilometer long.",
      "Silk makers soak the cocoons in hot water to soften them, find the end of the thread, and unwind it, twisting several threads together to make yarn for weaving. It takes thousands of cocoons to make one silk dress.",
      "China kept the method a closely guarded secret. Silk was carried west along the trade routes later called the Silk Road, passed from merchant to merchant across deserts and mountains, all the way to Persia and the Roman Empire. Rich Romans paid huge sums for it.",
      "The Romans had no idea how silk was made. Some believed it grew on trees, combed from fluffy leaves. They weren’t completely wrong: it does come from trees, in a way, through the caterpillars that eat mulberry leaves.",
      "In the 500s, the emperor Justinian, who ruled the Eastern Roman Empire from Constantinople, was frustrated that his silk had to be bought through Persia, his enemy. According to the historian Procopius, some monks came to him around 552. They had lived in a land far to the east and learned the secret. They traveled back, and returned with silkworm eggs hidden inside hollow walking sticks, and hatched them in Constantinople.",
      "Historians aren’t sure every detail of the story is true. But from that time, silk was made in the Byzantine Empire, and later in Italy, France and many other countries. The Silk Road went on carrying many other things for centuries: spices, paper, glass, horses, and ideas, inventions and stories."
    ]
  },
  {
    "id": "muhammad-and-the-hijra-622",
    "title": "The Journey to Medina",
    "chapter": "Middle Ages",
    "year": 622,
    "when": "622",
    "kids": [
      "Long ago, Mecca was a busy desert town where camel caravans came and went.",
      "A man named Muhammad lived there. People said he was honest and trustworthy.",
      "He taught that there is one God, and that people should care for the poor.",
      "Some powerful people didn’t like it, and his followers were in danger.",
      "So they made a long journey to the city of Medina.",
      "A story says they hid in a cave. A spider spun a web over the door!",
      "That journey began the Islamic calendar."
    ],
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
    "kidPictures": [
      [
        "File:Ad Dahna desert - A journey.jpg"
      ],
      [
        "File:Jabal al-Nour And cave Hira.jpg"
      ],
      [
        "File:Birmingham Quran manuscript full.jpg"
      ],
      [
        "File:Wadi Rum, Jordan, The Wadi Rum Visitor Center.jpg"
      ],
      [
        "File:Lush Oasis of Date Palm Trees.jpg"
      ],
      [
        "File:Spider web Luc Viatour.jpg"
      ],
      [
        "File:Masjid Nabawi The Prophet's Mosque, Madina.jpg"
      ]
    ],
    "grown": [
      "About 1,400 years ago, Mecca was a busy trading town in the desert of Arabia. In its center stood the Kaaba, a cube-shaped shrine that people from many tribes came to visit. Caravans of camels came and went, carrying goods between Yemen and Syria.",
      "Muhammad was born in Mecca around the year 570. His parents died when he was young, and he was raised by his grandfather and then his uncle. He became a merchant, known for being honest; people called him al-Amin, \"the trustworthy one\". He married a businesswoman named Khadija.",
      "Muslims believe that when Muhammad was about forty, while he was praying alone in a cave on a mountain outside Mecca, the angel Gabriel came to him with messages from God. Muhammad began to teach that there is only one God, and that people should pray, be honest, and care for the poor, orphans and widows. These messages were gathered into the Quran, the holy book of Islam.",
      "Some people in Mecca followed him. But many of the town’s powerful leaders didn’t like his teachings, which challenged their gods and the wealth that came from pilgrims. His followers were mocked and mistreated. After Khadija and his uncle died, things grew more dangerous.",
      "People from the town of Yathrib, an oasis about 350 kilometers to the north, invited Muhammad to come and help settle the feuds between their tribes. In 622, his followers slipped away in small groups. Muhammad and his friend Abu Bakr left last.",
      "Islamic tradition tells how they hid in a cave while searchers hunted for them, and that a spider spun a web over the entrance, and a dove nested there, so the searchers thought nobody could be inside, and passed by.",
      "The journey is called the Hijra, meaning \"migration\". Yathrib became known as Medina, \"the city\", and there Muhammad led a growing community. The Islamic calendar counts its years from the Hijra. Today, Islam is followed by almost two billion people around the world."
    ]
  },
  {
    "id": "maya-code-knorozov",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "In the rainforests of Mexico, the Maya built cities with tall pyramids.",
      "They wrote with beautiful picture signs, called glyphs.",
      "Long ago, most of their books were burned. Only four are left.",
      "A bishop asked a Maya man to write down their letters. But it didn’t make sense!",
      "For hundreds of years, nobody could read Maya writing.",
      "Then a young scientist far away figured out that many signs stand for sounds!",
      "Then a woman showed that the carvings told the lives of real kings and queens!",
      "Now we can read the names of Maya kings, carved in stone."
    ],
    "kidPictures": [
      [
        "File:Tikal Temple II.jpg"
      ],
      [
        "File:Escritura maya.jpg"
      ],
      [
        "File:Dresden codex, page 2.jpg"
      ],
      [
        "File:Diego de Landa's Maya alphabet, from page 36 of 'A larger history of the United States of America to the close of President Jackson's administration ... Illustrated, etc'.jpg"
      ],
      [
        "File:Copan Stela H.jpg"
      ],
      [
        "File:Mexican and Central American antiquities, calendar systems, and history; (1904) (14780957082).jpg"
      ],
      [
        "File:MA D285 Maya stela 14, Piedras Negras, Guatemala.jpg"
      ],
      [
        "File:Yaxchilan Lintel 24.jpg"
      ]
    ],
    "title": "Cracking the Maya Code",
    "chapter": "Middle Ages",
    "year": 700,
    "when": "About AD 250–900, and 1952",
    "sources": [
      {
        "title": "Maya script",
        "url": "https://en.wikipedia.org/wiki/Maya_script"
      },
      {
        "title": "Yuri Knorozov",
        "url": "https://en.wikipedia.org/wiki/Yuri_Knorozov"
      },
      {
        "title": "Maya codices",
        "url": "https://en.wikipedia.org/wiki/Maya_codices"
      }
    ],
    "grown": [
      "In the rainforests of Mexico and Central America, the Maya built great cities with tall stepped pyramids, palaces, and ball courts where they played a game with a heavy rubber ball. They were brilliant astronomers, with a calendar so precise it tracked the planet Venus.",
      "They also had something rare in the ancient world: a full writing system, with hundreds of signs. They carved it on stone monuments, painted it on pots, and wrote books on folded bark paper.",
      "After Spanish soldiers and priests arrived in the 1500s, they saw the Maya books as dangerous to their religion. In 1562, a Spanish bishop named Diego de Landa had a great pile of Maya books burned. Only four Maya books survive today.",
      "But Landa also did something useful. He asked a Maya man to write down the Maya \"alphabet\", and he copied the signs into his own book. When scholars found it in the 1800s, they tried to use it, but it didn’t work, and most experts decided Landa had made a mistake, and that Maya writing was just pictures for ideas, not sounds.",
      "For centuries, nobody could read the carvings on the great stone monuments in the Maya cities.",
      "In 1952, a young Soviet scholar named Yuri Knorozov, working in Leningrad, far from any Maya city, saw what had gone wrong. Landa had asked for letters, like \"b\", and the Maya scribe had written the sign for how the Spanish say the letter: \"be\". The signs weren’t letters. They were syllables, like \"ba\", \"ka\" and \"lu\". Some Western scholars refused to believe him for years.",
      "In 1958 and 1960, a Russian-born American artist and archaeologist named Tatiana Proskouriakoff, studying the dates on the monuments, showed that the carvings recorded the lives of real kings and queens: when they were born, crowned and went to war. Later, young researchers worked out the names of whole royal families.",
      "Today, most Maya writing can be read. We know the names of Maya kings, like K’inich Janaab Pakal of Palenque, and the stories they told about themselves. And the Maya never disappeared: millions of Maya people still live in Mexico and Guatemala and speak Maya languages. A statue of Knorozov now stands in the Mexican city of Mérida."
    ]
  },
  {
    "id": "genghis-khan-and-mongol-empire",
    "title": "The Mongol Riders",
    "chapter": "Middle Ages",
    "year": 1206,
    "when": "1206",
    "kids": [
      "On the wide grasslands of Mongolia, people lived in round tents and rode horses.",
      "A boy named Temüjin grew up there, in hard times.",
      "He brought all the tribes together and became Genghis Khan.",
      "His riders could travel very far and fast on their horses.",
      "Messengers changed to fresh horses at stations, and carried news very fast!",
      "The Mongols built the biggest empire of its time.",
      "Merchants could travel safely across Asia.",
      "Today, a giant silver statue of him on a horse stands on the grasslands."
    ],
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
    "kidPictures": [
      [
        "File:Festiwal Naadam na stepie na obrzeżach Ułan Bator 34.JPG"
      ],
      [
        "File:Herders. in Khustain Nuruu National Park (Mongolia) (2).jpg"
      ],
      [
        "File:YuanEmperorAlbumGenghisPortrait.jpg"
      ],
      [
        "File:Rider in Mongolia, 2012.jpg"
      ],
      [
        "File:Bahadorkhan paiza frontal.jpg"
      ],
      [
        "File:Mongol Empire at its extent.png"
      ],
      [
        "File:Caravan Silk Road.jpg"
      ],
      [
        "File:Genghis Khan Equestrian Statue, photo by Vaiz Ha.jpg"
      ]
    ],
    "grown": [
      "The steppe of Mongolia is a vast, windy grassland, freezing in winter and hot in summer. For thousands of years, people there lived as nomads, moving with their herds of horses, sheep and goats, and living in round felt tents called gers. Children learned to ride almost before they could walk.",
      "Around 1162, a boy named Temüjin was born there. When he was about nine, his father was poisoned by enemies, and his family was abandoned by their tribe. His mother kept her children alive by gathering roots and berries and catching fish. Temüjin was later captured and held prisoner with a heavy wooden collar around his neck, but he escaped.",
      "He grew up to be a skillful, determined leader. He made alliances and won battle after battle against rival tribes. Unusually, he promoted people for their skill and loyalty, not for their family. In 1206, the tribes of the steppe gathered and named him Genghis Khan, meaning something like \"universal ruler\".",
      "He organized his army in groups of ten, a hundred, a thousand and ten thousand. His riders could travel enormous distances, each with several spare horses, and shoot arrows from the saddle at full gallop.",
      "He set up a system of relay stations, called the Yam, where messengers carrying a special metal pass could change to fresh horses and carry news hundreds of kilometers in a day.",
      "His armies conquered northern China, Central Asia and Persia. The conquests were often brutal, and many cities that resisted were destroyed. After his death in 1227, his sons and grandsons kept expanding, until the Mongol Empire was the largest connected land empire in history, from Korea to Hungary.",
      "Under Mongol rule, it became much safer to travel the long roads across Asia. Merchants, missionaries and travelers like Marco Polo crossed from Europe to China, and ideas, goods and inventions spread in both directions.",
      "Today, Genghis Khan is remembered in Mongolia as the father of the nation, and his face is on the money. A giant statue of him on horseback, forty meters tall and covered in shining steel, stands on the steppe. Visitors can climb up to the horse’s head."
    ]
  },
  {
    "id": "magna-carta-1215",
    "title": "Magna Carta",
    "chapter": "Middle Ages",
    "year": 1215,
    "when": "1215",
    "kids": [
      "Long ago, a king of England named John did whatever he wanted.",
      "He took people’s money and land, and put people in prison unfairly.",
      "The lords got angry, and made him meet them in a meadow.",
      "He had to agree to a list of promises called Magna Carta.",
      "It said that even the king has to follow the rules.",
      "Four copies from long ago still exist. You can go and see them!",
      "Its ideas still help keep people’s rights safe today."
    ],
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
    "kidPictures": [
      [
        "File:Worcester Cathedral - King John - geograph.org.uk - 6651775.jpg"
      ],
      [
        "File:Tower of London viewed from the River Thames.jpg"
      ],
      [
        "File:The River Thames, Runnymede - geograph.org.uk - 169855.jpg"
      ],
      [
        "File:Magna Carta (British Library Cotton MS Augustus II.106).jpg"
      ],
      [
        "File:Great Seal of King John - Articles of the Barons (1215) - BL Add MS 4838.jpg"
      ],
      [
        "File:Magna Carta Lincoln Castle 02.jpg"
      ],
      [
        "File:Magna Carta Memorial, Runnymede - geograph.org.uk - 3764169.jpg"
      ]
    ],
    "grown": [
      "Eight hundred years ago, the kings of England had enormous power. King John, who ruled from 1199, was especially unpopular. He lost most of England’s lands in France in wars, and to pay for more wars he demanded more and more money from the barons, the powerful lords.",
      "He took people’s land and threw people in prison without a fair trial. He also quarreled with the Pope, and for a time all the church services in England were stopped.",
      "In 1215, many of the barons rebelled and captured London. King John had to agree to meet them. On June 15, 1215, they met in a meadow called Runnymede, beside the River Thames.",
      "There, the king agreed to a long list of promises, written in Latin on a large sheet of parchment. It was called the Great Charter: Magna Carta. Most of its rules were about the barons’ rights, taxes, and things like fish traps in rivers.",
      "But a few lines became very famous. One said that no free man could be arrested, imprisoned, or have his land taken, except by the lawful judgment of his equals or by the law of the land. Another said: \"To no one will we sell, to no one deny or delay right or justice.\" The most important idea was that even the king had to obey the law. Kings didn’t sign documents then: it was sealed with the king’s wax seal.",
      "King John didn’t keep his promises, and war broke out again. But he died the next year, and Magna Carta was reissued by the kings after him, and became part of English law. Four original copies from 1215 still survive, in London, Lincoln and Salisbury.",
      "Over the centuries, people fighting for their rights pointed to Magna Carta again and again. American colonists used it to argue against British taxes, and its ideas helped shape the U.S. Constitution and the Universal Declaration of Human Rights."
    ]
  },
  {
    "id": "siege-of-rochester-castle-1215",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, kings gave land to lords, and the lords promised to fight for the king.",
      "Knights fought on horseback, in armor. Boys trained for years to become knights.",
      "Lords lived in castles, with thick walls, towers, and a moat, to keep enemies out.",
      "Once, a king’s army attacked a castle with a giant stone tower.",
      "His soldiers dug a tunnel under it, and burned the fat of forty pigs inside!",
      "A whole corner of the tower fell down! You can still see where it was rebuilt.",
      "Later, cannons could knock walls down. Many castles became homes, or ruins you can explore."
    ],
    "kidPictures": [
      [
        "File:Cleric, Knight, and Workman representing the Three Classes.jpg"
      ],
      [
        "File:Jousting knight - geograph.org.uk - 2469590.jpg"
      ],
      [
        "File:Bodiam-castle-10My8-1197.jpg"
      ],
      [
        "File:Rochester Castle, Kent - geograph.org.uk - 1582414.jpg"
      ],
      [
        "File:Pig farm Vampula 1.jpg"
      ],
      [
        "File:Rochester Castle, corner turret 1.jpg"
      ],
      [
        "File:Kenilworth Castle 2016.jpg"
      ]
    ],
    "title": "Castles, Knights, and Forty Fat Pigs",
    "chapter": "Middle Ages",
    "year": 1215,
    "when": "1215",
    "sources": [
      {
        "title": "Siege of Rochester Castle",
        "url": "https://en.wikipedia.org/wiki/Siege_of_Rochester_Castle"
      },
      {
        "title": "Knight",
        "url": "https://en.wikipedia.org/wiki/Knight"
      }
    ],
    "grown": [
      "A thousand years ago in Europe, there were no police and no national armies. A king ruled the country, but he couldn’t be everywhere. So he gave land to powerful lords. In return, each lord promised to fight for the king and to bring soldiers when called. Farmers worked the land and gave the lord part of their crops, and the lord was supposed to protect them.",
      "Knights were the soldiers who fought on horseback, in armor. A boy who would become a knight started training at about seven, as a page in a lord’s castle. At about fourteen he became a squire, looking after a knight’s horse and armor. If he did well, at about twenty-one he was made a knight himself. Armor, weapons and a warhorse were so expensive that only rich families could afford them.",
      "The castle was the lord’s home, treasury and fortress. Castles were built to be very hard to get into: thick stone walls, towers to shoot from, narrow arrow slits, a moat, a drawbridge, and a heavy iron gate called a portcullis. In the middle stood the strongest part, the great tower, or keep, the last place to hold out.",
      "In 1215, King John of England broke his promises in Magna Carta, and rebel lords took over Rochester Castle in Kent, which had one of the tallest stone keeps in England, more than thirty meters high. In October, King John arrived with his army. His catapults hurled stones day and night, and his soldiers broke through the outer wall. But the great keep still stood.",
      "So John’s miners dug a tunnel under one corner of the keep, holding up the earth and stones above with wooden posts. Then the king wrote an order that still survives: send \"forty of the fattest pigs, the kind least good for eating\" to bring fire under the tower. The pig fat was packed into the tunnel and set alight.",
      "It burned so hot that the wooden posts burned away, the tunnel collapsed, and a whole corner of the mighty keep crashed down. Even then, the defenders held on behind a wall inside the keep, until they ran out of food after seven weeks. Later the corner was rebuilt as a round tower, because round towers are harder to dig under, and you can still see it today.",
      "Over the next centuries, cannons made castle walls much easier to knock down, and castles slowly became grand houses, or ruins. Many still stand, and you can climb their towers and walk on their walls."
    ]
  },
  {
    "id": "great-zimbabwe",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "In southern Africa, there is a city built of stone, with huge curving walls.",
      "The walls were built without any glue, just stones fitted together.",
      "Inside stands a tall stone tower, shaped like a cone. Nobody knows what it was for!",
      "Its people traded gold for beads and dishes from faraway China!",
      "Later, some visitors said Africans couldn’t have built it. They were wrong!",
      "Scientists proved it was built by the people who lived there.",
      "Today, the country is named after it, and its stone bird is on the flag!"
    ],
    "kidPictures": [
      [
        "File:Great-zim-aerial-looking-West.JPG"
      ],
      [
        "File:Stone Passage.jpg"
      ],
      [
        "File:Conical tower – Great Zimbabwe.jpg"
      ],
      [
        "File:Chinese jar, Southern Song dynasty, porcelain with celadon glaze, HAA.JPG"
      ],
      [
        "File:The Great Zimbabwe Hill Complex.jpg"
      ],
      [
        "File:Narrow Passage II (32671690287).jpg"
      ],
      [
        "File:Soapstone birds on pedestals.jpg"
      ]
    ],
    "title": "The City of Stone Houses",
    "chapter": "Middle Ages",
    "year": 1300,
    "when": "About 1100–1450, and 1929",
    "sources": [
      {
        "title": "Great Zimbabwe",
        "url": "https://en.wikipedia.org/wiki/Great_Zimbabwe"
      },
      {
        "title": "Zimbabwe Bird",
        "url": "https://en.wikipedia.org/wiki/Zimbabwe_Bird"
      }
    ],
    "grown": [
      "In southern Africa, on a hilltop and in the valley below, stand the ruins of a great stone city called Great Zimbabwe. In the Shona language, \"zimbabwe\" means something like \"houses of stone\". It was built between about 1100 and 1450, and at its height perhaps ten thousand or more people lived there.",
      "Its biggest building, the Great Enclosure, has a curving outer wall about 250 meters long and up to eleven meters high, as tall as a three-story house, built of hundreds of thousands of neatly cut granite blocks, fitted together without any mortar.",
      "Inside the Great Enclosure stands a mysterious solid stone tower shaped like a cone, about ten meters tall. It has no door and no rooms inside. Some think it was a symbol of power, or of a grain store.",
      "Great Zimbabwe was the capital of a kingdom that grew rich from cattle and from trading gold and ivory. Traders carried them to the coast of the Indian Ocean, and brought back glass beads, cloth, and even Chinese porcelain and Persian pottery, which archaeologists have found in the ruins.",
      "In 1871, a German explorer reached the ruins. Like many Europeans of his time, he wrongly believed that Africans could not have built something so grand, and claimed foreigners must have built it. Others repeated the story, and treasure hunters dug through the ruins, destroying a lot of evidence.",
      "Archaeologists who studied the site carefully found that everything pointed the same way. In 1929, a British archaeologist named Gertrude Caton-Thompson showed clearly that Great Zimbabwe was built in the Middle Ages by the ancestors of the Shona people who still live there. Even so, the white government that ruled the country, then called Rhodesia, pressured museums to stay vague about it for years.",
      "When the country became independent in 1980, it took its new name from the ancient city: Zimbabwe. Among the treasures found there were eight carved soapstone birds on tall pillars, which Europeans had taken away; they have since been returned. Today, the Zimbabwe Bird is on the country’s flag and money."
    ]
  },
  {
    "id": "mansa-musa-pilgrimage-to-mecca-1324",
    "title": "The Golden King of Mali",
    "chapter": "Middle Ages",
    "year": 1324,
    "when": "1324",
    "kids": [
      "Long ago, the kingdom of Mali in Africa was rich in gold.",
      "Camels carried gold north across the desert, and brought back salt, which was precious too!",
      "King Mansa Musa made a long trip across the desert, with camels carrying gold.",
      "He gave away so much gold that it became less valuable!",
      "He built a great mosque of mud in Timbuktu.",
      "Timbuktu became a city of books and learning.",
      "In 2012, librarians secretly carried thousands of the old books to safety!",
      "A map made long ago shows him on a throne, holding a gold nugget."
    ],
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
    "kidPictures": [
      [
        "File:GoldNuggetUSGOV.jpg"
      ],
      [
        "File:Tombouctou-Arrivée d'une caravane de sel (AOF).jpg"
      ],
      [
        "File:Caravan in the desert.jpg"
      ],
      [
        "File:Cairo, Minaret, Egypt.jpg"
      ],
      [
        "File:Timbuktu Mosque Sankore.jpg"
      ],
      [
        "File:Timbuktu-manuscripts-astronomy-mathematics.jpg"
      ],
      [
        "File:Ta'rikh al-Fattash Mamma Haidara Library 34122 n02.jpg"
      ],
      [
        "File:Catalan Atlas BNF Sheet 6 Mansa Musa.jpg"
      ]
    ],
    "grown": [
      "Seven hundred years ago, the Empire of Mali stretched across much of West Africa, along the great Niger River. It was one of the richest places in the world, with huge gold fields.",
      "Mali controlled the trade routes across the Sahara Desert. Camel caravans carried gold north, and brought back salt, cut in big slabs from desert mines. Salt was so precious, for keeping food and for health in the heat, that it was sometimes traded for gold.",
      "Around 1312, a new ruler took the throne: Mansa Musa. \"Mansa\" means king or emperor. He was a devout Muslim, and in 1324 he set out on the pilgrimage to Mecca, more than 6,000 kilometers away. Writers of the time described a huge caravan with thousands of people and camels carrying great loads of gold.",
      "When Mansa Musa stopped in Cairo, in Egypt, he gave away and spent so much gold that, according to a historian who visited Cairo years later, the price of gold there dropped and stayed low for more than a decade. People in Cairo were still talking about him twelve years later.",
      "On his way home, Mansa Musa brought back scholars and an architect, who built mosques, including the great Djinguereber Mosque in Timbuktu, made of mud brick and wood. It still stands, and every year people re-plaster its walls with fresh mud.",
      "Timbuktu became a famous center of learning, with libraries holding thousands of handwritten books about astronomy, mathematics, medicine and law. Families in Timbuktu kept many of these manuscripts safe for centuries.",
      "In 2012, when armed fighters took over Timbuktu and threatened the libraries, librarians smuggled hundreds of thousands of manuscripts to safety, hidden in rice sacks and metal boxes, on donkey carts and boats.",
      "News of Mansa Musa spread all the way to Europe. In 1375, a mapmaker in Majorca drew the Catalan Atlas, a beautiful map of the known world. In West Africa it shows a king on a throne, wearing a golden crown and holding up a gold nugget: Mansa Musa."
    ]
  },
  {
    "id": "joan-of-arc-1429-1431",
    "title": "Joan of Arc",
    "chapter": "Middle Ages",
    "year": 1429,
    "when": "1429",
    "kids": [
      "Long ago, France and England fought a war that lasted a hundred years.",
      "A farm girl named Joan said that voices told her to help France.",
      "To test her, the prince hid among his courtiers. She walked straight to him!",
      "Carrying a white banner, she led the soldiers to save the city of Orléans.",
      "She was hurt by an arrow, but came back to the fight!",
      "The prince was crowned King of France.",
      "Joan became one of France’s greatest heroes."
    ],
    "connectsTo": [],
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
    "kidPictures": [
      [
        "File:Battle of crecy froissart.jpg"
      ],
      [
        "File:Birthplace of Joan of Arc at Domremy-la-Puccelle, by Henry Ossawa Tanner.jpg"
      ],
      [
        "File:Jeanne d'Arc présentée à Charles VII (cropped).jpg"
      ],
      [
        "File:Lenepveu, Jeanne d'Arc au siège d'Orléans.jpg"
      ],
      [
        "File:Arrows in Cosmeston Medieval Village (4706).jpg"
      ],
      [
        "File:Ingres coronation charles vii.jpg"
      ],
      [
        "File:Paris 75001 Place des Pyramides Jeanne d'Arc equestre by Frémiet W2.jpg"
      ]
    ],
    "grown": [
      "Six hundred years ago, England and France had been fighting for almost a hundred years, a long series of wars now called the Hundred Years’ War. By 1428, English armies and their French allies held much of northern France, including Paris. The French prince, Charles, had not even been crowned. The English were besieging the city of Orléans, and if it fell, France might be lost.",
      "Joan was a farmer’s daughter from the village of Domrémy, in eastern France. She couldn’t read or write. When she was about thirteen, she said, she began to hear the voices of saints, telling her she must help drive out the English and see Charles crowned king.",
      "At about sixteen, she convinced a local commander to send her to Charles. She cut her hair short and dressed in men’s clothes for the long, dangerous journey. A story says Charles disguised himself among his courtiers to test her, but she walked straight to him. After she was questioned by churchmen, Charles gave her armor, a horse, and a place with the army going to rescue Orléans.",
      "She carried a white banner and rode at the front. The tired, discouraged French soldiers were inspired by her.",
      "During the fighting, she was hit by an arrow between her neck and shoulder. She pulled it out, and came back to the battle. In May 1429 the French broke the siege of Orléans. People called her the Maid of Orléans.",
      "More victories followed, and in July 1429, Charles was crowned King Charles VII in the great cathedral of Reims, with Joan standing nearby holding her banner. She was seventeen.",
      "The next year, she was captured and handed over to the English. They put her on trial, and in 1431, at nineteen, she was put to death. Twenty-five years later, a new trial declared her innocent. The French won the war in 1453, and Joan became one of the great heroes of France, with statues in many French towns."
    ]
  },
  {
    "id": "gutenberg-movable-type-and-jikji",
    "title": "The Printing Press",
    "chapter": "Renaissance and Discovery",
    "year": 1450,
    "when": "About 1450",
    "kids": [
      "Long ago, every book was copied by hand, one letter at a time.",
      "In China and Korea, people made little letters they could use again and again.",
      "In Germany, Johannes Gutenberg made thousands of metal letters.",
      "Each page was built from little letters, set backwards, like in a mirror!",
      "He inked them, and squeezed paper onto them with a big press.",
      "Now the same page could be printed again and again!",
      "Soon there were printing shops in hundreds of cities!",
      "Books became cheaper, and many more people learned to read."
    ],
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
    "kidPictures": [
      [
        "File:The Scribe at Work.jpg"
      ],
      [
        "File:Jikji movable type (replica), 1377 - Korean Culture Museum, Incheon Airport, Seoul, South Korea - DSC00787.JPG"
      ],
      [
        "File:Metal movable type.jpg"
      ],
      [
        "File:Type case with movable types for letterpress printing in the Gutenberg Museum, Mainz, Germany (48988492232).jpg"
      ],
      [
        "File:Prensa de Gutenberg. Réplica..png"
      ],
      [
        "File:Gutenberg Bible, New York Public Library, USA. Pic 01.jpg"
      ],
      [
        "File:Printer's workshop (18th century woodcut).jpg"
      ],
      [
        "File:Strahov knihovna Teolog 2.jpg"
      ]
    ],
    "grown": [
      "Six hundred years ago in Europe, every book was written by hand. Scribes, often monks, copied each page letter by letter with a pen. Copying a whole Bible could take a scribe more than a year, so books were rare and very expensive. Most people never owned one.",
      "People in East Asia had already found a faster way. Around 1040, a Chinese craftsman named Bi Sheng made separate little characters out of baked clay. He could arrange them to print a page, then take them apart and use them again: movable type. In Korea, printers later made movable type out of metal. The oldest surviving book printed that way, called Jikji, was printed in Korea in 1377.",
      "In the 1440s, in the German city of Mainz, a goldsmith named Johannes Gutenberg worked on the same idea in his own way. European writing uses only a couple of dozen letters, which makes movable type especially useful. Gutenberg invented a small hand mold that could quickly cast thousands of identical metal letters.",
      "Workers called typesetters picked the letters from a big tray, one by one, and lined them up backwards in a frame, word by word, so that they would print the right way round. It took a skilled typesetter a whole day to set a few pages.",
      "Gutenberg mixed a sticky, oily ink that clung to metal, and he adapted a screw press, like the ones used to squeeze grapes for wine, to press paper evenly onto the inked letters.",
      "They could print the same page again and again, hundreds of times. Around 1455, Gutenberg’s workshop finished printing about 180 copies of the Bible, with two columns of beautiful black letters on each page. It cost so much that Gutenberg lost his workshop to the man who had lent him money. But the idea spread quickly.",
      "Within fifty years there were printing shops in more than two hundred European cities, and millions of books had been printed.",
      "Books became cheaper, more people learned to read, and new ideas, maps and discoveries could spread across a whole continent in months instead of centuries. Printing with movable metal type stayed the main way of making books for more than four hundred years."
    ]
  },
  {
    "id": "fall-of-constantinople-1453",
    "title": "Ships over a Hill",
    "chapter": "Renaissance and Discovery",
    "year": 1453,
    "when": "1453",
    "kids": [
      "Constantinople was a great city with huge walls.",
      "A giant chain across the harbor kept enemy ships out.",
      "A young sultan named Mehmed came with enormous cannons.",
      "He had his ships pulled over a hill on greased logs, into this harbor!",
      "After seven weeks, his army got into the city.",
      "The city became the capital of the Ottoman Empire. Today, it’s called Istanbul.",
      "Scholars fled to Italy with old books, helping start a new time of art and science."
    ],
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
    "kidPictures": [
      [
        "File:Theodosian Walls of Constantinople, Istanbul (24053561188).jpg"
      ],
      [
        "File:Istanbul Archaeology Museums - İstanbul Arkeoloji Müzeleri - Istanbul, Turkey (10582521774).jpg"
      ],
      [
        "File:Dardanelles Gun Turkish Bronze.jpg"
      ],
      [
        "File:Golden horn view.jpg"
      ],
      [
        "File:Benjamin-Constant-The Entry of Mahomet II into Constantinople-1876.jpg"
      ],
      [
        "File:Hagia Sophia Mars 2013.jpg"
      ],
      [
        "File:Biblioteca Marciana a Venezia facciata sud.jpg"
      ]
    ],
    "grown": [
      "Constantinople, today called Istanbul, was founded by the Roman emperor Constantine in 330, on the narrow strait where Europe meets Asia. For more than a thousand years it was the capital of the Eastern Roman, or Byzantine, Empire, one of the largest and richest cities in the world. On the land side stood mighty walls: a moat, then a wall, then a taller inner wall with nearly a hundred towers.",
      "The sea protected the other sides. Its harbor, a long inlet called the Golden Horn, was closed by a giant iron chain floated across its mouth on logs. Many armies had attacked Constantinople, and almost none had broken in.",
      "By 1453, the Byzantine Empire had shrunk to little more than the city itself, surrounded by the lands of the Ottoman Turks. Their sultan, Mehmed II, was twenty-one, and determined to take the city. He hired an engineer named Orban to cast enormous bronze cannons, one so big it took sixty oxen to pull. The cannons pounded the ancient walls day after day, and the defenders repaired them every night.",
      "Mehmed’s ships couldn’t get past the chain into the Golden Horn. So his workers built a road of greased wooden logs over the hill beside the harbor, and on April 22, oxen and men hauled about seventy ships out of the water, over the hill, and down into the Golden Horn. The defenders woke up to find enemy ships inside their harbor.",
      "After a siege of about seven weeks, on May 29, 1453, the Ottoman army broke through the walls. The last Byzantine emperor died in the fighting. Mehmed rode into the city and went to the great church of Hagia Sophia, which became a mosque.",
      "Mehmed made Constantinople his capital, and it became the center of the Ottoman Empire for almost five hundred years, one of the greatest cities in the world. Today it is called Istanbul.",
      "Many Greek scholars fled to Italy, bringing ancient books of philosophy, science and poetry with them. That helped spark the Renaissance, a time of new art and learning in Europe. Historians often use 1453 to mark the end of the Middle Ages."
    ]
  },
  {
    "id": "leonardo-da-vinci-flying-machines",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Leonardo da Vinci was a painter, inventor, and scientist, all at once.",
      "He filled notebooks with drawings, and wrote backwards, like in a mirror!",
      "He watched birds for years, to learn how they fly.",
      "He drew flying machines with giant wings, like a bat’s.",
      "He even drew a spinning screw that might lift into the air, like a helicopter!",
      "His flapping machines couldn’t work: people’s arms aren’t strong enough. But he kept dreaming!",
      "He also drew a parachute, shaped like a pyramid.",
      "500 years later, a skydiver built his parachute and jumped. It worked!"
    ],
    "kidPictures": [
      [
        "File:Statue of Leonardo da Vinci (Uffizi).jpg"
      ],
      [
        "File:Vinci - Hammer 2A.jpg"
      ],
      [
        "File:Da Vinci codex du vol des oiseaux Luc Viatour.jpg"
      ],
      [
        "File:Leonardo Design for a Flying Machine, c. 1488.jpg"
      ],
      [
        "File:Aerial screw Da Vinci.jpg"
      ],
      [
        "File:Leonardo flying machine.JPG"
      ],
      [
        "File:Conical Parachute, 1470s, British Museum Add. MSS 34,113, fol. 200v.jpg"
      ],
      [
        "File:CH.VD.Bex 2007-09-02 Airshow 396 16x9-R 5120x2880 (cropped).jpg"
      ]
    ],
    "title": "Leonardo’s Flying Machines",
    "chapter": "Renaissance and Discovery",
    "year": 1490,
    "when": "About 1485–1519, and 2000",
    "sources": [
      {
        "title": "Leonardo da Vinci",
        "url": "https://en.wikipedia.org/wiki/Leonardo_da_Vinci"
      },
      {
        "title": "Codex on the Flight of Birds",
        "url": "https://en.wikipedia.org/wiki/Codex_on_the_Flight_of_Birds"
      }
    ],
    "grown": [
      "About five hundred years ago, Italy was bursting with new ideas, art and inventions, a time later called the Renaissance, \"rebirth\". One of the most curious people who ever lived was Leonardo da Vinci. He painted the Mona Lisa, but he was also an engineer, an inventor, a musician and a scientist.",
      "Leonardo carried a notebook everywhere. He wrote backwards, from right to left, so you need a mirror to read it easily; nobody is sure why, but he was left-handed, and it may have stopped the ink smudging. About seven thousand pages of his notebooks survive, full of drawings of machines, water, plants, the human body, and ideas for paintings.",
      "More than anything, Leonardo dreamed of flying. He studied birds for years, watching how they flapped, glided and balanced on the wind, and wrote a little notebook all about the flight of birds.",
      "He designed flying machines with huge wings that a person would flap with their arms and legs, a bit like a bat’s wings.",
      "He also sketched a machine with a big spiral screw of linen, which he imagined spinning up into the air, a bit like a helicopter. He wrote that if it were turned fast enough, it would screw itself up into the air.",
      "None of his flying machines were built in his lifetime, and the flapping ones could never have worked: human muscles are not strong enough to flap such big wings. But his ideas show how carefully he studied nature. Today, museums have built models from his drawings.",
      "He also drew a parachute: a pyramid of linen cloth on a wooden frame, about seven meters wide. \"If a man has a tent made of linen,\" he wrote, \"he will be able to throw himself down from any great height without suffering any injury.\"",
      "In the year 2000, a British skydiver named Adrian Nicholas built it exactly from the drawing, using only materials Leonardo could have had. Experts said it would never work. He jumped with it from a hot-air balloon, 3,000 meters up, and it floated down smoothly, a gentler ride than a modern parachute. Near the ground he cut himself free and opened a modern one, so the heavy frame wouldn’t land on him."
    ]
  },
  {
    "id": "tenochtitlan-and-cortes-1519-1521",
    "title": "The City on the Lake",
    "chapter": "Renaissance and Discovery",
    "year": 1519,
    "when": "1519",
    "kids": [
      "A legend said: build your city where an eagle sits on a cactus.",
      "The Aztecs built a great city in the middle of a lake.",
      "They grew food on floating gardens, and paddled canoes on canals.",
      "Its giant market sold corn, feathers, and cocoa beans, which were used like money!",
      "Spanish soldiers came, and were amazed by the city.",
      "After a long war, and a terrible sickness, the city fell.",
      "Mexico City was built on top. In 1978, workers digging found a giant carved stone!",
      "Today, the eagle on the cactus is on Mexico’s flag."
    ],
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
    "kidPictures": [
      [
        "File:An eagle resting on a cactus holding a snake in its beak (from the Mexican coat of arms) MET DP869589.jpg"
      ],
      [
        "File:Diego Rivera Mural of Mexican History Ceremonial Center at Tenochtitlan (9778803611).jpg"
      ],
      [
        "File:Chinampas.jpg"
      ],
      [
        "File:Diego Rivera Mural of Mexican History Great Market at Tlatelolco (9779084913).jpg"
      ],
      [
        "File:Spanish armor.jpg"
      ],
      [
        "File:Ruinas del Templo Mayor - Centro Histórico de Ciudad de México.jpg"
      ],
      [
        "File:Coyolxauhqui 4095977415 b89d64f008-2.jpg"
      ],
      [
        "File:Monumental Flag, Zocalo, Mexico 20250907 p1.jpg"
      ]
    ],
    "grown": [
      "In the 1300s, according to their legends, the Aztecs, or Mexica, were told by their god to build their city where they found an eagle perched on a cactus, eating a snake. They found it on a swampy island in Lake Texcoco, in the Valley of Mexico. There, around 1325, they founded Tenochtitlan.",
      "Over two hundred years, Tenochtitlan grew into one of the largest cities in the world, with perhaps 200,000 people. Long raised roads called causeways connected it to the shore, and an aqueduct brought fresh water from the hills. At the center stood the Great Temple, a huge stepped pyramid with two shrines on top.",
      "Canals ran through the city like streets, full of canoes. Farmers grew corn, beans and flowers on chinampas, floating gardens built up from mud and reeds in the shallow lake.",
      "In the great market of Tlatelolco, tens of thousands of people came every day to buy and sell corn, beans, peppers, turkeys, cloth, pottery, bright feathers and gold. Cocoa beans, used to make a frothy chocolate drink, were so valuable that people used them as money. The Aztecs ruled a large empire and collected tribute from many conquered peoples, who often resented them.",
      "In 1519, Spanish soldiers led by Hernán Cortés landed on the coast, with a young Indigenous woman, Malintzin, as translator. Cortés made alliances with peoples who hated Aztec rule, and marched inland. When the Spanish first saw Tenochtitlan, one of them wrote that it was like an enchanted city from a storybook. The emperor, Moctezuma II, welcomed them as guests, but the Spanish took him prisoner.",
      "Fighting broke out. Moctezuma died, and the Spanish were driven out of the city. But smallpox, a disease the Spanish had brought from Europe, swept through the city and killed huge numbers of people, who had never met it before. In 1521, Cortés returned with his allies, and after a long siege the city fell.",
      "The Spanish built Mexico City on top of the ruins, and the lake was later drained. For centuries, the old city lay hidden beneath. In 1978, electricity workers digging in the middle of Mexico City found a giant round carved stone of a moon goddess, and archaeologists uncovered the remains of the Great Temple, which you can visit today.",
      "The Aztec legend lives on: the eagle on a cactus, eating a snake, is in the middle of Mexico’s flag. And many Mexican words, like chocolate, tomato and avocado, come from the Aztecs’ language, Nahuatl, still spoken by more than a million people."
    ]
  },
  {
    "id": "inca-empire-chasquis-and-atahualpa",
    "title": "Roads in the Clouds",
    "chapter": "Renaissance and Discovery",
    "year": 1532,
    "when": "1532",
    "kids": [
      "The Incas ruled a huge empire, high in the mountains of South America.",
      "They built long stone roads, and bridges woven from grass.",
      "Runners raced along the roads to carry messages, like a relay race!",
      "People said the emperor could eat fresh fish, carried up from the sea by runners!",
      "They kept records with knots tied in colorful strings.",
      "Along the roads were storehouses full of food and cloth, for hard times.",
      "Their stone walls fit together perfectly, with no glue!",
      "High on a mountain, they built Machu Picchu."
    ],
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
    "kidPictures": [
      [
        "File:The Sacred Valley, Peru-2 (8445855270).jpg"
      ],
      [
        "File:Puente Q'eswachaka, Quehue, Cusco, Perú.jpg"
      ],
      [
        "File:A chaski, 1615.jpg"
      ],
      [
        "File:Pacific Coast Peru (147410929).jpeg"
      ],
      [
        "File:Inca Quipu.jpg"
      ],
      [
        "File:Ollantaytambo granaries Stevage.jpg"
      ],
      [
        "File:Calle Inca Roca - Cusco - Peru - dry stone wall.jpg"
      ],
      [
        "File:Machu Picchu, Perú, 2015-07-30, DD 47.JPG"
      ]
    ],
    "grown": [
      "Five hundred years ago, the Inca Empire stretched for about 4,000 kilometers along the Andes mountains of South America, through what is now Peru, Ecuador, Bolivia, Chile and Argentina. Its capital was Cusco, high in the mountains.",
      "To hold such a long, mountainous empire together, the Incas built a road network of about 40,000 kilometers. Roads were paved with stone, climbed mountains with stone staircases, and crossed deep river gorges on bridges woven from grass. One of them is still rebuilt every year by local villagers, using the old methods.",
      "The Incas had no horses or wheeled carts, so messages were carried by runners called chasquis. They waited at small stations every few kilometers. When a runner arrived, he called out his message to the next runner, who sprinted off with it. A message could travel about 240 kilometers in a day.",
      "It was said that the emperor in Cusco, high in the mountains, could eat fresh fish from the Pacific Ocean, carried up by relay runners in about two days.",
      "The Incas had no writing as we know it. Instead, they kept records with quipus: bundles of colored strings, with knots tied in different places to record numbers, like taxes, harvests and people. Special officials knew how to read them.",
      "Along the roads were thousands of storehouses full of food, cloth and weapons, ready for armies and for years of bad harvest. Some were built high on hillsides, where cool winds kept the food fresh.",
      "Inca stonemasons cut huge stones to fit together so perfectly, without any mortar, that you can’t slip a knife blade between them. Their walls have survived earthquakes that knocked down later Spanish buildings.",
      "High on a mountain ridge, they built the beautiful city of Machu Picchu. In the 1520s and 1530s, smallpox from Europe and Spanish soldiers led by Francisco Pizarro brought the empire to an end. But many Inca roads, walls and terraces are still used today, and millions of people in the Andes still speak Quechua, the Incas’ language."
    ]
  },
  {
    "id": "spanish-armada-1588",
    "title": "The Spanish Armada",
    "chapter": "Renaissance and Discovery",
    "year": 1588,
    "when": "1588",
    "kids": [
      "Long ago, the King of Spain sent a giant fleet of ships to attack England.",
      "The year before, an English captain sneaked into a Spanish harbor and burned their ships!",
      "The Spanish ships sailed in a big curved shape, like a crescent moon.",
      "The English ships were smaller and faster.",
      "A story says the English captain insisted on finishing his game of bowls first!",
      "At night, the English sent burning ships drifting toward the Spanish fleet!",
      "The wind blew the Spanish ships away, into stormy seas.",
      "Queen Elizabeth said: “The wind blew, and they were scattered.”"
    ],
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
    "kidPictures": [
      [
        "File:Invincible Armada.jpg"
      ],
      [
        "File:Cadiz aerea.jpg"
      ],
      [
        "File:The track of the Armada around Britain and Ireland RMG D3301.tiff"
      ],
      [
        "File:Spanish Galleon Firing its Cannon.jpg"
      ],
      [
        "File:Bowls&Kitty.JPG"
      ],
      [
        "File:Spanish Armada fireships.jpg"
      ],
      [
        "File:Ivan Aivazovsky - Ship in the Stormy Sea.jpg"
      ],
      [
        "File:Armada Portrait Elizabeth I Queens House.jpg"
      ]
    ],
    "grown": [
      "In the 1580s, Spain was the most powerful country in Europe, ruled by King Philip II, with an empire stretching across the Americas. England, ruled by Queen Elizabeth I, was much smaller. The two countries had become enemies, divided by religion and by English sea captains who attacked Spanish treasure ships. Philip decided to invade England.",
      "In 1587, the English captain Francis Drake sailed into the Spanish harbor of Cádiz and burned dozens of ships being prepared for the invasion. He called it \"singeing the King of Spain’s beard\". It delayed the Spanish, but only for a year.",
      "In May 1588, the Spanish Armada set out: about 130 ships carrying around 30,000 men. Their plan was to sail up the English Channel, pick up a Spanish army waiting in the Netherlands, and carry it across to England. The Armada sailed in a tight crescent-shaped formation, which was hard to attack.",
      "The English ships were smaller and faster. They kept their distance, firing their cannons, but couldn’t break the crescent.",
      "A famous story says Drake was playing a game of bowls in Plymouth when the Armada was sighted, and insisted on finishing his game before going to fight. No one knows if it’s true, but it shows how calm the English wanted to seem.",
      "The Armada anchored off the port of Calais, in France. At midnight, the English set eight old ships on fire and let the wind and tide carry them, blazing, toward the Spanish fleet. The Spanish captains cut their anchor ropes in a panic and scattered, and in the battle that followed, the English attacked the scattered ships.",
      "The wind then blew the Armada north, away from the Spanish army. To get home, it had to sail all the way around Scotland and Ireland, into fierce autumn storms. Many ships were wrecked on the rocky coasts, and only about half of the Armada made it back to Spain.",
      "Queen Elizabeth had a medal made that said, in Latin, \"God blew and they were scattered.\" The defeat of the Armada became one of the most famous events in English history, and showed that Spain could be beaten at sea."
    ]
  },
  {
    "id": "taj-mahal",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago in India, an emperor named Shah Jahan loved his wife, Mumtaz, very much.",
      "When she died, he decided to build her the most beautiful tomb ever.",
      "Thousands of workers built it of white marble. Elephants helped carry the stones!",
      "Its walls are decorated with flowers made of colored stones.",
      "Its towers lean out a tiny bit, so they’d fall away from the tomb!",
      "It changes color: pink in the morning, white at noon, gold in the evening.",
      "When he was old, Shah Jahan could only see it from a window far away.",
      "Today, the Taj Mahal is one of the most famous buildings in the world!"
    ],
    "kidPictures": [
      [
        "File:Emperor Shah Jahan, 1628.jpg"
      ],
      [
        "File:Taj Mahal at dawn.jpg"
      ],
      [
        "File:Indian elephant in Kaziranga National Park March 2025 by Tisha Mukherjee 04.jpg"
      ],
      [
        "File:A pietra dura panel from the Taj Mahal (6125141438).jpg"
      ],
      [
        "File:One of the four minarets of Taj Mahal.jpg"
      ],
      [
        "File:Taj Mahal Sunset.jpg"
      ],
      [
        "File:Agra Fort - View of rear side of Khas Mahal and Musamman Burj.jpg"
      ],
      [
        "File:El Taj Mahal-Agra India0028.JPG"
      ]
    ],
    "title": "The Taj Mahal",
    "chapter": "Renaissance and Discovery",
    "year": 1632,
    "when": "1632–1653",
    "sources": [
      {
        "title": "Taj Mahal",
        "url": "https://en.wikipedia.org/wiki/Taj_Mahal"
      },
      {
        "title": "Shah Jahan",
        "url": "https://en.wikipedia.org/wiki/Shah_Jahan"
      }
    ],
    "grown": [
      "In the 1600s, much of India was ruled by the Mughal emperors, who were enormously rich and loved beautiful buildings, gardens and art. Emperor Shah Jahan was married to Mumtaz Mahal, and they were said to be inseparable. She traveled everywhere with him, even on military campaigns, and he trusted her advice.",
      "In 1631, while traveling with the emperor, Mumtaz Mahal fell ill and died. Shah Jahan was overcome with grief; court historians wrote that his hair turned gray. He decided to build her a tomb more beautiful than anything the world had ever seen, in the city of Agra, beside the Yamuna River.",
      "About twenty thousand workers came from all over India and beyond: stonecutters, masons, carvers and calligraphers. Gleaming white marble was brought from quarries more than 300 kilometers away. According to tradition, more than a thousand elephants helped carry the materials.",
      "Its white marble walls are decorated with flowers made of colored precious stones, cut and set into the marble so perfectly that you can’t feel the joins, and verses written in beautiful black lettering. Everything is perfectly balanced, the same on the left as on the right.",
      "The tomb sits on a raised platform with four tall towers, called minarets, at the corners. They were built to lean very slightly outward, so that if an earthquake ever toppled them, they would fall away from the tomb. The main tomb took about ten years to finish, and the whole complex, with gardens, gateways and a mosque, more than twenty.",
      "The marble changes color with the light: pinkish at dawn, dazzling white at noon, golden in the evening, and silvery by moonlight. In front stretches a garden with a long pool that reflects the whole building.",
      "Later in his life, Shah Jahan’s son Aurangzeb took the throne and kept his father under guard in Agra Fort, up the river. From his rooms, Shah Jahan could see the Taj Mahal in the distance. When he died, he was buried beside Mumtaz Mahal inside the tomb.",
      "Today, millions of people visit the Taj Mahal every year, and it is one of the most famous buildings on Earth."
    ]
  },
  {
    "id": "american-independence-and-statue-of-liberty",
    "title": "The Statue of Liberty’s Story",
    "chapter": "Age of Revolutions",
    "year": 1776,
    "when": "1776–1886",
    "kids": [
      "Long ago, America was made of colonies ruled by Britain.",
      "In 1776, they declared: we want to be free and rule ourselves!",
      "France helped them win their independence.",
      "To celebrate their friendship, France built a giant statue.",
      "Inside, an iron skeleton holds it up. The man who built the Eiffel Tower designed it!",
      "It was taken apart, and shipped across the ocean in 214 boxes!",
      "More than 120,000 people, even children, sent coins to build its base!",
      "The Statue of Liberty still welcomes people to America."
    ],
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
    "kidPictures": [
      [
        "File:Boston Tea Party Currier colored.jpg"
      ],
      [
        "File:John Trumbull - The Declaration of Independence, July 4, 1776 - 1832.3 - Yale University Art Gallery.jpg"
      ],
      [
        "File:Surrender of Lord Cornwallis.jpg"
      ],
      [
        "File:Head of the Statue of Liberty on display in a park in Paris.jpg"
      ],
      [
        "File:Interior view, looking upward inside the Statue of Liberty, New York, New York LCCN2011631559.tif"
      ],
      [
        "File:(View of the workshop, with models of the Statue of Liberty - (3110144440).jpg"
      ],
      [
        "File:Statue of Liberty frontal 2.jpg"
      ],
      [
        "File:Statue of Liberty, NY.jpg"
      ]
    ],
    "grown": [
      "In the 1700s, thirteen British colonies stretched along the east coast of North America. Many colonists grew angry that the British government in London taxed them, though they had no representatives in Parliament. \"No taxation without representation!\" they said. In 1773, in Boston, protesters dumped chests of British tea into the harbor, an event called the Boston Tea Party.",
      "Fighting broke out in 1775. On July 4, 1776, leaders of the colonies approved the Declaration of Independence, written mostly by Thomas Jefferson. It said that \"all men are created equal\" with rights to \"Life, Liberty and the pursuit of Happiness\". At the time, those words did not apply to enslaved people, women or Native Americans; it took many more years of struggle to extend them.",
      "The war was long and hard. The Americans, led by George Washington, got crucial help from France: money, weapons, soldiers and a navy. In 1781, at Yorktown, American and French forces trapped a British army and forced it to surrender. In 1783, Britain recognized American independence.",
      "A century later, a French scholar suggested that France should give the United States a gift, to celebrate their friendship and the hundredth birthday of American independence. A sculptor, Frédéric Auguste Bartholdi, designed a gigantic statue of a woman representing Liberty, holding up a torch, with a tablet inscribed July 4, 1776. At her feet lies a broken chain. Her head was shown in Paris before the statue was finished.",
      "The statue was made of thin copper sheets, hammered over wooden molds, only about as thick as two coins. Inside, an iron skeleton designed by Gustave Eiffel, who later built the Eiffel Tower, holds it up and lets it sway a little in the wind.",
      "It was built in Paris, where it towered over the rooftops. Then it was taken apart into 350 pieces, packed into 214 crates, and shipped to New York.",
      "Americans had to pay for the giant stone pedestal. When money ran out, a newspaper publisher, Joseph Pulitzer, promised to print the name of every person who gave, however little. More than 120,000 people sent money, many just a few cents, including children who sent their pocket money.",
      "The Statue of Liberty was unveiled in 1886. It was shiny copper-colored at first, but over about thirty years it turned green, as copper does in the air. For millions of immigrants arriving by ship, it was the first thing they saw of America. A poem on its base calls it the \"Mother of Exiles\", welcoming people who long to be free."
    ]
  },
  {
    "id": "french-revolution-1789-to-napoleon",
    "title": "Storming the Bastille",
    "chapter": "Age of Revolutions",
    "year": 1789,
    "when": "1789",
    "kids": [
      "Long ago, the king and queen of France lived in a giant palace.",
      "But many people were poor and hungry, and bread cost too much.",
      "In 1789, the people of Paris captured a prison called the Bastille.",
      "Then they took it apart, stone by stone!",
      "They said: all people are born free and equal!",
      "France became a country with no king.",
      "Today, July 14 is France’s big holiday, with fireworks!"
    ],
    "connectsTo": [
      "priestley-lavoisier-and-oxygen",
      "napoleon-march-to-moscow-1812",
      "american-independence-and-statue-of-liberty",
      "haitian-revolution-1791-1804"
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
    "kidPictures": [
      [
        "File:Chateau Versailles Galerie des Glaces.jpg"
      ],
      [
        "File:Brot 001 2016 07 03.jpg"
      ],
      [
        "File:Prise de la Bastille IMG 2250.jpg"
      ],
      [
        "File:Carnavalet - Modèle réduit de la Bastille 03.jpg"
      ],
      [
        "File:Declaration of the Rights of Man and of the Citizen in 1789 cropped header.jpg"
      ],
      [
        "File:La Liberté guidant le peuple - Eugène Delacroix - Musée du Louvre Peintures RF 129 - après restauration 2024.jpg"
      ],
      [
        "File:Eiffel Tower fireworks on Bastille Day 2017 (36303814541).jpg"
      ]
    ],
    "grown": [
      "In 1789, France was ruled by King Louis XVI and Queen Marie Antoinette, who lived in great luxury at the palace of Versailles, with its famous Hall of Mirrors. French society was divided into three groups: the clergy, the nobles, and everyone else. The first two paid almost no taxes. Ordinary people paid most of them.",
      "The government was nearly bankrupt, partly from paying for wars. Bad harvests made bread, the main food for poor families, very expensive; it could cost most of a worker’s pay. People were hungry and angry. The king called a great meeting to fix the money problems, and the representatives of ordinary people declared themselves the National Assembly, and swore not to go home until France had a constitution.",
      "In Paris, people feared the king would use soldiers to shut down the Assembly. On July 14, 1789, a crowd went to the Bastille, an old fortress used as a royal prison, looking for gunpowder. After hours of fighting, they captured it. There were only seven prisoners inside, but the Bastille was a symbol of the king’s power.",
      "Workers soon tore the Bastille down, stone by stone. Some of its stones were carved into little models of the fortress and sent around France as souvenirs. Today, there is a big square in Paris where it stood.",
      "That August, the Assembly abolished the special privileges of the nobles and published the Declaration of the Rights of Man and of the Citizen, which said that \"men are born and remain free and equal in rights\". The motto of the Revolution was \"Liberty, Equality, Fraternity\", meaning brotherhood.",
      "The years that followed were full of turmoil. In 1792 France became a republic, and the king and queen were put to death. A period called the Terror followed, when many people were executed. In 1799, a young general named Napoleon Bonaparte took power, and in 1804 he crowned himself Emperor.",
      "The Revolution was violent and chaotic, but its ideas, that people have rights and that a government gets its power from the people, spread around the world. The metric system came from it too. Today, July 14, Bastille Day, is France’s national holiday, celebrated with parades and fireworks."
    ]
  },
  {
    "id": "samuel-slater-mill",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, people spun thread by hand, one thread at a time.",
      "In England, inventors built machines that spun many threads at once.",
      "Big buildings full of machines, called mills, were powered by water wheels.",
      "England kept the machines secret. Nobody was allowed to take drawings away.",
      "A young man named Samuel Slater memorized every part, and sailed to America!",
      "He built the machines again from memory. Soon factories were everywhere!",
      "His first workers were children. Later, laws said children should go to school instead."
    ],
    "kidPictures": [
      [
        "File:Interior with Italian woman at the spinning wheel (1840s), by Egron Lundgren.jpg"
      ],
      [
        "File:18C (late) Arkwright Water Frame (replica).jpg"
      ],
      [
        "File:Cromford 1771 mill.jpg"
      ],
      [
        "File:Belper mill.jpg"
      ],
      [
        "File:Vilhelm Arnesen - Et møde. København og Majestic - 1926.png"
      ],
      [
        "File:Slater and Wilkinson Mills - exterior & water power systems.jpg"
      ],
      [
        "File:Pawtucket slater mill.jpg"
      ]
    ],
    "title": "The Machines in His Head",
    "chapter": "Age of Revolutions",
    "year": 1790,
    "when": "1789–1793",
    "sources": [
      {
        "title": "Samuel Slater",
        "url": "https://en.wikipedia.org/wiki/Samuel_Slater"
      },
      {
        "title": "Industrial Revolution",
        "url": "https://en.wikipedia.org/wiki/Industrial_Revolution"
      },
      {
        "title": "Slater Mill",
        "url": "https://en.wikipedia.org/wiki/Slater_Mill"
      }
    ],
    "grown": [
      "For thousands of years, people made thread by spinning wool or cotton by hand, with a spindle or a spinning wheel, one thread at a time, usually at home. Then cloth was woven on hand looms. It was slow work, and clothes were precious.",
      "In the 1700s in England, inventors built machines that could spin many threads at once. Richard Arkwright’s \"water frame\", driven by a water wheel turning in a river, could spin strong cotton thread, dozens of threads at a time, all day long.",
      "He built big buildings full of these machines, called mills, beside fast rivers, and workers came to tend them. This was the beginning of the Industrial Revolution: making things with machines, in factories.",
      "Britain wanted to keep these inventions to itself. It was against the law to take drawings or models of the machines out of the country, and skilled mill workers weren’t allowed to leave to work abroad.",
      "Samuel Slater was an English farm boy who, at fourteen, became an apprentice to a partner of Arkwright’s. For years he learned everything about building and running the machines. In 1789, at twenty-one, he slipped away, said to be disguised as a farm worker, and sailed to America. He carried no drawings, only what he had memorized.",
      "In Rhode Island, a merchant named Moses Brown had been trying to build spinning machines, and failing. Working from memory, with a local carpenter and blacksmiths, Slater rebuilt Arkwright’s machines, and in 1790 they began spinning cotton by water power. In England, people called him \"Slater the Traitor\". In America, a president called him the \"Father of American Manufactures\". Factories spread quickly, and cloth became cheap.",
      "But factory work was hard, and Slater’s first workers were mostly children, aged seven to twelve, working long hours. Over the next century, people fought for laws to keep young children out of factories and send them to school instead. Slater’s mill still stands beside the river, as a museum."
    ]
  },
  {
    "id": "haitian-revolution-1791-1804",
    "title": "Haiti Wins Its Freedom",
    "chapter": "Age of Revolutions",
    "year": 1791,
    "when": "1791",
    "kids": [
      "Long ago, on an island in the Caribbean, many people were forced to work as slaves.",
      "In 1791, they rose up to win their freedom.",
      "Their great leader was Toussaint Louverture.",
      "He was captured. He said: the tree of freedom has deep roots. It will grow back!",
      "They fought on, and won.",
      "In 1804, Haiti became a free country!",
      "Every New Year’s Day, Haitians eat pumpkin soup to celebrate."
    ],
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
      "Citadelle Laferrière"
    ],
    "kidPictures": [
      [
        "File:Backcountry Haiti Mountain (36836040).jpeg"
      ],
      [
        "File:Officier de la Révolution haïtienne.jpg"
      ],
      [
        "File:Général Toussaint Louverture.jpg"
      ],
      [
        "File:Roots of big old tree.jpg"
      ],
      [
        "File:Citadelle Laferrière Aerial View.jpg"
      ],
      [
        "File:Flag of Haiti (WFB 2013).gif"
      ],
      [
        "File:Soup joumou.jpg"
      ]
    ],
    "grown": [
      "In the 1700s, the French colony of Saint-Domingue, on the western part of the Caribbean island of Hispaniola, was one of the richest places in the world. Its plantations grew a huge share of the world’s sugar and coffee. That wealth came from the work of about half a million enslaved Africans, forced to work under terrible conditions.",
      "News of the French Revolution, and its words about liberty and equality, reached the island. In August 1791, enslaved people in the north of the colony met secretly, and launched an enormous uprising. It was the beginning of the only successful revolution by enslaved people in history.",
      "Its greatest leader was Toussaint Louverture. He had been born enslaved, had learned to read, and had gained his freedom before the revolution. He turned out to be a brilliant general and politician. Spain and Britain both invaded the island, and Toussaint outmaneuvered them all. In 1794 France abolished slavery, and Toussaint became governor of the colony.",
      "But in 1802, Napoleon, who now ruled France, sent a large army to take back control and bring back slavery. Toussaint was tricked into a meeting, arrested, and shipped to a cold prison in France, where he died. As he was taken away, he is said to have warned that they had cut down only the trunk of the tree of liberty, and that it would grow back from its many, deep roots.",
      "He was right. His former general, Jean-Jacques Dessalines, led the fight on. Yellow fever devastated the French army, and in November 1803 the revolutionaries won the decisive battle.",
      "On January 1, 1804, Dessalines declared independence. The new nation took the island’s original Taíno name: Haiti, \"land of mountains\". It was the first country in the world created by people who had freed themselves from slavery, and the second independent country in the Americas.",
      "Haiti paid a heavy price: in 1825 France forced it to pay a huge sum to be recognized, a debt that burdened the country for more than a century. But the revolution inspired enslaved people everywhere. Every January 1, Haitians celebrate by eating a pumpkin soup called soup joumou, a dish once forbidden to enslaved people."
    ]
  },
  {
    "id": "napoleon-march-to-moscow-1812",
    "title": "Napoleon’s Winter in Russia",
    "chapter": "Age of Revolutions",
    "year": 1812,
    "when": "1812",
    "kids": [
      "Long ago, an emperor of France named Napoleon ruled much of Europe.",
      "Russia’s emperor wouldn’t do what Napoleon wanted. So Napoleon decided to invade.",
      "He marched in with the biggest army Europe had ever seen, and expected to win fast.",
      "But the Russians kept moving back, deeper into their huge country.",
      "As they went, they burned the crops, so the French army couldn’t find food.",
      "Near Moscow, the armies fought a huge battle. Nobody really won.",
      "Napoleon marched into Moscow. But it was empty, and fires burned much of it.",
      "He waited for Russia’s emperor to give up. He never did.",
      "Then winter came early. The army marched home through the snow, with no food.",
      "At an icy river, brave engineers stood in freezing water to build bridges.",
      "Only a few of his soldiers made it home. Napoleon’s power began to crumble.",
      "Today, orchestras play the 1812 Overture, with real cannons going BOOM!"
    ],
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
    "kidPictures": [
      [
        "File:David - Napoleon crossing the Alps - Malmaison1.jpg"
      ],
      [
        "File:Aleksander Ludwik Molinari - Portrait of Tsar Alexander I - MP 2358 MNW - National Museum in Warsaw.jpg"
      ],
      [
        "File:Crossing the Neman in Russia 1812 by Clark.jpg"
      ],
      [
        "File:Forest road Slavne 2017 BW G9.jpg"
      ],
      [
        "File:Louis Émile Benassit--Burning Village--Franco-Prussian War.webp"
      ],
      [
        "File:Battle of Borodino 1812.png"
      ],
      [
        "File:Napoleon in burning Moscow - Adam Albrecht (1841) 2.jpg"
      ],
      [
        "File:Alekseev Kremlin palace-1800.jpg"
      ],
      [
        "File:Alfred Wierusz-Kowalski 1849-1916 Zima – Odwrót Napoleona spod Moskwy.jpg"
      ],
      [
        "File:Crossing the Berezina River on 17 (29) November 1812, (by Peter von Hess).jpg"
      ],
      [
        "File:Russia. Moscow Region. Winter pine wood, lake Kratovskoe area.JPG"
      ],
      [
        "File:2007-1812-Overture-181 (2266929331).jpg"
      ]
    ],
    "grown": [
      "By 1812, Napoleon Bonaparte, the Emperor of France, controlled most of Europe. He had won so many battles that people thought he couldn’t be beaten. This famous painting shows him crossing the Alps on a rearing horse; in fact he crossed on a mule.",
      "The Russian emperor, Tsar Alexander I, refused to stop trading with Britain, Napoleon’s great enemy. So Napoleon decided to invade Russia.",
      "In June 1812, he crossed the Neman River with the biggest army Europe had ever seen, more than 400,000 men from France and many other countries, with horses, cannons and thousands of wagons. He expected a short war, and to win it with one big battle in a few weeks.",
      "Instead, the Russian armies retreated, deeper and deeper into their huge country, along endless roads through forests and plains.",
      "As they went, they and the local people burned crops and villages, so Napoleon’s army couldn’t find food. It was a scorching summer, and many soldiers fell sick or ran out of supplies long before they met the enemy.",
      "In September, the two armies finally fought a terrible battle at Borodino, near Moscow. Neither side truly won, but the Russian army retreated again.",
      "Napoleon marched into Moscow, expecting the Tsar to ask for peace. Instead, the city was almost empty, and fires broke out and burned much of it.",
      "Napoleon waited in the Kremlin, the Tsar’s palace in Moscow, for five weeks, sending messages. The Tsar never answered.",
      "In October, with winter coming and no food, Napoleon gave the order to march home. The Russian winter came early and was bitterly cold. Russian soldiers and Cossack horsemen attacked the long columns. Horses died, wagons and cannons were left behind, and soldiers struggled through the snow without warm clothes or food.",
      "In late November, the army reached the icy Berezina River. Engineers stood up to their shoulders in freezing water for hours to build two bridges, so the army could cross. Many of them died of the cold.",
      "Of the huge army that marched into Russia, only a small part came back. It was the beginning of the end for Napoleon. Two years later, the countries of Europe joined together and defeated him.",
      "The Russian composer Tchaikovsky later wrote the 1812 Overture to remember the victory, with church bells and real cannon blasts in the music. Orchestras still play it, often outdoors with real cannons or fireworks."
    ]
  },
  {
    "id": "harriet-tubman-lincoln-and-end-of-slavery",
    "title": "The Underground Railroad",
    "chapter": "Age of Revolutions",
    "year": 1849,
    "when": "1849–1865",
    "kids": [
      "Harriet Tubman was born a slave, but she dreamed of being free.",
      "One night, she escaped, following the North Star.",
      "She came back again and again to lead others to freedom.",
      "Secret helpers hid them along the way, on the “Underground Railroad.”",
      "She left on Saturday nights, so “wanted” posters couldn’t come out until Monday!",
      "She never lost a single person!",
      "In the war, she helped lead a raid on boats that freed more than 700 people!",
      "Later, slavery ended in America."
    ],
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
      "Underground Railroad"
    ],
    "kidPictures": [
      [
        "File:Great marsh 1.JPG"
      ],
      [
        "File:Polaris (α UMi - 1 UMi).jpg"
      ],
      [
        "File:Statue of Harriet Tubman Ypsilanti Michigan.JPG"
      ],
      [
        "File:Levi Coffin House, front and southern side.jpg"
      ],
      [
        "File:Frosty moonlit winter night at RAF forest - Igors Jefimovs - Panoramio.jpg"
      ],
      [
        "File:Harriet Tubman Civil War Woodcut.jpg"
      ],
      [
        "File:Combahee4opt.jpg"
      ],
      [
        "File:Emancipation Proclamation, 01-01-1863 (Page 5 of 5) (3695345254).jpg"
      ]
    ],
    "grown": [
      "Harriet Tubman was born into slavery in Maryland around 1822, with the name Araminta Ross. As a girl, she was hired out to work for other families, and was often treated cruelly. When she was a teenager, an overseer threw a heavy weight at someone else and hit her in the head. For the rest of her life she had sudden sleeping spells.",
      "In 1849, afraid she would be sold away from her family, she escaped. She traveled at night, about 145 kilometers, following the North Star, to Pennsylvania, where slavery was not allowed. \"When I found I had crossed that line,\" she later said, \"I looked at my hands to see if I was the same person. There was such a glory over everything.\"",
      "She could have stayed safe. Instead, she went back, again and again, about thirteen times, to lead family members and others to freedom. People called her \"Moses\", after the prophet who led his people out of slavery.",
      "She was part of the Underground Railroad, a secret network of people, Black and white, who helped those escaping slavery. It wasn’t a real railroad. \"Stations\" were safe houses, \"conductors\" were guides, and \"passengers\" were the people escaping.",
      "She used clever tricks. She traveled in winter, when nights were long. She left on Saturday nights, because notices about runaways couldn’t be printed in newspapers until Monday. She used songs as secret signals.",
      "Tubman led about seventy people to freedom, and was never caught. She later said, \"I never ran my train off the track, and I never lost a passenger.\"",
      "During the Civil War, Tubman worked for the Union army as a cook, nurse, scout and spy. In 1863, she helped lead a raid by boat up the Combahee River in South Carolina, which freed more than 700 enslaved people. She was the first woman to lead an armed raid in the war.",
      "In 1863, President Abraham Lincoln’s Emancipation Proclamation declared enslaved people in the rebelling states free, and in 1865, after the war, the Thirteenth Amendment ended slavery throughout the United States. Harriet Tubman spent the rest of her long life caring for elderly people and working for women’s right to vote."
    ]
  },
  {
    "id": "new-zealand-women-vote-1893",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "Long ago, in almost every country, women weren’t allowed to vote.",
      "In New Zealand, Kate Sheppard said: that’s not fair!",
      "Women went door to door, asking people to sign a letter to Parliament.",
      "They glued the pages together. It was as long as two and a half football fields!",
      "Supporters wore white flowers called camellias.",
      "In 1893, New Zealand women became the first to vote in their whole country!"
    ],
    "kidPictures": [
      [
        "File:Wooden ballot box - Smithsonian.jpg"
      ],
      [
        "File:Kate Sheppard Memorial. FZ200 (14409824662).jpg"
      ],
      [
        "File:Countryside Kaikoura, New Zealand.JPG"
      ],
      [
        "File:The 1893 Women's Suffrage Petition (16734429368) (cropped).jpg"
      ],
      [
        "File:Camellia × williamsii 'Jury's Yellow'. 31-03-2020 (d.j.b.) 02.jpg"
      ],
      [
        "File:New Zealand House of Representatives debating chamber.jpg"
      ]
    ],
    "title": "The Longest Letter",
    "chapter": "Age of Revolutions",
    "year": 1893,
    "when": "1893",
    "sources": [
      {
        "title": "Women's suffrage in New Zealand",
        "url": "https://en.wikipedia.org/wiki/Women's_suffrage_in_New_Zealand"
      },
      {
        "title": "Kate Sheppard",
        "url": "https://en.wikipedia.org/wiki/Kate_Sheppard"
      }
    ],
    "grown": [
      "In the 1800s, in almost every country in the world, women were not allowed to vote. Only men could choose the leaders who made the laws, even the laws about women and children. Many people said that politics was not for women.",
      "In New Zealand, a group of women decided to change that. Their leader was Kate Sheppard, who had moved there from Britain as a young woman. She wrote articles, gave speeches, and traveled the country, arguing that women were citizens too, and that \"all that separates, whether of race, class, creed, or sex, is inhuman, and must be overcome.\"",
      "Because women couldn’t vote, they had another way to show what they wanted: a petition, a letter to Parliament signed by as many people as possible. In 1891 and 1892, they sent petitions, and lawmakers voted against them. So in 1893 they tried again, bigger, going door to door all across the country, from cities to remote farms.",
      "Sheets of paper were glued together end to end, until the petition held nearly 24,000 signatures and was about 270 meters long. It was rolled up around a broomstick. When it was presented to Parliament, a lawmaker unrolled it down the middle of the room, and it bumped against the far wall.",
      "Supporters wore white camellia flowers in their buttonholes, and opponents wore red ones. Some supporters gave white camellias to the lawmakers who voted for them.",
      "On September 19, 1893, the law was signed: New Zealand became the first self-governing country in the world where all women could vote in national elections, including Māori women. Ten weeks later, about two out of three women voted. Other countries followed, slowly: Australia in 1902, and Britain and the United States in the following decades, after long campaigns. Kate Sheppard’s face is on New Zealand’s ten-dollar note, and the great petition is kept in the National Library in Wellington."
    ]
  },
  {
    "id": "how-first-world-war-began-1914",
    "title": "How a Wrong Turn Started a War",
    "chapter": "The Modern World",
    "year": 1914,
    "when": "1914",
    "kids": [
      "In 1914, the big countries of Europe were rivals, with big armies.",
      "A prince from Austria visited the city of Sarajevo.",
      "His driver took a wrong turn, and stopped in the wrong place.",
      "A young man there attacked him, and the prince died.",
      "Then country after country joined in a war, like falling dominoes.",
      "People thought it would end by Christmas. It lasted more than four years.",
      "Today, people wear red poppies to remember the soldiers."
    ],
    "connectsTo": [
      "christmas-truce-1914"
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
      "Latin Bridge"
    ],
    "kidPictures": [
      [
        "File:Triplice Aliança e Entente.png"
      ],
      [
        "File:Latin Bridge 2023.jpg"
      ],
      [
        "File:Franz Ferdinand Gräf + Stift Car.jpg"
      ],
      [
        "File:Sarajevo - Latinska ćuprija (49094942983).jpg"
      ],
      [
        "File:Dominoes falling.jpg"
      ],
      [
        "File:Camomille sauvage (Matricaria chamomilla), coquelicots (Papaver rhoeas) au bord d'un champ d'orge (Hordeum vulgare).jpg"
      ],
      [
        "File:A vintage Canadian Vetcraft Remembrance Poppy.jpg"
      ]
    ],
    "grown": [
      "In 1914, Europe was crowded with rival empires: Germany, Austria-Hungary, Russia, France and Britain. They were building bigger and bigger armies and navies, and had made promises, called alliances, to defend each other. Some people said Europe was like a room full of gunpowder, waiting for a spark.",
      "Austria-Hungary was a big empire made of many peoples, and some, like many Serbs living in Bosnia, wanted to be free of it. A small secret group of young Bosnian Serbs planned to kill the heir to Austria-Hungary’s throne, Archduke Franz Ferdinand, when he visited Sarajevo, the capital of Bosnia, on June 28, 1914.",
      "That morning, as the Archduke and his wife Sophie rode through the city in an open car, one plotter threw a bomb, but it bounced off and exploded behind them. Later, the Archduke decided to visit the people hurt by the bomb in hospital. But nobody told his driver about the change of plan. The driver turned into the wrong street, was told to stop and back up, and the car stalled.",
      "It stopped right in front of a café where another plotter, a nineteen-year-old named Gavrilo Princip, happened to be standing. He stepped forward and fired his pistol. The Archduke and Sophie were both killed.",
      "Austria-Hungary blamed Serbia, and in July declared war on it. Then the alliances pulled in country after country, like dominoes falling: Russia came to defend Serbia; Germany came to support Austria-Hungary and declared war on Russia and France; when German armies marched through Belgium, Britain joined in. Within about five weeks, most of Europe was at war.",
      "Many people thought it would be over by Christmas. Instead, it lasted more than four years and spread around the world. It was called the Great War, and later the First World War. Millions of soldiers and civilians died, and empires collapsed. Historians still debate why it happened: the wrong turn was the spark, but the gunpowder had been piling up for years.",
      "In the fields of Flanders, where many soldiers fought, red poppies grew on the churned-up ground. Today, in Britain, Canada, Australia and other countries, people wear red poppies in November to remember the soldiers who died in that war and in others."
    ]
  },
  {
    "id": "christmas-truce-1914",
    "title": "The Christmas Truce",
    "chapter": "The Modern World",
    "year": 1914,
    "when": "1914",
    "kids": [
      "During a war, soldiers lived in muddy ditches called trenches.",
      "On Christmas Eve, they heard the other side singing carols.",
      "In the morning, soldiers climbed out and shook hands.",
      "They swapped chocolate, cake, and buttons.",
      "Some even kicked a ball around together!",
      "For one day, there was peace."
    ],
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
    "kidPictures": [
      [
        "File:Yorkshire Trench & Dug-Out J5.jpg"
      ],
      [
        "File:Candle on Christmas tree 7.jpg"
      ],
      [
        "File:1914-es karácsonyi fegyverszünet.jpg"
      ],
      [
        "File:Princess Mary Christmas 1914 Gift Box (2952822474).jpg"
      ],
      [
        "File:Football match between Gais and AIK, 1934-352106037606.jpg"
      ],
      [
        "File:Christmas Truce 1914 Memorial.jpg"
      ]
    ],
    "grown": [
      "By December 1914, the First World War had been going on for five months. In Belgium and France, the armies had dug long lines of trenches facing each other, sometimes less than a hundred meters apart. Between them was \"no man’s land\", a strip of mud, barbed wire and shell holes. The soldiers lived in cold, wet, muddy trenches, and it was dangerous even to raise your head.",
      "On Christmas Eve, along parts of the front, something unexpected happened. British soldiers saw small Christmas trees with candles appearing along the tops of the German trenches. They heard German soldiers singing carols, like \"Stille Nacht\", \"Silent Night\". The British sang carols back, and soldiers called out greetings across no man’s land.",
      "On Christmas morning, in some places, soldiers climbed out of their trenches, carefully, without weapons, and walked out to meet each other. They shook hands and wished each other a happy Christmas.",
      "They swapped small presents: chocolate, cake, buttons and badges from their uniforms, and tobacco. British soldiers had each been sent a brass gift box from Princess Mary. They showed each other photographs of their families, and found they had a lot in common. Some had worked in each other’s countries before the war. Soldiers from both sides helped bury their fallen comrades, and some held religious services together.",
      "Several soldiers wrote in letters home that they had played football with the enemy in no man’s land, kicking around a ball, or even a tin can, on the frozen ground. Historians think there were a few friendly kickabouts, but not real matches.",
      "The truce wasn’t everywhere, and it lasted a day, or in a few places several days. Then the officers ordered the soldiers back to the war, and generals made sure it didn’t happen again. But it is remembered as a moment when people on opposite sides of a terrible war saw each other as human beings. A memorial in Belgium has a football on top."
    ]
  },
  {
    "id": "gandhis-salt-march-1930",
    "title": "The March to the Sea for Salt",
    "chapter": "The Modern World",
    "year": 1930,
    "when": "1930",
    "kids": [
      "Long ago, India was ruled by Britain.",
      "Everyone needs salt, but Indians weren’t allowed to make their own.",
      "Mahatma Gandhi walked all the way to the sea, to protest peacefully.",
      "Thousands of people joined him on the way.",
      "At the beach, he picked up a lump of salt. That broke the unfair law!",
      "All over India, people made their own salt from seawater. Many were sent to jail.",
      "Years later, in 1947, India became free.",
      "His peaceful protest inspired people all over the world."
    ],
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
    "kidPictures": [
      [
        "File:Map of India, 1930.jpg"
      ],
      [
        "File:Marakkanam Salt Pans.JPG"
      ],
      [
        "File:Dandi March headed by Mahatma Gandhi at International Dolls Museum, Delhi.jpg"
      ],
      [
        "File:Sculpture of Dandi March.jpg"
      ],
      [
        "File:Dandi Beach.jpg"
      ],
      [
        "File:Salinas del Carmen 01.jpg"
      ],
      [
        "File:INDIAN FLAG at RED FORT.JPG"
      ],
      [
        "File:Charkha (spinning wheel)1.jpg"
      ]
    ],
    "grown": [
      "In 1930, India was ruled by Britain, as part of the British Empire. Many Indians wanted their country to be free. Their most famous leader was Mohandas Gandhi, called Mahatma, \"great soul\". Gandhi believed in fighting injustice without violence: by refusing to obey unfair laws, peacefully, and accepting the punishment.",
      "Everyone needs salt, especially in India’s hot climate. But British law said Indians couldn’t make or sell their own salt; they had to buy it, and pay a tax on it, even the poorest people. Salt could be collected for free from the sea, but doing so was against the law.",
      "Gandhi chose this law to break, because it affected everyone, rich and poor, Hindu and Muslim. On March 12, 1930, he set out with 78 followers to walk to the sea at the village of Dandi, about 390 kilometers away. He was sixty years old, and walked with a bamboo staff.",
      "Every day, they walked through villages, and Gandhi spoke to the crowds. Newspapers around the world followed the march, and more and more people joined, until the line stretched for kilometers.",
      "On April 6, after 24 days, Gandhi reached the beach at Dandi. Early in the morning he waded into the sea, then bent down and scooped up a lump of salty mud from the shore. By doing that, he broke the law. \"With this,\" he said, \"I am shaking the foundations of the British Empire.\"",
      "All over India, people followed his example, making salt from seawater in pans and selling it. The British arrested tens of thousands of people, including Gandhi himself. Peaceful protesters were beaten by police, and did not fight back, and reports of it shocked people around the world.",
      "The Salt March didn’t win independence right away. That came in 1947, after many more years of struggle, when India became a free country.",
      "The Salt March showed the world the power of peaceful protest. Gandhi spun his own cloth on a spinning wheel every day, to show that Indians could make what they needed. His ideas inspired many others, including Martin Luther King Jr. in America and Nelson Mandela in South Africa."
    ]
  },
  {
    "id": "evacuation-of-dunkirk-1940",
    "title": "The Little Ships of Dunkirk",
    "chapter": "The Modern World",
    "year": 1940,
    "when": "1940",
    "kids": [
      "In a war, many soldiers were trapped on a beach in France.",
      "The rescue was planned from secret tunnels inside the white cliffs of England.",
      "Big ships couldn’t get close to the shallow beach.",
      "So hundreds of little boats came to help.",
      "Fishing boats, ferries, and sailboats crossed the sea.",
      "They carried the soldiers home to England, again and again.",
      "Some of the little ships still sail today!"
    ],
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
    "kidPictures": [
      [
        "File:Beach and casino, Malo-les Bains, France-LCCN2001698438.jpg"
      ],
      [
        "File:Dover Castle, secret wartime tunnels - geograph.org.uk - 2137840.jpg"
      ],
      [
        "File:East Mole Dunkirk.jpg"
      ],
      [
        "File:Mimosa - Dunkirk Little Ships - Ramsgate May 2025 (116).jpg"
      ],
      [
        "File:Paddle Steamer Medway Queen, Gillingham - geograph.org.uk - 7773386.jpg"
      ],
      [
        "File:Dover White Cliffs 1.jpg"
      ],
      [
        "File:SB Pudge 5006.jpg"
      ]
    ],
    "grown": [
      "In May 1940, early in the Second World War, German armies swept through Belgium and France with astonishing speed. They cut off hundreds of thousands of British, French and Belgian soldiers, pushing them back to the coast of northern France, to the port of Dunkirk and its long sandy beaches. The soldiers were trapped with their backs to the sea.",
      "Britain’s leaders feared they might rescue only a small part of the army. The Royal Navy began a rescue, called Operation Dynamo, organized by Admiral Bertram Ramsay from tunnels deep inside the white cliffs of Dover, across the Channel.",
      "There was a problem: the beaches were long and shallow, so big navy ships couldn’t get close to shore. Soldiers waded out into the water up to their shoulders, or waited in long lines on a narrow pier, called the Mole, where bigger ships could tie up.",
      "So the call went out for small boats. Hundreds of them came from England: fishing boats, ferries, pleasure cruisers, lifeboats, yachts, even old paddle steamers, many crewed by their owners and volunteers. They became known as the \"little ships\".",
      "They crossed the Channel, ferried soldiers from the beaches out to the bigger ships, or carried them all the way back to England themselves. Planes flew overhead, and it was very dangerous.",
      "For nine days, from May 26 to June 4, the boats went back and forth. The navy had hoped to rescue about 45,000 men. Instead, more than 338,000 soldiers were brought safely to England, including many French soldiers. French troops fighting to hold back the Germans made it possible. People spoke of the \"Dunkirk spirit\", of ordinary people pulling together in a crisis.",
      "Some of the little ships still sail today, cared for by their owners, and every few years they cross the Channel together to Dunkirk to remember."
    ]
  },
  {
    "id": "navajo-code-talkers-wwii",
    "title": "The Code No One Could Break",
    "chapter": "The Modern World",
    "year": 1942,
    "when": "1942",
    "kids": [
      "In a big war, soldiers sent secret messages by radio.",
      "The enemy was always listening, and trying to break the code.",
      "Navajo soldiers made a code from their own language.",
      "A submarine was an “iron fish.” A tank was a “turtle”!",
      "Nobody could ever break their code.",
      "As children, many had been punished at school for speaking Navajo. Now it helped win!",
      "Today, the code talkers are honored as heroes."
    ],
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
    "kidPictures": [
      [
        "File:SCR-300 battery-powered FM voice receiver transmitter, Motorola, 1940 - National Electronics Museum - DSC00176.JPG"
      ],
      [
        "File:SCR-300 and PRC-6 compared.jpg"
      ],
      [
        "File:Monument Valley 2.jpg"
      ],
      [
        "File:Tortoise portrait.JPG"
      ],
      [
        "File:Navajo Code Talkers Statue.jpg"
      ],
      [
        "File:Navajo hogan.jpg"
      ],
      [
        "File:2000 Navajo Code Talkers Congressional Gold Medal.jpg"
      ]
    ],
    "grown": [
      "During the Second World War, American forces fought Japan across the islands of the Pacific Ocean. Soldiers needed to send orders quickly by radio.",
      "But the enemy was listening. Codes could take a long time to put into code and out again, and could sometimes be broken.",
      "A man who had grown up on the Navajo reservation had an idea. The Navajo language, spoken by the Diné people of the American Southwest, was very complicated, had no written alphabet at the time, and was spoken by very few people outside the Navajo Nation. In 1942, the U.S. Marines recruited the first twenty-nine young Navajo men, and together they invented a code based on their language.",
      "Navajo had no words for many military things, so they used words from nature. A fighter plane was a \"hummingbird\"; a bomber was a \"buzzard\"; a submarine was an \"iron fish\"; a tank was a \"turtle\". For spelling out names, each English letter had several Navajo words: A could be \"ant\" or \"apple\". The code talkers memorized everything; nothing was written down on the battlefield.",
      "It was fast and accurate, and about four hundred Navajo served as code talkers. At the Battle of Iwo Jima in 1945, six code talkers sent more than eight hundred messages without a single error. The enemy never broke the code.",
      "When they were children, many of the code talkers had been sent to boarding schools where they were punished for speaking Navajo. The very language they had been told to forget helped their country. After the war, they were sworn to keep the code secret, and for more than twenty years couldn’t tell even their families what they had done.",
      "The code was finally made public in 1968. In 2001, the original twenty-nine code talkers were awarded the Congressional Gold Medal, one of America’s highest honors. Today, August 14 is National Navajo Code Talkers Day."
    ]
  },
  {
    "id": "rescue-of-danish-jews-1943",
    "title": "The Boats to Sweden",
    "chapter": "The Modern World",
    "year": 1943,
    "when": "1943",
    "kids": [
      "In a war long ago, Jewish families in Denmark were in danger.",
      "A secret warning came: hide, quickly!",
      "Neighbors hid them in their homes, churches, and hospitals.",
      "At night, fishermen took them across the sea to Sweden.",
      "Sweden welcomed them, and they were safe.",
      "Almost all of them were saved by their neighbors.",
      "When they came home, many found their neighbors had looked after their homes and pets."
    ],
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
    "kidPictures": [
      [
        "File:2018 - Nyhavn on sunset.jpg"
      ],
      [
        "File:THE GREAT SYNAGOGUE,COPENHAGEN, DENMARK.jpg"
      ],
      [
        "File:Holbøl (Aabenraa), the village church and the bell tower.jpg"
      ],
      [
        "File:Night Fishing Boat Departing - Tanzania.jpg"
      ],
      [
        "File:Helsingborg, Inre hamnen.jpg"
      ],
      [
        "File:Danish Rescue Boat (USHMM).jpg"
      ],
      [
        "File:Nyboder, Copenhagen.JPG"
      ]
    ],
    "grown": [
      "In April 1940, during the Second World War, Germany invaded Denmark. Nazi Germany persecuted Jewish people across Europe. But for a while, Denmark’s leaders refused to pass laws against Denmark’s Jews, about 7,800 people. They said Danish Jews were Danish citizens like everyone else. In 1943, the Germans took direct control, and secretly planned to arrest all the Jews in Denmark on the night of the Jewish New Year, when families would be at home together.",
      "But a German official, a diplomat named Georg Ferdinand Duckwitz, couldn’t accept it. He secretly told Danish politicians about the plan. They warned the Jewish community, and the rabbi of Copenhagen’s synagogue told the people at the morning service: go home, warn everyone you know, and hide.",
      "Then, all over Denmark, ordinary people helped. Neighbors, friends and strangers hid Jewish families in their homes, in churches, in hospitals and in summer cottages. Doctors checked Jewish people into hospitals under false names. Taxi drivers, students and fishermen helped them get to the coast. Many who helped risked being arrested themselves.",
      "Just across a narrow strait of sea lay Sweden, which wasn’t in the war. Over about three weeks, fishermen and other boat owners carried people across at night, hidden under nets, in holds, or behind piles of fish. Some crossings took less than an hour.",
      "Sweden announced it would welcome them, and gave them homes and work. When the Germans came to make their arrests, they found very few people at home.",
      "More than 7,000 people escaped to safety in Sweden, almost all of Denmark’s Jews. Some of the boats are kept in museums today. The rescue is remembered as one of the bravest examples of a whole people choosing to protect their neighbors.",
      "When the war ended in 1945, most came home. Many found that their neighbors had looked after their homes, pets and belongings while they were away, and even watered their plants."
    ]
  },
  {
    "id": "d-day-weather-forecast-and-inflatable-army-1944",
    "title": "The Weather and the Rubber Tanks",
    "chapter": "The Modern World",
    "year": 1944,
    "when": "1944",
    "kids": [
      "In a big war, an army planned to cross the sea to France.",
      "They needed to keep it a secret: where would they land?",
      "So they made a fake army, with blow-up rubber tanks!",
      "The tanks were so light that four soldiers could lift one!",
      "A weather scientist warned: a big storm is coming!",
      "He found a short break in the storm, just right for crossing.",
      "They landed in France, and the fake army fooled the enemy."
    ],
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
      "Ghost Army",
      "Operation Fortitude"
    ],
    "kidPictures": [
      [
        "File:EnglishChannel.jpg"
      ],
      [
        "File:Southwick house D day map room 2019-9-11.jpg"
      ],
      [
        "File:Ghost Army dummy tank, International Spy Museum.jpg"
      ],
      [
        "File:Inflatable tank, Laxfield High Street - geograph.org.uk - 1089473.jpg"
      ],
      [
        "File:Storm clouds above the sea 2.jpg"
      ],
      [
        "File:Normandy 2013 (9211976763).jpg"
      ],
      [
        "File:Plan d'eau (Colleville-sur-Mer).jpg"
      ]
    ],
    "grown": [
      "In 1944, during the Second World War, the Allies, including Britain, the United States and Canada, planned to cross the English Channel and land a huge army on the beaches of Normandy, in France, to begin freeing Europe from Nazi Germany. It would be the biggest invasion from the sea in history.",
      "Everything depended on surprise. The Germans knew an invasion was coming, but not where. The shortest crossing was to Calais, and the Allies wanted the Germans to believe they would land there.",
      "So they invented an entire fake army, in southeast England, right across from Calais. It had a real, famous general in charge, but it was mostly made of fake radio messages, fake camps, and inflatable rubber tanks, trucks and planes that looked real from the air. Double agents, spies whom the Germans thought were working for them, sent false reports too.",
      "Artists and designers in a special unit, nicknamed the Ghost Army, made many of the tricks. The decoy tanks were so light that a few soldiers could pick one up. A story is told of two passers-by who were astonished to see four soldiers carrying a tank.",
      "The landing also needed the right weather: a calm sea, a bright moon, and a low tide at dawn. Only a few days in early June would do. The invasion was set for June 5. But a Scottish weather scientist, James Stagg, predicted a storm, and the commander, General Dwight Eisenhower, postponed it. The storm came, just as Stagg had said.",
      "Then Stagg brought surprising news: a short gap in the bad weather was coming on June 6. German forecasters, with fewer weather reports from the Atlantic, thought the storm would last for days, and some German commanders even went away. Eisenhower thought hard, and said, \"OK, let’s go.\"",
      "On June 6, 1944, D-Day, the Allies landed on five beaches in Normandy. The fighting was very hard, and many soldiers lost their lives. But the landings succeeded, partly because the Germans, still fooled by the fake army, kept many troops waiting near Calais for weeks. Less than a year later, the war in Europe was over."
    ]
  },
  {
    "id": "berlin-airlift-1948-1949",
    "title": "Feeding a City by Air",
    "chapter": "The Modern World",
    "year": 1948,
    "when": "1948",
    "kids": [
      "After a big war, the city of Berlin was cut off. No trucks could get in.",
      "How would two million people get food?",
      "Airplanes flew in, day and night, carrying food and coal!",
      "A plane landed about every minute!",
      "Berliners built a whole new airport in just three months, partly by hand!",
      "One pilot dropped candy to children on tiny parachutes.",
      "After almost a year, the city was open again!"
    ],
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
    "kidPictures": [
      [
        "File:Brandenburger Tor nachts.jpg"
      ],
      [
        "File:Bild-LuftkorridoreBerlin1989.jpg"
      ],
      [
        "File:Douglas C-54E Skymaster during Berlin Airlift c1948.jpg"
      ],
      [
        "File:C-54 landing at Tempelhof.jpg"
      ],
      [
        "File:RAF C-47s at Berlin-Tegel 1948.jpg"
      ],
      [
        "File:C-54 dropping candy during Berlin Airlift c1949.jpg"
      ],
      [
        "File:Berlin Airlift Memorial - geograph.org.uk - 847867.jpg"
      ]
    ],
    "grown": [
      "After the Second World War ended in 1945, defeated Germany was divided into four zones, run by the United States, Britain, France and the Soviet Union. The capital, Berlin, lay deep inside the Soviet zone, but it was divided in four too. West Berlin, run by the three Western countries, was like an island. In June 1948, the Soviet Union blocked every road, railway and canal into it.",
      "More than two million people lived in West Berlin, and the city needed food and coal brought in every day. The Soviets hoped the Western countries would give up the city.",
      "But there were three air corridors, routes through the sky agreed in writing. So the Western allies decided to do something nobody thought possible: to supply an entire city by air. Planes flew in day and night, in every kind of weather, carrying flour, milk powder, dried potatoes, medicine and, most of all, coal.",
      "At the busiest times, a plane landed in West Berlin about every minute, and Berliners worked to unload them in minutes. On one day in April 1949, nearly 1,400 flights brought in about 13,000 tons of supplies.",
      "The airports were too small. So Berliners, many of them women, built a whole new airport, Tegel, in about three months, much of it by hand, using rubble from bombed buildings for the runway.",
      "An American pilot, Gail Halvorsen, saw children watching the planes from behind the airport fence. He promised to drop them sweets, wiggling his plane’s wings so they would know it was him. He tied candy to little parachutes made from handkerchiefs. Other pilots joined in, and people sent sweets from all over America. Children called the planes \"raisin bombers\".",
      "In May 1949, after almost a year, the Soviet Union lifted the blockade. The airlift had carried more than two million tons of supplies in about 278,000 flights. Former enemies had become friends. A memorial at Tempelhof airport, with three arms reaching to the sky, remembers the three air corridors."
    ]
  },
  {
    "id": "montgomery-bus-boycott-1955-1956",
    "title": "The Bus Boycott",
    "chapter": "The Modern World",
    "year": 1955,
    "when": "1955",
    "kids": [
      "Long ago, in some places, laws made Black people sit at the back of the bus.",
      "Rosa Parks was told to give her bus seat to a white man. She said no.",
      "That night, a teacher and her students printed notes: don’t ride the bus Monday!",
      "People decided to stop riding the buses until the rules were fair.",
      "They walked to work, and shared rides, for more than a year!",
      "A young minister named Martin Luther King Jr. helped lead them.",
      "The highest court in the country said: those bus rules are against the law!",
      "They won! Now everyone can sit anywhere on the bus."
    ],
    "connectsTo": [
      "harriet-tubman-lincoln-and-end-of-slavery",
      "gandhis-salt-march-1930"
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
    "kidPictures": [
      [
        "File:Rosa Parks Bus - The Henry Ford Museum (53624306174).jpg"
      ],
      [
        "File:Rosa Parks seat on bus.png"
      ],
      [
        "File:Mimeograph, 1918.png"
      ],
      [
        "File:1955 Montgomery Bus Boycott 37c USA stamp.gif"
      ],
      [
        "File:People walking by Old Tombstone City Hall.jpg"
      ],
      [
        "File:Dexter Avenue King Memorial Baptist Church.jpg"
      ],
      [
        "File:US Supreme Court - corrected.jpg"
      ],
      [
        "File:Exhibit at Henry Ford Museum about Rosa Parks bus.jpg"
      ]
    ],
    "grown": [
      "In the 1950s, in many Southern states of the United States, laws kept Black and white people apart. This was called segregation. In Montgomery, Alabama, Black passengers had to sit at the back of the city buses. If the white seats filled up, they could be ordered to give up their seats and stand.",
      "On December 1, 1955, Rosa Parks, a 42-year-old seamstress, was riding the bus home from work. When the white section filled up, the driver ordered her to give up her seat. She stayed seated. \"People always say that I didn’t give up my seat because I was tired,\" she later wrote, \"but that isn’t true... No, the only tired I was, was tired of giving in.\" She was arrested.",
      "Rosa Parks was a respected member of the community and had worked for years for civil rights. Leaders in Montgomery decided this was the moment to act. Jo Ann Robinson, a college teacher, and her students stayed up all night printing tens of thousands of leaflets asking Black people not to ride the buses on Monday, December 5, the day of Parks’s trial.",
      "Almost no Black passengers rode the buses that day. That evening, at a packed church, the community decided to continue the boycott until they were treated fairly.",
      "The boycott lasted 381 days. People walked to work, sometimes many miles, in rain and cold. They organized car pools with hundreds of cars. One elderly woman, asked if she was tired from walking, reportedly said, \"My feet is tired, but my soul is at rest.\"",
      "They chose a 26-year-old minister named Martin Luther King Jr. to lead them. He spoke about the power of peaceful protest. The boycott leaders faced arrests and threats, and Dr. King’s house was bombed, but they kept to peaceful protest.",
      "Meanwhile, a lawyer, Fred Gray, took the case of four other women who had been mistreated on the buses to court. In November 1956, the United States Supreme Court ruled that segregation on buses was against the Constitution.",
      "On December 21, 1956, Black passengers in Montgomery boarded the buses and sat wherever they liked. The boycott helped start the civil rights movement, which won new laws protecting equal rights in the 1960s. The bus Rosa Parks rode is now in a museum, and you can sit in her seat."
    ]
  },
  {
    "id": "cuban-missile-crisis-arkhipov-1962",
    "title": "The War That Didn’t Happen",
    "chapter": "The Modern World",
    "year": 1962,
    "when": "1962",
    "kids": [
      "Long ago, two big countries were rivals, and had very dangerous weapons.",
      "In 1962, a spy plane spotted missiles on the island of Cuba.",
      "Navy ships surrounded Cuba. Everyone was scared.",
      "Deep under the sea, a submarine was in trouble.",
      "One officer, Vasili Arkhipov, said “No,” and the submarine came up to the surface.",
      "The leaders talked, and the danger passed.",
      "Afterwards, they set up a special line, so leaders could talk fast in an emergency."
    ],
    "connectsTo": [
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
    "kidPictures": [
      [
        "File:Cold War Map (1974).png"
      ],
      [
        "File:5th Reconnaissance Squadron - U-2 Osan.jpg"
      ],
      [
        "File:A US Navy destroyer anchored at Monaco c1960.jpg"
      ],
      [
        "File:A port bow view of a Soviet-built Cuban Foxtrot class patrol submarine underway.jpg"
      ],
      [
        "File:Soviet b-59 submarine.jpg"
      ],
      [
        "File:Jimmy Carter Library and Museum 99.JPG"
      ],
      [
        "File:Hotlineroom.jpg"
      ]
    ],
    "grown": [
      "After the Second World War, the United States and the Soviet Union became rivals in what was called the Cold War. Both built nuclear weapons, so powerful that a war between them could destroy whole countries.",
      "In October 1962, American spy planes flying high over Cuba took photographs showing that the Soviet Union was secretly building bases for nuclear missiles there, just 150 kilometers from Florida.",
      "President John F. Kennedy announced that the U.S. Navy would form a ring of ships around Cuba, to stop more missiles from arriving. For thirteen days, the world held its breath. People everywhere were afraid that a nuclear war might start.",
      "One of the closest calls happened underwater, out of sight. Four Soviet submarines had been sent toward Cuba. One of them, B-59, carried a torpedo with a nuclear warhead. Deep underwater, the crew couldn’t hear news from home. Their air conditioning had broken; it was over 45 degrees Celsius inside, and the sailors were exhausted. When American ships dropped small practice charges to tell the submarine to come up, the crew thought they were being attacked.",
      "The captain thought the war might already have started, and wanted to fire the nuclear torpedo. Firing it needed the agreement of the officers on board, including Vasili Arkhipov, the commander of the whole group of submarines. Arkhipov said no. He calmed the captain down and persuaded him to bring the submarine to the surface and wait for orders.",
      "The next day, the Soviet leader, Nikita Khrushchev, agreed to remove the missiles from Cuba, and in secret the United States agreed to remove some of its own missiles from Turkey. The crisis was over.",
      "Afterwards, the two countries set up a direct line between their capitals, the \"hotline\", so their leaders could send messages quickly in an emergency. Arkhipov’s calm \"no\" was kept secret for decades. Today, he is remembered as a man who may have helped save the world."
    ]
  },
  {
    "id": "fall-of-the-berlin-wall-1989",
    "title": "The Night the Wall Opened",
    "chapter": "The Modern World",
    "year": 1989,
    "when": "1989",
    "kids": [
      "Long ago, a wall was built right through the city of Berlin.",
      "People on one side couldn’t visit their families on the other side.",
      "Some escaped in clever ways: tunnels, hidden in cars, even in a homemade balloon!",
      "Many people marched peacefully, carrying candles.",
      "One night in 1989, by mistake, an official said: the gates are open!",
      "Crowds poured through, and climbed on the wall to celebrate!",
      "People chipped off pieces of the wall, to keep!",
      "Germany became one country again."
    ],
    "connectsTo": [
      "berlin-airlift-1948-1949"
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
    "kidPictures": [
      [
        "File:Berlinermauer.jpg"
      ],
      [
        "File:09 Brandenburg 1 Grenzwachturm Bergfelde.JPG"
      ],
      [
        "File:Fluchttunnel57.jpg"
      ],
      [
        "File:Bundesarchiv Bild 183-1989-1023-022, Leipzig, Montagsdemonstration.jpg"
      ],
      [
        "File:Bornholmerstraße Grenzübergang 1984.jpg"
      ],
      [
        "File:West and East Germans at the Brandenburg Gate in 1989.jpg"
      ],
      [
        "File:Berlin Wall fragment, Berlin, Germany, 1961.jpg"
      ],
      [
        "File:East side gallery, Berlin Wall (Ank Kumar, Infosys Limited ) 07.jpg"
      ]
    ],
    "grown": [
      "After the Second World War, Germany was split in two: West Germany, a democracy allied with the United States, and East Germany, a communist country controlled by the Soviet Union. The city of Berlin was split too. Millions of East Germans escaped to the West. So on the night of August 13, 1961, East German soldiers strung barbed wire across the middle of Berlin, and soon built a concrete wall.",
      "Families and friends were separated overnight; some people couldn’t even go to work across the street. Over the years the wall became two walls with a \"death strip\" between them, with watchtowers, searchlights and guards.",
      "Some people still tried to escape: by digging tunnels under it, hiding in specially built cars, swinging over on cables, and, in 1979, two families floated over the border in a homemade hot-air balloon sewn from curtains and sheets. Some lost their lives trying.",
      "By 1989, things were changing. The Soviet leader, Mikhail Gorbachev, had begun reforms, and in Poland and Hungary people were winning more freedom. In East Germany, hundreds of thousands of people marched peacefully through the streets, carrying candles and chanting, \"We are the people!\"",
      "On the evening of November 9, 1989, an East German official held a press conference on television. He read out new rules allowing East Germans to travel abroad. A reporter asked: when do they start? He hadn’t been told. He shuffled through his papers and said: \"As far as I know... immediately, without delay.\" It was a mistake: the rules were meant to start the next day.",
      "But people had heard it on TV. Thousands rushed to the checkpoints, shouting \"Open the gate!\" The guards had no orders. At one crossing, the officer in charge finally decided to open the gate rather than use force. Crowds poured through. East and West Berliners hugged, cried and celebrated, and people climbed on top of the wall at the Brandenburg Gate and danced.",
      "In the following days, people chipped pieces off the wall with hammers and chisels to keep as souvenirs. They were nicknamed \"wall woodpeckers\". Pieces of the Berlin Wall now stand in museums and parks all over the world.",
      "Less than a year later, on October 3, 1990, East and West Germany became one country again. A long stretch of the wall still stands in Berlin, covered in paintings by artists from around the world, as a reminder."
    ]
  },
  {
    "id": "south-africa-1994-election",
    "title": "Everyone Votes in South Africa",
    "chapter": "The Modern World",
    "year": 1994,
    "when": "1994",
    "kids": [
      "Long ago, in South Africa, unfair laws kept people apart by the color of their skin.",
      "Most people weren’t allowed to vote.",
      "Nelson Mandela fought against it, and was put in prison for 27 years.",
      "People all over the world said: free Nelson Mandela!",
      "In 1994, everyone could vote for the first time. The lines were very long!",
      "Mandela became president, and South Africa became the Rainbow Nation.",
      "When South Africa won a rugby cup, Mandela wore the team’s shirt, to bring everyone together."
    ],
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
    "kidPictures": [
      [
        "File:Apartheid-signs-trainstation.jpg"
      ],
      [
        "File:Soweto township.jpg"
      ],
      [
        "File:Nelson Mandela's prison cell, Robben Island, South Africa.jpg"
      ],
      [
        "File:Late Nelson Mandela Statue, Pretoria South Africa Redux.png"
      ],
      [
        "File:2014 Elections-002.jpg"
      ],
      [
        "File:Flag of South Africa (WFB 2013).gif"
      ],
      [
        "File:Springboks jersey 2019 Rugby World Cup Japan.jpg"
      ]
    ],
    "grown": [
      "For most of the twentieth century, South Africa was run by a white minority government. From 1948, it enforced a system called apartheid, \"apartness\". Laws divided people into racial groups and kept them separate. Even beaches and park benches were marked \"whites only\".",
      "Black South Africans, the large majority of the country, could not vote in national elections, were forced to live in certain areas, and were given worse schools, hospitals and jobs.",
      "Many people fought against apartheid. One of them was Nelson Mandela, a lawyer and leader of the African National Congress. In 1964, he was sentenced to life in prison. He spent eighteen of his twenty-seven years in prison on Robben Island, off Cape Town, in a tiny cell, breaking rocks in a quarry. He refused offers of freedom that came with conditions.",
      "Over the years, resistance grew inside South Africa, including protests by schoolchildren in Soweto in 1976. Around the world, people pressured the government: many countries stopped trading with South Africa, its teams were banned from the Olympics, and concerts and campaigns called \"Free Nelson Mandela!\" In 1990, the new president, F. W. de Klerk, released him and began talks to end apartheid.",
      "On April 27, 1994, South Africa held its first election in which everyone could vote, whatever their race. Millions of people voted for the first time in their lives. Lines stretched for kilometers, and people waited for hours in the sun, many dressed in their best clothes. Elderly people who had waited their whole lives to vote stood beside young people.",
      "On May 10, 1994, Nelson Mandela became South Africa’s first Black president. He worked for reconciliation, bringing people together rather than seeking revenge. April 27 is now Freedom Day, and South Africans often call their country the \"Rainbow Nation\".",
      "In 1995, South Africa hosted and won the Rugby World Cup. The team, the Springboks, had been a symbol of white South Africa. Mandela walked onto the field wearing the team’s green jersey to present the trophy, and the mostly white crowd began chanting his name. It became a symbol of a country coming together."
    ]
  },
  {
    "id": "malala-yousafzai-right-to-education",
    "title": "The Girl Who Spoke Up for School",
    "chapter": "The Modern World",
    "year": 2012,
    "when": "2012",
    "kids": [
      "Malala lived in a beautiful valley in Pakistan, and loved going to school.",
      "Then some people said that girls weren’t allowed to go to school.",
      "She wrote a diary under a secret name, telling the world what was happening.",
      "Malala spoke up: every girl should be able to learn!",
      "Some people tried to stop her, and she was badly hurt. But she got better.",
      "She gave a speech: “One child, one teacher, one book, one pen can change the world.”",
      "She won the Nobel Peace Prize, and helps girls everywhere go to school."
    ],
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
    "kidPictures": [
      [
        "File:Swat River in Kalam, Honeymoon Hotel in Swat Valley, Pakistan.jpg"
      ],
      [
        "File:Empty classroom 2020.jpg"
      ],
      [
        "File:Anna Green Winslow's diary entry in handwriting.png"
      ],
      [
        "File:Notebook with pen, August, 2019.jpg"
      ],
      [
        "File:Queen Elizabeth Hospital Birmingham.jpg"
      ],
      [
        "File:United Nations General Assembly Hall (3).jpg"
      ],
      [
        "File:Nobel Peace Prize of Jimmy Carter.jpg"
      ]
    ],
    "grown": [
      "Malala Yousafzai was born in 1997 in the Swat Valley, a beautiful region of mountains, rivers and orchards in northern Pakistan. Her father ran a school, and Malala loved learning. She was often top of her class.",
      "In 2007, a group of armed extremists called the Taliban began taking control of the Swat Valley. They said girls should not go to school, and they destroyed many girls’ schools. In January 2009, they ordered all girls’ schools in the area to close.",
      "Malala was eleven. She began writing a diary for the BBC’s website, under a false name, Gul Makai, describing what life was like and how much she wanted to go to school. People around the world read it.",
      "She also began speaking out in public, on television and in newspapers, saying that every girl has the right to an education. She became well known in Pakistan, and in 2011 she won a national youth peace prize.",
      "Her courage made her a target. In October 2012, when she was fifteen, a gunman stopped her school bus and shot her. She was badly injured, and was flown to a hospital in Birmingham, in England. People all around the world sent cards and prayed for her, and she recovered.",
      "On her sixteenth birthday, in July 2013, she gave a speech at the United Nations in New York. \"One child, one teacher, one book and one pen can change the world,\" she said. She and her father started a charity, the Malala Fund, which helps girls around the world go to school.",
      "In 2014, at seventeen, Malala was awarded the Nobel Peace Prize, the youngest person ever to receive it. She went on to study at Oxford University. Today she continues to speak up for the millions of girls around the world who still can’t go to school."
    ]
  },
  {
    "id": "the-alphabet-phoenician-to-roman",
    "title": "Where Our Letters Come From",
    "chapter": "Everyday Things",
    "year": -1000,
    "when": "About 1000 BC",
    "kids": [
      "Long ago, writing used hundreds of little pictures.",
      "Only a few people, called scribes, learned to read them.",
      "Then people had a clever idea: one sign for each sound!",
      "Phoenician sailors carried their letters across the sea.",
      "The Greeks added letters for vowels, like a and o.",
      "The Romans gave us the capital letters we use today.",
      "The letter A was once an ox’s head, upside down!"
    ],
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
      "Alphabet",
      "Proto-Sinaitic script"
    ],
    "kidPictures": [
      [
        "File:Hieroglyphs from the tomb of Seti I.jpg"
      ],
      [
        "File:The seated scribe-E 3023-IMG 4267-gradient-contrast.jpg"
      ],
      [
        "File:Proto-sinaitic-phoenician-latin-alphabet.jpg"
      ],
      [
        "File:Haifa-maritime-museum-Phoenician-merchant-ship-1.jpg"
      ],
      [
        "File:Greek inscription on a stone slab, Roman Age, AM Apeiranthos, 176949.jpg"
      ],
      [
        "File:Trajan (2959610060).jpg"
      ],
      [
        "File:Ox head in Baths of Diocletian.JPG"
      ]
    ],
    "grown": [
      "The first writing, in Mesopotamia and Egypt more than five thousand years ago, used hundreds of different signs. Some stood for whole words, some for syllables. Egyptian hieroglyphs included pictures of birds, eyes, feet and snakes.",
      "Learning all those signs took years, so only a few people, called scribes, could read and write. Scribes were important people: they kept records, counted taxes and wrote letters for kings.",
      "Almost four thousand years ago, workers in the deserts of Sinai and Egypt, who spoke a language related to Hebrew, had a clever idea. They borrowed a few Egyptian pictures and used each one for just the first sound of its name in their own language. A picture of an ox’s head, \"alep\", stood for the sound at the start of \"alep\". A picture of a house, \"bet\", stood for \"b\". With only a couple of dozen signs, you could write any word you could say. This was the first alphabet.",
      "The Phoenicians, a people of sailors and traders living on the coast of what is now Lebanon, used an alphabet of 22 letters, all for consonant sounds, by about 1000 BC. As they sailed around the Mediterranean, buying and selling, their alphabet spread.",
      "The Greeks borrowed it, and made an important change: they used some letters for vowel sounds, like a, e and o. The first two Greek letters, alpha and beta, gave us the word \"alphabet\".",
      "The Greek alphabet was passed to the Etruscans in Italy, and from them to the Romans, who shaped the letters into the capital letters we still use. Roman stonecutters carved them beautifully on monuments, like Trajan’s Column in Rome. Small letters came later, in the Middle Ages, to write faster.",
      "You can still see the old pictures hiding in our letters. Turn a capital A upside down and you can see the ox’s head with its two horns. O was an eye. M came from waves of water. B was a house. Today, the Latin alphabet, the one in this book, is used by billions of people, and it is a great-great-grandchild of those workers’ pictures in the desert."
    ]
  },
  {
    "id": "money-coins-and-paper-currency",
    "title": "The First Coins",
    "chapter": "Everyday Things",
    "year": -600,
    "when": "About 600 BC",
    "kids": [
      "Long ago, people traded things: fish for bread, or shells for beads.",
      "Some people used shells as money!",
      "In Lydia, kings made the first coins, stamped with a lion.",
      "Soon, people everywhere used coins.",
      "In China, coins had square holes, so you could string them together!",
      "In China, people started using paper money.",
      "Money works because everyone agrees to trust it."
    ],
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
      "Electrum",
      "Lydia"
    ],
    "kidPictures": [
      [
        "File:Great Fish market - Jan Brueghel (I).jpg"
      ],
      [
        "File:Cowrie shell.jpg"
      ],
      [
        "File:Lydian stater with lion facing bull.jpg"
      ],
      [
        "File:A collection of Ancient Greek silver coins.jpg"
      ],
      [
        "File:Chinese cash coins a.jpg"
      ],
      [
        "File:Yuan dynasty banknote with its printing plate 1287.jpg"
      ],
      [
        "File:Euro coins and banknotes (cropped).jpg"
      ]
    ],
    "grown": [
      "Long ago, people traded things directly. If you had fish and wanted bread, you had to find a baker who wanted fish. That is called barter. It works, but it’s awkward: what if the baker doesn’t want fish today?",
      "So people began using things that everyone wanted and that were easy to carry and count, like shells, beads, salt or lumps of metal. Little cowrie shells were used as money in many parts of Africa and Asia for thousands of years. Silver was popular too, but you had to weigh it every time you bought something, and check it wasn’t mixed with something cheaper.",
      "Around 600 BC, in the kingdom of Lydia, in what is now Turkey, someone had a good idea. The kings took lumps of electrum, a natural mix of gold and silver found in the local river, made each lump the same weight, and stamped it with the royal sign, a lion’s head. Now people could just count coins instead of weighing metal. These are the oldest coins we know of.",
      "A later king of Lydia, Croesus, made coins of pure gold and pure silver, and was so rich that people still say \"as rich as Croesus.\" Coins spread to the Greeks, the Persians and the Romans. Greek cities stamped their own designs, like the owl of Athens.",
      "In China, people used bronze coins with square holes in the middle, so they could be strung together on a cord. A string of a thousand coins was a common unit of money, and very heavy.",
      "So in China about a thousand years ago, merchants began leaving their heavy strings of coins with a trusted shop and carrying paper receipts instead. Soon the government printed its own paper money. When the traveler Marco Polo came to China in the 1200s, he was amazed that people accepted pieces of paper as if they were gold.",
      "Money works because everyone agrees to trust it. A banknote is just paper, but you can buy bread with it because the baker knows someone else will accept it too. Today, much of our money isn’t coins or paper at all, but numbers stored in bank computers, moved around with cards and phones."
    ]
  },
  {
    "id": "zero-and-our-numbers",
    "title": "The Number Zero",
    "chapter": "Everyday Things",
    "year": 628,
    "when": "AD 628–1202",
    "kids": [
      "Romans wrote numbers with letters, like X for ten.",
      "That made sums very hard!",
      "In India, people used just ten signs, including zero.",
      "Zero holds an empty place. 1 and 0 make ten, and 1, 0, 0 make a hundred!",
      "A scholar in Baghdad wrote a book about the new numbers.",
      "Traders and scholars carried these numbers to Europe.",
      "Today, everyone uses them, even computers!"
    ],
    "connectsTo": [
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
    "kidPictures": [
      [
        "File:Colosseum-Entrance LIII.jpg"
      ],
      [
        "File:Counting board with calculi.jpg"
      ],
      [
        "File:Bakhshali numerals 1.jpg"
      ],
      [
        "File:Bakhshali manuscript zero detail.jpg"
      ],
      [
        "File:Bodleian MS. Huntington 214 roll332 frame36.jpg"
      ],
      [
        "File:Liber abbaci magliab f124r.jpg"
      ],
      [
        "File:Citizen SLD-100NR calculator.jpg"
      ]
    ],
    "grown": [
      "The Romans wrote numbers with letters: I for one, V for five, X for ten, L for fifty, C for a hundred, M for a thousand. 1,888 was MDCCCLXXXVIII.",
      "Try adding or multiplying numbers like that! Romans did their sums on counting boards with pebbles, and just wrote down the answers. The Latin word for pebble, calculus, gave us the word \"calculate\".",
      "In India, by about 1,500 years ago, mathematicians had a much better system. They used only ten signs, for one to nine and nothing. Where a digit stood told you what it was worth. In 333, the first 3 means three hundred, the second thirty and the last three. And to write a number like 305, you need a sign meaning \"nothing here\": zero.",
      "Other people, like the Babylonians and the Maya, had used a mark to show an empty place. But Indian mathematicians went further and treated zero as a real number. In 628, a mathematician named Brahmagupta wrote down rules for it: a number plus zero is the same number; a number minus itself is zero; a number times zero is zero.",
      "The Indian numbers traveled west. Around 825, a scholar in Baghdad named al-Khwarizmi wrote a book explaining how to calculate with them. His name, turned into Latin, gave us the word \"algorithm\", a list of steps for solving a problem. Another of his books gave us the word \"algebra\".",
      "In Europe, they arrived with a young Italian named Leonardo of Pisa, often called Fibonacci. As a boy, he went to North Africa, where his father worked, and learned the \"Indian method\" of numbers from Arab merchants. In 1202 he wrote a book, Liber Abaci, the Book of Calculation, showing how much easier it made business. Not everyone trusted the new numbers: in 1299 the city of Florence banned them in official account books, because a 0 could easily be changed into a 6 or a 9.",
      "But over the next few hundred years, the Hindu-Arabic numbers won. Today, they are used all over the world, and zero, the number for nothing, is one of the most important ideas in mathematics. Every computer runs on just two digits: 0 and 1."
    ]
  },
  {
    "id": "chocolate-cacao-to-chocolate-bar",
    "title": "From Cacao to Chocolate",
    "chapter": "Everyday Things",
    "year": 1520,
    "when": "1500s–1847",
    "kids": [
      "Chocolate comes from the beans of the cacao tree.",
      "Long ago, the Maya and Aztecs made a bitter chocolate drink.",
      "Cacao beans were so precious, people used them as money!",
      "In Europe, people added sugar and drank it hot.",
      "A Dutch chemist made a press that turned cacao into cocoa powder.",
      "Then someone made the first chocolate bar.",
      "In Switzerland, people added milk, and made it smooth and melty.",
      "Today, chocolate is one of the world’s favorite treats!"
    ],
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
    "kidPictures": [
      [
        "File:Cacao pods.jpg"
      ],
      [
        "File:Vase with two seated monkeys and a cacao tree, Mexico or Guatemala, Central Maya area, 600-900 AD, earthenware and pigment - De Young Museum - DSC00652.JPG"
      ],
      [
        "File:Theobroma cacao MHNT.BOT.2004.0.204.jpg"
      ],
      [
        "File:Jean-Etienne Liotard - The Chocolate Girl - Google Art Project.jpg"
      ],
      [
        "File:Kakaopulver.jpg"
      ],
      [
        "File:2023 Baton kokosowy Knoppers (2).jpg"
      ],
      [
        "File:Machine à conchage (conche) au MUSCO 2022.JPG"
      ],
      [
        "File:Rocky Mountain chocolates.jpg"
      ]
    ],
    "grown": [
      "Chocolate comes from the seeds of the cacao tree, which grows in hot, rainy forests. Its big pods, about the size of a football, grow straight out of the trunk. Inside are about forty bitter beans in a sweet white pulp.",
      "People in Central and South America were using cacao more than three thousand years ago. The Maya and later the Aztecs made a frothy, bitter drink from roasted, ground cacao beans mixed with water, chili peppers, vanilla or cornmeal. They poured it from one cup to another, held high, to make foam.",
      "For the Aztecs, cacao beans were so valuable that they used them as money: a turkey cost about a hundred beans. Some people even made fake beans, filling empty shells with mud!",
      "Spanish explorers arrived in the 1500s. At first, many of them found the bitter drink strange. But back in Spain, people began adding sugar and cinnamon and drinking it hot, and drinking chocolate became a fashion among the rich all over Europe. In the 1600s and 1700s, chocolate houses opened in London, where people met to drink it and talk.",
      "For a long time, chocolate was only a drink. Cacao beans are about half fat, called cocoa butter, which made the drink greasy. In 1828, a Dutch chemist, Coenraad van Houten, invented a press that squeezed out much of the butter, leaving a powder that mixed easily with water: cocoa.",
      "Then, in 1847, an English company, J. S. Fry and Sons, had the idea of putting some cocoa butter back, mixed with cocoa powder and sugar, to make a paste that could be pressed into a mold. It set into the first chocolate bar meant for eating.",
      "In Switzerland in 1875, Daniel Peter added milk to make milk chocolate, using powdered milk made by his neighbor, Henri Nestlé. In 1879 Rodolphe Lindt invented a machine that stirred chocolate for days, called a conche, which made it smooth and melty.",
      "Today, most cacao is grown in West Africa and South America, often by small farmers. A cacao tree takes years to grow its first pods, and each pod has to be picked by hand."
    ]
  },
  {
    "id": "the-potato-andes-to-europe-and-ireland",
    "title": "The Potato’s Long Journey",
    "chapter": "Everyday Things",
    "year": 1570,
    "when": "1500s",
    "kids": [
      "Potatoes first came from high mountains in South America.",
      "Farmers there grew thousands of kinds of potatoes!",
      "They froze potatoes at night and dried them in the sun, so they kept for years.",
      "Sailors carried potatoes across the ocean to Europe.",
      "At first, people didn’t trust them. Later, they loved them!",
      "But one year, a sickness spoiled the potatoes, and many people went hungry.",
      "Now people grow many kinds, to keep our food safe."
    ],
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
    "kidPictures": [
      [
        "File:Peru terrace farming.JPG"
      ],
      [
        "File:Types of Potatoes in Peru.jpg"
      ],
      [
        "File:Chuño.jpg"
      ],
      [
        "File:Potato flowers 2016 G1.jpg"
      ],
      [
        "File:The Potato Eaters - Vincent van Gogh - .jpg"
      ],
      [
        "File:Late blight on potato leaf 2.jpg"
      ],
      [
        "File:Variety of exotic potatoes.jpg"
      ]
    ],
    "grown": [
      "The potato comes from the Andes, the high mountains of South America. About eight thousand years ago, farmers near Lake Titicaca, in what is now Peru and Bolivia, started growing wild potatoes.",
      "Over thousands of years they bred thousands of kinds: yellow, purple, red, knobbly and long, each suited to a different valley, height or weather.",
      "High in the mountains, nights are freezing and days are sunny. The Andean people used that to make chuño: they left potatoes out to freeze at night, trampled them with their feet to squeeze out the water, and dried them in the sun. Chuño could be stored for years. The Inca Empire kept huge storehouses of it to feed people in bad years.",
      "Spanish explorers brought potatoes to Europe in the 1500s. At first, many Europeans didn’t trust them. Potatoes grow underground, they weren’t mentioned in the Bible, and they belong to the same family as deadly nightshade. Some people grew them only as pretty flowers.",
      "Slowly, people discovered how useful they were. Potatoes grow well in cool, wet places, give more food from a small field than wheat, and are full of vitamins. In Prussia, King Frederick the Great ordered farmers to plant them. In France, a scientist named Antoine-Augustin Parmentier, who had eaten potatoes as a prisoner of war, worked hard to make them popular. A famous story says he planted a field of potatoes and had it guarded by soldiers by day, so people thought they must be valuable and came to steal them at night, but it may not be true.",
      "In Ireland, poor families came to depend on potatoes for almost all their food, and they mostly grew just one kind. In 1845, a plant disease called blight arrived. It turned the potatoes black and rotten in the ground, year after year. About a million people died in the Great Famine, and more than a million left Ireland, many for America.",
      "The famine taught a hard lesson: growing many different kinds of a crop is safer than relying on just one. Today, the International Potato Center in Peru keeps thousands of kinds of potato safe, and potatoes are one of the most important foods in the world."
    ]
  },
  {
    "id": "calendar-and-missing-days-1582",
    "title": "The Days That Disappeared",
    "chapter": "Everyday Things",
    "year": 1582,
    "when": "1582",
    "kids": [
      "A year is how long the Earth takes to go around the Sun.",
      "It takes 365 days, plus almost a quarter of a day.",
      "Julius Caesar fixed the calendar. One year was 445 days long!",
      "So we add an extra day every four years: February 29!",
      "But a quarter day was a tiny bit too much. The calendar drifted ten days off!",
      "In 1582, ten days were skipped. The day after October 4 was October 15!",
      "Now our calendar stays in step with the seasons."
    ],
    "connectsTo": [
      "magellan-voyage-1519"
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
      "Inter gravissimas",
      "Gregorian calendar"
    ],
    "kidPictures": [
      [
        "File:Seasons-is.jpg"
      ],
      [
        "File:March Calendar Page (cropped).jpg"
      ],
      [
        "File:The \"Tusculum portrait\", a rare bust of Julius Caesar in his lifetime, 45 - 43 BC, Moi, Auguste, Empereur de Rome exhibition, Grand Palais, Paris - 14628246546.jpg"
      ],
      [
        "File:Leap Day 2.png"
      ],
      [
        "File:Spring Flowers, by Claude Monet, Cleveland Museum of Art, 1953.155.jpg"
      ],
      [
        "File:Inter gravissimas.jpg"
      ],
      [
        "File:Copper Beech Fagus sylvatica f. purpurea Autumn Leaves Closeup 3008px.jpg"
      ]
    ],
    "grown": [
      "A year is how long the Earth takes to go around the Sun. The trouble is, it isn’t a neat number of days.",
      "It takes about 365 days, 5 hours and 49 minutes: almost, but not quite, 365 and a quarter days. The ancient Egyptians used a calendar of exactly 365 days. Every four years, it slipped a day behind the seasons, so over time the summer months drifted into winter.",
      "In 46 BC, Julius Caesar fixed the Roman calendar with the help of an astronomer from Egypt. To catch up with the seasons, that first year had to be 445 days long, and people called it the Year of Confusion.",
      "Caesar added an extra day every fourth year: a leap year. Today, the extra day is February 29, and people born on it celebrate their real birthday only once every four years.",
      "Caesar’s calendar was very good, but not perfect. Adding a quarter of a day every year was about eleven minutes too much. Eleven minutes a year doesn’t sound like much, but it adds up to about one whole day every 128 years. By the 1500s, the calendar had drifted ten days away from the seasons. The first day of spring was arriving around March 11 instead of March 21. That was a problem for the Church, which used the start of spring to work out the date of Easter.",
      "Pope Gregory XIII had astronomers work out a fix. First, skip ten days to catch up. In 1582, in Catholic countries like Italy and Spain, the day after Thursday, October 4 was Friday, October 15. Ten dates simply never happened that year. Second, to stop it happening again, skip three leap years every four hundred years: years ending in 00 are not leap years, unless they can be divided by 400. So 1900 was not a leap year, but 2000 was.",
      "Not every country changed at once. Britain and its American colonies waited until 1752, when they had to skip eleven days: September 2 was followed by September 14. Some people later claimed there were riots of people shouting \"Give us our eleven days!\", but historians think that is mostly a legend. Russia changed only in 1918, and Greece in 1923. Our calendar today, the Gregorian calendar, is off by only about one day every three thousand years."
    ]
  },
  {
    "id": "food-in-cans-appert-and-can-opener",
    "title": "Food in Cans",
    "chapter": "Everyday Things",
    "year": 1810,
    "when": "1810",
    "kids": [
      "Long ago, food went bad quickly, with no fridges to keep it cold.",
      "The French government offered a prize for a way to keep food fresh.",
      "A cook sealed food in jars, then boiled them. Boiling kills the germs that spoil food!",
      "Then people started using cans made of metal.",
      "Explorers took cans on long trips to the icy Arctic.",
      "But nobody had invented a can opener yet! They used a hammer.",
      "Now we have food in cans all year round!"
    ],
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
    "kidPictures": [
      [
        "File:Fish dried in salt Animal organic remains - Museo Egizio, Turin S 8354 p02.jpg"
      ],
      [
        "File:137 Nicolas Appert.jpg"
      ],
      [
        "File:Lowering filled jam jars into boiling water bath canner.jpg"
      ],
      [
        "File:Konservendose-1.jpg"
      ],
      [
        "File:HMS 'Assistance' in the ice RMG BHC4239.tiff"
      ],
      [
        "File:The hammer and Chisel.jpg"
      ],
      [
        "File:GuLong canned food on the shelf.jpg"
      ]
    ],
    "grown": [
      "Before refrigerators, keeping food from going bad was a constant problem. People salted, smoked, dried and pickled food, but it still spoiled. Armies and sailors on long journeys suffered from bad food and the illnesses that came with it.",
      "In 1795, the French government offered a big prize to anyone who could find a better way to preserve food. A chef and candy maker in Paris named Nicolas Appert took up the challenge. He spent years experimenting in his kitchen.",
      "His method was to put food, like soup, vegetables, fruit or meat, into thick glass bottles, seal them very tightly with corks and wax, and then boil the bottles in water for a long time. Food kept this way stayed good for months. In 1810, he won the prize and published a book explaining how to do it. Nobody yet knew why it worked. Fifty years later, Louis Pasteur showed that food spoils because of tiny living germs; boiling kills them, and the seal keeps new ones out.",
      "Glass bottles break easily. In England, Peter Durand got a patent for using cans made of iron coated in tin, and by 1813 a factory in London was sending canned food to the British navy and army.",
      "Explorers took cans on long voyages to the Arctic. Some cans left behind on an Arctic expedition in the 1820s were opened more than a hundred years later, and scientists found the food inside had kept.",
      "There was just one problem: how to open them! The early cans were thick and heavy, and the instructions said to cut them open with a chisel and a hammer. Soldiers used bayonets or knives. Can openers weren’t invented until about fifty years after the first cans, once cans were made thinner.",
      "Canning changed how people eat. Today you can buy peaches in winter and tuna far from the sea, all because a cook in Paris boiled food in sealed bottles."
    ]
  },
  {
    "id": "the-bicycle-karl-drais-1817",
    "title": "The First Bicycle",
    "chapter": "Everyday Things",
    "year": 1817,
    "when": "1817",
    "kids": [
      "In 1815, a huge volcano made the world cold, and food got scarce.",
      "Horses got expensive to feed.",
      "A man named Karl Drais built a running machine with two wheels.",
      "It had no pedals. You pushed with your feet!",
      "Later, people added pedals, then chains.",
      "One bike had a giant front wheel. It was a long way to fall!",
      "Today, little kids learn on balance bikes, just like his!"
    ],
    "connectsTo": [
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
    "kidPictures": [
      [
        "File:Mount Tambora Volcano, Sumbawa Island, Indonesia.jpg"
      ],
      [
        "File:Fernando Fader - Caballos - Google Art Project.jpg"
      ],
      [
        "File:Laufmaschine des Karl Drais, 1817 - Deutsches Museum Verkehrszentrum.JPG"
      ],
      [
        "File:A match between a race horse, and a hobby horse. - engd. by Gebolidus Crackfardi. MD. L.L.D. & F.R.S.A. LCCN2014649017.tif"
      ],
      [
        "File:Michaux boneshaker.jpg"
      ],
      [
        "File:Penny farthings, Cyclingworld Europe 2024, Meerbusch (P1170888).jpg"
      ],
      [
        "File:Abgestelltes Kinder-Laufrad (nah).jpg"
      ]
    ],
    "grown": [
      "In April 1815, a volcano called Tambora, on an island in Indonesia, exploded in the largest eruption in recorded history. It threw so much ash and gas into the sky that it dimmed the sunlight around the world. The next year, 1816, was called \"the year without a summer\". In Europe and North America, it snowed in June, crops failed and food became scarce and expensive.",
      "Horses need a lot of oats, and when oats were scarce, keeping horses got expensive. Some historians think that this gave a German inventor named Karl Drais the push to invent a way to travel without a horse, though no one knows for sure.",
      "In 1817, in the city of Mannheim, Drais built a \"running machine\" out of wood: two wheels, one behind the other, a seat between them, and a handle to steer the front wheel. On June 12, 1817, he rode about thirteen kilometers in about an hour, much faster than walking.",
      "There were no pedals. You sat on it and pushed along the ground with your feet, then lifted your feet and glided. People thought it was ridiculous and wonderful. In England, rich young men raced on \"hobby horses\" or \"dandy horses\", and cartoonists made fun of them. But the roads were rough, so riders often used the smooth sidewalks, knocking into people walking, and some cities banned them.",
      "Over the next seventy years, inventors kept improving it. In the 1860s, pedals were added to the front wheel; the wooden wheels and iron tires were so bumpy it was called the \"boneshaker\".",
      "Then came the penny-farthing, with a giant front wheel, so each turn of the pedals took you farther, and a long way to fall. In 1885, the \"safety bicycle\" put two equal wheels with a chain to the back wheel, like bikes today, and a few years later John Dunlop invented air-filled rubber tires, first for his son’s tricycle.",
      "Bicycles gave ordinary people a cheap way to travel far, and they gave many women a new freedom to go where they wanted. And Drais’s pedal-less running machine is back today: it’s the balance bike that many small children learn to ride on."
    ]
  },
  {
    "id": "great-stink-london-sewers-1858",
    "title": "The Great Stink",
    "chapter": "Everyday Things",
    "year": 1858,
    "when": "1858",
    "kids": [
      "Long ago, London’s toilets drained straight into the river.",
      "One hot summer, the river smelled so bad it was called the Great Stink!",
      "Even the lawmakers by the river couldn’t stand it.",
      "An engineer named Joseph Bazalgette built giant tunnels, called sewers.",
      "He made them extra big, so the city could grow.",
      "Giant steam pumps carried the dirty water far away from the city.",
      "On top of the tunnels, he built new riverside roads and gardens.",
      "Now London’s river is clean enough for fish and seals!"
    ],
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
      "Crossness Pumping Station",
      "Abbey Mills Pumping Station"
    ],
    "kidPictures": [
      [
        "File:Pool of the Thames engraving by William Miller after Sir A W Calcott.jpg"
      ],
      [
        "File:FaradayFatherThames.jpg"
      ],
      [
        "File:Palace of Westminster and Elizabeth Tower 20250522.jpg"
      ],
      [
        "File:Brightons Victorian sewage tunnel.jpg"
      ],
      [
        "File:The construction of the great sewage tunnels, near old Ford, Wellcome V0020257.jpg"
      ],
      [
        "File:Beam engines at Crossness - geograph.org.uk - 6134485.jpg"
      ],
      [
        "File:Victoria Embankment Gardens path.jpg"
      ],
      [
        "File:Thames Panorama, London - June 2009.jpg"
      ]
    ],
    "grown": [
      "Even after John Snow showed that cholera spread through dirty water, London still had a huge problem. The drains and toilets of more than two million people emptied straight into the River Thames, which flowed right through the middle of the city. Many people still got their drinking water from the same river.",
      "In the summer of 1858, the weather turned unusually hot and dry. The river ran low and warm, and all the waste in it sat in the sun, rotting and bubbling. By June the smell, soon called the Great Stink, was so strong that people crossed bridges holding handkerchiefs over their faces.",
      "In the Houses of Parliament, right on the river, lawmakers hung curtains soaked in chemicals over the windows just to stand being in the room, and talked about moving to another town. Suddenly, cleaning up the river wasn’t just something to argue about. It was an emergency right under the lawmakers’ noses. Within weeks, they passed a law and gave the money to an engineer named Joseph Bazalgette.",
      "Bazalgette designed a vast underground network: about 82 miles of big brick tunnels running along both sides of the river, connected to more than a thousand miles of smaller street sewers. They caught the waste before it reached the Thames. It took thousands of workers and hundreds of millions of bricks.",
      "He made the tunnels much bigger than they needed to be, so the city could grow; he is said to have reasoned that they would only get to do this once. It was a wise choice: London grew far bigger than anyone expected.",
      "The tunnels sloped gently downhill, and huge steam pumping stations, decorated like palaces, lifted the waste and carried it far downstream, away from the city. You can still visit one, at Crossness.",
      "Along the river, he built wide embankments on top of the tunnels, which became roads and gardens, like the Victoria Embankment.",
      "After the sewers were built, cholera outbreaks in London stopped. Those Victorian brick tunnels still carry much of London’s waste today, and in 2025 a new \"super sewer\" tunnel deep under the Thames was finished to help them. The river is now home to fish, seals and even the occasional porpoise."
    ]
  },
  {
    "id": "the-teddy-bear-1902",
    "title": "The First Teddy Bear",
    "chapter": "Everyday Things",
    "year": 1902,
    "when": "1902",
    "kids": [
      "A president named Teddy went hunting for bears.",
      "The hunters found an old bear, and tied it to a tree.",
      "But the president said no. It wasn’t fair to the bear.",
      "A cartoonist drew a picture of it, with a cute little bear.",
      "A shop owner sewed a soft bear, and put it in her shop window.",
      "Toy makers made soft bears and called them “Teddy’s bears.”",
      "Now teddy bears are loved all over the world!"
    ],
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
    "kidPictures": [
      [
        "File:Mississipi Cypress Swamp 2 (8728783145).jpg"
      ],
      [
        "File:Black Bear - Pat Bayle State Forest - Grand Marais - Minnesota wildlife (34931197556).jpg"
      ],
      [
        "File:Drawing the line in Mississipi.jpg"
      ],
      [
        "File:“To the Woods!” Cartoon Featuring President Theodore Roosevelt and the Teddy Bear Character (3678707841).jpg"
      ],
      [
        "File:Teddy bear early 1900s - Smithsonian Museum of Natural History.jpg"
      ],
      [
        "File:Steiff Original Teddy um 1950.jpg"
      ],
      [
        "File:2023 Pluszowy miś.jpg"
      ]
    ],
    "grown": [
      "In November 1902, the American president, Theodore Roosevelt, went on a bear-hunting trip in Mississippi. Roosevelt loved the outdoors and was a keen hunter. After several days, he still hadn’t found a bear, and the hunters were embarrassed.",
      "His guide, Holt Collier, a famous hunter who had been born into slavery, and his dogs tracked down an old black bear and cornered it. The hunters tied it to a tree and called the president to come and shoot it.",
      "Roosevelt refused. Shooting a tied-up animal wasn’t fair, he said. The bear was old and hurt, though, and he told the others to end its suffering.",
      "Newspapers loved the story of the president who wouldn’t shoot the bear. A cartoonist named Clifford Berryman drew it for The Washington Post. In his cartoon, Roosevelt turns away with his hand up, refusing, and the bear looks small and frightened. In later cartoons, Berryman drew the bear even smaller and cuter, as a little cub, and it became a sort of mascot for the president.",
      "In Brooklyn, New York, Morris Michtom and his wife Rose ran a small candy and toy shop. Rose sewed a soft stuffed bear, and they put it in the window with a sign calling it \"Teddy’s bear\", after the president’s nickname. It sold right away, and they made more. A story says they wrote to the president to ask permission to use his name, and he agreed, but the letter has never been found. Their business grew into the Ideal Toy Company.",
      "At about the same time, in Germany, Richard Steiff, whose aunt Margarete Steiff ran a toy company, designed a stuffed bear with arms and legs that could move. At a toy fair in 1903, an American buyer ordered three thousand.",
      "Soon \"teddy bears\" were everywhere. More than a hundred years later, they are still one of the most loved toys in the world."
    ]
  },
  {
    "id": "velcro-george-de-mestral-1941",
    "title": "How Burrs Gave Us Velcro",
    "chapter": "Everyday Things",
    "year": 1941,
    "when": "1941",
    "kids": [
      "A man went for a walk in the mountains with his dog.",
      "When they got home, they were covered in prickly burrs!",
      "Under a microscope, he saw that burrs are covered in tiny hooks.",
      "He copied the idea: tiny hooks on one strip, tiny loops on the other.",
      "It took years! Finally, he found that nylon thread worked.",
      "He called it Velcro!",
      "Now it’s on shoes, jackets, and even in spaceships!"
    ],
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
    "kidPictures": [
      [
        "File:Jura landscape.jpg"
      ],
      [
        "File:Burdock burrs - geograph.org.uk - 6577169.jpg"
      ],
      [
        "File:Burdock Hooks.jpg"
      ],
      [
        "File:Micrograph of hook and loop fastener,(Velcro like).jpg"
      ],
      [
        "File:Nylon-Garn auf zwei Spulen.jpg"
      ],
      [
        "File:Hook and loop fastener collage.png"
      ],
      [
        "File:Stride rite sneakers 10101.jpeg"
      ]
    ],
    "grown": [
      "One day in 1941, a Swiss engineer named George de Mestral took his dog for a walk through the woods and meadows of the Jura Mountains.",
      "When they got home, both his trousers and his dog’s fur were covered in little prickly seed balls called burrs, from the burdock plant. Most people would have grumbled, picked them off, and thrown them away.",
      "De Mestral was curious. How could a tiny seed hold on to fur and cloth so tightly, without any glue? He put a burr under his microscope and saw the secret: it was covered in hundreds of tiny, springy hooks that caught in the tiny loops of thread in his trousers and the hairs of his dog’s coat. That’s how the burdock plant spreads its seeds: they hitch a ride on passing animals.",
      "He decided to copy nature’s design: a strip covered in tiny hooks that would stick to a strip covered in tiny loops, and could be pulled apart and stuck together again and again. Many people laughed at the idea.",
      "It took him years of experiments. Cotton was too soft, and the hooks wore out. Finally, he found that nylon thread, woven into loops and then heated, kept its shape. Cut some of the loops, and you get strong little hooks on one strip; leave them, and you get soft loops on the other.",
      "He named it Velcro, from two French words: velours, meaning velvet, and crochet, meaning hook. He got a patent in 1955.",
      "At first, fashion designers thought it looked cheap. But astronauts used it to keep things from floating away inside their spacecraft, and soon it was everywhere: on shoes, jackets, bags and blood-pressure cuffs. Copying an idea from nature like this is called biomimicry, and it all started with a walk with a dog."
    ]
  },
  {
    "id": "lego-billund",
    "connectsTo": [],
    "imageArticles": [],
    "kids": [
      "A carpenter in Denmark couldn’t sell houses or furniture in hard times.",
      "So he made wooden toys, like ducks and trucks. He called them LEGO: “play well.”",
      "One day, a fire burned his workshop down. But he built it again!",
      "Then the company made little plastic bricks. But towers kept falling apart!",
      "So they added tubes inside the bricks, so they click together tightly!",
      "Now children everywhere build with LEGO!"
    ],
    "kidPictures": [
      [
        "File:Carpenter and wheelwright from Borre (Unsplash).jpg"
      ],
      [
        "File:Black Felt Horse Pull Toy.jpg"
      ],
      [
        "File:Woodworking workshop (Unsplash).jpg"
      ],
      [
        "File:Lego evolution.jpg"
      ],
      [
        "File:Lego bricks.jpg"
      ],
      [
        "File:Playing with Lego bricks.jpg"
      ]
    ],
    "title": "The Story of LEGO",
    "chapter": "Everyday Things",
    "year": 1949,
    "when": "1932–1958",
    "sources": [
      {
        "title": "Lego",
        "url": "https://en.wikipedia.org/wiki/Lego"
      },
      {
        "title": "Ole Kirk Christiansen",
        "url": "https://en.wikipedia.org/wiki/Ole_Kirk_Christiansen"
      }
    ],
    "grown": [
      "In the little village of Billund, in Denmark, there lived a carpenter named Ole Kirk Christiansen. He built houses and furniture. But in the early 1930s, hard times called the Great Depression came, and almost nobody could afford a new house or new furniture. His wife had died, and he had four sons to look after.",
      "To keep his workshop going, Ole Kirk started making smaller things from leftover wood: ironing boards, stepladders, and then wooden toys: pull-along ducks, trucks, yo-yos. In 1934 he named his company LEGO, from the Danish words \"leg godt,\" which mean \"play well.\" He was very fussy about quality. His motto was \"Only the best is good enough.\" A family story says that when his son Godtfred saved money by using only two coats of varnish on some toy ducks instead of three, Ole Kirk made him go back to the train station, fetch the ducks, and varnish them properly.",
      "In 1942, disaster struck: a fire burned down the whole workshop and all the toys in it. Ole Kirk almost gave up, but he rebuilt.",
      "After the war, plastic was a new and exciting material. In 1947, LEGO bought an expensive machine to mold plastic, and in 1949 it began making small plastic bricks with round studs on top, called \"Automatic Binding Bricks.\" But they didn’t sell well. Many shops thought plastic toys would never replace good wooden ones. And the bricks didn’t hold together very firmly. Towers fell apart easily.",
      "Godtfred, now working with his father, had a big idea: LEGO shouldn’t just be a toy, but a whole \"system\" of play, where all the pieces fit together, so children could build anything. In 1958, the company found the answer to the wobbly bricks: tubes inside the bottom of each brick, which squeeze around the studs of the brick below, so bricks click together firmly but can still be pulled apart. That same year, Ole Kirk died. In 1960, another fire destroyed the warehouse of wooden toys, and the company decided to make only plastic bricks from then on.",
      "A brick made today still fits a brick made in 1958. LEGO has made hundreds of billions of bricks, and children all over the world build houses, spaceships, castles and robots with them. In Billund there is now a LEGO theme park and a giant \"LEGO House\" built to look like a pile of bricks."
    ]
  },
  {
    "id": "michelangelo-and-sistine-ceiling",
    "title": "Painting the Sistine Ceiling",
    "chapter": "Art, Music, and Words",
    "year": 1508,
    "when": "1508",
    "kids": [
      "Michelangelo was a great artist who carved statues out of marble.",
      "He carved a giant statue named David, taller than three grown-ups!",
      "The Pope asked him to paint a giant ceiling.",
      "He stood on tall wooden scaffolding, looking up, for four years!",
      "He painted on wet plaster, before it dried.",
      "He painted more than 300 people, and stories from the Bible.",
      "Long after, people cleaned off the dark soot, and the bright colors came back!",
      "Today, millions of people come to look up at it."
    ],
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
    "kidPictures": [
      [
        "File:Michelangelo's Pieta 5450 cropncleaned edit.jpg"
      ],
      [
        "File:Florence - David - tête.jpg"
      ],
      [
        "File:Sistina-interno.jpg"
      ],
      [
        "File:Michelangelo - Sistine Chapel ceiling -6th bay.jpg"
      ],
      [
        "File:Prophet Jonah.jpg"
      ],
      [
        "File:The Creation of Adam perspective fix.jpg"
      ],
      [
        "File:'Delphic Sibyl Sistine Chapel ceiling' by Michelangelo JBU38.jpg"
      ],
      [
        "File:...Look waay up (3576819643).jpg"
      ]
    ],
    "grown": [
      "Michelangelo Buonarroti, born in 1475 in Tuscany, Italy, was one of the greatest artists of the Renaissance. He thought of himself first as a sculptor. When he was still in his twenties, he carved the Pietà, a statue of Mary holding Jesus.",
      "Then he carved the giant marble David in Florence, more than five meters tall, from a huge block of marble that other sculptors had given up on. It took him about three years.",
      "In 1508, Pope Julius II, a powerful and impatient man, asked him to paint the ceiling of the Sistine Chapel in the Vatican, in Rome. Michelangelo didn’t want to. He said painting was not his art, and some say his rivals had suggested him for the job hoping he would fail. But you didn’t say no to the Pope.",
      "The ceiling is enormous, about forty meters long and thirteen meters wide, curving over twenty meters above the floor. Michelangelo designed a special wooden scaffolding, attached to the walls, so that services could continue in the chapel below. He didn’t lie on his back, as people often imagine. He stood, leaning backwards, with his head tipped up and paint dripping onto his face, for hours at a time. He wrote a funny poem complaining about it: his beard pointed to the sky, his belly was squashed under his chin, and his back was bent like a bow.",
      "He painted in fresco: each day, fresh wet plaster was spread on a small area, and he painted on it before it dried, so the colors became part of the wall. Any mistake meant chipping off the plaster and starting again. Assistants helped mix colors and plaster, but he painted almost all of it himself.",
      "It took four years, from 1508 to 1512. The ceiling shows stories from the Book of Genesis, the creation of the world, Adam and Eve, and Noah’s flood, surrounded by more than three hundred figures of prophets, sibyls and others. The most famous scene, the Creation of Adam, shows God reaching out to give life to Adam, their fingers almost touching. Pope Julius was so impatient that he climbed the scaffolding to check, and once threatened to throw Michelangelo off it.",
      "When it was revealed in 1512, people were amazed. Years later, Michelangelo returned to paint The Last Judgment on the wall behind the altar. Over the centuries, smoke from candles darkened the ceiling. Between 1980 and 1994, it was carefully cleaned, and its bright original colors appeared again.",
      "Today, millions of visitors come every year to stand beneath it and look up."
    ]
  },
  {
    "id": "shakespeare-globe-and-first-folio-1623",
    "title": "Saving Shakespeare’s Plays",
    "chapter": "Art, Music, and Words",
    "year": 1623,
    "when": "1623",
    "kids": [
      "William Shakespeare wrote famous plays, long ago in England.",
      "They were performed in a round theater called the Globe.",
      "One day, a stage cannon set the roof on fire, and it burned down!",
      "Many of his plays had never been printed in a book.",
      "After he died, his friends collected his plays into one big book.",
      "Thanks to them, we can still read and watch his plays today!"
    ],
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
    "kidPictures": [
      [
        "File:Birthplace of Shakespeare.jpg"
      ],
      [
        "File:The Globe Theatre, in London, in 2011.jpg"
      ],
      [
        "File:UK - 34 - Globe Theatre - roof catching the evening sun (2997021285).jpg"
      ],
      [
        "File:Bird Feather Feather Paper pen Bird feather made into dipping pen, inkwell, paper, handwritten letter, inkblots, etc. 2505306 Edited 2020.jpg"
      ],
      [
        "File:First Folio - Folger Shakespeare Library - DSC09660.JPG"
      ],
      [
        "File:The stage of Shakespeare's Globe Theatre, Southwark - geograph.org.uk - 267646.jpg"
      ]
    ],
    "grown": [
      "William Shakespeare was born in 1564 in Stratford-upon-Avon, a market town in England. As a young man he went to London and became an actor and a writer of plays. He wrote about 38 of them, including Romeo and Juliet, Hamlet, Macbeth, A Midsummer Night’s Dream and The Tempest, and he is often called the greatest writer in the English language.",
      "His acting company built a theater on the south bank of the River Thames in 1599, called the Globe. It was round, open to the sky in the middle, with a thatched straw roof over the galleries. There was no scenery and no electric light; plays were performed in the afternoon, and all the women’s parts were played by boys. Rich people paid more to sit in the covered seats. Ordinary people paid a penny to stand in the yard in front of the stage, and were called \"groundlings.\" They shouted, cheered, ate and drank during the shows, and if they didn’t like a play, they let the actors know.",
      "On June 29, 1613, during a performance of Shakespeare’s play Henry VIII, a small cannon was fired to celebrate the entrance of the king. A spark landed on the thatched roof. At first nobody noticed. Within an hour, the whole Globe had burned to the ground. Nobody was hurt; one man’s trousers caught fire, and someone put it out with a bottle of ale. The theater was rebuilt the next year, with a tile roof.",
      "In those days, plays weren’t thought of as serious literature. Scripts belonged to the acting companies, and many were never printed. About half of Shakespeare’s plays had never been published when he died in 1616. Some that had been printed were full of mistakes, written down from memory by actors or audience members.",
      "Two of Shakespeare’s fellow actors and friends, John Heminges and Henry Condell, wanted to save his plays. They gathered his scripts and the best copies they could find. In 1623, seven years after his death, they published thirty-six plays in one big book, now called the First Folio. Eighteen of them, including Macbeth, The Tempest, Twelfth Night and Julius Caesar, had never been printed before. Without the First Folio, they might have been lost forever.",
      "About 750 copies were printed, and around 235 survive today, some of them among the most valuable books in the world. And in 1997, a new Globe theater, built as close as possible to the original, with a thatched roof, opened near the old site in London, where Shakespeare’s plays are performed again in the open air."
    ]
  },
  {
    "id": "sequoyah-and-cherokee-writing-system",
    "title": "Writing Down the Cherokee Language",
    "chapter": "Art, Music, and Words",
    "year": 1821,
    "when": "1821",
    "kids": [
      "Sequoyah was a Cherokee silversmith. His language had never been written down.",
      "He saw others use “talking leaves,” marks on paper, to send messages.",
      "First he tried a picture for every word. There were far too many!",
      "So he made a symbol for each sound in the Cherokee language.",
      "His daughter read out a secret message. It worked!",
      "Soon, thousands of Cherokee people could read and write.",
      "Giant sequoia trees may be named after him!"
    ],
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
    "kidPictures": [
      [
        "File:Meadow in the Smoky Mountains (41665h).jpg"
      ],
      [
        "File:Letter in Fanny Longfellow's handwriting signed by Santa Claus to Ernest Longfellow, 24 December 1854 (ec3f701e-b2ce-4035-984d-092dd69f79ac).jpg"
      ],
      [
        "File:Cherokee Syllabary Chart.png"
      ],
      [
        "File:Sequoyah painting.jpg"
      ],
      [
        "File:CherokeeBible.jpg"
      ],
      [
        "File:Cherokee Phoenix first issue.jpg"
      ],
      [
        "File:Giant sequoias in Sequoia National Park 2013.jpg"
      ]
    ],
    "grown": [
      "Sequoyah was a Cherokee silversmith born around 1770 in Tennessee. He could not read or write in any language. The Cherokee language had never been written down at all.",
      "But Sequoyah saw that white Americans could make marks on paper, which he called \"talking leaves,\" that carried messages across great distances and kept words for the future. He believed his people should have that power too.",
      "Around 1809, he set to work. At first he tried making a picture for every word, but there were far too many words. He collected thousands of signs and threw the idea away.",
      "Then he realized that Cherokee words are made up of a smaller number of sounds, or syllables, like \"ga,\" \"ne,\" \"tsa.\" If he made one symbol for each syllable, anyone who could speak Cherokee could write any word. It took him about twelve years. Some neighbors thought he was wasting his time, or even practicing witchcraft. According to some accounts, his wife burned his early work. He kept going, borrowing shapes from English letters he saw in books, though he didn’t know their sounds, and inventing others. In the end he had 86 symbols, later reduced to 85. This kind of writing system is called a syllabary.",
      "In 1821, he showed it to the Cherokee leaders. To prove it worked, he and his young daughter Ayoka sat apart; the leaders told Sequoyah a message, he wrote it down, and Ayoka, who hadn’t heard it, read it out exactly. The leaders were astonished.",
      "Because each symbol matched a sound people already knew, the syllabary was easy to learn, sometimes in just a few days. Within a few years, thousands of Cherokee people could read and write. In 1828, the Cherokee Nation started its own newspaper, the Cherokee Phoenix, printed in both English and Cherokee.",
      "Sequoyah is one of very few people in history to have created a whole writing system on his own. The giant sequoia trees of California may have been named after him, though nobody is sure, and today the Cherokee syllabary is still taught in schools and used on road signs, in books and even on phones."
    ]
  },
  {
    "id": "beethovens-ninth-symphony-1824",
    "title": "The Music Beethoven Couldn’t Hear",
    "chapter": "Art, Music, and Words",
    "year": 1824,
    "when": "1824",
    "kids": [
      "Beethoven was a great composer and pianist.",
      "But as he grew older, he slowly went deaf.",
      "People wrote in notebooks to talk to him.",
      "He could still hear the music in his head, and wrote it down.",
      "His Ninth Symphony had a choir singing a song called “Ode to Joy.”",
      "At the end, he couldn’t hear the cheering, so a singer turned him around to see.",
      "Today, people all over the world sing his “Ode to Joy.”"
    ],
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
    "kidPictures": [
      [
        "File:Joseph Karl Stieler's Beethoven mit dem Manuskript der Missa solemnis.jpg"
      ],
      [
        "File:Wien Josephinum Hörrohr Beethoven-174751.jpg"
      ],
      [
        "File:Ludwig van Beethoven über Julie Guicciardi spätere Gallenberg.jpg"
      ],
      [
        "File:Beethoven - Autograph of the Quartet no. 13, III, 71-72.jpg"
      ],
      [
        "File:Orchestra Wellington in concert at the MFC.jpg"
      ],
      [
        "File:Karl Wenzel Zajicek Kärtnertortheater 2.jpg"
      ],
      [
        "File:Musikverein, Viena, Austria, 2020-01-31, DD 170-172 HDR.jpg"
      ]
    ],
    "grown": [
      "Ludwig van Beethoven was born in 1770 in Bonn, Germany. His father pushed him hard to be a child music star, like Mozart. He became a brilliant pianist and composer, and as a young man moved to Vienna, the music capital of Europe, where he amazed audiences with his playing and his bold, powerful new music.",
      "But in his late twenties, something terrible began to happen. He started to lose his hearing. First there was a ringing and buzzing in his ears; then he struggled to hear voices and high notes. For a musician, it was a disaster. In 1802, he wrote a letter to his brothers, called the Heiligenstadt Testament, describing his sadness and his decision to keep going for the sake of his music.",
      "He tried ear trumpets, big metal cones, to catch more sound. Toward the end of his life, people wrote what they wanted to say to him in \"conversation books,\" and he answered out loud. Many of these notebooks survive.",
      "He kept composing, and some of his greatest music came after he began to go deaf. He could still hear the music in his head and write it down.",
      "His Ninth Symphony, finished in 1824, was something new. In its last part, he did something no one had done in a symphony before: he added singers. A choir and four soloists sing a poem by Friedrich Schiller, \"Ode to Joy,\" about all people becoming brothers and sisters.",
      "The first performance was in Vienna on May 7, 1824. Beethoven, now almost completely deaf, stood on stage beside the conductor, showing the tempos. When the music ended, the audience burst into applause, waving hats and handkerchiefs. But Beethoven, still facing the orchestra, couldn’t hear it. One of the singers, a young contralto named Caroline Unger, gently turned him around so he could see the cheering crowd.",
      "Beethoven died three years later, in 1827. The tune of the \"Ode to Joy\" is now one of the most famous melodies in the world. It is the anthem of the European Union, and it was played to celebrate when the Berlin Wall fell in 1989."
    ]
  },
  {
    "id": "louis-braille-and-raised-dot-writing",
    "title": "Reading with Fingertips",
    "chapter": "Art, Music, and Words",
    "year": 1824,
    "when": "1824",
    "kids": [
      "When Louis Braille was little, he had an accident and became blind.",
      "He was clever, and went to a special school for blind children in Paris.",
      "At school, books for blind children had big bumpy letters. They were hard to read.",
      "A soldier showed him a code of raised dots, for reading in the dark.",
      "Louis made it simpler: just six dots for each letter.",
      "Blind people could read by feeling the dots with their fingertips!",
      "Today, braille is everywhere, even on elevator buttons."
    ],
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
    "kidPictures": [
      [
        "File:Braille house.JPG"
      ],
      [
        "File:Paris institut national des jeunes aveugles.jpg"
      ],
      [
        "File:Tales of the Birds by William Warde Fowler - embossed cover.jpg"
      ],
      [
        "File:Comparative Lettering Hauy-Barbier-Braille.tif"
      ],
      [
        "File:Medidas da cela de braille no Documento técnico B 1.jpg"
      ],
      [
        "File:A person reading a braille book.jpg"
      ],
      [
        "File:Elevator panel with Braille.jpg"
      ]
    ],
    "grown": [
      "Louis Braille was born in 1809 in Coupvray, a small village near Paris, France. His father made saddles and harnesses for horses. When Louis was three, playing in his father’s workshop, he hurt his eye with a sharp tool. The eye became infected, and the infection spread to his other eye. By the age of five, he was completely blind.",
      "Louis was clever and determined. His parents and the village teacher and priest helped him learn. At ten, he won a scholarship to the Royal Institute for Blind Youth in Paris, one of the first schools for blind children in the world.",
      "The school had books for blind students, with big letters pressed into the paper so they could be felt with fingers. But the letters were hard to tell apart by touch, reading was very slow, and the books were huge and heavy. The school had only a few of them. And students couldn’t write that way themselves.",
      "In 1821, a former army captain, Charles Barbier, visited the school. He had invented \"night writing,\" a code of raised dots that soldiers could read by touch in the dark, without lighting a lamp that might give away their position. It used patterns of up to twelve dots for sounds, and it was too complicated to use easily, but twelve-year-old Louis saw the idea’s power: dots are much easier to feel than lines.",
      "Louis spent the next three years improving it, often working late into the night. By the time he was fifteen, in 1824, he had made a much simpler system. Each letter fits in a small cell of just six dots, two across and three down, small enough to feel with one fingertip at once. With 63 possible patterns, there were enough for every letter, numbers, punctuation and even music.",
      "Blind people could read quickly by running their fingertips along the lines, and could also write it themselves, using a slate and a pointed stylus to punch the dots. His fellow students loved it, but the school’s officials were slow to accept it, and at one point it was even banned there.",
      "Braille became a teacher at the school, and died in 1852, at only 43. Two years later, the school officially adopted his system, and it spread around the world. Today, braille is used in almost every language, on books, signs, elevator buttons and even medicine boxes."
    ]
  },
  {
    "id": "edisons-phonograph-1877",
    "title": "The First Recorded Voice",
    "chapter": "Art, Music, and Words",
    "year": 1877,
    "when": "1877",
    "kids": [
      "Long ago, sounds disappeared as soon as they were made.",
      "Thomas Edison built a machine with a cylinder wrapped in tinfoil.",
      "When you talked into it, a needle made tiny dents in the foil.",
      "He shouted, “Mary had a little lamb!” into it.",
      "Then the machine played his voice back!",
      "Later, people listened to music at home on records.",
      "Now we can listen to recorded music everywhere!"
    ],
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
      "Phonograph cylinder",
      "Phonograph"
    ],
    "kidPictures": [
      [
        "File:Phonautograph 1859.jpg"
      ],
      [
        "File:Edison tinfoil Kruesi phonograph (replica).jpg"
      ],
      [
        "File:Dictation using cylinder phonograph.png"
      ],
      [
        "File:Lamb 09807-a.jpg"
      ],
      [
        "File:Edison cylinder phonograph, Syria Mosque brick, and Edison Home Phonograph - Bayernhof Museum - DSC06361.JPG"
      ],
      [
        "File:Berliner Gramophone 3301Z.png"
      ],
      [
        "File:Bose QuietComfort 25 Acoustic Noise Cancelling Headphones with Carry Case.jpg"
      ]
    ],
    "grown": [
      "Before 1877, every sound in the world vanished as soon as it was made. You could write down words or music, but no one had ever heard a recording of a voice. Sound is a vibration, a shaking of the air. In 1857, a Frenchman named Édouard-Léon Scott de Martinville invented a machine, the phonautograph, that drew wavy lines of sound onto paper blackened with soot. But it could only draw sound, not play it back. In 2008, scientists used computers to turn his drawings into sound, and heard a faint voice singing a French song from 1860.",
      "In 1877, Thomas Edison was working at his laboratory in Menlo Park, New Jersey, on ways to improve the telegraph and telephone. He noticed that a needle touching a moving paper tape vibrated with the sounds. He sketched a machine: a metal cylinder wrapped in a sheet of tinfoil, turned by a hand crank. His machinist, John Kruesi, built it in about thirty hours.",
      "When you spoke into a mouthpiece, your voice made a thin disc, called a diaphragm, vibrate, and a needle attached to it pressed tiny dents into the foil as the cylinder turned. To play it back, a needle ran along the dents, making the diaphragm vibrate again, and the sound came out.",
      "In December 1877, Edison turned the crank and shouted into it a nursery rhyme: \"Mary had a little lamb, its fleece was white as snow.\"",
      "Then he wound the cylinder back and played it. Out came his own voice, scratchy but clear. \"I was never so taken aback in my life,\" he said later. He called it the phonograph, meaning \"sound writer.\" People were astonished; some thought it was a trick, with a hidden person speaking. Newspapers called Edison \"the Wizard of Menlo Park.\"",
      "The tinfoil wore out after a few plays, so later machines used wax cylinders, and then the flat disc records invented by Emile Berliner, which played on gramophones. For the first time, people could hear the voices of the past and listen to music at home.",
      "Recording led to records, tapes, CDs and today’s music streaming. One of the oldest surviving recordings of Edison’s own voice is him reciting \"Mary had a little lamb\" again, years later, for a demonstration."
    ]
  },
  {
    "id": "theft-of-the-mona-lisa-1911",
    "title": "The Stolen Mona Lisa",
    "chapter": "Art, Music, and Words",
    "year": 1911,
    "when": "1911",
    "kids": [
      "Long ago, Leonardo da Vinci painted the Mona Lisa.",
      "Look at her eyes, and she smiles. Look at her mouth, and the smile fades!",
      "It hung in a big museum in Paris, called the Louvre.",
      "In 1911, a man dressed as a worker walked out with it under his coat!",
      "When people noticed, there were only four hooks on the wall.",
      "Crowds came to the museum, just to look at the empty space!",
      "Two years later, it was found in Italy.",
      "Now it’s the most famous painting in the world!"
    ],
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
    "kidPictures": [
      [
        "File:Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg"
      ],
      [
        "File:MonaLisa sfumato.jpeg"
      ],
      [
        "File:Louvre (Ank kumar Infosys) 05.jpg"
      ],
      [
        "File:The Louvre, a gallery in the Louvre, Paris, France, between ca. 1890 and ca. 1900.jpg"
      ],
      [
        "File:Mona Lisa stolen-1911.jpg"
      ],
      [
        "File:Salon carré du Louvre 1875.jpg"
      ],
      [
        "File:Ponte Vecchio at dusk 1.JPG"
      ],
      [
        "File:Mona Lisa crowd.jpg"
      ]
    ],
    "grown": [
      "The Mona Lisa was painted by Leonardo da Vinci in the early 1500s. It shows a woman, probably Lisa Gherardini, the wife of a silk merchant in Florence. Leonardo worked on it for years, kept it with him when he moved to France, and it ended up in the collection of the kings of France.",
      "People have puzzled over her smile for five hundred years. Is she smiling or not? Leonardo painted with a technique called sfumato, Italian for \"smoky\": he blended colors in thin, see-through layers so there are no sharp lines, especially at the corners of her mouth and eyes. A scientist who studies how we see, Margaret Livingstone, suggested why the smile seems to come and go. When you look at her eyes, the edge of your vision picks up the soft shadows around her mouth, which look like a smile. When you look straight at her mouth, your sharp central vision sees less of those shadows, and the smile seems to fade. Try it!",
      "Later it went to the Louvre museum in Paris. In 1911, it was admired by experts, but it was not yet the most famous painting in the world.",
      "On Monday, August 21, 1911, the Louvre was closed for cleaning. Early that morning, a man named Vincenzo Peruggia, an Italian handyman who had once worked at the Louvre making glass cases for paintings, slipped into the museum, wearing a white workman’s smock like the museum workers. He walked into the room where the Mona Lisa hung, lifted the painting, which is painted on a wooden panel, off its hooks, took it out of its frame and glass in a stairwell, hid it under his smock, and walked out of the museum. Nobody stopped him.",
      "Nobody even noticed it was missing until the next day, when a painter came to sketch it and saw only four iron hooks on the wall. The guards thought it had been taken to be photographed. When they realized it had been stolen, the museum closed for a week. Police searched everywhere. The poet Guillaume Apollinaire was arrested for a few days, and his friend, the young painter Pablo Picasso, was questioned, but neither had anything to do with it.",
      "Newspapers around the world printed pictures of the Mona Lisa, and suddenly everyone knew her face. When the Louvre reopened, crowds came just to stare at the empty space on the wall. For two years, the painting was hidden in Peruggia’s small room in Paris, in a trunk.",
      "In 1913, Peruggia took it to Florence, and wrote to an art dealer, Alfredo Geri, offering to sell it. Geri and the director of the Uffizi gallery came to see it in his hotel room, checked that it was real, and called the police. Peruggia said he wanted to return the painting to Italy, where Leonardo had painted it; he spent only a few months in prison.",
      "The Mona Lisa returned to the Louvre, more famous than ever. Today it hangs behind bulletproof glass, and millions of people a year line up to see it."
    ]
  }
];

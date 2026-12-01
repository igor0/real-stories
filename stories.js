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
      "Medicine",
      "Stars and Planets",
      "Planet Earth",
      "Physics and Chemistry",
      "Living Things"
    ]
  },
  {
    "name": "Inventions",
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
      "Disasters and Rescues"
    ]
  },
  {
    "name": "History",
    "chapters": [
      "Ancient World",
      "Middle Ages",
      "Wars",
      "Freedom and Fairness",
      "Archaeology",
      "Arts and Sport"
    ]
  }
];
window.CHAPTERS = window.SHELVES.reduce(function (all, shelf) { return all.concat(shelf.chapters); }, []);

window.STORIES = [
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
      "The sailors who ate oranges and lemons got better fast!",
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
        "File:Citrus fruits.jpg"
      ],
      [
        "File:20241117 Fruit Platter anagoria.jpg"
      ]
    ],
    "story": [
      "Three hundred years ago, the most dangerous thing about a long sea voyage was not storms or battles. It was a sickness called scurvy. After a few months without fresh food, sailors grew tired and weak, their gums bled, and old wounds opened up again. On some voyages, more than half the crew died of it.",
      "Nobody knew what caused scurvy, so everyone had a favourite cure. In 1747, a Scottish ship’s surgeon named James Lind decided to test the cures instead of guessing. Aboard the warship HMS Salisbury, he took twelve sailors who all had scurvy, gave them the same meals, and split them into six pairs.",
      "Each pair got one extra treatment every day: cider, a few drops of a weak acid, vinegar, seawater, a spicy paste, or two oranges and a lemon. Within six days, one of the two sailors eating citrus fruit was fit for duty again, and the other was well enough to help nurse the rest. The others barely improved.",
      "Comparing treatments side by side like this, with everything else kept the same, is called a fair test, and Lind’s is one of the first we know of. But he didn’t understand why the fruit worked, and the navy was slow to act. It took nearly fifty years before British sailors were given lemon juice every day. Much later, in the 1930s, scientists found the reason: fresh fruit contains vitamin C, which our bodies need and cannot make."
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
      "Milkmaids who caught cowpox from their cows didn’t seem to get smallpox.",
      "Doctor Jenner gave cowpox to a boy named James.",
      "James never got smallpox. It was the first vaccine!",
      "Health workers took the vaccine to every country.",
      "In 1977, the last person caught it. Smallpox was gone!"
    ],
    "kidPictures": [
      [
        "File:1794 Samuel Dunn Wall Map of the World in Hemispheres - Geographicus - World2-dunn-1794.jpg"
      ],
      [
        "File:George Morland (1763-1804) - Cowherd and Milkmaid - N02640 - National Gallery.jpg"
      ],
      [
        "File:Edward Jenner vaccinating a boy. Oil painting by E.-E. Hille Wellcome L0029094 (cropped).jpg"
      ],
      [
        "File:Statue of Edward Jenner - geograph.org.uk - 1452436.jpg"
      ],
      [
        "File:Fighting smallpox in Niger, 1969.jpg"
      ],
      [
        "File:United Nations 1978 Postage Stamp - Global Smallpox Eradication.png"
      ]
    ],
    "story": [
      "For thousands of years, smallpox was one of the most feared sicknesses on Earth. It spread from person to person, covered the body in painful spots, and killed about three out of every ten people who caught it. Those who survived were often left with scars.",
      "In the English countryside, people had noticed something curious. Milkmaids often caught cowpox, a mild sickness, from the cows they milked, and afterwards they never seemed to get smallpox. A country doctor named Edward Jenner decided to test this. In May 1796, he took a little material from a cowpox sore on the hand of a milkmaid named Sarah Nelmes and scratched it into the arm of James Phipps, the eight-year-old son of his gardener. James had a slight fever and recovered.",
      "Weeks later, Jenner exposed James to smallpox itself. James did not get sick. Jenner called his method vaccination, from vacca, the Latin word for cow. Every vaccine we have today takes its name from those cows.",
      "Vaccination spread around the world, but smallpox didn’t give up easily. In the 1960s and 1970s, health workers began a worldwide campaign: whenever a case appeared, they found everyone nearby and vaccinated them, closing a ring around the sickness. In October 1977, a hospital cook in Somalia named Ali Maow Maalin caught smallpox. He recovered, and he was the last person in the world to catch it naturally. In 1980, smallpox was declared gone for good, the first human disease ever wiped out."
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
        "File:Inside the Ether Dome at Massachusetts General Hospital.jpg"
      ]
    ],
    "story": [
      "Imagine needing an operation and being wide awake for it. Before 1846, that is how surgery worked. Patients were held down, and the best surgeons were the fastest ones, because every second hurt. Many people chose to stay sick rather than face the knife.",
      "A Boston dentist named William Morton had been experimenting with ether, a liquid whose vapour could make people unconscious. He asked to show it in front of the doctors at Massachusetts General Hospital. On October 16, 1846, in a round operating room under a high dome, a young man named Edward Gilbert Abbott waited to have a lump removed from his neck. Morton arrived late, still fixing the glass flask he would use.",
      "Abbott breathed the ether vapour and drifted into a deep sleep. The surgeon, John Collins Warren, began to operate, and Abbott didn’t cry out or move. When he woke, he said he had felt hardly anything. Warren turned to the doctors packed into the seats and said, \"Gentlemen, this is no humbug,\" meaning it was no trick.",
      "News spread across the Atlantic within weeks, and soon surgeons everywhere were putting patients to sleep before operating. Today, anyone who needs an operation is given medicine so they sleep through it or feel nothing, and doctors who specialize in this are called anesthesiologists. The room where it happened is still at the hospital, and people call it the Ether Dome."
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
      "Doctor Semmelweis wanted to find out why.",
      "Germs were travelling on the doctors’ hands.",
      "So he made every doctor wash their hands.",
      "After that, far fewer mothers got sick."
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
        "File:Methicillin-Resistant Staphylococcus Aureus (MRSA) Bacteria colorized scanning electron micrograph - 11.jpg"
      ],
      [
        "File:Washing hands with soap (1).jpg"
      ],
      [
        "File:Wilhelm Alexander Meyerheim Mother and baby in an interior.jpg"
      ]
    ],
    "story": [
      "In the 1840s, the big hospital in Vienna had two rooms where mothers gave birth. In one, the babies were delivered by midwives. In the other, they were delivered by doctors and medical students. Strangely, in the doctors’ room, about one mother in ten caught a deadly fever, far more than in the midwives’ room. Women begged not to be sent there.",
      "A young doctor named Ignaz Semmelweis was determined to find out why. He checked everything: the beds, the food, even the way the priest walked through the wards. Nothing explained it.",
      "Then, in 1847, a doctor friend of his cut his finger while studying a body in the hospital’s autopsy room, and soon died of an illness that looked just like the mothers’ fever. Semmelweis had his clue. The doctors and students went straight from the autopsy room to the mothers, and something invisible was travelling on their hands. The midwives never went to the autopsy room.",
      "Semmelweis ordered every doctor to scrub their hands in a strong chlorine solution before touching a mother. Deaths in the doctors’ room fell sharply, to about the same as in the midwives’ room. Yet many doctors refused to believe him, partly because nobody had yet discovered germs. It took another twenty years, and the work of scientists like Louis Pasteur, before the world understood what Semmelweis had seen. That is why doctors and nurses wash their hands so carefully today."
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
      "Almost all the sick families drank from one pump on Broad Street.",
      "The town took the handle off the pump.",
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
        "File:John Snow memorial and pub.jpg"
      ],
      [
        "File:Providing clean, safe water (7179618715).jpg"
      ]
    ],
    "story": [
      "At the end of August 1854, a terrible sickness called cholera swept through Soho, a crowded part of London. People who felt fine in the morning were dangerously ill by the afternoon, and within days hundreds of people living near Broad Street had died.",
      "Most doctors believed cholera spread through \"miasma,\" the bad-smelling air that hung over dirty streets. A doctor named John Snow disagreed. Cholera attacked the stomach, not the lungs, so he thought people must be swallowing it, most likely in their water.",
      "Few homes had taps in those days. Families carried buckets to iron hand pumps on the street corners. Snow went door to door, asking where each sick family got its water, and almost every trail led to one pump on Broad Street.",
      "Two puzzles nearly spoiled his idea. First, a brewery right next to the pump had about seventy workers, and none of them died. Snow found that the brewery had its own well, and the workers mostly drank beer. Second, a widow living miles away, in a clean part of London, died of cholera. Snow learned that she had once lived near Broad Street and liked the taste of its water so much that a cart brought her bottles of it every day. Both puzzles pointed back to the pump.",
      "On September 7, Snow showed his findings to the local officials, and the next day they took the handle off the pump. The outbreak was already fading, partly because so many people had fled. But later, workers found a leaking cesspit just a few feet from the well. Snow had been right, and his careful detective work is one reason cities today keep sewage far away from drinking water."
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
    "story": [
      "In 1854, Britain was at war in Crimea, on the far side of the Black Sea. Wounded and sick soldiers were shipped across the sea to a huge army hospital at Scutari, in what is now Istanbul. They were sent there to get better. Instead, the hospital was one of the most dangerous places they could be.",
      "The building sat on top of broken, clogged sewers, and the smell filled the wards. Men lay in their filthy uniforms, crawling with lice, often without blankets or proper food. Sicknesses like cholera and dysentery spread from bed to bed. In the worst month of that winter, about four in every ten soldiers brought to the hospital died there.",
      "Florence Nightingale arrived that November with thirty-eight nurses. The army doctors didn’t want them at first, but soon there were far too many patients to turn help away. The nurses scrubbed floors, set up a laundry and a kitchen, and bought shirts, blankets and food with money sent from home. At night Nightingale walked the long, dark corridors with a lamp, checking on the men, and the soldiers called her \"the Lady with the Lamp.\"",
      "Even so, soldiers kept dying all that winter. The real killer was hidden in the building itself. In March 1855, a team of engineers sent by the government arrived. They flushed out the sewers, cleaned up the water supply, whitewashed the walls and opened up the wards to fresh air. Within a few months, deaths at the hospital fell to a small fraction of what they had been.",
      "After the war, Nightingale studied the army’s records with a statistician named William Farr, and the numbers told a shocking story. Far more soldiers had died from diseases spread by dirt than from wounds in battle, including many in her own hospital. She turned the numbers into colourful circle diagrams so that anyone could see it at a glance, and used them to persuade the Queen and the government to change how army hospitals were built and run.",
      "She also founded a school to train nurses, and nursing became a respected profession. Her rules sound simple now: fresh air, clean water, working drains, cleanliness and light. In her time, they saved thousands of lives, and hospitals still follow them today."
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
      "Joseph got thirteen small shots in ten days.",
      "Joseph never got rabies. When he grew up, he worked right here!"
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
        "File:Institut Pasteur, Paris 28 November 2016.jpg"
      ]
    ],
    "story": [
      "In the 1880s, the French scientist Louis Pasteur was busy proving an idea that changed medicine: that many diseases are caused by germs too small to see. He had also learned how to make vaccines by weakening germs, and he was working on one for rabies, a disease spread by bites from infected animals. Once someone showed signs of rabies, it was almost always fatal.",
      "On July 6, 1885, a mother arrived at Pasteur’s laboratory in Paris with her nine-year-old son, Joseph Meister. Two days earlier, a rabid dog had knocked Joseph down and bitten him many times. Pasteur’s vaccine had protected dogs, but it had never been given to a human. Pasteur was a chemist, not a doctor, and he knew what could happen if it failed.",
      "After talking with two doctors, Pasteur decided to try. The vaccine was made from rabbits that had been given rabies, weakened by drying. The doctors gave Joseph thirteen injections over ten days, starting with the weakest and ending with the strongest.",
      "Joseph never developed rabies. He went home to his family, and news of the treatment spread quickly. People bitten by rabid animals soon arrived from around the world, and the Pasteur Institute was built in Paris to make the vaccine. When Joseph grew up, he went to work there as its caretaker."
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
    ]
  },
  {
    "id": "discovery-of-insulin-1921-1922",
    "title": "A Medicine Called Insulin",
    "chapter": "Medicine",
    "year": 1921,
    "when": "1921–1922",
    "kids": [
      "Some children had a sickness called diabetes.",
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
    "story": [
      "A hundred years ago, a child who got the most serious kind of diabetes had little hope. Their body had stopped making insulin, which lets us use the sugar in our food. Without it, the sugar built up in the blood while the body slowly starved. The only treatment was a diet with barely any food, which bought a little time but left children terribly thin and weak.",
      "In 1921, in Toronto, a young surgeon named Frederick Banting and a student named Charles Best set out to collect insulin from the pancreas, working in the laboratory of Professor John Macleod. A chemist named James Collip joined the team to make the extract pure enough to use. In January 1922, fourteen-year-old Leonard Thompson, who weighed only 65 pounds, became the first person treated. With a purer second dose twelve days later, his blood sugar fell almost to normal and he began to recover.",
      "News spread fast, and desperate families wrote to Toronto. One of them was the family of Teddy Ryder from New Jersey. Teddy was five years old. He had been on a near-starvation diet for more than a year, weighed only 26 pounds, and could barely take a few steps on his own. Banting replied that there wasn’t enough insulin yet and asked them to come in September. Teddy’s uncle, a doctor, wrote back: \"He won’t be alive in September.\"",
      "Banting agreed to treat him. Teddy and his mother took the train to Toronto, and on July 10, 1922, he had his first injection of insulin. He could eat real meals again. By the autumn he was strong enough to go home, and the next year he sent Banting a letter: \"I am a fat boy now and I feel fine. I can climb a tree.\"",
      "Teddy Ryder lived with diabetes for more than seventy years and died in 1993, at the age of seventy-six. The discoverers sold their patent rights to the University of Toronto for one dollar, so that insulin could be made for everyone who needed it. Millions of people with diabetes use it today.",
      "You may hear a famous story about doctors walking down a hospital ward of children in comas, giving each one insulin, and the first children waking up before the doctors reached the last bed. It’s a lovely story, but there is no record that it happened. Teddy’s story is true."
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
      "So twenty dog sled teams raced it across the snow.",
      "A dog named Togo ran the longest, hardest part.",
      "A dog named Balto led the last team into town.",
      "The medicine arrived in time, and Balto got a statue!"
    ],
    "kidPictures": [
      [
        "File:Front St in winter, Nome, Alaska, ca 1901 (HEGG 478).jpeg"
      ],
      [
        "File:Streets of Nome after winter storm, Nome, Alaska, circa 1909 (AL+CA 5824).jpg"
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
        "File:Balto (4688256007).jpg"
      ]
    ],
    "story": [
      "In January 1925, a doctor in Nome, a small town on the frozen coast of Alaska, realised that a dangerous throat sickness called diphtheria was spreading among the children. There was a medicine that could stop it, but the town’s supply was old and almost gone.",
      "The nearest medicine was in Anchorage, about a thousand miles away. The sea was frozen, so no ship could reach Nome, and in the bitter winter storms the few small planes of the time could not fly safely. The medicine went by train as far as the tracks went, to a town called Nenana. That still left 674 miles of snow and ice.",
      "So the people of Alaska organised a relay of dog sleds. Twenty mushers and about 150 dogs passed the package from team to team, day and night, in temperatures far below freezing. The longest and most dangerous stretch was run by Leonhard Seppala and his lead dog, Togo, who crossed miles of sea ice that could break apart in the wind.",
      "The last team was driven by Gunnar Kaasen, with a dog named Balto in front. In a blizzard so thick that Kaasen could hardly see his dogs, Balto kept to the trail, and on February 2 the team pulled into Nome. The whole journey took less than six days. The medicine stopped the outbreak, and a statue of Balto still stands in Central Park in New York."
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
      "Fuzzy mould had grown on one of his dishes.",
      "Around the mould, the germs had disappeared!",
      "The mould made a germ-killer called penicillin.",
      "Years later, factories learned to make lots of it.",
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
        "File:A Penicillin Factory, Girls filling bottles (1945) (Art.IWM ART LD 5020).jpg"
      ],
      [
        "File:Penicillin poster 5.40.tif"
      ]
    ],
    "story": [
      "In September 1928, a scientist in London named Alexander Fleming came back from a holiday and began sorting through a pile of glass dishes he had left in his lab. He had been growing bacteria in them, the kind that cause infections. On one dish, a blob of greenish mould had grown, and all around it, the bacteria had vanished.",
      "Fleming realised the mould was making something that killed bacteria. He called it penicillin. But it was very hard to collect in any useful amount, and for years it was mostly a curiosity.",
      "Ten years later, a team at Oxford University led by Howard Florey and Ernst Chain took up the puzzle again. With the Second World War under way, they had little money, so the team improvised, growing mould in bedpans and milk churns. In 1941, they treated their first patient, a policeman with a badly infected scratch. He began to recover, but they simply did not have enough penicillin to finish his treatment, and sadly he did not survive.",
      "The challenge now was to make far more. Scientists in the United States searched for a mould that made more penicillin, and one of the best came from a mouldy cantaloupe melon bought at a market in Illinois. Factories began making it in huge tanks, and by 1944 there was enough to treat soldiers wounded in battle. Penicillin became the first antibiotic made in large amounts, and medicines like it have saved millions of lives."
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
        "File:Polio Vaccination Campaign - Pakistan (16435085363).jpg"
      ]
    ],
    "story": [
      "In the 1940s and early 1950s, summer was a worrying time for American parents. That was when polio spread, a sickness that could paralyse children’s legs, or even the muscles they used to breathe. Some children had to live inside machines called iron lungs that breathed for them. Swimming pools and summer camps closed, and families kept children at home.",
      "A scientist named Jonas Salk, working in Pittsburgh, made a vaccine using polio germs that had been killed with a chemical. A vaccine has to be tested carefully before it is given to everyone, so in 1954 the country held one of the biggest medical tests in history. About 1.8 million schoolchildren took part. They were called Polio Pioneers, and many got a little badge.",
      "On April 12, 1955, scientists announced the results: the vaccine was safe and it worked. Church bells rang, and newspapers printed the news in giant letters. When a television reporter asked Salk who owned the patent, he answered that it belonged to the people. \"Could you patent the sun?\" he asked.",
      "Vaccination campaigns spread around the world, later using a second vaccine that could be given as drops on the tongue. Polio has now disappeared from almost every country on Earth."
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
      "He measured the shadow and worked out the size of the Earth. He was almost right!"
    ],
    "story": [
      "About 2,200 years ago, in the Egyptian city of Alexandria, there was a library so big that scholars came from all over the world to read in it. Its chief librarian was a Greek man named Eratosthenes, and he wondered about something nobody had ever measured: how big is the whole Earth?",
      "Greek thinkers already knew the Earth was round. They had seen its curved shadow on the Moon during eclipses, and they had watched ships disappear hull-first over the horizon. But walking all the way around it was impossible.",
      "Eratosthenes heard a curious report from Syene, a town far to the south, near today’s Aswan. At noon on the longest day of the year, the Sun shone straight down to the bottom of a deep well there, and upright posts cast no shadow at all. The Sun was directly overhead.",
      "On that same day and hour, Eratosthenes looked at a tall upright stick in Alexandria. It did cast a short shadow. If the Earth were flat, the Sun would shine down the same way everywhere, and both places would have the same shadows. The only explanation was that the ground curved between the two cities.",
      "He measured the angle of the shadow. It was about one-fiftieth of a full circle. That meant the distance from Alexandria to Syene must be one-fiftieth of the way around the whole Earth. Travellers said the two cities were about 5,000 stadia apart, so he multiplied by fifty and got about 250,000 stadia.",
      "Nobody is quite sure how long his stadion was, but his answer was probably within a few thousand miles of the true distance around the Earth, about 25,000 miles. With a stick, a shadow and some clever thinking, he had measured the planet without leaving home. Seventeen centuries later, sailors were still arguing about his number, including a man named Christopher Columbus."
    ],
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
        "File:The Earth seen from Apollo 17.jpg"
      ]
    ]
  },
  {
    "id": "copernicus-tycho-and-kepler",
    "title": "Does the Earth Go Around the Sun?",
    "chapter": "Stars and Planets",
    "year": 1543,
    "when": "1543–1609",
    "kids": [
      "Long ago, people thought the Sun and planets went around the Earth.",
      "Copernicus said: no, the Earth goes around the Sun!",
      "Tycho Brahe, a man with a metal nose, measured the planets every night.",
      "He built giant measuring tools on his own island.",
      "Kepler used Tycho’s numbers to study Mars for years and years.",
      "He found that planets move in stretched circles called ellipses."
    ],
    "story": [
      "For thousands of years, the sky had a puzzle in it. The stars wheeled smoothly around the Earth every night, but the planets didn’t. Mars, for example, would drift one way across the stars for months, then slow down, go backwards for a while, and then turn forward again.",
      "Most astronomers believed everything circled the Earth, so to explain those backwards loops they added smaller circles on top of bigger circles, until the whole system was a tangle. In 1543, a Polish astronomer named Nicolaus Copernicus published a book with a bold idea: what if the Sun is in the middle, and the Earth is just one of the planets going around it? Then the backwards loops are simply what you see when the Earth overtakes a slower planet, the way a car you pass on a highway seems to slip backwards.",
      "It was a simpler idea, but it still didn’t predict the planets very well, and many people didn’t believe it. Someone had to measure the sky more carefully than ever before. That person was Tycho Brahe, a Danish nobleman with a metal nose: he had lost part of his real one in a sword fight as a young man. The king gave him an entire island, and there Tycho built an observatory with giant measuring instruments, years before telescopes were invented. For twenty years, he and his assistants measured the planets night after night, more accurately than anyone in history.",
      "Near the end of his life, Tycho hired a brilliant young mathematician named Johannes Kepler. When Tycho died in 1601, Kepler got his precious records. He set out to find the path of Mars, and it took him years. Every time he tried a circle, his predictions missed Tycho’s measurements by a tiny amount, less than the width of a thumbnail held at arm’s length. Kepler trusted Tycho’s numbers, so he kept going.",
      "At last he found the answer: planets travel around the Sun in ellipses, stretched-out circles, moving faster when they are close to the Sun and slower when they are far away. Suddenly everything fitted. Copernicus had moved the Sun to the middle, Tycho had measured the sky, and Kepler had found the shape of the planets’ paths. A few decades later, Isaac Newton would explain why."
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
        "File:1660 illustration of Claudius Ptolemy's geocentric model of the Universe.jpg"
      ],
      [
        "File:Copernican heliocentrism diagram-2.jpg"
      ],
      [
        "File:Tycho Brahe.JPG"
      ],
      [
        "File:Tycho-Brahe-Mural-Quadrant.jpg"
      ],
      [
        "File:OSIRIS Mars true color.jpg"
      ],
      [
        "File:EllipticalOrbits.jpg"
      ]
    ]
  },
  {
    "id": "galileo-moons-of-jupiter-1610",
    "title": "The Moons of Jupiter",
    "chapter": "Stars and Planets",
    "year": 1610,
    "when": "1610",
    "kids": [
      "Galileo built a telescope and pointed it at the night sky.",
      "He looked at Jupiter, a big, bright planet.",
      "Next to Jupiter he saw three tiny stars in a line.",
      "The next night, the little stars had moved!",
      "They were moons going around Jupiter!",
      "You can see them too, with binoculars!"
    ],
    "story": [
      "In 1609, an Italian professor named Galileo Galilei heard about a Dutch invention: a tube with glass lenses that made faraway things look close. He worked out how it must work and built his own, then better ones, until he had a telescope that made things look twenty times closer. Then he did something new: he pointed it at the night sky.",
      "He saw mountains and craters on the Moon, and thousands of stars nobody had ever seen. On January 7, 1610, he looked at Jupiter, the brightest planet in the evening sky. Next to it were three tiny points of light, in a neat line. He assumed they were faraway stars.",
      "The next night, he looked again, and the three little stars were on the other side of Jupiter. That made no sense for stars. Night after night he drew what he saw. Sometimes there were two, sometimes three, and a few nights later he spotted a fourth. They were always in a line, and they always stayed close to Jupiter as it moved across the sky.",
      "Galileo realised what was happening: these were four moons, circling around Jupiter, just as our Moon circles the Earth. That was a big deal. Most people believed that everything in the heavens went around the Earth. Here were four worlds that clearly went around something else.",
      "Galileo rushed out a little book about his discoveries in March 1610, and it made him famous. Some scholars refused even to look through his telescope. His support for the idea that the Earth moves around the Sun later got him into serious trouble with the Church, and he spent his last years confined to his house.",
      "Today the four moons are called the Galilean moons: Io, Europa, Ganymede and Callisto. And here is the best part: you can see them yourself. On a clear night, hold a pair of binoculars very steady and point them at Jupiter. You will see the same little line of lights that Galileo drew more than 400 years ago."
    ],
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
    "kidPictures": [
      [
        "File:Galileo telescope replica.jpg"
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
      "Edmond Halley studied old records of comets.",
      "He found that one comet came back about every 76 years!",
      "He said: it will come back in 1758.",
      "Halley didn’t live to see it, but on Christmas night 1758, the comet came back!",
      "It will come again in 2061. Maybe you will see it!"
    ],
    "story": [
      "For most of history, comets were frightening. They appeared without warning, glowing with long tails, and people took them as signs of disaster. In 1066, a comet blazed in the sky just before the Normans conquered England, and it was even stitched into the famous Bayeux Tapestry.",
      "In the early 1700s, an English astronomer named Edmond Halley had a new tool for thinking about comets. His friend Isaac Newton had worked out the law of gravity, and Halley had helped him publish it, even paying for the printing himself. If gravity pulled on comets the same way it pulled on planets, then comets should follow paths around the Sun too, and maybe some of them came back.",
      "Halley collected old records of comets and worked out their paths. Three of them, seen in 1531, 1607 and 1682, followed almost exactly the same path through space. He had seen the 1682 one himself. They were about 76 years apart. Halley decided they weren’t three comets at all. They were the same comet, coming back again and again.",
      "He made a daring prediction: the comet would return around the end of 1758. Halley knew he would not live to see it; he died in 1742. As 1758 went by, astronomers all over Europe watched the sky. On Christmas night, a German farmer who studied the stars, Johann Palitzsch, spotted a faint smudge right where it should be. Halley was right.",
      "For the first time, people understood that comets were not random omens but icy visitors on long, regular journeys around the Sun. The comet was named after Halley. It has come back every 75 or 76 years since. When it returned in 1910, some people panicked that its tail would poison the air, and salesmen sold \"comet pills.\" It came again in 1986, and its next visit is in 2061. A child today might well see it."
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
        "File:Lspn comet halley.jpg"
      ]
    ]
  },
  {
    "id": "discovery-of-neptune-1846",
    "title": "Finding a Planet with Math",
    "chapter": "Stars and Planets",
    "year": 1846,
    "when": "1846",
    "kids": [
      "Astronomers watched the planet Uranus move around the Sun.",
      "But Uranus kept going the wrong way, as if something was pulling it.",
      "Le Verrier did huge sums to find the hidden planet.",
      "He wrote a letter: look right here!",
      "That night, astronomers in Berlin used this telescope to find a new planet!",
      "It was Neptune, the blue planet, found with math!"
    ],
    "story": [
      "In 1781, the astronomer William Herschel found a new planet, Uranus, the first ever discovered with a telescope. Astronomers used Newton’s law of gravity to work out exactly where Uranus should be, year after year.",
      "But Uranus wouldn’t behave. Over the following decades it drifted ahead of where it should have been, then started falling behind. The difference was tiny, but it was real. Some people wondered if Newton’s law of gravity was wrong. Others had a different idea: maybe an unknown planet, even farther out, was tugging on Uranus.",
      "If so, where was it? Finding out meant working backwards: from the small wobbles in Uranus’s path, calculate the position of a planet nobody had ever seen. It was a huge job, with months of calculation by hand. In France, a young mathematician named Urbain Le Verrier took it on. In England, a student named John Couch Adams worked on it too.",
      "By the summer of 1846, Le Verrier knew where to look. But French astronomers weren’t interested in searching, so he wrote to Johann Galle at the Berlin Observatory, which had new, detailed star maps. The letter arrived on September 23. That very night, Galle and his student Heinrich d’Arrest pointed their telescope at the spot. D’Arrest read out the stars on the map while Galle called out what he saw. Within an hour, Galle found a \"star\" that wasn’t on the map. The next night, it had moved. It was a planet, almost exactly where Le Verrier had said.",
      "The new planet was named Neptune. A French scientist said Le Verrier had discovered it \"with the point of his pen.\" In England, an astronomer had actually seen it twice while searching with Adams’s figures, but didn’t check his notes in time to notice. And long before, in 1612, Galileo had drawn Neptune in his notebook while watching Jupiter, without realising it was a planet. It took mathematics to know where to look."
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
        "File:Neptune Full.jpg"
      ]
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
      "Now we know the land moves, as slowly as your fingernails grow!"
    ],
    "story": [
      "Look at a map of the world. The bulge of South America looks as if it would fit neatly into the curve of Africa, like two pieces of a jigsaw puzzle. People had noticed this for centuries, but it seemed like a coincidence. Continents are giant slabs of rock. They can’t move.",
      "A German scientist named Alfred Wegener didn’t think it was a coincidence. He collected clues. Fossils of the same small freshwater reptile, called Mesosaurus, turned up in Brazil and in southern Africa, with a whole ocean between them. Mountain ranges and rock layers seemed to continue from one continent to the next. In 1912, he proposed that all the continents had once been joined in a single giant landmass, which he later called Pangaea, and had slowly drifted apart.",
      "Most geologists laughed at him. Wegener couldn’t explain what force could push whole continents through the solid rock of the ocean floor. He kept searching for evidence for the rest of his life, and in 1930 he died during an expedition across the ice of Greenland. His idea seemed to have died with him.",
      "The answer came from the bottom of the sea. After the Second World War, ships criss-crossed the oceans measuring the depth with echoes. In New York, a scientist named Marie Tharp turned the measurements into maps. As a woman she wasn’t allowed on the research ships at first, so she worked from the numbers. In the middle of the Atlantic she found a long mountain range with a deep valley running down its centre, like a giant crack. When she showed her colleague, he dismissed it at first as \"girl talk.\" But the crack was real.",
      "In the 1960s, scientists discovered stripes of magnetism in the rock on either side of these ocean ridges, matching like mirror images. New sea floor was forming at the cracks and spreading outwards, carrying the continents with it. Wegener had been right about the movement, even if he had guessed wrong about how it worked.",
      "Today we know the Earth’s surface is broken into giant plates that move a few centimetres a year, about as fast as your fingernails grow. Where they push, pull and grind past each other, we get mountains, earthquakes and volcanoes."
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
        "File:Tectonic plates.png"
      ]
    ]
  },
  {
    "id": "eddington-1919-eclipse-einstein",
    "title": "Starlight That Bends",
    "chapter": "Stars and Planets",
    "year": 1919,
    "when": "1919",
    "kids": [
      "Einstein had a strange idea: the Sun can bend starlight.",
      "But stars next to the Sun are too hard to see.",
      "Except during a total eclipse, when the Moon covers the Sun!",
      "In 1919, scientists sailed to an island near Africa to watch one.",
      "Clouds covered the sky! Then, just in time, they began to clear.",
      "The photos showed the stars had moved. Einstein was right!"
    ],
    "story": [
      "In 1915, Albert Einstein published a new theory of gravity. It said that heavy objects like the Sun bend the space around them, and so a ray of starlight passing close to the Sun should be bent a tiny bit off course. It was a strange idea, and it made a prediction that could be checked.",
      "The trouble is that you can’t see stars next to the Sun; its glare drowns them out. There is only one time you can: during a total solar eclipse, when the Moon covers the Sun completely and the sky goes dark in the middle of the day. If Einstein was right, stars near the edge of the darkened Sun would appear very slightly out of place, compared with photos of the same stars taken at night months later.",
      "A total eclipse was coming on May 29, 1919. The British astronomer Arthur Eddington organised two expeditions: one to the island of Príncipe, off the west coast of Africa, and one to Sobral, in Brazil. It was a remarkable thing to do. The First World War had only just ended, and British scientists were going to great lengths to test the idea of a German-born scientist.",
      "On Príncipe, the morning of the eclipse brought heavy rain and clouds. As the Moon slid in front of the Sun, Eddington could see almost nothing. He kept changing photographic plates anyway. Partway through the few minutes of darkness, the clouds began to thin, and a few of his photos caught stars beside the darkened Sun.",
      "Back in England, the teams spent months measuring the tiny shifts on their plates. In November 1919, the results were announced: starlight really did bend by about the amount Einstein had predicted. Newspapers around the world reported the news, and Einstein went from a respected physicist to the most famous scientist on Earth."
    ],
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
    "kidPictures": [
      [
        "File:Gravitational Lensing Diagram (2018-23-4149-Image).png"
      ],
      [
        "File:Glare (166534597).jpeg"
      ],
      [
        "File:Solar eclipse 1999 4.jpg"
      ],
      [
        "File:Principe.jpeg"
      ],
      [
        "File:Sun breaking through clouds over ocean.jpg"
      ],
      [
        "File:Highest resolution image of the 1919 solar eclipse.tif"
      ]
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
      "He compared photos of stars, looking for a dot that moved.",
      "In 1930 he found it! A girl named Venetia, age 11, named it Pluto.",
      "In 2015, a spacecraft flew all the way to Pluto.",
      "Pluto has a giant heart on it!"
    ],
    "story": [
      "After Neptune was found, some astronomers suspected there might be yet another planet, even farther out. An American named Percival Lowell called it \"Planet X\" and built an observatory in Arizona partly to search for it. He died in 1916 without finding it.",
      "In 1929, the observatory hired a young man named Clyde Tombaugh. He had grown up on a farm in Kansas, where hail had ruined his family’s crops and he couldn’t afford to go to college. He built his own telescopes out of farm machinery parts and old car pieces, and he sent drawings of Jupiter and Mars to the observatory. They were so good that he got the job.",
      "His task was slow and lonely. He photographed the same small patches of sky a few nights apart, then put each pair of photos in a machine that flicked back and forth between them. Stars stay still; a planet moves. Each pair of plates had hundreds of thousands of tiny dots, and Tombaugh checked them one patch at a time, for months.",
      "On February 18, 1930, he saw a faint dot jumping back and forth. He had found it. The observatory received more than a thousand suggestions for a name. The winner came from an eleven-year-old girl in England, Venetia Burney, who suggested Pluto, the Roman god of the cold, dark underworld. Her grandfather passed the idea on to an astronomer, and it was chosen.",
      "Pluto turned out to be much smaller than anyone expected, smaller than our own Moon. Later, astronomers found many other icy worlds out beyond Neptune, and in 2006 they decided Pluto should be called a dwarf planet. But Pluto had one more surprise. In July 2015, the spacecraft New Horizons flew past it after a nine-year journey and sent back the first close-up pictures: icy mountains, glaciers of frozen nitrogen, and a giant pale heart on its surface. Aboard the spacecraft was a small portion of Clyde Tombaugh’s ashes, travelling past the world he discovered."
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
        "File:Pluto in True Color - High-Res.jpg"
      ],
      [
        "File:PIA19703-PlutoFlyby-NewHorizons-ArtistConcept-20150709.jpg"
      ],
      [
        "File:Pluto-01 Stern 03 Pluto Color TXT.jpg"
      ]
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
      "He studied a rock from space: a meteorite.",
      "But tiny bits of lead dust kept getting into his tests.",
      "So he built the cleanest lab in the world.",
      "The answer: the Earth is about four and a half billion years old!",
      "He found the lead came from car fuel, and fought to take it out.",
      "Today, gasoline has no lead, and children are healthier."
    ],
    "story": [
      "How old is the Earth? For a long time, nobody could say. Some people guessed a few thousand years; others guessed hundreds of millions. In the late 1940s, a young American scientist named Clair Patterson was given a job that would answer the question: measure the different kinds of lead inside very old rocks.",
      "Some kinds of lead are made slowly by uranium, which breaks down at a steady rate, like a clock that has been ticking since the rock formed. Count the right kinds of lead, and you can work out the time. The best rocks to test were meteorites, chunks of space rock left over from when the planets formed, which had never been melted and changed the way rocks on Earth have.",
      "But Patterson had a problem. Every time he measured, he found far too much lead, and the answers were nonsense. Lead was everywhere: in the air, in the dust, on the lab benches, even on his own skin and hair. It kept getting into his samples. So he built one of the cleanest laboratories in the world, scrubbing every surface, filtering the air and boiling his chemicals clean.",
      "In 1953 he finally measured lead from a meteorite that had crashed in Arizona. The answer was that the Earth is about 4.55 billion years old. Patterson later said he was so excited that he drove to his mother’s house, and she thought he was having a heart attack. His number is still accepted today.",
      "But Patterson couldn’t stop thinking about all that lead. Where was it coming from? He measured lead in deep ocean water, in snow from the middle of Greenland and in ancient ice, and found that the amount had shot up in recent decades. Most of it came from car exhaust: oil companies were adding lead to gasoline to make engines run smoothly. It was in the air children breathed.",
      "The industry fought him hard, and he lost funding and was kept off a government committee on air pollution. He kept going anyway. In the 1970s the United States began removing lead from gasoline, and by 1996 it was banned for cars. The amount of lead in American children’s blood dropped by more than three-quarters. A scientist who set out to measure the age of the Earth ended up protecting millions of children."
    ],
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
        "File:EthylCorporationSign.jpg"
      ],
      [
        "File:UK Imperial gallon petrol pump C.1989.png"
      ]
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
      "The crater is buried under Mexico. Pools like this one dot its edge.",
      "Some dinosaurs survived. Today we call them birds!"
    ],
    "story": [
      "For 165 million years, dinosaurs ruled the Earth. Then, about 66 million years ago, they vanished, along with about three-quarters of all kinds of living things. For a long time, nobody knew why.",
      "In the 1970s, a geologist named Walter Alvarez was studying rock layers in a gorge near the town of Gubbio, in Italy. Rock builds up in layers over millions of years, so going up the cliff is like going forward in time. Right at the point where the dinosaur-age fossils stopped, there was a thin layer of clay, about as thick as a finger.",
      "Walter asked his father, Luis Alvarez, a Nobel-prize-winning physicist, to help him figure out how long that clay had taken to form. They decided to measure a rare metal called iridium, which falls to Earth slowly in space dust. To their surprise, the clay had far more iridium than it should, around thirty times the normal amount. On Earth’s surface iridium is rare, but it is common in asteroids. In 1980 they announced a startling idea: a giant asteroid, around six miles wide, had smashed into the Earth.",
      "Many scientists doubted it. If an asteroid that big had hit, where was the crater? It turned out that part of the answer was already known. In 1978, two geophysicists working for Mexico’s state oil company, Glen Penfield and Antonio Camargo, had found a huge buried ring under the Yucatán Peninsula while searching for oil. Hardly anyone outside the oil industry noticed. It wasn’t until around 1990 that scientists connected the dots.",
      "The crater, named Chicxulub after a nearby village, is about 110 miles wide, buried under more than half a mile of later rock. The impact set off fires and giant waves and threw so much dust and gas into the sky that the Sun was dimmed and the climate turned cold. Many plants died, and the animals that ate them starved.",
      "Not everything died. Small mammals survived, and over millions of years their descendants grew into all kinds of animals, including us. Some dinosaurs survived too, the small feathered ones. Their descendants are still here today: they are called birds."
    ],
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
        "File:Cenote Zaci Yucatan 2008.jpg"
      ],
      [
        "File:Erithacus rubecula with cocked head.jpg"
      ]
    ]
  },
  {
    "id": "archimedes-crown-buoyancy",
    "title": "The King's Golden Crown",
    "chapter": "Physics and Chemistry",
    "year": -250,
    "when": "About 250 BC",
    "kids": [
      "A king had a new golden crown.",
      "He worried that the goldsmith had cheated and mixed in silver.",
      "He asked a clever man named Archimedes to find out.",
      "Climbing into his bath, Archimedes saw the water rise.",
      "He shouted \"Eureka!\" That means \"I found it!\"",
      "A crown with silver in it pushes away more water. The goldsmith had cheated!"
    ],
    "story": [
      "More than 2,200 years ago, King Hiero of Syracuse, a Greek city on the island of Sicily, gave a goldsmith a lump of pure gold to make a golden crown, a wreath of leaves to offer to the gods. When the crown came back it was beautiful, and it weighed exactly the same as the gold. But the king had heard a rumour: maybe the goldsmith had kept some of the gold and mixed in cheaper silver instead.",
      "How could anyone tell, without melting down a sacred crown? The king asked the cleverest man in the city, Archimedes.",
      "The famous story, written down about two hundred years later, says that Archimedes was puzzling over it as he climbed into a full bath. As he sank in, water spilled over the sides. Suddenly he saw the answer. Anything you put into water pushes some water out of the way, exactly as much as its own size. Silver is lighter than gold, so a lump of silver is bigger than a lump of gold of the same weight. A crown with silver mixed in would be a little bigger than pure gold, and would push away more water.",
      "According to the story, Archimedes was so excited that he jumped out of the bath and ran through the streets without his clothes, shouting \"Eureka!\", which means \"I have found it!\" He tested the crown, and it pushed away more water than the same weight of pure gold. The goldsmith had cheated.",
      "Historians aren’t sure the bath part really happened, and Archimedes may have used a cleverer method with a balance held under water. But the idea behind it is real, and it is one of his greatest discoveries. Water pushes up on anything in it, and an object floats if it can push aside its own weight of water before it sinks. That is why a giant steel ship can float: its hollow shape pushes aside a huge amount of water.",
      "Archimedes was also a great mathematician and inventor. When Roman ships attacked Syracuse, he designed machines to defend the city. He is said to have boasted: \"Give me a place to stand, and I will move the Earth,\" meaning that with a long enough lever, you could lift anything."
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
        "File:Domenico-Fetti Archimedes 1620.jpg"
      ],
      [
        "File:Eurêka - Archimède.jpg"
      ],
      [
        "File:Fotothek df tg 0001216 Mechanik ^ Kraft ^ Auftrieb ^ Gewicht.jpg"
      ],
      [
        "File:Arashmidos Test.png"
      ]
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
      "They landed at exactly the same time!"
    ],
    "story": [
      "Drop a stone and a feather, and the stone hits the ground first. For about two thousand years, people believed the great Greek thinker Aristotle, who taught that heavy things fall faster than light things, and that something twice as heavy falls twice as fast. It seemed obvious.",
      "In the late 1500s, a young Italian professor named Galileo Galilei wasn’t so sure. He came up with a clever puzzle. Imagine tying a heavy ball to a light ball. If light things fall slowly, the light ball should hold the heavy one back, so the pair falls slower. But the pair together is heavier than the heavy ball alone, so it should fall faster. It can’t do both. Galileo decided that, apart from the push of the air, everything must fall at the same speed.",
      "He tested falling by rolling balls down long, smooth ramps, which slowed things down enough to time them with water clocks. A famous story, told by one of his students, says he also dropped balls of different weights from the top of the Leaning Tower of Pisa in front of a crowd. Nobody knows if that really happened, but his ramp experiments did.",
      "The feather still falls slowly, of course. That’s because air pushes against it. To prove Galileo right completely, you would need a place with no air at all.",
      "In 1971, astronaut David Scott stood on the Moon during the Apollo 15 mission. There is no air on the Moon. In front of the TV camera, he held up a geology hammer in one hand and a falcon feather in the other, and let go. They fell side by side and hit the dusty ground at the same moment. \"Mr. Galileo was correct,\" he said.",
      "You can try a version at home: drop a book and a flat sheet of paper side by side, and the book wins. Then put the paper on top of the book and drop them together. With the book blocking the air, the paper falls just as fast."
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
      ]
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
      "When he let the air back in, the bowls came apart easily."
    ],
    "story": [
      "We walk around inside air all day without feeling it push us around, so it's easy to forget that air is made of real stuff with real weight.",
      "In the 1650s, a German inventor and mayor named Otto von Guericke built a machine to pump air out of containers—creating a space with almost no air inside, called a vacuum.",
      "To show what that meant, he joined two large hollow metal half-spheres together with a greased leather seal and used his pump to suck the air out from the inside.",
      "Nothing held the two metal bowls together with glue, bolts, or locks. Yet when teams of horses were hitched to rings on each half-sphere and whipped to pull in opposite directions, the halves stayed locked tight.",
      "Why? Because outside the metal ball, a tall column of air reaching high above Earth was pressing inward on every inch of the outside surface, while very little air was left inside to push back.",
      "As soon as Guericke opened a valve and let air rush back inside, the two halves came apart easily. He had proved that the invisible air around us presses with tremendous force."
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
      ]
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
      "The Moon is falling around the Earth too. That’s gravity!"
    ],
    "story": [
      "In 1665, a terrible plague swept through England, and Cambridge University closed its doors. A young student named Isaac Newton went home to his family’s farmhouse at Woolsthorpe, in the countryside. With no teachers and no lectures, he spent the next year and a half thinking, and it turned into one of the most extraordinary periods of discovery in history.",
      "Many years later, Newton told a friend how one idea started. He was sitting in the garden when an apple fell from a tree. Why, he wondered, does an apple always fall straight down, towards the centre of the Earth? Something must be pulling it. And then the bigger question: how far up does that pull reach? To the top of the tree? To the clouds? All the way to the Moon?",
      "Here is the clever part. Imagine a cannon on top of an impossibly tall mountain, firing a cannonball sideways. The ball curves down and lands some distance away. Fire it faster, and it lands farther. Fire it fast enough, and the ground curves away beneath it as fast as it falls, so it never lands at all. It keeps falling all the way around the Earth. That is an orbit.",
      "Newton realised the Moon is doing exactly that. It is falling towards the Earth all the time, pulled by the same force that pulls the apple, but it is moving sideways so fast that it keeps missing. He worked out that this pull gets weaker with distance in a precise way, and that the numbers for the apple and the Moon fitted together.",
      "He kept most of this to himself for twenty years. Then the astronomer Edmond Halley persuaded him to write it all down, and in 1687 Newton published a book explaining that one law of gravity rules falling apples, the Moon, the planets and comets alike. In that same year at the farm he had also invented new mathematics and discovered that white light is a mixture of all the colours of the rainbow.",
      "Today, the space station and hundreds of satellites circle the Earth exactly as Newton’s cannonball does: always falling, always missing."
    ],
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
      ]
    ]
  },
  {
    "id": "speed-of-light-ole-romer-1676",
    "title": "How Fast Is Light?",
    "chapter": "Physics and Chemistry",
    "year": 1676,
    "when": "1676",
    "kids": [
      "When you switch on a light, it seems to reach you instantly.",
      "Ole Rømer watched Jupiter’s moon Io slide behind Jupiter.",
      "He used it like a clock in the sky.",
      "When Earth was far from Jupiter, Io was late!",
      "The light had farther to travel. Light takes time!",
      "Light is so fast it could zoom around the Earth seven times in one second!"
    ],
    "story": [
      "Switch on a lamp, and the room fills with light instantly, or so it seems. For centuries, people argued about whether light takes no time at all to travel, or whether it moves so fast we just can’t notice. Galileo tried to time it with lanterns on two hilltops, but the light was far too quick.",
      "The answer came from the moons Galileo had discovered around Jupiter. The closest one, Io, goes around Jupiter every 42 and a half hours and slips into Jupiter’s shadow each time, blinking out like clockwork. Astronomers hoped to use these eclipses as a clock in the sky to help sailors find their position at sea, so they timed them very carefully.",
      "In the 1670s, a young Danish astronomer named Ole Rømer was working at the Paris Observatory, timing Io’s eclipses. He noticed something odd. When the Earth, travelling around the Sun, was moving away from Jupiter, the eclipses came later and later than predicted. When the Earth was moving closer, they came earlier.",
      "Rømer worked out why. When the Earth is far from Jupiter, the light showing Io disappearing has farther to travel to reach us, so we see the eclipse later. Light isn’t instant. It takes time to cross space. In 1676, he predicted that an eclipse in November would be about ten minutes late. It was.",
      "Not everyone believed him at first, but others soon used his idea to make the first estimate of the speed of light. We now know it is about 186,000 miles every second. That’s fast enough to go around the Earth seven and a half times in one second. Even so, sunlight takes about eight minutes to reach us, so when you look at the Sun, you are seeing it as it was eight minutes ago."
    ],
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
    "kidPictures": [
      [
        "File:Sonca Flashlight (51879369250).jpg"
      ],
      [
        "File:Jupiter & Io - December 7 2000 (49770251337).png"
      ],
      [
        "File:Huygens Aerial telescope, 1684.jpg"
      ],
      [
        "File:Rømer original.jpg"
      ],
      [
        "File:Laser Towards Milky Ways Centre.jpg"
      ],
      [
        "File:Globe of Earth, signed J Blaen, 1602, City of Prague Museum, 200489.jpg"
      ]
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
      "Ben Franklin wondered: is lightning a giant electric spark?",
      "In a storm, he flew a kite with a metal key on the string.",
      "A spark jumped from the key. Lightning is electricity!",
      "It was very dangerous. Never, ever try it!",
      "He invented the lightning rod to keep buildings safe."
    ],
    "story": [
      "In the 1700s, lightning was a terrible danger. It struck church towers and houses and set them on fire, and nobody knew how to stop it. Many people rang church bells during storms, believing the sound would drive the lightning away. Bell-ringers, standing in tall towers holding wet ropes, were sometimes killed.",
      "In Philadelphia, a printer and inventor named Benjamin Franklin had been experimenting with electricity, which people made by rubbing glass tubes and stored in special jars. The sparks crackled and snapped, and they were bright and zigzagged. Franklin thought: lightning looks just like a giant version of that spark. Maybe lightning is electricity.",
      "He suggested a way to test it, using a tall iron rod to draw electricity down from a storm cloud. In May 1752, scientists in France tried his experiment and it worked. That summer, Franklin, who didn’t have a tall enough building, tried a different way. During a thunderstorm, he and his grown-up son William flew a silk kite with a pointed wire at the top. At the bottom of the wet string, Franklin tied a metal key, and he held the kite by a dry silk ribbon while standing in a doorway to stay dry.",
      "As the storm passed over, the loose threads of the string began to stand on end. Franklin moved his knuckle near the key, and a spark jumped across. Lightning was electricity.",
      "It was terribly dangerous. If lightning had struck the kite directly, Franklin would almost certainly have been killed, and the next year a scientist in Russia was killed doing a similar experiment. Nobody should ever try it.",
      "Franklin put his discovery to use straight away. He invented the lightning rod: a pointed metal rod on top of a building, connected by a wire down into the ground. When lightning strikes, the electricity runs harmlessly down the wire into the earth instead of through the wooden roof. Lightning rods spread across America and Europe and saved countless buildings. You can still see them on church spires and tall buildings today."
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
      "A French scientist named Lavoisier called the gas oxygen.",
      "Oxygen is in the air we breathe, every moment of every day!"
    ],
    "story": [
      "In the 1770s, scientists knew that air was needed for fires to burn and for animals to breathe, but nobody knew what air actually was. Most chemists believed that burning things gave off an invisible substance they called \"phlogiston.\"",
      "In England, a minister and scientist named Joseph Priestley loved experimenting with \"airs,\" as gases were called then. In August 1774, he took a red powder made from mercury, put it under a glass jar, and focused sunlight on it with a big lens, the way you might focus sunlight with a magnifying glass. The powder gave off a gas.",
      "Priestley put a candle in the gas, and it burned with a dazzling, extra-bright flame. He put a mouse in a sealed jar of the gas, and it stayed lively far longer than a mouse in a jar of ordinary air. Then he breathed some himself. His chest, he wrote, felt \"peculiarly light and easy,\" and he joked that it might one day become a fancy luxury.",
      "That autumn, Priestley visited Paris and described his new air at a dinner with a brilliant French chemist, Antoine Lavoisier. Lavoisier repeated the experiments, but he did something Priestley didn’t: he weighed everything, very precisely, with the help of his wife Marie-Anne, who kept his records and drew his equipment. He showed that when things burn, they don’t lose phlogiston. They combine with part of the air, and get heavier. That part of the air was Priestley’s gas, and Lavoisier named it oxygen.",
      "It was the beginning of modern chemistry. (A Swedish chemist, Carl Scheele, had actually made oxygen a little earlier, but his report was published late.) Both Priestley and Lavoisier were caught up in the revolutions of their time: an angry mob burned Priestley’s house and laboratory, and he moved to America, while Lavoisier was executed during the French Revolution. Oxygen makes up about a fifth of the air, and every breath you take brings it into your body."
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
        "File:Forest and river, air and water.jpg"
      ]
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
      "He stacked metal discs with salty cloth in between.",
      "It was the first battery!"
    ],
    "story": [
      "In the 1780s, in Bologna, Italy, a doctor named Luigi Galvani was studying frogs. One day, as an assistant touched a frog’s leg with a metal scalpel near a machine making electric sparks, the dead frog’s leg suddenly kicked.",
      "Galvani was fascinated. He tried again and again. He found the legs would twitch during thunderstorms, and even on a clear day when he hung them by brass hooks on an iron railing. Galvani decided the electricity must come from the frog itself. He called it \"animal electricity,\" a hidden life force stored in the body.",
      "Another Italian scientist, Alessandro Volta, read Galvani’s work and was excited at first. But the more he experimented, the more he disagreed. The legs twitched when they touched two different metals, he noticed. Maybe the electricity came from the metals, and the frog’s leg was just a very sensitive detector. Volta tested this on himself: when he put a piece of silver and a piece of tin on his tongue and touched them together, he felt a sour tingle.",
      "The two scientists argued for years. To prove his point, Volta built something new. In 1800, he made a tall stack of discs: copper, then zinc, then a piece of cardboard soaked in salty water, then copper, zinc, cardboard, again and again. Connect a wire from the top to the bottom, and electricity flowed, steadily, for as long as the stack lasted. It was the first battery.",
      "Suddenly scientists had a steady supply of electricity to experiment with, and discoveries came fast. The volt, the unit we use to measure batteries, is named after Volta. And Galvani was partly right after all: our nerves and muscles really do work with tiny electrical signals. You can even make a little battery yourself, from a lemon, a copper coin and a zinc-coated nail."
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
        "File:Voltaic pile 2.jpg"
      ],
      [
        "File:Batteries.jpg"
      ]
    ]
  },
  {
    "id": "michael-faraday-electromagnetic-induction-1831",
    "title": "Making Electricity with Magnets",
    "chapter": "Physics and Chemistry",
    "year": 1831,
    "when": "1831",
    "kids": [
      "Michael Faraday was a poor boy who worked for a bookbinder.",
      "He read the science books he was binding, and he loved them.",
      "He got a job washing bottles for a famous scientist, and learned everything.",
      "People knew electricity could make a magnet. Could a magnet make electricity?",
      "He pushed a magnet into a coil of wire, and electricity flowed!",
      "Power stations still make electricity this way today."
    ],
    "story": [
      "Michael Faraday was born in 1791 into a poor family in London; his father was a blacksmith. He left school early, and at fourteen he became an apprentice to a bookbinder. It turned out to be the perfect job for him: he read the books he was binding, especially the ones about science, and did experiments in the back of the shop with whatever he could afford.",
      "When he was twenty, a customer gave him tickets to hear lectures by Humphry Davy, the most famous scientist in London. Faraday wrote careful notes, bound them into a beautiful book, and sent it to Davy, asking for a job. A few months later, Davy needed an assistant, and Faraday got the chance he had dreamed of. He started by washing bottles.",
      "In 1820, a Danish scientist discovered that an electric current flowing through a wire could make a nearby compass needle swing. Electricity could make magnetism. Faraday asked the opposite question: could magnetism make electricity? For years, nothing worked.",
      "Then, in the summer of 1831, he wound two coils of wire around an iron ring. When he switched on the current in one coil, the needle on a meter attached to the other coil flickered, just for a moment. A few weeks later, he pushed a bar magnet into a coil of wire, and the needle jumped. Pulled it out, and it jumped the other way. A moving magnet made electricity flow.",
      "Faraday quickly built a copper disc that spun between the poles of a magnet and made a steady current, the first electric generator. He had no university education and very little mathematics, so he explained his ideas with drawings of invisible \"lines of force\" around magnets, an idea that later scientists turned into the theory of electricity and magnetism we use today.",
      "Every power station, whether it burns coal, uses falling water, or catches the wind, still works on Faraday’s discovery: spin magnets near coils of wire, and electricity flows. The lights in your home come from an idea a bookbinder’s apprentice proved in 1831."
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
        "File:Antique-books-woodward.jpg"
      ],
      [
        "File:M Faraday Lab H Moore.jpg"
      ],
      [
        "File:Horseshoe magnet metal shavings.jpg"
      ],
      [
        "File:Induction experiment.png"
      ],
      [
        "File:2013-10-03 Fierza Hydroelectric Power Station, Albania 0632.jpg"
      ]
    ]
  },
  {
    "id": "mendeleev-periodic-table-gallium",
    "title": "The Table of Elements",
    "chapter": "Physics and Chemistry",
    "year": 1869,
    "when": "1869",
    "kids": [
      "Everything is made of building blocks called elements.",
      "Dmitri Mendeleev wrote each element on a card.",
      "He moved the cards around and saw a pattern!",
      "He left gaps for elements nobody had found yet.",
      "Then one was found: gallium, a metal that melts in your hand!",
      "Today his table hangs in classrooms all over the world."
    ],
    "story": [
      "Everything around you, from your shoes to the air, is made of a small number of basic substances called elements, such as iron, oxygen, gold and carbon. By the 1860s, chemists had found more than sixty of them. They had all sorts of different weights and behaviours, and nobody could see any order to them.",
      "In St. Petersburg, Russia, a chemistry professor named Dmitri Mendeleev was writing a textbook and needed a sensible way to organise the elements. He wrote each element’s name, weight and properties on a separate card. Then, the story goes, he laid them out on a table and moved them around, the way he liked to play patience, a card game for one player.",
      "When he lined the elements up in order of weight, he saw a pattern. Every so often, the properties repeated: elements that behaved alike turned up at regular intervals, like the notes of a scale repeating up a piano. In 1869 he arranged them in a table, with similar elements in the same column.",
      "Here is what made Mendeleev brave. In some places the pattern didn’t fit, unless he left a gap. So he left gaps, and he announced that those gaps were elements nobody had discovered yet. He even predicted what they would be like: how heavy, how dense, what they would combine with.",
      "In 1875, a French chemist discovered a new metal and named it gallium. It sat right in one of Mendeleev’s gaps. But the French chemist measured its density and got a different number from Mendeleev’s prediction. Mendeleev wrote to him and said, in effect, \"Measure it again.\" The chemist did, with a purer sample, and Mendeleev’s number was right. Two more of his missing elements were found in the following years, and they matched too.",
      "Today the periodic table has 118 elements, and it hangs on the wall of nearly every chemistry classroom in the world. One of the elements is named mendelevium in his honour. And gallium turned out to be wonderful in another way: it melts at about 30 degrees Celsius, so a piece of it will melt in your hand."
    ],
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
    "kidPictures": [
      [
        "File:The Elements Sampled light.jpg"
      ],
      [
        "File:Mendeleev law.jpg"
      ],
      [
        "File:First Version of the Periodic Table.gif"
      ],
      [
        "File:Mendeleev's periodic table (1869 year).jpg"
      ],
      [
        "File:Gallium crystals 1.JPG"
      ],
      [
        "File:Periodic table HMNS.jpg"
      ]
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
      "He took a picture of his wife’s hand. It showed her bones and her ring!",
      "He called them X-rays, because X means “unknown.”",
      "Today, doctors use X-rays to see broken bones."
    ],
    "story": [
      "On the evening of November 8, 1895, a German physicist named Wilhelm Röntgen was working alone in his darkened laboratory in Würzburg. He was experimenting with a glass tube that glowed when electricity passed through it. To block that glow, he had covered the tube completely in black cardboard.",
      "When he switched the current on, he noticed something strange: a screen coated with a special chemical, lying on a bench across the room, began to glow. No light could be escaping from the covered tube. Something invisible was crossing the room.",
      "Röntgen didn’t tell anyone. For weeks he ate and even slept in his laboratory, testing the mysterious rays. They passed through paper, wood, cloth and even a thick book. Metal stopped them. And when he held his hand in front of the screen, he saw something astonishing: the dark shadows of the bones inside his own fingers.",
      "Just before Christmas, he asked his wife, Anna Bertha, to put her hand on a photographic plate while he switched on the rays. The picture showed her finger bones and her wedding ring as a dark band. She is said to have exclaimed, \"I have seen my death!\" It was the first X-ray photograph of a human body. He called the rays X-rays, because in mathematics \"x\" stands for something unknown.",
      "When Röntgen announced his discovery, the news flew around the world. Within weeks, doctors were using X-rays to find broken bones and swallowed objects without cutting anyone open. Röntgen refused to patent his discovery so that everyone could use it, and he won the very first Nobel Prize in Physics. Early on, people didn’t realise X-rays could be harmful in large doses, and some were badly burned; today X-ray machines use tiny, carefully controlled amounts."
    ],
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
        "File:Anteroposterior ankle radiograph showing the comminuted Salter-Harris three distal tibia fracture, with a depressed articular ‘die-punch’fragment.jpg"
      ]
    ]
  },
  {
    "id": "discovery-of-radioactivity-becquerel-curies",
    "title": "Mysterious Rays from a Rock",
    "chapter": "Physics and Chemistry",
    "year": 1896,
    "when": "1896",
    "kids": [
      "Henri Becquerel had a glowing rock that contained uranium.",
      "It was cloudy, so he put the rock and a wrapped photo plate in a dark drawer.",
      "Later, the plate showed a picture anyway! The rock gave off invisible rays.",
      "Marie and Pierre Curie wanted to know more.",
      "They boiled and stirred tonnes of this rock in an old shed.",
      "They found new elements. One, called radium, glowed in the dark!"
    ],
    "story": [
      "In early 1896, all of Europe was talking about X-rays. In Paris, a scientist named Henri Becquerel wondered whether some glowing minerals might give off X-rays too. He had crystals containing uranium, which glowed after sitting in sunlight. His plan: wrap a photographic plate in thick black paper, put the crystals on top, leave them in the sunshine, and see if anything got through the paper.",
      "It worked: the plates showed faint shapes of the crystals. But at the end of February the sky turned grey for days, so Becquerel put the plates and crystals away in a dark drawer to wait for the sun. On March 1, for reasons he never fully explained, he developed the plates anyway. He expected nothing. Instead, the shapes were sharp and dark. The sunlight had nothing to do with it. The uranium was giving off invisible rays all by itself, all the time.",
      "A young Polish scientist living in Paris, Marie Curie, chose these mysterious rays for her doctor’s research. She found that a black ore called pitchblende gave off far more rays than its uranium alone could explain. Something else, something even more powerful, must be hidden inside.",
      "Marie and her husband Pierre set out to find it. They worked in a leaky, freezing shed, grinding, dissolving and boiling tonnes of pitchblende, stirring vats with an iron rod nearly as tall as Marie. In 1898 they announced two new elements: polonium, named after Marie’s homeland, Poland, and radium. Radium gave off so much energy that it glowed in the dark; Marie wrote that the little tubes on their shelves looked like faint fairy lights. She invented a word for what these elements did: radioactivity.",
      "Marie Curie became the first woman to win a Nobel Prize, and later the first person to win two. Radioactivity helped scientists discover what is inside atoms, and doctors began using it to treat cancer. But nobody yet understood how dangerous it was. The Curies handled radium with bare hands, and both became ill from it. Marie’s notebooks are still so radioactive today that they are kept in lead-lined boxes, and visitors must sign a form before reading them."
    ],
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
      "Uraninite"
    ],
    "kidPictures": [
      [
        "File:Pichblende.jpg"
      ],
      [
        "File:Drilled tenon (perhaps used to close the drawer of gameboard S 8451-01), wood - Museo Egizio (Turin) S 8451 03 p03.jpg"
      ],
      [
        "File:Becquerel plate.jpg"
      ],
      [
        "File:Marie Curie's chemistry lab, Musée Curie.jpg"
      ],
      [
        "File:Pitchblende schlema-alberoda.JPG"
      ],
      [
        "File:Radium Dial.jpg"
      ]
    ]
  },
  {
    "id": "rutherford-gold-foil-nucleus-1909",
    "title": "What’s Inside an Atom?",
    "chapter": "Physics and Chemistry",
    "year": 1909,
    "when": "1909",
    "kids": [
      "Everything is made of tiny atoms. But what’s inside an atom?",
      "Scientists fired tiny particles at a very thin sheet of gold.",
      "Almost all of them went straight through.",
      "But a few bounced right back!",
      "So an atom has a tiny, heavy middle, called the nucleus.",
      "If an atom were as big as a stadium, the middle would be the size of a pea!"
    ],
    "story": [
      "By the early 1900s, scientists knew that everything is made of atoms, and that atoms contain tiny particles called electrons. But what did the inside of an atom look like? A popular idea was the \"plum pudding\": a soft, spread-out ball of positive stuff, with electrons dotted through it like raisins in a pudding.",
      "At the University of Manchester, the physicist Ernest Rutherford set his assistant Hans Geiger and a young student, Ernest Marsden, to test it. They fired alpha particles, tiny fast bullets shot out by radioactive materials, at a sheet of gold beaten so thin it was only a few hundred atoms thick. In a dark room, they watched through a microscope for the tiny flashes of light each particle made when it hit a special screen, and counted them, one by one, for hours.",
      "If atoms were soft puddings, the bullets should punch straight through, hardly bent at all. And almost all of them did. But Rutherford asked Marsden to look for particles bouncing backwards, just in case. To everyone’s amazement, a very few did. Roughly one in every eight thousand came flying back off the gold.",
      "Rutherford said it was \"almost as incredible as if you fired a fifteen-inch shell at a piece of tissue paper and it came back and hit you.\" The only explanation was that each atom has a tiny, heavy, concentrated centre, which he named the nucleus, with the electrons far outside it. Almost all of an atom is empty space.",
      "How empty? If an atom were blown up to the size of a big sports stadium, the nucleus would be about the size of a pea in the middle, and the electrons would be like specks of dust in the far seats. Everything around you, including you, is mostly empty space, held together by electric forces."
    ],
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
      "Rutherford model",
      "Atomic nucleus"
    ],
    "kidPictures": [
      [
        "File:Atom cartoon.png"
      ],
      [
        "File:Pure Gold Foil (Talai Warq or Sonay Ka Warq).JPG"
      ],
      [
        "File:Geiger-Marsden apparatus 2 CGI mock-up.jpg"
      ],
      [
        "File:Geiger-Marsden experiment expectation and result.svg - (Indonesia).png"
      ],
      [
        "File:Rutherford-atom-for-carbon lg.jpg"
      ],
      [
        "File:National Stadium Warsaw aerial view 2.jpg"
      ]
    ]
  },
  {
    "id": "splitting-the-atom-meitner-frisch-1938",
    "title": "Splitting the Atom",
    "chapter": "Physics and Chemistry",
    "year": 1938,
    "when": "1938",
    "kids": [
      "Lise Meitner was a scientist who studied tiny atoms.",
      "She had to escape from Germany to Sweden, with just a small suitcase.",
      "Her friend sent a puzzling letter: uranium had turned into barium!",
      "On a snowy walk, Lise and her nephew worked out the answer.",
      "The atom had split in two, like a wobbly water drop!",
      "Splitting atoms makes huge amounts of energy, used in power stations today."
    ],
    "story": [
      "For thirty years, the Austrian physicist Lise Meitner worked in Berlin with the chemist Otto Hahn, studying what happens inside atoms. In the 1930s, scientists had discovered a new tool, the neutron, a tiny particle with no electric charge that could slip into the heart of an atom. They fired neutrons at uranium, the heaviest natural element, expecting to make slightly heavier elements.",
      "Meitner came from a Jewish family, and after Nazi Germany took over Austria in 1938 she was in danger. In July, with the help of friends, she slipped across the border with little more than a small suitcase and escaped to Sweden.",
      "In December 1938, Hahn and his assistant Fritz Strassmann found something baffling. After hitting uranium with neutrons, their sample contained barium, an element only about half as heavy. That seemed impossible. Hahn wrote to Meitner for help.",
      "Meitner’s nephew Otto Frisch, also a physicist, came to visit her for Christmas in a small Swedish village. They went for a walk in the snowy woods, Frisch on skis and Meitner on foot, talking about Hahn’s letter. They sat down on a tree trunk, and Meitner pulled out scraps of paper and began calculating.",
      "They pictured the uranium nucleus as a wobbling drop of water. A neutron could set it wobbling so hard that it stretched into a dumbbell shape and pinched in two, like a drop splitting. When they added up the weights, the two pieces were a tiny bit lighter than the original. Using Einstein’s famous equation, that missing weight turned into an enormous amount of energy. Frisch borrowed a word from biology, where cells divide, and called it fission.",
      "The discovery changed the world. Splitting atoms could release huge amounts of energy, which is used today in nuclear power stations, but also in the atomic bombs built during the Second World War. Meitner refused to work on the bomb. In 1944, Otto Hahn alone received the Nobel Prize for the discovery, which many scientists consider a great injustice. Element 109 is named meitnerium in her honour."
    ],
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
    "kidPictures": [
      [
        "File:Hospital laboratory 1930s.tif"
      ],
      [
        "File:Belber Suitcase.jpg"
      ],
      [
        "File:Letter in Fanny Longfellow's handwriting signed by Santa Claus to Ernest Longfellow, 24 December 1854 (ec3f701e-b2ce-4035-984d-092dd69f79ac).jpg"
      ],
      [
        "File:Small footpath in the snowy forest in Tuntorp 2.jpg"
      ],
      [
        "File:Water drop 001.jpg"
      ],
      [
        "File:De Molen (windmill) and the nuclear power plant cooling tower in Doel, Belgium (DSCF3859).jpg"
      ]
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
      "Scientists in London didn’t believe him, until they saw them too.",
      "Today we call them microbes. They are everywhere!"
    ],
    "story": [
      "In the 1670s, in the Dutch town of Delft, there lived a cloth merchant named Antonie van Leeuwenhoek. Cloth sellers used small magnifying glasses to count the threads in fabric, and Leeuwenhoek became fascinated by lenses. He taught himself to make tiny ones, little beads of glass no bigger than a lentil, which he mounted between two small metal plates. You held one right up to your eye, almost touching it. His best lenses made things look more than two hundred times bigger, far better than any other microscope of his time.",
      "He looked at everything: the eye of a bee, a strand of hair, a drop of blood. One day in 1674 he collected some cloudy water from a lake near Delft and looked at a drop. It was full of life. Tiny creatures were swimming, spinning and wriggling everywhere, so small that thousands of them could fit in a grain of sand. Nobody had ever seen anything like them. He called them \"animalcules,\" which means little animals.",
      "He kept looking. He found them in rainwater that had stood in a pot, in water with crushed pepper soaked in it, and in the white stuff he scraped from between his own teeth. \"There are more animals living in the scum on the teeth in a man’s mouth,\" he wrote, \"than there are men in a whole kingdom.\" Some of what he saw were bacteria, which no person had ever seen before.",
      "He wrote long, chatty letters about his discoveries to the Royal Society, the group of scientists in London. In 1676 he described the tiny animals in pepper water. The scientists didn’t believe him. Their own microscopes showed nothing of the kind, and Leeuwenhoek kept his lens-making methods secret. So he asked eight respectable people in Delft, including ministers and a lawyer, to look through his lenses and sign letters saying they had seen the creatures with their own eyes.",
      "Finally, in November 1677, the scientist Robert Hooke built a microscope strong enough and showed the members of the Royal Society the little animals swimming in pepper water. They were convinced. A few years later they made Leeuwenhoek, the cloth seller who had never been to university, one of their members.",
      "Leeuwenhoek kept looking through his lenses until he died at ninety, writing hundreds of letters. He had opened a door into a hidden world. Two hundred years later, scientists like Louis Pasteur showed that some of those tiny living things cause diseases, and that many others are helpful and keep us alive."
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
        "File:Gresham College from Record of RS.jpg"
      ],
      [
        "File:Diatoms through the microscope.jpg"
      ]
    ]
  },
  {
    "id": "mary-anning-ichthyosaur",
    "title": "The Sea Dragon in the Cliff",
    "chapter": "Living Things",
    "year": 1811,
    "when": "1811",
    "kids": [
      "Mary Anning lived by the sea, under cliffs full of fossils.",
      "After storms, she searched the beach for stony shells and bones.",
      "Her brother found a strange skull with a long, toothy snout.",
      "Mary, who was about twelve, found the rest of the skeleton!",
      "It was a sea reptile from the time of the dinosaurs.",
      "Mary became one of the greatest fossil hunters ever."
    ],
    "story": [
      "Mary Anning was born in 1799 in Lyme Regis, a small seaside town in the south of England. The cliffs there are made of soft grey rock full of fossils: curly ammonite shells, stony \"devil’s fingers\" and bones. Every winter storms tore at the cliffs, and chunks fell onto the beach, uncovering new fossils. Mary’s father, a carpenter, collected them with his children and sold them to tourists as curiosities.",
      "When Mary was eleven, her father died and left the family poor and in debt. Hunting fossils became the way they earned money. It was hard and dangerous work. The best time to look was right after a storm, before the sea washed the new finds away, and the cliffs could collapse without warning.",
      "In 1811 Mary’s older brother Joseph found a strange skull in the cliff, about four feet long, with a long snout full of teeth and a huge eye socket. It looked a bit like a crocodile’s. A year later, Mary, who was about twelve, found the rest of the skeleton, and the family hired workers to dig it out of the rock. It was a long, sleek animal with paddles instead of legs. Nobody had seen anything like it. It was later named Ichthyosaurus, \"fish lizard\": a sea reptile that lived at the same time as the dinosaurs, around two hundred million years ago.",
      "Mary kept searching for the rest of her life, and she became one of the best fossil hunters in the world. In 1823 she found the first complete skeleton of a plesiosaur, a sea reptile with a tiny head on a very long neck. Some experts were so surprised they thought it was a fake, until they checked it and agreed she was right. In 1828 she found the first flying reptile ever discovered in Britain.",
      "Famous scientists came to Lyme Regis to walk the beach with her and to learn from her. But as a woman, she was not allowed to join the scientific societies, and the men who bought her fossils usually wrote about them without mentioning her name. Mary didn’t stop. She read everything she could, cut open modern fish and animals to understand the bones she found, and knew more than many of the experts.",
      "Her discoveries helped convince people that the Earth is very old, and that whole kinds of animals had lived and then disappeared long before people. Today her fossils are in the Natural History Museum in London, and there is a statue of her in Lyme Regis, with her hammer and her dog. Some people say the tongue twister \"She sells seashells by the seashore\" was written about her, but nobody knows if that is true."
    ],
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
    "kidPictures": [
      [
        "File:Lias Cliff, West of Lyme Regis - geograph.org.uk - 771487.jpg"
      ],
      [
        "File:Ammonite Fossil at Lyme Regis in England.jpg"
      ],
      [
        "File:Ichthyosaurus sp. skull.jpg"
      ],
      [
        "File:Ichthyosaurus sp 2.jpg"
      ],
      [
        "File:Ichthyosaur hharder.png"
      ],
      [
        "File:Mary Anning painting.jpg"
      ]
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
      "He wondered: do living things slowly change?",
      "Another explorer, Alfred Russel Wallace, had the same idea!",
      "Their idea explains how all living things are related."
    ],
    "story": [
      "In 1831, a young Englishman named Charles Darwin set off on a ship called HMS Beagle. He was twenty-two. The ship was going to map the coasts of South America, and Darwin went along as a naturalist, collecting rocks, plants, insects, birds and fossils. The voyage was supposed to take two years. It took nearly five, and went all the way around the world.",
      "In 1835 the Beagle stopped at the Galápagos Islands, far out in the Pacific Ocean. There were giant tortoises, lizards that swam in the sea, and birds so tame they let people walk right up to them. A local official told Darwin he could tell which island a tortoise came from just by the shape of its shell. Darwin noticed that the mockingbirds were different from island to island too. Back home, a bird expert showed him that the plain little birds he had collected there were many different kinds of finches, each with a beak suited to a different food.",
      "Why would each island have its own kind? Darwin began to think that living things change over many generations. Animals have many more babies than can survive. Each one is a little different. The ones whose differences help them, like a beak just right for the seeds on their island, are more likely to survive and pass those differences to their young. Over a very long time, this can make new kinds of animals. He called it natural selection. In his notebook he drew a little branching tree, and above it wrote: \"I think.\"",
      "But Darwin knew his idea would upset many people, and he wanted to be sure. For twenty years he gathered evidence. He bred pigeons, studied barnacles, and wrote to experts all over the world, but he didn’t publish.",
      "Then, in June 1858, a letter arrived from Alfred Russel Wallace, a naturalist collecting animals on the islands of Southeast Asia. Wallace had worked out the very same idea, while lying sick with fever. Darwin was stunned. Friends arranged for both men’s ideas to be presented together at a meeting in London that July. Wallace was gracious about it for the rest of his life, and the two men respected each other.",
      "The next year, 1859, Darwin finally published his book, On the Origin of Species. It was a sensation and caused fierce arguments. Today the idea that living things change over time, and are all related, like twigs on one enormous tree, is the foundation of modern biology."
    ],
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
        "File:Magnificent Bird of Paradise Mivart.png"
      ],
      [
        "File:Tree of life by Haeckel.jpg"
      ]
    ]
  },
  {
    "id": "the-bone-wars-cope-and-marsh",
    "title": "The Great Dinosaur Race",
    "chapter": "Living Things",
    "year": 1872,
    "when": "1870s–1890s",
    "kids": [
      "Two fossil hunters, Cope and Marsh, started out as friends.",
      "Cope put a sea reptile’s head on the end of its tail. Oops!",
      "Marsh pointed out the mistake, and they became enemies.",
      "They raced to dig up dinosaur bones in the American West.",
      "They found Stegosaurus, Triceratops, and many more!",
      "Their dinosaurs are still in museums today."
    ],
    "story": [
      "In the 1860s, two American scientists named Edward Drinker Cope and Othniel Charles Marsh were friends. Both loved fossils, and they even named animals after each other. But they were also both proud and competitive, and the friendship soured.",
      "One famous quarrel began with a sea reptile called Elasmosaurus, with a very long neck. When Cope put its skeleton together, he put the head on the end of the tail. Marsh noticed the mistake and made sure people knew about it. Cope was so embarrassed he tried to buy back every copy of the article showing his error. After that, the two men were enemies.",
      "In the 1870s, railways opened up the American West, and huge fossil beds were found in places like Colorado and Wyoming. Cope and Marsh both rushed to claim them. They hired teams of diggers, bribed each other’s workers, spied on each other’s quarries, and were said to have smashed fossils to keep them away from the other. They raced to name new dinosaurs first, sometimes sending descriptions by telegram.",
      "Their race caused mistakes. Marsh put the wrong head on a big long-necked dinosaur he called Brontosaurus, and for decades museums showed it with a head that belonged to a different animal.",
      "But the race also found an amazing number of dinosaurs. Between them, Cope and Marsh named more than a hundred and thirty new kinds of prehistoric animals, including Stegosaurus, Triceratops, Allosaurus and Diplodocus. Before them, only a handful of dinosaurs were known in America.",
      "The feud ruined them both. In 1890 they attacked each other in the newspapers, and both spent their fortunes. But their fossils filled museums, and the dinosaurs they found are the ones children love today."
    ],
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
    "kidPictures": [
      [
        "File:Washakie Badlands, Wyoming - NARA - 519556.jpg"
      ],
      [
        "File:Cope Elasmosaurus.jpg"
      ],
      [
        "File:Elasmosaurus skeletal.png"
      ],
      [
        "File:Como Bluff.jpg"
      ],
      [
        "File:Stegosaurus skeleton at National Museum of Scotland.jpg"
      ],
      [
        "File:Peabody Museum of Natural History - Triceratops and Friends.jpg"
      ]
    ]
  },
  {
    "id": "martha-last-passenger-pigeon",
    "title": "The Last Passenger Pigeon",
    "chapter": "Living Things",
    "year": 1914,
    "when": "1914",
    "kids": [
      "Long ago, flocks of passenger pigeons filled the sky.",
      "There were billions of them. People thought they could never run out.",
      "But too many were caught, and their forests were cut down.",
      "Soon, only a few were left, living in zoos.",
      "The very last one was named Martha.",
      "Her story taught people to protect wild animals."
    ],
    "story": [
      "Two hundred years ago, the passenger pigeon was probably the most common bird in North America, and maybe in the whole world. There were billions of them. They traveled in enormous flocks that could take hours, or even days, to pass overhead. The bird artist John James Audubon wrote that in 1813 a flock darkened the sky like an eclipse, and the beating of their wings sounded like thunder.",
      "People thought there were so many that they could never run out. In the 1800s, as cities grew and railways spread, hunters followed the flocks and caught them by the million, packing them into barrels and sending them by train to be sold as cheap food. At the same time, the great forests where the pigeons nested and fed were being cut down for farms.",
      "Passenger pigeons needed to live in huge crowds. When the flocks became small, they stopped nesting successfully. The numbers fell faster than anyone expected. By the 1890s, wild passenger pigeons were rare. The last confirmed wild one was shot in 1900.",
      "A few lived on in zoos. One of them, at the Cincinnati Zoo in Ohio, was a female named Martha, after Martha Washington. By 1910 she was the only passenger pigeon left in the world. The zoo offered a reward to anyone who could find her a mate, but no one ever did. Visitors came to see her, and she became famous.",
      "On September 1, 1914, at about one o’clock in the afternoon, Martha died of old age. She was around twenty-nine. A whole kind of bird, once so many that they filled the sky, was gone forever. Her body was sent to the Smithsonian museum in Washington, where she can still be seen.",
      "Martha’s story changed how people thought about nature. It showed that even something there seems to be endless of can disappear, and it helped lead to new laws to protect wild birds. Since then, people have saved many animals that were in trouble, like the bald eagle and the American bison."
    ],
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
    "kidPictures": [
      [
        "File:Flock of passenger pigeons.jpg"
      ],
      [
        "File:John J. Audubon - Passenger Pigeon - Google Art Project.jpg"
      ],
      [
        "File:Passenger pigeon shoot.jpg"
      ],
      [
        "File:Lake at the Zoo, Cincinnati, Ohio (NYPL b12647398-69529).tiff"
      ],
      [
        "File:Martha last passenger pigeon 1912.jpg"
      ],
      [
        "File:Weisskopf Seeadler haliaeetus leucocephalus 8 amk.jpg"
      ]
    ]
  },
  {
    "id": "rediscovery-of-the-coelacanth-1938",
    "title": "The Fish from the Age of Dinosaurs",
    "chapter": "Living Things",
    "year": 1938,
    "when": "1938",
    "kids": [
      "Scientists thought coelacanth fish had died out with the dinosaurs.",
      "Then, in 1938, a fishing boat came into a harbor in South Africa.",
      "A museum curator found a strange blue fish in the catch.",
      "It had fins that stuck out almost like little legs.",
      "It was a living coelacanth! A fish from the age of dinosaurs.",
      "They still live today, deep in the ocean."
    ],
    "story": [
      "Coelacanths are an ancient kind of fish. Scientists knew them from fossils in rocks hundreds of millions of years old, but the youngest fossils were about sixty-six million years old, from the time of the last dinosaurs. Everyone thought coelacanths had died out then.",
      "In 1938, Marjorie Courtenay-Latimer was the curator of a small museum in East London, a port town in South Africa. She was thirty-two, loved nature, and had asked the local fishermen to call her whenever they caught something unusual. On December 22, 1938, Captain Hendrik Goosen’s fishing boat came in, and she went down to the dock to look at the catch.",
      "Under a pile of fish, she saw a blue fin. She pulled out a big fish, about five feet long, steel blue with shining white spots. It had heavy scales like armor and strange fins that stuck out on stalks, almost like little legs. She had never seen anything like it. She loaded it into a taxi, after arguing with the driver, and took it back to the museum.",
      "It was summer in South Africa, and the fish was starting to rot. She couldn’t find a fridge big enough, so she had it stuffed to save what she could. She made a sketch and sent it to a fish expert named James Leonard Brierley Smith, a chemistry teacher who studied fish. He was away on holiday and didn’t get her letter until January.",
      "When Smith saw the drawing, he could hardly believe it. When he finally saw the fish in February, he said he would not have been more amazed if he had met a dinosaur walking down the street. It was a living coelacanth, a \"living fossil\" from a family everyone thought had vanished sixty-six million years earlier. He named it Latimeria, after Marjorie.",
      "For fourteen years, no one could find another. Smith put up reward posters around the Indian Ocean, and in 1952 a second coelacanth was caught near the Comoro Islands. Today we know they live in deep, dark water and hide in underwater caves during the day. Some of them can live for about a hundred years."
    ],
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
    "kidPictures": [
      [
        "File:Coelacanth from Painten.jpg"
      ],
      [
        "File:'Trawlers' c.1935 (RAHS-Osborne Photograph Collection) (22171006342).jpg"
      ],
      [
        "File:Latimeria chalumnae (model) (coelacanth) 1 (15695435636).jpg"
      ],
      [
        "File:Coelacanth model, Devonian - Houston Museum of Natural Science - DSC01709.JPG"
      ],
      [
        "File:Coelacanth off Pumula on the KwaZulu-Natal South Coast, South Africa, on 22 November 2019.png"
      ],
      [
        "File:LightningVolt Deep Blue Sea.jpg"
      ]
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
      "She saw a chimp poke a stick into a termite mound.",
      "He pulled it out covered in termites, and ate them!",
      "People had thought only humans could make tools."
    ],
    "story": [
      "In 1960, a twenty-six-year-old Englishwoman named Jane Goodall arrived at Gombe, a forest on the shore of Lake Tanganyika, in what is now Tanzania. She had no university degree. She had loved animals since she was a little girl and had saved money to travel to Africa, where the famous scientist Louis Leakey hired her to study wild chimpanzees. The authorities would not let a young woman live in the forest alone, so for the first months her mother came with her.",
      "At first the chimpanzees ran away whenever they saw her. For months she climbed the steep hills every day and sat quietly, watching through binoculars from far away. Slowly, the chimps got used to her and let her come a little closer.",
      "The first one to trust her was an older male with a grey chin. She named him David Greybeard. Most scientists gave the animals they studied numbers, not names, but Jane saw each chimpanzee as an individual with its own personality.",
      "One day in late 1960, she watched David Greybeard crouching by a termite mound. He picked a long stem of grass, poked it into a hole in the mound, and pulled it out covered with termites, which he ate. Then she saw him pick a leafy twig and strip off the leaves to make it into a tool. Scientists had believed that only humans made tools. Here was a wild animal doing it.",
      "She sent a telegram to Louis Leakey with the news. He replied that now they would have to change the meaning of \"tool\", or change the meaning of \"human\", or accept chimpanzees as humans.",
      "Jane Goodall kept studying the Gombe chimpanzees for decades, and scientists still study them today, making it one of the longest studies of wild animals ever. She discovered that chimpanzees hunt, hug, kiss, comfort each other and have families and friendships. Later she spent her life traveling the world, teaching people to protect chimpanzees and their forests."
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
        "File:Termite mound-Tanzania.jpg"
      ],
      [
        "File:Stick tool use by chimpanzees.png"
      ],
      [
        "File:Chimpanzee mother with baby.jpg"
      ]
    ]
  },
  {
    "id": "lucy-and-laetoli-footprints",
    "title": "The First Upright Walkers",
    "chapter": "Living Things",
    "year": 1974,
    "when": "1974",
    "kids": [
      "How long ago did our ancestors start walking on two legs?",
      "In 1974, scientists spotted a small bone in the dusty ground.",
      "They found much of a skeleton, and named her Lucy.",
      "Lucy lived more than three million years ago, and walked upright!",
      "Later, scientists found footprints pressed into old volcano ash.",
      "They look a lot like your footprints!"
    ],
    "story": [
      "People walk on two legs. Chimpanzees and gorillas, our closest animal relatives, mostly walk on all fours. Scientists wondered: when did our ancient ancestors first start walking upright? Did they first grow big brains, and then stand up? Or the other way around? Two discoveries in East Africa helped answer it.",
      "On November 24, 1974, scientists Donald Johanson and Tom Gray were searching a dry, crumbly gully near Hadar, in Ethiopia. It was hot, and they were about to head back to their camp when Johanson spotted a small piece of arm bone on the ground. Then they saw more: a bit of skull, a thigh bone, ribs, part of a hip.",
      "Over the next weeks, the team gathered several hundred pieces, about forty percent of one skeleton. That was very rare: most ancient human-like fossils are just a tooth or a bit of jaw. That night in camp, everyone was celebrating, and a Beatles song, \"Lucy in the Sky with Diamonds\", kept playing. So they called the skeleton Lucy. In Ethiopia she is also called Dinkinesh, which means \"you are marvelous.\"",
      "Lucy lived about 3.2 million years ago. She was small, about three and a half feet tall, with a small brain like a chimpanzee’s. But the shape of her hip and her knee showed that she walked upright on two legs.",
      "A few years later, at Laetoli in Tanzania, Mary Leakey’s team made another amazing find. In 1976 some of the scientists were joking around, throwing dried elephant dung at each other. One of them, dodging, fell to the ground and noticed that the rock was full of fossil animal footprints. In 1978 the team found a trail of about seventy footprints made by upright walkers like Lucy. About 3.66 million years ago, they had walked across wet ash from a volcano. More ash covered their tracks, and they turned to stone.",
      "The footprints look surprisingly like ours, with a heel and a big toe in line with the others. Together, Lucy and the Laetoli footprints showed that our ancestors walked upright long before they had big brains."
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
        "File:NHM - Laetoli Fußspuren.jpg"
      ],
      [
        "File:Footprints to follow at the beach of Gopalpur on the sea.jpg"
      ]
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
      "After many years, two explorers climbed a mountain in Mexico.",
      "They found millions of butterflies covering the trees!",
      "Each winter, the monarchs still fly to the same mountains."
    ],
    "story": [
      "Every autumn, monarch butterflies, orange and black and lighter than a paperclip, fly south from Canada and the United States. Some travel more than four thousand kilometers. But for a long time, nobody knew where the eastern monarchs went for the winter. They seemed to vanish.",
      "A Canadian scientist named Fred Urquhart had wondered about it since he was a boy. In the 1940s he and his wife Norah began sticking tiny paper tags on the wings of monarchs, each one asking whoever found it to send it back to the University of Toronto. They asked the public for help, and thousands of volunteers, many of them children and teachers, tagged butterflies and reported where tagged ones turned up. Year by year, the reports pointed south and southwest, toward Texas and then Mexico. But there the trail went cold.",
      "In 1972 the Urquharts put an advertisement in Mexican newspapers asking for helpers. It was answered by Ken Brugger, an American living in Mexico City. He and Catalina Aguado, a young Mexican woman who had grown up in the state of Michoacán, spent two years driving the mountains in a camper, asking local people and following butterflies.",
      "On January 2, 1975, they climbed a mountain called Cerro Pelón, more than three thousand meters high. Catalina got there first. In a forest of tall fir trees, she found millions of monarch butterflies. They covered the branches and trunks so thickly that the trees looked orange, and branches bent under their weight. People who lived nearby had known about them, but scientists had never seen it.",
      "A year later, the Urquharts finally made the trip themselves. While they were there, a branch heavy with butterflies broke and fell, and one of the monarchs on it had a tag. It had been tagged the summer before by a volunteer in Minnesota. It was the proof they had searched for.",
      "Here is the most amazing part. The butterflies that fly to Mexico have never been there before. They are the great-great-grandchildren of the monarchs that left the year before. Scientists are still trying to work out exactly how they find their way. Today the forests are protected, and every winter, millions of monarchs return to the same mountains."
    ],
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
        "File:Monarch butterflies cluster in SC 3.jpg"
      ]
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
      "Beavers and birds came back too. Everything in nature is connected!"
    ],
    "story": [
      "Yellowstone, in the western United States, became the world’s first national park in 1872. It has geysers, hot springs, bison, bears and elk. Wolves used to live there too. But for many years, people saw wolves as dangerous pests that killed cattle and sheep, and government hunters were paid to get rid of them. By 1926, the last wolves in Yellowstone were gone.",
      "Without wolves, the elk had nothing to fear except people and the winter. The herds grew large and spent a lot of time in the river valleys, nibbling the young willow and aspen trees. In some places, the trees could hardly grow.",
      "Over the years, scientists came to understand that predators like wolves are an important part of nature. After long arguments, the government decided to bring wolves back. In January 1995, fourteen wolves were caught in Canada and driven to Yellowstone in big metal crates. They were kept in large fenced pens for a few weeks to get used to their new home, and then, in March, the gates were opened. More wolves came the next year.",
      "The wolves did well. They formed packs, had pups, and spread through the park. They hunted elk, and the elk herds got smaller and began to move around more, staying away from places where wolves could easily catch them.",
      "In some valleys, willows and aspens began to grow taller again. More beavers made their homes along the streams, and songbirds came back to the trees. Scavengers like ravens, eagles and bears fed on what the wolves left behind. Scientists still argue about how much of this was caused by the wolves and how much by other things, like weather, bears, and people hunting elk outside the park.",
      "What everyone agrees is that bringing wolves back helped people understand that in nature, everything is connected. Today about a hundred wolves live in Yellowstone, and visitors come from around the world hoping to see them."
    ],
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
      ]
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
      "Scientists went looking for one of those fish in the Arctic.",
      "It was very cold, and they had to watch out for polar bears.",
      "After four summers, they found a fossil snout poking out of the rock!",
      "They named it Tiktaalik. It had fins, but also a neck and strong arm bones.",
      "Your arm bones are a bit like Tiktaalik’s fin bones!"
    ],
    "story": [
      "Long ago, all animals with backbones lived in water. Then, about 375 million years ago, some fish began crawling out onto land. All land animals with backbones, from frogs to dinosaurs to people, came from them. Scientists wanted to find a fossil of an animal from right in the middle of that change: part fish, part land animal.",
      "Paleontologists Neil Shubin, Ted Daeschler and Farish Jenkins worked out where to look. They needed rocks of exactly the right age, about 375 million years old. They needed rocks that had formed in shallow rivers and streams, where such animals would have lived. And they needed those rocks to be exposed at the surface, not covered by soil, cities or forests. A geology map showed them a place that fit: Ellesmere Island, in the far north of Canada, near the North Pole.",
      "Getting there wasn’t easy. The team could only work for a few weeks each summer, flown in by small plane. It was freezing, windy and snowy even in July, and they carried rifles in case of polar bears. They searched for four summers. They found some fish fossils, but not the one they were looking for.",
      "Then, in July 2004, on their fourth expedition, they spotted a flat snout sticking out of the rock in a cliff. They cut out the block and took it home, and spent many months carefully chipping away the stone. Inside was the animal they had been hoping for.",
      "It had scales and fins like a fish. But it also had a flat head like a crocodile, eyes on top of its head, and a neck, which fish don’t have. Inside its front fins were bones like the bones of an arm, with an elbow and a wrist. It could probably prop itself up in shallow water and even poke its head out to breathe air.",
      "The team asked the elders of the Inuit people of Nunavut to name it. They chose Tiktaalik, which means \"large freshwater fish\" in their language. Inside your own arm, you have the same pattern of bones that Tiktaalik had in its fin."
    ],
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
        "File:Fins to hands.png"
      ]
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
      "When war came to Syria, a seed bank there had to close.",
      "The seeds they had sent to the vault were sent back to them.",
      "They planted them and grew new seeds, saving their crops!"
    ],
    "story": [
      "Most of our food comes from plants grown from seeds, and so does the food for the animals that give us milk, eggs and meat. Over thousands of years, farmers all over the world grew many different kinds of each crop: wheats that survive drought, rices that grow in floods, beans that resist disease. If one kind is lost, it can never be brought back. So countries keep collections of seeds, called seed banks, in cold storage.",
      "But seed banks can be destroyed by floods, fires, power cuts or war. So in 2008, Norway opened a backup for all of them: the Svalbard Global Seed Vault. It is dug about 120 meters deep into a mountain on Svalbard, a group of icy islands far north of Norway, about 1,300 kilometers from the North Pole.",
      "Inside, the seeds are sealed in foil packets in boxes on shelves, kept at minus eighteen degrees Celsius. Even if the power failed, the frozen ground of the mountain would keep them cold. Countries and seed banks send copies of their seeds there, like keeping a spare key with a friend. They still own them, and only they can take them back. Today it holds more than a million seed samples from almost every country in the world.",
      "One of the important seed banks was in Aleppo, in Syria. It held seeds of wheat, barley, lentils and chickpeas that grow well in hot, dry places. When war came to Syria, the scientists had to leave, and they couldn’t look after the seeds.",
      "Luckily, they had sent copies to Svalbard. In 2015, they asked for some of them back. It was the first time anyone had taken seeds out of the vault. They planted the seeds in fields in Lebanon and Morocco, grew new plants, collected fresh seeds, and rebuilt their collection. Then they sent new copies back to Svalbard.",
      "The seed vault is a gift to the future. Even if something terrible happens, the seeds of the world’s crops will be waiting, frozen and safe inside the mountain."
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
        "File:Beshindlaye (بشندلايا), Syria - Wheat field - PHBZ024 2016 5278 - Dumbarton Oaks.jpg"
      ],
      [
        "File:Svalbard Global Seed Vault, inside the vault - panoramio - Dag Endresen.jpg"
      ],
      [
        "File:Sunset-over-the-wheat-field-featured.jpg"
      ]
    ]
  },
  {
    "id": "gutenberg-movable-type-and-jikji",
    "title": "The Printing Press",
    "chapter": "Inventions",
    "year": 1450,
    "when": "About 1450",
    "kids": [
      "Long ago, every book was copied by hand, one letter at a time.",
      "In China and Korea, people made little letters they could use again and again.",
      "In Germany, Johannes Gutenberg made thousands of metal letters.",
      "He lined them up, inked them, and pressed them onto paper.",
      "Now the same page could be printed again and again!",
      "Books became cheaper, and many more people learned to read."
    ],
    "story": [
      "Six hundred years ago in Europe, every book was written by hand. Scribes, often monks, copied each page letter by letter with a pen. Copying a whole Bible could take a scribe more than a year, so books were rare and very expensive. Most people never owned one.",
      "People in East Asia had already found a faster way. Around 1040, a Chinese craftsman named Bi Sheng made separate little letters, or characters, out of baked clay. He could arrange them to print a page, then take them apart and use them again. This is called movable type. In Korea, printers later made movable type out of metal. The oldest book printed that way that still survives, called Jikji, was printed in Korea in 1377.",
      "In the 1440s, in the German city of Mainz, a goldsmith named Johannes Gutenberg worked on the same idea in his own way. European writing uses only a couple of dozen letters, which makes movable type especially useful. Gutenberg invented a small hand mold that could quickly cast thousands of identical metal letters. He mixed a sticky, oily ink that clung to metal, and he adapted a screw press, like the ones used to squeeze grapes for wine, to press paper evenly onto the inked letters.",
      "Workers lined up the letters backwards in a frame, word by word, to make a page. They inked it, laid on a sheet of paper, and pulled the press. Then they could print the same page again and again, hundreds of times.",
      "Around 1455, Gutenberg’s workshop finished printing about 180 copies of the Bible, with two columns of beautiful black letters on each page. It had taken years and cost so much money that Gutenberg lost his workshop to the man who had lent it to him. But the idea spread quickly.",
      "Within fifty years there were printing shops in more than two hundred European cities, and millions of books had been printed. Books became cheaper, more people learned to read, and new ideas, maps and discoveries could spread across a whole continent in months instead of centuries."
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
        "File:Prensa de Gutenberg. Réplica..png"
      ],
      [
        "File:Gutenberg Bible, New York Public Library, USA. Pic 01.jpg"
      ],
      [
        "File:Strahov knihovna Teolog 2.jpg"
      ]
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
      "A very good clock could help them find their way.",
      "A carpenter named John Harrison spent forty years building clocks for ships.",
      "His best one looked like a giant pocket watch.",
      "On a long voyage, it was off by just a few seconds!"
    ],
    "story": [
      "Three hundred years ago, sailors on the open ocean could work out how far north or south they were by measuring how high the Sun rose at noon. But they had no good way to tell how far east or west they were. That distance is called longitude. Ships got lost, ran out of food and water, or crashed onto rocks they thought were far away. In 1707 several British warships wrecked on rocks off the coast of England because they didn’t know where they were.",
      "There was a clever answer, if only you had a very good clock. The Earth turns all the way around once a day. So if it is noon where your ship is, but a clock that keeps your home port’s time says three o’clock, you know you are a quarter of the way around the world from home. But the clocks of the time used swinging pendulums, which went wrong on a rocking ship, and heat, cold and damp sea air made them run fast or slow.",
      "In 1714 the British government offered a huge prize, enough to make someone rich for life, to anyone who could solve the problem. Many people thought the answer would come from astronomers watching the Moon and stars. But a carpenter named John Harrison, who had taught himself to make clocks out of wood, decided to build a clock that could keep perfect time at sea.",
      "He spent more than forty years on it. His first sea clock, finished in 1735, was big and heavy, full of brass springs and balances that worked even when the ship rolled. He built a second, and a third. Then he had a new idea: a smaller, faster-ticking watch. His fourth timekeeper, called H4, looked like a big pocket watch, about the size of a saucer.",
      "In 1761 his son William took H4 on a voyage from England to Jamaica. After more than two months at sea, it was off by only about five seconds. It worked! But the officials in charge of the prize kept asking for more tests and more proof. It wasn’t until John Harrison was eighty, with help from King George III himself, that he finally received most of the money.",
      "Soon, copies of his watch, called marine chronometers, were going on ships all over the world. Captain James Cook took one on his voyage to the Pacific and called it his trusty friend. For almost two hundred years, until radio and satellites, sailors found their way across the oceans with clocks like Harrison’s."
    ],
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
        "File:John Harrison Uhrmacher.jpg"
      ],
      [
        "File:Harrison H4 chronometer.jpg"
      ],
      [
        "File:Francis Holman - The Galley Frigate Jamaica off Dover.jpg"
      ]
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
      "Steam engines were built to pump the water out.",
      "Then people put steam engines on wheels. Trains!",
      "In 1829, steam trains had a race to win a prize.",
      "A train called Rocket won!",
      "Soon, trains carried people everywhere."
    ],
    "story": [
      "Three hundred years ago, mines in Britain had a big problem: water. The deeper the miners dug for coal and tin, the more water flooded in. In 1712 an ironmonger named Thomas Newcomen built a huge engine that used steam from boiling water to work a pump. It worked, but it wasted enormous amounts of coal, because it had to heat up and cool down its big metal cylinder with every stroke.",
      "In 1765 a young Scottish instrument maker named James Watt was repairing a small model of a Newcomen engine. He realized how much heat it was wasting. The answer came to him, he said later, while he was out walking on a Sunday: cool the steam in a separate container, and keep the main cylinder hot all the time. Watt’s engines used far less coal, and soon they were powering mills, factories and pumps all over Britain.",
      "Engineers began to wonder: could a steam engine move itself, on wheels, along a track? The first steam locomotives were slow, heavy and often broke. When a railway was being built between the cities of Liverpool and Manchester, its owners couldn’t decide whether to use locomotives or to pull the trains with ropes from engines standing beside the track.",
      "So in October 1829 they held a contest, the Rainhill Trials, with a prize of five hundred pounds. Thousands of people came to watch. Each locomotive had to run up and down a stretch of track again and again, about thirty-five miles in all, the distance from Liverpool to Manchester, pulling a heavy load. One entry, called Cycloped, wasn’t really a steam engine at all: it was powered by a horse walking on a moving belt!",
      "The favorite was a light, fast engine called Novelty, but it kept breaking down. The winner was Rocket, built by George Stephenson and his son Robert. Rocket had a clever boiler full of copper tubes that heated water quickly, and it was the only engine to finish the whole trial. It pulled its load at about twelve miles an hour and, running by itself, reached nearly thirty, faster than any person had traveled on land.",
      "The Liverpool and Manchester Railway opened the next year, in 1830, with steam trains. It was the first railway to carry passengers between two cities on a timetable. Within twenty years, railways crisscrossed Britain, and soon the whole world."
    ],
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
        "File:Rocket (locomotive) close up of the boiler lagging.jpg"
      ],
      [
        "File:Opening Liverpool and Manchester Railway.jpg"
      ]
    ]
  },
  {
    "id": "montgolfier-balloon-flights-1783",
    "title": "The First Balloon Ride",
    "chapter": "Inventions",
    "year": 1783,
    "when": "1783",
    "kids": [
      "Two brothers saw that hot air rises.",
      "They built a giant balloon out of cloth and paper.",
      "First, a sheep, a duck, and a rooster went up!",
      "They all came down safely.",
      "Then two men flew over Paris. They were the first people to fly!",
      "Today, people still float in hot-air balloons."
    ],
    "story": [
      "For thousands of years, people dreamed of flying. In France in 1782, two brothers named Joseph and Étienne Montgolfier, whose family made paper, noticed that smoke and hot air rise. Joseph made a little bag of thin silk, held it over a fire, and watched it float up to the ceiling.",
      "They built bigger and bigger balloons from cloth lined with paper. In June 1783, in their hometown, they sent a balloon as tall as a house up into the sky in front of a crowd. It rose more than a mile high and came down more than a mile away. The brothers thought smoke itself had a special lifting power. In fact it’s the heat: warm air is lighter than the cooler air around it, so it rises and carries the balloon with it.",
      "But was it safe to go up? No one knew whether you could breathe so high in the sky. So in September 1783, at the royal palace of Versailles, they tried it with animals. In front of King Louis XVI and Queen Marie Antoinette, a beautiful blue and gold balloon carried a basket with a sheep, a duck and a rooster. They flew for about eight minutes and landed safely in a forest. The sheep was given a home in the royal zoo.",
      "On November 21, 1783, two men climbed aboard: a young science teacher named Pilâtre de Rozier and a soldier, the Marquis d’Arlandes. They stood on a round gallery at the bottom of the balloon and fed straw into a fire in the middle to keep the air hot. They drifted over the rooftops of Paris for about twenty-five minutes. When sparks burned little holes in the balloon, they put them out with wet sponges.",
      "They landed safely more than five miles away. They were the first people ever to fly. Just ten days later, another Frenchman, Jacques Charles, flew a balloon filled with hydrogen, a gas lighter than air.",
      "The American inventor Benjamin Franklin was in Paris and watched. Someone asked him what use a balloon could possibly be. He is said to have answered: \"What is the use of a newborn baby?\" Today, hot-air balloons still float up the same way the Montgolfiers’ did."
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
        "File:Early flight 02562u (2).jpg"
      ],
      [
        "File:Experience Aérostatique faite à Versailles le dix-neuf Septembre 1783.png"
      ],
      [
        "File:Flock of sheep.jpg"
      ],
      [
        "File:Early flight 02562u (5).jpg"
      ],
      [
        "File:International hot air balloon festival in leon guanajuato mexico 2012.jpg"
      ]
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
      "Elisha Otis invented a brake that would catch it.",
      "In front of a crowd, he had the rope cut.",
      "The elevator stopped. \"All safe!\" he said.",
      "Safe elevators made skyscrapers possible!"
    ],
    "story": [
      "Before the 1850s, most buildings were only four or five stories tall. People had to climb stairs, and nobody wanted to live or work at the top of ten flights. There were hoists, platforms pulled up by ropes, for lifting goods. But if the rope broke, the platform crashed to the bottom. People were afraid to ride them.",
      "Elisha Otis was a mechanic working in a bed factory in New York State. In 1852 he had to move heavy equipment up to an upper floor, and he worried about the rope breaking. So he invented a safety brake. He fixed toothed iron strips, like the teeth of a comb, up both sides of the shaft. On top of the platform he put a strong steel spring attached to the rope. As long as the rope was pulling, the spring stayed bent. If the rope broke, the spring snapped straight, pushing hooks out into the teeth on each side, and the platform stopped.",
      "At first, hardly anyone wanted to buy one. So in 1854, at a great exhibition in New York’s Crystal Palace, Otis put on a show. He rode an open platform high up above the crowd. Then he ordered the only rope holding it to be cut.",
      "The crowd gasped. The platform dropped a few inches and stopped. Otis took off his hat and called out: \"All safe, gentlemen, all safe!\"",
      "In 1857 the first passenger elevator with his safety brake was put into a store in New York. Now people could ride up safely, and builders could make buildings taller and taller.",
      "Together with strong steel frames, safe elevators made skyscrapers possible. Today the tallest buildings in the world have more than a hundred floors, and elevators still have safety brakes that work much like the one Elisha Otis showed the crowd."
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
        "File:New York City (New York, USA), Empire State Building -- 2012 -- 6440.jpg"
      ]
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
      "The biggest ship in the world carried a new cable.",
      "In 1866, it worked! Messages crossed the ocean in minutes.",
      "Today, cables under the sea carry the internet."
    ],
    "story": [
      "In the 1850s, the electric telegraph could send messages along wires across a country in minutes, tapped out in a code of dots and dashes. But between Europe and America lay the Atlantic Ocean. News still crossed it by ship, which took ten days or more.",
      "An American businessman named Cyrus Field decided to lay a telegraph cable across the bottom of the ocean, more than two thousand miles long. Nothing so long had ever been built. In 1857 ships set out from Ireland, unrolling the cable into the sea. After a few hundred miles, it snapped and sank.",
      "They tried again in 1858. The cable broke again, and again. Finally, in August 1858, the two ends were joined. The first message from Queen Victoria to the American president, just ninety-eight words, took about sixteen hours to get through. Cities celebrated with fireworks and parades. But the signals grew weaker and weaker, and after three weeks the cable went silent. One of the engineers had used too much electricity, trying to push the signal through, and damaged it.",
      "Many people said it was impossible. Field didn’t give up. After the American Civil War, he tried again with the biggest ship in the world, the Great Eastern, which was so huge it could carry the entire cable by itself. In 1865 the cable broke in the middle of the ocean, and the end sank more than two miles deep.",
      "In July 1866, the Great Eastern laid a new, stronger cable, and this time it worked. Then the crew sailed back to where the 1865 cable had been lost. They lowered a grappling hook on a rope miles long, dragged it across the sea floor again and again, and after many tries, caught the lost cable and lifted it to the surface. They joined it to a new piece, and now there were two working cables.",
      "From then on, news could cross the ocean in minutes instead of weeks. Today, cables under the sea, made of glass fibers carrying light, still carry almost all of the world’s internet."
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
        "File:The steamship Great Eastern laying the first successful Atlantic cable RMG BHC3380.tiff"
      ],
      [
        "File:Heart's Content Cable Station.JPG"
      ],
      [
        "File:African undersea cables.png"
      ]
    ]
  },
  {
    "id": "brooklyn-bridge-emily-warren-roebling",
    "title": "Building the Brooklyn Bridge",
    "chapter": "Inventions",
    "year": 1869,
    "when": "1869–1883",
    "kids": [
      "Long ago, people crossed the river to New York by boat.",
      "An engineer planned a giant bridge, hanging from huge cables.",
      "Workers dug deep under the river to build the towers.",
      "When the engineer got sick, his wife Emily took over the job.",
      "When it opened, Emily was the first to ride across!",
      "To show it was strong, twenty-one elephants walked across!"
    ],
    "story": [
      "In the 1860s, the only way to travel between New York City and Brooklyn was by ferry boat across the East River. In winter, the river could fill with ice, and the ferries got stuck. An engineer named John Roebling designed a bridge to cross it: a suspension bridge, with the road hanging from giant cables strung between two tall stone towers. Its middle span would be longer than any bridge in the world.",
      "Before building could even start, in 1869, John Roebling was badly hurt in an accident at the docks and died a few weeks later. His son, Washington Roebling, also an engineer, took over.",
      "To build the towers, workers had to dig down to solid rock under the river. They worked inside caissons, giant wooden boxes with no bottoms, sunk into the riverbed and filled with pressed air to keep the water out. Many workers became sick with a mysterious illness when they came up too quickly. We now call it \"the bends.\" In 1872 Washington Roebling became so ill from it that he could hardly walk, and he couldn’t go to the bridge.",
      "His wife, Emily Warren Roebling, stepped in. She studied engineering, mathematics and how cables are made. Every day she carried her husband’s instructions to the engineers at the bridge, and brought back their questions. She met with officials and answered their worries. For eleven years, Washington watched the bridge grow through a telescope from his window, and Emily became the link that held the project together.",
      "The bridge opened on May 24, 1883. Its towers were the tallest structures in New York. The first person to ride across it was Emily Roebling, holding a rooster as a symbol of victory.",
      "Some people still worried that the bridge wasn’t strong enough. So the next year, the showman P. T. Barnum led twenty-one elephants across it. The bridge didn’t budge. The Brooklyn Bridge still stands today, and people still walk across it every day."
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
        "File:ExteriorViewOfBrooklynBridgeCaisson HarpersWeekly 1870.jpg"
      ],
      [
        "File:Brooklyn Museum - Portrait of Emily Warren Roebling - Charles-Émile-Auguste Carolus-Duran.jpg"
      ],
      [
        "File:Brooklyn Museum - Bird's-Eye View of the Great New York and Brooklyn Bridge and Grand Display of Fire Works on Opening Night.jpg"
      ],
      [
        "File:Brooklyn bridge walkway Mar 2005.jpg"
      ]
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
      "\"Mr. Watson, come here!\" It worked!",
      "Soon, telephones connected people everywhere."
    ],
    "story": [
      "In the 1870s, the telegraph could send messages along a wire as clicks of code. But it couldn’t carry a voice. Many inventors were racing to change that.",
      "One of them was Alexander Graham Bell, a teacher of deaf children in Boston. His mother and his wife were both deaf, and he spent his life studying how sound and speech work. He knew that when you speak, your voice makes the air shake back and forth, very fast. His idea was to turn those shakes into an electric current that changed in exactly the same way, send it along a wire, and turn it back into sound at the other end.",
      "Bell worked with a young electrician named Thomas Watson. They tried for months and heard only faint twangs and hums. On February 14, 1876, Bell’s lawyer filed his invention at the patent office. On that very same day, another inventor, Elisha Gray, filed papers for a similar idea. People still argue about who should get the credit.",
      "On March 10, 1876, in Bell’s workshop, he spoke into his new instrument: \"Mr. Watson, come here, I want to see you.\" In the next room, Watson heard the words through the wire and came running.",
      "That summer, Bell showed his telephone at a great fair in Philadelphia, and visitors were amazed to hear voices come out of a wire. Within a few years, the first telephone exchanges were connecting people in cities, with operators plugging wires together by hand to put calls through.",
      "Bell himself thought the telephone might be used to listen to concerts from far away. Instead, it changed how people talk to each other. Today billions of people carry a telephone in their pocket."
    ],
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
        "File:Alexander-graham-bell-telephone-notebook.jpg"
      ],
      [
        "File:Telephone operators at Weiss Collection.jpg"
      ]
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
      "A photographer lined up twelve cameras beside a track.",
      "The horse ran past and snapped each camera, one after another.",
      "Yes! For a moment, all four feet were off the ground.",
      "His pictures helped lead to movies!"
    ],
    "story": [
      "When a horse gallops, its legs move too fast for our eyes to follow. For centuries, painters showed galloping horses with their front legs stretched forward and their back legs stretched back, like a rocking horse. But nobody really knew what the legs did. People argued: when a horse gallops, are all four hooves ever off the ground at once?",
      "Leland Stanford, a rich railway owner in California who raced horses, wanted to know. A story says he made a big bet on it, but there’s no proof of that. In 1872 he hired a photographer named Eadweard Muybridge to find out.",
      "It was very hard. Cameras of that time needed a long time to take a picture, and anything moving came out as a blur. Muybridge worked for years on faster shutters and quicker photographic plates.",
      "In June 1878, at Stanford’s farm in Palo Alto, he was ready. He lined up twelve cameras in a row beside the racetrack, facing a white wall. Threads were stretched across the track. As the horse, a mare named Sallie Gardner, galloped past, she broke the threads one after another, and each one snapped a camera’s shutter.",
      "The pictures showed the answer: yes! For a moment, all four hooves were off the ground. But not stretched out, like in the paintings. They were tucked up under the horse’s belly. The painters had been wrong for hundreds of years.",
      "Muybridge then built a machine that spun his pictures around on a glass disc and shone them onto a wall, so the horse seemed to run. He went on to photograph people running and jumping, birds flying, and many animals moving. His work helped lead to the invention of movies."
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
    ]
  },
  {
    "id": "light-bulb-and-war-of-the-currents",
    "title": "Light Bulbs and Electric Cities",
    "chapter": "Inventions",
    "year": 1879,
    "when": "1879",
    "kids": [
      "Long ago, people lit candles and oil lamps at night.",
      "Inventors tried to make a light that glowed with electricity.",
      "They tried thousands of threads, until one glowed for hours.",
      "Then they ran electric wires to people’s homes.",
      "Electricity that travels far, called AC, lit up a whole fair!",
      "Today, electric lights glow all over the world!"
    ],
    "story": [
      "A hundred and fifty years ago, when it got dark, people lit candles, oil lamps or gas lamps. They were dim, smoky, and could start fires. Scientists knew that electricity could make a thin wire glow, but the glowing wire quickly burned up.",
      "Several inventors were working on the problem, including Joseph Swan in England and Thomas Edison in America. Edison had a big laboratory in Menlo Park, New Jersey, with a team of helpers. They pumped the air out of glass bulbs, because without air a glowing thread can’t burn. Then they tested thousands of materials for the thread, called the filament. In October 1879, a thread of cotton, baked into carbon, glowed for more than thirteen hours. Later, a filament made of bamboo lasted more than a thousand hours.",
      "But a light bulb is no use without electricity to run it. So Edison’s team built a whole system: generators, wires under the streets, switches, fuses and meters. In 1882 his power station on Pearl Street in New York began lighting buildings in the neighborhood.",
      "Edison’s system used direct current, or DC, where electricity flows one way. But DC couldn’t travel more than about a mile before it got weak, so a city would need a power station every few blocks. An inventor named Nikola Tesla, who had once worked for Edison, and a businessman named George Westinghouse backed a different kind, alternating current, or AC, where electricity rapidly switches back and forth. With a device called a transformer, AC could be sent at very high voltage over long distances, then turned down to a safe level before it reached people’s homes.",
      "The two sides fought fiercely, in newspapers and courtrooms. This was called the War of the Currents. Edison warned that AC was dangerous. In 1893, Westinghouse’s AC lit up the Chicago World’s Fair with a hundred thousand lights. A few years later, AC power from Niagara Falls was sent to the city of Buffalo, more than twenty miles away.",
      "AC won. Today almost every home in the world gets alternating current, sent over long wires from distant power stations, just as Tesla and Westinghouse planned."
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
        "File:Incandescent Lamp Filament.jpg"
      ],
      [
        "File:PearlStreetStation.jpg"
      ],
      [
        "File:Electrical building, World's Columbian Exposition, Chicago, 1892.jpg"
      ],
      [
        "File:City Lights of the United States 2012.jpg"
      ]
    ]
  },
  {
    "id": "bertha-benz-road-trip-1888",
    "title": "The First Long Car Trip",
    "chapter": "Inventions",
    "year": 1888,
    "when": "1888",
    "kids": [
      "Karl Benz built one of the first cars, but few people wanted one.",
      "One morning, his wife Bertha took the car on a long trip.",
      "When the fuel ran out, she bought more at a pharmacy.",
      "She fixed the car with a hatpin and a garter!",
      "On steep hills, her sons got out and pushed.",
      "She showed everyone that cars could really travel!"
    ],
    "story": [
      "In 1886, a German engineer named Karl Benz built one of the first real motor cars. It had three wheels, a small engine, and seats for two. But almost nobody wanted to buy one. People thought these noisy machines were toys that would never go far.",
      "Karl’s wife, Bertha Benz, had helped pay for the invention with her own money, and she believed in it. Early one morning in August 1888, without telling Karl, she took the newest car and set off with her two teenage sons, Eugen and Richard, who were fifteen and fourteen. She left a note saying they were going to visit her mother, in the town of Pforzheim, about sixty-five miles away. No one had ever driven a car so far.",
      "There were no gas stations and no road maps for cars. The car ran out of fuel, so Bertha stopped at a pharmacy in the town of Wiesloch and bought a cleaning liquid called ligroin, which would burn in the engine. That pharmacy is sometimes called the world’s first filling station.",
      "When a fuel pipe got blocked, she cleared it with a long pin from her hat. When an electric wire wore through, she wrapped it with her garter. When the wooden brakes wore down, she stopped at a shoemaker’s and had him nail leather onto them. The car didn’t have enough power to climb steep hills, so the boys got out and pushed.",
      "They arrived at her mother’s house after dark, and Bertha sent Karl a telegram to tell him they had made it. A few days later, they drove home again.",
      "The trip made newspapers, and it showed that a car could really travel. It also gave Karl ideas: Bertha suggested a lower gear for climbing hills, and better brakes. Today there is a Bertha Benz Memorial Route that follows her road."
    ],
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
    "kidPictures": [
      [
        "File:Patent-Motorwagen Nr.1 Benz 2.jpg"
      ],
      [
        "File:Benz-Patent-Motorwagen - Illustrirte Zeitung 1888.jpg"
      ],
      [
        "File:Wiesloch Stadtapotheke Erste Tankstelle 20100620.jpg"
      ],
      [
        "File:Hatpin.jpg"
      ],
      [
        "File:Black Forest- Road (10561950824).jpg"
      ],
      [
        "File:Bertha Benz Memorial Route in Nußloch.JPG"
      ]
    ]
  },
  {
    "id": "eiffel-tower-1889-survival",
    "title": "The Tower That Almost Came Down",
    "chapter": "Inventions",
    "year": 1889,
    "when": "1889",
    "kids": [
      "For a great fair in Paris, engineers built a giant iron tower.",
      "Some people thought it was ugly!",
      "It was built from thousands of iron pieces and millions of rivets.",
      "It was the tallest building in the world!",
      "It was supposed to come down after twenty years.",
      "But it was useful for sending radio messages, so it stayed."
    ],
    "story": [
      "In 1889, Paris held a great World’s Fair to celebrate the hundredth anniversary of the French Revolution. For its entrance, an engineering company run by Gustave Eiffel built an iron tower 300 meters tall, about a thousand feet. It would be the tallest structure in the world.",
      "Not everyone liked the idea. While it was being built, a group of famous artists and writers signed a letter calling it a useless and monstrous tower that would spoil the beauty of Paris.",
      "Building it was a giant puzzle. The tower was made from about eighteen thousand iron pieces, each one designed and drawn exactly at Eiffel’s workshops, and joined together with two and a half million rivets, hot metal pins hammered tight. Workers climbed high in the wind to fit them together. It took just over two years, and it was finished in time for the fair.",
      "Visitors loved it. Nearly two million people went up during the fair. But the tower was only supposed to stand for twenty years. After that, it could be taken down.",
      "Gustave Eiffel wanted to save it. He knew it would last only if it was useful, so he turned it into a laboratory in the sky. Scientists did experiments on air and wind there, and weather instruments sat at the top. Most importantly, the tower was perfect for a new invention: radio. An antenna on top could send and receive messages over long distances.",
      "In 1909, when the twenty years were up, the tower’s radio was too important to lose, and it was allowed to stay. During the First World War it picked up enemy radio messages. Today the Eiffel Tower is the symbol of Paris, and one of the most visited places in the world."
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
        "File:Eiffel Tower, full-view looking toward the Trocadero, Exposition Universal, 1900, Paris, France.jpg"
      ],
      [
        "File:Antenne tour Eiffel 1914.jpg"
      ],
      [
        "File:Eiffel Tower and Pont Alexandre III at night.jpg"
      ]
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
      "Guglielmo Marconi sent messages through the air, with no wires!",
      "He flew a kite with a long wire, to catch signals from far away.",
      "He heard three clicks, sent from across the ocean!",
      "Later, a radio on the Titanic called for help.",
      "A ship heard the call, and came to rescue people."
    ],
    "story": [
      "In the 1880s, a German scientist named Heinrich Hertz showed that electric sparks send out invisible waves through the air. These radio waves travel at the speed of light. Hertz thought they were a curious bit of science with no real use.",
      "A young Italian named Guglielmo Marconi had a different idea. If you switched the spark on and off, you could send the dots and dashes of Morse code through the air, with no wires at all. As a young man, working in his family’s attic, he made a bell ring across the room with no wire connecting it. Then he sent signals farther and farther: across his father’s estate, over a hill, across the English Channel.",
      "Many scientists believed radio waves travel only in straight lines, so they couldn’t go around the curve of the Earth. Marconi wanted to prove them wrong by sending a signal across the whole Atlantic Ocean.",
      "He built a huge station at Poldhu, in Cornwall, England. Then he sailed to St. John’s, in Newfoundland, Canada. On December 12, 1901, on a windy hill, he flew a kite carrying a long wire high into the air as an antenna. He held a telephone earpiece to his ear and listened. Through the crackle, he said, he heard three faint clicks: dot, dot, dot, the letter S, sent from England, more than two thousand miles away. Some scientists doubted he really heard it, but within a few years, messages were regularly crossing the ocean through the air.",
      "Ships began carrying radios. In April 1912, when the great ship Titanic hit an iceberg, its radio operators sent out calls for help. Another ship, the Carpathia, heard them and raced through the night. It arrived after the Titanic had sunk, but rescued more than seven hundred people from the lifeboats.",
      "Afterwards, new laws said that every big ship must have a radio, and someone listening at all times. Today radio waves carry music, phone calls, television and Wi-Fi all around us."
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
        "File:Marconi at newfoundland.jpg"
      ],
      [
        "File:Drawing of Marconi Poldhu wireless station 1901.png"
      ],
      [
        "File:Titanic Marconi Wireless Radio Room.jpg"
      ],
      [
        "File:RMS Carpathia.jpg"
      ]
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
      "They watched birds to learn how to balance in the air.",
      "They tested gliders on windy sand dunes.",
      "They built a little wind tunnel to test wing shapes.",
      "In 1903, their airplane flew, with an engine, for twelve seconds!",
      "Soon, airplanes flew all over the world."
    ],
    "story": [
      "Wilbur and Orville Wright ran a bicycle shop in Dayton, Ohio. They had loved flying things since their father gave them a toy helicopter made of cork, bamboo and paper, powered by a rubber band. In the 1890s, they read about a German glider pilot, Otto Lilienthal, who had made thousands of glides before he crashed. They decided to try to build a flying machine themselves.",
      "Many inventors were trying to make engines powerful enough to fly. The Wrights thought the real problem was control: how do you keep a flying machine balanced and steer it, like a bird? Watching birds, they saw that birds twist the tips of their wings. So they built wings that could be twisted, with wires, to tip the machine left or right. They called it wing warping.",
      "From 1900 to 1902, they tested gliders on the sand dunes at Kitty Hawk, in North Carolina, where strong, steady winds blew off the sea. Their gliders didn’t lift as well as the books said they should. So back in their shop, they built their own wind tunnel, a wooden box with a fan, and tested about two hundred little wing shapes made of metal. With their own measurements, they built a glider that flew beautifully.",
      "Now they needed an engine. No company could make one light enough, so their mechanic, Charlie Taylor, built one in six weeks. The brothers designed their own propellers too.",
      "On December 17, 1903, on a cold, windy morning at Kill Devil Hills near Kitty Hawk, Orville lay on the lower wing of their Flyer. The engine roared, the machine ran along a wooden rail, and it rose into the air. It flew for twelve seconds and landed 120 feet away. It was the first time a person had flown in a machine that took off under its own power and was controlled by its pilot. They took turns flying three more times that day. On the last flight, Wilbur stayed up for fifty-nine seconds and flew 852 feet.",
      "Only five local men were there to see it, and one of them took the famous photograph. Newspapers barely noticed at first. But within a few years the Wrights were flying circles in front of amazed crowds in France and America. Sixty-six years after that first twelve-second flight, people walked on the Moon."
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
        "File:First flight3.jpg"
      ],
      [
        "File:Sky from United airliner (Orlando - NYC) May 2023.JPG"
      ]
    ]
  },
  {
    "id": "panama-canal-construction",
    "title": "Digging the Panama Canal",
    "chapter": "Inventions",
    "year": 1904,
    "when": "1904–1914",
    "kids": [
      "Ships used to sail all the way around South America.",
      "People wanted to dig a waterway across Panama, between two oceans.",
      "But diseases from mosquitoes made workers sick.",
      "A doctor got rid of the mosquitoes, and the digging went on.",
      "Giant water steps, called locks, lift ships up and down.",
      "In 1914, the first ship sailed from one ocean to the other!"
    ],
    "story": [
      "A ship sailing from New York to San Francisco used to have to go all the way around the bottom of South America, a trip of about 13,000 miles through stormy seas. But at Panama, in Central America, only about fifty miles of land separate the Atlantic and Pacific Oceans. People dreamed of cutting a canal across it.",
      "In 1881 a French company tried. It was led by Ferdinand de Lesseps, who had built the Suez Canal in Egypt through flat desert. Panama was different: thick jungle, a mountain ridge, a river that flooded in the rainy season, and mud that kept sliding back into the ditches. Worst of all were diseases called yellow fever and malaria. Many thousands of workers died. After eight years, the French company ran out of money and gave up.",
      "In 1904 the United States took over. First they had to stop the diseases. A doctor named William Gorgas knew that both were spread by mosquitoes. His teams drained swamps, sprayed oil on puddles where mosquitoes laid eggs, put screens on windows and gave people clean water. By 1906, yellow fever was gone from the canal zone.",
      "The engineers changed the plan, too. Instead of digging all the way down to sea level, they dammed the river to make a huge lake in the middle, Gatun Lake, then the largest man-made lake in the world. Ships would be lifted up to the lake and lowered back down to the sea by giant water staircases called locks. Each lock is a huge concrete chamber with gates. A ship goes in, the gates close, and water flows in to float it up, like a toy boat rising in a bathtub.",
      "Through the mountains, workers dug the Culebra Cut with steam shovels and dynamite, while trains carried away the rock. Tens of thousands of workers came from all over the world, many of them from the islands of the Caribbean. The work was hard and dangerous, and thousands more lost their lives.",
      "On August 15, 1914, the ship SS Ancon sailed through the canal, from one ocean to the other, in about nine hours. Today, more than ten thousand ships a year go through the Panama Canal, saving weeks at sea."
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
        "File:James E. Buttersworth - Clipper Ship at Cape Horn.jpg"
      ],
      [
        "File:1914 Panama Canal and Canal Zone map.jpg"
      ],
      [
        "File:Aedes aegypti.jpg"
      ],
      [
        "File:227a-Steam Shovel Loading Flat cars.jpg"
      ],
      [
        "File:Panama Canal Gatun Locks opening.jpg"
      ],
      [
        "File:Opening of the Panama Canal SS Ancon approaching Gamboa Looking north Aug 15, 1914 - DPLA - 0c0baedc6b427a89406d5779c16b4205.jpg"
      ]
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
      "Holes in different places made different patterns!",
      "Later, people counted everyone in America using cards with holes.",
      "A machine read the holes and counted, very fast.",
      "Early computers used cards with holes too!"
    ],
    "story": [
      "Two hundred years ago, weaving cloth with a fancy pattern, like flowers or birds, was slow, careful work. For every row of the pattern, a helper had to lift exactly the right threads on the loom by hand, thousands of times, without making a mistake.",
      "In 1804, a French weaver named Joseph Marie Jacquard invented a better way. He made a chain of stiff cards with holes punched in them and fixed it to the top of the loom. For each row, the next card came into place. Where there was a hole, a rod could pass through and lift a thread; where there was no hole, the thread stayed down. The pattern was stored in the holes. Change the cards, and the same loom wove a completely different picture. One famous woven portrait of Jacquard himself took about 24,000 cards.",
      "Not everyone was happy. Some weavers feared the machines would take their jobs, and a few attacked the new looms. But within years, thousands of them were working in France.",
      "The idea of storing instructions as holes inspired the English mathematician Charles Babbage, who designed a giant mechanical calculating machine that would be programmed with punched cards. It was never finished. But his friend Ada Lovelace, who wrote about it, said the machine would weave patterns of numbers the way the Jacquard loom weaves flowers and leaves.",
      "Eighty years later, the United States had a different problem. Every ten years the government counts everyone in the country, called the census. Counting the 1880 census by hand took about eight years. With the country growing fast, the next count might not be finished before it was time to start the one after that.",
      "A young engineer named Herman Hollerith had an idea, inspired, people say, by train conductors punching holes in tickets. Each person’s answers were punched as holes in a card. His machine pressed metal pins against the card; wherever a pin went through a hole and touched a cup of mercury underneath, it completed an electric circuit and moved a counting dial forward. The 1890 census was counted in about a year. Hollerith’s company later grew into IBM, and punched cards were used to feed programs into computers until the 1970s."
    ],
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
        "File:Hollerith punched card.jpg"
      ],
      [
        "File:The Hollerith census tabulator (2585340347).jpg"
      ],
      [
        "File:IBM card storage.NARA.jpg"
      ]
    ]
  },
  {
    "id": "shannon-binary-logic-1s-and-0s",
    "title": "Ones and Zeros",
    "chapter": "Computers",
    "year": 1937,
    "when": "1937",
    "kids": [
      "We count with ten numbers, 0 to 9, maybe because we have ten fingers.",
      "But you can count with just two: 0 and 1!",
      "A switch is either off or on. That’s like 0 and 1.",
      "Claude Shannon showed that switches can do math and logic.",
      "Computers are made of billions of tiny switches.",
      "Pictures, songs, and words are all stored as 0s and 1s!"
    ],
    "story": [
      "We count with ten digits, 0 to 9, probably because we have ten fingers. But you can count with just two: 0 and 1. That is called binary. One is 1, two is 10, three is 11, four is 100, and so on. More than three hundred years ago, the German thinker Gottfried Leibniz wrote about binary numbers and thought they were beautiful.",
      "In the 1850s, an English teacher named George Boole showed that logic, the rules of true and false, could be written like algebra: something can be TRUE AND TRUE, or TRUE OR FALSE, or NOT TRUE. Few people thought it had any practical use.",
      "In 1937, a 21-year-old student named Claude Shannon was working at the Massachusetts Institute of Technology on a giant machine full of electric switches called relays. Each switch was either on or off. Shannon realized that on and off are just like true and false, or 1 and 0. Wire two switches one after the other, and current flows only if the first AND the second are on. Wire them side by side, and current flows if one OR the other is on.",
      "In his master’s thesis, a long paper for his degree, he showed that circuits of switches could do any logic that Boole had written down, and so could add, compare and calculate with binary numbers. People have called it one of the most important master’s theses ever written.",
      "This is how every computer works. A computer is made of billions of tiny switches. Anything can be written in 1s and 0s if we agree on a code: the letter A is 01000001, a color is a few numbers, and a song is millions of numbers measuring the sound.",
      "Shannon kept inventing all his life. He later worked out the mathematics of sending information, and he made popular the word \"bit\", short for binary digit, for a single 1 or 0. He also built a mechanical mouse that could learn its way through a maze, and he liked to ride a unicycle down the hallways while juggling."
    ],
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
      "Relay",
      "Binary number"
    ],
    "kidPictures": [
      [
        "File:Finger-counting to 15.png"
      ],
      [
        "File:Binary number table.png"
      ],
      [
        "File:A double toggle light switch.jpg"
      ],
      [
        "File:Delta Electronics DPS-350FB A - board 1 - OEG SDT-SS-112M - case removed-3045.jpg"
      ],
      [
        "File:Macro photograph of the RP2350 microcontroller on a Raspberry Pi Pico 2 board.jpg"
      ],
      [
        "File:Landscape pixel art.png"
      ]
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
      "Turing’s ideas helped lead to computers."
    ],
    "story": [
      "In the Second World War, the German army and navy sent their orders by radio, using a machine called Enigma to scramble them into secret code. Enigma looked like a typewriter in a wooden box. Every time a key was pressed, wheels inside turned, so the same letter came out differently each time. The settings changed every day. There were so many possible settings that the Germans believed no one could ever break it.",
      "The first people to crack it were three young Polish mathematicians: Marian Rejewski, Jerzy Różycki and Henryk Zygalski. Using clever mathematics, they worked out how the machine was wired and built machines of their own to help find the daily settings. In July 1939, just weeks before the war began, they shared everything with the British and French.",
      "In Britain, the codebreakers worked in secret at a country house called Bletchley Park. One of them was a brilliant, shy mathematician named Alan Turing. The Germans had made Enigma harder by then, so Turing, with another mathematician, Gordon Welchman, designed a big electric machine called the Bombe. It whirred through thousands of possible settings, looking for ones that could fit.",
      "The trick was to guess a few words that a message probably contained. German weather reports, for example, often began the same way every morning. The Bombe tested which settings could turn the scrambled letters into those words. Once it found the day’s settings, the codebreakers could read that day’s messages.",
      "By the end of the war, about ten thousand people worked at Bletchley Park, and most of them were women, running the machines, sorting messages and translating. Everyone had to keep it secret, even from their families, for about thirty years. Reading the enemy’s messages helped the Allies protect ships crossing the Atlantic, and historians think it helped shorten the war.",
      "Alan Turing had already imagined, before the war, a machine that could carry out any calculation if given the right instructions. Today we call that idea a computer, and Turing is often called the father of computer science."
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
        "File:Statue of Alan Turing, Bletchley Park, Milton Keynes, Buckinghamshire - geograph.org.uk - 4407971.jpg"
      ]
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
      "They used thousands of glowing glass tubes.",
      "Once, a moth got stuck inside a computer. It was a real bug!",
      "Then scientists invented the tiny transistor.",
      "Later, they put many transistors together on one little chip.",
      "Today, a tiny chip has billions of switches!"
    ],
    "story": [
      "One of the first electronic computers, called ENIAC, was switched on in the United States in 1945. It was enormous: it filled a big room, weighed about thirty tons, and used about eighteen thousand vacuum tubes, glass tubes that worked like electric switches and glowed like small light bulbs. It got so hot that the room needed special cooling, and tubes burned out so often that people had to keep replacing them.",
      "ENIAC could do five thousand additions a second, far faster than any person. It didn’t have a keyboard or a screen. To give it a new job, people had to plug hundreds of cables and set thousands of switches by hand. The first programmers were six young women, mathematicians who worked out how to do it without any instructions, because nobody had ever programmed such a machine before.",
      "In 1947, a team at another early computer found a moth stuck in one of its switches, which had stopped it working. They taped the moth into their logbook with a note: \"First actual case of bug being found.\" Engineers already called problems \"bugs\", but the story made the word famous.",
      "That same year, at Bell Labs in New Jersey, three scientists, John Bardeen, Walter Brattain and William Shockley, invented the transistor. It did the same job as a vacuum tube, switching electricity on and off, but it was made from a solid crystal, was much smaller, used far less power and didn’t burn out.",
      "In 1958, an engineer named Jack Kilby had another idea: instead of wiring separate parts together, why not make all of them, transistors and wires, on one single piece of material? A few months later Robert Noyce found a way to do it on a flat chip of silicon, a material made from sand. This was the integrated circuit, or microchip.",
      "Since then, engineers have made transistors smaller and smaller. A chip the size of your fingernail can now hold billions of them, each far too small to see. The phone in a grown-up’s pocket is millions of times more powerful than ENIAC, which filled a room."
    ],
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
    "kidPictures": [
      [
        "File:Two women operating ENIAC.gif"
      ],
      [
        "File:Glowing vacuum tubes of Reussenzehn tube audio amplifier c. from 1990s (cropped).jpg"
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
      ]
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
      "It sent \"L\" and \"O\", and then the computer crashed!",
      "That was the start of the internet!"
    ],
    "story": [
      "In the 1960s, if two computers wanted to share information, they usually needed one telephone line connecting them all the way from end to end. If one wire along the path was broken, the whole connection failed.",
      "Engineers Paul Baran in the United States and Donald Davies in Britain came up with a cleverer design called packet switching. Instead of sending a message in one long stream, the sending computer chops it into small pieces, called packets. It wraps each piece in a digital envelope with an address and a number, and sends them into a network of computers that pass them along, like a relay of mail carriers.",
      "Each packet can travel by whichever path is free. If one road is blocked, it takes another. When all the packets arrive, the receiving computer puts them back in order, using the numbers.",
      "In 1969, the United States government paid for a network to try this out, called ARPANET. Its first two computers were at the University of California, Los Angeles, and at the Stanford Research Institute, about 350 miles away.",
      "On the night of October 29, 1969, a UCLA student programmer named Charley Kline sat down to send the first message: the word LOGIN. He talked to a programmer at Stanford on an ordinary telephone at the same time. He typed L. \"Did you get the L?\" \"We got the L.\" He typed O. \"We got the O.\" He typed G, and the Stanford computer crashed.",
      "So the very first message sent on the network that grew into the internet was just \"LO\", as in \"lo and behold.\" About an hour later they fixed it and sent the whole word. Within a few years, the network linked computers across the country, and later across the world. Today the internet still sends everything, videos, messages and games, as little packets, just as Baran and Davies imagined."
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
        "File:First-arpanet-imp-log.jpg"
      ],
      [
        "File:Internet map 1024 - transparent, inverted.png"
      ]
    ]
  },
  {
    "id": "a-computer-in-every-home",
    "title": "A Computer in Every Home",
    "chapter": "Computers",
    "year": 1977,
    "when": "1970s–1980s",
    "kids": [
      "Long ago, computers were huge machines that only experts used.",
      "Then the main part of a computer was squeezed onto one tiny chip.",
      "People built little computers at home, with switches and blinking lights.",
      "Soon, families could buy a computer with a keyboard and a screen.",
      "A mouse let people point and click!",
      "Today, almost every home has a computer."
    ],
    "story": [
      "For thirty years after computers were invented, they were giant, expensive machines kept in special rooms and run by experts for big companies, universities and governments. Most people never touched one.",
      "In 1971, engineers at a company called Intel put the main thinking part of a computer, the processor, onto a single small chip, called a microprocessor. Suddenly, a computer could be small and cheap.",
      "In 1975, a magazine showed the Altair 8800, a computer kit you could build yourself. It had no screen and no keyboard, only a row of switches on the front to put in numbers and little lights that blinked to show the answers. Hobbyists loved it anyway. They formed clubs to swap ideas, and two young friends in California, Steve Wozniak and Steve Jobs, built their own computer and started a company called Apple.",
      "Their Apple II, in 1977, came ready to use, with a keyboard and color pictures on a TV screen. Families bought it, and the Commodore PET and Radio Shack TRS-80 too. In 1981 IBM made its personal computer, the PC, and the Commodore 64 became the best-selling single computer model ever. In 1983 Time magazine, which every year names a \"Person of the Year,\" named the computer \"Machine of the Year\" instead.",
      "At first you had to type commands to use a computer. In 1968 an engineer named Douglas Engelbart had shown off a wooden box with wheels that you rolled on the table to point at things on a screen: the first mouse. In 1984 the Apple Macintosh made the mouse and little pictures, called icons, popular, so you could point and click instead of typing commands.",
      "People used their home computers to write letters, keep track of money, draw pictures, learn to program and, of course, play games. Today, many homes have several computers, and the phone in your pocket is a computer far more powerful than those first machines."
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
        "File:Altair 8800 computer in Intel Museum.jpg"
      ],
      [
        "File:Apple II at Musée Bolo.jpg"
      ],
      [
        "File:The First Mouse, 1964 - prototype, invented by Douglas Engelbart and built by Bill English at the Stanford Research Institute (SRI) - National Museum of American History (2015-10-13 by Kazuhisa OTSUBO).jpg"
      ],
      [
        "File:IBM Thinkpad R51.jpg"
      ]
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
      "Scientists listened to the beeps to work out where it was.",
      "Then they turned the idea around: satellites could tell you where YOU are!",
      "Today, about thirty GPS satellites circle the Earth.",
      "Each one has a super-accurate clock.",
      "A phone listens to several satellites, and knows where it is!"
    ],
    "story": [
      "In October 1957, the Soviet Union launched Sputnik, the first satellite. It sent out a steady beep-beep-beep by radio. At a lab in Maryland, two young scientists, William Guier and George Weiffenbach, listened to it. As Sputnik raced toward them, the beeps sounded slightly higher, and as it moved away, slightly lower, just like the siren of a passing ambulance. By measuring that change, they could work out exactly where the satellite was.",
      "Then their boss asked a clever question: if you know where the satellite is, could you turn it around, and use the beeps to work out where you are? That idea led to the first satellite navigation system, used by the United States Navy to help ships and submarines find their position.",
      "In 1978 the first satellite of a new system, the Global Positioning System, or GPS, was launched. Today about thirty GPS satellites circle the Earth, about 20,000 kilometers up. Each one carries extremely accurate atomic clocks, and constantly broadcasts the exact time and its own position.",
      "A GPS receiver, like the one in a phone, listens to several satellites at once. Because the signals travel at the speed of light, they take a tiny moment to arrive, and each one arrives at a slightly different time. From those tiny differences, the receiver works out how far away each satellite is, and so exactly where you are, usually to within a few meters.",
      "Timing is everything. Light travels about thirty centimeters, about a foot, in a billionth of a second, so the clocks must be incredibly precise. And here Albert Einstein comes in. His theories of relativity say that clocks moving fast tick a little slower, and clocks where gravity is weaker tick a little faster. Up in orbit, the satellites’ clocks gain about 38 millionths of a second every day compared with clocks on the ground. That sounds tiny, but if engineers didn’t correct for it, GPS positions would drift by about ten kilometers every day.",
      "GPS was built for the military, but since the 1980s it has been free for everyone to use. Today it helps planes, ships, farmers, delivery drivers, and families finding their way, and it is proof that Einstein was right."
    ],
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
    "kidPictures": [
      [
        "File:Sputnik asm.jpg"
      ],
      [
        "File:Erdfunkstelle Raisting 2.jpg"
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
        "File:Olkhon Island, GPS navigation, Smartphone, Lake Baikal, Russia.jpg"
      ]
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
      "Messages cross the ocean in less than a blink!"
    ],
    "story": [
      "When you video-call someone across the ocean, or watch a show stored on a computer on another continent, the signal almost always travels along the bottom of the sea. Satellites carry only a small part of the world’s internet. The rest runs through cables lying on the ocean floor.",
      "Inside each cable are fibers of extremely clear glass, each about as thin as a hair. Messages travel along them as flashes of laser light, millions of times a second. The light bounces along inside the fiber, trapped like a ball in a long tube, even around gentle bends.",
      "The first telephone cable using optical fibers to cross the Atlantic, called TAT-8, began working in 1988. It could carry about forty thousand phone calls at once. Today’s cables carry many thousands of times more.",
      "Laying a cable is a huge job. Special ships carry thousands of kilometers of cable coiled in giant tanks, and slowly unroll it as they cross the ocean, following a route mapped in advance to avoid underwater cliffs and volcanoes. Near the coast, the cable is buried in the seabed and wrapped in steel armor to protect it from fishing nets and ships’ anchors. In the deep ocean, it can be as thin as a garden hose. Every so often along the line, a repeater boosts the light so it can keep going.",
      "Sometimes cables break, from earthquakes, landslides under the sea, or anchors. Then a repair ship goes out, hooks the cable from the sea floor, pulls it up to fix it, and lowers it again, just like the crew of the Great Eastern did in 1866. Sharks have even been seen biting cables, perhaps because they sense their tiny electric fields.",
      "Today there are more than five hundred undersea cables, stretching well over a million kilometers, enough to wrap around the Earth more than thirty times. Together, they carry almost all the internet traffic between continents."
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
        "File:Network equipment and cables organized in a server rack at a modern office environment during the afternoon.jpg"
      ]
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
      "A computer learned the game of Go by playing millions of games.",
      "In 2016, it beat one of the best players in the world.",
      "Today, computers can learn to talk, draw, and help people."
    ],
    "story": [
      "For decades, programmers tried to make computers smart by writing step-by-step instructions for every situation: if you see this, do that. That worked well for calculators, but it fell apart when they tried to get a computer to hold a conversation or recognize a dog in a photo. There are simply too many rules to write by hand.",
      "Modern artificial intelligence, or AI, works differently. Instead of being given rules, it learns from examples, in two big stages.",
      "The first stage is called pretraining. Engineers build a giant network of numbers, loosely inspired by the connections in a brain, and feed it billions of sentences from books, encyclopedias and the internet. Over and over, the computer hides the next word in a sentence and tries to guess it. At first it guesses nonsense, and each mistake nudges its numbers slightly. After trillions of guesses, it has picked up grammar, facts and patterns of reasoning.",
      "Reading a whole library gives an AI broad knowledge, but knowing facts isn’t the same as being good at solving problems. So the second stage is post-training. Engineers set the AI tasks to practice, almost like a gym, and give it a reward when it does well, so it gets better and better. People also check its answers and teach it to be helpful and careful.",
      "A famous example of learning by practice came from the ancient board game Go, which has more possible positions than there are atoms in the universe. A company called DeepMind built a program named AlphaGo. It studied games played by people, then played millions of games against itself, learning from every win and loss. In March 2016, in Seoul, it played Lee Sedol, one of the best Go players in the world. In the second game, AlphaGo made a move, move 37, so unusual that experts watching thought it was a mistake. It turned out to be brilliant. AlphaGo won the match four games to one, though Lee Sedol won one game with a brilliant surprise move of his own.",
      "Today’s AI systems, including ones that can talk with people, use a similar recipe: first read a library to learn the language, then practice to learn how to solve problems. They are powerful tools, and they still make mistakes, so people check their work."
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
        "File:Go (13×13) -- 2021 -- 6737.jpg"
      ],
      [
        "File:Go match (2449562795).jpg"
      ],
      [
        "File:Toy Robot, large.jpg"
      ]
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
      "He grew up and built rockets that burned liquid fuel.",
      "In 1926, on a snowy farm, he lit his rocket.",
      "It flew for just two seconds, and landed in a cabbage field!",
      "People laughed at his ideas.",
      "But rockets like his later took people to the Moon!"
    ],
    "story": [
      "When Robert Goddard was seventeen, in 1899, he climbed a cherry tree in his backyard in Massachusetts and daydreamed about a machine that could fly to Mars. He said later that when he climbed down, he was a different boy. He spent the rest of his life working on rockets.",
      "Rockets had existed for hundreds of years as fireworks and weapons, burning solid powder. Once lit, they couldn’t be controlled. Goddard worked out that a rocket burning liquid fuel, gasoline mixed with very cold liquid oxygen, could be much more powerful and could be throttled and steered. He also showed that a rocket could work in empty space, because it pushes itself forward by throwing gas out the back, with no air needed.",
      "In 1920, he wrote a paper saying that a rocket could one day reach the Moon. A New York newspaper mocked him in an editorial, saying that he seemed to lack the knowledge taught in high school, because a rocket would have nothing to push against in space. Goddard, who was shy, mostly stopped talking about his ideas in public and kept working.",
      "On a snowy day, March 16, 1926, on his aunt’s farm in Auburn, Massachusetts, he set up a strange-looking rocket inside a metal frame. It was taller than a person, with the engine at the top and the fuel tanks below. An assistant lit it with a blowtorch on a long pole. For a moment nothing happened. Then it whooshed up, flew for two and a half seconds, rose about 41 feet, and crashed into a cabbage field 184 feet away.",
      "It doesn’t sound like much, but it was the first flight of a liquid-fueled rocket, the kind that would later carry people to the Moon. Goddard went on to build bigger rockets in the deserts of New Mexico, with fins, steering vanes and gyroscopes. Over his life he received more than two hundred patents.",
      "Goddard died in 1945. On July 17, 1969, the day after Apollo 11 lifted off for the Moon, the same newspaper printed a correction to its 1920 editorial, saying it regretted the error."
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
        "File:Goddard Rocket Apparatus Patent.png"
      ],
      [
        "File:First Flight of a Liquid Propellant Rocket (GSFC 20171208 Archive e002224).jpg"
      ],
      [
        "File:Brassica oleracea 2011 G1.jpg"
      ],
      [
        "File:Dr. Goddard Transports Rocket - GPN-2000-001693.jpg"
      ],
      [
        "File:Apollo 11 Launch - GPN-2000-000628.jpg"
      ]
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
      "It flew around and around the Earth!",
      "It went \"beep, beep, beep\" on the radio.",
      "People looked up at night to see it go by.",
      "Today, thousands of satellites circle the Earth."
    ],
    "story": [
      "For thousands of years, people looked up at the Moon going around the Earth. Isaac Newton had imagined that if you threw something fast enough, it would fall around the Earth forever, just like the Moon. In the 1950s, rockets finally became powerful enough to try.",
      "On October 4, 1957, the Soviet Union launched a rocket from the steppes of Kazakhstan. On top was a shiny metal ball, about the size of a beach ball, with four long antennas sticking out like whiskers. It was called Sputnik, which means \"fellow traveler\" in Russian.",
      "Sputnik reached orbit and began circling the Earth, about once every hour and a half, more than 200 kilometers up. Inside, a small radio sent out a simple signal: beep, beep, beep. Radio amateurs all over the world tuned in and heard it. People went out at dawn and dusk to watch for a tiny moving star. Most of what they saw was actually the big empty rocket stage, which was flying around the Earth too, but Sputnik was up there, just ahead of it.",
      "Sputnik’s batteries ran out after three weeks, and it went silent. A few months later it fell back into the air, and burned up like a shooting star.",
      "In the United States, people were amazed and worried. The Soviet Union and the United States were rivals, and they started a race into space. The United States started a new space agency, NASA, in 1958, and schools put new effort into teaching science and mathematics.",
      "Today, thousands of satellites circle the Earth. They help us forecast the weather, watch over forests and oceans, find our way with GPS, and send phone calls and television around the world. It all started with one little beeping ball."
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
        "File:STS-134 International Space Station after undocking.jpg"
      ]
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
      "A chimpanzee named Ham flew into space too, and pulled levers on command.",
      "Animals showed that it was safe for people to go to space."
    ],
    "story": [
      "Before anyone went to space, nobody knew what it would do to a living body. Could you survive the huge push of a rocket launch? Could you breathe, eat and swallow while floating weightless? So the first space travelers were animals.",
      "In 1947, American scientists sent fruit flies up on a rocket, along with some seeds, to see how they handled the radiation high above the atmosphere. The flies came back down by parachute, alive. They were the first animals in space.",
      "In November 1957, a month after Sputnik, the Soviet Union launched a dog named Laika on Sputnik 2. She had been a stray on the streets of Moscow; scientists chose street dogs because they were used to cold and hunger. Laika became the first animal to orbit the Earth. But Sputnik 2 had been built in a rush, and there was no way to bring it back. Laika died after a few hours, when the cabin got too hot. Many people, including some of the scientists who had trained her, felt very sad about it.",
      "In August 1960, two more dogs, Belka and Strelka, flew around the Earth seventeen times, with mice, rats and plants, and came home safely by parachute. They became famous. Later, Strelka had puppies, and one of them, named Pushinka, was given as a present to the daughter of the American president.",
      "The Americans trained chimpanzees. In January 1961 a chimp named Ham flew up into space and back down on a short flight, pulling levers when lights flashed, to show that a pilot could still do tasks in space. In November 1961 another chimp, Enos, orbited the Earth twice and splashed down safely in the ocean.",
      "These flights showed that living things could survive launch, floating and coming home. Just a few months after Belka and Strelka, the first person flew into space. Today there is a statue of Laika in Moscow, standing on top of a rocket."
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
        "File:Chimpanzee Ham in Biopack Couch - cropped.jpg"
      ],
      [
        "File:Vostok 6 capsule on display, 2016.jpg"
      ]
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
      "\"Let’s go!\" he called, as the rocket lifted off.",
      "He was the first person ever to go to space!",
      "He flew all the way around the Earth.",
      "He landed by parachute in a field."
    ],
    "story": [
      "Yuri Gagarin grew up in a small village in the Soviet Union. When he was a boy, during the Second World War, he saw fighter planes land near his home and decided he wanted to fly. He became a jet pilot, and in 1960 he was chosen, with nineteen other pilots, to train as one of the first cosmonauts, the Russian word for space travelers.",
      "The training was hard: spinning in machines, sitting in silent rooms for days, parachute jumps. Gagarin was short, which helped, because the capsule was small, and he was cheerful and calm. He was chosen to go first.",
      "On the morning of April 12, 1961, he climbed into Vostok 1, a ball-shaped capsule on top of a giant rocket. As it lifted off, he called out, \"Poyekhali!\", which means \"Let’s go!\" Minutes later he was in orbit, the first person in space, floating weightless and looking down at the Earth. He described the blue haze around its edge and the clouds casting shadows on the ground.",
      "He went once around the whole Earth in about 108 minutes. Most of the flight was controlled automatically from the ground, but he had a sealed envelope with a secret code that would let him take over if he needed to.",
      "Coming back was the most dangerous part. The capsule spun as it fell, and its outside glowed with heat. Then, as planned, Gagarin was thrown out of the capsule by an ejection seat a few miles up and came down by his own parachute in a field. A farmer’s wife and her granddaughter saw a man in an orange suit and a white helmet walking toward them. He told them not to be afraid: \"I’m one of you, a Soviet. I’ve come from space!\"",
      "Gagarin became one of the most famous people in the world. Every year on April 12, people around the world celebrate \"Yuri’s Night\" to remember the first human journey into space."
    ],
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
        "File:Капсула в мемориале на месте приземления первого в мире космонавта Гагарина Ю. А.JPG"
      ]
    ]
  },
  {
    "id": "katherine-johnson-and-john-glenn-1962",
    "title": "Checking the Math for Space",
    "chapter": "Space Travel",
    "year": 1962,
    "when": "1962",
    "kids": [
      "Katherine Johnson loved numbers, and counted everything.",
      "She did math for flights into space, by hand.",
      "Getting a spaceship around the Earth takes very careful math.",
      "An astronaut said: \"Have her check the computer’s numbers.\"",
      "She checked them, and they were right!",
      "The spaceship went around the Earth three times, and came home safely."
    ],
    "story": [
      "Katherine Johnson loved numbers. Growing up in West Virginia, she counted everything: steps, dishes, stars. She was so quick that she skipped several grades and started college at fifteen.",
      "In 1953 she got a job at the government’s aeronautics lab in Hampton, Virginia, which later became part of NASA. In those days, a \"computer\" was a person who did calculations by hand. Johnson was one of a group of Black women mathematicians called the West Area Computers. It was a time of segregation, when Black people were kept apart from white people, and at first they had to work, eat and use the bathroom separately from their white colleagues. But her work was so careful and so good that engineers kept asking for her.",
      "Sending a spacecraft into orbit and bringing it back down to a ship waiting in the ocean takes very exact math: how fast, in what direction, and when to fire the rockets to come home. Johnson calculated the flight paths for the first American flights into space.",
      "By 1962, NASA had started using big electronic computers, made by IBM, to do these calculations. But the machines were new, and people weren’t sure they could trust them. Before astronaut John Glenn flew on Friendship 7, the first American flight to orbit the Earth, he asked the engineers to have Katherine Johnson check the computer’s numbers by hand. If she said they were good, he said, he was ready to go.",
      "She spent about a day and a half checking. The numbers were right. On February 20, 1962, Glenn circled the Earth three times and splashed down safely in the Atlantic Ocean.",
      "Katherine Johnson went on to work on the flights to the Moon and the space shuttle. Her story was little known for decades, until a book and a movie called Hidden Figures told it. In 2015, at the age of ninety-seven, she was given the Presidential Medal of Freedom, one of the highest honors in the United States. She lived to be 101."
    ],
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
      "Mercury spacecraft"
    ],
    "kidPictures": [
      [
        "File:Math01.jpg"
      ],
      [
        "File:2023 Suwak logarytmiczny (1).jpg"
      ],
      [
        "File:Mercury Control Center during Mercury-Atlas 6 mission 1962.jpg"
      ],
      [
        "File:IBM 7090 computer.jpg"
      ],
      [
        "File:Launch of Friendship 7 - GPN-2000-000686.jpg"
      ],
      [
        "File:MERCURY CAPSULE - WATER EGRESS TRAINING (s61-03256).jpg"
      ]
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
      "But his spacesuit puffed up like a balloon, and he couldn’t get back in!",
      "He let some air out of his suit, and squeezed back inside.",
      "Today, astronauts take spacewalks to fix the space station."
    ],
    "story": [
      "Alexei Leonov was a Soviet pilot who also loved to paint. In 1965 he was chosen for a daring new task: to be the first person ever to step outside a spaceship, into open space.",
      "On March 18, 1965, Leonov and his crewmate Pavel Belyayev flew into orbit in a spacecraft called Voskhod 2. It had a special inflatable tunnel on its side, called an airlock. Leonov climbed into it, the air was let out, and the outer hatch opened.",
      "He pushed off and floated out, tied to the ship by a cord about five meters long. Below him the Earth was turning; he could see the Black Sea and the Mediterranean. It was completely silent, except for his own breathing and heartbeat. He floated, spinning slowly, for about twelve minutes, the first human being outside a spacecraft.",
      "Then came the scary part. In the vacuum of space, his spacesuit had puffed up like a balloon. It was so stiff that his hands slid out of his gloves and his feet out of his boots, and he couldn’t fit back into the narrow airlock. Without telling the ground, he let some of the air out of his suit, which was dangerous, so it became soft enough to bend. He squeezed in head first, then had to curl around inside the tight tunnel to close the hatch. By the time he got back, he was soaked in sweat.",
      "Their troubles weren’t over. The automatic landing system failed, so they had to steer back to Earth by hand, and they landed far off course, deep in a snowy forest in the Ural Mountains. They spent two freezing nights in the woods before rescuers on skis reached them.",
      "Leonov took colored pencils into space with him and made the first drawing in space, of a sunrise over the Earth. Today, astronauts make spacewalks regularly, to build and repair the International Space Station, in suits designed with the lessons learned on that first walk."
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
        "File:Sellers translating along truss during EVA-3 on STS-121.jpg"
      ]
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
      "It showed how small and beautiful our Earth is."
    ],
    "story": [
      "By 1968, astronauts had flown around the Earth many times, but no one had ever left it behind. In December 1968, three American astronauts, Frank Borman, Jim Lovell and Bill Anders, set out to be the first people to fly all the way to the Moon.",
      "On December 21, the giant Saturn V rocket lifted them off. For three days they coasted through space. They were the first people to see the whole Earth as a round ball, small enough to cover with a thumb held at arm’s length.",
      "On December 24, they fired their engine to slow down and went into orbit around the Moon. When they went behind it, they lost radio contact with Earth, and everyone in Mission Control waited anxiously until their signal came back. They were the first people to see the far side of the Moon with their own eyes. They circled the Moon ten times, photographing its gray, crater-covered surface to help plan the landings to come.",
      "On their fourth orbit, as they came around the Moon, Bill Anders suddenly saw something over the gray horizon: the Earth, blue and white, rising over the Moon. \"Oh my God! Look at that picture over there!\" He grabbed a camera loaded with color film and took a photograph.",
      "That photo, called Earthrise, became one of the most famous pictures ever taken. It showed the Earth as small, beautiful and alone in the blackness of space. On Christmas Eve, the crew sent a television broadcast from Moon orbit that was watched by millions of people around the world.",
      "They splashed down safely in the Pacific Ocean on December 27. Anders later said: \"We came all this way to explore the Moon, and the most important thing is that we discovered the Earth.\" Many people say Earthrise helped people around the world see the need to take care of our planet."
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
        "File:The Earth seen from Apollo 17.jpg"
      ]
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
      "There were big rocks, so they had to find a flat place to land.",
      "\"The Eagle has landed!\"",
      "Then they took the first steps on the Moon!",
      "Their footprints are still there today."
    ],
    "story": [
      "In 1961, the American president, John F. Kennedy, set a goal: to land a person on the Moon and bring them safely back before the end of the decade. Hundreds of thousands of people worked on it for eight years.",
      "On July 16, 1969, the giant Saturn V rocket, as tall as a 36-story building, lifted off with three astronauts: Neil Armstrong, Buzz Aldrin and Michael Collins. Four days later, they were orbiting the Moon. Collins stayed in the command ship, Columbia, while Armstrong and Aldrin climbed into the small lunar lander, named Eagle, and headed down.",
      "The landing nearly went wrong. Alarms kept going off on Eagle’s computer, because it was overloaded. Engineers in Houston quickly worked out it was safe to keep going. Then Armstrong saw that the computer was taking them toward a crater full of boulders as big as cars. He took over the controls and flew Eagle low over the surface, looking for a flat place, while the fuel ran lower and lower. With less than a minute of fuel left, he set it down gently. \"Houston, Tranquility Base here. The Eagle has landed.\"",
      "A few hours later, Armstrong climbed down the ladder and stepped onto the Moon. \"That’s one small step for man, one giant leap for mankind,\" he said. About 600 million people watched on television. Aldrin followed him. They found that they could bounce in the Moon’s low gravity, where everything weighs one-sixth as much as on Earth.",
      "They spent about two and a half hours outside. They planted a flag, set up experiments, and collected rocks and soil to bring home. They left behind a plaque that says: \"We came in peace for all mankind.\"",
      "Then they flew back up, joined Collins, and returned to Earth, splashing down in the Pacific Ocean on July 24. Twelve people walked on the Moon between 1969 and 1972. Because there is no wind or rain on the Moon, their footprints are probably still there."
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
        "File:Apollo 17 Harrison H. Schmitt and Tracy's Rock - AS17-140-21493+AS17-140-21497 2025.jpg"
      ],
      [
        "File:Apollo 11 Lunar Lander - 5927 NASA.jpg"
      ],
      [
        "File:Apollo 11 bootprint 2.jpg"
      ],
      [
        "File:Aldrin Apollo 11.jpg"
      ]
    ]
  },
  {
    "id": "apollo-13-1970",
    "title": "Apollo 13: The Trip Home",
    "chapter": "Space Travel",
    "year": 1970,
    "when": "1970",
    "kids": [
      "Three astronauts were flying to the Moon in Apollo 13.",
      "Bang! An oxygen tank broke. \"Houston, we’ve had a problem.\"",
      "They moved into the small Moon lander, and turned almost everything off.",
      "The air was going bad, and the air filters didn’t fit!",
      "Engineers made a fix with a bag, cardboard, and tape.",
      "It worked, and they splashed down safely!"
    ],
    "story": [
      "In April 1970, three astronauts, Jim Lovell, Jack Swigert and Fred Haise, were flying toward the Moon on Apollo 13. It was supposed to be the third Moon landing. On the third day, more than two hundred thousand miles from home, there was a loud bang, the spacecraft shook, and warning lights lit up. Swigert radioed: \"Houston, we’ve had a problem.\" An oxygen tank had blown apart.",
      "The main spaceship, Odyssey, was losing its oxygen, its electricity and its water. They couldn’t land on the Moon anymore. Their new mission was simply to get home alive. They couldn’t just turn around; they had to swing around the Moon and use its gravity to sling them back toward Earth.",
      "They climbed into the small lunar lander, Aquarius, which was built to keep two astronauts alive for two days on the Moon, not three men for four days in space. To save power, they shut almost everything off. It became very cold, close to freezing, and water dripped down the walls.",
      "Then a quiet, dangerous problem began. Every breath the astronauts breathed out added carbon dioxide to the air. Too much of it would poison them. The lander had canisters of a chemical that soaks up carbon dioxide, but it didn’t have enough. The main ship had plenty of spare canisters, but they were square, and the lander’s holes were round. A square peg in a round hole.",
      "Down in Mission Control in Houston, engineers gathered every item the astronauts had on board and spread them on a table. They worked out a way to make an adapter using a plastic bag, the cardboard cover of a flight manual, a hose from a spacesuit, and lots of gray tape. They read the instructions up to the crew, step by step, and the astronauts built it. It worked, and the air became safe again.",
      "There were more problems to solve, like how to restart the cold, powered-down main ship for the trip through the atmosphere, using very little electricity. On April 17, millions of people held their breath as the capsule fell silent behind its fiery reentry. Then the parachutes opened, and Apollo 13 splashed down safely in the Pacific Ocean. It’s been called a \"successful failure\": they never reached the Moon, but everyone came home."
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
        "File:Apollo 13 Lunar Module.jpg"
      ],
      [
        "File:1970 Mission Control Apollo 13.jpg"
      ],
      [
        "File:Apollo 13 LM with Mailbox.jpg"
      ],
      [
        "File:Apollo 13 Recovery Area - GPN-2002-000052.jpg"
      ]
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
      "They carry a golden record with sounds and music from Earth."
    ],
    "story": [
      "In the 1960s, a young scientist named Gary Flandro noticed something special. In the late 1970s, the four giant outer planets, Jupiter, Saturn, Uranus and Neptune, would line up on the same side of the Sun, which happens only about once every 176 years. A spacecraft could fly past Jupiter and use its gravity like a slingshot to throw it on to Saturn, and from Saturn to Uranus, and from Uranus to Neptune. This was called the Grand Tour.",
      "NASA built two spacecraft, Voyager 1 and Voyager 2, each about the size of a small car, with a big dish antenna to talk to Earth. They were launched in 1977. Because the outer planets are so far from the Sun, they ran on electricity from a special nuclear battery instead of solar panels.",
      "In 1979 the Voyagers flew past Jupiter. They saw its Great Red Spot, a storm bigger than the Earth, up close. They discovered that Jupiter’s moon Io has active volcanoes, the first ever found anywhere except Earth, shooting material high into space. Then they flew on to Saturn, with its icy rings, and sent back amazing pictures.",
      "Voyager 1 then headed out of the solar system. Voyager 2 kept going on the Grand Tour. In 1986 it flew past Uranus, and in 1989 past Neptune, a deep blue world with the fastest winds in the solar system. It is still the only spacecraft ever to visit those two planets.",
      "Each Voyager carries a golden record, like an old music album, in case anyone out there ever finds it. It holds greetings in 55 languages, music from around the world, and sounds of Earth, like rain, birds, a baby crying and a kiss. In 1990, from about six billion kilometers away, Voyager 1 turned its camera back and took a picture of the Earth: a tiny pale blue dot, smaller than a pixel, in a ray of sunlight.",
      "Voyager 1 is now the farthest human-made object, more than 25 billion kilometers away. A radio message from Earth takes nearly a day to reach it. Both Voyagers have left the Sun’s neighborhood and are traveling between the stars, still sending faint signals home almost fifty years after they launched."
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
      ]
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
      "Astronauts flew up to give it \"glasses.\"",
      "They fixed it on long spacewalks.",
      "Now Hubble takes amazing pictures of space!"
    ],
    "story": [
      "When we look at the stars from the ground, we look through the air, which is always moving and shimmering. That’s why stars twinkle, and why even the biggest telescopes on Earth see them a little blurry. Astronomers dreamed of putting a telescope above the air, in space.",
      "In April 1990, the space shuttle Discovery carried the Hubble Space Telescope into orbit. It was the size of a school bus, with a mirror 2.4 meters across, named after the astronomer Edwin Hubble, who discovered that there are other galaxies beyond our own. Everyone was excited. But when the first pictures came back, they were blurry.",
      "The problem was the mirror. It had been ground to the wrong shape, too flat at the edges by about one-fiftieth of the thickness of a human hair. A tiny mistake in the measuring tool had caused it. Comedians made jokes about the billion-dollar telescope that couldn’t see.",
      "Hubble had been designed so astronauts could visit and repair it. Engineers couldn’t fix the mirror, but they could give Hubble glasses: a set of small mirrors bent in exactly the opposite way, to cancel out the error.",
      "In December 1993, seven astronauts flew up on the space shuttle Endeavour. They caught Hubble with the shuttle’s robot arm and held it in the cargo bay. Over five long spacewalks, working in bulky suits and gloves, they installed the corrective optics, a new camera and new solar panels. When the new pictures came back, they were sharp and beautiful. Scientists said it had been fixed beyond their wildest hopes.",
      "Since then, Hubble has taken more than a million observations. It has photographed stars being born, planets around other stars and galaxies so far away that their light has been traveling for more than thirteen billion years. In 1995 it stared for ten days at a tiny, dark patch of sky, about as big as a tennis ball seen from a hundred meters away, and found it full of thousands of galaxies."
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
      ]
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
      "One rover, Opportunity, was meant to last 90 days. It kept going for 14 years!",
      "It found rocks that showed Mars once had water.",
      "A newer rover brought a tiny helicopter called Ingenuity.",
      "Ingenuity was the first helicopter to fly on another planet!"
    ],
    "story": [
      "Mars is a cold, dusty desert planet, red because its soil is full of rust. Scientists wanted to know: did Mars ever have water, and could anything ever have lived there? To find out, NASA sent robots on wheels, called rovers.",
      "In January 2004, two rovers named Spirit and Opportunity landed on opposite sides of Mars. Each was about the size of a golf cart and ran on solar panels. They landed inside giant airbags, bouncing across the ground like beach balls before rolling to a stop. They were designed to work for about ninety days.",
      "Opportunity kept going for more than fourteen years. It found rocks and tiny round pebbles that could only have formed in water, proof that Mars once had lakes or wet ground. It drove more than 45 kilometers, longer than a marathon. Dust storms covered its solar panels, but sometimes the wind blew them clean again. In 2018, a huge dust storm covered the whole planet and blocked the sunlight. Opportunity fell silent, and never woke up again.",
      "In 2012, a much bigger rover, Curiosity, as big as a car, was lowered to the ground on cables by a hovering \"sky crane\" with rockets. In February 2021, another rover, Perseverance, landed the same way. It is collecting rock samples in little tubes, which might one day be brought back to Earth.",
      "Perseverance carried a passenger: a tiny helicopter called Ingenuity, weighing less than two kilograms. Flying on Mars is very hard because the air is so thin, about one percent as thick as on Earth, so the blades have to spin incredibly fast. On April 19, 2021, Ingenuity rose about three meters, hovered for 39 seconds and landed. It was the first powered flight on another planet.",
      "Under its solar panel, Ingenuity carried a tiny piece of fabric from the wing of the Wright brothers’ first airplane, which flew in 1903. Ingenuity was supposed to fly five times. It flew 72 times before a damaged blade grounded it in 2024."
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
        "File:PIA22928-MarsOpportunityRover-BackTrackView-20100804.jpg"
      ],
      [
        "File:Blueberries eagle.gif"
      ],
      [
        "File:Mars 2020 selfie containing both perseverance rover and ingenuity.gif"
      ],
      [
        "File:Ingenuity's First Black-and-White Image From the Air.jpg"
      ]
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
      "It sent back pictures from the surface of a comet!"
    ],
    "story": [
      "Comets are big lumps of ice and dust left over from when the planets formed, more than four and a half billion years ago. When a comet comes close to the Sun, its ice turns to gas and blows out into a glowing tail. Scientists wanted to study one up close, to learn what the early solar system was made of, and maybe where Earth’s water came from.",
      "In 2004, the European Space Agency launched a spacecraft called Rosetta, named after the Rosetta Stone, which helped people read ancient Egyptian writing. Riding on its side was a small lander, about the size of a washing machine, called Philae. Their target was a comet called 67P. To catch it, Rosetta had to swing past Earth three times and Mars once, and travel for ten years. For part of the trip, it was so far from the Sun that it was put to sleep for more than two and a half years to save power.",
      "In August 2014, Rosetta finally reached the comet and went into orbit around it. The comet turned out to be shaped like a giant rubber duck, about four kilometers long, with cliffs, boulders and pits.",
      "On November 12, 2014, Rosetta released Philae, which drifted down for seven hours. The comet’s gravity is so weak that Philae weighed about as much as a sheet of paper there, so it had harpoons to anchor itself. But the harpoons didn’t fire. Philae touched down, bounced up almost a kilometer high, floated for two hours, bounced again, and finally came to rest on its side, in the shadow of a cliff.",
      "In the shade, its solar panels couldn’t get enough sunlight. The team had about 60 hours of battery power, and they raced to run as many experiments as possible. Philae drilled, sniffed and measured, and sent back the first pictures from the surface of a comet. Then its battery ran out, and it went to sleep. In 2015 it woke briefly as the comet moved closer to the Sun, and in 2016 Rosetta finally spotted it in a photograph, wedged in a dark crack.",
      "Rosetta studied the comet for two years. It found that the comet’s water is a bit different from Earth’s oceans, and discovered ingredients of life, like simple building blocks of proteins. In September 2016, Rosetta ended its mission by gently landing on the comet too."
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
      ]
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
      "Now rockets land and fly again and again."
    ],
    "story": [
      "For more than fifty years, rockets were used only once. After the big lower part, called the booster, burned its fuel and pushed the spaceship up, it dropped away and fell into the ocean, or burned up. Imagine building a new airplane for every flight and throwing it away afterwards. That’s one reason going to space was so expensive.",
      "Engineers had long dreamed of rockets that could land and fly again. The space shuttle’s side boosters were fished out of the sea and reused, but cleaning and rebuilding them cost almost as much as building new ones.",
      "In the 2000s, a few new companies set out to do it differently: bring the booster back down and land it upright, standing on its legs, ready to fly again. It is a bit like balancing a broomstick on your hand, but the broomstick is as tall as a 14-story building, falling at hundreds of miles an hour.",
      "To land, the booster flips around in space, relights its engines to slow down, steers through the air with little metal fins shaped like waffles, unfolds four legs, and fires its engine one last time to touch down gently. The first tries ended in fiery crashes, tipping over or running out of fuel.",
      "In November 2015, a small rocket called New Shepard flew to the edge of space and landed back upright. A month later, on December 21, 2015, the booster of a much bigger rocket, a Falcon 9 that had just sent satellites into orbit, came back down and landed standing up in Florida. In 2016, one even landed on a ship floating in the ocean.",
      "Today, landing and reusing boosters is routine. Some boosters have flown more than twenty times. Like reusing an airplane instead of throwing it away, it has made launching satellites much cheaper."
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
        "File:Falcon Heavy Side Boosters landing on LZ1 and LZ2 - 2018 (25254688767).jpg"
      ]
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
      "In space, it unfolded itself, one piece at a time.",
      "Everything worked!",
      "Now it takes amazing pictures of faraway space."
    ],
    "story": [
      "The bigger a telescope’s mirror, the more faint light it can catch, and the farther it can see. After Hubble, astronomers wanted a telescope that could see the very first stars and galaxies, which formed soon after the universe began. Their light is so old and stretched that it has turned into infrared light, which is invisible to our eyes and is a kind of heat.",
      "So engineers designed the James Webb Space Telescope, with a gold-coated mirror 6.5 meters across, almost three times as wide as Hubble’s. To see faint heat from far away, the telescope itself has to be extremely cold, about minus 230 degrees Celsius. So it needed a giant sunshield, as big as a tennis court, made of five layers of thin, shiny material, to keep off the heat of the Sun and Earth.",
      "But no rocket is wide enough to carry a mirror and a sunshield that big. So the engineers designed the telescope to fold up, like origami, and unfold itself in space. The mirror was made of eighteen hexagon-shaped pieces that could fold in on two sides.",
      "Webb was launched on Christmas Day 2021, on an Ariane 5 rocket from French Guiana in South America. It was going to a spot about 1.5 million kilometers from Earth, four times farther than the Moon, much too far for astronauts to visit and fix it. Everything had to work perfectly the first time. Engineers counted 344 steps that, if any one failed, could ruin the mission.",
      "Over the next two weeks, the telescope unfolded itself, piece by piece. The sunshield unrolled and stretched tight, one layer at a time. The mirror swung open. Then, over months, tiny motors adjusted the eighteen mirror pieces until they worked together like one perfect mirror. Everything worked.",
      "In July 2022, Webb’s first pictures were released, showing glittering clouds where stars are born and thousands of galaxies in a tiny patch of sky. Since then it has seen galaxies that formed only a few hundred million years after the universe began, and studied the air of planets around other stars."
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
        "File:James Webb telescope sunshield.jpg"
      ],
      [
        "File:James Webb Space Telescope (webb telescope-orig).jpg"
      ],
      [
        "File:NASA’s Webb Reveals Cosmic Cliffs, Glittering Landscape of Star Birth - Flickr - James Webb Space Telescope (1).png"
      ]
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
      "They settled icy Greenland.",
      "A Viking named Leif Erikson sailed even farther west.",
      "He found a land with forests and meadows. He called it Vinland.",
      "Old stories said so, but was it true?",
      "In 1960, explorers found the Vikings’ houses in Canada!"
    ],
    "story": [
      "More than a thousand years ago, the Norse people of Scandinavia, often called Vikings, were great sailors. In their long wooden ships they sailed west across the North Atlantic, settling Iceland, and then, around the year 985, a man called Erik the Red led settlers to Greenland.",
      "Old stories from Iceland, called sagas, written down about two hundred years later, tell what happened next. A sailor blown off course saw a strange, wooded coast further west but didn’t land. Erik’s son, Leif Erikson, decided to go and see. Around the year 1000, he sailed west and found three lands. He called the first Helluland, \"flat-stone land\"; the second Markland, \"forest land\"; and the third Vinland, \"wine land\", because, the saga says, they found wild grapes there.",
      "The sagas say that other Norse sailors followed and tried to settle in Vinland, bringing cattle and building houses, and that a baby boy named Snorri was born there. But they quarreled with the people who already lived there, whom they called Skrælings, and after a few years they gave up and went home.",
      "For centuries, many people thought the Vinland stories were just legends. Then, in 1960, a Norwegian explorer, Helge Ingstad, and his wife, archaeologist Anne Stine Ingstad, searched the coasts of North America for a place that matched the sagas. At the northern tip of Newfoundland, in Canada, a local man named George Decker led them to some grassy bumps near the shore that people called \"the old Indian camp.\"",
      "When the Ingstads dug there, they found the remains of eight Norse buildings, with walls made of blocks of turf, like the houses in Iceland and Greenland. They found iron nails from boats, a bronze cloak pin and a stone spindle whorl for spinning wool, the kind used by Norse women. Scientists later found that some wood there had been cut with metal tools, which the local people didn’t have, in exactly the year 1021.",
      "L’Anse aux Meadows, as the place is called, is the only Norse settlement ever found in the Americas. It proves that Norse sailors reached North America almost five hundred years before Columbus, though they didn’t stay."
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
        "File:Christian Krohg - Leiv Eirikson discovering America - Google Art Project.jpg"
      ],
      [
        "File:L'Anse Aux Meadows, Newfoundland (ASTER).jpg"
      ],
      [
        "File:Flateyjarbok Olaf Tryggvason.jpg"
      ],
      [
        "File:L'Anse aux Meadows, entrance to long house.jpg"
      ]
    ]
  },
  {
    "id": "ibn-battuta-thirty-year-journeys",
    "title": "Thirty Years on the Road",
    "chapter": "Explorers",
    "year": 1325,
    "when": "1325",
    "kids": [
      "A young man named Ibn Battuta set out on a long journey.",
      "He crossed deserts with camel caravans.",
      "He sailed on trading ships to Africa and India.",
      "He saw great cities, mosques, and markets.",
      "He traveled for almost thirty years!",
      "He wrote a book about everything he saw."
    ],
    "story": [
      "In June 1325, a young man named Ibn Battuta set out from his home city of Tangier, in Morocco, alone on a donkey. He was twenty-one and had studied religious law. Like many Muslims, he wanted to make the pilgrimage to Mecca, in Arabia. He thought he would be gone for a year or two. He didn’t come home for twenty-four years.",
      "He traveled across North Africa to Egypt, where he saw Cairo and the great river Nile, then on to Syria and Mecca. After his pilgrimage, he kept going. He had made a promise, he said, never to travel the same road twice.",
      "Over the next decades he went almost everywhere in the Muslim world and beyond: to Iraq and Persia; down the east coast of Africa on trading ships to Mombasa and Kilwa; across the grasslands of Central Asia, where he traveled with the court of a Mongol khan; and to Constantinople. In India, the sultan of Delhi made him a judge, and he stayed for years. Then he set out on a mission to China, through storms, shipwrecks and attacks by robbers, stopping in the Maldives, Sri Lanka and Southeast Asia.",
      "Because he was a scholar, he was welcomed in cities everywhere, where people often spoke Arabic and followed the same laws. He wrote about everything: the food, the clothes, the ships, the rulers, the markets and the strange animals.",
      "He came home to Morocco in 1349, but he still wasn’t finished. He crossed to Spain, then traveled across the Sahara Desert by camel caravan to the empire of Mali, in West Africa, and the city of Timbuktu.",
      "Finally, the sultan of Morocco asked him to tell his story. A young writer wrote it down as he spoke, in a book called the Rihla, which means \"The Journey\". Ibn Battuta had traveled about 117,000 kilometers, farther than any other known traveler before the age of steam. Historians think some parts of the book may be borrowed from other writers or misremembered, but most of it gives a remarkable picture of the world seven hundred years ago."
    ],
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
    "kidPictures": [
      [
        "File:Tangier Medina 4.JPG"
      ],
      [
        "File:Caravan in the desert.jpg"
      ],
      [
        "File:Dhow znz.jpg"
      ],
      [
        "File:Great Mosque of Djenné 1.jpg"
      ],
      [
        "File:1375 Atlas Catalan Abraham Cresques.jpg"
      ],
      [
        "File:Manuscript Leaves from an Arabic Manuscript MET sf21-148-7s3.jpg"
      ]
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
      "They brought back amazing animals, like a giraffe!",
      "People had never seen anything like it!"
    ],
    "story": [
      "Six hundred years ago, China, ruled by the Ming emperors, was one of the richest and most powerful countries on Earth. In 1405, the emperor Yongle sent out a fleet like no other the world had ever seen.",
      "It was commanded by an admiral named Zheng He. He had been born into a Muslim family in the far southwest of China. As a boy he was captured by the emperor’s army and became a servant of a prince. When that prince became emperor, Zheng He became one of his most trusted officials.",
      "The first fleet had more than 300 ships and nearly 28,000 sailors, soldiers, doctors, translators and craftsmen. The biggest, called treasure ships, had nine masts and were said to be more than a hundred meters long, several times bigger than any European ship of the time, though historians still argue about how large they really were. There were ships to carry horses, ships to carry water and ships for soldiers.",
      "Between 1405 and 1433, Zheng He led seven great voyages. The fleet sailed to Southeast Asia, India and Sri Lanka, Arabia, and the east coast of Africa. Its purpose was not to conquer land, but to show the power and wealth of China. Zheng He brought silk, porcelain and gifts, and invited rulers to send presents and messengers to the emperor.",
      "They came back with spices, jewels, medicines and amazing animals: ostriches, zebras, lions and, in 1414, a giraffe. The people in the capital had never seen one. Some thought it was a qilin, a magical animal from Chinese legends that appeared only in times of a wise ruler, and the emperor was delighted.",
      "After Yongle died, the new rulers decided the voyages cost too much, and China turned its attention inward. Zheng He died around 1433, probably at sea. Many of the records of the voyages were later lost. Less than a century afterwards, small Portuguese ships arrived in the same waters, and European ships came to rule the oceans instead."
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
        "File:Tribute Giraffe with Attendant cropped.jpg"
      ],
      [
        "File:Three giraffes 01.jpg"
      ]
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
      "In 1492, he sailed west with three small ships.",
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
        "File:Santa Maria, Nina, and Pinta (replicas), Toledo, Ohio, 1913 - DPLA - d55abee1c8d88be84218982b3c66902a.jpg"
      ],
      [
        "File:Landing of Columbus (2).jpg"
      ],
      [
        "File:Waldseemuller map 2.jpg"
      ]
    ],
    "story": [
      "More than five hundred years ago, a sailor named Christopher Columbus had a big idea. Ships from Europe reached the riches of Asia, its spices and silks, by long and dangerous routes to the east. Columbus wondered: if the Earth is round, why not sail west instead, and come around to Asia from the other side?",
      "People already knew the Earth was round. Sailors watched ships disappear over the curve of the sea, and you may remember Eratosthenes, who measured the Earth with shadows nearly two thousand years earlier. The real question was how big it was.",
      "Columbus did his own sums, and he picked the smallest numbers he could find. By his math, Japan was only about three thousand miles west of Spain. The experts advising the king and queen shook their heads. The Earth was much bigger than that, they said, and the ships would run out of food and water long before they reached Asia.",
      "The experts were right about the size of the Earth. But none of them knew that two whole continents sat in the way.",
      "In 1492, Columbus sailed west with three small ships. After five weeks at sea, a sailor shouted \"Land!\" Columbus was sure he had reached the edge of Asia. He hadn’t. He had reached islands near a land nobody in Europe knew about: the Americas. He had made a big mistake, and found something far bigger than what he was looking for."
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
    ]
  },
  {
    "id": "magellan-voyage-1519",
    "title": "The First Trip Around the World",
    "chapter": "Explorers",
    "year": 1519,
    "when": "1519",
    "kids": [
      "In 1519, five ships set out to sail around the world.",
      "They looked for a way through South America, in icy waters.",
      "They found a narrow passage, and came out in a huge, calm ocean.",
      "The ocean was so big, they ran out of food!",
      "Only one ship, the Victoria, made it all the way around.",
      "They were the first people to sail around the whole world!"
    ],
    "story": [
      "After Columbus reached the Americas, Europeans realized two huge continents stood between them and the riches of Asia. A Portuguese sailor named Ferdinand Magellan believed there must be a passage through them, and that Asia lay just beyond. The King of Spain agreed to pay for the voyage.",
      "In September 1519, Magellan set out with five ships and about 270 men. They sailed down the coast of South America, searching every bay for a way through, into colder and colder waters. Some of the captains, who didn’t trust him, tried a mutiny, and Magellan crushed it. One ship was wrecked, and another turned around and sailed back to Spain.",
      "Near the icy southern tip of South America, they finally found a narrow, twisting channel. It took them more than a month to thread through it, with snowy mountains on both sides and fires of the local people glowing on the shore at night. Today it is called the Strait of Magellan. When they came out into a calm, wide ocean, Magellan named it the Pacific, the \"peaceful\" sea.",
      "Magellan expected to reach Asia in a few days. Instead, the Pacific turned out to be enormous. For more than three months they saw almost no land. Their food rotted. They ate crumbs of biscuit full of worms, sawdust, and the leather from the ships’ ropes, softened in seawater. Many men died of scurvy.",
      "At last they reached Guam and then the Philippines. There, Magellan took sides in a fight between local rulers, and he was killed in a battle on the island of Mactan, by warriors led by a chief named Lapulapu, who is remembered as a hero in the Philippines today.",
      "With too few men left, the survivors burned one ship and sailed on with two. Only one, the Victoria, captained by Juan Sebastián Elcano, made it home, sailing west across the Indian Ocean and around Africa. In September 1522, three years after leaving, it limped into Spain with just eighteen exhausted men aboard. They were the first people to sail all the way around the world. When they landed, they found they had lost a day: by their careful logbook it was Wednesday, but on land it was Thursday. Sailing west, following the Sun around the globe, they had seen one sunrise fewer than the people at home."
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
        "File:StraitOfMagellan.jpg"
      ],
      [
        "File:Calm blue Pacific Ocean at the little arch, islands, South Mazatlan, Sinaloa, Mexico (4671242178).jpg"
      ],
      [
        "File:Ludolf Backhuysen - A States Yacht and other ships on the sea in stormy weather, l22033.jpg"
      ],
      [
        "File:Detail from a map of Ortelius - Magellan's ship Victoria.png"
      ],
      [
        "File:Magellan's voyage HE.png"
      ]
    ]
  },
  {
    "id": "captain-cook-transit-of-venus-and-tupaia",
    "title": "Watching Venus Cross the Sun",
    "chapter": "Explorers",
    "year": 1769,
    "when": "1769",
    "kids": [
      "Sometimes, the planet Venus passes right in front of the Sun.",
      "It looks like a little black dot crossing the Sun.",
      "In 1769, Captain Cook sailed to Tahiti to watch it.",
      "By measuring it, people learned how far away the Sun is.",
      "A Tahitian navigator named Tupaia sailed with him.",
      "Tupaia drew a map of dozens of islands, from memory!"
    ],
    "story": [
      "In the 1700s, astronomers knew the planets’ distances compared to each other, but not how far away they really were. If they could measure the distance from the Earth to the Sun, they would know the size of the whole solar system.",
      "There was a way. Every hundred years or so, the planet Venus passes exactly between the Earth and the Sun, and looks like a small black dot crossing the Sun’s face. This is called a transit of Venus. If people in different places far apart timed exactly when the dot started and finished crossing, they could use geometry to work out the distance to the Sun. The next transit would be on June 3, 1769, and countries sent astronomers all over the world to watch it.",
      "Britain sent a ship, the Endeavour, commanded by a skilled sailor and mapmaker named James Cook, to the island of Tahiti in the middle of the Pacific Ocean. On the day of the transit, the sky was clear. But there was a problem: as Venus touched the edge of the Sun, the dot seemed to stretch and blur, like a drop of ink, so the times were hard to measure exactly. Combining measurements from around the world, astronomers worked out a distance of about 150 million kilometers, close to the true answer.",
      "In Tahiti, Cook met Tupaia, a high priest and expert navigator from the nearby island of Raiatea. Polynesian navigators like him crossed huge distances of open ocean without instruments, guided by the stars, the swells and the birds. Tupaia agreed to sail with Cook. He drew a remarkable map showing about seventy islands spread across thousands of kilometers of the Pacific, from his own knowledge and the knowledge of his people.",
      "Cook also had secret orders: to search for a great southern continent that many Europeans imagined. He sailed to New Zealand, where Tupaia could talk with the Māori people, whose language was related to his own, and then mapped the east coast of Australia.",
      "Sadly, Tupaia fell ill and died on the voyage home, in 1770. Cook made two more great voyages, and his maps were used for a century. And on Tahiti, the spot where the astronomers set up their telescopes is still called Point Venus."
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
        "File:SDO's Ultra-high Definition View of 2012 Venus Transit (304 Angstrom Full Disc 02).jpg"
      ],
      [
        "File:2012 Transit of Venus.jpg"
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
        "File:Tupaia's map, c. 1769.jpg"
      ]
    ]
  },
  {
    "id": "lewis-and-clark-and-sacagawea",
    "title": "Across America to the Pacific",
    "chapter": "Explorers",
    "year": 1804,
    "when": "1804",
    "kids": [
      "Two explorers set out to cross America, all the way to the Pacific Ocean.",
      "They paddled boats up a long river.",
      "A Shoshone woman named Sacagawea helped them, with her baby on her back.",
      "She found her brother, who gave them horses to cross the mountains.",
      "At last, they saw the Pacific Ocean!",
      "They drew maps and wrote about hundreds of plants and animals."
    ],
    "story": [
      "In 1803, the United States bought a huge piece of land from France, the Louisiana Purchase, stretching west from the Mississippi River to the Rocky Mountains. It doubled the size of the country, but most Americans knew almost nothing about it, though many Native nations had lived there for thousands of years. President Thomas Jefferson asked his secretary, Meriwether Lewis, to lead an expedition to explore it, find a water route to the Pacific Ocean, and record the plants, animals and peoples they met.",
      "Lewis chose his friend William Clark to share command. In May 1804, their group of about forty men, called the Corps of Discovery, set off from near St. Louis up the Missouri River in a big keelboat and canoes, rowing and pulling against the current. With them was York, a man enslaved by Clark, who did the same hard work as everyone else.",
      "They spent their first winter among the Mandan people, in what is now North Dakota. There they hired a French-Canadian trader, Toussaint Charbonneau, and his young Shoshone wife, Sacagawea, who had been kidnapped from her people as a girl. In February 1805, she gave birth to a baby boy, Jean Baptiste, and she carried him on her back for the rest of the journey. A woman with a baby showed the peoples they met that the group came in peace.",
      "In the Rocky Mountains, they needed horses to cross. Amazingly, the chief of the Shoshone band they met turned out to be Sacagawea’s own brother, Cameahwait, whom she had not seen for years. He gave them horses. Crossing the snowy Bitterroot Mountains, they nearly starved, until the Nez Perce people fed them and helped them build canoes.",
      "They paddled down the Columbia River, and in November 1805 Clark wrote in his journal: \"Ocean in view! O! the joy.\" When they had to choose where to spend the winter, everyone voted, including York and Sacagawea, at a time when enslaved people and women couldn’t vote in the United States.",
      "They returned to St. Louis in September 1806, after more than two years and about eight thousand miles. They brought back maps and descriptions of more than two hundred plants and animals new to science. Their journey also opened the way for American settlers moving west, which would bring great hardship to the Native nations who had helped them."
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
        "File:Little Missouri in Theodore Roosevelt NP ND1.jpg"
      ],
      [
        "File:Keelboat Replica Sides P7280445.JPG"
      ],
      [
        "File:Sakakawea-statue-inscription-bismarck-nd-2004.jpg"
      ],
      [
        "File:Lemhi Pass.jpg"
      ],
      [
        "File:Cape Disappointment and Cape Disappointment Light.jpg"
      ],
      [
        "File:Map of Lewis and Clark's Track, Across the Western Portion of North America, published 1814.jpg"
      ]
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
      "The ships got stuck in the ice, and never came home.",
      "For many years, people searched for them.",
      "Inuit people remembered stories about the ships.",
      "Using their clues, divers finally found the ships under the sea!"
    ],
    "story": [
      "For hundreds of years, sailors searched for the Northwest Passage, a sea route across the top of North America, through the frozen Arctic, from the Atlantic to the Pacific. In May 1845, the British Navy sent its best-equipped expedition yet to find it, led by Sir John Franklin, an experienced explorer.",
      "He had two strong ships, HMS Erebus and HMS Terror, with iron plates on their bows to push through ice, steam engines taken from railway locomotives, and food in tins for three years. There were 129 men. In July 1845, whalers saw the two ships waiting for the ice to clear in Baffin Bay. Then they sailed into the maze of icy channels and were never seen by Europeans again.",
      "When years passed with no news, Franklin’s wife, Lady Jane Franklin, pushed the Navy to search, and paid for searches herself. Dozens of ships went looking. In 1854, an explorer named John Rae talked to Inuit people, who told him that many years before they had seen a group of white men walking south, dragging boats, who were starving, and later found their bodies.",
      "In 1859, searchers found a note in a pile of stones on King William Island. It said the ships had been trapped in the ice for nearly two years, that Franklin had died in June 1847, and that the survivors had left the ships to walk south to find help. None of them survived.",
      "But where were the ships? For more than 150 years, nobody knew. Inuit people kept the memories in their stories, passed down through generations, of ships in the ice and of a ship that sank near an island. An Inuit historian, Louie Kamookak, spent his life gathering these stories.",
      "Using those clues, Canadian searchers with sonar found the wreck of Erebus on the seabed in 2014. Two years later, an Inuk man named Sammy Kogvik remembered seeing a ship’s mast sticking out of the ice years before, in a place called Terror Bay. The searchers went there and found HMS Terror, sitting upright and remarkably whole, with its windows still in place. Divers are still exploring both ships today."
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
        "File:Ship Trapped in Pack Ice by William C. Bradford, c. 1871, oil on canvas, Saint Louis Art Museum.jpg"
      ],
      [
        "File:François Musin - The Search for Sir John Franklin in the Arctic.jpeg"
      ],
      [
        "File:Inuit Kayak frame (41307062230).jpg"
      ],
      [
        "File:Ship's bell recovered from the HMS Erebus from Frankin's lost expedition, Nattilik Heritage Centre, Gjoa Haven, September 2019.jpg"
      ]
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
      "She traveled by ship and train, all the way around the world.",
      "She even bought a monkey on the way!",
      "She made it in just 72 days!"
    ],
    "story": [
      "In 1873, the French writer Jules Verne published a famous adventure novel, Around the World in Eighty Days, about an English gentleman who bets he can travel around the whole world in just eighty days, by steamship and train.",
      "Sixteen years later, a young American newspaper reporter named Nellie Bly decided to try to beat it, for real. Her real name was Elizabeth Cochrane. She was already famous for daring reporting: she had once pretended to be ill to get inside a hospital, so she could write about how badly patients were treated.",
      "At first her editor at the New York World said a woman couldn’t do it alone; she would need a man to protect her and would bring too much luggage. Bly replied that if they sent a man, she would start the same day for another newspaper and beat him. On November 14, 1889, she set off from New Jersey by steamship, carrying just one small bag, wearing one dress and a sturdy coat.",
      "She crossed the Atlantic to England, then took a train to France. There, she made a detour to the town of Amiens to visit Jules Verne himself, who wished her good luck. She traveled by train and ship across Italy, through the Suez Canal, to Sri Lanka, Singapore, where she bought a pet monkey, Hong Kong and Japan. Along the way she faced storms and delays.",
      "What she didn’t know at first was that another magazine had sent a different reporter, Elizabeth Bisland, around the world in the opposite direction, starting the very same day, to race her.",
      "Bly crossed the Pacific to San Francisco, and the newspaper hired a special train to rush her across America. Crowds cheered at every station. She arrived back in New Jersey on January 25, 1890, after 72 days, 6 hours and 11 minutes, a world record. Bisland arrived four and a half days later. Nellie Bly became one of the most famous women in the world."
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
        "File:Antonio Nicolo Gasparo Jacobsen - Het ss. Oranje Nassau van de Koninklijke West Indische Maildienst - A.1652(03) - Het Scheepvaartmuseum.jpg"
      ],
      [
        "File:Macaque India 3.jpg"
      ],
      [
        "File:Round the World Nellie Bly board game box.jpg"
      ]
    ]
  },
  {
    "id": "race-to-the-south-pole-amundsen-scott",
    "title": "The Race to the South Pole",
    "chapter": "Explorers",
    "year": 1911,
    "when": "1911",
    "kids": [
      "Two teams raced to be first to reach the South Pole.",
      "The South Pole is in the middle of icy Antarctica.",
      "The Norwegian team used skis and sled dogs.",
      "They got there first, and put up a tent with their flag.",
      "The British team arrived a month later.",
      "Today, scientists live and work at the South Pole."
    ],
    "story": [
      "By 1910, explorers had reached almost every corner of the Earth, but nobody had yet stood at the South Pole, in the middle of the frozen continent of Antarctica. Two expeditions set out to be first.",
      "The British team was led by Robert Falcon Scott, a navy officer who had explored Antarctica before. The Norwegian team was led by Roald Amundsen, an expert polar explorer who had learned from Arctic peoples how to survive the cold: wearing loose fur clothing, traveling on skis, and using sled dogs. Amundsen had told everyone he was going to the North Pole. Only after he set sail did he send Scott a telegram: \"Beg to inform you Fram proceeding Antarctic.\" The race was on.",
      "The two teams camped on opposite sides of a vast sheet of floating ice, the Ross Ice Shelf. Through the dark winter they prepared. In the spring, they laid out stores of food along their routes. Amundsen planned everything carefully, around his dogs and skis. Scott took motor sledges, which soon broke down, and ponies, which suffered in the cold, and in the end his men pulled their heavy sledges themselves.",
      "Amundsen and four companions reached the South Pole on December 14, 1911. They put up a small tent with a Norwegian flag, left a letter inside, and headed home. They traveled fast and returned safely to their base in January.",
      "Scott and four companions reached the Pole more than a month later, on January 17, 1912, exhausted, only to see the Norwegian flag flapping in the wind. \"Great God! This is an awful place,\" Scott wrote in his diary.",
      "Their journey back was a terrible struggle against cold, hunger and storms. Sadly, none of the five survived. Searchers found Scott’s tent, his diaries and his letters the next spring, only eleven miles from a big store of food. Today, a research station at the South Pole is named after both men, the Amundsen–Scott South Pole Station, and scientists live there all year round."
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
        "File:Greenland 467 (35130903436).jpg"
      ],
      [
        "File:Aan de Zuidpool - p1913-160.jpg"
      ],
      [
        "File:Terra Nova Expedition a week after landing.jpg"
      ],
      [
        "File:Amundsen–Scott South Pole Station 01.jpg"
      ]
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
      "Two climbers, Edmund Hillary and Tenzing Norgay, kept going.",
      "They were the first to reach the top of the world!"
    ],
    "story": [
      "Mount Everest, in the Himalaya mountains between Nepal and Tibet, is the highest mountain on Earth, 8,849 meters tall. Near the top, the air has only a third as much oxygen as at sea level, the wind can blow at hurricane speed, and the cold can freeze skin in minutes. Climbers call it the \"death zone.\"",
      "Starting in the 1920s, teams tried to climb it, and failed. In 1924, two British climbers, George Mallory and Andrew Irvine, were last seen high on the mountain, climbing toward the top, before clouds hid them. They never returned, and nobody knows if they reached the summit.",
      "In 1953, a large British expedition led by John Hunt set out from Nepal, with hundreds of porters carrying supplies and a team of Sherpa climbers, people from the Everest region who were expert mountaineers. Among them was Tenzing Norgay, who had already been on six Everest expeditions. They worked their way up through the Khumbu Icefall, a maze of giant blocks of ice that shift and crack, crossing deep crevasses on aluminum ladders, and set up camps higher and higher.",
      "The first pair chosen to try for the top, Tom Bourdillon and Charles Evans, got within about a hundred meters, but their oxygen equipment failed and they had to turn back. Then it was the turn of Edmund Hillary, a beekeeper from New Zealand, and Tenzing.",
      "They spent the night in a tiny tent at about 8,500 meters. In the morning, Hillary’s boots were frozen solid, and he had to thaw them over a stove. They climbed along a narrow, snowy ridge, with steep drops on both sides, and up a rock step, now called the Hillary Step. At about 11:30 in the morning on May 29, 1953, they stood on the top of the world. They shook hands, then hugged. Tenzing left some sweets and biscuits in the snow as an offering, and Hillary took photographs, including a famous one of Tenzing holding up an ice axe with flags.",
      "They stayed only about fifteen minutes before heading down. The news reached London on the morning of Queen Elizabeth II’s coronation. Hillary spent much of the rest of his life building schools and hospitals for the Sherpa people of Nepal."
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
        "File:Hillary Step near Everest top.jpg"
      ],
      [
        "File:Sunset view of Everest.jpg"
      ]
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
      "They reached the very bottom!",
      "Even down there, scientists have found tiny creatures."
    ],
    "story": [
      "The deepest place in all the oceans is called Challenger Deep, at the bottom of the Mariana Trench in the Pacific Ocean. It is almost eleven kilometers down. If you put Mount Everest there, its top would still be more than two kilometers underwater. The water pressure at the bottom is more than a thousand times greater than at the surface, like having the weight of an elephant pressing on every postage stamp of your skin.",
      "To go there, a Swiss scientist named Auguste Piccard and his son Jacques designed a special diving machine called a bathyscaphe, named the Trieste. It worked like an underwater balloon. On top was a big float filled with gasoline, which is lighter than water and doesn’t squash under pressure. Hanging underneath was a small, thick steel ball, just big enough for two people, with a tiny window. To sink, it carried tons of iron pellets; to come back up, it dropped them.",
      "On January 23, 1960, Jacques Piccard and a U.S. Navy officer, Don Walsh, squeezed into the steel ball and began sinking. The light faded from blue to black. It was cold and damp inside. They went down for almost five hours.",
      "At about nine thousand meters, there was a loud crack, and the whole craft shook. They checked everything and decided to keep going. Later they found that one of the outer windows, not the one holding back the sea from their cabin, had cracked.",
      "At last they settled gently onto the soft bottom, about 10,900 meters down, raising a cloud of fine mud. Piccard said he saw a flat fish on the bottom, though scientists still debate what it really was. They stayed only twenty minutes, then dropped their iron weights and rose back to the surface.",
      "Nobody went back for more than fifty years. In 2012, the filmmaker James Cameron dived there alone in his own submarine, and since 2019 a few more crews have visited. Explorers have found tiny animals living even at the very bottom, in the dark and the cold."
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
        "File:Challenger Deep Dive 071222 by V Vescovo in DSV Limiting Factor - Southern Wall of Western Pool.jpg"
      ],
      [
        "File:Snailfish and cusk eels.jpg"
      ]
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
      "In 1976, people built a big canoe called Hōkūleʻa.",
      "A master navigator guided it, with no map or compass.",
      "He read the stars, the waves, and the birds.",
      "After 34 days, they reached Tahiti!"
    ],
    "story": [
      "The Pacific Ocean covers almost a third of the Earth. Scattered across it are thousands of small islands, often hundreds or thousands of kilometers apart. Yet by about eight hundred years ago, people had found and settled almost all of them, from Hawaii in the north to New Zealand in the south and Rapa Nui, Easter Island, in the east. They sailed in large double-hulled canoes, carrying families, plants and animals, long before Europeans had compasses or charts of the Pacific.",
      "How did they do it? Some European scholars in the 1950s argued that Polynesians couldn’t have navigated on purpose, and must have drifted to the islands by accident. Many Pacific islanders were insulted. In Hawaii, a group of people decided to prove it could be done.",
      "They formed the Polynesian Voyaging Society and built a voyaging canoe in the old style, named Hōkūleʻa, which means \"Star of Gladness\". It was about nineteen meters long, with two hulls joined by a deck and two sails shaped like crab claws. But by then, no one in Hawaii still knew the old art of navigating without instruments. So they asked Mau Piailug, a master navigator from the small island of Satawal in Micronesia, one of the last people who did.",
      "On May 1, 1976, Hōkūleʻa left Hawaii for Tahiti, about four thousand kilometers away, without a compass, map or any instrument. Mau guided it using the stars, which rise and set at particular points on the horizon. In the daytime he used the Sun, the direction of the ocean swells, which he could feel through the hull, the color of the water and the clouds, and seabirds, which fly out to sea to fish in the morning and back to land at night.",
      "After 34 days, Hōkūleʻa arrived in Tahiti. About seventeen thousand people, around half the island’s population, came to the beach to welcome it, singing and dancing.",
      "Mau then taught a young Hawaiian, Nainoa Thompson, who became a master navigator himself and taught many others. The old knowledge is alive again. From 2014 to 2017, Hōkūleʻa sailed all the way around the world, guided by the stars."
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
      ]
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
      "A boy named Pliny watched from across the bay, and later wrote about it.",
      "The ash buried the town for almost 1,700 years.",
      "Today, people dig it out and see how Romans lived!"
    ],
    "story": [
      "Two thousand years ago, Pompeii was a busy Roman town near the Bay of Naples, in southern Italy. It had bakeries, shops, bathhouses, a theater and an arena. Rich families had houses with painted walls and gardens, and one house had a mosaic of a dog by the door with the words \"Cave canem\": \"Beware of the dog\". Above the town rose a green mountain covered in vineyards: Mount Vesuvius. Nobody living there knew it was a volcano.",
      "There were warnings. In AD 62, a strong earthquake damaged Pompeii, and seventeen years later, workers were still repairing buildings. Small tremors shook the ground in the days before the eruption, but people were used to them.",
      "In AD 79, probably in the autumn, Vesuvius exploded. A huge column of ash, pumice and gas shot up more than thirty kilometers into the sky. Across the bay, in the town of Misenum, a seventeen-year-old named Pliny the Younger was staying with his uncle, Pliny the Elder, an admiral and scientist. Years later, Pliny wrote that the cloud was shaped like an umbrella pine tree, a tall trunk spreading into branches at the top.",
      "His uncle sailed across the bay with warships to rescue people trapped on the shore. He didn’t come back. Meanwhile, ash and pumice stones rained down on Pompeii for hours, piling up on roofs until they collapsed. Many people fled. The next morning, clouds of scorching hot gas and ash swept down the mountain and buried Pompeii and the nearby town of Herculaneum completely. In Misenum, Pliny and his mother escaped as darkness fell over everything, \"not like a moonless night, but like a sealed room with the lamps put out.\"",
      "Pompeii lay hidden under about six meters of ash for nearly 1,700 years. When people began digging it out in the 1700s, they found a whole Roman town frozen in time: loaves of bread still in an oven, paintings on the walls, and graffiti scratched by ordinary people, about their friends, their favorite gladiators and the elections.",
      "Pliny’s letters are the first eyewitness description of an eruption, and scientists still call this kind of tall, explosive eruption \"Plinian\". Vesuvius is still an active volcano, and today scientists watch it closely, with plans to move people away if it wakes up again."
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
        "File:Composition ruins Pompeii.jpg"
      ],
      [
        "File:Cave Canem Poeta Trágico 03.jpg"
      ]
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
      "On its very first trip, a gust of wind tipped it over, and it sank!",
      "333 years later, divers found it and lifted it up.",
      "Now you can visit it in a museum!"
    ],
    "story": [
      "In the 1620s, King Gustavus Adolphus of Sweden was at war, and he wanted the mightiest warship in the Baltic Sea. He ordered a new ship, the Vasa, with two decks of heavy bronze cannons, sixty-four in all, and covered in hundreds of carved and painted wooden statues: lions, warriors, mermaids and Roman emperors, to show off Sweden’s power.",
      "The king kept asking for changes, and the shipbuilders had no plans on paper to check their work, only rules of thumb. The ship ended up too tall and too heavy at the top, with not enough heavy stones, called ballast, in the bottom to keep it steady. Before it sailed, a captain tested its stability by having thirty sailors run back and forth across the deck. The ship rocked so much that he stopped the test after three runs. But nobody dared to tell the king.",
      "On August 10, 1628, crowds gathered on the shores of Stockholm to watch the Vasa set sail on its first voyage. Flags flew and cannons fired a salute. The ship sailed out into the harbor. Then a gust of wind caught its sails, and it leaned over. It came back up, but a second gust tipped it further, and water poured in through the open gunports. In front of everyone, the Vasa sank. It had sailed only about 1,300 meters.",
      "About thirty people died. Most of the crew survived by clinging to wreckage or swimming. Over the next decades, divers using a bell full of air managed to raise most of the valuable cannons. Then the ship was forgotten.",
      "In 1956, a Swedish ship historian named Anders Franzén searched the harbor with a homemade tool that took samples from the bottom, and pulled up a plug of old black oak. The Vasa had been found. Divers spent years digging tunnels under the hull to pass cables through, and on April 24, 1961, after 333 years, the Vasa rose to the surface again.",
      "The water of the Baltic Sea is cold and not very salty, so the shipworms that eat wooden wrecks in other seas couldn’t live there. The Vasa came up almost complete. Today it stands in its own museum in Stockholm, the best-preserved ship of its time in the world, and one of the most visited museums in Scandinavia."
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
        "File:Harbour of Stockholm - Bonaventura Peeters (1636).jpg"
      ],
      [
        "File:Vasa 14 maj 1961.jpg"
      ],
      [
        "File:Vasa museum In Stockholm.jpg"
      ]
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
      "After four days, the fire was finally stopped.",
      "London was rebuilt with brick and stone, and a new St Paul’s."
    ],
    "story": [
      "In 1666, London was a crowded city of narrow streets and wooden houses, built so close together that the upper floors almost touched across the lanes. That summer had been hot and dry, and the wood was dry as tinder.",
      "Early on Sunday morning, September 2, a fire started in the bakery of Thomas Farriner, the king’s baker, on Pudding Lane. The family escaped through an upstairs window. The Lord Mayor was woken up and came to look, but he thought it was a small fire, said it could easily be put out, and went back to bed.",
      "A strong wind from the east blew the flames from house to house. Near the river, warehouses full of oil, tar, coal and brandy caught fire. People fled with whatever they could carry, piling their things onto carts and boats on the Thames. In those days, firefighting meant leather buckets of water and hooks to pull down burning houses, and it wasn’t enough.",
      "A young navy official named Samuel Pepys wrote about the fire in his diary. He saw pigeons that didn’t want to leave their homes, flying around the windows until their wings burned. He hurried to tell King Charles II, and advised him to pull down houses to stop the fire. As the flames came closer to his own house, Pepys dug a hole in his garden and buried his important papers, his wine and his Parmesan cheese.",
      "For four days the fire burned. The king and his brother James joined in, passing buckets and directing the work. Finally, sailors blew up rows of houses with gunpowder to make gaps that the fire couldn’t jump, and the wind dropped. By then, about 13,000 houses, 87 churches and the great old St Paul’s Cathedral had burned. Very few deaths were recorded, though historians think there may have been more.",
      "London was rebuilt with wider streets and houses of brick and stone instead of wood. The architect Christopher Wren designed a magnificent new St Paul’s Cathedral with a great dome. Near Pudding Lane, a tall column called the Monument was built to remember the fire. It is 202 feet tall, and it stands exactly 202 feet from where the bakery was."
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
        "File:Great Fire of London Map.png"
      ],
      [
        "File:St Paul's Cathedral Dome from One New Change - Square Crop.jpg"
      ]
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
      "Today, a new volcano, the Child of Krakatoa, grows there."
    ],
    "story": [
      "Krakatoa was a volcanic island in the narrow strait between the islands of Java and Sumatra, in what is now Indonesia. Ships sailing between the Indian Ocean and the South China Sea passed by it all the time. It had been quiet for two hundred years.",
      "In May 1883, it began to rumble and puff clouds of ash and steam. Some people even took a boat trip to look at it. The eruptions grew stronger through the summer.",
      "On August 26 and 27, Krakatoa exploded in a series of tremendous blasts. The biggest, at about ten o’clock in the morning on August 27, was probably the loudest sound in recorded history. It was heard nearly 5,000 kilometers away, on the island of Rodrigues in the Indian Ocean, where people thought it was the sound of distant cannons. Most of the island of Krakatoa was blown apart and collapsed into the sea.",
      "The explosions and collapse caused enormous waves, called tsunamis, that swept over the coasts of Java and Sumatra, destroying many towns and villages. Tens of thousands of people lost their lives.",
      "The air wave from the explosion went around the whole Earth about seven times, and instruments measuring air pressure recorded it in cities all over the world. Ash and tiny droplets rose high into the sky and spread around the globe. For months, sunsets everywhere glowed brilliant red, orange and purple. In towns in New York State and Connecticut, the sky was so red one evening that people called out the fire engines, thinking there was a huge fire. The glowing skies may even have inspired painters.",
      "It was the first great disaster that the whole world learned about within hours, thanks to telegraph cables. In 1927, a new volcano began to rise from the sea where Krakatoa had been. It is called Anak Krakatau, \"Child of Krakatoa\", and it is still active today, watched closely by scientists."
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
        "File:AnukKrakatau-volcanological-survey-of-Indonesia-1979.jpg"
      ]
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
      "They rebuilt the city, better than before.",
      "Today, buildings are made to sway without falling down."
    ],
    "story": [
      "California sits on the edge of two of the giant slabs of rock that make up the Earth’s surface. The line where they meet, the San Andreas Fault, runs for more than a thousand kilometers. The slabs slide past each other, but not smoothly: they get stuck for years, building up strain, then suddenly slip.",
      "At 5:12 in the morning on April 18, 1906, they slipped. The ground along the fault jumped sideways by up to six meters. In San Francisco, a city of 400,000 people, the shaking lasted about a minute. Buildings swayed and cracked, chimneys toppled, and streets buckled. People ran out into the streets in their nightclothes.",
      "The worst was still to come. Broken gas pipes and overturned stoves started fires all over the city. And the earthquake had broken the city’s water pipes, so firefighters had almost no water to fight them. The fire chief had been badly hurt in the earthquake. For three days, fires spread across the city. Soldiers and firefighters blew up buildings with dynamite to make firebreaks, but at first, they used the wrong explosives and started even more fires.",
      "When the fires finally burned out, more than 28,000 buildings and most of the city center were destroyed. Thousands of people died, and more than half the city’s people lost their homes. They camped in tents in parks, like Golden Gate Park, and cooked on stoves in the street, because indoor cooking was banned until chimneys could be checked. Friends who had lost each other left messages at a fountain on Market Street, Lotta’s Fountain, which survived, and people still gather there every April 18.",
      "The famous opera singer Enrico Caruso was in town and was so frightened that he swore he would never come back, and he never did.",
      "San Francisco rebuilt quickly, and in 1915 it held a great World’s Fair to show it was back. Scientists studying the 1906 earthquake worked out how faults build up strain and release it, which is still how we understand earthquakes today. Modern buildings in California are designed to sway without falling down."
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
        "File:Palace of Fine Arts (16794p).jpg"
      ],
      [
        "File:SF Transamerica full CA.jpg"
      ]
    ]
  },
  {
    "id": "titanic-and-its-sister-ships",
    "title": "The Titanic and Its Sisters",
    "chapter": "Disasters and Rescues",
    "year": 1912,
    "when": "1911–1916",
    "kids": [
      "Workers in Belfast built three giant sister ships.",
      "The first, Olympic, sailed for many years.",
      "The second was the Titanic.",
      "On its first trip, it hit an iceberg and sank.",
      "After that, every ship had to carry enough lifeboats for everyone.",
      "The third sister, Britannic, became a hospital ship."
    ],
    "story": [
      "In a shipyard in Belfast, in Ireland, workers built three giant sister ships for the White Star Line, one after another: Olympic, Titanic and Britannic. They were the biggest moving objects people had ever made, longer than three football fields, with grand staircases, restaurants and even a swimming pool. Their hulls were divided into compartments with watertight walls, so many people believed they were practically unsinkable.",
      "Olympic went to sea first, in 1911. It crossed the Atlantic hundreds of times over twenty-four years, earning the nickname \"Old Reliable\".",
      "Titanic was next. On April 10, 1912, it left Southampton, England, on its first voyage, to New York, with more than 2,200 passengers and crew. Late at night on April 14, in the icy North Atlantic, the lookouts spotted an iceberg straight ahead. The ship turned, but not fast enough. The iceberg scraped along its side, opening up too many of the compartments, and seawater poured in.",
      "The ship carried only twenty lifeboats, enough for about half the people on board. The rules at the time hadn’t kept up with how big ships had become. The radio operators sent out calls for help, and the ship Carpathia raced through the night toward them. Titanic sank about two hours and forty minutes after hitting the iceberg. When Carpathia arrived, it rescued about 700 people from the lifeboats. More than 1,500 people did not survive.",
      "The disaster changed the rules of the sea. New laws said that every ship must carry enough lifeboats for everyone, hold lifeboat drills, and keep someone listening to the radio day and night. Countries set up the International Ice Patrol, which still watches for icebergs in the North Atlantic today.",
      "Britannic was finished during the First World War and became a hospital ship. In 1916 it hit a sea mine and sank in under an hour, but this time there were plenty of lifeboats and help came quickly, and almost everyone was saved. One stewardess, Violet Jessop, was on board Olympic when it collided with another ship in 1911, survived the sinking of Titanic in 1912, and survived Britannic too."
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
        "File:RMS Olympic arriving Jarrow for scrapping.jpg"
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
        "File:HMHS Britannic.jpg"
      ]
    ]
  },
  {
    "id": "shackleton-endurance-expedition-1914",
    "title": "Trapped in the Ice",
    "chapter": "Disasters and Rescues",
    "year": 1914,
    "when": "1914",
    "kids": [
      "A ship called Endurance sailed to Antarctica.",
      "The sea froze around it, and the ship was stuck in the ice.",
      "The ice crushed the ship, and the men camped on the ice.",
      "They rowed little boats to a rocky island.",
      "A few men sailed a tiny boat across a stormy sea to get help.",
      "They came back for their friends, and everyone was saved!"
    ],
    "story": [
      "In August 1914, the explorer Ernest Shackleton sailed for Antarctica on a strong wooden ship called Endurance, with a crew of twenty-seven men. His plan was to be the first to cross the whole frozen continent on foot. In Buenos Aires, a young stowaway, Perce Blackborow, hid on board; when he was discovered, Shackleton told him that if anyone had to be eaten, he would be first, then made him a steward.",
      "In January 1915, in the Weddell Sea, the sea froze around Endurance and trapped it, long before they could reach land. The ship drifted with the ice through the long, dark Antarctic winter, while the men played football on the ice, trained the sled dogs and put on concerts. Then the ice began to squeeze. In October 1915, it crushed the ship’s timbers, and the men moved onto the ice. A month later, Endurance sank.",
      "The 28 men camped on the floating ice for five months, with three small lifeboats they had saved, living in tents and eating seals and penguins. When the ice finally broke up in April 1916, they rowed through freezing seas for a week to a rocky, empty place called Elephant Island. It was the first time they had stood on solid ground in 497 days.",
      "Nobody would ever look for them there. So Shackleton and five others set off in one of the lifeboats, the James Caird, less than seven meters long, across about 1,300 kilometers of the stormiest ocean on Earth, toward the island of South Georgia, where there were whaling stations. Their navigator, Frank Worsley, could see the Sun only four times on the whole journey to work out their position with his sextant. Waves soaked them constantly, and ice formed on the boat. After sixteen days, they landed on South Georgia.",
      "But they had landed on the wrong side, and their boat was too battered to sail around. So Shackleton, Worsley and Tom Crean walked across the island’s unmapped, icy mountains, for 36 hours without stopping, with screws from the boat stuck through their boots for grip. At last they heard the whistle of the whaling station and stumbled in, filthy and bearded. The station manager didn’t recognize them.",
      "It took four tries to break through the ice to Elephant Island. On August 30, 1916, a Chilean ship, the Yelcho, finally got through. Shackleton called out, \"Are you all well?\" and the reply came back: \"All safe, all well!\" Every one of the 22 men left there had survived. In 2022, explorers found the wreck of Endurance, three kilometers deep in the Weddell Sea, still remarkably whole, with its name still clear on the stern."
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
        "File:South - the story of Shackleton's last expedition, 1914-1917 - Ocean Camp.jpg"
      ],
      [
        "File:Elephant Island with Iceberg.jpg"
      ],
      [
        "File:InSightOfOurGoal-NearingSouthGeorgia.jpg"
      ],
      [
        "File:Yelcho-1906.png"
      ]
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
      "Then its side slid away, and it exploded!",
      "The blast knocked down whole forests.",
      "But soon, flowers grew back in the ash.",
      "Today, plants and animals are coming back to the mountain."
    ],
    "story": [
      "Mount St. Helens was a beautiful snow-capped mountain in Washington State, with a clear lake, Spirit Lake, at its foot, surrounded by thick forests. It hadn’t erupted for more than a hundred years. In March 1980, it began to wake up: small earthquakes shook it, and steam blasted out of new holes at the top.",
      "Scientists rushed to study it. They noticed something alarming: the north side of the mountain was bulging outward, growing about a meter and a half every day, as melted rock, called magma, pushed up inside. They warned that the bulge could collapse. The government closed the area around the volcano, and people living nearby were told to leave.",
      "At 8:32 on Sunday morning, May 18, 1980, a small earthquake shook the mountain. The whole bulging north side slid away in the largest landslide ever recorded. With the side of the mountain gone, the gas and magma trapped inside exploded sideways, like a shaken bottle of soda when the cap comes off.",
      "The blast flattened the forests for miles around, laying huge trees down like matchsticks. A cloud of ash rose more than twenty kilometers into the sky, and the wind carried it across eleven states; in some towns, it was dark at noon. Melted snow and ash made rivers of mud that rushed down the valleys. The mountain lost about 400 meters of height and now has a huge horseshoe-shaped crater. Fifty-seven people died, but scientists believe the closures saved thousands of lives.",
      "Many thought the land would be dead for a very long time. But life came back faster than expected. Pocket gophers and some frogs and fish had survived under the ground and under ice. Seeds blew in. Bright pink fireweed and purple lupine flowers grew in the gray ash, and their roots made the soil richer. Elk and deer returned, and floating logs still cover part of Spirit Lake.",
      "Today, the area is a National Volcanic Monument, a giant outdoor laboratory where scientists study how nature recovers. The mountain is still active, and it’s one of the most closely watched volcanoes in the world."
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
        "File:MSH80 st helens eruption plume 07-22-80.jpg"
      ],
      [
        "File:800604-2-17 Blowdown, Mount St Helens, May 1980 - Hughes (21851831898).jpg"
      ],
      [
        "File:061 Fireweed and MSH resize (21851945358).jpg"
      ],
      [
        "File:Mt St Helens 8985.jpg"
      ]
    ]
  },
  {
    "id": "tilly-smith-2004-tsunami",
    "title": "The Girl Who Warned the Beach",
    "chapter": "Disasters and Rescues",
    "year": 2004,
    "when": "2004",
    "kids": [
      "A girl named Tilly was on holiday at the beach.",
      "Suddenly, the sea pulled far back, and the water bubbled.",
      "Tilly had just learned about tsunamis in school.",
      "She knew: a giant wave was coming!",
      "Her family warned everyone, and they got off the beach just in time.",
      "Now, kids everywhere learn the signs of a tsunami."
    ],
    "story": [
      "On the morning of December 26, 2004, a huge earthquake shook the floor of the Indian Ocean, off the coast of the island of Sumatra in Indonesia. It was one of the strongest earthquakes ever recorded. The sea floor jumped up by several meters along a line more than a thousand kilometers long, pushing up the water above it and sending giant waves, called tsunamis, racing across the ocean as fast as a jet plane.",
      "Far away, on Maikhao Beach in Thailand, a ten-year-old English girl named Tilly Smith was on holiday with her family. It was a sunny morning, and the beach was full of people.",
      "Tilly noticed something strange. The sea was pulling back, far out from the beach, and the water was frothing and bubbling, like the foam on a milkshake. Boats out on the water were bobbing oddly. People walked out onto the wet sand to look.",
      "Just two weeks before, in her geography class at school, her teacher had shown a video about tsunamis. He had explained that before a tsunami arrives, the sea often draws back suddenly from the shore, and that you have only minutes to get to high ground. Tilly recognized the signs. She told her mother, \"Mummy, we must get off the beach now. I think there’s going to be a tsunami.\" At first her mother didn’t understand, but Tilly kept insisting, becoming more and more upset. Her father listened, and told the hotel staff and a guard, who cleared the beach.",
      "Minutes later, a wall of water swept over the beach and into the hotel grounds. Thanks to Tilly, about a hundred people on that beach got away in time, and no one there was killed. Elsewhere around the Indian Ocean, a great many people lost their lives, because there was no warning system and few people knew the signs.",
      "After the disaster, countries around the Indian Ocean built a tsunami warning system, with sensors in the ocean and sirens on the coasts. Today, schools in many countries teach children what Tilly learned: if the sea suddenly pulls back, run to high ground."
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
      "The pilots couldn’t reach an airport. So they landed on a river!",
      "The plane floated, and everyone climbed out onto the wings.",
      "Boats came quickly to pick them up.",
      "Everyone was safe!"
    ],
    "story": [
      "On the afternoon of January 15, 2009, US Airways Flight 1549 took off from LaGuardia Airport in New York, heading for Charlotte, North Carolina, with 155 people on board. The captain was Chesley Sullenberger, called Sully, a pilot with more than forty years of experience who also flew gliders. His first officer was Jeff Skiles.",
      "Less than two minutes after takeoff, about 850 meters up, the plane flew straight into a flock of big Canada geese. Several hit the engines with loud bangs, and both engines lost power. The plane was over one of the most crowded cities in the world, with no engines.",
      "Sully took the controls, while Skiles worked through the emergency checklist to try to restart the engines. Sully radioed air traffic control. They offered him runways at LaGuardia and at another nearby airport, but he quickly worked out that the plane was too low and slow to reach either one. \"We’re gonna be in the Hudson,\" he said: the wide river running along the side of Manhattan.",
      "He glided the plane down over the George Washington Bridge and touched down on the cold river, keeping the wings level and the nose up, so the plane skimmed along the water and stayed in one piece. It was about three and a half minutes after the birds hit.",
      "The flight attendants got everyone out through the doors and onto the wings and inflatable slides, standing in icy water as the plane slowly sank. Within minutes, ferry boats and rescue boats arrived and pulled everyone aboard. Before he left, Sully walked through the cabin twice to make sure no one was left inside. All 155 people survived.",
      "People called it the \"Miracle on the Hudson\". The pilots said it wasn’t a miracle but training, teamwork, and everyone doing their job, from the cabin crew to the ferry captains. The plane is now in a museum in Charlotte, the city it was flying to."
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
        "File:George Washington Bridge from Ross Point NJ1.jpg"
      ],
      [
        "File:US Airways Flight 1549 (N106US) after crashing into the Hudson River (crop 1).jpg"
      ],
      [
        "File:US Air Flight 1549 rescue efforts.jpg"
      ],
      [
        "File:N106US aviation museum.jpg"
      ]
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
      "Rescuers drilled little holes, looking for them.",
      "After 17 days, a note came up: \"We are well, the 33!\"",
      "Engineers built a capsule to pull the miners up, one by one.",
      "After 69 days, all 33 miners came out safely!"
    ],
    "story": [
      "The San José mine is in the Atacama Desert in Chile, one of the driest places on Earth. Miners there dug for copper and gold deep inside the mountain, along a tunnel that spiraled down for kilometers.",
      "On August 5, 2010, a huge part of the mountain collapsed inside the mine, blocking the tunnel. Thirty-three miners were trapped about 700 meters underground, deeper than two Eiffel Towers stacked on top of each other. They gathered in a small emergency shelter. It had food for only two or three days.",
      "Above ground, nobody knew if they were alive. Rescue teams began drilling narrow holes, each about as wide as a grapefruit, trying to hit the shelter. Families camped by the mine and called their camp \"Camp Hope\". Down below, the miners shared out their food: every two days, each man got a spoonful of tuna, a sip of milk and a bite of biscuit. They organized themselves, took turns keeping watch, and prayed together.",
      "On the seventeenth day, August 22, a drill broke through into a tunnel near the shelter. The miners banged on it and tied notes to it. When the drill was pulled up, rescuers found a note written in red: \"Estamos bien en el refugio los 33\", \"We are well in the shelter, the 33.\" The whole country celebrated.",
      "Through that narrow hole, rescuers sent down food, water, medicine, letters from their families and a camera, in long tubes the miners called \"palomas\", or doves. But getting the men out would take a much bigger hole. Three different teams drilled at the same time. Engineers from Chile’s navy, with advice from NASA, built a narrow steel capsule, painted red, white and blue, called the Fénix, just wide enough for one man.",
      "On October 9, a drill broke through. On October 12 and 13, the Fénix went down and came up again and again, carrying the miners one at a time, each ride taking about fifteen minutes. More than a billion people watched on television. After 69 days underground, all thirty-three miners came out alive. The last one out was their shift leader, Luis Urzúa, who had helped keep them organized."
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
        "File:Geotechnical Drilling Rig at Desert - By Eng. Fadi Fayyadh Al Toubeh - panoramio.jpg"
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
      "Divers from all over the world came to help find them.",
      "After nine days, divers found them all, alive!",
      "The divers carried them out through the flooded tunnels, one by one.",
      "Everyone came home safe!"
    ],
    "story": [
      "On June 23, 2018, twelve boys from a soccer team called the Wild Boars, aged eleven to sixteen, and their 25-year-old coach went to explore the Tham Luang cave in northern Thailand after practice. While they were inside, heavy monsoon rain began to pour, and water rushed into the cave, flooding the tunnels behind them. They retreated deeper and deeper into the mountain, until they found a dry, muddy ledge, about four kilometers from the entrance.",
      "When the boys didn’t come home, their families raised the alarm. Thai Navy divers began searching, and soon volunteers and experts came from all over the world: cave divers from Britain, Australia, Europe and elsewhere, engineers, doctors and soldiers. The cave passages were narrow, full of muddy water, with no visibility at all, and fast currents.",
      "Inside, the coach, who had once trained as a Buddhist monk, taught the boys to meditate to stay calm and save energy. They drank water dripping from the cave walls and dug at the rock, hoping to find a way out.",
      "After nine days, on July 2, two British cave divers, Rick Stanton and John Volanthen, came up out of the water near the ledge, and saw thirteen thin, muddy faces in the light of their headlamps. \"How many of you?\" Volanthen asked. \"Thirteen.\" \"Brilliant.\" All of them were alive.",
      "But getting them out seemed almost impossible. The boys couldn’t swim, let alone dive through kilometers of flooded, pitch-black tunnels. More rain was coming, and the oxygen in the cave was getting low. A former Thai Navy SEAL, Saman Kunan, died while placing air tanks along the route, showing how dangerous it was. Meanwhile, workers pumped millions of liters of water out of the cave, and farmers let their fields be flooded so the water could go somewhere.",
      "The divers made a daring plan. An Australian doctor and cave diver, Richard Harris, gave each boy medicine to make him sleep calmly. Then the divers, each guiding one boy in a full-face mask, swam and carried them through the flooded passages, passing them from team to team along a rope. Over three days, July 8 to 10, all twelve boys and their coach were brought out alive. Thousands of people from many countries had worked together to save them."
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
        "File:Cave Diver.png"
      ],
      [
        "File:Divers in Suhadolca 2021.jpg"
      ],
      [
        "File:Full face diving mask - ocean reef.JPG"
      ],
      [
        "File:Tham Luang - monument2.jpg"
      ]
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
      "The Great Pyramid still stands today, after 4,500 years!"
    ],
    "story": [
      "The Great Pyramid at Giza, in Egypt, was built about 4,500 years ago as a tomb for a king, or pharaoh, named Khufu. It was 146 meters tall, and for nearly four thousand years it was the tallest building in the world. It is made of more than two million blocks of stone, many of them weighing as much as a car, and it was built without iron tools, wheels for heavy loads, or cranes.",
      "For a long time, people imagined it was built by armies of slaves. But archaeologists digging near the pyramids found a whole town where the workers lived, with bakeries, breweries and fish stores. The workers were mostly paid laborers, working in teams with names like \"Friends of Khufu\", and they were fed bread, beer and meat. Some were buried in tombs near the pyramid, an honor for those who had built it.",
      "In 2013, archaeologists digging at an ancient harbor on the Red Sea, at a place called Wadi al-Jarf, found something amazing: papyrus scrolls, the oldest ever found with writing on them. They turned out to be the diary of a man named Merer, an inspector in charge of a team of about forty men, written during the building of the Great Pyramid.",
      "Merer’s diary tells us exactly what his team did. They collected blocks of fine white limestone from quarries at Tura, across the Nile River, loaded them on boats, and sailed them down the river and along canals to Giza, where the pyramid was being built. Each round trip took a few days. The diary also mentions that the work was overseen by Ankhhaf, the king’s half-brother. It is like finding a page from a builder’s logbook from 4,500 years ago.",
      "Those white limestone blocks were used for the outside of the pyramid, polished smooth so it gleamed in the sunshine. Much later, most of that casing was taken away to build other buildings, which is why the pyramid looks stepped and rough today.",
      "Exactly how the blocks were raised so high is still debated; most experts think the workers dragged them up long ramps on wooden sledges, pouring water on the sand in front to make it slide more easily. The Great Pyramid is the only one of the Seven Wonders of the Ancient World that still stands today."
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
        "File:All Gizah Pyramids.jpg"
      ]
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
      "One man missed work because he was \"brewing beer\"!",
      "They were paid with bread and food. One year, the food didn’t come.",
      "So they stopped work, until they got their food!"
    ],
    "story": [
      "The pharaohs of ancient Egypt were buried in secret tombs dug deep into the rock of a desert valley, the Valley of the Kings. The craftsmen who dug, carved and painted those tombs lived nearby, in a little walled village now called Deir el-Medina. About seventy families lived there for hundreds of years, from about 1500 to 1100 BC.",
      "Unusually for that time, many of the villagers could read and write. Paper made from papyrus was expensive, so they scribbled notes on pieces of broken pottery and flat chips of limestone, called ostraca. Archaeologists have found thousands of them. They are like a village’s old shopping lists, letters, homework and diaries.",
      "They tell us about ordinary life. There are laundry lists, receipts for buying a donkey, love poems, prayers, and children’s writing practice. There is a register of workers who missed work, with reasons: one man was \"brewing beer,\" another was stung by a scorpion, another had eye trouble, another was busy embalming his brother.",
      "The workers were paid not in money but in food: wheat for bread, barley for beer, fish, vegetables and oil, delivered every month by the government. Around 1157 BC, during the reign of the pharaoh Ramesses III, the deliveries came late, again and again. The workers were hungry.",
      "So they did something remarkable: they stopped working and marched out of their village. They sat down behind a temple and refused to go back to work. \"We are hungry,\" they said, according to the records, and they had no clothes, no oil, no fish and no vegetables. \"Send to the pharaoh, our good lord, about it.\" A scribe named Amennakht wrote it all down. It is one of the earliest strikes in history that we know about.",
      "The officials listened, and the workers were given their rations. When there were more delays, they went on strike again. Thanks to the notes those craftsmen left behind, we know more about the daily lives of these ordinary people than about almost anyone else in the ancient world."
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
        "File:Egyptian harvest.jpg"
      ],
      [
        "File:Arbre sennedjem tombe.jpg"
      ]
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
      "He sat under a tree and thought for a long, long time.",
      "He became known as the Buddha, \"the one who woke up.\"",
      "He taught people to be kind and calm."
    ],
    "story": [
      "About 2,500 years ago, in the foothills of the Himalayas, in what is now Nepal and northern India, a boy named Siddhartha Gautama was born into a royal family. According to Buddhist tradition, a wise man predicted he would become either a great king or a great spiritual teacher. His father wanted him to be king, so he kept Siddhartha inside the palace, surrounded by beautiful gardens and every comfort, and made sure he never saw anything sad or ugly.",
      "Siddhartha grew up, married, and had a son. But the story says that one day, when he was about twenty-nine, he went out of the palace and saw four things he had never seen before: a very old man, a sick man, a dead man being carried to be cremated, and a calm, wandering holy man who owned nothing.",
      "Siddhartha was deeply troubled. Everyone, even a prince, would grow old, get sick and die. He wanted to understand why people suffer, and whether there was a way to be free of it. So one night he left the palace, gave away his fine clothes, cut off his long hair, and became a wandering seeker.",
      "For years he studied with teachers and tried living with almost nothing, eating so little that he became as thin as a skeleton. But that didn’t bring him the answer either. A young woman named Sujata offered him a bowl of rice cooked in milk, and he ate it. He decided that the right path was a \"Middle Way\", neither too much comfort nor too much hardship.",
      "He sat down under a fig tree in a place now called Bodh Gaya, and he promised not to get up until he understood. After a long night of meditation, Buddhists believe, he reached enlightenment, a deep understanding of life and suffering. From then on he was called the Buddha, which means \"the awakened one.\"",
      "He spent the next forty-five years walking across northern India, teaching anyone who would listen, rich or poor: to be kind, to not harm living things, to be honest, and to calm and understand their own minds. Today, hundreds of millions of people around the world follow his teachings. A descendant of the tree he sat under still grows at Bodh Gaya."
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
        "File:Bodhi Tree Maha Bodhi Temple Bodh Gaya India - panoramio.jpg"
      ],
      [
        "File:Afghanistan, Gandhara, Hadda, late Kushan Period - Seated Buddha - 1967.39 - Cleveland Museum of Art.jpg"
      ],
      [
        "File:Buddhist monks walking in front of the temple Haw Pha Bang in Luang Prabang.jpg"
      ]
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
      "The Athenians were outnumbered, but they were brave and clever.",
      "They won, and saved their city!",
      "A story says a runner raced all the way to Athens to tell the news.",
      "That’s why a long race today is called a marathon!"
    ],
    "story": [
      "In 490 BC, the Persian Empire was the largest empire the world had ever seen, stretching from Egypt to India. Its king, Darius, was angry with Athens, a small Greek city that had helped a rebellion against him. He sent a great fleet across the Aegean Sea. It landed on a beach at Marathon, about forty kilometers from Athens.",
      "Athens was in danger. Its army hurried to Marathon and camped in the hills above the beach. They also sent a runner, a messenger named Pheidippides, to the city of Sparta to ask for help. According to the historian Herodotus, he ran about 240 kilometers in two days. But the Spartans said they were in the middle of a religious festival and couldn’t march until the full moon.",
      "The Athenians, with a small group from the town of Plataea, were outnumbered. For several days the two armies watched each other. Then the Athenian generals, led by Miltiades, decided to attack. They made the middle of their line thin and the two ends strong. Wearing heavy bronze armor and carrying big round shields, they ran across the plain toward the Persians.",
      "The Persians pushed back the thin center, but the strong Greek wings beat the Persians on either side, then turned inward. The Persians ran back to their ships and sailed away. The Athenians had won.",
      "But the Persian fleet was sailing around the coast toward Athens itself, which was now unguarded. So the tired Athenian army marched straight back home, about forty kilometers, and arrived in time. When the Persians saw them waiting, they gave up and sailed home.",
      "A famous story, written down hundreds of years later, says a messenger ran all the way from Marathon to Athens to announce the victory, shouted \"We have won!\", and then collapsed. Historians aren’t sure it really happened. But when the modern Olympic Games began in Athens in 1896, organizers created a long-distance race from Marathon to Athens to remember the story. A Greek water carrier, Spyridon Louis, won it. Ever since, a long running race has been called a marathon."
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
        "File:Corinthian helmet 15153 NAMAthens.jpg"
      ],
      [
        "File:Tumulus (tomb) in Marathon.jpg"
      ],
      [
        "File:Statue of Pheidippides along the Marathon Road.jpg"
      ],
      [
        "File:Athens Marathon 1980-01.jpg"
      ]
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
      "Then the Greeks fought at sea, in a narrow strait.",
      "Their fast ships, called triremes, won the battle!",
      "Greece was saved, and Athens built the Parthenon."
    ],
    "story": [
      "Ten years after Marathon, the Persians came back, with a much bigger army and fleet. Their new king, Xerxes, was Darius’s son. His engineers built a bridge of boats across the sea between Asia and Europe and dug a canal across a peninsula so his ships could avoid a dangerous cape. The Greek cities, which often quarreled with each other, had to decide whether to fight together.",
      "Some of them did. They decided to block the Persian army at Thermopylae, a narrow pass between steep mountains and the sea, where a huge army couldn’t spread out. A few thousand Greeks were sent there, led by Leonidas, one of the two kings of Sparta, with his bodyguard of 300 Spartans.",
      "For two days, the Greeks held the pass against wave after wave of Persian soldiers. Herodotus tells that a Greek was warned that the Persian arrows would be so many they would block out the Sun. \"Good,\" said a Spartan named Dienekes, \"then we shall fight in the shade.\"",
      "But a local man showed the Persians a secret path over the mountains, so they could come up behind the Greeks. When Leonidas learned of it, he sent most of the Greeks away to fight another day, and stayed behind with his Spartans and some other soldiers to hold the pass as long as they could. They were all killed, but their stand became one of the most famous in history.",
      "The Persian army marched on and burned Athens. But the Athenians had left their city and taken their families to safety on the island of Salamis. Their leader, Themistocles, had convinced them that their best defense was their fleet of fast warships, called triremes, each rowed by 170 oarsmen. He even sent a secret message to Xerxes, pretending to be on his side, to tempt the Persian fleet into the narrow strait next to Salamis.",
      "Xerxes set up a golden throne on a hillside to watch his fleet win. Instead, in the cramped strait, the big Persian fleet couldn’t move freely, and the Greek ships rammed and broke them. The Persians lost, and Xerxes went home. A year later the Greeks won again on land. Free from the Persian threat, Athens went on to a golden age, building the Parthenon and producing great plays, philosophy and science."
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
        "File:Strait of Salamis.jpg"
      ],
      [
        "File:Olympias.1.JPG"
      ],
      [
        "File:Parthenon from west.jpg"
      ]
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
      "He led his army across mountains and deserts, all the way to India.",
      "In Egypt, he started a great city named after himself: Alexandria.",
      "His tired soldiers wanted to go home, so he turned back.",
      "He built the biggest empire the world had ever seen."
    ],
    "story": [
      "Alexander was born in 356 BC in Macedonia, a kingdom just north of Greece. A famous story says that when he was a boy, his father, King Philip, was offered a magnificent black horse named Bucephalus that no one could ride. Alexander noticed that the horse was afraid of its own shadow. He turned its head toward the Sun, so the shadow fell behind it, calmed it, and rode it. Bucephalus carried him for the rest of the horse’s life.",
      "His teacher was the great Greek thinker Aristotle, who taught him about science, medicine, poetry and philosophy. Alexander loved Homer’s stories of heroes and is said to have slept with a copy of the Iliad under his pillow.",
      "When Alexander was twenty, his father was killed, and he became king. Two years later, he crossed into Asia with an army to attack the Persian Empire, the old enemy of the Greeks. According to legend, in the town of Gordium there was a rope tied in a knot so complicated that no one could untie it, and it was said that whoever did would rule Asia. Alexander drew his sword and sliced it in two.",
      "He won battle after battle against the Persian king, Darius III. In Egypt, the people welcomed him as a pharaoh, and near the mouth of the Nile he founded a new city named after himself: Alexandria. It became one of the greatest cities of the ancient world, with a famous lighthouse and library.",
      "He kept going, east across Persia, over mountains and deserts, until he reached India, more than five thousand kilometers from home. There, after years away, his tired soldiers refused to go any farther, and Alexander had to turn back.",
      "In 323 BC, in the city of Babylon, he fell ill and died, at just thirty-two years old. His empire, the largest in the world at that time, split apart among his generals. But the cities he founded, at least a dozen of them named Alexandria, spread the Greek language, art and ideas across a huge part of the world, from Egypt to Afghanistan."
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
        "File:Hindu Kush mountains (30357238428).jpg"
      ],
      [
        "File:Lighthouse - Thiersch.png"
      ],
      [
        "File:Alexander Sarcophagus, Istanbul Archaeological Museums 2020.jpg"
      ],
      [
        "File:Map-alexander-empire.png"
      ]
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
      "Today, his lions and wheel are on India’s flag and money."
    ],
    "story": [
      "About 2,300 years ago, most of India was ruled by the Maurya Empire. Around 268 BC, a prince named Ashoka became emperor. In his early years, he was known as a fierce and ambitious ruler who wanted to make his empire even bigger.",
      "About eight years into his reign, Ashoka invaded Kalinga, a kingdom on the east coast of India, along the Bay of Bengal. The war was terrible. Ashoka himself later wrote that about a hundred thousand people were killed, and many more were taken from their homes or died afterward.",
      "Ashoka had won. But when he saw what the war had done, he was filled with sorrow. He wrote that he deeply regretted the suffering, and that even a tiny part of it now made him sad. He decided he would never again conquer with war. Instead, he would rule by \"dhamma\", meaning goodness and right living, and he became a follower of the Buddha’s teachings.",
      "He wanted all his people to know what he had learned. So he had messages carved into great rocks and on tall, polished stone pillars across his empire, in the languages and scripts that local people used. They told people to be kind to their parents, to treat servants and the poor well, to tell the truth, to respect people of other religions, and not to harm animals. Ashoka wrote that he had ordered hospitals built for people and for animals, wells dug, and shade trees planted along roads for travelers.",
      "He also sent teachers far and wide, including his own son and daughter to Sri Lanka, which helped spread Buddhism across Asia. After he died, his empire broke apart, and over centuries people forgot how to read the old writing on the pillars. In 1837, a British scholar named James Prinsep finally deciphered it, and the world rediscovered Ashoka’s words.",
      "Today, the top of one of Ashoka’s pillars, four lions sitting back to back, is the national emblem of India. And the wheel carved below them, the Ashoka Chakra, is in the middle of India’s flag."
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
        "File:Lion Capital of Ashoka.jpg"
      ]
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
      "He built roads, and long walls to protect his land.",
      "He wanted to live forever, and searched for a magic potion.",
      "He was buried with an army of clay soldiers!"
    ],
    "story": [
      "For hundreds of years, the land of China was divided into rival kingdoms that fought constant wars. This time is called the Warring States period. Each kingdom had its own coins, its own weights for measuring grain, even its own ways of writing some words.",
      "One kingdom, Qin, in the west, grew very strong. In 246 BC, a boy named Ying Zheng became its king at the age of thirteen. When he grew up, his armies conquered the other kingdoms one by one. In 221 BC, he defeated the last of them, and declared himself the First Emperor: Qin Shi Huang. China may even take its name from his kingdom, Qin.",
      "He wanted to hold his huge empire together, so he made everything the same. Everyone had to write characters the same way, so people across the empire could read the same documents. There was one kind of coin, round with a square hole. He set the same weights and measures, and even the same distance between cart wheels, so carts could use the same ruts in the roads. He built thousands of kilometers of roads and canals, and joined up walls along the northern border to keep out raiders, an early part of what became the Great Wall.",
      "He was also harsh. He forced hundreds of thousands of people to work on his projects. According to later historians, he ordered books that disagreed with his rule to be burned and punished scholars who criticized him.",
      "The First Emperor was afraid of dying. He sent expeditions across the sea to search for a potion that would let him live forever, and he may have taken pills containing mercury, a poisonous metal, believing they would help. He died in 210 BC, while traveling across his empire.",
      "He was buried in an enormous tomb under a man-made hill. An ancient historian wrote that it contained a model of his empire, with rivers of flowing mercury. The tomb has never been opened, and scientists have found high levels of mercury in the soil of the hill. In 1974, farmers digging a well nearby found something amazing: an army of life-sized soldiers made of clay, guarding the emperor in the afterlife."
    ],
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
        "File:Great Wall of China July 2006.JPG"
      ],
      [
        "File:Park at the Mausoleum of the First Qin Emperor (93324).jpg"
      ],
      [
        "File:51714-Terracota-Army.jpg"
      ]
    ]
  },
  {
    "id": "hannibal-war-elephants-alps-218-bc",
    "title": "Elephants over the Alps",
    "chapter": "Ancient World",
    "year": -218,
    "when": "218 BC",
    "kids": [
      "Long ago, Carthage and Rome were enemies.",
      "A general named Hannibal had a surprising plan.",
      "He led an army, with elephants, toward Italy.",
      "They crossed the snowy Alps mountains!",
      "It was very hard, and many animals didn’t make it.",
      "People still talk about Hannibal’s march over the Alps."
    ],
    "story": [
      "More than two thousand years ago, two powers fought to control the Mediterranean Sea: Rome, in Italy, and Carthage, a rich trading city in North Africa, in what is now Tunisia. They fought three long wars. Hannibal was a general of Carthage. The Roman historian Livy wrote that when Hannibal was nine years old, his father made him swear never to be a friend of Rome.",
      "In 218 BC, a new war began. The Romans expected Hannibal to attack by sea, or to fight in Spain, where Carthage had lands. Instead, he did something nobody expected. He marched his army, tens of thousands of soldiers, thousands of horses and thirty-seven war elephants, from Spain over the Pyrenees mountains, across southern France, and over the Alps, to attack Rome from the north.",
      "Getting elephants across the wide Rhône River was a problem: they were afraid of the water. Hannibal’s engineers built huge rafts and covered them with earth so they looked like solid ground, and floated the elephants across.",
      "They reached the Alps in the autumn, as the first snow fell. The paths were narrow and icy, with steep drops below. Mountain tribes attacked them, and landslides swept away men and animals. At one point, the story goes, a giant rock blocked the way, and the soldiers heated it with fire and poured sour wine on it to crack it. After about fifteen days, Hannibal’s army came down into northern Italy. He had lost about half of his soldiers, and most of the elephants died soon after in the cold winter.",
      "Still, Hannibal shocked Rome. For fifteen years he marched around Italy, winning famous battles, but he never captured the city of Rome itself. Rome kept raising new armies.",
      "Finally, a Roman general named Scipio invaded Africa and attacked Carthage itself, and Hannibal had to sail home to defend it. In 202 BC, at Zama, Scipio defeated him. Rome won the war, and went on to rule the whole Mediterranean. But Hannibal’s march over the Alps with elephants is still remembered as one of the boldest journeys in history."
    ],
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
    "kidPictures": [
      [
        "File:Punic Ruins, Carthage.jpg"
      ],
      [
        "File:Hannibal Barca bust from Capua photo.jpg"
      ],
      [
        "File:Hannibal traversant les Alpes à dos d'éléphant - Nicolas Poussin.jpg"
      ],
      [
        "File:Julian Alps from Vrsic Pass (3).jpg"
      ],
      [
        "File:Col de la Traversette @ Lancebranlette 01.jpg"
      ],
      [
        "File:African bush elephants (Loxodonta africana) female with six-week-old baby.jpg"
      ]
    ]
  },
  {
    "id": "assassination-of-julius-caesar-44-bc",
    "title": "The Ides of March",
    "chapter": "Ancient World",
    "year": -44,
    "when": "44 BC",
    "kids": [
      "Long ago, Rome had no king. The Senate helped rule.",
      "Julius Caesar was a famous general, and very powerful.",
      "Some senators were afraid he wanted to be king.",
      "A fortune-teller warned him: beware the Ides of March!",
      "On March 15, the senators turned against him.",
      "Soon after, Rome got its first emperor."
    ],
    "story": [
      "For about five hundred years, Rome was a republic. It had no king. Instead, two leaders called consuls were chosen every year, and a council of important men, the Senate, helped govern. Romans hated the idea of a king.",
      "Julius Caesar was a brilliant general and speaker, and very popular with ordinary Romans. He conquered Gaul, what is now France, and wrote books about his wars. But the Senate feared he was becoming too powerful and ordered him to give up his army. In 49 BC, Caesar led his army across the Rubicon, a small river that marked the border of Italy, which was against the law. He is said to have declared, \"The die is cast,\" meaning there was no going back. He won the civil war that followed.",
      "Caesar made many changes. He gave land to poor soldiers and fixed the calendar, creating the leap year. But in early 44 BC he was named dictator for life. To many senators, that sounded like a king.",
      "A group of about sixty senators made a secret plan to kill him, led by Gaius Cassius and Marcus Brutus. Brutus was a man Caesar had forgiven after the civil war, and even treated like a friend. They believed they were saving the Republic.",
      "There were warnings, according to ancient writers. A fortune-teller had told Caesar to beware of danger until the Ides of March, the Roman name for March 15. The night before, his wife Calpurnia had a frightening dream and begged him to stay home. But on March 15, 44 BC, Caesar went to the Senate meeting. The plotters surrounded him there and stabbed him, and he died. In Shakespeare’s play, he says \"Et tu, Brute?\", \"You too, Brutus?\", but those words were made up by Shakespeare.",
      "The plotters hoped to bring back the Republic, but it led to more civil wars instead. In the end, Caesar’s adopted son Octavian won, and became Augustus, the first Roman emperor. Rome never had a republic again. The month of July is still named after Julius Caesar."
    ],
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
      "Curia Julia",
      "Roman Forum"
    ],
    "kidPictures": [
      [
        "File:Forum romanum 6k (5760x2097).jpg"
      ],
      [
        "File:The \"Tusculum portrait\", a rare bust of Julius Caesar in his lifetime, 45 - 43 BC, Moi, Auguste, Empereur de Rome exhibition, Grand Palais, Paris - 14628246546.jpg"
      ],
      [
        "File:Roman relief, Forum Romanum, Decennalia Base, Rome (2005).jpg"
      ],
      [
        "File:Ides of march coin.jpg"
      ],
      [
        "File:Largo di Torre Argentina 4.jpg"
      ],
      [
        "File:Statue-Augustus.jpg"
      ]
    ]
  },
  {
    "id": "secret-of-silk-silkworm-eggs",
    "title": "The Secret of Silk",
    "chapter": "Middle Ages",
    "year": 552,
    "when": "About AD 552",
    "kids": [],
    "story": [
      "For hundreds of years, merchants carried bolts of smooth, shimmering silk along the Silk Road from China to Persia and the Mediterranean, while outsiders knew very little about how silk was actually made.",
      "According to a story told by the 6th-century historian Procopius, two monks traveled to the eastern lands and returned to Constantinople around the 550s carrying silkworm eggs tucked inside hollow bamboo canes. Whether every detail is legend or lore, silk-making took root in the Byzantine Empire, ending China's monopoly on the craft."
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
    ]
  },
  {
    "id": "muhammad-and-the-hijra-622",
    "title": "The Journey to Medina",
    "chapter": "Middle Ages",
    "year": 622,
    "when": "622",
    "kids": [],
    "story": [
      "In early 7th-century Mecca, Muhammad began preaching devotion to one God and calling for care for the poor and vulnerable, which put him at odds with influential Meccan leaders who saw their status and trade threatened.",
      "In AD 622, facing rising pressure and danger, Muhammad and his followers made the journey—the Hijra—north to the oasis town of Medina, where leaders had invited him to help settle local feuds. That move shaped the first Muslim community and was later chosen as Year 1 of the Islamic calendar."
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
    ]
  },
  {
    "id": "genghis-khan-and-mongol-empire",
    "title": "The Mongol Riders",
    "chapter": "Middle Ages",
    "year": 1206,
    "when": "1206",
    "kids": [],
    "story": [
      "Growing up as a boy named Temüjin on the windswept Mongolian steppe in the late 1100s, he faced raids, capture, and hard survival after his father's death.",
      "Through alliances, strategy, and fierce determination, he united rival steppe tribes and was named Genghis Khan in 1206. He organized his army by tens, hundreds, and thousands, set up fast horse-relay stations called the Yam to carry messages quickly across vast distances, and launched conquests that built the largest contiguous land empire in history."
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
    ]
  },
  {
    "id": "mansa-musa-pilgrimage-to-mecca-1324",
    "title": "The Golden King of Mali",
    "chapter": "Middle Ages",
    "year": 1324,
    "when": "1324",
    "kids": [],
    "story": [
      "In the 1300s, the Mali Empire in West Africa grew wealthy from goldfields and caravan trade crossing the Sahara Desert, with cities like Timbuktu becoming centers of learning and commerce.",
      "In 1324, ruler Mansa Musa set out on a famous pilgrimage to Mecca with a massive caravan of attendants, camels, and gold. Stopping in Cairo, he handed out and spent so much gold that its market value in Egypt dropped for years—and travelers' tales of his wealth drew wider attention to West Africa on maps of the world."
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
    ]
  },
  {
    "id": "joan-of-arc-1429-1431",
    "title": "Joan of Arc",
    "chapter": "Middle Ages",
    "year": 1429,
    "when": "1429",
    "kids": [],
    "story": [
      "By 1429, much of northern France was under English or Burgundian control during the long Hundred Years' War, and the French royal heir Charles had not yet been crowned king.",
      "A teenage girl from Domrémy named Joan of Arc—saying divine voices called her to help lift the siege of Orléans and see Charles crowned—convinced the prince to give her a place with the army. She inspired troops at Orléans in 1429, but in 1430 she was captured in battle, handed over to her enemies, and burned at the stake in Rouen in 1431."
    ],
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
    ]
  },
  {
    "id": "fall-of-constantinople-1453",
    "title": "Ships over a Hill",
    "chapter": "Middle Ages",
    "year": 1453,
    "when": "1453",
    "kids": [],
    "story": [
      "For a thousand years, Constantinople stood behind towering double land walls and guarded its Golden Horn inlet with a heavy iron chain, turning away many would-be conquerors.",
      "In 1453, 21-year-old Ottoman Sultan Mehmed II laid siege with huge cannons that battered the walls—and when the harbor chain blocked his ships, he had wooden tracks laid and greased so crews could haul dozens of ships over a hill right into the Golden Horn. After intense fighting in May 1453, the city fell, bringing the Byzantine Empire to an end."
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
    ]
  },
  {
    "id": "tenochtitlan-and-cortes-1519-1521",
    "title": "The City on the Lake",
    "chapter": "Middle Ages",
    "year": 1519,
    "when": "1519",
    "kids": [],
    "story": [
      "Rising from an island in Lake Texcoco in central Mexico, the Aztec capital Tenochtitlan amazed visitors with causeways, aqueducts, bustling markets, and chinampas—productive raised garden plots built on the lakebed.",
      "When Hernán Cortés arrived with Spanish forces in 1519, he navigated delicate diplomacy with Emperor Moctezuma II and teamed up with Indigenous rivals who resented Aztec rule. As conflict escalated, an outbreak of smallpox—a disease with no prior history in the Americas—hit Tenochtitlan hard before the city fell in 1521."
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
    ]
  },
  {
    "id": "inca-empire-chasquis-and-atahualpa",
    "title": "Roads in the Clouds",
    "chapter": "Middle Ages",
    "year": 1532,
    "when": "1532",
    "kids": [],
    "story": [
      "High in the Andes mountains, Inca builders connected steep valleys and high plateaus with thousands of miles of roads, fitted stone walls that stood firm in earthquakes, and woven grass suspension bridges—one of which, Q'eswachaka, is still rewoven each year.",
      "Fast relay runners called chasquis sprinted between stations to pass messages along the network. In 1532, Spanish conquistador Francisco Pizarro and a small force ambushed and captured Emperor Atahualpa at Cajamarca; Atahualpa offered a room filled with gold and silver as ransom, yet Pizarro still had him executed in 1533."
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
    ]
  },
  {
    "id": "spanish-armada-1588",
    "title": "The Spanish Armada",
    "chapter": "Wars",
    "year": 1588,
    "when": "1588",
    "kids": [],
    "story": [
      "In the summer of 1588, King Philip II of Spain sent a grand fleet of roughly 130 ships—the Spanish Armada—north toward England to help carry an invading army across the Channel.",
      "In the Channel, agile English vessels harassed the fleet and, off Calais, sent blazing fireships drifting toward the anchored ships at night, breaking their tight defensive formation. Forced to sail home the long way around stormy Scotland and Ireland, many Spanish ships were battered by gales and shipwrecked."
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
    ]
  },
  {
    "id": "napoleon-march-to-moscow-1812",
    "title": "Napoleon’s Winter in Russia",
    "chapter": "Wars",
    "year": 1812,
    "when": "1812",
    "kids": [],
    "story": [
      "By 1812, Napoleon's armies dominated much of continental Europe, and he gathered a massive force—over half a million men across the campaign—to invade Russia and force Tsar Alexander I to comply with his trade blockade.",
      "Instead of fighting a single knockout battle near the border, Russian commanders retreated deep into the country, straining Napoleon's supply lines. When Napoleon entered Moscow in September, much of the city burned and no peace came—turning the autumn and winter retreat back west into a grueling disaster."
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
    ]
  },
  {
    "id": "how-first-world-war-began-1914",
    "title": "How a Wrong Turn Started a War",
    "chapter": "Wars",
    "year": 1914,
    "when": "1914",
    "kids": [],
    "story": [
      "In June 1914, Europe already had tense rivalries and interlocking military alliances, yet peace still held—until a single day in Sarajevo.",
      "On June 28, 1914, Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, survived a grenade attack in the city, but later that morning his driver took a wrong turn and stopped near a café where conspirator Gavrilo Princip happened to be—and Princip shot him. Within weeks, blame, ultimatums, and chain-reaction mobilizations drew major European powers into the First World War."
    ],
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
      "Latin Bridge"
    ]
  },
  {
    "id": "christmas-truce-1914",
    "title": "The Christmas Truce",
    "chapter": "Wars",
    "year": 1914,
    "when": "1914",
    "kids": [],
    "story": [
      "By December 1914, the first months of World War I had bogged down into cold, muddy trenches facing each other across 'no-man's-land' on the Western Front.",
      "As Christmas approached, quiet along parts of the line turned into an informal truce: soldiers called across the trenches, sang songs, traded chocolate, cigarettes, or buttons, and stepped out into no-man's-land to bury the dead and even kick a ball around. High commands on both sides soon cracked down to keep the war going, making the truce a brief human pause."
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
    ]
  },
  {
    "id": "evacuation-of-dunkirk-1940",
    "title": "The Little Ships of Dunkirk",
    "chapter": "Wars",
    "year": 1940,
    "when": "1940",
    "kids": [],
    "story": [
      "In May 1940, fast German armored thrusts cut through northern France and pushed hundreds of thousands of British, French, and Belgian soldiers back toward the English Channel port of Dunkirk.",
      "While rear-guard units held a tight defensive perimeter around the town and harbor, the Royal Navy organized Operation Dynamo—aided by hundreds of smaller 'little ships' including ferries, fishing boats, and private craft able to reach shallow beaches and piers. Over nine days, more than 338,000 troops were pulled off the coast, preserving a vital fighting force."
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
    ]
  },
  {
    "id": "navajo-code-talkers-wwii",
    "title": "The Code No One Could Break",
    "chapter": "Wars",
    "year": 1942,
    "when": "1942",
    "kids": [],
    "story": [
      "In fast-moving Pacific island battles during World War II, military commanders needed a way to send radio orders quickly without enemy listeners cracking the cipher.",
      "The U.S. Marine Corps recruited Navajo speakers who built a code around their tonal, complex language—using everyday words or clever metaphors for military terms like planes, ships, and commands—translating messages in seconds without slow machines. Afterward, many code talkers returned home to a country where federal boarding schools had once tried to stamp out their native language."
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
    ]
  },
  {
    "id": "rescue-of-danish-jews-1943",
    "title": "The Boats to Sweden",
    "chapter": "Wars",
    "year": 1943,
    "when": "1943",
    "kids": [],
    "story": [
      "For much of the German occupation of Denmark during World War II, Danish institutions and citizens pushed back against harsh anti-Jewish measures until German officials planned a mass roundup in early October 1943.",
      "A German diplomat tipped off Danish contacts, and the warning spread fast—leading neighbors, doctors, church leaders, and resistance helpers to hide families and arrange boat crossings across the narrow sound to Sweden. Thanks to that collective effort, around seven thousand Danish Jews escaped to safety in Sweden."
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
    ]
  },
  {
    "id": "d-day-weather-forecast-and-inflatable-army-1944",
    "title": "The Weather and the Rubber Tanks",
    "chapter": "Wars",
    "year": 1944,
    "when": "1944",
    "kids": [],
    "story": [
      "Launching an amphibious invasion across the English Channel onto the beaches of Normandy in June 1944 depended heavily on the weather—rough surf could swamp landing craft, and low clouds could scatter paratroopers.",
      "When storms spoiled an initial June 5 target, chief weather forecaster Group Captain James Stagg and his team spotted a brief break of calmer weather for June 6, leading General Eisenhower to give the go-ahead. At the same time, Allied deception units used inflatable tanks, fake camps, and phony radio chatter to keep German forces guessing about where the real blow would fall."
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
    ]
  },
  {
    "id": "berlin-airlift-1948-1949",
    "title": "Feeding a City by Air",
    "chapter": "Wars",
    "year": 1948,
    "when": "1948",
    "kids": [],
    "story": [
      "In June 1948, with tensions rising between the Soviet Union and Western Allies after World War II, Soviet authorities cut off road, rail, and canal routes into West Berlin—leaving over two million residents and Allied garrisons cut off from overland supplies.",
      "Western leaders answered with a massive airlift: hundreds of transport planes flew in day and night carrying flour, coal, medicine, and everyday goods, landing at tight intervals even in winter fog. After nearly a year and hundreds of thousands of flights, the blockade ended in May 1949."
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
    ]
  },
  {
    "id": "cuban-missile-crisis-arkhipov-1962",
    "title": "The War That Didn’t Happen",
    "chapter": "Wars",
    "year": 1962,
    "when": "1962",
    "kids": [],
    "story": [
      "For thirteen days in October 1962, the United States and the Soviet Union stood closer to nuclear war than at any other time in history. American spy planes had photographed Soviet nuclear missile sites being built on the island of Cuba, just ninety miles from Florida, and President John F. Kennedy ordered a naval blockade around the island.",
      "One of the closest calls happened underwater, hidden from the news cameras. Four Soviet submarines had slipped toward Cuba, including submarine B-59, which carried a torpedo tipped with a nuclear warhead.",
      "On October 27, U.S. Navy ships spotted B-59 and began dropping small practice depth charges—loud underwater explosions meant to signal the submarine to come to the surface.",
      "Deep below, the Soviet crew had been cut off from radio news from Moscow for days. Inside the submarine, the air conditioning had failed, temperatures climbed past 110 degrees, and the crew barely had enough air to breathe. The captain feared World War III had already started above them and wanted to launch the nuclear torpedo.",
      "Usually, launching required agreement from the captain and the political officer. Because Vasili Arkhipov was the flotilla's chief of staff riding aboard B-59, all three men had to agree. Two said yes; Arkhipov said no, keeping calm and persuading the captain to surface and await orders from Moscow instead. That single refusal prevented a nuclear explosion that could have triggered all-out war."
    ],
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
    ]
  },
  {
    "id": "democracy-in-athens-and-ostracism",
    "title": "Voting in Ancient Athens",
    "chapter": "Freedom and Fairness",
    "year": -450,
    "when": "400s BC",
    "kids": [],
    "story": [
      "In 5th-century BC Athens, citizens didn't just pick representatives once every few years—eligible citizens met in open assemblies on the Pnyx hill to speak, debate, and vote directly on decrees and policies.",
      "To keep any single leader from turning into a tyrant, Athenians used a practice called ostracism: if a vote was called, citizens scratched a name onto a piece of broken pottery—an ostrakon—and the person with the most votes against them had to leave Athens for ten years without losing property or honor."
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
    ]
  },
  {
    "id": "magna-carta-1215",
    "title": "Magna Carta",
    "chapter": "Freedom and Fairness",
    "year": 1215,
    "when": "1215",
    "kids": [],
    "story": [
      "By 1215, England's King John had angered many barons and church leaders with steep taxes, costly war losses, and harsh punishments.",
      "Armed barons forced John to meet at Runnymede by the Thames in June 1215 and agree to Magna Carta—a charter stating that even the king was subject to the law and could not simply seize property or imprison free men without lawful judgment. Fighting broke out again within months, yet later kings reissued revised versions that kept the charter's principles alive."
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
    ]
  },
  {
    "id": "american-independence-and-statue-of-liberty",
    "title": "The Statue of Liberty’s Story",
    "chapter": "Freedom and Fairness",
    "year": 1776,
    "when": "1776–1886",
    "kids": [],
    "story": [
      "When the Statue of Liberty rose in New York Harbor in 1886, it was a gift from France—designed by Frédéric Auguste Bartholdi with an internal iron framework engineered by Gustave Eiffel—marking friendship between two republics.",
      "That bond reached back to the American War of Independence, when colonists clashed with British rule over taxes and self-government and declared independence in 1776. Crucial French money, weapons, soldiers, and naval forces helped turn the tide, culminating in the 1781 victory at Yorktown that led to peace and independence."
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
    ]
  },
  {
    "id": "french-revolution-1789-to-napoleon",
    "title": "Storming the Bastille",
    "chapter": "Freedom and Fairness",
    "year": 1789,
    "when": "1789",
    "kids": [],
    "story": [
      "In 1789, France was deep in debt, ordinary people struggled with high bread prices after poor harvests, and commoners carried heavy taxes while nobles and clergy held sweeping privileges.",
      "In July 1789, crowds in Paris attacked the Bastille—a royal fortress and prison—sparking sweeping changes that ended feudal privileges, toppled the monarchy, and created a republic. After years of turmoil, fierce political swings, and wars with neighboring monarchies, general Napoleon Bonaparte seized power in 1799 and soon crowned himself emperor."
    ],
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
    ]
  },
  {
    "id": "haitian-revolution-1791-1804",
    "title": "Haiti Wins Its Freedom",
    "chapter": "Freedom and Fairness",
    "year": 1791,
    "when": "1791",
    "kids": [],
    "story": [
      "In the late 1700s, the Caribbean colony of Saint-Domingue produced a huge share of the world's sugar and coffee through brutal plantation slavery.",
      "Inspired by ideals of liberty and driven by resistance to bondage, enslaved people launched a massive revolt in 1791, with skilled commander Toussaint Louverture rising to lead forces in a complex struggle against French, Spanish, and British armies. Even after Louverture was captured and died in French imprisonment, Jean-Jacques Dessalines and his forces prevailed, declaring Haiti independent on January 1, 1804."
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
    ]
  },
  {
    "id": "harriet-tubman-lincoln-and-end-of-slavery",
    "title": "The Underground Railroad",
    "chapter": "Freedom and Fairness",
    "year": 1849,
    "when": "1849–1865",
    "kids": [],
    "story": [
      "Born into slavery in Maryland, Harriet Tubman escaped north to freedom in 1849—and then risked arrest and capture again and again by returning to guide roughly seventy people (by her own account, across about thirteen trips) along the Underground Railroad.",
      "During the American Civil War, she worked with Union forces as a scout, nurse, and intelligence gatherer, helping lead a raid along South Carolina's Combahee River that freed hundreds of enslaved people. President Abraham Lincoln issued the Emancipation Proclamation in 1863, and the Thirteenth Amendment abolished slavery nationwide in December 1865."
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
    ]
  },
  {
    "id": "last-emperor-of-china-puyi",
    "title": "The Last Emperor",
    "chapter": "Freedom and Fairness",
    "year": 1908,
    "when": "1908",
    "kids": [],
    "story": [
      "In 1908, a toddler named Puyi—not yet three years old—was placed on the Dragon Throne as the last emperor of China's Qing dynasty.",
      "China was already straining under rebellions, foreign pressure, and calls for reform, and in 1911–1912 a revolution toppled the imperial system that had lasted more than two thousand years. After later years as a figurehead ruler under Japanese control in Manchuria and time in custody, Puyi spent his final years as an ordinary citizen working in Beijing."
    ],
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
    ]
  },
  {
    "id": "gandhis-salt-march-1930",
    "title": "The March to the Sea for Salt",
    "chapter": "Freedom and Fairness",
    "year": 1930,
    "when": "1930",
    "kids": [],
    "story": [
      "Salt is something every person needs to live, yet under British colonial rule in India, salt laws and taxes barred Indians from freely making or selling it on their own coasts.",
      "In March 1930, Mahatma Gandhi set out on a 240-mile march on foot from his ashram near Ahmedabad to the sea at Dandi, joined along the route by growing crowds. Reaching the shore in April and picking up salt formed by evaporating seawater was a simple, unmistakable act of peaceful defiance that sparked nationwide protests."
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
    "imageArticles": []
  },
  {
    "id": "from-enemies-to-european-union-coal-steel",
    "title": "From Enemies to Friends",
    "chapter": "Freedom and Fairness",
    "year": 1951,
    "when": "1951",
    "kids": [],
    "story": [
      "Within seventy-five years, France and Germany fought three major wars—in 1870, 1914, and 1939—leaving cities in ruins and millions dead across Europe.",
      "In 1951, six nations—France, West Germany, Italy, Belgium, the Netherlands, and Luxembourg—took a practical step toward lasting peace by creating a shared market for coal and steel, the essential materials of heavy industry and war. That economic cooperation expanded over decades into the European Union."
    ],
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
    ]
  },
  {
    "id": "montgomery-bus-boycott-1955-1956",
    "title": "The Bus Boycott",
    "chapter": "Freedom and Fairness",
    "year": 1955,
    "when": "1955",
    "kids": [],
    "story": [
      "On December 1, 1955, in Montgomery, Alabama, Rosa Parks refused a bus driver's order to give up her seat in the 'colored section' when the front filled up, leading to her arrest.",
      "Local organizers—including the Women's Political Council, E. D. Nixon, and young pastor Martin Luther King Jr.—called for a boycott of city buses that lasted 381 days. Because buses were vital for work and school, neighbors organized carpools and walked miles while legal challenges led to a Supreme Court affirmation ending segregated seating on Montgomery buses."
    ],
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
    "imageArticles": []
  },
  {
    "id": "fall-of-the-berlin-wall-1989",
    "title": "The Night the Wall Opened",
    "chapter": "Freedom and Fairness",
    "year": 1989,
    "when": "1989",
    "kids": [],
    "story": [
      "For twenty-eight years after August 1961, the Berlin Wall of concrete, barbed wire, and watchtowers cut through Berlin, separating families and keeping East Germans from traveling freely to the West.",
      "On the evening of November 9, 1989, East German spokesman Günter Schabowski announced new travel rules at a live press conference and, when pressed on timing, said they applied 'immediately, without delay.' News flashed on television, thousands of people gathered at checkpoints like Bornholmer Strasse, and stressed border guards eventually swung the gates open."
    ],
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
    ]
  },
  {
    "id": "south-africa-1994-election",
    "title": "Everyone Votes in South Africa",
    "chapter": "Freedom and Fairness",
    "year": 1994,
    "when": "1994",
    "kids": [],
    "story": [
      "Under South Africa's apartheid system, laws divided people by race and barred the Black majority from voting in national elections or choosing their government.",
      "Following decades of resistance, international pressure, and negotiations after Nelson Mandela was freed in 1990 after twenty-seven years in prison, South Africa held its first open, multiracial election in April 1994. Millions of first-time voters waited in long, patient lines around the country to cast ballots, electing Nelson Mandela as the country's first Black president."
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
    "imageArticles": []
  },
  {
    "id": "malala-yousafzai-right-to-education",
    "title": "The Girl Who Spoke Up for School",
    "chapter": "Freedom and Fairness",
    "year": 2012,
    "when": "2012",
    "kids": [],
    "story": [
      "In Pakistan's Swat Valley, Malala Yousafzai loved going to school—until militants gained control and ordered girls' schools shut down.",
      "Writing under a pen name for the BBC as a young girl and later speaking publicly, she insisted girls deserved an education; in October 2012, a gunman stopped her school bus and shot her. Treated first in Pakistan and then in Birmingham, England, she recovered and went on to champion schooling for girls worldwide, winning the Nobel Peace Prize in 2014 at seventeen."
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
    "imageArticles": []
  },
  {
    "id": "rosetta-stone-and-hieroglyphs",
    "title": "The Stone That Unlocked Hieroglyphs",
    "chapter": "Archaeology",
    "year": 1799,
    "when": "1799–1822",
    "kids": [],
    "story": [
      "For over a thousand years after ancient Egyptian writing fell out of use, nobody could read the carved hieroglyphs covering temple walls and tombs.",
      "In 1799, soldiers in Egypt found a dark stone slab—the Rosetta Stone—bearing a priestly decree written in three scripts: hieroglyphs, everyday Demotic script, and Ancient Greek. Using the Greek text as a guide, Thomas Young made key early steps on phonetic spellings in royal names, and in 1822 Jean-François Champollion broke through by showing how hieroglyphs used both sound symbols and meaning signs."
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
    ]
  },
  {
    "id": "schliemann-and-troy",
    "title": "Digging for Troy",
    "chapter": "Archaeology",
    "year": 1871,
    "when": "1871",
    "kids": [],
    "story": [
      "For centuries, readers debated whether the walled city of Troy in Homer's Iliad was purely a story or stood on real ground.",
      "Starting in the 1870s, Heinrich Schliemann—working with Frank Calvert, who had identified Hisarlık in Turkey as a strong candidate—dug into the mound and found stone walls and artifacts of an ancient city. However, because ancient settlements piled up layer after layer on the same hill, his wide, fast trenches cut straight through the Bronze Age level matching the Trojan War era."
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
    ]
  },
  {
    "id": "antikythera-mechanism-1901",
    "title": "The Ancient Computer from the Sea",
    "chapter": "Archaeology",
    "year": 1901,
    "when": "1901",
    "kids": [],
    "story": [
      "In 1901, Greek sponge divers sheltered from a storm near the small island of Antikythera and explored a sunken ancient shipwreck, bringing up statues and a corroded lump of bronze.",
      "Inside that green crust were delicate interlocking bronze gearwheels—an ancient geared device from around two thousand years ago that nobody expected to find from antiquity. Later X-ray scans showed its intricate gear train modeled cycles of the Sun, Moon, lunar phases, and eclipses with remarkable precision."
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
    ]
  },
  {
    "id": "machu-picchu-1911",
    "title": "The City in the Mountains",
    "chapter": "Archaeology",
    "year": 1911,
    "when": "1911",
    "kids": [],
    "story": [
      "High above the rushing Urubamba River in Peru, Inca stonemasons shaped fitted granite blocks into walls, plazas, and agricultural terraces along a steep mountain ridge.",
      "While local farmers knew the site and farmed nearby land, it remained largely unknown to the wider outside world until July 1911, when local guides—including a young boy named Pablito Alvarez—led Hiram Bingham's expedition up the overgrown slope to the stone ruins of Machu Picchu."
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
    ]
  },
  {
    "id": "tutankhamuns-tomb-1922",
    "title": "Tutankhamun’s Tomb",
    "chapter": "Archaeology",
    "year": 1922,
    "when": "1922",
    "kids": [],
    "story": [
      "By 1922, archaeologists had searched Egypt's Valley of the Kings for years, and most royal tombs had already been robbed in antiquity—leaving Howard Carter with little to show for long seasons of digging.",
      "In early November 1922, right as a season backed by Lord Carnarvon was getting underway, workers uncovered a stone step cut into the valley floor leading to a plastered door. Inside lay the remarkably intact tomb of young King Tutankhamun, filled with treasures that opened a vivid window into ancient Egypt."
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
    ]
  },
  {
    "id": "sutton-hoo-ship-burial-1939",
    "title": "The Ghost Ship in the Ground",
    "chapter": "Archaeology",
    "year": 1939,
    "when": "1939",
    "kids": [],
    "story": [
      "In the summer of 1939, as war clouds gathered in Europe, excavator Basil Brown carefully dug into a grassy mound at Sutton Hoo in Suffolk, England.",
      "Beneath the soil lay the ghost of a 90-foot wooden ship—the wood had decayed away, yet iron rivets and stained sand preserved its exact curved shape—holding a dazzling hoard of Anglo-Saxon jewelry, coins, weapons, and a decorated helmet. The burial showed early medieval England was far from a dark age of crude crafts."
    ],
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
    ]
  },
  {
    "id": "lascaux-cave-paintings-1940",
    "title": "The Painted Cave",
    "chapter": "Archaeology",
    "year": 1940,
    "when": "1940",
    "kids": [],
    "story": [
      "In September 1940, four French teenagers—Marcel Ravidat, Jacques Marsal, Georges Agnel, and Simon Coencas—were out in the woods near Montignac when a dog named Robot disappeared into a hole near an uprooted tree.",
      "Crawling down a steep shaft into the dark, they found vast chambers painted with charging aurochs, horses, and deer made roughly 17,000 years ago using mineral pigments. Later, breathing, mold, and light threatened the delicate art, so the original cave was closed and faithful replicas were created for visitors."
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
    ]
  },
  {
    "id": "dead-sea-scrolls-1947",
    "title": "Scrolls in a Cave",
    "chapter": "Archaeology",
    "year": 1947,
    "when": "1947",
    "kids": [],
    "story": [
      "Near the rugged cliffs above the Dead Sea in 1946 or 1947, a young shepherd searching for a stray animal threw a stone into a dark cave opening and heard the clink and crack of breaking clay.",
      "Inside were tall pottery jars holding old leather and papyrus scrolls wrapped in linen—the first of the Dead Sea Scrolls. Dating mostly from roughly two thousand years ago, the scrolls became one of the most important manuscript discoveries for studying ancient history and scripture."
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
    ]
  },
  {
    "id": "terracotta-army-1974",
    "title": "The Clay Army",
    "chapter": "Archaeology",
    "year": 1974,
    "when": "1974",
    "kids": [],
    "story": [
      "In March 1974, a group of farmers in Shaanxi province in China were digging a well in a dry field to find water for their crops. Instead of hitting water, their shovels struck something hard and baked.",
      "When they dug further, they uncovered a life-size head and torso made of baked clay—terracotta.",
      "Archaeologists arrived and realized the farmers had stumbled onto the edge of a staggering underground army buried more than two thousand years earlier to guard the tomb of Qin Shi Huang, the First Emperor.",
      "Across huge underground vaults—some still filled with ash and timber beams from an ancient fire—teams have uncovered thousands of life-size warriors: archers kneeling with crossbows, armored infantry, officers, and clay horses pulling wooden chariots.",
      "What makes them extra striking is that they aren't identical cookie-cutter statues. Craftsmen shaped different hairstyles, armor patterns, and expressions, and painted them in bright colors before burying them—though much of the paint flaked off once exposed to air."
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
    ]
  },
  {
    "id": "finding-the-titanic-robert-ballard-1985",
    "title": "Finding the Titanic",
    "chapter": "Archaeology",
    "year": 1985,
    "when": "1985",
    "kids": [],
    "story": [
      "More than seventy years after the RMS Titanic sank in April 1912, nobody knew its exact resting place on the deep ocean floor more than two miles down.",
      "In 1985, oceanographer Robert Ballard led a search using deep-sea imaging gear, aided by a Cold War agreement with the U.S. Navy to inspect two sunken submarines while searching for Titanic. Realizing that debris from a sinking ship trails behind it in currents, Ballard's team tracked a line of wreckage first—leading straight to Titanic's boilers and broken hull on September 1, 1985."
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
    ]
  },
  {
    "id": "otzi-the-iceman-1991",
    "title": "The Iceman",
    "chapter": "Archaeology",
    "year": 1991,
    "when": "1991",
    "kids": [],
    "story": [
      "In September 1991, German hikers Erika and Helmut Simon were walking near a high ridge in the Ötztal Alps along the Italian-Austrian border when they spotted the upper body of a figure frozen in melting ice.",
      "Scientists realized he wasn't a modern mountaineer—he was a Copper Age traveler who lived around 5,300 years ago, preserved by cold and ice. His stitched hide clothing, grass-insulated shoes, copper-bladed axe, and clues from tests and scans turned him into a remarkable time capsule of prehistoric life."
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
    ]
  },
  {
    "id": "king-under-the-car-park-richard-iii-2012",
    "title": "The King Under the Parking Lot",
    "chapter": "Archaeology",
    "year": 2012,
    "when": "2012",
    "kids": [],
    "story": [
      "After King Richard III died fighting at the Battle of Bosworth Field in 1485, his body was taken to Leicester and buried in the church of the Grey Friars—but centuries later, after the friary was torn down, nobody knew where his grave lay.",
      "In 2012, archaeologists began digging trenches inside a city council car park in Leicester and soon uncovered a skeleton showing severe curvature of the spine (scoliosis) and battle wounds. Genetic comparison with living descendants on his sister's line confirmed the remains belonged to King Richard III."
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
    ]
  },
  {
    "id": "hidden-city-of-angkor-lidar",
    "title": "The Hidden City in the Jungle",
    "chapter": "Archaeology",
    "year": 2012,
    "when": "2012",
    "kids": [],
    "story": [
      "Visitors to Angkor in Cambodia see towering stone temples like Angkor Wat, yet those temples once sat inside a vast medieval metropolis that supported hundreds of thousands of people.",
      "Thick tropical forest canopy hid much of the ground beneath it from traditional mapping until archaeologists used LIDAR—firing laser pulses from a helicopter to measure ground height through gaps in leaves. The resulting maps revealed straight roads, canals, water reservoirs, and house mounds spreading far around the temples."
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
    ]
  },
  {
    "id": "olympic-games-ancient-and-modern",
    "title": "The Olympic Games",
    "chapter": "Arts and Sport",
    "year": -776,
    "when": "776 BC and 1896",
    "kids": [],
    "story": [
      "Starting in 776 BC according to ancient tradition, Greeks gathered every four years at Olympia to compete in footraces, wrestling, discus, javelin, and chariot races during a sacred truce.",
      "The ancient games carried on for roughly a thousand years before fading out in late antiquity. In 1896, driven by revival efforts led by Pierre de Coubertin, the modern Olympic Games opened in Athens—where Greek water carrier Spyridon Louis thrilled the crowd by winning the marathon."
    ],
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
    ]
  },
  {
    "id": "michelangelo-and-sistine-ceiling",
    "title": "Painting the Sistine Ceiling",
    "chapter": "Arts and Sport",
    "year": 1508,
    "when": "1508",
    "kids": [],
    "story": [
      "Michelangelo saw himself primarily as a sculptor who freed figures from blocks of marble, so when Pope Julius II urged him to paint the huge ceiling of the Sistine Chapel in 1508, Michelangelo wasn't eager.",
      "Painting in true fresco ('buon fresco') meant laying fresh wet plaster each day and painting fast before it dried, standing and craning upward on wooden scaffolding for roughly four years. The finished vault—with scenes from Genesis including The Creation of Adam—became one of art history's landmarks."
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
    ]
  },
  {
    "id": "shakespeare-globe-and-first-folio-1623",
    "title": "Saving Shakespeare’s Plays",
    "chapter": "Arts and Sport",
    "year": 1623,
    "when": "1623",
    "kids": [],
    "story": [
      "In William Shakespeare's day, playwrights didn't usually publish polished collected books of their plays—scripts belonged to acting companies and were meant to be spoken on stage.",
      "In June 1613, a theatrical cannon shot during a performance of Henry VIII set the thatched roof of the Globe Theatre ablaze, burning the playhouse to the ground. Seven years after Shakespeare died, two of his fellow actors, John Heminges and Henry Condell, gathered scripts to print the 1623 First Folio—saving eighteen plays that had never appeared in print before."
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
    ]
  },
  {
    "id": "sequoyah-and-cherokee-writing-system",
    "title": "Writing Down the Cherokee Language",
    "chapter": "Arts and Sport",
    "year": 1821,
    "when": "1821",
    "kids": [],
    "story": [
      "Watching how Europeans used written marks on paper to keep records and send messages across miles, Sequoyah became determined to create a writing system for his own Cherokee language—even though he couldn't read any language himself.",
      "At first neighbors thought he was chasing a strange hobby, and he tried picture signs and complex marks before realizing a smaller set of symbols for spoken syllables worked cleanly. His 86-character syllabary caught on so quickly that thousands of Cherokee people learned to read and write within a few years."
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
    ]
  },
  {
    "id": "beethovens-ninth-symphony-1824",
    "title": "The Music Beethoven Couldn’t Hear",
    "chapter": "Arts and Sport",
    "year": 1824,
    "when": "1824",
    "kids": [],
    "story": [
      "Imagine writing music of sweeping power and delicate detail when your own hearing has faded to near silence.",
      "By the time Ludwig van Beethoven finished his Ninth Symphony in 1824, he was almost entirely deaf, relying on ear trumpets, memory, and an inner musical ear. At the premiere in Vienna, Beethoven stood near the stage—and when the hall erupted in applause at the end, a singer turned him gently around so he could see the waving hands and cheering crowd."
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
    ]
  },
  {
    "id": "louis-braille-and-raised-dot-writing",
    "title": "Reading with Fingertips",
    "chapter": "Arts and Sport",
    "year": 1824,
    "when": "1824",
    "kids": [],
    "story": [
      "Around age three in Coupvray, France, Louis Braille injured one eye with a sharp awl in his father's leatherworking shop, and infection spread to affect both eyes, leaving him blind.",
      "Attending the Royal Institute for Blind Youth in Paris, he found raised-letter books slow and bulky to read—until an army officer demonstrated 'night writing,' a code of raised dots designed for reading messages in the dark. Working from that idea as a teenager, Braille created a neat six-dot pattern that let people read smoothly and write with a stylus."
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
    ]
  },
  {
    "id": "edisons-phonograph-1877",
    "title": "The First Recorded Voice",
    "chapter": "Arts and Sport",
    "year": 1877,
    "when": "1877",
    "kids": [],
    "story": [
      "Before the late 1870s, no machine could capture a human voice or a song and play it back later—every performance was gone as soon as the sound waves faded.",
      "In 1877, working at his Menlo Park laboratory, Thomas Edison sketched a cylinder machine wrapped in a sheet of tinfoil: sound vibrations moved a diaphragm and needle to press tiny grooves into the foil. When Edison spoke 'Mary had a little lamb' and turned the crank back to the start, the machine played his voice back, astonishing listeners who wondered if a trick was being played."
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
    ]
  },
  {
    "id": "theft-of-the-mona-lisa-1911",
    "title": "The Stolen Mona Lisa",
    "chapter": "Arts and Sport",
    "year": 1911,
    "when": "1911",
    "kids": [],
    "story": [
      "Before August 1911, the Mona Lisa hung in the Louvre in Paris as a famous Renaissance portrait, though plenty of other paintings drew just as much attention.",
      "Then on a Monday when the museum was closed for cleaning, former staffer Vincenzo Peruggia hid in a closet, lifted the painting from its frame, tucked it under his work smock, and walked out. The theft sparked massive newspaper coverage and police searches—and curious visitors even came to look at the empty spot on the wall before the painting was recovered in Italy two years later."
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
    ]
  },
  {
    "id": "jesse-owens-1936-berlin-olympics",
    "title": "Four Gold Medals in Berlin",
    "chapter": "Arts and Sport",
    "year": 1936,
    "when": "1936",
    "kids": [],
    "story": [
      "When the 1936 Olympic Games opened in Berlin, the host regime wanted the games to showcase its ideology of racial hierarchy.",
      "American sprinter and jumper Jesse Owens—who had once set world records in a single afternoon at a college meet in Ann Arbor—won four gold medals in Berlin: the 100-meter dash, 200-meter dash, long jump, and 4x100-meter relay. During the long jump, German competitor Luz Long offered encouraging advice that helped Owens qualify and showed sportsmanship across political divides."
    ],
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
    "imageArticles": []
  },
  {
    "id": "jackie-robinson-breaking-baseball-color-barrier-1947",
    "title": "Breaking Baseball’s Color Line",
    "chapter": "Arts and Sport",
    "year": 1947,
    "when": "1947",
    "kids": [],
    "story": [
      "By the mid-1940s, talented Black baseball players starred in the Negro leagues while an unwritten color barrier kept them out of Major League Baseball.",
      "Brooklyn Dodgers president Branch Rickey chose Jackie Robinson—an accomplished athlete known for grit and poise—to cross that line, asking him to stay steady under intense scrutiny and hostility. Debuting in April 1947, Robinson won Rookie of the Year and helped change baseball, leading Major League Baseball to retire his number 42 across every club."
    ],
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
    "imageArticles": []
  },
  {
    "id": "four-minute-mile-roger-bannister-1954",
    "title": "The Four-Minute Mile",
    "chapter": "Arts and Sport",
    "year": 1954,
    "when": "1954",
    "kids": [],
    "story": [
      "For a long time, running a mile in under four minutes sounded like a physical wall no human could break.",
      "On a breezy evening on May 6, 1954, at the Iffley Road track in Oxford, 25-year-old medical student Roger Bannister—fitting training around hospital shifts—paced his race with teammates and sprinted the final lap to finish in 3 minutes 59.4 seconds. Just forty-six days later, Australian runner John Landy ran 3:58.0, showing how quickly a 'limit' can fall once someone proves it's possible."
    ],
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
    "imageArticles": []
  },
  {
    "id": "the-alphabet-phoenician-to-roman",
    "title": "Where Our Letters Come From",
    "chapter": "Everyday Things",
    "year": -1000,
    "when": "About 1000 BC",
    "kids": [
      "Long ago, writing used hundreds of little pictures.",
      "Then people had a clever idea: one sign for each sound!",
      "Phoenician sailors carried their letters across the sea.",
      "The Greeks added letters for vowels, like a and o.",
      "The Romans gave us the capital letters we use today.",
      "The letter A was once an ox’s head, upside down!"
    ],
    "story": [
      "The first writing, in Mesopotamia and Egypt more than five thousand years ago, used hundreds of different signs. Some stood for whole words, some for syllables. Egyptian hieroglyphs included pictures of birds, eyes, feet and snakes. Learning them took years, so only a few people, called scribes, could read and write.",
      "Almost four thousand years ago, workers in the deserts of Sinai and Egypt, who spoke a language related to Hebrew, had a clever idea. They borrowed a few Egyptian pictures and used each one for just the first sound of its name in their own language. A picture of an ox’s head, \"alep\", stood for the sound at the start of \"alep\". A picture of a house, \"bet\", stood for \"b\". With only a couple of dozen signs, you could write any word you could say. This was the first alphabet.",
      "The Phoenicians, a people of sailors and traders living on the coast of what is now Lebanon, used an alphabet of 22 letters, all for consonant sounds, by about 1000 BC. As they sailed around the Mediterranean, buying and selling, their alphabet spread.",
      "The Greeks borrowed it, and made an important change: they used some letters for vowel sounds, like a, e and o. The first two Greek letters, alpha and beta, gave us the word \"alphabet\". The Greek alphabet was passed to the Etruscans in Italy, and from them to the Romans, who shaped the letters into the capital letters we still use. Small letters came later, in the Middle Ages, to write faster.",
      "You can still see the old pictures hiding in our letters. Turn a capital A upside down and you can see the ox’s head with its two horns. O was an eye. M came from waves of water. B was a house.",
      "Today, the Latin alphabet, the one in this book, is used by billions of people, and it is a great-great-grandchild of those workers’ pictures in the desert."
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
      "In China, people started using paper money.",
      "Money works because everyone agrees to trust it."
    ],
    "story": [
      "Long ago, people traded things directly. If you had fish and wanted bread, you had to find a baker who wanted fish. That is called barter. It works, but it’s awkward: what if the baker doesn’t want fish today?",
      "So people began using things that everyone wanted and that were easy to carry and count, like shells, beads, salt or lumps of metal. Little cowrie shells were used as money in many parts of Africa and Asia for thousands of years. Silver was popular too, but you had to weigh it every time you bought something, and check it wasn’t mixed with something cheaper.",
      "Around 600 BC, in the kingdom of Lydia, in what is now Turkey, someone had a good idea. The kings took lumps of electrum, a natural mix of gold and silver found in the local river, made each lump the same weight, and stamped it with the royal sign, a lion’s head. Now people could just count coins instead of weighing metal. These are the oldest coins we know of. A later king of Lydia, Croesus, made coins of pure gold and pure silver, and was so rich that people still say \"as rich as Croesus.\"",
      "Coins spread to the Greeks, the Persians and the Romans. In China, people used bronze coins with square holes in the middle, so they could be strung together on a cord.",
      "But metal coins are heavy. In China about a thousand years ago, merchants began leaving their heavy strings of coins with a trusted shop and carrying paper receipts instead. Soon the government printed its own paper money. When the traveler Marco Polo came to China in the 1200s, he was amazed that people accepted pieces of paper as if they were gold.",
      "Money works because everyone agrees to trust it. Today, much of our money isn’t coins or paper at all, but numbers stored in bank computers, moved around with cards and phones."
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
        "File:Yuan dynasty banknote with its printing plate 1287.jpg"
      ],
      [
        "File:Euro coins and banknotes (cropped).jpg"
      ]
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
      "Zero means \"nothing here.\" It made math much easier!",
      "Traders and scholars carried these numbers to Europe.",
      "Today, everyone uses them, even computers!"
    ],
    "story": [
      "The Romans wrote numbers with letters: I for one, V for five, X for ten, L for fifty, C for a hundred, M for a thousand. 1,888 was MDCCCLXXXVIII. Try adding or multiplying numbers like that! Romans did their sums on counting boards with pebbles, and just wrote down the answers.",
      "In India, by about 1,500 years ago, mathematicians had a much better system. They used only ten signs, for one to nine and nothing. Where a digit stood told you what it was worth. In 333, the first 3 means three hundred, the second thirty and the last three. And to write a number like 305, you need a sign meaning \"nothing here\": zero.",
      "Other people, like the Babylonians and the Maya, had used a mark to show an empty place. But Indian mathematicians went further and treated zero as a real number. In 628, a mathematician named Brahmagupta wrote down rules for it: a number plus zero is the same number; a number minus itself is zero; a number times zero is zero.",
      "The Indian numbers traveled west. Around 825, a scholar in Baghdad named al-Khwarizmi wrote a book explaining how to calculate with them. His name, turned into Latin, gave us the word \"algorithm\", a list of steps for solving a problem.",
      "In Europe, they arrived with a young Italian named Leonardo of Pisa, often called Fibonacci. As a boy, he went to North Africa, where his father worked, and learned the \"Indian method\" of numbers from Arab merchants. In 1202 he wrote a book, Liber Abaci, the Book of Calculation, showing how much easier it made business. Not everyone trusted the new numbers: in 1299 the city of Florence banned them in official account books, because a 0 could easily be changed into a 6 or a 9.",
      "But over the next few hundred years, the Hindu-Arabic numbers won. Today, they are used all over the world, and zero, the number for nothing, is one of the most important ideas in mathematics. Every computer runs on just two digits: 0 and 1."
    ],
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
        "File:Liber abbaci magliab f124r.jpg"
      ],
      [
        "File:Citizen SLD-100NR calculator.jpg"
      ]
    ]
  },
  {
    "id": "why-english-has-two-words-cow-beef-pig-pork",
    "title": "Cows and Beef, Pigs and Pork",
    "chapter": "Everyday Things",
    "year": 1066,
    "when": "1066",
    "kids": [
      "Why is a cow called \"beef\" when we eat it?",
      "Long ago, a duke from France sailed to England and became king.",
      "The lords in the castles spoke French.",
      "The farmers, who cared for the animals, spoke English: cow, pig, sheep.",
      "The lords, who ate the meat, used French words: boeuf, porc, mouton.",
      "So in English, we say beef, pork, and mutton!"
    ],
    "story": [
      "In English, many farm animals have two names. When it’s alive and in the field, it’s a cow, a pig, a sheep or a calf. When it’s cooked on a plate, it’s beef, pork, mutton or veal. Why?",
      "The answer goes back almost a thousand years, to 1066. That year, William, Duke of Normandy, in northern France, crossed the sea with an army, won the Battle of Hastings, and became King of England. People call him William the Conqueror. The Bayeux Tapestry, a long embroidered cloth about seventy meters long, tells the story in pictures.",
      "William gave the land of England to his Norman lords. They spoke a kind of French, and for about three hundred years, the kings, nobles and lawyers of England spoke French, while most ordinary people, the farmers and shepherds, kept speaking English.",
      "The people who looked after the animals used their old English words: cow, swine, sheep, calf, deer. But the people who ate the meat at grand tables in the castles used French words. In French, a cow was \"boeuf\", a pig \"porc\", a sheep \"mouton\", a calf \"veau\". Over time, those French words came into English, but only for the meat: beef, pork, mutton, veal. The writer Walter Scott pointed this out two hundred years ago in his novel Ivanhoe.",
      "The pattern isn’t perfect. Chicken is the same alive or cooked, and nobody is quite sure every pair came about exactly this way. But it shows how history hides inside the words we use.",
      "It wasn’t just food. Thousands of French words came into English after 1066, like castle, judge, prince, jury and dinner. That’s why English often has two words for similar things, a plainer old English one and a fancier French one: like \"ask\" and \"inquire\", or \"kingly\" and \"royal\"."
    ],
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
    "kidPictures": [
      [
        "File:Grazing cows near Ales Stenar.jpg"
      ],
      [
        "File:Bayeux Tapestry Scene 34 (cropped).png"
      ],
      [
        "File:Rochester Castle Keep and Bailey 0038stcp.JPG"
      ],
      [
        "File:Pigs on a farm in Rust, Burgenland, Austria, 20220425 1354 5124.jpg"
      ],
      [
        "File:15th century French banqueting.jpg"
      ],
      [
        "File:Roast topside of beef.jpg"
      ]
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
      "Then someone made the first chocolate bar.",
      "Today, chocolate is one of the world’s favorite treats!"
    ],
    "story": [
      "Chocolate comes from the seeds of the cacao tree, which grows in hot, rainy forests. Its big pods, about the size of a football, grow straight out of the trunk. Inside are about forty bitter beans in a sweet white pulp.",
      "People in Central and South America were using cacao more than three thousand years ago. The Maya and later the Aztecs made a frothy, bitter drink from roasted, ground cacao beans mixed with water, chili peppers, vanilla or cornmeal. They poured it from one cup to another, held high, to make foam. For the Aztecs, cacao beans were so valuable that they used them as money: a turkey cost about a hundred beans.",
      "Spanish explorers arrived in the 1500s. At first, many of them found the bitter drink strange. But back in Spain, people began adding sugar and cinnamon and drinking it hot, and drinking chocolate became a fashion among the rich all over Europe. In the 1600s and 1700s, chocolate houses opened in London, where people met to drink it and talk.",
      "For a long time, chocolate was only a drink. Cacao beans are about half fat, called cocoa butter, which made the drink greasy. In 1828, a Dutch chemist, Coenraad van Houten, invented a press that squeezed out much of the butter, leaving a powder that mixed easily with water: cocoa.",
      "Then, in 1847, an English company, J. S. Fry and Sons, had the idea of putting some cocoa butter back, mixed with cocoa powder and sugar, to make a paste that could be pressed into a mold. It set into the first chocolate bar meant for eating. In Switzerland in 1875, Daniel Peter added milk to make milk chocolate, and in 1879 Rodolphe Lindt invented a machine that stirred chocolate for days to make it smooth and melty.",
      "Today, most cacao is grown in West Africa and South America, often by small farmers. A cacao tree takes years to grow its first pods, and each pod has to be picked by hand."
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
        "File:2023 Baton kokosowy Knoppers (2).jpg"
      ],
      [
        "File:Rocky Mountain chocolates.jpg"
      ]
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
      "Sailors carried potatoes across the ocean to Europe.",
      "At first, people didn’t trust them. Later, they loved them!",
      "But one year, a sickness spoiled the potatoes, and many people went hungry.",
      "Now people grow many kinds, to keep our food safe."
    ],
    "story": [
      "The potato comes from the Andes, the high mountains of South America. About eight thousand years ago, farmers near Lake Titicaca, in what is now Peru and Bolivia, started growing wild potatoes. Over thousands of years they bred thousands of kinds: yellow, purple, red, knobbly and long, each suited to a different valley, height or weather.",
      "High in the mountains, nights are freezing and days are sunny. The Andean people used that to make chuño: they left potatoes out to freeze at night, trampled them with their feet to squeeze out the water, and dried them in the sun. Chuño could be stored for years. The Inca Empire kept huge storehouses of it to feed people in bad years.",
      "Spanish explorers brought potatoes to Europe in the 1500s. At first, many Europeans didn’t trust them. Potatoes grow underground, they weren’t mentioned in the Bible, and they belong to the same family as deadly nightshade. Some people grew them only as pretty flowers.",
      "Slowly, people discovered how useful they were. Potatoes grow well in cool, wet places, give more food from a small field than wheat, and are full of vitamins. In Prussia, King Frederick the Great ordered farmers to plant them. In France, a scientist named Antoine-Augustin Parmentier, who had eaten potatoes as a prisoner of war, worked hard to make them popular. A famous story says he planted a field of potatoes and had it guarded by soldiers by day, so people thought they must be valuable and came to steal them at night, but it may not be true.",
      "In Ireland, poor families came to depend on potatoes for almost all their food, and they mostly grew just one kind. In 1845, a plant disease called blight arrived. It turned the potatoes black and rotten in the ground, year after year. About a million people died in the Great Famine, and more than a million left Ireland, many for America.",
      "The famine taught a hard lesson: growing many different kinds of a crop is safer than relying on just one. Today, the International Potato Center in Peru keeps thousands of kinds of potato safe, and potatoes are one of the most important foods in the world."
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
      "So we add an extra day every four years: February 29!",
      "But the old calendar still slowly drifted, until it was ten days off.",
      "In 1582, ten days were skipped. The day after October 4 was October 15!",
      "Now our calendar stays in step with the seasons."
    ],
    "story": [
      "A year is how long the Earth takes to go around the Sun. The trouble is, it isn’t a neat number of days. It takes about 365 days, 5 hours and 49 minutes, almost, but not quite, 365 and a quarter days.",
      "The ancient Egyptians used a calendar of exactly 365 days. Every four years, it slipped a day behind the seasons, so over time the summer months drifted into winter. In 46 BC, Julius Caesar fixed the Roman calendar with the help of an astronomer from Egypt. He added an extra day every fourth year: a leap year. To catch up with the seasons, that first year had to be 445 days long, and people called it the Year of Confusion.",
      "Caesar’s calendar was very good, but not perfect. Adding a quarter of a day every year was about eleven minutes too much. Eleven minutes a year doesn’t sound like much, but it adds up to about one whole day every 128 years. By the 1500s, the calendar had drifted ten days away from the seasons. The first day of spring was arriving around March 11 instead of March 21. That was a problem for the Church, which used the start of spring to work out the date of Easter.",
      "Pope Gregory XIII had astronomers work out a fix. First, skip ten days to catch up. In 1582, in Catholic countries like Italy and Spain, the day after Thursday, October 4 was Friday, October 15. Ten dates simply never happened that year. Second, to stop it happening again, skip three leap years every four hundred years: years ending in 00 are not leap years, unless they can be divided by 400. So 1900 was not a leap year, but 2000 was.",
      "Not every country changed at once. Britain and its American colonies waited until 1752, when they had to skip eleven days: September 2 was followed by September 14. Some people later claimed there were riots of people shouting \"Give us our eleven days!\", but historians think that is mostly a legend. Russia changed only in 1918, and Greece in 1923.",
      "Our calendar today, the Gregorian calendar, is off by only about one day every three thousand years."
    ],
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
    ]
  },
  {
    "id": "the-metre-french-revolution-measurement",
    "title": "Measuring the Meter",
    "chapter": "Everyday Things",
    "year": 1792,
    "when": "1792",
    "kids": [
      "Long ago, a \"foot\" could be a different length in every town.",
      "French scientists wanted one measure for everyone.",
      "They decided to measure the Earth itself.",
      "Two astronomers spent seven years measuring.",
      "They made the meter, and a stone meter in Paris shows it today.",
      "Now almost the whole world measures in meters!"
    ],
    "story": [
      "Two hundred and fifty years ago, in France, there were hundreds of different units of length and weight. A \"foot\" or a \"pound\" could be different from one town to the next, and merchants could cheat people by using a different measure when they bought and when they sold. Some people counted more than a quarter of a million local units in France.",
      "During the French Revolution, people wanted to sweep away the old, unfair ways. In 1791, French scientists proposed a new unit of length, the metre, that would belong to everyone, \"for all people, for all time.\" It would come not from a king’s foot but from the Earth itself: one ten-millionth of the distance from the North Pole to the Equator.",
      "Of course, nobody could walk from the North Pole to the Equator. But if you carefully measured a long piece of that line, you could work out the rest. So in 1792 two astronomers set out to measure the line running through Paris, from Dunkirk on the north coast of France to Barcelona in Spain. Jean-Baptiste Delambre went north and Pierre Méchain went south, measuring angles between church towers and hilltops with precise instruments, a method called triangulation.",
      "It took them seven years. France was in turmoil and at war. They were arrested as spies, their signal towers were knocked down, and Méchain was badly injured in an accident. Méchain also discovered a tiny mistake in his own measurements, and it troubled him for the rest of his life; he kept it secret.",
      "In 1799, a bar of platinum was made exactly one metre long and kept in Paris. To help people learn the new unit, marble metre measures were set into the walls of buildings in Paris, and two of them can still be seen. Later scientists found the measured line had been a tiny bit off, so the metre is about a fifth of a millimeter shorter than it was meant to be.",
      "Today the metre is defined using the speed of light, and the metric system, with metres, kilograms and litres, is used by almost every country in the world. In the United States, people still mostly use feet and pounds, but scientists use metres."
    ],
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
    "kidPictures": [
      [
        "File:Älterer Gliedermassstab.jpg"
      ],
      [
        "File:11-french revolution 1789.jpg"
      ],
      [
        "File:Obs-Paris-meridienne.jpg"
      ],
      [
        "File:Repeating circle belonging to Dumont d'Urville-MnM 11 NA 25-IMG 5946.JPG"
      ],
      [
        "File:Mètre-étalon Paris.JPG"
      ],
      [
        "File:Gliedermaßstäbe.jpg"
      ]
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
      "A cook put food in jars, sealed them, and boiled them.",
      "Then people started using cans made of metal.",
      "But nobody had invented a can opener yet! They used a hammer.",
      "Now we have food in cans all year round!"
    ],
    "story": [
      "Before refrigerators, keeping food from going bad was a constant problem. People salted, smoked, dried and pickled food, but it still spoiled. Armies and sailors on long journeys suffered from bad food and the illnesses that came with it.",
      "In 1795, the French government offered a big prize to anyone who could find a better way to preserve food. A chef and candy maker in Paris named Nicolas Appert took up the challenge. He spent years experimenting in his kitchen.",
      "His method was to put food, like soup, vegetables, fruit or meat, into thick glass bottles, seal them very tightly with corks and wax, and then boil the bottles in water for a long time. Food kept this way stayed good for months. In 1810, he won the prize and published a book explaining how to do it. Nobody yet knew why it worked. Fifty years later, Louis Pasteur showed that food spoils because of tiny living germs; boiling kills them, and the seal keeps new ones out.",
      "Glass bottles break easily. In England, Peter Durand got a patent for using cans made of iron coated in tin, and by 1813 a factory in London was sending canned food to the British navy and army. Explorers took cans on voyages to the Arctic.",
      "There was just one problem: how to open them! The early cans were thick and heavy, and the instructions said to cut them open with a chisel and a hammer. Soldiers used bayonets or knives, or even shot them open. Can openers weren’t invented until about fifty years after the first cans, once cans were made thinner.",
      "Canning changed how people eat. Today you can buy peaches in winter and tuna far from the sea, all because a cook in Paris boiled food in sealed bottles."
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
        "File:The hammer and Chisel.jpg"
      ],
      [
        "File:GuLong canned food on the shelf.jpg"
      ]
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
      "Today, little kids learn on balance bikes, just like his!"
    ],
    "story": [
      "In April 1815, a volcano called Tambora, on an island in Indonesia, exploded in the largest eruption in recorded history. It threw so much ash and gas into the sky that it dimmed the sunlight around the world. The next year, 1816, was called \"the year without a summer\". In Europe and North America, it snowed in June, crops failed and food became scarce and expensive.",
      "Horses need a lot of oats, and when oats were scarce, keeping horses got expensive. Some historians think that this gave a German inventor named Karl Drais the push to invent a way to travel without a horse, though no one knows for sure.",
      "In 1817, in the city of Mannheim, Drais built a \"running machine\" out of wood: two wheels, one behind the other, a seat between them, and a handle to steer the front wheel. There were no pedals. You sat on it and pushed along the ground with your feet, then lifted your feet and glided. On June 12, 1817, he rode about thirteen kilometers in about an hour, much faster than walking.",
      "People thought it was ridiculous and wonderful. In England, rich young men raced on \"hobby horses\" or \"dandy horses\", and cartoonists made fun of them. But the roads were rough, so riders often used the smooth sidewalks, knocking into people walking, and some cities banned them.",
      "Over the next seventy years, inventors kept improving it. In the 1860s, pedals were added to the front wheel; the wooden wheels and iron tires were so bumpy it was called the \"boneshaker\". Then came the penny-farthing, with a giant front wheel to go faster with each turn of the pedals, and a long way to fall. In 1885, the \"safety bicycle\" put two equal wheels with a chain to the back wheel, like bikes today, and a few years later John Dunlop invented air-filled rubber tires, first for his son’s tricycle.",
      "Bicycles gave ordinary people a cheap way to travel far, and they gave many women a new freedom to go where they wanted. And Drais’s pedal-less running machine is back today: it’s the balance bike that many small children learn to ride on."
    ],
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
        "File:Abgestelltes Kinder-Laufrad (nah).jpg"
      ]
    ]
  },
  {
    "id": "the-postage-stamp-rowland-hill-1840",
    "title": "The First Stamp",
    "chapter": "Everyday Things",
    "year": 1840,
    "when": "1840",
    "kids": [
      "Long ago, letters were expensive, and the person getting them had to pay.",
      "Some people refused to pay, and the letters went back.",
      "Rowland Hill had an idea: one cheap price, paid by the sender.",
      "You would show you paid with a little sticky picture: a stamp!",
      "The first stamp, in 1840, showed the young Queen Victoria.",
      "Soon, the whole world used stamps!"
    ],
    "story": [
      "Two hundred years ago in Britain, sending a letter was expensive and complicated. The price depended on how far the letter traveled and how many sheets of paper it had, and usually the person receiving it had to pay. A letter from London to Scotland could cost more than a worker earned in a day.",
      "People found ways to cheat. Some wrote secret marks on the outside of the letter, then refused to pay when it arrived; they could read the message without opening it. Others wrote a page, turned it sideways, and wrote across it again, to save paper.",
      "A schoolteacher named Rowland Hill thought the whole system was wasteful. In 1837 he wrote a pamphlet arguing that the most expensive part was not carrying letters, but all the work of calculating and collecting the money. He suggested one cheap price, a penny, for any letter anywhere in Britain, paid in advance by the sender. To show it was paid, the sender would stick on \"a bit of paper just large enough to bear the stamp, and covered at the back with a glutinous wash\", in other words, a stamp with glue on the back.",
      "Many officials thought it would never work. But the public loved the idea, and in 1840 the government agreed. On May 1, 1840, the world’s first sticky postage stamp went on sale: the Penny Black. It showed the profile of the young Queen Victoria on a black background.",
      "The number of letters people sent more than doubled in a year. Soon countries all over the world copied the idea. Because Britain was first, its stamps still don’t show the country’s name, just the picture of the king or queen.",
      "There was one problem. The red ink used to cross out stamps so they couldn’t be reused was hard to see on the black, and the ink could be washed off. So in 1841 the Penny Black was replaced by the Penny Red. Today, people who collect stamps still treasure the Penny Black."
    ],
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
    "kidPictures": [
      [
        "File:Frances (Appleton) Longfellow to Emmeline (Austin) Wadsworth, 1837 (822ad329-47bc-4854-8fc1-0a9a61106c34).jpg"
      ],
      [
        "File:Royal Mail Coach c1820.jpg"
      ],
      [
        "File:Rowland Hill statue, London.JPG"
      ],
      [
        "File:Penny black.jpg"
      ],
      [
        "File:Penny Black sheet.jpg"
      ],
      [
        "File:Music collection, Postage stamps, Rostov-on-Don, Russia.jpg"
      ]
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
      "The sewers carried the dirty water far away from the city.",
      "Now London’s river is clean enough for fish and seals!"
    ],
    "story": [
      "Even after John Snow showed that cholera spread through dirty water, London still had a huge problem. The drains and toilets of more than two million people emptied straight into the River Thames, which flowed right through the middle of the city. Many people still got their drinking water from the same river.",
      "In the summer of 1858, the weather turned unusually hot and dry. The river ran low and warm, and all the waste in it sat in the sun, rotting and bubbling.",
      "By June the smell, soon called the Great Stink, was so strong that people crossed bridges holding handkerchiefs over their faces. In the Houses of Parliament, right on the river, lawmakers hung curtains soaked in chemicals over the windows just to stand being in the room, and talked about moving to another town.",
      "Suddenly, cleaning up the river wasn’t just something to argue about. It was an emergency right under the lawmakers’ noses. Within weeks, they passed a law and gave the money to an engineer named Joseph Bazalgette.",
      "Bazalgette designed a vast underground network: about 82 miles of big brick tunnels running along both sides of the river, connected to more than a thousand miles of smaller street sewers. They caught the waste before it reached the Thames and carried it, sloping gently downhill and helped by huge steam pumping stations, far downstream, away from the city. Along the river, he built wide embankments on top of the tunnels, which became roads and gardens. He made the tunnels much bigger than they needed to be, so the city could grow; he is said to have reasoned that they would only get to do this once.",
      "After the sewers were built, cholera outbreaks in London stopped. Those Victorian brick tunnels still carry much of London’s waste today, and in 2025 a new \"super sewer\" tunnel deep under the Thames was finished to help them."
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
        "File:Beam engines at Crossness - geograph.org.uk - 6134485.jpg"
      ],
      [
        "File:Thames Panorama, London - June 2009.jpg"
      ]
    ]
  },
  {
    "id": "time-zones-1883-railroads",
    "title": "The Day of Two Noons",
    "chapter": "Everyday Things",
    "year": 1883,
    "when": "1883",
    "kids": [
      "Long ago, every town set its clocks by the Sun.",
      "So every town had a slightly different time!",
      "That made train timetables very confusing.",
      "In 1883, the railroads made time zones, with the same time in each one.",
      "That day, many towns had noon twice!",
      "Today, the whole world has time zones."
    ],
    "story": [
      "For most of history, every town set its clocks by the Sun. When the Sun was highest in the sky, it was noon. But the Sun is highest a little later the farther west you go, so noon in one town came a few minutes after noon in the town to the east. When it was noon in New York, it was about 11:48 in Washington and about 11:05 in Chicago, by local sun time.",
      "That was fine when people traveled by horse. But by the 1880s, trains were crossing the country fast, and each railroad used its own time. A station might have several clocks on the wall, each showing a different railroad’s time. There were dozens of different \"times\" in the United States, which made timetables confusing and could cause trains to crash.",
      "In 1876, a Canadian engineer named Sandford Fleming missed a train in Ireland because the timetable printed \"p.m.\" where it should have said \"a.m.\". He began to campaign for a system of standard time zones covering the whole world.",
      "In North America, the railroads acted first. They agreed to divide the country into four big zones, each an hour apart, with every clock in a zone showing the same time. The change happened at noon on Sunday, November 18, 1883.",
      "In many cities, at noon by local time, the clocks were stopped or set back a few minutes to the new standard time, and then it was noon again. People called it \"the day of two noons\". Some towns grumbled about \"railroad time\" replacing God’s time from the Sun, but most quickly got used to it.",
      "The next year, countries met in Washington and agreed to measure longitude, and time, from Greenwich in London. Today the world is divided into time zones. When you have breakfast, it is already afternoon in Europe and evening in Asia."
    ],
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
    "kidPictures": [
      [
        "File:Sundial on the porch of St. Giles Church, Chesterton.jpg"
      ],
      [
        "File:Pendulum clock by Jacob Kock, antique furniture photography, IMG 0931 edit.jpg"
      ],
      [
        "File:January 1883 Eastern Railroad timetable for Salem - inside.jpg"
      ],
      [
        "File:North American Time Zones 2026.png"
      ],
      [
        "File:Clock by the railroad station of Cartagena.jpg"
      ],
      [
        "File:World Time Zones Map(1).png"
      ]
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
      "Toy makers made soft bears and called them \"Teddy’s bears.\"",
      "Now teddy bears are loved all over the world!"
    ],
    "story": [
      "In November 1902, the American president, Theodore Roosevelt, went on a bear-hunting trip in Mississippi. Roosevelt loved the outdoors and was a keen hunter. After several days, he still hadn’t found a bear, and the hunters were embarrassed.",
      "His guide, Holt Collier, a famous hunter who had been born into slavery, and his dogs tracked down an old black bear and cornered it. The hunters tied it to a tree and called the president to come and shoot it. Roosevelt refused. Shooting a tied-up animal wasn’t fair, he said. The bear was old and hurt, though, and he told the others to end its suffering.",
      "Newspapers loved the story of the president who wouldn’t shoot the bear. A cartoonist named Clifford Berryman drew it for The Washington Post. In his cartoon, Roosevelt turns away with his hand up, refusing, and the bear looks small and frightened. In later cartoons, Berryman drew the bear even smaller and cuter, as a little cub, and it became a sort of mascot for the president.",
      "In Brooklyn, New York, Morris Michtom and his wife Rose ran a small candy and toy shop. Rose sewed a soft stuffed bear, and they put it in the window with a sign calling it \"Teddy’s bear\", after the president’s nickname. It sold right away, and they made more. A story says they wrote to the president to ask permission to use his name, and he agreed, but the letter has never been found. Their business grew into the Ideal Toy Company.",
      "At about the same time, in Germany, Richard Steiff, whose aunt Margarete Steiff ran a toy company, designed a stuffed bear with arms and legs that could move. At a toy fair in 1903, an American buyer ordered three thousand.",
      "Soon \"teddy bears\" were everywhere. More than a hundred years later, they are still one of the most loved toys in the world."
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
        "File:Steiff Original Teddy um 1950.jpg"
      ],
      [
        "File:2023 Pluszowy miś.jpg"
      ]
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
      "He called it Velcro!",
      "Now it’s on shoes, jackets, and even in spaceships!"
    ],
    "story": [
      "One day in 1941, a Swiss engineer named George de Mestral took his dog for a walk through the woods and meadows of the Jura Mountains.",
      "When they got home, both his trousers and his dog’s fur were covered in little prickly seed balls called burrs, from the burdock plant. Most people would have grumbled, picked them off, and thrown them away.",
      "De Mestral was curious. How could a tiny seed hold on to fur and cloth so tightly, without any glue? He put a burr under his microscope and saw the secret: it was covered in hundreds of tiny, springy hooks that caught in the tiny loops of thread in his trousers and the hairs of his dog’s coat. That’s how the burdock plant spreads its seeds: they hitch a ride on passing animals.",
      "He decided to copy nature’s design: a strip covered in tiny hooks that would stick to a strip covered in tiny loops, and could be pulled apart and stuck together again and again. Many people laughed at the idea. It took him years of experiments. Cotton was too soft. Finally, he found that nylon thread, woven and then heated, made strong little hooks on one strip and soft loops on the other.",
      "He named it Velcro, from two French words: velours, meaning velvet, and crochet, meaning hook. He got a patent in 1955.",
      "At first, fashion designers thought it looked cheap. But astronauts used it to keep things from floating away inside their spacecraft, and soon it was everywhere: on shoes, jackets, bags and blood-pressure cuffs. Copying an idea from nature like this is called biomimicry, and it all started with a walk with a dog."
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
        "File:Hook and loop fastener collage.png"
      ],
      [
        "File:Stride rite sneakers 10101.jpeg"
      ]
    ]
  }
];

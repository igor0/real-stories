// The listening version's own words: its greetings, and each story's "detective moments".
// Story text comes from ../stories.js. "after" is the page number a moment follows.
// "art" is a drawing in art.js or a picture in art/. Every ask / say / done / wrong / right line is spoken:
// after changing one, run tools/make_audio.py.
window.LISTEN = {
"voice": "af_heart",
"ui": {
  "home": "Hello! What would you like to hear about?",
  "end": "The end! Would you like another story?"
},
"moments": {
  "how-big-is-the-sky": [
    {"after":5,"type":"choose","title":"What is a star?","ask":"Look up at night. The stars are tiny, twinkly lights. What do you think a star really is? A sparkly jewel, a little lamp, or a sun that is very far away?","choices":[
      {"art":"gem-stone","label":"A jewel","say":"A sparkly jewel! Jewels do twinkle. But people find them in the ground, not in the sky. Guess again!"},
      {"art":"light-bulb","label":"A little lamp","say":"A little lamp! Long ago, people thought that too. But nobody hung lamps up there. What else could it be?"},
      {"art":"sun","label":"A far sun","right":true,"say":"A sun, far, far away! Yes! Now you know a giant secret about the sky."}
    ]},
    {"after":8,"type":"order","title":"Small to giant","ask":"Let’s put the sky in order, from the smallest to the biggest! Tap the smallest first. We have the Sun, the Moon, the whole Milky Way, and the Earth.","wrong":"Hmm, something smaller comes before that one. Remember, far away things can look small!","done":"You did it! Moon, Earth, Sun, Milky Way. And there are many more galaxies out there!","choices":[
      {"art":"sun","label":"The Sun","place":3,"say":"The Sun! It is so big that the Earth looks like a crumb next to it."},
      {"art":"full-moon","label":"The Moon","place":1,"say":"The Moon! It is the smallest one here."},
      {"art":"milky-way","label":"The Milky Way","place":4,"say":"The Milky Way! It has billions and billions of suns in it."},
      {"art":"globe-showing-americas","label":"The Earth","place":2,"say":"The Earth! That is our home, and it is bigger than the Moon."}
    ]}
  ],
  "copernicus-tycho-and-kepler": [
    {"after":2,"type":"choose","title":"Who is in the middle?","ask":"Copernicus had a bold new idea. He said the planets go around something else. What do you think is in the middle? The Moon, the Sun, or the Earth?","choices":[
      {"art":"full-moon","label":"The Moon","say":"The Moon! It is close to us, but it goes around the Earth. Something bigger is in the middle."},
      {"art":"sun","label":"The Sun","right":true,"say":"The Sun! Yes! That is just what Copernicus said. Let’s hear more."},
      {"art":"globe-showing-europe-africa","label":"The Earth","say":"The Earth! That is what most people thought. But Copernicus had a new idea. Pick another one!"}
    ]},
    {"after":8,"type":"choose","title":"One big trip","ask":"Right now, you are riding on the Earth, around the Sun! How long does one whole trip take? One bath, one night, or from one birthday to the next?","choices":[
      {"art":"birthday-cake","label":"Birthday to birthday","right":true,"say":"From birthday to birthday! Yes! One trip takes a whole year. It is a very long way!"},
      {"art":"bathtub","label":"One bath","say":"One bath! That would be a super fast trip. The water would splash everywhere! It takes longer."},
      {"art":"bed","label":"One night","say":"One night! In one day and night, the Earth spins around once. But the trip around the Sun is longer."}
    ]}
  ],
  "bruno-stars-are-suns-exoplanets": [
    {"after":4,"type":"choose","title":"Find the hidden planet","ask":"Be a star detective! You cannot see the planet. But it gives its star a tiny tug. What will the star do? Turn square, wobble, or fall down?","choices":[
      {"art":"blue-square","label":"Turn square","say":"Turn square! What a silly star that would be! A tiny tug cannot do that. What else could happen?"},
      {"art":"left-right-arrow","label":"Wobble","right":true,"say":"Wobble! Yes! Back and forth, just a little bit. That was the clue!"},
      {"art":"down-arrow","label":"Fall down","say":"Fall down! The star is much, much heavier than its planet, so it stays up. Think of a smaller move."}
    ]},
    {"after":7,"type":"choose","title":"Looking for life","ask":"You are looking for a planet where things can live. What would you look for first? Gold, a television, or water?","choices":[
      {"art":"coin","label":"Gold","say":"Gold! Shiny! But you can’t drink gold, and plants can’t either. What do living things need?"},
      {"art":"television","label":"A television","say":"A television! Ha! Frogs and trees live very well without one. What do they really need?"},
      {"art":"droplet","label":"Water","right":true,"say":"Water! Yes! Every living thing we know needs water. That is a great clue to look for."}
    ]}
  ],
  "galileo-moons-of-jupiter-1610": [
    {"after":2,"type":"choose","title":"Look at the Moon","ask":"People thought the Moon was as smooth as a ball. Now Galileo looks at it with his telescope. What do you think he sees there? Mountains, trees, or a castle?","choices":[
      {"art":"mountain","label":"Mountains","right":true,"say":"Mountains! Yes! The Moon was not smooth at all. What a surprise!"},
      {"art":"deciduous-tree","label":"Trees","say":"Trees! It would be fun to climb a tree on the Moon. But no trees grow there. Look again!"},
      {"art":"castle","label":"A castle","say":"A castle! Who would live in it? Nobody has built one on the Moon. Look again!"}
    ]},
    {"after":6,"type":"choose","title":"The moving lights","ask":"The little lights move from side to side, but they always stay close to Jupiter. What could they be? Airplanes, moons, or balloons?","choices":[
      {"art":"airplane","label":"Airplanes","say":"Airplanes! But Galileo lived long before airplanes, and these lights are close to Jupiter. Try another idea!"},
      {"art":"balloon","label":"Balloons","say":"Balloons! Up they go! But a balloon can’t float all the way to Jupiter. Think again."},
      {"art":"full-moon","label":"Moons","right":true,"say":"Moons! Yes, you solved it, just like Galileo!"}
    ]}
  ],
  "galileo-on-trial-1633": [
    {"after":6,"type":"choose","title":"What will Galileo do?","ask":"Now Galileo has to stay in his house. He is old, but his head is full of ideas. What does he do there? Write a new book, sleep all day, or stop thinking?","choices":[
      {"art":"sleeping-face","label":"Sleep all day","say":"Sleep all day! Naps are nice. But Galileo had too many ideas to sleep all day. Pick another!"},
      {"art":"memo","label":"Write a book","right":true,"say":"Write a new book! Yes! They could keep him at home, but he kept on thinking."},
      {"art":"face-without-mouth","label":"Stop thinking","say":"Stop thinking! Can you stop thinking? It is very hard! Galileo could not stop either. What else could he do?"}
    ]}
  ],
  "halleys-comet-prediction": [
    {"after":3,"type":"choose","title":"The comet mystery","ask":"Halley looks at his old records. Three comets took the very same path, with many years between them. What does he think? Are they three birds, three different comets, or one comet coming back?","choices":[
      {"art":"comet","label":"One comet","right":true,"say":"One comet, coming back again and again! Yes! Clever detective. Let’s see how long it takes."},
      {"art":"bird","label":"Three birds","say":"Three birds! Birds fly in the sky too, but they don’t have long, glowing tails up in space. Guess again!"},
      {"art":"shooting-star","label":"Three comets","say":"Three different comets! That is a good guess. But why would they all take the same path? Think again!"}
    ]},
    {"after":5,"type":"choose","title":"Is Halley right?","ask":"Halley says the comet will come back. How can people find out if he is right? Call it on the phone, chase it in a boat, or wait and watch the sky?","choices":[
      {"art":"telephone","label":"Call it","say":"Call it on the phone! Hello, comet? Comets can’t answer, and there were no phones yet. Try another way!"},
      {"art":"sailboat","label":"Chase it","say":"Chase it in a boat! Boats can’t sail in space. The comet would be far away! What else could we do?"},
      {"art":"telescope","label":"Wait and watch","right":true,"say":"Wait and watch! Yes! It took a long, long time. Get your telescope ready!"}
    ]}
  ],
  "discovery-of-neptune-1846": [
    {"after":2,"type":"choose","title":"Who is pulling?","ask":"Far out in space, something pulls on Uranus. But nobody can see it! What could it be? A rocket, a hidden planet, or a big bird?","choices":[
      {"art":"rocket","label":"A rocket","say":"A rocket! Good idea, but this was long before space rockets. Something much bigger was pulling. Try again!"},
      {"art":"ringed-planet","label":"A hidden planet","right":true,"say":"A hidden planet! Yes! That was the big idea. But where was it hiding?"},
      {"art":"eagle","label":"A big bird","say":"A big bird! Birds need air to fly, and there is no air for them out there. Guess again!"}
    ]},
    {"after":3,"type":"choose","title":"Send the secret","ask":"Le Verrier knows where to look! He must tell people with a big telescope, in another country. It is long, long ago. What can he use? A letter, a television, or a mobile phone?","choices":[
      {"art":"envelope","label":"A letter","right":true,"say":"A letter! Yes! He wrote it on paper and sent it off. Hurry, letter, hurry!"},
      {"art":"television","label":"A television","say":"A television! That would be quick. But nobody had one yet, not even a king! Try another way."},
      {"art":"mobile-phone","label":"A phone","say":"A mobile phone! Your family may have one, but back then there were none. What did people use?"}
    ]}
  ],
  "hubble-andromeda-var-1923": [
    {"after":3,"type":"choose","title":"The tiny light","ask":"Your friend has a flashlight. It is dark outside. When does the light look the smallest and dimmest? When your friend is next to you, at the door, or on a mountain far away?","choices":[
      {"art":"person-standing","label":"Next to you","say":"Next to you! Up close, a light looks big and bright. Where would it look tiny?"},
      {"art":"door","label":"At the door","say":"At the door! That is a little farther, so it looks a little smaller. Can you go even farther?"},
      {"art":"mountain","label":"Far mountain","right":true,"say":"On the far mountain! Yes! Far away lights look dim. Stars can trick our eyes that way too."}
    ]},
    {"after":6,"type":"choose","title":"What is the spiral?","ask":"Hubble is so excited! He knows what the fuzzy spiral is. What do you think? A giant snail, a whole galaxy, or a little cloud?","choices":[
      {"art":"snail","label":"A giant snail","say":"A giant snail! It is curly like a snail shell, but snails don’t live in space. Look again!"},
      {"art":"milky-way","label":"A whole galaxy","right":true,"say":"A whole galaxy! Yes! That is why Hubble was so excited."},
      {"art":"cloud","label":"A little cloud","say":"A little cloud! Many clever people thought so too. But it was much, much bigger. Guess again!"}
    ]}
  ],
  "pluto-discovery-and-flyby": [
    {"after":2,"type":"choose","title":"Planet or star?","ask":"In Clyde’s photos, stars and planets are all tiny dots. How can he tell which dot is a planet? It sings, it moves, or it has a name tag?","choices":[
      {"art":"musical-note","label":"It sings","say":"It sings! A singing planet would be lovely, but photos don’t make a sound. What could Clyde see?"},
      {"art":"name-badge","label":"A name tag","say":"It has a name tag! That would be so easy! But nobody had found it, so it had no name yet."},
      {"art":"right-arrow","label":"It moves","right":true,"say":"It moves! Yes! The stars stay in their places, but a planet goes along. Clever Clyde!"}
    ]},
    {"after":7,"type":"choose","title":"Surprise on Pluto","ask":"The spacecraft is close to Pluto now. Click! It takes a picture. There is a giant shape on Pluto! What is it? A heart, a star, or a fish?","choices":[
      {"art":"red-heart","label":"A heart","right":true,"say":"A heart! Yes! What a lovely surprise from a little world so far away."},
      {"art":"star","label":"A star","say":"A star! That would be pretty. But Pluto had another shape for us. Guess again!"},
      {"art":"fish","label":"A fish","say":"A fish! Splash! Pluto is much too cold for fish. Try one more shape!"}
    ]}
  ],
  "we-are-made-of-star-stuff": [
    {"after":1,"type":"choose","title":"What is in a star?","ask":"Cecilia wants to know what stars are made of. But they are too far away and too hot to visit! What can she do? Climb a ladder, study their light, or taste them with a spoon?","choices":[
      {"art":"ladder","label":"Climb a ladder","say":"Climb a ladder! Even the longest ladder in the world could not reach a star. Think of something else!"},
      {"art":"rainbow","label":"Study their light","right":true,"say":"Study their light! Yes! Starlight comes all the way to us, and it is full of clues."},
      {"art":"spoon","label":"Taste them","say":"Taste them! Ouch, much too hot, and much too far! What comes from the stars to us?"}
    ]},
    {"after":8,"type":"order","title":"From star to you","ask":"Your stuff made a very long trip! Tap the story in order. What came first? You, the star exploding, the big star shining, or the Earth?","wrong":"Not yet! Something else had to happen before that one.","done":"That is the whole story! A star shone, it exploded, the Earth was made, and then came you!","choices":[
      {"art":"child","label":"You","place":4,"say":"You! Made of star stuff, from your nose to your toes!"},
      {"art":"collision","label":"The star explodes","place":2,"say":"Boom! The star explodes and throws its stuff into space."},
      {"art":"glowing-star","label":"A big star","place":1,"say":"A big star shines. Inside, it is making new elements."},
      {"art":"globe-showing-americas","label":"The Earth","place":3,"say":"The Earth! It was made from star dust, and now there is a place to live."}
    ]}
  ],
  "big-bang-hiss-penzias-wilson": [
    {"after":3,"type":"choose","title":"Look in the antenna","ask":"Hiss! What is wrong with the giant antenna? The scientists look inside, and somebody lives there! Who is it? A bear, some pigeons, or a crocodile?","choices":[
      {"art":"bear","label":"A bear","say":"A bear! The antenna was as big as a house, but no bear moved in. Guess again!"},
      {"art":"crocodile","label":"A crocodile","say":"A crocodile! Snap, snap! It would want some water to swim in. Who likes high places?"},
      {"art":"dove","label":"Some pigeons","right":true,"say":"Some pigeons! Yes! They made a cozy nest. But did they make the hiss? Let’s see!"}
    ]},
    {"after":4,"type":"choose","title":"What is the hiss?","ask":"The pigeons are gone, but the hiss is still there. It comes from everywhere in the sky, day and night. What is it? A glow from the Big Bang, rain, or a snake?","choices":[
      {"art":"collision","label":"Big Bang glow","right":true,"say":"A glow from the Big Bang! Yes! It is still out there, all around us. Amazing!"},
      {"art":"cloud-with-rain","label":"Rain","say":"Rain! It can hiss too. But rain stops, and this hiss never, ever stopped. Try again!"},
      {"art":"snake","label":"A snake","say":"A snake! Snakes are good at hissing. But this hiss came from the whole sky! Try again!"}
    ]}
  ],
  "where-the-moon-came-from": [
    {"after":3,"type":"choose","title":"Moon detective","ask":"Long ago, the Moon was all hot, melted rock. So how was the Moon made? Did it hatch from an egg, was it a ball of cheese, or did a small planet crash into the Earth?","choices":[
      {"art":"egg","label":"From an egg","say":"It hatched from an egg! Imagine the hen! But the clue was hot, melted rock. What could make rock that hot?"},
      {"art":"collision","label":"A big crash","right":true,"say":"A big crash! Yes! That is what scientists think. Let’s hear about it."},
      {"art":"cheese-wedge","label":"Made of cheese","say":"A ball of cheese! Yum! But the astronauts brought back rocks, not cheese. Guess again!"}
    ]},
    {"after":7,"type":"choose","title":"How far away?","ask":"We want to measure how far away the Moon is. Astronauts left something there to help us! What was it? A teddy bear, a ruler, or a mirror?","choices":[
      {"art":"teddy-bear","label":"A teddy bear","say":"A teddy bear! It would be a brave little bear. But it can’t help us measure. Try another one!"},
      {"art":"straight-ruler","label":"A ruler","say":"A ruler! Rulers do measure. But we would need one that goes all the way to the Moon! Try again!"},
      {"art":"mirror","label":"A mirror","right":true,"say":"A mirror! Yes! But how can a mirror measure? Listen to this clever trick!"}
    ]}
  ],
  "first-photo-of-a-black-hole-2019": [
    {"after":2,"type":"choose","title":"A giant telescope","ask":"To see the black hole, you need a telescope as big as the whole Earth! How could you make one? With a pile of bricks, with many telescopes working together, or with one big magnifying glass?","choices":[
      {"art":"brick","label":"Lots of bricks","say":"Lots of bricks! You would need a pile as big as the Earth. Where would we live? Try another idea!"},
      {"art":"magnifying-glass-tilted-left","label":"Magnifying glass","say":"One big magnifying glass! It is great for looking at ants, but not at things so far away. Try again!"},
      {"art":"satellite-antenna","label":"Many telescopes","right":true,"say":"Many telescopes! Yes! Working together is the clever trick. Let’s see where they were."}
    ]},
    {"after":4,"type":"choose","title":"Too much to send!","ask":"Now all the pieces of the picture must come together. There is too much to send over the internet! How will they move it? By airplane, by snail, or by skateboard?","choices":[
      {"art":"airplane","label":"By airplane","right":true,"say":"By airplane! Yes! Up, up and away with the pieces of the picture!"},
      {"art":"snail","label":"By snail","say":"By snail! We would still be waiting today! Let’s find something faster."},
      {"art":"skateboard","label":"By skateboard","say":"By skateboard! Whee! But some telescopes were across the ocean. Skateboards don’t float! Try again!"}
    ]}
  ],
  "eratosthenes-measuring-earth": [
    {"after":4,"type":"choose","title":"The shadow clue","ask":"It is noon. In one town, the Sun shines straight down. In the other, a stick makes a shadow. So what is the Earth like? Flat like a pancake, curved like a ball, or a box?","choices":[
      {"art":"pancakes","label":"Flat pancake","say":"Flat like a pancake! On flat ground, both places would have the same shadows. But they were different! Think again."},
      {"art":"basketball","label":"Curved ball","right":true,"say":"Curved like a ball! Yes! The shadow showed it. You think like Eratosthenes!"},
      {"art":"package","label":"A box","say":"Like a box! A box has flat sides and sharp corners. No sailor ever fell off a corner! Think again."}
    ]}
  ],
  "compass-and-earth-magnet": [
    {"after":2,"type":"choose","title":"Who needs the needle?","ask":"You have a needle that always points north and south. Who needs it most? A cook making soup, a child in the bath, or a sailor in the fog?","choices":[
      {"art":"cook","label":"A cook","say":"A cook making soup! The cook knows where the pot is. Who could get lost?"},
      {"art":"ship","label":"A sailor","right":true,"say":"A sailor in the fog! Yes! No land, no Sun, no stars, but the needle still points the way."},
      {"art":"bathtub","label":"Child in bath","say":"A child in the bath! It is hard to get lost in a bathtub. Who travels far away?"}
    ]},
    {"after":8,"type":"collect","title":"Play with a magnet","ask":"Now you have a magnet stone! It pulls on things made of iron. Three of these are made of iron. Can you find them? A bolt, a banana, a hammer, a feather, a chain, and a sock.","done":"You found all the iron! And the Earth is a magnet too, the biggest one you will ever stand on!","choices":[
      {"art":"nut-and-bolt","label":"Iron bolt","right":true,"say":"The iron bolt! Click! It jumps to the magnet."},
      {"art":"banana","label":"Banana","say":"The banana! A magnet does not pull on a banana. Lucky, because you can eat it! Look for hard, heavy metal."},
      {"art":"hammer","label":"Iron hammer","right":true,"say":"The hammer! Its heavy head is iron. Clunk!"},
      {"art":"feather","label":"Feather","say":"The feather! It is soft and light, and the magnet can’t pull it. Look for metal!"},
      {"art":"chains","label":"Iron chain","right":true,"say":"The iron chain! Rattle, rattle, click! It sticks."},
      {"art":"socks","label":"Sock","say":"The sock! Socks are made of soft cloth, so nothing happens. Look for something made of metal!"}
    ]}
  ],
  "ice-ages-louis-agassiz": [
    {"after":2,"type":"choose","title":"The giant rock mystery","ask":"Here is a rock as big as a house, all alone in a field. It came from far away! Who or what carried it? A giant, an eagle, or a slow river of ice?","choices":[
      {"art":"ice","label":"River of ice","right":true,"say":"A river of ice! Yes! Ice can be very strong. Let’s see how it works."},
      {"art":"ogre","label":"A giant","say":"A giant! Some people long ago told that story too. But nobody ever found his footprints! Try again!"},
      {"art":"eagle","label":"An eagle","say":"An eagle! Eagles are strong, but a rock as big as a house? Poor eagle! Try again!"}
    ]},
    {"after":6,"type":"choose","title":"Who lived in the cold?","ask":"Brrr! Let’s go back to the Ice Age, when the land was very cold. Who do you think is walking there? A crocodile, a parrot, or a woolly mammoth?","choices":[
      {"art":"crocodile","label":"A crocodile","say":"A crocodile! Crocodiles love warm places. This one would want a coat! Who has its own coat?"},
      {"art":"parrot","label":"A parrot","say":"A parrot! It would say, brrr, brrr! Most parrots like warm forests. Who has long, warm hair?"},
      {"art":"mammoth","label":"A woolly mammoth","right":true,"say":"A woolly mammoth! Yes! Its long hair was like a big, warm coat."}
    ]}
  ],
  "first-weather-forecast-fitzroy": [
    {"after":4,"type":"choose","title":"Race the storm!","ask":"A storm is coming! You want to warn the ships before it gets there. What is faster than a storm? A man on a horse, a message through a wire, or a turtle with a note?","choices":[
      {"art":"horse","label":"A horse","say":"A horse! Horses are fast, but they get tired, and the storm keeps going. What is even faster?"},
      {"art":"turtle","label":"A turtle","say":"A turtle! Good turtle, but the storm will win this race. Find something much faster!"},
      {"art":"high-voltage","label":"Message by wire","right":true,"say":"A message through a wire! Yes! Zip! It gets there in minutes. That machine was called the telegraph."}
    ]},
    {"after":7,"type":"collect","title":"Get dressed for rain","ask":"Here is the forecast for tomorrow. Rain, rain, rain! Find the three things you need. An umbrella, sunglasses, a coat, sandals, and boots.","done":"You are ready for the rain! Thank you, weather forecast!","choices":[
      {"art":"umbrella-with-rain-drops","label":"Umbrella","right":true,"say":"An umbrella! Drip, drop, your head stays dry."},
      {"art":"sunglasses","label":"Sunglasses","say":"Sunglasses! Those are for bright, sunny days. Save them, and look for something to keep you dry."},
      {"art":"coat","label":"Coat","right":true,"say":"A coat! Now you are warm and cozy in the rain."},
      {"art":"thong-sandal","label":"Sandals","say":"Sandals! Squish, squish, wet toes! Those are better for the beach. What else can you find?"},
      {"art":"hiking-boot","label":"Boots","right":true,"say":"Boots! Now you can walk through the mud."}
    ]}
  ],
  "plate-tectonics-wegener-tharp": [
    {"after":2,"type":"choose","title":"The fossil puzzle","ask":"The same little animal lived on both sides of a huge ocean. It could not swim that far! How can that be? It took a boat, it flew, or the land was once joined?","choices":[
      {"art":"sailboat","label":"Took a boat","say":"It took a boat! Captain Lizard! But there were no people or boats back then. Try another idea!"},
      {"art":"puzzle-piece","label":"Land was joined","right":true,"say":"The land was once joined! Yes! No ocean was in the way, so it could live on both sides."},
      {"art":"wing","label":"It flew","say":"It flew! But its bones show that it had legs and a tail, and no wings. Try another idea!"}
    ]},
    {"after":7,"type":"choose","title":"Push, push, push!","ask":"Two giant pieces of land push into each other, very slowly, for millions of years. What happens? We get a flat field, a rainbow, or giant mountains?","choices":[
      {"art":"mountain","label":"Giant mountains","right":true,"say":"Giant mountains! Yes! The land has nowhere to go but up. Up, up, up!"},
      {"art":"rainbow","label":"A rainbow","say":"A rainbow! Rainbows are made of sunlight and raindrops, not land. What could land make?"},
      {"art":"green-square","label":"A flat field","say":"A flat field! Think of pushing a rug from both ends. Does it stay flat? Guess again!"}
    ]}
  ],
  "inside-the-earth-inge-lehmann": [
    {"after":2,"type":"choose","title":"How can we know?","ask":"The middle of the Earth is too deep to dig to. But we want to know what is there! What can help us? A worm, a flashlight, or the waves from earthquakes?","choices":[
      {"art":"worm","label":"A worm","say":"A worm! Worms do live in the ground, but only near the top. And worms can’t tell us much! Try again!"},
      {"art":"flashlight","label":"A flashlight","say":"A flashlight! Its light can’t shine through rock. What could go right through the whole Earth?"},
      {"art":"water-wave","label":"Earthquake waves","right":true,"say":"Earthquake waves! Yes! They can go where we can’t. Let’s see how."}
    ]},
    {"after":6,"type":"choose","title":"Cut it open","ask":"Pretend you could cut the Earth in half. It has a thin skin, a thick part, and a hard ball in the middle. What is it most like? A balloon, a peach, or a banana?","choices":[
      {"art":"balloon","label":"A balloon","say":"A balloon! It is round, with a thin skin. But inside there is only air. What has something hard inside?"},
      {"art":"peach","label":"A peach","right":true,"say":"A peach! Yes! Think about what is in the middle of a peach."},
      {"art":"banana","label":"A banana","say":"A banana! It has a skin, but no hard ball in the middle. And it isn’t round! Try again!"}
    ]}
  ],
  "age-of-earth-clair-patterson-lead": [
    {"after":3,"type":"choose","title":"Help the scientist!","ask":"Oh no! Dust keeps getting into the tests. You are the scientist now. What will you do? Clean everything, open the window, or have a picnic in the lab?","choices":[
      {"art":"soap","label":"Clean everything","right":true,"say":"Clean everything! Yes! Scrub, scrub, scrub! Let’s see how clean he made it."},
      {"art":"window","label":"Open the window","say":"Open the window! Fresh air is nice, but more dust can blow in. Try something else!"},
      {"art":"sandwich","label":"Have a picnic","say":"Have a picnic! Now there are crumbs in the lab too! Good snack, but try something else."}
    ]},
    {"after":6,"type":"choose","title":"Where is it from?","ask":"Lead is not good for people, and now it is in the air, and even in the snow! Where does it come from? Flowers, cars, or snowmen?","choices":[
      {"art":"tulip","label":"Flowers","say":"Flowers! They give us a nice smell, not lead. What else puts something into the air?"},
      {"art":"snowman","label":"Snowmen","say":"Snowmen! They just stand there and smile. The lead fell down with the snow. Who put it in the air?"},
      {"art":"automobile","label":"Cars","right":true,"say":"Cars! Yes, you found it! Now let’s see what the scientist did about it."}
    ]}
  ],
  "chicxulub-impact-iridium-crater": [
    {"after":3,"type":"choose","title":"The dinosaur mystery","ask":"The clue is a metal from space rocks! It was there just when the dinosaurs vanished. What happened? They moved to the Moon, a giant space rock hit the Earth, or they hid in a hole?","choices":[
      {"art":"full-moon","label":"To the Moon","say":"They moved to the Moon! They would need a very big rocket! Use the space rock clue and guess again."},
      {"art":"hole","label":"In a hole","say":"They hid in a hole! Some dinosaurs were longer than a bus. What a big hole! Think about the clue from space."},
      {"art":"comet","label":"Giant space rock","right":true,"say":"A giant space rock! Yes! You followed the clue, just like the scientists did."}
    ]}
  ],
  "robert-hooke-cells-1665": [
    {"after":4,"type":"choose","title":"Look very, very close","ask":"Cork looks smooth and plain. But now Hooke puts a thin slice under his microscope. What does he see? Little boxes, tiny fish, or zebra stripes?","choices":[
      {"art":"package","label":"Little boxes","right":true,"say":"Little boxes! Yes! Lots and lots of them, side by side. Nobody knew!"},
      {"art":"fish","label":"Tiny fish","say":"Tiny fish! They need water, and cork is dry bark from a tree. Look a little closer!"},
      {"art":"zebra","label":"Zebra stripes","say":"Zebra stripes! That would be a fancy tree! Hooke saw another pattern. Look again!"}
    ]},
    {"after":8,"type":"collect","title":"Who has cells?","ask":"Every plant and every animal is made of cells. Find the four that are made of cells! A tree, a rock, a dog, a bicycle, a butterfly, and a child.","done":"You found them all! Big or small, plants and animals are all built from tiny cells.","choices":[
      {"art":"deciduous-tree","label":"Tree","right":true,"say":"A tree! Yes, from its roots to its leaves."},
      {"art":"rock","label":"Rock","say":"A rock! It doesn’t eat or grow up like you do. It is not a plant or an animal. Keep looking!"},
      {"art":"dog","label":"Dog","right":true,"say":"A dog! Woof! Even its wet nose is made of cells."},
      {"art":"bicycle","label":"Bicycle","say":"A bicycle! People made it from metal and rubber. Is it a plant or an animal? Keep looking!"},
      {"art":"butterfly","label":"Butterfly","right":true,"say":"A butterfly! Little animals have cells too."},
      {"art":"child","label":"Child","right":true,"say":"A child, just like you! Trillions of busy cells."}
    ]}
  ],
  "leeuwenhoek-microorganisms": [
    {"after":2,"type":"choose","title":"What is in the drop?","ask":"It is just one drop of water from a lake. Now look through the tiny lens! What do you think you will see? Little boats, tiny jewels, or tiny living creatures?","choices":[
      {"art":"sailboat","label":"Little boats","say":"Little boats! Who would be the captain? Too small, even for an ant! Look again!"},
      {"art":"microbe","label":"Tiny creatures","right":true,"say":"Tiny creatures! Yes! Nobody in the world had seen them before. Look at them go!"},
      {"art":"gem-stone","label":"Tiny jewels","say":"Tiny jewels! Water can sparkle like jewels. But these things were moving! Look again!"}
    ]},
    {"after":4,"type":"choose","title":"They don’t believe him!","ask":"Antonie writes to some scientists far away. But they say, tiny animals? No way! How can he show it is true? Shout louder, stamp his foot, or let other people look too?","choices":[
      {"art":"megaphone","label":"Shout louder","say":"Shout louder! Loud is not the same as true. What would help people believe him?"},
      {"art":"foot","label":"Stamp his foot","say":"Stamp his foot! Stomp, stomp! It may feel good, but it doesn’t show anything. Try another way!"},
      {"art":"eyes","label":"Let others look","right":true,"say":"Let others look! Yes! When many people see the same thing, it is easier to believe."}
    ]}
  ],
  "darwin-wallace-natural-selection": [
    {"after":3,"type":"choose","title":"A beak for lunch","ask":"A beak is like a tool for eating. This bird has a thick, strong beak. What is it good for? Cracking hard seeds, slurping soup, or licking ice cream?","choices":[
      {"art":"peanuts","label":"Hard seeds","right":true,"say":"Cracking hard seeds! Yes! Crack, crunch! The right beak helps a bird get its food."},
      {"art":"steaming-bowl","label":"Slurping soup","say":"Slurping soup! Nobody cooks soup for wild birds. What needs a strong beak?"},
      {"art":"ice-cream","label":"Licking ice cream","say":"Licking ice cream! That needs a tongue, not a strong beak. What is hard and needs cracking?"}
    ]},
    {"after":8,"type":"choose","title":"Hide in the snow","ask":"Animals that fit their home do best. Here is a land with white snow everywhere. Who is hardest to see there? The brown bear, the orange fox, or the white bear?","choices":[
      {"art":"bear","label":"Brown bear","say":"The brown bear! Brown on white snow? I see you, bear! Who has a coat like snow?"},
      {"art":"fox","label":"Orange fox","say":"The orange fox! That bright coat is easy to see on snow. Who matches better?"},
      {"art":"polar-bear","label":"White bear","right":true,"say":"The white bear! Yes! A white coat is just right for a snowy home."}
    ]}
  ],
  "iguanodon-thumb-on-its-nose": [
    {"after":3,"type":"choose","title":"Inside the dinosaur","ask":"People are building a giant model of Iguanodon. It is so big that they can go inside! What do they do in there? Play soccer, have a dinner party, or go swimming?","choices":[
      {"art":"soccer-ball","label":"Play soccer","say":"Play soccer! It was big, but not that big. The ball would bounce off the walls! Guess again!"},
      {"art":"fork-and-knife-with-plate","label":"Dinner party","right":true,"say":"A dinner party! Yes! Dinner in a dinosaur! It really happened."},
      {"art":"person-swimming","label":"Go swimming","say":"Go swimming! They would have to fill the dinosaur with water. Splash! Guess again!"}
    ]},
    {"after":5,"type":"choose","title":"Where does it go?","ask":"Now they have whole skeletons, and it is time to fix the puzzle. The pointy bone was not on the nose! Where was it really? On its thumb, on its ear, or on its foot?","choices":[
      {"art":"ear","label":"On its ear","say":"On its ear! A pointy earring! Very fancy, but no. Try another place!"},
      {"art":"foot","label":"On its foot","say":"On its foot! Good guess, some dinosaurs did have big foot claws. But this one went somewhere else."},
      {"art":"thumbs-up","label":"On its thumb","right":true,"say":"On its thumb! Yes! Hold up your thumb. Imagine a big spike there!"}
    ]}
  ],
  "mendel-peas-and-dna": [
    {"after":3,"type":"choose","title":"Tall or short?","ask":"Mendel has a tall pea plant and a short pea plant. What will their children be like? Tall like a giraffe, short like a mouse, or in the middle like a dog?","choices":[
      {"art":"dog","label":"In the middle","say":"In the middle! That is a very smart guess. But the peas had a surprise. Guess again!"},
      {"art":"giraffe","label":"All tall","right":true,"say":"All tall! Yes! So where did the short go? Was it lost, or just hiding?"},
      {"art":"mouse","label":"All short","say":"All short! Good guess, but the peas did something else. Try another one!"}
    ]},
    {"after":6,"type":"choose","title":"Your secret instructions","ask":"You have tiny instructions that help make your eyes, your hair and your nose. Where are they? In your shoes, in your backpack, or inside your cells?","choices":[
      {"art":"dna","label":"Inside your cells","right":true,"say":"Inside your cells! Yes! They are very, very tiny, and they have a funny shape."},
      {"art":"running-shoe","label":"In your shoes","say":"In your shoes! But you are still you when your shoes are off! Where else could they be?"},
      {"art":"backpack","label":"In your backpack","say":"In your backpack! You didn’t have a backpack when you were born. Look somewhere closer!"}
    ]}
  ],
  "messenger-pigeons-siege-of-paris": [
    {"after":2,"type":"choose","title":"Send the news home","ask":"You are far from home with your pigeon. You want to send news to your family. What will you do? Teach the pigeon to talk, tie on a tiny note, or give it a phone?","choices":[
      {"art":"parrot","label":"Teach it talking","say":"Teach it to talk! Parrots can copy words, but pigeons only say coo, coo. Try another way!"},
      {"art":"mobile-phone","label":"A phone","say":"Give it a phone! Too heavy, and pigeons have no fingers! Besides, it is long ago. Try another way!"},
      {"art":"scroll","label":"A tiny note","right":true,"say":"A tiny note! Yes! Small and light, so the pigeon can still fly. Up it goes!"}
    ]},
    {"after":4,"type":"choose","title":"How to get out?","ask":"There is a war, and soldiers block all the roads and train tracks around Paris. How can people bring pigeons out of the city? By train, by horse, or by big balloon?","choices":[
      {"art":"balloon","label":"By big balloon","right":true,"say":"By big balloon! Yes! Up over the roads, up over the army. What a brave ride!"},
      {"art":"locomotive","label":"By train","say":"By train! But the train tracks are blocked. Is there a way with no tracks at all?"},
      {"art":"horse","label":"By horse","say":"By horse! But the roads are blocked. Which way is still open? Look up!"}
    ]}
  ],
  "bee-dance-von-frisch": [
    {"after":4,"type":"choose","title":"What does it mean?","ask":"The bee comes home and dances, and all the other bees watch. What is she telling them? Where the flowers are, happy birthday, or time for bed?","choices":[
      {"art":"birthday-cake","label":"Happy birthday","say":"Happy birthday! A party for bees would be sweet! But after this dance, the bees flew away. Where to?"},
      {"art":"sunflower","label":"Where flowers are","right":true,"say":"Where the flowers are! Yes! But how can a dance say that? Let’s find out."},
      {"art":"bed","label":"Time for bed","say":"Time for bed! But the other bees got busy and flew out. They were not sleepy! Guess again!"}
    ]},
    {"after":7,"type":"choose","title":"You are a bee!","ask":"Buzz! Your friend comes back and dances. She wiggles for a long, long, long time! Where should you fly? To this tree, to the house next door, or to the far mountain?","choices":[
      {"art":"deciduous-tree","label":"This tree","say":"This tree! That is very close. For a close place, her wiggle would be short. Fly again!"},
      {"art":"house","label":"House next door","say":"The house next door! That is not far at all. She had a very long wiggle! Fly again!"},
      {"art":"mountain","label":"Far mountain","right":true,"say":"The far mountain! Yes! A long wiggle means a long way. Now find those flowers, little bee!"}
    ]}
  ],
  "jane-goodall-chimpanzees-gombe": [
    {"after":2,"type":"choose","title":"Shy chimps","ask":"The chimps are scared of Jane and run away. She wants to be their friend. What should she do? Run after them, sit quietly and wait, or call them very loudly?","choices":[
      {"art":"person-running","label":"Run after them","say":"Run after them! If somebody chased you, would you feel safe? The chimps would run faster. Try another way!"},
      {"art":"shushing-face","label":"Wait quietly","right":true,"say":"Sit quietly and wait! Yes! Being a friend to shy animals takes time."},
      {"art":"megaphone","label":"Call loudly","say":"Call loudly! Hello, chimps! Oh, now they are hiding in the trees. Try another way!"}
    ]},
    {"after":5,"type":"choose","title":"Why the stick?","ask":"David Greybeard pokes a stick into the termite mound. Termites are little bugs. What is he doing? Painting a picture, sweeping the floor, or catching a snack?","choices":[
      {"art":"paintbrush","label":"Painting","say":"Painting a picture! Chimp art! But there is no paint on this stick. What is inside the mound?"},
      {"art":"broom","label":"Sweeping","say":"Sweeping the floor! What a tidy chimp! But he pokes the stick into a hole. Guess again!"},
      {"art":"ant","label":"Catching a snack","right":true,"say":"Catching a snack! Yes! It is like fishing, but for bugs. Watch him pull it out!"}
    ]}
  ],
  "monarch-butterfly-migration-urquhart": [
    {"after":1,"type":"choose","title":"Follow that butterfly!","ask":"You want to know where a butterfly goes. It flies far, far away! What can you do? Put a tiny tag on its wing, ride after it on a bicycle, or call it on the phone?","choices":[
      {"art":"label","label":"A tiny tag","right":true,"say":"A tiny tag! Yes! Then somebody far away can find it and tell you. Very clever!"},
      {"art":"bicycle","label":"Ride a bicycle","say":"Ride after it! But it flies over lakes and trees, for weeks and weeks. Your legs would be so tired! Try again!"},
      {"art":"telephone","label":"Call it","say":"Call it on the phone! Ring, ring! Butterflies never answer. Try another idea!"}
    ]},
    {"after":4,"type":"choose","title":"Where are they?","ask":"The two searchers climb up a high mountain in Mexico. And there are the butterflies, millions of them! Where are they sitting? In a lake, on the trees, or in a big house?","choices":[
      {"art":"water-wave","label":"In a lake","say":"In a lake! Butterflies don’t swim, and wet wings can’t fly. Look somewhere dry!"},
      {"art":"evergreen-tree","label":"On the trees","right":true,"say":"On the trees! Yes! And now the trees don’t look green anymore."},
      {"art":"house","label":"In a house","say":"In a big house! Somebody would have to let them in, one by one! Look around outside."}
    ]}
  ],
  "deep-sea-vents-1977": [
    {"after":3,"type":"choose","title":"Turn on the lights!","ask":"You are in the little submarine, at the bottom of the sea. It is so dark! Click, the lights go on. What do you see? Only rocks, a castle, or lots of strange animals?","choices":[
      {"art":"rock","label":"Only rocks","say":"Only rocks! That is just what the scientists expected. But they had a big surprise! Look again!"},
      {"art":"castle","label":"A castle","say":"A castle! For a mermaid queen? That is only in stories. Look out of the window again!"},
      {"art":"crab","label":"Strange animals","right":true,"say":"Strange animals! Yes! So many, in a place where nobody thought they could live!"}
    ]},
    {"after":5,"type":"choose","title":"Where is the food?","ask":"No sunlight, so no plants can grow down there. Where does the food start? In falling apples, in the hot water, or in a pizza shop?","choices":[
      {"art":"hot-springs","label":"The hot water","right":true,"say":"The hot water! Yes! There is something special in it. Let’s find out who uses it."},
      {"art":"red-apple","label":"Falling apples","say":"Falling apples! Apple trees grow on land, far away from here. What is special about this place?"},
      {"art":"pizza","label":"A pizza shop","say":"A pizza shop! One wet pizza, please! No shops down here. What comes out of the sea floor?"}
    ]}
  ],
  "wolves-return-to-yellowstone-1995": [
    {"after":4,"type":"choose","title":"What will elk do?","ask":"The wolves are back! The elk used to stay in the valley and nibble the little trees. What will the elk do now? Stay and nibble, fly away, or move around more?","choices":[
      {"art":"herb","label":"Stay and nibble","say":"Stay and nibble! They did that when there were no wolves. Now they have to be careful. Guess again!"},
      {"art":"wing","label":"Fly away","say":"Fly away! Flying elk! Watch your head! Elk have legs, not wings. Guess again!"},
      {"art":"footprints","label":"Move around more","right":true,"say":"Move around more! Yes! And guess who likes that? The little trees!"}
    ]},
    {"after":5,"type":"collect","title":"Who comes back?","ask":"Now there are more tall trees by the streams. Two animals love that! Who would come to live there? A penguin, a beaver, an octopus, or a songbird?","done":"You found them both! When the trees grow, other animals can find a home.","choices":[
      {"art":"penguin","label":"Penguin","say":"A penguin! Penguins don’t need trees, and they live far away from here. Who uses branches?"},
      {"art":"beaver","label":"Beaver","right":true,"say":"A beaver! Yes! Beavers eat bits of trees, and build with them too."},
      {"art":"octopus","label":"Octopus","say":"An octopus! It lives in the salty sea, not in a stream. Who would like a tree?"},
      {"art":"bird","label":"Songbird","right":true,"say":"A songbird! Yes! Trees are a good place to sing and make a nest."}
    ]}
  ],
  "dinosaurs-had-feathers": [
    {"after":5,"type":"choose","title":"What color was it?","ask":"Scientists found out what the fluffy dinosaur’s tail looked like! What do you think? Spots like a leopard, green like a crocodile, or stripes like a raccoon?","choices":[
      {"art":"raccoon","label":"Raccoon stripes","right":true,"say":"Stripes like a raccoon! Yes! A fluffy, stripy tail. I wish I could see it!"},
      {"art":"leopard","label":"Leopard spots","say":"Spots like a leopard! That would look great. But this tail had another pattern. Guess again!"},
      {"art":"crocodile","label":"Crocodile green","say":"Green like a crocodile! Many dinosaurs in books are green. But this one was not! Guess again!"}
    ]},
    {"after":7,"type":"choose","title":"A dinosaur on the farm","ask":"Dinosaurs are not all gone! One of these farm animals is a living dinosaur. Which one? The pig, the chicken, or the cow?","choices":[
      {"art":"pig","label":"Pig","say":"The pig! Oink! It has hair, not feathers. Who on the farm has feathers?"},
      {"art":"cow","label":"Cow","say":"The cow! It is the biggest one here, but big is not the clue. Think about feathers!"},
      {"art":"chicken","label":"Chicken","right":true,"say":"The chicken! Yes! Cluck, cluck, roar! But why a chicken? Listen!"}
    ]}
  ],
  "tiktaalik-discovery-2004": [
    {"after":2,"type":"choose","title":"Look out!","ask":"The scientists go to an island near the North Pole. They look for fossils, but they must look out for a big animal too! Which one? A lion, a polar bear, or a hippo?","choices":[
      {"art":"lion","label":"A lion","say":"A lion! Lions live in warm places. This one would say, roar, my paws are cold! Try again!"},
      {"art":"polar-bear","label":"A polar bear","right":true,"say":"A polar bear! Yes! It loves the ice and snow. So the scientists were very careful."},
      {"art":"hippopotamus","label":"A hippo","say":"A hippo! Hippos like warm rivers, not icy ones. Who has thick fur for the cold?"}
    ]},
    {"after":5,"type":"choose","title":"What could it do?","ask":"Tiktaalik was a fish with strong bones in its fins, like arms, and a neck too! What could it do with them? Ride a bicycle, push itself up, or fly like a bird?","choices":[
      {"art":"bicycle","label":"Ride a bicycle","say":"Ride a bicycle! A fish on a bike! But nobody had made bikes yet. Try another one!"},
      {"art":"wing","label":"Fly","say":"Fly like a bird! Its fins were strong, but they were not wings. Try another one!"},
      {"art":"flexed-biceps","label":"Push itself up","right":true,"say":"Push itself up! Yes! Like you when you do a push-up. And why would a fish do that?"}
    ]}
  ],
  "svalbard-global-seed-vault": [
    {"after":2,"type":"choose","title":"Hide the seeds","ask":"You have spare seeds from all over the world. They must stay dry, cold and safe for a very long time. Where will you put them? In a bathtub, on a sunny beach, or inside a frozen mountain?","choices":[
      {"art":"snow-capped-mountain","label":"Frozen mountain","right":true,"say":"Inside a frozen mountain! Yes! Cold, dry and safe. Somebody really did that!"},
      {"art":"bathtub","label":"In a bathtub","say":"In a bathtub! Wet seeds may start to grow, and then where will you wash? Try somewhere else!"},
      {"art":"beach-with-umbrella","label":"Sunny beach","say":"On a sunny beach! Nice for you, but too hot for the seeds. Find a colder place!"}
    ]},
    {"after":7,"type":"order","title":"From seed to bread","ask":"The farmer puts a tiny wheat seed in the ground. Now what happens? Tap the story in order: the bread, the little sprout, and the tall wheat.","wrong":"Almost! Something has to happen before that. Think about how a plant grows.","done":"You did it! One tiny seed can turn into food. That is why people keep seeds safe!","choices":[
      {"art":"bread","label":"Bread","place":3,"say":"Bread! The wheat is made into flour, and the flour is baked. Yum!"},
      {"art":"seedling","label":"Little sprout","place":1,"say":"The little sprout! Hello, tiny green leaves!"},
      {"art":"sheaf-of-rice","label":"Tall wheat","place":2,"say":"The tall wheat! It grew and grew, and now it is full of new seeds."}
    ]}
  ],
  "william-harvey-heart-1628": [
    {"after":3,"type":"choose","title":"How much blood?","ask":"Squeeze, squeeze, squeeze! Your heart never stops. How much blood do you think a heart pumps in one hour? One little cup, one bucket, or more than a whole person weighs?","choices":[
      {"art":"teacup-without-handle","label":"One cup","say":"One little cup! Good guess, but the heart pumps that much in just a few seconds. Try something bigger!"},
      {"art":"bucket","label":"One bucket","say":"One bucket! That is a lot, but the heart is even stronger than that. Guess again!"},
      {"art":"person","label":"A whole person","right":true,"say":"More than a whole person! Yes! Strong little heart! Doctor Harvey worked it out with numbers."}
    ]},
    {"after":8,"type":"collect","title":"Make your heart go fast!","ask":"When your body works hard, your heart beats faster. Find the three things that make your heart go thump, thump, thump! Running, sleeping, riding a bike, reading, or playing ball?","done":"You found all three! Next time you run, put your hand on your chest and feel your heart go!","choices":[
      {"art":"person-running","label":"Running","right":true,"say":"Running! Your legs need lots of blood, so your heart speeds up."},
      {"art":"sleeping-face","label":"Sleeping","say":"Sleeping! Shh. Your heart beats nice and slow when you sleep. Find something busy!"},
      {"art":"person-biking","label":"Riding a bike","right":true,"say":"Riding a bike! Push those pedals! Thump, thump, thump!"},
      {"art":"open-book","label":"Reading","say":"Reading! Your body sits still, so your heart can take it easy. Look for something that makes you puff."},
      {"art":"person-bouncing-ball","label":"Playing ball","right":true,"say":"Playing ball! Jump and run! Your heart is pumping fast now."}
    ]}
  ],
  "james-lind-scurvy-1747": [
    {"after":5,"type":"choose","title":"You are the doctor!","ask":"Now you are the doctor! Which one do you think will make the sailors better? Cider, vinegar, seawater, or oranges and lemons?","choices":[
      {"art":"cider","label":"Cider","say":"Cider! Good guess. Those two sailors got a tiny bit better, but they were still sick. Try another one!"},
      {"art":"vinegar","label":"Vinegar","say":"Vinegar! Sour, like a lemon. But those sailors stayed sick. Try another one!"},
      {"art":"seawater","label":"Seawater","say":"Seawater! Yuck, so salty! Those sailors stayed sick. Try another one!"},
      {"art":"citrus","label":"Oranges and lemons","right":true,"say":"Oranges and lemons! Yes! Let’s see what happened to those two sailors."}
    ]},
    {"after":8,"type":"collect","title":"Pack the ship!","ask":"You are going on a long trip at sea. Find the three foods that are full of vitamin C, and pack them on your ship!","done":"Hooray! Your ship is packed. No scurvy for your sailors!","choices":[
      {"art":"biscuit","label":"Dry biscuit","say":"A dry biscuit! It lasts a long time, but it has no vitamin C."},
      {"art":"strawberry","label":"Strawberry","right":true,"say":"A strawberry! Yes, it’s full of vitamin C!"},
      {"art":"meat","label":"Salted meat","say":"Salted meat! Sailors ate lots of it. But it didn’t stop scurvy."},
      {"art":"broccoli","label":"Broccoli","right":true,"say":"Broccoli! Yes! Lots of vitamin C, and it isn’t even a fruit!"},
      {"art":"pepper","label":"Red pepper","right":true,"say":"A red pepper! Yes, it’s full of vitamin C!"}
    ]}
  ],
  "smallpox-jenner-to-1977": [
    {"after":2,"type":"choose","title":"Be the detective!","ask":"Be a detective! When smallpox came, some people did not catch it. Who do you think stayed safe? The bakers, the kings, or the milkmaids with their cows?","choices":[
      {"art":"bread","label":"Bakers","say":"The bakers! They made lovely bread, but bread could not stop smallpox. Who else could it be?"},
      {"art":"cow","label":"Milkmaids","right":true,"say":"The milkmaids! Great detective work! Something about those cows was keeping them safe."},
      {"art":"crown","label":"Kings","say":"The kings! Even a king with a golden crown could catch smallpox. Have another guess!"}
    ]},
    {"after":6,"type":"choose","title":"Stop the sickness!","ask":"Now you are a health worker. One person in a village has smallpox. You want to stop it from spreading. Who needs the vaccine first? The people nearby, people far across the sea, or the cows?","choices":[
      {"art":"houses","label":"People nearby","right":true,"say":"The people nearby! Clever! If everyone close by is safe, the sickness has nowhere to go."},
      {"art":"ship","label":"People far away","say":"People far away! They are safe for now, because the sickness is not near them. Who is in more danger?"},
      {"art":"cow-face","label":"The cows","say":"The cows! Moo! Cows don’t need it. Smallpox only spread between people. Try again!"}
    ]}
  ],
  "laennec-stethoscope-1816": [
    {"after":3,"type":"choose","title":"Help the doctor listen!","ask":"The doctor wants to hear a heart better. Sound went along the wood, from one end to the other! What could he use? A bell, a big hat, or some rolled up paper?","choices":[
      {"art":"bell","label":"A bell","say":"A bell! Ding, ding! That is so loud, he could not hear the heart at all. Try a quiet thing."},
      {"art":"top-hat","label":"A big hat","say":"A big hat! It would slip down over his ears. Then he would hear even less! What else is there?"},
      {"art":"scroll","label":"Rolled up paper","right":true,"say":"Rolled up paper! Yes! One end for the heart, and one end for his ear."}
    ]},
    {"after":7,"type":"collect","title":"Listen inside!","ask":"Now you have a stethoscope! Find the two things inside a chest that a doctor listens to. Is it the foot, the heart, the nose, the lungs, or the socks?","done":"You found the heart and the lungs! You listen just like Doctor Laennec.","choices":[
      {"art":"foot","label":"Foot","say":"The foot! Hee hee, that tickles! Feet are not in your chest. Listen higher up!"},
      {"art":"anatomical-heart","label":"Heart","right":true,"say":"The heart! Thump, thump, thump!"},
      {"art":"nose","label":"Nose","say":"The nose! It can sniff and snore, but it is on your face. Look inside the chest."},
      {"art":"lungs","label":"Lungs","right":true,"say":"The lungs! Breathe in, breathe out. Whoosh!"},
      {"art":"socks","label":"Socks","say":"Socks! Socks don’t make a peep. What moves inside your chest?"}
    ]}
  ],
  "ether-day-1846": [
    {"after":1,"type":"choose","title":"You are the doctor!","ask":"You are the doctor. You want to help people feel no pain in an operation. What would help the most? A funny clown, a very deep sleep, or a teddy bear?","choices":[
      {"art":"clown-face","label":"A funny clown","say":"A funny clown! Laughing feels good, but the operation would still hurt. What else could you try?"},
      {"art":"sleeping-face","label":"A deep sleep","right":true,"say":"A very deep sleep! Yes! But how do you make someone sleep so deeply? Someone had an idea."},
      {"art":"teddy-bear","label":"A teddy bear","say":"A teddy bear! It is nice to hug, but it can’t take the pain away. Pick another one!"}
    ]},
    {"after":5,"type":"choose","title":"Send the good news!","ask":"What great news! Doctors far across the ocean need to hear it. But this was long, long ago. How did the news get there? By telephone, by airplane, or by ship?","choices":[
      {"art":"telephone","label":"Telephone","say":"By telephone! Ring, ring! But nobody had a telephone yet. How else could news travel?"},
      {"art":"airplane","label":"Airplane","say":"By airplane! That would be fast, but there were no airplanes yet. Try an older way!"},
      {"art":"ship","label":"Ship","right":true,"say":"By ship! Yes! Letters and newspapers sailed over the waves for days and days."}
    ]}
  ],
  "semmelweis-handwashing-childbed-fever": [
    {"after":4,"type":"choose","title":"Crack the mystery!","ask":"Here is a big clue. Doctors touched dead bodies, and then they went to help the mothers. So what was carrying the sickness? The doctors’ hands, the food, or the bell?","choices":[
      {"art":"hand-with-fingers-splayed","label":"The hands","right":true,"say":"The doctors’ hands! You cracked it! There was something on them that nobody could see."},
      {"art":"pot-of-food","label":"The food","say":"The food! Good idea, but Doctor Semmelweis checked it. The food was not the problem. Think about the clue again."},
      {"art":"bell","label":"The bell","say":"The bell! Ding dong! He checked that too. A sound can’t carry this sickness. What else?"}
    ]},
    {"after":8,"type":"collect","title":"Time to wash!","ask":"Now you know why we wash our hands! Find the three times to wash. After the toilet, while you sleep, before you eat, when you look at the Moon, or after digging in the dirt?","done":"That’s all three! Doctor Semmelweis would be so happy with your clean hands.","choices":[
      {"art":"toilet","label":"After the toilet","right":true,"say":"After the toilet! Yes, every single time. Scrub, scrub!"},
      {"art":"sleeping-face","label":"While you sleep","say":"While you sleep! Splash! That would be a funny way to wake up. Keep looking!"},
      {"art":"fork-and-knife-with-plate","label":"Before you eat","right":true,"say":"Before you eat! Yes! Then germs don’t get on your food."},
      {"art":"full-moon","label":"Looking at the Moon","say":"Looking at the Moon! It is so far away, it can’t get your hands dirty. Find another time."},
      {"art":"seedling","label":"After digging","right":true,"say":"After digging! Dirt is fun, but germs live in it. Wash them off!"}
    ]}
  ],
  "london-cholera-1854": [
    {"after":3,"type":"map","title":"Be a detective!","ask":"Now you are the detective! Every red dot is a home where someone got sick. The blue pumps are where people get water. Which pump do you think is the bad one?","wrong":"Hmm. There are only a few dots near this pump. Which pump has the most dots around it?","right":"You found it! So many dots, all around one pump. That is just what Doctor Snow saw!"},
    {"after":4,"type":"choose","title":"A puzzle!","ask":"Here is a puzzle. Right next to the bad pump, there was a brewery, a place that makes beer. But the workers there didn’t get sick! Why not? Did they wear warm hats? Did they hold their noses? Or did they drink something else?","choices":[
      {"art":"hat","label":"Warm hats","say":"Warm hats! That’s a funny idea. But a hat can’t stop bad water. Try another one!"},
      {"art":"nose","label":"Held their noses","say":"They held their noses! Most doctors thought bad smells made people sick. But it wasn’t the smell. Try another one!"},
      {"art":"mug","label":"Drank something else","right":true,"say":"They drank something else! Yes! You think like Doctor Snow. Let’s find out what they drank."}
    ]}
  ],
  "florence-nightingale-hospital-reform": [
    {"after":3,"type":"choose","title":"Find the hidden danger!","ask":"The nurses scrubbed and scrubbed, but soldiers were still getting sick. Something bad was hiding! Where do you think it was? In the lamp, in the flowers, or under the floor?","choices":[
      {"art":"diya-lamp","label":"In the lamp","say":"In the lamp! No, the lamp was a good friend. It helped Florence see at night. Where else could it hide?"},
      {"art":"hole","label":"Under the floor","right":true,"say":"Under the floor! Yes! Down in the dark, where nobody was looking."},
      {"art":"tulip","label":"In the flowers","say":"In the flowers! Flowers smell sweet, and this danger smelled awful. Sniff around some more!"}
    ]},
    {"after":7,"type":"collect","title":"Clean up the hospital!","ask":"You run the hospital now! Find the four things that help keep it clean and healthy. Soap, a rat, a broom, fresh air from a window, poo, or clean water?","done":"The hospital is sparkling clean! Florence would be proud of you.","choices":[
      {"art":"soap","label":"Soap","right":true,"say":"Soap! Bubbles, bubbles! Good for hands, floors and sheets."},
      {"art":"rat","label":"A rat","say":"A rat! Out you go, little rat! Rats can bring germs. What else can you find?"},
      {"art":"broom","label":"A broom","right":true,"say":"A broom! Swish, swish! Away goes the dirt."},
      {"art":"window","label":"Fresh air","right":true,"say":"Fresh air! Open the window wide. Ahh!"},
      {"art":"pile-of-poo","label":"Poo","say":"Poo! Yuck! That belongs in the toilet, and far away from here! Keep looking."},
      {"art":"potable-water","label":"Clean water","right":true,"say":"Clean water! Good for drinking and good for washing."}
    ]}
  ],
  "pasteur-swan-neck-flasks": [
    {"after":4,"type":"choose","title":"What will happen?","ask":"The broth is boiled, so its germs are gone. Air can come in, but the neck is long and bendy. Now we wait. Will the broth go cloudy, stay clear, or make a mouse?","choices":[
      {"art":"fog","label":"Go cloudy","say":"Go cloudy! Smart guess, because open soup does go cloudy. But look at that bendy neck. Guess again!"},
      {"art":"mouse","label":"Make a mouse","say":"Make a mouse! Squeak! Long ago, some people really thought mice could come from nothing. But they can’t. Try another!"},
      {"art":"droplet","label":"Stay clear","right":true,"say":"Stay clear! Yes! But if air can get in, why don’t the germs? Let’s see."}
    ]},
    {"after":7,"type":"collect","title":"Keep the germs out!","ask":"You made a yummy lunch. Keep it safe from germs! Find the two things that help. A lunch box with a lid, a fly, a cold ice pack, or dirty shoes?","done":"Your lunch is covered and cold. Well done! The germs will have to go hungry.","choices":[
      {"art":"bento-box","label":"Lunch box","right":true,"say":"A lunch box! Put the lid on, and germs in the air can’t land on your food."},
      {"art":"fly","label":"A fly","say":"A fly! Buzz off, fly! Its feet carry germs. Find something that helps."},
      {"art":"running-shoe","label":"Dirty shoes","say":"Dirty shoes! Pee-yew! Shoes walk in dirt all day. Keep them away from lunch! What else?"},
      {"art":"ice","label":"Ice pack","right":true,"say":"An ice pack! Germs grow slowly when it is cold."}
    ]}
  ],
  "pasteur-rabies-joseph-meister-1885": [
    {"after":4,"type":"choose","title":"How does it work?","ask":"This medicine is a vaccine. How do you think it could help Joseph? Does it teach his body to fight, turn germs into candy, or make the dog say sorry?","choices":[
      {"art":"candy","label":"Makes candy","say":"Turn germs into candy! That would be a funny trick, but no medicine can do that. What else could it do?"},
      {"art":"flexed-biceps","label":"Teaches the body","right":true,"say":"Teach his body to fight! Yes! It is like practice for the body. Joseph was very brave."},
      {"art":"dog-face","label":"Dog says sorry","say":"Make the dog say sorry! That would be nice, but dogs can’t talk, and Joseph still needs help. Guess again!"}
    ]},
    {"after":6,"type":"choose","title":"Where did Joseph work?","ask":"Joseph grew up to be a man. He never forgot who helped him. Where do you think he went to work? At a circus, at a cake shop, or at Pasteur’s own science place?","choices":[
      {"art":"circus-tent","label":"A circus","say":"A circus! Ta da! That would be fun, but he picked a place that was special to him. Try again!"},
      {"art":"cupcake","label":"A cake shop","say":"A cake shop! Mmm, yummy! But Joseph chose somewhere else. Think about who saved him."},
      {"art":"microscope","label":"Pasteur’s place","right":true,"say":"Pasteur’s own science place! Yes! He helped look after the place that had helped him."}
    ]}
  ],
  "ronald-ross-mosquitoes-malaria": [
    {"after":5,"type":"choose","title":"What would you try next?","ask":"Two whole years, and nothing! Poor Doctor Ross. What would you do now? Give up and go home, look at a different kind of mosquito, or look inside an elephant?","choices":[
      {"art":"house","label":"Go home","say":"Go home! He was hot and tired, so that sounds nice. But then the mystery stays a mystery. What else could he do?"},
      {"art":"elephant","label":"An elephant","say":"An elephant! It would never fit under the microscope! Try something much smaller."},
      {"art":"mosquito","label":"Another mosquito","right":true,"say":"A different kind of mosquito! Yes! There are many kinds, so don’t stop yet. Let’s look!"}
    ]},
    {"after":7,"type":"choose","title":"Keep the mosquitoes out!","ask":"Bzzz! It is bedtime, and mosquitoes are hungry at night. How can you keep them away from you? A net like a little tent, a sleepy song, or an open window?","choices":[
      {"art":"tent","label":"A net","right":true,"say":"A net like a little tent! Yes! Air can come in, but mosquitoes can’t."},
      {"art":"musical-notes","label":"A song","say":"A sleepy song! La la la! It is pretty, but mosquitoes will still come and bite. Try another idea."},
      {"art":"window","label":"Open window","say":"An open window! Oh no, in they fly! Bzzz! We want to keep them out. What else?"}
    ]}
  ],
  "discovery-of-insulin-1921-1922": [
    {"after":5,"type":"choose","title":"What can Teddy do now?","ask":"Before, Teddy could hardly walk. Now he is strong! A year later, he wrote a happy letter. What did he say he could do? Lift an elephant, climb a tree, or fly like a bird?","choices":[
      {"art":"elephant","label":"Lift an elephant","say":"Lift an elephant! Wow! Teddy was strong, but nobody is that strong. What could a strong boy really do?"},
      {"art":"deciduous-tree","label":"Climb a tree","right":true,"say":"Climb a tree! Yes! Up, up, up he went!"},
      {"art":"bird","label":"Fly","say":"Fly like a bird! Flap, flap! Teddy had no wings. Pick something a boy can do."}
    ]},
    {"after":6,"type":"choose","title":"Help everyone!","ask":"The people who made insulin could get very rich. What do you think they did? Ask for bags of gold, keep it a secret, or sell their idea for just one dollar each?","choices":[
      {"art":"money-bag","label":"Bags of gold","say":"Bags of gold! They could have asked for lots, but then poor families might not get any. Guess again!"},
      {"art":"locked","label":"Keep it secret","say":"Keep it a secret! Then nobody else could make it, and children needed it. What would be kinder?"},
      {"art":"dollar-banknote","label":"One dollar","right":true,"say":"Just one dollar each! Yes! They wanted insulin to be for everyone who needed it."}
    ]}
  ],
  "nome-serum-run-1925": [
    {"after":3,"type":"choose","title":"You plan the trip!","ask":"So much snow, and the children need the medicine fast! What is your plan? One dog team runs all the way, lots of teams take turns, or everybody waits for summer?","choices":[
      {"art":"paw-prints","label":"Take turns","right":true,"say":"Lots of teams take turns! Great plan! When one team gets tired, a fresh team is ready to go."},
      {"art":"dog","label":"One dog team","say":"One dog team! Brave dogs, but they would get so tired. They would have to stop and rest. Is there a faster way?"},
      {"art":"sun","label":"Wait for summer","say":"Wait for summer! The snow would melt, but the children need help right now. Try another plan!"}
    ]},
    {"after":5,"type":"choose","title":"Find the way!","ask":"Now a big snowstorm is coming. The driver can hardly see! How can the lead dog find the trail? With a map, with his nose, or by asking a snowman?","choices":[
      {"art":"world-map","label":"A map","say":"With a map! Dogs can’t read maps. And the wind would blow it away! What is a dog really good at?"},
      {"art":"snowman","label":"Ask a snowman","say":"Ask a snowman! Hello, which way? Snowmen don’t talk. The dog needs a better helper."},
      {"art":"nose","label":"His nose","right":true,"say":"With his nose! Sniff, sniff! Dogs can smell a trail even when people can’t see it."}
    ]}
  ],
  "penicillin-fleming-and-oxford": [
    {"after":5,"type":"choose","title":"The great mold hunt!","ask":"The scientists need a better mold, one that makes lots of penicillin. People look everywhere for moldy things! Where was one of the best? On an old shoe, on a melon, or on some cheese?","choices":[
      {"art":"mans-shoe","label":"An old shoe","say":"An old shoe! Stinky! Mold can grow on shoes, but that was not the winner. Keep hunting!"},
      {"art":"cheese-wedge","label":"Cheese","say":"Cheese! Mold does like cheese, so that is a clever guess. But the winner was something else."},
      {"art":"melon","label":"A melon","right":true,"say":"A melon! Yes! A fuzzy, yucky, wonderful melon!"}
    ]}
  ],
  "polio-vaccine-salk-1954": [
    {"after":5,"type":"choose","title":"No needle this time!","ask":"The first polio vaccine was a shot. Later, a scientist made one with no needle at all! How did the children get it? On something sweet, in a balloon, or in a bubble bath?","choices":[
      {"art":"candy","label":"Something sweet","right":true,"say":"On something sweet! Yes! No needle, and it tasted nice. Can you guess what it was?"},
      {"art":"balloon","label":"In a balloon","say":"In a balloon! Pop! This vaccine has to get inside your tummy. How could that happen?"},
      {"art":"bathtub","label":"In a bath","say":"In a bubble bath! Splish, splash! But this vaccine has to be swallowed. Yuck, not bath water! Try again."}
    ]}
  ],
  "archimedes-crown-buoyancy": [
    {"after":6,"type":"choose","title":"Measure the crown!","ask":"You are Archimedes! You must find out how big this twisty crown is, and you must not hurt it. What could help you? A ruler, a hot fire, or some water?","choices":[
      {"art":"straight-ruler","label":"A ruler","say":"A ruler! That is great for a box. But this crown has too many twists and leaves. What else could you use?"},
      {"art":"water-wave","label":"Water","right":true,"say":"Water! Yes! But how can water measure a crown? Archimedes found out in a funny place."},
      {"art":"fire","label":"A hot fire","say":"A hot fire! Oh no, the crown would melt, and the king would be cross! Find a gentler way."}
    ]},
    {"after":10,"type":"collect","title":"Float or sink?","ask":"Water pushes up on everything. Some things float, and some still sink. Find the four things that float! A piece of wood, a rock, an apple, a metal key, a dry leaf, or a toy boat?","done":"You found everything that floats! Try some things in your next bath, just like Archimedes.","choices":[
      {"art":"wood","label":"Wood","right":true,"say":"Wood! Bob, bob, bob. Wood floats!"},
      {"art":"rock","label":"A rock","say":"A rock! Plop! It is too heavy for its size, so down it goes. What would stay on top?"},
      {"art":"red-apple","label":"An apple","right":true,"say":"An apple! Yes! It may be a surprise, but apples float. There is air inside them."},
      {"art":"key","label":"A metal key","say":"A metal key! It is small, but it sinks. Don’t drop it in the pond! Try another."},
      {"art":"fallen-leaf","label":"A leaf","right":true,"say":"A leaf! It floats on the water like a tiny boat."},
      {"art":"sailboat","label":"A boat","right":true,"say":"A boat! Yes! Its hollow shape pushes lots of water away, and the water holds it up."}
    ]}
  ],
  "galileo-falling-objects-apollo-15": [
    {"after":5,"type":"choose","title":"Who lands first?","ask":"Ready, steady, drop! Remember, there is no air on the Moon. Which one hits the ground first? The hammer, the feather, or both together?","choices":[
      {"art":"hammer","label":"The hammer","say":"The hammer! It would win here on Earth. But on the Moon, there is no air to slow the feather. Guess again!"},
      {"art":"feather","label":"The feather","say":"The feather! Go, feather, go! It does fall well on the Moon, but it can’t beat the hammer. What else could happen?"},
      {"art":"handshake","label":"Both together","right":true,"say":"Both together! Yes! You think just like Galileo. Let’s watch them land!"}
    ]},
    {"after":7,"type":"collect","title":"Floating down slowly","ask":"Back on Earth, air slows some things down. Find the three things that float down slowly! A leaf, a rock, a feather, a hammer, or a parachute?","done":"You found all three! On the Moon, with no air, even these would drop straight down.","choices":[
      {"art":"fallen-leaf","label":"A leaf","right":true,"say":"A leaf! It swings this way and that way, all the way down."},
      {"art":"rock","label":"A rock","say":"A rock! Thud! It is heavy and small, so the air can hardly slow it. What is light or wide?"},
      {"art":"feather","label":"A feather","right":true,"say":"A feather! So light and soft. The air holds it back."},
      {"art":"hammer","label":"A hammer","say":"A hammer! Bonk! Watch your toes! It falls fast. Look for something floaty."},
      {"art":"parachute","label":"A parachute","right":true,"say":"A parachute! It is so wide that it catches lots of air. A nice, soft landing!"}
    ]}
  ],
  "magdeburg-hemispheres-1650s": [
    {"after":4,"type":"choose","title":"What holds them shut?","ask":"Pull, horses, pull! But the bowls stay shut. There is no air left inside. So what is holding them together? Sticky honey, the air outside, or a big magnet?","choices":[
      {"art":"honey-pot","label":"Sticky honey","say":"Sticky honey! Yum, but honey is not strong enough to beat horses. What else is all around the bowls?"},
      {"art":"wind-face","label":"The air outside","right":true,"say":"The air outside! Yes! You can’t see it, but it is pushing very, very hard."},
      {"art":"magnet","label":"A magnet","say":"A big magnet! Good thinking, magnets do pull. But there was no magnet here. Guess again!"}
    ]},
    {"after":7,"type":"collect","title":"Air at work!","ask":"You can’t see air, but it can push and lift! Find the three things that need air to work. A kite, a book, a sailboat, a rock, or a balloon?","done":"You found all three! Air is strong, even if nobody can see it.","choices":[
      {"art":"kite","label":"A kite","right":true,"say":"A kite! Moving air lifts it up, up, up!"},
      {"art":"closed-book","label":"A book","say":"A book! You can read it with no help from the wind. Look for something that flies or sails."},
      {"art":"sailboat","label":"A sailboat","right":true,"say":"A sailboat! Air pushes the sail, and away it goes!"},
      {"art":"rock","label":"A rock","say":"A rock! It just sits there. It doesn’t need air to be a rock. Keep looking!"},
      {"art":"balloon","label":"A balloon","right":true,"say":"A balloon! Puff, puff! The air inside pushes out and makes it round."}
    ]}
  ],
  "newton-gravity-apple-and-moon": [
    {"after":4,"type":"choose","title":"Super fast cannonball!","ask":"Boom! Now fire the cannonball faster than anyone ever has! Where will it go? Will it sit down on a cloud, turn into a bird, or go all the way around the Earth?","choices":[
      {"art":"globe-showing-europe-africa","label":"Around the Earth","right":true,"say":"All the way around the Earth! Yes! Whoosh! But it is still falling. How can that be?"},
      {"art":"cloud","label":"Sit on a cloud","say":"Sit on a cloud! Clouds look soft, but they are tiny drops of water. The ball would go right through! Guess again."},
      {"art":"bird","label":"Turn into a bird","say":"Turn into a bird! Tweet! Newton would be very surprised. But a ball stays a ball. Try another!"}
    ]},
    {"after":8,"type":"collect","title":"Let go!","ask":"Gravity is pulling! You hold these things up high, and then you let go. Find the three that fall down. An apple, a floaty party balloon, a teddy bear, a bird, or a ball?","done":"Down, down, down! Gravity pulls them all, and it holds the Moon near us too.","choices":[
      {"art":"red-apple","label":"An apple","right":true,"say":"An apple! Down it goes, just like the one Newton saw."},
      {"art":"balloon","label":"Party balloon","say":"A floaty party balloon! Gravity pulls it, but the air pushes it up even more. Bye bye, balloon! What falls?"},
      {"art":"teddy-bear","label":"A teddy bear","right":true,"say":"A teddy bear! Flop! Lucky he is so soft."},
      {"art":"bird","label":"A bird","say":"A bird! Gravity pulls it too, but it flaps its wings and flies away. Try something with no wings."},
      {"art":"soccer-ball","label":"A ball","right":true,"say":"A ball! Down it falls, and then it bounces!"}
    ]}
  ],
  "newton-prism-rainbow": [
    {"after":3,"type":"choose","title":"What comes out?","ask":"Newton has a clever plan. He will send only the red light into another prism. What color do you think will come out? A whole rainbow, just red, or green?","choices":[
      {"art":"rainbow","label":"A rainbow","say":"A whole rainbow! Lots of people would say that. But only red light is going in. What do you think now?"},
      {"art":"green-circle","label":"Green","say":"Green! That would be a magic trick! But there is no green going in. Guess again!"},
      {"art":"red-circle","label":"Just red","right":true,"say":"Just red! Yes! So the glass doesn’t make new colors. Then where does the rainbow come from?"}
    ]},
    {"after":7,"type":"order","title":"Build a rainbow!","ask":"Let’s paint a rainbow! Start at the top with red, and go down. Tap the colors in rainbow order. Here are blue, yellow, red, and green.","wrong":"Not yet! Think of a rainbow in the sky. Red is at the top, and blue is near the bottom.","done":"What a lovely rainbow! And every color was hiding in plain white light.","choices":[
      {"art":"blue-circle","label":"Blue","place":4,"say":"Blue! Cool and deep, like the sea."},
      {"art":"yellow-circle","label":"Yellow","place":2,"say":"Yellow! Bright like a lemon."},
      {"art":"red-circle","label":"Red","place":1,"say":"Red! Right at the top."},
      {"art":"green-circle","label":"Green","place":3,"say":"Green! Like the grass."}
    ]}
  ],
  "franklin-kite-and-lightning-rod": [
    {"after":6,"type":"choose","title":"Save the house!","ask":"Lightning is going to hit a house! Ben wants to lead it somewhere safe. Where should the lightning go? Into the bed, into the ground, or into the bathtub?","choices":[
      {"art":"bed","label":"Into the bed","say":"Into the bed! Yikes! Nobody wants lightning in bed. Send it outside!"},
      {"art":"seedling","label":"Into the ground","right":true,"say":"Into the ground! Yes! Down there, it can’t burn the house. But how can you get it there?"},
      {"art":"bathtub","label":"Into the bath","say":"Into the bathtub! Oh no, that is inside the house, and that is not safe. Where else could it go?"}
    ]},
    {"after":7,"type":"choose","title":"Thunder! Where to?","ask":"Boom! You are outside, and you hear thunder. Where is the safe place to go? Under a tall tree, into the swimming pool, or inside a house?","choices":[
      {"art":"deciduous-tree","label":"Under a tree","say":"Under a tall tree! It keeps some rain off, but lightning often hits tall things. Find a safer place!"},
      {"art":"person-swimming","label":"In the pool","say":"In the pool! No, get out of the water when you hear thunder. Where is it safe and dry?"},
      {"art":"house","label":"Inside a house","right":true,"say":"Inside a house! Yes! When you hear thunder, go indoors. You are a smart scientist!"}
    ]}
  ],
  "priestley-lavoisier-and-oxygen": [
    {"after":5,"type":"choose","title":"The rusty nail","ask":"A shiny iron nail gets old and rusty. Lavoisier weighs it, with all its rust. What do you think he finds? Is it a bit lighter, just the same, or a bit heavier?","choices":[
      {"art":"feather","label":"Lighter","say":"A bit lighter! Good guess. Rust looks weak and crumbly. But none of it is lost. Guess again!"},
      {"art":"rock","label":"Heavier","right":true,"say":"A bit heavier! Yes! So something was added to the nail. What could it be?"},
      {"art":"balance-scale","label":"The same","say":"Just the same! It is still the same nail, so that makes sense. But something has joined it. Try again!"}
    ]},
    {"after":7,"type":"collect","title":"Who needs oxygen?","ask":"Breathe in, breathe out! Find the four who need oxygen to live. A child, a teddy bear, a dog, a fish, a rock, or a bird?","done":"You found all four! People and animals all need oxygen.","choices":[
      {"art":"child","label":"A child","right":true,"say":"A child! Yes, just like you. Take a big breath!"},
      {"art":"teddy-bear","label":"Teddy bear","say":"A teddy bear! He is very good at cuddles, but he doesn’t breathe. Who else?"},
      {"art":"dog","label":"A dog","right":true,"say":"A dog! Pant, pant, pant! Dogs need oxygen too."},
      {"art":"fish","label":"A fish","right":true,"say":"A fish! Yes! There is oxygen in water, and fish take it in with their gills."},
      {"art":"rock","label":"A rock","say":"A rock! Rocks are not alive, so they never need a breath. Look for something alive."},
      {"art":"bird","label":"A bird","right":true,"say":"A bird! It breathes all the time, even way up high."}
    ]}
  ],
  "galvani-frog-legs-volta-battery": [
    {"after":3,"type":"choose","title":"Where did it come from?","ask":"Volta read about the frog. He thought, maybe it is not the frog at all! So where else could the electricity come from? The Moon, the metal, or the pond?","choices":[
      {"art":"full-moon","label":"The Moon","say":"The Moon! It is so far away, and the leg kicked in a lab. What was touching the leg?"},
      {"art":"nut-and-bolt","label":"The metal","right":true,"say":"The metal! Yes! The leg kicked when metal touched it. That was a very good clue."},
      {"art":"droplet","label":"The pond","say":"The pond! Frogs do love ponds, but there was no pond in the lab. Think about when the leg kicked."}
    ]},
    {"after":6,"type":"choose","title":"A battery from the kitchen?","ask":"Volta used metal, and cloth wet with salty water. But sour juice works too! Which of these could help make a little battery? A lemon, a teddy bear, or a book?","choices":[
      {"art":"lemon","label":"A lemon","right":true,"say":"A lemon! Yes! It is full of sour juice. Who knew fruit could do that?"},
      {"art":"teddy-bear","label":"A teddy bear","say":"A teddy bear! He is soft and dry, with no juice in him at all. Try something juicy!"},
      {"art":"closed-book","label":"A book","say":"A book! It is full of ideas, but it is dry. We need something wet and sour. What else?"}
    ]}
  ],
  "michael-faraday-electromagnetic-induction-1831": [
    {"after":4,"type":"choose","title":"Find Faraday’s secret!","ask":"Faraday has a magnet and a coil of wire. He puts them close, but no electricity comes! What should he do with the magnet? Paint it, move it, or let it sleep?","choices":[
      {"art":"artist-palette","label":"Paint it","say":"Paint it! A pretty magnet, but the color doesn’t help. What else could he do?"},
      {"art":"zzz","label":"Let it sleep","say":"Let it sleep! Shh. But when the magnet just lies still, nothing happens. Try something more lively!"},
      {"art":"left-right-arrow","label":"Move it","right":true,"say":"Move it! Yes! That was the secret. Push the magnet in, and watch!"}
    ]},
    {"after":7,"type":"collect","title":"Spin the big wheel!","ask":"Power stations need something strong to keep them spinning. Find the two things that can turn a giant wheel. A sleepy cat, the wind, a teddy bear, or rushing water?","done":"Round and round it goes! Wind and water help light up our homes, thanks to Faraday.","choices":[
      {"art":"cat","label":"A sleepy cat","say":"A sleepy cat! She would curl up and take a nap. We need something that pushes hard!"},
      {"art":"wind-face","label":"The wind","right":true,"say":"The wind! Whoosh! It turns the big blades of a windmill, round and round."},
      {"art":"teddy-bear","label":"A teddy bear","say":"A teddy bear! He can sit on the wheel, but he can’t push it. What is strong and moves?"},
      {"art":"water-wave","label":"Rushing water","right":true,"say":"Rushing water! Splash! Falling water can push a huge wheel."}
    ]}
  ],
  "discovery-of-x-rays-rontgen-1895": [
    {"after":4,"type":"choose","title":"Why call it X?","ask":"These rays were so strange! Röntgen named them with the letter X. Why do you think he did that? X for a kiss, X for a mystery, or X for treasure on a map?","choices":[
      {"art":"kiss-mark","label":"A kiss","say":"X for a kiss! Mwah! People do write that on cards, but he was thinking about science. Guess again!"},
      {"art":"red-question-mark","label":"A mystery","right":true,"say":"X for a mystery! Yes! He did not know what the rays were yet."},
      {"art":"gem-stone","label":"Treasure","say":"X for treasure! Pirates in stories love that one. But Röntgen was not a pirate! Why else?"}
    ]},
    {"after":7,"type":"collect","title":"Spot the shadows!","ask":"X-rays go through soft, thin things. Hard things like metal stop them and make a shadow. Find the three that make a good shadow! A bone, a sock, a key, a newspaper, or a ring?","done":"You found all three! You can read X-rays like a real doctor.","choices":[
      {"art":"bone","label":"A bone","right":true,"say":"A bone! Yes! That is how doctors see if one is broken."},
      {"art":"socks","label":"A sock","say":"A sock! The rays go right through soft cloth. Look for something hard!"},
      {"art":"key","label":"A key","right":true,"say":"A key! It is made of metal, so it makes a dark shadow."},
      {"art":"newspaper","label":"A newspaper","say":"A newspaper! Paper is thin, so the rays zip right through. What is harder than paper?"},
      {"art":"ring","label":"A ring","right":true,"say":"A ring! Yes! Just like the one in the very first picture of a hand."}
    ]}
  ],
  "cai-lun-paper": [
    {"after":2,"type":"choose","title":"Mash it up!","ask":"Cai Lun wants something new to write on. It must be light and cheap. What should he mash up? Rocks, gold coins, or tree bark and old rags?","choices":[
      {"art":"rock","label":"Rocks","say":"Rocks! Oof, they are hard to mash, and even heavier than bamboo. Try another one!"},
      {"art":"coin","label":"Gold coins","say":"Gold coins! So shiny! But gold costs a lot, and he wants something cheap. What else could he use?"},
      {"art":"deciduous-tree","label":"Bark and rags","right":true,"say":"Tree bark and old rags! Yes! They cost very little, and they can turn into soft mush. Let’s watch!"}
    ]},
    {"after":8,"type":"collect","title":"Paper hunt!","ask":"Paper is hiding all around us! Find the four things made of paper. A newspaper, a hammer, a book, a cardboard box, a key, or toilet paper?","done":"You found all the paper! And it all began with a bucket of mush.","choices":[
      {"art":"newspaper","label":"Newspaper","right":true,"say":"Newspaper! Yes! Big, thin sheets of paper, full of news."},
      {"art":"hammer","label":"Hammer","say":"Hammer! A paper hammer would go squish! Hammers need to be hard. Keep looking!"},
      {"art":"closed-book","label":"Book","right":true,"say":"Book! Yes! Lots and lots of paper pages."},
      {"art":"package","label":"Cardboard box","right":true,"say":"Cardboard box! Yes! Cardboard is thick, strong paper."},
      {"art":"key","label":"Key","say":"Key! Keys are made of metal, so they don’t bend in the lock. Keep looking!"},
      {"art":"roll-of-paper","label":"Toilet paper","right":true,"say":"Toilet paper! Yes! Hee hee, that is paper too!"}
    ]}
  ],
  "john-harrison-longitude-clocks": [
    {"after":4,"type":"choose","title":"Tick, tock, splash!","ask":"Many clocks back then had a weight that swings from side to side. Put one on a ship in big waves. What will the clock do? Work just fine, go wrong, or fall asleep?","choices":[
      {"art":"thumbs-up","label":"Work just fine","say":"Work just fine! On land, yes. But this ship is rocking and rolling! Think about that swinging weight."},
      {"art":"face-with-spiral-eyes","label":"Go wrong","right":true,"say":"Go wrong! Yes! The waves mix up the swing, and the clock can’t keep time. Who can fix this?"},
      {"art":"sleeping-face","label":"Fall asleep","say":"Fall asleep! Ha ha! Clocks never get sleepy. Try another one!"}
    ]},
    {"after":6,"type":"choose","title":"The best sea clock","ask":"The first sea clock was big and heavy. Now John Harrison has a new idea! What will he try? A clock as big as a house, a rooster, or a much smaller clock?","choices":[
      {"art":"stopwatch","label":"Smaller clock","right":true,"say":"A much smaller clock! Yes! Small, and it ticks fast. Let’s see it!"},
      {"art":"house","label":"Big as a house","say":"Big as a house! Wow! But where would the sailors sleep? Try another one!"},
      {"art":"rooster","label":"A rooster","say":"A rooster! Cock a doodle doo! He knows when it is morning here, but not what time it is at home. Guess again!"}
    ]}
  ],
  "steam-engine-watt-and-rainhill-trials": [
    {"after":4,"type":"choose","title":"What is hiding inside?","ask":"Be a detective! One machine in the race has no steam at all. Something inside is making it go! Is it a hundred mice, a horse, or a whale?","choices":[
      {"art":"mouse","label":"Hundred mice","say":"A hundred mice! Squeak squeak! What a funny race that would be. But no, not mice. Guess again!"},
      {"art":"horse","label":"A horse","right":true,"say":"A horse! Yes! You found the secret. Now let’s see how it worked."},
      {"art":"whale","label":"A whale","say":"A whale! Splash! A whale is much too big, and it needs the sea. Try another one!"}
    ]},
    {"after":7,"type":"order","title":"Make Rocket go!","ask":"Rocket is full of water. How does it start to move? Tap what happens first, next, and last. The wheels turn, the fire gets hot, or the steam puffs up?","wrong":"Hmm, not yet. Think about it: what makes the water hot?","done":"Choo choo! Fire, steam, wheels. You know how a steam train works!","choices":[
      {"art":"wheel","label":"Wheels turn","place":3,"say":"The wheels turn! The steam pushes, and off we go!"},
      {"art":"fire","label":"Fire gets hot","place":1,"say":"The fire gets hot! It heats the water until it boils."},
      {"art":"dashing-away","label":"Steam puffs","place":2,"say":"Steam puffs up! Boiling water makes lots and lots of steam."}
    ]}
  ],
  "montgolfier-balloon-flights-1783": [
    {"after":3,"type":"choose","title":"Who rides first?","ask":"The giant balloon is ready! Nobody knows if the sky is safe. Who will get the very first ride? The king, a snowman, or some farm animals?","choices":[
      {"art":"crown","label":"The king","say":"The king! He was there, but he stayed on the ground to watch. Who else could go?"},
      {"art":"snowman","label":"A snowman","say":"A snowman! Oh no! There is a fire under the balloon. He would melt! Pick someone else!"},
      {"art":"ewe","label":"Farm animals","right":true,"say":"Farm animals! Yes! Baa! Let’s see which ones got to ride."}
    ]},
    {"after":5,"type":"choose","title":"Sparks in the sky!","ask":"Uh oh! Little sparks from the fire are landing on the balloon. What did the two men bring to put them out? Wet sponges, a guitar, or a fan?","choices":[
      {"art":"sponge","label":"Wet sponges","right":true,"say":"Wet sponges! Yes! Water stops a spark. Good thing they were ready!"},
      {"art":"guitar","label":"A guitar","say":"A guitar! A nice song for the sky, but sparks don’t listen to music. Try another one!"},
      {"art":"folding-hand-fan","label":"A fan","say":"A fan! Careful! Blowing air can make a fire grow bigger. What else could help?"}
    ]}
  ],
  "ice-king-frederic-tudor": [
    {"after":3,"type":"choose","title":"Save the ice!","ask":"You are the captain of the ice ship! It is a long, hot trip. What will you put around the ice? Salt, sawdust, which is tiny bits of wood, or nothing but sunshine?","choices":[
      {"art":"salt","label":"Salt","say":"Salt! Hmm, salt makes ice melt faster. People put it on icy roads! Try another one!"},
      {"art":"wood","label":"Sawdust","right":true,"say":"Sawdust! Yes! Those tiny bits of wood keep the heat away from the ice."},
      {"art":"sun","label":"Sunshine","say":"Sunshine! So bright and warm! Your ice would be a puddle. Try something else!"}
    ]},
    {"after":6,"type":"choose","title":"Open the ship!","ask":"One ship took ice all the way to India. The trip took four months! Now open the door. What is left? Only water, one tiny piece, or a giant heap of ice?","choices":[
      {"art":"droplet","label":"Only water","say":"Only water! That could happen without sawdust. But remember, Tudor knew how to pack it! Guess again!"},
      {"art":"ice","label":"One tiny piece","say":"One tiny piece! Some of it did melt. But there was more than that. Guess again!"},
      {"art":"snow-capped-mountain","label":"Giant heap","right":true,"say":"A giant heap! Yes! Some melted, but oh, so much was left!"}
    ]}
  ],
  "elisha-otis-safety-elevator-1854": [
    {"after":2,"type":"choose","title":"Stop that elevator!","ask":"You are the inventor! If the rope breaks, the elevator must stop right away. What will you add? A parachute, hooks that grab the wall, or a big soft bed at the bottom?","choices":[
      {"art":"parachute","label":"Parachute","say":"A parachute! Good thinking! But there is no room for it to open in there. What else could work?"},
      {"art":"bed","label":"Soft bed","say":"A soft bed! Comfy! But the elevator would still fall all the way down. Can you stop it sooner?"},
      {"art":"hook","label":"Grabbing hooks","right":true,"say":"Hooks that grab the wall! Yes! They hold on tight, so the elevator can’t fall."}
    ]},
    {"after":6,"type":"choose","title":"What comes next?","ask":"Now going up is easy and safe. No more climbing all those stairs! What will builders make next? Very tall buildings, tiny huts, or houses for fish?","choices":[
      {"art":"office-building","label":"Tall buildings","right":true,"say":"Very tall buildings! Yes! Now it is easy to get to the top!"},
      {"art":"hut","label":"Tiny huts","say":"Tiny huts! Cute! But you don’t need an elevator in a tiny hut. Try another one!"},
      {"art":"tropical-fish","label":"Fish houses","say":"Houses for fish! Ha ha! Fish can just swim up. They don’t need elevators! Guess again!"}
    ]}
  ],
  "transatlantic-telegraph-cable-1858-1866": [
    {"after":5,"type":"choose","title":"Lost in the deep!","ask":"Oh no! The new cable broke and sank to the bottom of the sea, very, very deep. How will the sailors get it back? Ask a whale, lower a hook, or swim down?","choices":[
      {"art":"whale","label":"Ask a whale","say":"Ask a whale! Whales are good at diving, but they don’t fetch things for ships. Try another one!"},
      {"art":"hook","label":"Lower a hook","right":true,"say":"Lower a hook! Yes! Let’s go fishing for a cable!"},
      {"art":"diving-mask","label":"Swim down","say":"Swim down! So brave! But it is much too deep for a swimmer. What else could reach it?"}
    ]},
    {"after":7,"type":"order","title":"Race across the ocean!","ask":"You have big news to send across the ocean! Tap the fastest way first, and the slowest way last. A rowing boat, a big ship, or a message in the cable?","wrong":"Ooh, not that one yet. Which one is faster?","done":"Hooray! The cable wins by a mile! Now you know why they never gave up.","choices":[
      {"art":"person-rowing-boat","label":"Rowing boat","place":3,"say":"Rowing boat, last of all! Row, row, row. Your arms would be so tired!"},
      {"art":"passenger-ship","label":"Big ship","place":2,"say":"Big ship, next! It still takes many days to cross."},
      {"art":"high-voltage","label":"Cable message","place":1,"say":"Cable message, first! Zip! It is there in minutes."}
    ]}
  ],
  "brooklyn-bridge-emily-warren-roebling": [
    {"after":6,"type":"choose","title":"Who can help?","ask":"Washington is too sick to go to the bridge. The workers need to know what to do! What is the best plan? His wife Emily learns how, everyone goes home, or the workers just guess?","choices":[
      {"art":"woman","label":"Emily learns","right":true,"say":"Emily learns how! Yes! She is clever and brave. Let’s see what she did!"},
      {"art":"house","label":"Go home","say":"Go home! Then there would be no bridge at all. They didn’t want to give up. Try another one!"},
      {"art":"game-die","label":"Just guess","say":"Just guess! Uh oh! A bridge built by guessing could be wobbly. What else could they do?"}
    ]},
    {"after":10,"type":"choose","title":"Is it strong?","ask":"The bridge is open, but some people are still worried. Is it really strong? Who should walk across to show them? Ten bunnies, a lot of butterflies, or a lot of elephants?","choices":[
      {"art":"rabbit","label":"Ten bunnies","say":"Ten bunnies! Hop hop! But bunnies are so light. Even a little bridge can hold them. Try again!"},
      {"art":"butterfly","label":"Butterflies","say":"Butterflies! So pretty! But they weigh almost nothing, and they would fly. Who is heavier?"},
      {"art":"elephant","label":"Elephants","right":true,"say":"Elephants! Yes! Stomp, stomp, stomp! If it holds them, it can hold you!"}
    ]}
  ],
  "the-telephone-sound-to-wire-1876": [
    {"after":2,"type":"choose","title":"Hum like a bee!","ask":"Let’s find out how a voice works! Put your hand on your throat and hum. Hmmmm! What do you feel? Bubbles, shaking, or freezing cold?","choices":[
      {"art":"bubbles","label":"Bubbles","say":"Bubbles! Those are fun in the bath, but not in your throat. Hum again and feel!"},
      {"art":"shaking-face","label":"Shaking","right":true,"say":"Shaking! Yes! A tiny, buzzy shake. That was the big clue for Mr. Bell!"},
      {"art":"cold-face","label":"Freezing cold","say":"Freezing cold! Brr! No, your throat is nice and warm. Hum again. What is it doing?"}
    ]},
    {"after":6,"type":"order","title":"Ring, ring!","ask":"You are calling your friend! How does your voice get there? Tap first, next, and last. Your friend hears it, you talk, or it zips down the wire?","wrong":"Hmm, not yet. How does every phone call begin?","done":"Hello, hello! You made a phone call, just like Mr. Bell!","choices":[
      {"art":"ear","label":"Friend hears","place":3,"say":"Your friend hears it! Hello! It sounds just like you!"},
      {"art":"high-voltage","label":"Down the wire","place":2,"say":"Down the wire! Your voice is electricity now. Zip!"},
      {"art":"speaking-head","label":"You talk","place":1,"say":"You talk! Your voice makes the air shake."}
    ]}
  ],
  "muybridge-horse-in-motion-1878": [
    {"after":3,"type":"choose","title":"Catch that horse!","ask":"The horse is so fast, and one slow camera only gets a blur. What could the photographer try? Put many cameras in a row, run next to the horse, or paint the horse blue?","choices":[
      {"art":"camera","label":"Many cameras","right":true,"say":"Many cameras in a row! Yes! Each one can catch a tiny bit of the run."},
      {"art":"person-running","label":"Run along","say":"Run next to the horse! Puff, puff! A galloping horse is much too fast for that. Try another one!"},
      {"art":"artist-palette","label":"Paint it blue","say":"Paint it blue! Ha ha! Then you get a blue blur. What else could he try?"}
    ]},
    {"after":5,"type":"choose","title":"What did they see?","ask":"Now be the horse detective! Look at the pictures. What did they show? A horse with wings, one foot always on the ground, or all four feet in the air?","choices":[
      {"art":"wing","label":"Horse with wings","say":"A horse with wings! That would be amazing! But only horses in fairy tales have wings. Guess again!"},
      {"art":"cloud","label":"All feet up","right":true,"say":"All four feet in the air! Good eyes, detective! Let’s look at the picture."},
      {"art":"footprints","label":"One foot down","say":"One foot always on the ground! Good guess. Some people thought so too. But look closer!"}
    ]}
  ],
  "light-bulb-and-war-of-the-currents": [
    {"after":5,"type":"choose","title":"What will glow longest?","ask":"The team wants a thread that glows even longer. What should they try next? Chocolate, soap bubbles, or bamboo, the plant that pandas eat?","choices":[
      {"art":"chocolate-bar","label":"Chocolate","say":"Chocolate! Yum! But chocolate melts when it gets hot. What a mess! Try another one!"},
      {"art":"bubbles","label":"Soap bubbles","say":"Soap bubbles! Pop! They are gone before the light comes on. Try another one!"},
      {"art":"pine-decoration","label":"Bamboo","right":true,"say":"Bamboo! Yes! You can cut it into thin, strong strips. How long will it glow?"}
    ]},
    {"after":6,"type":"choose","title":"Light up the house!","ask":"Hooray, a bulb that lasts! But it can’t glow all by itself. What does the house need now? Candle wax, electricity that comes in wires, or a big window?","choices":[
      {"art":"candle","label":"Candle wax","say":"Candle wax! That is for candles. This new light has no flame. What makes it glow?"},
      {"art":"electric-plug","label":"Electricity","right":true,"say":"Electricity! Yes! It makes the bulb glow. But how will it get to every house?"},
      {"art":"window","label":"Big window","say":"A big window! Lovely in the day. But at night it is dark outside too! Try again!"}
    ]}
  ],
  "eiffel-tower-1889-survival": [
    {"after":2,"type":"choose","title":"Build it up, up, up!","ask":"You are the builder! How do you make a tower so tall? Fit many, many pieces together, blow it up like a balloon, or grow it from a seed?","choices":[
      {"art":"puzzle-piece","label":"Many pieces","right":true,"say":"Many pieces! Yes! Like a giant puzzle. Guess how many pieces they needed!"},
      {"art":"balloon","label":"Blow it up","say":"Blow it up like a balloon! Pfff! But one little poke and it goes pop. Try another one!"},
      {"art":"seedling","label":"Grow it","say":"Grow it from a seed! Trees can grow, but iron can’t. What else could you do?"}
    ]},
    {"after":5,"type":"choose","title":"Save the tower!","ask":"Mr. Eiffel wants to keep his tower. If it can do a good job, it can stay! What job is good for something so tall? Hiding in the clouds, sending radio messages, or keeping fish?","choices":[
      {"art":"cloud","label":"Hide in clouds","say":"Hiding in the clouds! Shh! But hiding is not much help to people. What is a useful job?"},
      {"art":"radio","label":"Radio messages","right":true,"say":"Sending radio messages! Yes! From high up, messages can go far, far away."},
      {"art":"fish","label":"Keep fish","say":"Keeping fish! Oh dear, the tower is full of holes. All the water would run out! Try again!"}
    ]}
  ],
  "marconi-radio-and-titanic": [
    {"after":5,"type":"choose","title":"Up, up, up!","ask":"Marconi is across the ocean now, on a windy hill. He must hold a long wire high in the sky, to catch the signal. What can lift it? An anchor, a goose, or a kite?","choices":[
      {"art":"anchor","label":"An anchor","say":"An anchor! Clunk! Anchors are heavy. They go down, not up. Try another one!"},
      {"art":"goose","label":"A goose","say":"A goose! Honk! Geese fly high, but this one might fly away with your wire! Guess again!"},
      {"art":"kite","label":"A kite","right":true,"say":"A kite! Yes! The wind is strong today. Up it goes!"}
    ]},
    {"after":6,"type":"choose","title":"Ship needs help!","ask":"You are the captain! Your ship is far out at sea, and you need help. There are no wires here. What will you do? Call on the radio, shout, or mail a letter?","choices":[
      {"art":"radio","label":"Use the radio","right":true,"say":"Call on the radio! Yes, captain! Radio needs no wires, and another ship can hear you."},
      {"art":"megaphone","label":"Shout","say":"Shout! Hellooo! But the other ships are too far away to hear. Try something else, captain!"},
      {"art":"envelope","label":"Mail a letter","say":"Mail a letter! Hmm, there is no mailbox in the middle of the sea. What else, captain?"}
    ]}
  ],
  "wright-brothers-first-powered-flights-1903": [
    {"after":1,"type":"choose","title":"Find a flying teacher!","ask":"The brothers want to build a flying machine. How do you stay steady in the air? Who could they watch to find out? Frogs, birds, or fish?","choices":[
      {"art":"frog","label":"Frogs","say":"Frogs! Boing! They jump up high, but then they plop right down. Who stays up in the air?"},
      {"art":"bird","label":"Birds","right":true,"say":"Birds! Yes! Birds are the best teachers. What is their secret?"},
      {"art":"fish","label":"Fish","say":"Fish! They are great at swimming, but the brothers don’t want to get wet! Try another one!"}
    ]},
    {"after":5,"type":"choose","title":"How long will it fly?","ask":"The airplane is ready for its very first flight! How long do you think it stayed in the air? All day long, one hour, or just twelve seconds?","choices":[
      {"art":"sun","label":"All day","say":"All day long! Airplanes can fly for that long now. But this was the very first one! Guess again!"},
      {"art":"mantelpiece-clock","label":"One hour","say":"One hour! Good guess. But the first try was much shorter than that. Guess again!"},
      {"art":"stopwatch","label":"Twelve seconds","right":true,"say":"Twelve seconds! Yes! So short! But it was a real flight, and it was a very big day."}
    ]}
  ],
  "panama-canal-construction": [
    {"after":3,"type":"choose","title":"Jungle detective!","ask":"Something in the jungle was making the workers sick. It is very small, and it says bzzz! What is it? A frog, a mosquito, or a butterfly?","choices":[
      {"art":"frog","label":"A frog","say":"A frog! Ribbit! No, frogs can even help, because they eat bugs. Keep looking, detective!"},
      {"art":"mosquito","label":"A mosquito","right":true,"say":"A mosquito! Yes! You solved it! Some mosquito bites can make people sick."},
      {"art":"butterfly","label":"A butterfly","say":"A butterfly! It is small, but it is quiet, and it only wants a flower. Who says bzzz?"}
    ]},
    {"after":6,"type":"choose","title":"Lift that ship!","ask":"The canal goes up and over the land. So a big, heavy ship has to go up! How will you lift it? With a giant bathtub, a ladder, or a helicopter?","choices":[
      {"art":"bathtub","label":"Giant bathtub","right":true,"say":"A giant bathtub! Yes! Does that sound silly? Let’s see how it works!"},
      {"art":"ladder","label":"A ladder","say":"A ladder! Ha ha! Ships have no hands and no feet. Try another one!"},
      {"art":"helicopter","label":"A helicopter","say":"A helicopter! Good idea, but a big ship is much too heavy for that. What else could lift it?"}
    ]}
  ],
  "ford-model-t-assembly-line": [
    {"after":3,"type":"choose","title":"Run the car factory!","ask":"You are the boss of the factory! How can you build cars much faster? One person does every job, workers never sleep, or the cars roll past the workers?","choices":[
      {"art":"person","label":"One person","say":"One person does every job! That is a lot for one person. It would take so long! Try another one!"},
      {"art":"sleeping-face","label":"Never sleep","say":"Never sleep! Yawn! Tired people work slowly and make mistakes. What else could you try, boss?"},
      {"art":"automobile","label":"Cars roll past","right":true,"say":"The cars roll past! Yes, boss! Nobody has to walk around. Let’s see it go!"}
    ]},
    {"after":6,"type":"choose","title":"Pick the paint!","ask":"For a while, every car from Ford’s factory was the same color! He picked the paint that dried the fastest. Which color do you think it was? Red, black, or blue?","choices":[
      {"art":"red-circle","label":"Red","say":"Red! Bright and pretty! But Ford’s fastest paint was a different color. Guess again!"},
      {"art":"black-circle","label":"Black","right":true,"say":"Black! Yes! It dried fast, so the cars were ready sooner."},
      {"art":"blue-circle","label":"Blue","say":"Blue! Like the sky! But it wasn’t Ford’s fastest paint. Guess again!"}
    ]}
  ],
  "breaking-the-sound-barrier-1947": [
    {"after":3,"type":"choose","title":"Shape a fast plane!","ask":"You are the engineer! Your plane must push through the air very, very fast. What shape will you make it? Pointy like a pencil, round like a ball, or wide like an umbrella?","choices":[
      {"art":"pencil","label":"Like a pencil","right":true,"say":"Pointy like a pencil! Yes! A thin, pointy nose slips through the air."},
      {"art":"soccer-ball","label":"Like a ball","say":"Round like a ball! Balls are good for kicking, but a fat plane is hard to push through the air. Try again!"},
      {"art":"umbrella","label":"Like an umbrella","say":"Wide like an umbrella! Whoosh! It would catch the wind and slow down. Try another shape!"}
    ]},
    {"after":5,"type":"choose","title":"Help the pilot!","ask":"The pilot has a sore side, so he can’t reach the plane’s door to close it. He needs something long and strong. What did his friend give him? A banana, a feather, or a broom handle?","choices":[
      {"art":"banana","label":"A banana","say":"A banana! A good snack! But it would squish if you pushed a door with it. Try another one!"},
      {"art":"feather","label":"A feather","say":"A feather! That tickles! But it bends too easily. What is long and strong?"},
      {"art":"broom","label":"Broom handle","right":true,"say":"A broom handle! Yes! Long and strong. What a clever friend!"}
    ]}
  ],
  "punch-cards-jacquard-and-hollerith": [
    {"after":2,"type":"choose","title":"What do holes do?","ask":"Look at the card on the loom. It is full of little holes! What happens at each hole? Water drips out, a rod pokes through, or a mouse peeks in?","choices":[
      {"art":"droplet","label":"Water drips","say":"Water drips! Oh no, soggy cards! They had to stay dry and stiff. Guess again!"},
      {"art":"sewing-needle","label":"Rod pokes through","right":true,"say":"A rod pokes through! Yes! It is long and thin, a bit like a needle. Now see what it does!"},
      {"art":"mouse-face","label":"Mouse peeks in","say":"A mouse peeks in! Squeak! The holes are too small for a mouse. Try another one!"}
    ]},
    {"after":7,"type":"choose","title":"What came next?","ask":"Cards with holes could tell a machine what to do. Later, another machine used them too! Which one do you think it was? A bicycle, a teapot, or an early computer?","choices":[
      {"art":"bicycle","label":"Bicycle","say":"A bicycle! You tell a bicycle what to do with your hands and feet. Guess again!"},
      {"art":"teapot","label":"Teapot","say":"A teapot! A teapot only needs hot tea. And no holes, please! Try another one!"},
      {"art":"desktop-computer","label":"Early computer","right":true,"say":"An early computer! Yes! The holes told it what to do."}
    ]}
  ],
  "turing-and-enigma-code": [
    {"after":5,"type":"choose","title":"Find the clue!","ask":"Codebreakers need a clue! Some secret messages came every morning, and started the same way. What do you think they were about? The weather, birthday cake, or pizza?","choices":[
      {"art":"sun-behind-rain-cloud","label":"The weather","right":true,"say":"The weather! Yes! There is weather to tell about every single day. What a good clue!"},
      {"art":"birthday-cake","label":"Birthday cake","say":"Birthday cake! Yum! But your birthday comes only once a year. What can you talk about every day?"},
      {"art":"pizza","label":"Pizza","say":"Pizza! Now I am hungry! But these messages were not about lunch. Try another one!"}
    ]},
    {"after":8,"type":"choose","title":"Crack my secret code!","ask":"Now you are the codebreaker! In my code, every word means the opposite. My message says: it is night, and it is cold. What does it really mean? Night and hot, day and cold, or day and hot?","choices":[
      {"art":"crescent-moon","label":"Night and hot","say":"Night and hot! You are close! Hot is right. But what is the opposite of night?"},
      {"art":"sun","label":"Day and hot","right":true,"say":"Day and hot! You cracked the code! What a clever codebreaker you are!"},
      {"art":"snowman","label":"Day and cold","say":"Day and cold! You are close! Day is right. But what is the opposite of cold?"}
    ]}
  ],
  "vacuum-tubes-to-silicon-chip": [
    {"after":3,"type":"choose","title":"What is stuck inside?","ask":"Oh no! A big computer has stopped working. Get your flashlight and look inside. What is stuck in there? A sandwich, a sock, or a moth?","choices":[
      {"art":"sandwich","label":"A sandwich","say":"A sandwich! Someone would be very hungry! But no, not a sandwich. Look again!"},
      {"art":"butterfly","label":"A moth","right":true,"say":"A moth! Yes! You found it! It flew in and got stuck."},
      {"art":"socks","label":"A sock","say":"A sock! Socks do get lost a lot. But this one is not in the computer. Look again!"}
    ]},
    {"after":8,"type":"order","title":"Smaller and smaller!","ask":"Computers got smaller and smaller! Tap the biggest one first, and the smallest one last. A phone, a desk computer, a watch, or a laptop?","wrong":"Almost! Look for one that is bigger.","done":"You did it! Big to tiny, just like the story of computers!","choices":[
      {"art":"mobile-phone","label":"Phone","place":3,"say":"A phone! It fits in a pocket."},
      {"art":"desktop-computer","label":"Desk computer","place":1,"say":"A desk computer! It needs a whole table."},
      {"art":"watch","label":"Smart watch","place":4,"say":"A smart watch! A tiny computer on your arm!"},
      {"art":"laptop","label":"Laptop","place":2,"say":"A laptop! It folds up and goes in a bag."}
    ]}
  ],
  "packet-switching-lo-message-1969": [
    {"after":3,"type":"order","title":"Fix the mixed message!","ask":"You are the computer! Three pieces of a message came in mixed up. Put them in order, so they say: The dog rides a bike to his house. Which piece is first?","wrong":"Hmm, not that piece yet. The dog rides a bike to his house. Listen for what comes next!","done":"The dog rides a bike to his house. Message received! Good work, computer!","choices":[
      {"art":"house","label":"To his house","place":3,"say":"To his house! That is piece three."},
      {"art":"dog","label":"The dog","place":1,"say":"The dog! That is piece one."},
      {"art":"bicycle","label":"Rides a bike","place":2,"say":"Rides a bike! That is piece two."}
    ]},
    {"after":5,"type":"choose","title":"Will it work?","ask":"The student starts to type LOGIN, one letter at a time. Everyone is waiting! What will happen? The whole word gets there, the computer stops, or a pizza pops out?","choices":[
      {"art":"stop-sign","label":"Computer stops","right":true,"say":"The computer stops! Yes! Oh dear! How many letters got there first?"},
      {"art":"thumbs-up","label":"Whole word arrives","say":"The whole word gets there! Everyone hoped so. But the first try had a surprise. Guess again!"},
      {"art":"pizza","label":"Pizza pops out","say":"A pizza pops out! Yum! Computers can’t send pizza down a wire. Try another one!"}
    ]}
  ],
  "a-computer-in-every-home": [
    {"after":3,"type":"choose","title":"They need money!","ask":"The two Steves want to build computers, but they need money to buy the parts. What will they do? Dig for treasure, wish on a star, or sell some of their own things?","choices":[
      {"art":"gem-stone","label":"Dig for treasure","say":"Dig for treasure! Arr! But treasure is very hard to find. Try another one!"},
      {"art":"shooting-star","label":"Wish on star","say":"Wish on a star! Wishes are nice, but stars don’t give out money. What else could they do?"},
      {"art":"minibus","label":"Sell their things","right":true,"say":"Sell their things! Yes! They really wanted to build it. What did they sell?"}
    ]},
    {"after":7,"type":"collect","title":"Where are computers hiding?","ask":"Computers can hide inside lots of things! Find the three things that have a computer inside. A phone, a banana, a laptop, a spoon, or a video game?","done":"You found them all! Computers are hiding all around your home.","choices":[
      {"art":"mobile-phone","label":"Phone","right":true,"say":"A phone! Yes! It is a computer that fits in a pocket."},
      {"art":"banana","label":"Banana","say":"A banana! Ha ha! Only banana inside. Keep looking!"},
      {"art":"laptop","label":"Laptop","right":true,"say":"A laptop! Yes! A computer that folds up like a book."},
      {"art":"spoon","label":"Spoon","say":"A spoon! It is great for soup, but it can’t think. Keep looking!"},
      {"art":"video-game","label":"Video game","right":true,"say":"A video game! Yes! A computer makes the game go."}
    ]}
  ],
  "gps-and-einsteins-clocks": [
    {"after":2,"type":"choose","title":"Listen to the beeps!","ask":"Beep, beep, beep! The satellite is flying closer and closer. How do the beeps sound now? Lower, like a bear, higher, like a mouse, or is it quiet?","choices":[
      {"art":"bear","label":"Low, like bear","say":"Lower, like a bear! Good ears! That came later, when it flew away. What about when it comes closer?"},
      {"art":"mouse","label":"High, like mouse","right":true,"say":"Higher, like a mouse! Yes! Just a little bit higher. That was a big clue!"},
      {"art":"muted-speaker","label":"Quiet","say":"Quiet! Shh! No, the satellite kept on beeping. Listen again!"}
    ]},
    {"after":5,"type":"choose","title":"Pack the satellite!","ask":"GPS satellites help a phone know where it is. To do that, each one carries something very special. What is it? A super good clock, a camera, or a guitar?","choices":[
      {"art":"alarm-clock","label":"Super clock","right":true,"say":"A super good clock! Yes! Time is the big secret. Let’s find out why."},
      {"art":"camera","label":"A camera","say":"A camera! Good guess! Some other satellites do take pictures. But GPS needs something that ticks!"},
      {"art":"guitar","label":"A guitar","say":"A guitar! Space music! But there is nobody up there to play it. Try another one!"}
    ]}
  ],
  "undersea-fiber-optic-cables": [
    {"after":2,"type":"choose","title":"Peek inside the cable!","ask":"Your video is zooming through a cable under the sea! What carries it? Little paper letters, flashes of light, or tiny fish?","choices":[
      {"art":"envelope","label":"Paper letters","say":"Paper letters! That is how mail goes. But a video needs something much faster. Try another one!"},
      {"art":"tropical-fish","label":"Tiny fish","say":"Tiny fish! Blub blub! Fish swim outside the cable, not inside. Guess again!"},
      {"art":"flashlight","label":"Flashes of light","right":true,"say":"Flashes of light! Yes! Nothing is faster than light. Let’s look inside!"}
    ]},
    {"after":5,"type":"choose","title":"Who took a bite?","ask":"Be the sea detective! Somebody has been biting the cables. It has lots of sharp teeth! Who is it? A shark, a jellyfish, or a crab?","choices":[
      {"art":"shark","label":"A shark","right":true,"say":"A shark! Yes! Chomp! You solved it, detective!"},
      {"art":"jellyfish","label":"A jellyfish","say":"A jellyfish! It is soft and wobbly, and it has no teeth like that. Who else could it be?"},
      {"art":"crab","label":"A crab","say":"A crab! Snip snap! A crab pinches with its claws. Who has lots of sharp teeth?"}
    ]}
  ],
  "world-wide-web-1989": [
    {"after":2,"type":"choose","title":"Find a faster way!","ask":"The scientists have so many pages to share! What is a quick way to get from one page to another? Call everyone on the phone, click on a word, or send a bird?","choices":[
      {"art":"telephone","label":"Call everyone","say":"Call everyone! Ring, ring! That would take all day, and then all night. Try another one!"},
      {"art":"computer-mouse","label":"Click a word","right":true,"say":"Click on a word! Yes! Click, and you are there! That was the big idea."},
      {"art":"dove","label":"Send a bird","say":"Send a bird! Flap, flap! Birds did carry notes long ago. But a computer can be faster. Guess again!"}
    ]},
    {"after":4,"type":"choose","title":"What does it say?","ask":"The very first website lived on one computer. Tim put a big sign on that computer. What did it say? Free cookies, do not feed the bear, or do not turn off?","choices":[
      {"art":"cookie","label":"Free cookies","say":"Free cookies! Yum! Then everyone would come. But no, it was not about cookies. Guess again!"},
      {"art":"bear","label":"Don’t feed bear","say":"Do not feed the bear! Grrr! That is a good sign for a zoo. Try another one!"},
      {"art":"electric-plug","label":"Don’t turn off","right":true,"say":"Do not turn off! Yes! If it went off, nobody could see the website!"}
    ]}
  ],
  "how-ai-learns-pretraining-posttraining": [
    {"after":1,"type":"choose","title":"Trick the computer!","ask":"Let’s give a computer a rule to find dogs. The rule says: a dog has four legs, fur, and a tail. Oops! Who else fits that rule? A cat, a duck, or a fish?","choices":[
      {"art":"cat","label":"A cat","right":true,"say":"A cat! Yes! Meow! The computer would say a cat is a dog. Rules can be tricky!"},
      {"art":"duck","label":"A duck","say":"A duck! Count its legs. Just two! And it has feathers, not fur. Who else could it be?"},
      {"art":"fish","label":"A fish","say":"A fish! It has a tail, but no legs at all. Try another one!"}
    ]},
    {"after":4,"type":"choose","title":"Guess the next word!","ask":"Now you play the computer’s game! One word is hidden. Listen: It is snowing, so I put on my warm, fuzzy beep! What is the hidden word? Banana, coat, or ice cream?","choices":[
      {"art":"banana","label":"Banana","say":"Banana! Ha ha! A banana on your head? Computers made silly guesses at first too. Try again!"},
      {"art":"ice-cream","label":"Ice cream","say":"Ice cream! Brr! You eat ice cream, and it is not warm. Which word fits best?"},
      {"art":"coat","label":"Coat","right":true,"say":"Coat! Yes! You knew what fits. You have heard lots and lots of words, and that helps!"}
    ]}
  ],
  "goddard-rocket-cabbage-field-1926": [
    {"after":2,"type":"choose","title":"Make the rocket go!","ask":"Think about that zooming balloon. What do you think pushes a rocket up into the sky? Flapping wings, hot gas rushing out the back, or spinning wheels?","choices":[
      {"art":"wing","label":"Flapping wings","say":"Flapping wings! That works for birds. But a rocket doesn’t flap. Think about the balloon, and try again!"},
      {"art":"dashing-away","label":"Hot gas","right":true,"say":"Hot gas rushing out the back! Yes! Whoosh, just like the balloon!"},
      {"art":"wheel","label":"Spinning wheels","say":"Spinning wheels! Great for a car on a road. But there is no road in the sky! Have another go."}
    ]},
    {"after":4,"type":"choose","title":"What would you do?","ask":"People laughed at Robert’s idea. But he was sure he was right! What did he do next? Did he go to bed and give up, throw tomatoes, or build a rocket to show them?","choices":[
      {"art":"bed","label":"Give up","say":"Give up and go to bed? Oh no, Robert loved his idea too much! What else could he do?"},
      {"art":"tomato","label":"Throw tomatoes","say":"Throw tomatoes! Splat! That’s messy, and it doesn’t show that rockets work. Pick another one!"},
      {"art":"rocket","label":"Build a rocket","right":true,"say":"Build a rocket! Yes! The best way to show an idea works is to try it. Will it fly? Let’s see!"}
    ]}
  ],
  "sputnik-1957": [
    {"after":3,"type":"choose","title":"What are the whiskers for?","ask":"Sputnik had four long antennas, like whiskers. What do you think they were for? Sending radio signals, catching fish, or tickling the stars?","choices":[
      {"art":"satellite-antenna","label":"Radio signals","right":true,"say":"Sending radio signals! Yes! Now people on the ground could hear Sputnik. What did it say? Listen!"},
      {"art":"fishing-pole","label":"Catching fish","say":"Catching fish! They do look like fishing rods. But there are no fish up in space! Guess again."},
      {"art":"feather","label":"Tickling stars","say":"Tickling the stars! Hee hee! The stars are much too far away to tickle. Try another one!"}
    ]},
    {"after":7,"type":"collect","title":"Helpers in the sky","ask":"Satellites fly high above us and help us every day. Can you find three things they help us do? Look for weather, brushing teeth, finding our way, tying shoes, and television.","done":"You found all three! And it all started with one little beeping ball.","choices":[
      {"art":"sun-behind-rain-cloud","label":"Weather","right":true,"say":"Weather! Yes! Satellites look down at the clouds, so we know when rain is coming."},
      {"art":"toothbrush","label":"Brush teeth","say":"Brushing teeth! A satellite can’t reach your teeth. That’s your job! Keep looking."},
      {"art":"world-map","label":"Find our way","right":true,"say":"Finding our way! Yes! Satellites help the map in a car or a phone know where we are."},
      {"art":"running-shoe","label":"Tie shoes","say":"Tying shoes! Satellites have no fingers for that. Look for something else!"},
      {"art":"television","label":"Television","right":true,"say":"Television! Yes! Satellites can send shows all around the world."}
    ]}
  ],
  "first-animals-in-orbit-laika-and-enos": [
    {"after":1,"type":"choose","title":"Who goes first?","ask":"Those early rockets could only carry something small and light. Which animal do you think went to space first? An elephant, a horse, or fruit flies?","choices":[
      {"art":"elephant","label":"Elephant","say":"An elephant! Imagine that trunk in a space helmet! But it is much too big and heavy. Try again!"},
      {"art":"horse","label":"Horse","say":"A horse! Clip, clop! A horse is too big for a little rocket. Think smaller!"},
      {"art":"fly","label":"Fruit flies","right":true,"say":"Fruit flies! Yes! They are so tiny that lots of them can fit. Buzz, buzz, off they go!"}
    ]},
    {"after":5,"type":"choose","title":"A job for a chimp","ask":"Next comes Ham, a clever chimp. Scientists want to know: can you still do a job in space? What job could Ham do? Pull levers, bake a cake, or drive a bus?","choices":[
      {"art":"birthday-cake","label":"Bake a cake","say":"Bake a cake! Yum! But there is no kitchen in his little spaceship. What else could he do?"},
      {"art":"joystick","label":"Pull levers","right":true,"say":"Pull levers! Yes! Ham had practiced hard on the ground. Let’s see how he did up there!"},
      {"art":"bus","label":"Drive a bus","say":"Drive a bus! Beep beep! There are no roads in space. Pick another job!"}
    ]}
  ],
  "yuri-gagarin-vostok-1-1961": [
    {"after":6,"type":"choose","title":"How will Yuri get down?","ask":"Yuri is falling through the sky, high above the ground. What will help him land softly? A parachute, an umbrella, or a ladder?","choices":[
      {"art":"parachute","label":"Parachute","right":true,"say":"A parachute! Yes! It opens up wide, catches the air, and slows you down. Here he comes!"},
      {"art":"umbrella","label":"Umbrella","say":"An umbrella! It’s good for rain. But it is much too small and weak to hold up a man. Try again!"},
      {"art":"ladder","label":"Ladder","say":"A ladder! No ladder in the world is that tall! What else could help him?"}
    ]},
    {"after":8,"type":"order","title":"Fly with Yuri!","ask":"Now you fly the trip! Tap the pictures in order. Lift off, fly around the Earth, glow red hot, and float down by parachute. What comes first?","wrong":"Not yet! Think about Yuri’s trip. He starts on the ground. What happens next?","done":"You did it! All the way around the Earth and safely home!","choices":[
      {"art":"parachute","label":"Float down","place":4,"say":"Float down! Gently, gently, into a field. Hello, farmer!"},
      {"art":"globe-showing-europe-africa","label":"Around the Earth","place":2,"say":"Around the Earth! All the way around in less than two hours."},
      {"art":"rocket","label":"Lift off","place":1,"say":"Lift off! Let’s go!"},
      {"art":"fire","label":"Glow red hot","place":3,"say":"Glow red hot! Rushing back into the air so fast!"}
    ]}
  ],
  "first-spacewalk-alexei-leonov-1965": [
    {"after":4,"type":"choose","title":"Help Alexei get in!","ask":"Alexei’s suit is puffed up like a balloon, and the door is small. What could help him fit? Eating a big lunch, letting a little air out, or putting on a coat?","choices":[
      {"art":"sandwich","label":"Big lunch","say":"Eating a big lunch! Yum, but lunch won’t make his suit any smaller! Try another idea."},
      {"art":"dashing-away","label":"Let air out","right":true,"say":"Letting a little air out! Yes! Then a puffy suit gets softer and smaller. Will it be enough?"},
      {"art":"coat","label":"Wear a coat","say":"Putting on a coat! Then he would be even bigger! He needs to get smaller. Guess again!"}
    ]},
    {"after":6,"type":"choose","title":"Draw in space!","ask":"Alexei loved making pictures. But in space, drops float all around! What is best for drawing up there? Colored pencils, a bucket of paint, or a feather with ink?","choices":[
      {"art":"bucket","label":"Bucket of paint","say":"A bucket of paint! Uh oh! Blobs of paint would float all over the spaceship! What is less messy?"},
      {"art":"feather","label":"Feather and ink","say":"A feather with ink! The drops of ink could float away. Oops! Try another one."},
      {"art":"crayon","label":"Colored pencils","right":true,"say":"Colored pencils! Yes! Nothing to drip, and nothing to spill. Smart packing!"}
    ]}
  ],
  "apollo-8-and-earthrise-1968": [
    {"after":3,"type":"choose","title":"Look out the window!","ask":"You are flying around the Moon. Look! Something beautiful is coming up over the edge! What could it be? A rainbow, a bird, or our own Earth?","choices":[
      {"art":"rainbow","label":"Rainbow","say":"A rainbow! So pretty! But rainbows need rain, and it never rains on the Moon. Look again!"},
      {"art":"globe-showing-americas","label":"The Earth","right":true,"say":"The Earth! Yes! That’s our home, far, far away. Let’s look!"},
      {"art":"bird","label":"Bird","say":"A bird! Birds need air to fly, and there is no air for them out there. What else could it be?"}
    ]},
    {"after":7,"type":"collect","title":"What makes Earth special?","ask":"The Moon is gray and quiet. Earth is full of life! Find three things that Earth has, but the Moon does not. Trees, rocks, fish, holes called craters, and butterflies.","done":"You found all three! Lucky us, living on such a beautiful Earth.","choices":[
      {"art":"rock","label":"Rocks","say":"Rocks! The Moon has rocks too, lots and lots of them. Look for something alive!"},
      {"art":"deciduous-tree","label":"Trees","right":true,"say":"Trees! Yes! Trees need air and water. The Moon has no trees at all."},
      {"art":"tropical-fish","label":"Fish","right":true,"say":"Fish! Yes! Earth has big blue seas for them to swim in."},
      {"art":"hole","label":"Craters","say":"Craters! The Moon is covered in those big round holes. Find something the Moon doesn’t have!"},
      {"art":"butterfly","label":"Butterflies","right":true,"say":"Butterflies! Yes! Flutter, flutter! You will only see those on Earth."}
    ]}
  ],
  "apollo-11-first-moon-landing-1969": [
    {"after":3,"type":"choose","title":"You are the pilot!","ask":"You are flying Eagle down to the Moon. Look out! The ground is full of rocks as big as cars! What do you do? Land on the rocks, close your eyes, or look for a flat place?","choices":[
      {"art":"rock","label":"Land on rocks","say":"Land on the rocks! Bump! Eagle could tip over. Is there a safer way?"},
      {"art":"see-no-evil-monkey","label":"Close your eyes","say":"Close your eyes! It is a bit scary. But a pilot needs to see! Try another one."},
      {"art":"magnifying-glass-tilted-right","label":"Find flat ground","right":true,"say":"Look for a flat place! Yes! Good thinking, pilot. Fly on, but hurry, the fuel is running low!"}
    ]},
    {"after":8,"type":"collect","title":"The footprint mystery","ask":"On Earth, footprints soon go away. Find three things that can rub them out. The Moon has none of them! Wind, a star, rain, a sleeping snail, and sea waves.","done":"You solved it! No wind, no rain, and no waves. So footprints on the Moon can stay and stay!","choices":[
      {"art":"wind-face","label":"Wind","right":true,"say":"Wind! Yes! It blows the sand over your footprints. Whoosh!"},
      {"art":"star","label":"Star","say":"A star! Stars are far, far away. They can’t touch your footprints. Keep looking!"},
      {"art":"cloud-with-rain","label":"Rain","right":true,"say":"Rain! Yes! Plip, plop, it washes footprints away."},
      {"art":"snail","label":"Sleeping snail","say":"A sleeping snail! Shh! It isn’t rubbing out anything. Find something else!"},
      {"art":"water-wave","label":"Sea waves","right":true,"say":"Sea waves! Yes! Splash, and your footprints on the beach are gone!"}
    ]}
  ],
  "apollo-13-1970": [
    {"after":5,"type":"choose","title":"Save the power!","ask":"The little lander has only a little power left. It must last all the way home! What should they do? Watch television, turn things off, or have a disco?","choices":[
      {"art":"television","label":"Watch television","say":"Watch television! That uses up power. They need to save it! What else could they do?"},
      {"art":"mirror-ball","label":"Have a disco","say":"Have a disco! Flashing lights and loud music use lots of power. Maybe when they get home! Try again."},
      {"art":"electric-plug","label":"Turn things off","right":true,"say":"Turn things off! Yes! Then the power lasts longer. But brrr, it’s going to get chilly!"}
    ]},
    {"after":7,"type":"choose","title":"You are the engineer!","ask":"The air filters don’t fit! The astronauts can only use things already in the ship. What could help them fix it? Bricks, a trip to the shop, or a bag, cardboard and tape?","choices":[
      {"art":"package","label":"Bag, cardboard, tape","right":true,"say":"A bag, cardboard and tape! Yes! You can make almost anything with those!"},
      {"art":"brick","label":"Bricks","say":"Bricks! Very strong, but nobody packed heavy bricks in a spaceship! Try something lighter."},
      {"art":"shopping-cart","label":"Go shopping","say":"Go to the shop! If only! There are no shops in space. What might be in the ship already?"}
    ]}
  ],
  "voyager-missions-grand-tour": [
    {"after":5,"type":"choose","title":"A message from Earth","ask":"Maybe one day, far away, someone will find Voyager! What should it carry to tell them about Earth? A birthday cake, a goldfish, or a golden record full of sounds?","choices":[
      {"art":"birthday-cake","label":"Birthday cake","say":"A birthday cake! Kind idea! But the trip is so long, the cake would be old and dry. Try again!"},
      {"art":"dvd","label":"Golden record","right":true,"say":"A golden record! Yes! It can last a very long time. What sounds are on it?"},
      {"art":"fish","label":"Goldfish","say":"A goldfish! Poor fish, who would feed it out there? Let’s choose something else."}
    ]},
    {"after":8,"type":"collect","title":"Make your own record!","ask":"Now you make a golden record! Find three things that make sounds to send into space. Rain, a rock, a singing bird, a snail, and a crying baby.","done":"What a great record! Rain, birds, and a baby are on the real golden record too!","choices":[
      {"art":"cloud-with-rain","label":"Rain","right":true,"say":"Rain! Yes! Pitter, patter, pitter, patter."},
      {"art":"rock","label":"Rock","say":"A rock! Listen. Nothing! A rock just sits there quietly. Find something louder!"},
      {"art":"baby","label":"Crying baby","right":true,"say":"A crying baby! Yes! Waaah! Everyone on Earth starts out like that."},
      {"art":"snail","label":"Snail","say":"A snail! Snails are very, very quiet. We can’t hear it! Pick another one."},
      {"art":"bird","label":"Singing bird","right":true,"say":"A singing bird! Yes! Tweet, tweet! What a pretty song."}
    ]}
  ],
  "hubble-space-telescope-repair-1993": [
    {"after":3,"type":"choose","title":"Fix the blurry telescope!","ask":"Poor Hubble! Its mirror is the wrong shape, so everything looks blurry. What could help it see clearly? Soap, a flashlight, or a pair of glasses?","choices":[
      {"art":"soap","label":"Soap","say":"Soap! Good for dirty things. But the mirror isn’t dirty. It’s the wrong shape! Try another one."},
      {"art":"flashlight","label":"Flashlight","say":"A flashlight! But stars make their own light, and it would still be blurry. What else could help?"},
      {"art":"glasses","label":"Glasses","right":true,"say":"Glasses! Yes! Glasses help blurry eyes, and they can help a blurry telescope too!"}
    ]},
    {"after":6,"type":"choose","title":"What’s in the dark?","ask":"Now Hubble looks at a tiny patch of sky. It looks dark and empty. Hubble looks for ten whole days! What will it find? Nothing at all, lots of galaxies, or a flying cow?","choices":[
      {"art":"black-circle","label":"Nothing","say":"Nothing at all! It did look empty. But some things are just very, very faint. Look longer!"},
      {"art":"milky-way","label":"Lots of galaxies","right":true,"say":"Lots of galaxies! Yes! Each one is a huge family of stars. How many were there?"},
      {"art":"cow","label":"Flying cow","say":"A flying cow! Moooo! That would be a surprise! But cows stay on Earth. Guess again!"}
    ]}
  ],
  "mars-rovers-and-ingenuity-helicopter": [
    {"after":2,"type":"choose","title":"Land the robot!","ask":"Your rover is falling down to the hard, rocky ground of Mars. How can it land without breaking? Inside big bouncy airbags, on a soft bed, or down a ladder?","choices":[
      {"art":"balloon","label":"Bouncy airbags","right":true,"say":"Big bouncy airbags! Yes! Air makes a soft cushion all around the robot. Boing, boing!"},
      {"art":"bed","label":"Soft bed","say":"A soft bed! Cozy! But nobody is on Mars to put a bed in the right place. Try again!"},
      {"art":"ladder","label":"Ladder","say":"Down a ladder! But this rover has wheels, not feet! Is there another way?"}
    ]},
    {"after":6,"type":"choose","title":"A helper in the air","ask":"A rover rolls slowly on the ground. It would love a helper to fly above the rocks! What could fly on Mars? A parrot, a tiny helicopter, or a kite?","choices":[
      {"art":"parrot","label":"Parrot","say":"A parrot! But Mars is too cold, and a parrot couldn’t breathe there. Choose another helper!"},
      {"art":"kite","label":"Kite","say":"A kite! Fun! But who would run along and hold the string? Nobody is there! Try again."},
      {"art":"helicopter","label":"Tiny helicopter","right":true,"say":"A tiny helicopter! Yes! It can go up, look around, and come back down. Let’s meet it!"}
    ]}
  ],
  "rosetta-and-philae-comet-landing-2014": [
    {"after":4,"type":"choose","title":"What happens to Philae?","ask":"A comet is small, so it hardly pulls things down at all. Little Philae floats down and touches the hard ground. What happens next? Does it splash, drive away, or bounce?","choices":[
      {"art":"water-wave","label":"Splash","say":"Splash! A comet has ice, but no sea to fall into. Try another guess!"},
      {"art":"basketball","label":"Bounce","right":true,"say":"Bounce! Yes! Boing! Up it goes again, very, very slowly. Where will it stop?"},
      {"art":"automobile","label":"Drive away","say":"Drive away! Vroom! But Philae has legs, not wheels. What else could happen?"}
    ]},
    {"after":6,"type":"choose","title":"Philae in the shade","ask":"Philae needs sunshine to fill up its battery. But it is stuck in the shadow! What do you think will happen? Will it get a sunburn, grow leaves, or run out of power?","choices":[
      {"art":"low-battery","label":"Run out of power","right":true,"say":"Run out of power! Yes, you worked it out. No sunshine, no more power. Time for a long sleep."},
      {"art":"hot-face","label":"Get a sunburn","say":"Get a sunburn! In the shade? It is very cold and dark there. Guess again!"},
      {"art":"seedling","label":"Grow leaves","say":"Grow leaves! That’s what plants do, and plants need sunshine too! Philae is a robot. Try again."}
    ]}
  ],
  "rockets-that-land-booster-recovery": [
    {"after":5,"type":"choose","title":"Where can it land?","ask":"This rocket is far out over the ocean. It doesn’t have enough fuel to fly all the way back. Where could it land? On a cloud, on a whale, or on a big flat ship?","choices":[
      {"art":"cloud","label":"Cloud","say":"On a cloud! It looks soft, but a cloud is just tiny drops of water. The rocket would fall through! Try again."},
      {"art":"spouting-whale","label":"Whale","say":"On a whale! The whale would not like that at all! Let’s find another place."},
      {"art":"ship","label":"Flat ship","right":true,"say":"On a big flat ship! Yes! Then the ship can carry the rocket home. Steady, steady!"}
    ]}
  ],
  "james-webb-space-telescope-unfolding": [
    {"after":2,"type":"choose","title":"Make it fit!","ask":"The mirror is too big for the rocket! But we need the whole mirror. What would you do? Chop it with a saw, fold it up like a fan, or use a magic wand?","choices":[
      {"art":"folding-hand-fan","label":"Fold it up","right":true,"say":"Fold it up! Yes! Small for the trip, and big again in space. So clever!"},
      {"art":"carpentry-saw","label":"Chop it","say":"Chop it with a saw! Oh no, then the mirror is broken! Can you find a gentler way?"},
      {"art":"magic-wand","label":"Magic wand","say":"A magic wand! Abracadabra! That only works in fairy tales. Engineers need a real trick. Try again!"}
    ]},
    {"after":8,"type":"collect","title":"What else folds up?","ask":"The telescope folded up small, then opened up big. Find three more things that can do that! An umbrella, a rock, a map, a spoon, and a tent.","done":"You found all three! They fold up small and open up big, just like the telescope.","choices":[
      {"art":"umbrella","label":"Umbrella","right":true,"say":"An umbrella! Yes! Closed it is thin. Open, pop, it is big!"},
      {"art":"rock","label":"Rock","say":"A rock! Try to fold a rock. Nope, too hard! Look for something else."},
      {"art":"world-map","label":"Map","right":true,"say":"A map! Yes! Fold it up, and a big map fits in your pocket."},
      {"art":"spoon","label":"Spoon","say":"A spoon! A spoon stays the same size all day. Keep looking!"},
      {"art":"tent","label":"Tent","right":true,"say":"A tent! Yes! It goes in a small bag, then opens up big enough to sleep in."}
    ]}
  ],
  "vikings-in-america-lanse-aux-meadows": [
    {"after":1,"type":"choose","title":"Name the new land!","ask":"Erik the Viking found a cold, icy land. He wants people to come and live there. What should he call it? Freezing Land, Stinky Land, or Green Land?","choices":[
      {"art":"cold-face","label":"Freezing Land","say":"Freezing Land! Brr! That sounds so cold. People might stay at home. Try another name!"},
      {"art":"skunk","label":"Stinky Land","say":"Stinky Land! Pee-yew! Who would want to live there? Pick a nicer name!"},
      {"art":"seedling","label":"Green Land","right":true,"say":"Green Land! Yes! That sounds so nice. Let’s hear about Erik and his clever name."}
    ]},
    {"after":8,"type":"choose","title":"Wood detective","ask":"The explorers found old wood, cut by Vikings. You are the detective! How can wood tell you how long ago it was? Smell it, count its rings, or ask a beaver?","choices":[
      {"art":"nose","label":"Smell it","say":"Smell it! Sniff, sniff. It smells old, but how old? Your nose can’t tell. Try another clue!"},
      {"art":"wood","label":"Count its rings","right":true,"say":"Count its rings! Yes! A tree grows a new ring every year. And one ring had a special secret!"},
      {"art":"beaver","label":"Ask a beaver","say":"Ask a beaver! Beavers know how to chew wood, but they can’t tell us its age. What else could you do?"}
    ]}
  ],
  "ibn-battuta-thirty-year-journeys": [
    {"after":2,"type":"choose","title":"Don’t fall off!","ask":"On the way, Ibn Battuta got sick and weak. He could fall off his saddle! How did he stay on? With sticky honey, by tying himself on, or with a big magnet?","choices":[
      {"art":"honey-pot","label":"Sticky honey","say":"Sticky honey! What a mess! And the flies would love it. Think of another way!"},
      {"art":"knot","label":"Tie himself on","right":true,"say":"Tie himself on! Yes! You think like a real traveler. Let’s hear about it."},
      {"art":"magnet","label":"Big magnet","say":"A big magnet! Magnets pull on iron, not on people. Have another go!"}
    ]},
    {"after":12,"type":"collect","title":"Long, long ago travel","ask":"Ibn Battuta traveled long before there were engines. Which three could he ride? Look at the train, the camel, the airplane, the sailing ship, the donkey, and the car. Find all three!","done":"You found all three! No engines at all, and still he went so far. What a traveler!","choices":[
      {"art":"locomotive","label":"Train","say":"A train! A train needs an engine. Nobody had trains yet. Look for something else!"},
      {"art":"camel","label":"Camel","right":true,"say":"A camel! Yes! Camels are great at walking across hot, dry deserts."},
      {"art":"airplane","label":"Airplane","say":"An airplane! That would be fast, but nobody had made one yet. Keep looking!"},
      {"art":"sailboat","label":"Sailing ship","right":true,"say":"A sailing ship! Yes! The wind pushes the sails, so it needs no engine."},
      {"art":"donkey","label":"Donkey","right":true,"say":"A donkey! Yes! A donkey just needs food, water, and a rest."},
      {"art":"automobile","label":"Car","say":"A car! Beep beep! Cars came hundreds of years later. Pick another one!"}
    ]}
  ],
  "zheng-he-treasure-fleets-1400s": [
    {"after":6,"type":"choose","title":"What is that animal?","ask":"People in China had never seen a giraffe. So tall! So spotty! What did some people think it was? A magic animal, a horse on a ladder, or a robot?","choices":[
      {"art":"unicorn","label":"Magic animal","right":true,"say":"A magic animal! Yes! They knew old stories about one. Let’s hear more."},
      {"art":"ladder","label":"Horse on ladder","say":"A horse on a ladder! Ha ha! That horse would get very wobbly. Guess again!"},
      {"art":"robot","label":"Robot","say":"A robot! Beep boop! Nobody knew about robots back then. What else could it be?"}
    ]},
    {"after":8,"type":"collect","title":"A giraffe on board!","ask":"Captain, a giraffe is coming on your ship! What does it need on the long trip? Find two things. There is a hamburger, water, roller skates, tree leaves, and a hat.","done":"Well done, Captain! Food and water for your tall, tall friend. Your giraffe is ready to sail!","choices":[
      {"art":"hamburger","label":"Hamburger","say":"A hamburger! No thank you, says the giraffe. Giraffes eat plants, not meat. What else is there?"},
      {"art":"bucket","label":"Water","right":true,"say":"Water! Yes! You can’t drink salty sea water, and a giraffe can’t either."},
      {"art":"roller-skate","label":"Roller skates","say":"Roller skates! On a rocking ship? Whoops! Your giraffe would slide all over. Find something better!"},
      {"art":"deciduous-tree","label":"Tree leaves","right":true,"say":"Tree leaves! Yes! Giraffes love to munch leaves from the tops of trees."},
      {"art":"top-hat","label":"Hat","say":"A hat! Very fancy! But a giraffe doesn’t need one. Keep looking!"}
    ]}
  ],
  "columbus-size-of-the-world-1492": [
    {"after":7,"type":"choose","title":"Look out, sailor!","ask":"You are the lookout on the ship. You want to find land! Which one is a clue that land is near? A whale, a star, or a fresh green branch in the water?","choices":[
      {"art":"spouting-whale","label":"Whale","say":"A whale! Hello, whale! But whales swim far out at sea, so that doesn’t tell us. Look again!"},
      {"art":"star","label":"Star","say":"A star! So pretty! But you can see stars from anywhere on the sea. Look for another clue!"},
      {"art":"herb","label":"Green branch","right":true,"say":"A green branch! Yes! Branches come from trees, and trees grow on land. Keep looking, sailor!"}
    ]}
  ],
  "magellan-voyage-1519": [
    {"after":5,"type":"choose","title":"Name the ocean!","ask":"The ships come out into a huge new ocean. The water is calm and quiet. What name would you give it? The Angry Ocean, the Peaceful Ocean, or the Tiny Ocean?","choices":[
      {"art":"angry-face","label":"Angry Ocean","say":"The Angry Ocean! Grrr! That is good for big, stormy waves. But this water is calm. Try another name!"},
      {"art":"dove","label":"Peaceful Ocean","right":true,"say":"The Peaceful Ocean! Yes! Calm and quiet. Let’s hear what Magellan called it."},
      {"art":"ant","label":"Tiny Ocean","say":"The Tiny Ocean! Ha ha! Tiny like an ant? But this ocean is huge. Try another name!"}
    ]},
    {"after":12,"type":"collect","title":"Pack food for sailors!","ask":"Many of Magellan’s sailors got sick, with no fresh fruit or vegetables. Help the next ship! Find three fresh foods. There are candy, lemons, a boot, cabbage, cookies, and strawberries.","done":"Hooray! Fruit and vegetables for everyone. Your sailors will be strong and well!","choices":[
      {"art":"candy","label":"Candy","say":"Candy! Sweet, but it can’t do the job of fruit and vegetables. Find something fresh!"},
      {"art":"lemon","label":"Lemons","right":true,"say":"Lemons! Yes! Sour and fresh, and very good for sailors."},
      {"art":"hiking-boot","label":"Boot","say":"A boot! Oh no, not leather again! Those poor sailors. Pick something yummy and fresh!"},
      {"art":"leafy-green","label":"Cabbage","right":true,"say":"Cabbage! Yes! Crunchy green leaves help keep sailors well."},
      {"art":"cookie","label":"Cookies","say":"Cookies! Crunch, crunch! Nice for a treat, but not a fruit or a vegetable. Keep looking!"},
      {"art":"strawberry","label":"Strawberries","right":true,"say":"Strawberries! Yes! Juicy, fresh fruit. The sailors will cheer!"}
    ]}
  ],
  "captain-cook-transit-of-venus-and-tupaia": [
    {"after":6,"type":"choose","title":"How can he talk?","ask":"The ship came to New Zealand, far from Tupaia’s home. But Tupaia could talk with the people there! How? Did a parrot help, were their words alike, or did he use a phone?","choices":[
      {"art":"parrot","label":"Parrot helped","say":"A parrot helped! Squawk! Parrots can copy words, but they can’t explain them. What else could it be?"},
      {"art":"speech-balloon","label":"Words were alike","right":true,"say":"Their words were alike! Yes! Well done. Let’s hear about the people he met."},
      {"art":"telephone","label":"Used a phone","say":"Used a phone! Ring, ring! Nobody had phones back then. Have another think!"}
    ]}
  ],
  "lewis-and-clark-and-sacagawea": [
    {"after":4,"type":"choose","title":"A very small helper","ask":"The baby went on the trip too. He was a big help! How? Did he read the map, show that the group was friendly, or row the boat?","choices":[
      {"art":"world-map","label":"Read the map","say":"Read the map! Ha ha! Babies like to chew maps, not read them. Guess again!"},
      {"art":"person-rowing-boat","label":"Row the boat","say":"Row the boat! Those little arms are too small for that. How else could a baby help?"},
      {"art":"waving-hand","label":"Show they’re friendly","right":true,"say":"Show they’re friendly! Yes! Who would bring a baby to a fight? Let’s hear more."}
    ]},
    {"after":6,"type":"choose","title":"A waterfall! Now what?","ask":"Uh oh! A giant waterfall blocks the river. You are the captain. What will you do with the boats? Carry them around, row up the waterfall, or fly them with a balloon?","choices":[
      {"art":"footprints","label":"Carry them around","right":true,"say":"Carry them around! Yes! Hard work, but it’s the best way. Guess how long it took!"},
      {"art":"up-arrow","label":"Row up it","say":"Row up it! Splash! The water crashes down too hard. The boats would tip over. Try another plan!"},
      {"art":"balloon","label":"Use a balloon","say":"Use a balloon! Fun idea! But a boat is much too heavy, and they had no balloon. Try another plan!"}
    ]}
  ],
  "search-for-franklin-expedition-erebus-terror": [
    {"after":6,"type":"choose","title":"Find the lost ships!","ask":"Where did the ships go? You are the detective! What will help you most? Ask a snowman, wait for a phone call, or listen to people who live near the ice?","choices":[
      {"art":"snowman","label":"Ask a snowman","say":"Ask a snowman! He has a nice smile, but he never says a word. Who else could help?"},
      {"art":"speaking-head","label":"Listen to people","right":true,"say":"Listen to people! Yes! People who live there know the place best. Let’s hear what the Inuit people knew."},
      {"art":"telephone","label":"Wait by phone","say":"Wait by the phone! Hmm, lost ships can’t call you. A detective looks for clues. Try again!"}
    ]}
  ],
  "nellie-bly-72-day-race-1889": [
    {"after":2,"type":"choose","title":"Pack for a race!","ask":"Nellie must go around the world, very fast! She will change from ship to train, again and again. What should she take? One small bag, a pile of big bags, or her bed?","choices":[
      {"art":"handbag","label":"One small bag","right":true,"say":"One small bag! Yes! It’s light and easy to carry. Now she can zoom! Off she goes!"},
      {"art":"luggage","label":"Big bags","say":"A pile of big bags! Oof! So heavy! Nellie could miss her train. Try something lighter!"},
      {"art":"bed","label":"Her bed","say":"Her bed! Very cozy! But try running for a train with a bed on your back. Pick again!"}
    ]},
    {"after":8,"type":"order","title":"Slow to fast!","ask":"Nellie loved to go fast! Can you put these in order? Start with the slowest, and end with the fastest. There is a train, a turtle, an airplane, and a bicycle.","wrong":"Almost! Which one is the slowest of the ones that are left?","done":"Zoom! You did it, from slow to super fast! Nellie would love to race you.","choices":[
      {"art":"locomotive","label":"Train","place":3,"say":"The train! Choo choo! That’s how Nellie rushed home."},
      {"art":"turtle","label":"Turtle","place":1,"say":"The turtle! Step, step, step. So slow!"},
      {"art":"airplane","label":"Airplane","place":4,"say":"The airplane! Whoosh! The fastest of them all."},
      {"art":"bicycle","label":"Bicycle","place":2,"say":"The bicycle! Faster than a turtle. Ding ding!"}
    ]}
  ],
  "race-to-the-south-pole-amundsen-scott": [
    {"after":3,"type":"choose","title":"Race across the snow!","ask":"You are in the race! There is deep snow all around you. What will help you go fast? A bicycle, roller skates, or skis?","choices":[
      {"art":"bicycle","label":"Bicycle","say":"A bicycle! In deep snow, the thin wheels sink and get stuck. Try something else!"},
      {"art":"roller-skate","label":"Roller skates","say":"Roller skates! Little wheels can’t roll in snow. Plop! What else could you use?"},
      {"art":"skis","label":"Skis","right":true,"say":"Skis! Yes! Long skis slide on top of the snow. Swish! Let’s see who else helped the team."}
    ]},
    {"after":10,"type":"collect","title":"Pack for the Pole!","ask":"You are going to visit the scientists at the South Pole! Find three things to keep you warm. There are a coat, a swimsuit, a scarf, a beach umbrella, gloves, and sandals.","done":"All packed! You are warm from top to toe. The South Pole is ready for you!","choices":[
      {"art":"coat","label":"Coat","right":true,"say":"A coat! Yes! A big, thick coat keeps out the icy wind."},
      {"art":"bikini","label":"Swimsuit","say":"A swimsuit! Brrr! There is only ice, and no warm beach. Look for something cozy!"},
      {"art":"scarf","label":"Scarf","right":true,"say":"A scarf! Yes! Wrap it around and around. So warm!"},
      {"art":"beach-with-umbrella","label":"Beach umbrella","say":"A beach umbrella! The wind would blow it away. Whoosh! Find something warm to wear!"},
      {"art":"thong-sandal","label":"Sandals","say":"Sandals! Oh, your poor cold toes! Find something warmer!"},
      {"art":"gloves","label":"Gloves","right":true,"say":"Gloves! Yes! Now all your fingers are nice and warm."}
    ]}
  ],
  "everest-1953-hillary-and-tenzing": [
    {"after":3,"type":"choose","title":"Cross the giant crack!","ask":"Stop! There is a giant crack in the ice, wide and deep. How can the climbers get across? On a ladder, on a skateboard, or on a big bird?","choices":[
      {"art":"skateboard","label":"Skateboard","say":"A skateboard! Oh no, it would roll right into the crack! Find a safer way!"},
      {"art":"ladder","label":"Ladder","right":true,"say":"A ladder! Yes! Lay it down flat, and it’s a bridge. Step by step, very slowly!"},
      {"art":"eagle","label":"Big bird","say":"A big bird! What a ride! But a bird can’t carry a grown climber. Think again!"}
    ]},
    {"after":7,"type":"choose","title":"A kind idea","ask":"The Sherpa people had helped the climbers. Later, Hillary wanted to help them too. What did he help to build? A castle for himself, a giant snowman, or schools?","choices":[
      {"art":"castle","label":"His own castle","say":"His own castle! Very grand! But that only helps one person. What would help lots of families?"},
      {"art":"snowman","label":"Giant snowman","say":"A giant snowman! Fun! But it would melt one day. Find something that helps for years and years!"},
      {"art":"school","label":"Schools","right":true,"say":"Schools! Yes! Now more children could learn. And he helped with one more thing. Listen!"}
    ]}
  ],
  "deepest-place-in-the-ocean-trieste-1960": [
    {"after":2,"type":"choose","title":"Dive to the bottom!","ask":"The deep water pushes so hard! What should the men sit in, so they don’t get squashed? A cardboard box, a tent, or a thick steel ball?","choices":[
      {"art":"package","label":"Cardboard box","say":"A cardboard box! It would get all soggy, and then squash flat. Pick something stronger!"},
      {"art":"black-circle","label":"Steel ball","right":true,"say":"A steel ball! Yes! Steel is strong, and a round shape is hard to squash. Climb in!"},
      {"art":"tent","label":"Tent","say":"A tent! Fun for camping, but water would rush right in. Try something stronger!"}
    ]},
    {"after":7,"type":"choose","title":"Who lives down there?","ask":"The very bottom of the sea is dark and cold. Could anyone live there? Who do you think it is? A tiny shrimpy creature, a parrot, or a cow?","choices":[
      {"art":"shrimp","label":"Shrimpy creature","right":true,"say":"A tiny shrimpy creature! Yes! It can live in the dark, with no sunshine at all. Amazing!"},
      {"art":"parrot","label":"Parrot","say":"A parrot! Parrots need air to breathe and trees to sit in. Who else could it be?"},
      {"art":"cow","label":"Cow","say":"A cow! Moo! Or is it blub blub? There is no grass down there. Guess again!"}
    ]}
  ],
  "polynesian-navigators-and-hokulea": [
    {"after":4,"type":"choose","title":"Which way is land?","ask":"You are in the canoe, with no map! It’s evening. You need to find land. Who should you follow? A whale, a jellyfish, or birds going home to their nests?","choices":[
      {"art":"whale","label":"Whale","say":"A whale! It lives in the sea, so it could swim far away from land. Who else could you follow?"},
      {"art":"jellyfish","label":"Jellyfish","say":"A jellyfish! It just floats where the water takes it. It doesn’t know the way! Try another one!"},
      {"art":"bird","label":"Birds","right":true,"say":"The birds! Yes! Their nests are on land, so they can show you the way. What else can help?"}
    ]},
    {"after":8,"type":"collect","title":"Pack the big canoe!","ask":"Long ago, families sailed off to live on new islands. They had to bring their own food to grow! Find three. There are coconuts, a television, bananas, a car, and chickens.","done":"Your canoe is ready! Plants to grow, and chickens for eggs. Now find your new island!","choices":[
      {"art":"coconut","label":"Coconuts","right":true,"say":"Coconuts! Yes! Plant one, and a tall palm tree can grow."},
      {"art":"television","label":"Television","say":"A television! You can’t eat that, and nobody had one yet. Look for food!"},
      {"art":"banana","label":"Bananas","right":true,"say":"Bananas! Yes! Bring baby banana plants, and soon you can pick your own."},
      {"art":"automobile","label":"Car","say":"A car! The canoe would go glug, glug, glug! Pick something smaller that you can eat!"},
      {"art":"chicken","label":"Chickens","right":true,"say":"Chickens! Yes! Cluck cluck! They lay eggs, and then there are baby chicks."}
    ]}
  ],
  "eruption-of-vesuvius-ad-79-pliny": [
    {"after":7,"type":"choose","title":"Who is at the door?","ask":"By one door, diggers found a picture of an animal. The words say: Beware! That means, watch out! Which animal was it? A butterfly, a dog, or a snail?","choices":[
      {"art":"butterfly","label":"Butterfly","say":"A butterfly! Flap, flap! It’s pretty, but not scary at all. Who would guard a house?"},
      {"art":"snail","label":"Snail","say":"A snail! Watch out, here it comes, very slowly! Ha ha! Guess another animal!"},
      {"art":"dog","label":"Dog","right":true,"say":"A dog! Woof woof! Yes! Lots of people have a sign like that today too."}
    ]},
    {"after":8,"type":"collect","title":"Dig like a detective!","ask":"Now you dig in the old Roman town! Which three things could you find from Roman times? There are a coin, a phone, a clay jar, a bicycle, a loaf of bread, and a television.","done":"Great digging! Money, a jar, and bread. Now you know a little about how Romans lived!","choices":[
      {"art":"coin","label":"Coin","right":true,"say":"A coin! Yes! Romans used coins in their shops, just like we do."},
      {"art":"mobile-phone","label":"Phone","say":"A phone! Did a digger drop it? Romans didn’t have phones. Keep digging!"},
      {"art":"amphora","label":"Clay jar","right":true,"say":"A clay jar! Yes! Romans kept oil and wine in jars like this."},
      {"art":"bicycle","label":"Bicycle","say":"A bicycle! Romans walked, or rode horses and carts. No bicycles yet! Dig somewhere else!"},
      {"art":"bread","label":"Bread","right":true,"say":"Bread! Yes! It was still in the oven. But it’s much too old to eat!"},
      {"art":"television","label":"Television","say":"A television! Romans had no TV. They went to the theater to see a show. Keep digging!"}
    ]}
  ],
  "sinking-and-recovery-of-the-vasa": [
    {"after":5,"type":"ship","title":"Can you fix the ship?","ask":"Can you make a ship that stays up? Put heavy stones at the bottom, or take cannons off the top. Then blow the wind!","wrong":"Whoosh! Over it goes, just like the Vasa! Try more stones down low, or fewer cannons up high.","right":"Hooray! It leans, but it stays up! Heavy things down low keep a ship steady."}
  ],
  "great-fire-of-london-1666": [
    {"after":3,"type":"choose","title":"What did Samuel bury?","ask":"The fire is coming closer. A man named Samuel digs a hole in his garden. He wants to keep something safe in it! What is it? His horse, his cheese, or his bed?","choices":[
      {"art":"horse","label":"Horse","say":"His horse! Neigh! No need to bury a horse. It can walk away! Guess again!"},
      {"art":"cheese-wedge","label":"Cheese","right":true,"say":"His cheese! Yes, really! It was a very special cheese, and he wanted to save it."},
      {"art":"bed","label":"Bed","say":"His bed! That would need a giant hole! It was something smaller. Have another guess!"}
    ]},
    {"after":6,"type":"choose","title":"You are the builder!","ask":"Now London needs new houses. You are the builder! You want houses that don’t burn easily. What will you use? Brick, wood, or straw?","choices":[
      {"art":"brick","label":"Brick","right":true,"say":"Brick! Yes! Bricks don’t catch fire. Good thinking, builder! Let’s see the new London."},
      {"art":"wood","label":"Wood","say":"Wood! The old houses were made of wood, and the fire spread so fast. Try something else!"},
      {"art":"sheaf-of-rice","label":"Straw","say":"Straw! Uh oh, just like the first little pig! Straw burns very quickly. What is safer?"}
    ]}
  ],
  "krakatoa-eruption-1883": [
    {"after":3,"type":"order","title":"Quiet to loud!","ask":"Shh! Let’s put sounds in order. Start with the quietest, and end with the loudest. There is a dog barking, a volcano going bang, a mouse squeaking, and a jet plane taking off.","wrong":"Listen in your head! Which is the quietest one that is left?","done":"You did it, from a tiny squeak to a giant bang! What good ears you have.","choices":[
      {"art":"dog","label":"Dog","place":2,"say":"The dog! Woof! Louder than a mouse."},
      {"art":"volcano","label":"Volcano","place":4,"say":"The volcano! Bang! The loudest of all."},
      {"art":"mouse","label":"Mouse","place":1,"say":"The mouse! Squeak. So quiet!"},
      {"art":"airplane-departure","label":"Jet plane","place":3,"say":"The jet plane! Roar! Cover your ears!"}
    ]},
    {"after":5,"type":"choose","title":"The sky is red!","ask":"One evening in America, the sky glowed bright red. People didn’t know why! They were worried, and they called for help. What did they call? A tractor, an ambulance, or a fire engine?","choices":[
      {"art":"tractor","label":"Tractor","say":"A tractor! That helps on a farm, but it can’t help with a red sky. Guess again!"},
      {"art":"ambulance","label":"Ambulance","say":"An ambulance! Good idea when someone is hurt. But what did that red glow look like to them?"},
      {"art":"fire-engine","label":"Fire engine","right":true,"say":"A fire engine! Yes! They thought something big was burning. But it was only the sunset!"}
    ]}
  ],
  "san-francisco-earthquake-1906": [
    {"after":4,"type":"choose","title":"Find your friends!","ask":"After the earthquake, some friends lost each other in the big city. How could they find each other? Call on a cell phone, leave a note, or shout very loud?","choices":[
      {"art":"mobile-phone","label":"Cell phone","say":"A cell phone! That would be handy, but nobody had one yet. Try another way!"},
      {"art":"memo","label":"Leave a note","right":true,"say":"Leave a note! Yes! Put it in a place that everyone knows. Guess where they left them!"},
      {"art":"megaphone","label":"Shout loud","say":"Shout very loud! Hello! But the city is so big. Your friend may not hear you. Try another way!"}
    ]},
    {"after":6,"type":"choose","title":"Build it strong!","ask":"You are the builder! Earthquakes will come again. What should a tall building do when the ground shakes? Bend a little like a tree, snap like a cookie, or roll away like a ball?","choices":[
      {"art":"palm-tree","label":"Bend a little","right":true,"say":"Bend a little! Yes! A tree can bend in the wind and still stand up. Buildings can too!"},
      {"art":"cookie","label":"Snap","say":"Snap like a cookie! Crunch! Oh no, then the building breaks. Try another idea!"},
      {"art":"soccer-ball","label":"Roll away","say":"Roll away like a ball! Ha ha! Come back, building! Try another idea!"}
    ]}
  ],
  "titanic-and-its-sister-ships": [
    {"after":6,"type":"choose","title":"Watch out for icebergs!","ask":"You are in charge of keeping ships safe. How can you help them stay away from icebergs? Melt the ice with hot tea, watch from airplanes, or ask a penguin to move them?","choices":[
      {"art":"teapot","label":"Hot tea","say":"Hot tea! An iceberg can be bigger than a house. You’d need so much tea! Try another idea!"},
      {"art":"airplane","label":"Watch from airplanes","right":true,"say":"Watch from airplanes! Yes! From up high, you can see the ice and tell the ships. Good thinking!"},
      {"art":"penguin","label":"Ask a penguin","say":"Ask a penguin! Push, little penguin, push! But an iceberg is much too heavy. Try another idea!"}
    ]},
    {"after":8,"type":"collect","title":"Make the ship safe!","ask":"Captain, get your ship ready! Find three things that help keep people safe. There are a life ring, a cake, a life jacket, a guitar, and a radio.","done":"Well done, Captain! Your ship is ready, and everyone on board can feel safe.","choices":[
      {"art":"ring-buoy","label":"Life ring","right":true,"say":"A life ring! Yes! It floats, so someone in the water can hold on to it."},
      {"art":"birthday-cake","label":"Cake","say":"A cake! Yummy for a party, but it can’t keep you safe. Keep looking, Captain!"},
      {"art":"safety-vest","label":"Life jacket","right":true,"say":"A life jacket! Yes! It helps people float in the water."},
      {"art":"guitar","label":"Guitar","say":"A guitar! Nice for singing songs, but it’s not for safety. What else do you see?"},
      {"art":"radio","label":"Radio","right":true,"say":"A radio! Yes! You can call other ships for help, and hear about ice."}
    ]}
  ],
  "shackleton-endurance-expedition-1914": [
    {"after":2,"type":"choose","title":"Stuck! What now?","ask":"The ship is stuck in the ice, for months! You are the captain. How can you keep your men cheerful? Plant a garden, play football on the ice, or go for a swim?","choices":[
      {"art":"soccer-ball","label":"Play football","right":true,"say":"Play football! Yes! Running and laughing keeps everyone warm and happy. Let’s play!"},
      {"art":"sunflower","label":"Plant a garden","say":"Plant a garden! Flowers can’t grow on sea ice. Brr! Think of something else, Captain!"},
      {"art":"person-swimming","label":"Go swimming","say":"Go swimming! That water is freezing cold. Much too dangerous! Find another way to have fun."}
    ]},
    {"after":8,"type":"choose","title":"Slippery mountains!","ask":"Now the men must walk over icy mountains. So slippery! What can they put on their boots, so they don’t slide? Butter, wheels, or metal screws that poke out?","choices":[
      {"art":"butter","label":"Butter","say":"Butter! Whoops! That makes boots even more slippery. Try something that grips!"},
      {"art":"wheel","label":"Wheels","say":"Wheels! Wheee! They would zoom down and never stop. Try something that grips!"},
      {"art":"nut-and-bolt","label":"Metal screws","right":true,"say":"Metal screws! Yes! The sharp tips dig into the ice. Crunch, crunch! Up they go!"}
    ]}
  ],
  "mount-st-helens-eruption-1980": [
    {"after":2,"type":"choose","title":"You are the scientist!","ask":"The mountain rumbles. It is getting a big bump! You are the scientist. What will you tell people to do? Come for a picnic, climb up to look, or go far away?","choices":[
      {"art":"sandwich","label":"Have a picnic","say":"Have a picnic! Hmm, not next to a rumbling volcano. Your sandwich will have to wait. Try again!"},
      {"art":"automobile","label":"Go far away","right":true,"say":"Go far away! Yes! That is the safe thing to do. Let’s see what the real scientists said."},
      {"art":"person-climbing","label":"Climb up","say":"Climb up! It would be a good look, but much too dangerous. What is safer?"}
    ]},
    {"after":6,"type":"choose","title":"What comes next?","ask":"Now there is gray ash all over the mountain. What do you think will happen there? Nothing will ever grow, flowers will grow, or lollipops will grow?","choices":[
      {"art":"rock","label":"Nothing grows","say":"Nothing grows! Many people thought so too. But nature had a surprise for them. Guess again!"},
      {"art":"lollipop","label":"Lollipops grow","say":"Lollipops! Yum, I wish! But lollipops don’t grow in the ground. Guess again!"},
      {"art":"hyacinth","label":"Flowers grow","right":true,"say":"Flowers grow! Yes! Little seeds blew in on the wind. What a lovely surprise!"}
    ]}
  ],
  "tilly-smith-2004-tsunami": [
    {"after":4,"type":"choose","title":"Think like Tilly!","ask":"The sea has pulled far, far back. Tilly remembers her lesson. What should everyone do? Look for shells, go up high, or go for a swim?","choices":[
      {"art":"mountain","label":"Go up high","right":true,"say":"Go up high! Yes! Get away from the sea, fast, and go up. Tilly knew why!"},
      {"art":"spiral-shell","label":"Look for shells","say":"Look for shells! Shells are pretty, but the sea is doing something very strange. What is safer?"},
      {"art":"person-swimming","label":"Go swimming","say":"Go swimming! Not now! When the sea acts so strange, stay out of it. What is safer?"}
    ]}
  ],
  "miracle-on-the-hudson-2009": [
    {"after":3,"type":"choose","title":"You are the pilot!","ask":"Both engines stopped, and the airport is too far away! You are the pilot. You need a place that is long, flat, and empty. A tall building, a busy road, or a wide river?","choices":[
      {"art":"office-building","label":"Tall building","say":"A tall building! The roof is much too small for a big plane. Look for more room, pilot!"},
      {"art":"oncoming-automobile","label":"Busy road","say":"A busy road! Beep beep! It’s full of cars and people. Find an emptier place, pilot!"},
      {"art":"water-wave","label":"Wide river","right":true,"say":"A wide river! Yes! Lots of room, and very flat. Hold on tight, here we go!"}
    ]},
    {"after":6,"type":"choose","title":"The last one out","ask":"The boats are here, and the captain can leave the plane. But he does one thing first! What is it? Comb his hair, look for anyone left inside, or eat his lunch?","choices":[
      {"art":"hair-pick","label":"Comb his hair","say":"Comb his hair! He looks fine already! A good captain thinks about his people. Guess again!"},
      {"art":"eyes","label":"Look for people","right":true,"say":"Look for people! Yes! A good captain takes care of everyone. And he looked very, very well!"},
      {"art":"sandwich","label":"Eat his lunch","say":"Eat his lunch! No time for a sandwich now! What would a good captain do?"}
    ]}
  ],
  "chilean-mine-rescue-2010": [
    {"after":5,"type":"choose","title":"Send a message up!","ask":"At last, a drill pokes through, near the miners! How can they tell the people at the top that they are well? Tie a note to the drill, call on a phone, or send a bird?","choices":[
      {"art":"memo","label":"Tie a note","right":true,"say":"Tie a note! Yes! When the drill goes up, the note goes up too. What did it say?"},
      {"art":"mobile-phone","label":"Call on phone","say":"Call on a phone! Cell phones don’t work so deep under the rock. Think of another way!"},
      {"art":"bird","label":"Send a bird","say":"Send a bird! Tweet! But there are no birds down there in the dark. Think of another way!"}
    ]},
    {"after":6,"type":"choose","title":"How to get them up?","ask":"The miners are very, very deep down. You are the engineer! How will you bring them up? With a tall ladder, a little lift on a long rope, or a bouncy kangaroo?","choices":[
      {"art":"ladder","label":"Tall ladder","say":"A tall ladder! It would need thousands of steps! That’s much too far to climb! Try another idea!"},
      {"art":"kangaroo","label":"Bouncy kangaroo","say":"A bouncy kangaroo! Boing! Even the best jumper can’t jump that high. Try another idea!"},
      {"art":"elevator","label":"Little lift","right":true,"say":"A little lift! Yes! One man steps in, and up he goes. Great work, engineer!"}
    ]}
  ],
  "tham-luang-cave-rescue-2018": [
    {"after":2,"type":"choose","title":"You are the coach!","ask":"The boys must wait in the cave, and they have no food. You are the coach! How can they save their energy? Run races, sit quietly, or dance?","choices":[
      {"art":"person-running","label":"Run races","say":"Run races! Running uses up lots of energy, and makes you hungry. Try something else, Coach!"},
      {"art":"person-in-lotus-position","label":"Sit quietly","right":true,"say":"Sit quietly! Yes! Breathe in, breathe out. Calm and still. That’s just what a wise coach would say."},
      {"art":"mirror-ball","label":"Dance","say":"Dance! Fun, but all that jumping makes you tired. What would help them rest, Coach?"}
    ]},
    {"after":5,"type":"choose","title":"Where can water go?","ask":"The cave is full of water. Helpers want to take lots of it out! But where can so much water go? Into farm fields, into a bathtub, or into a teacup?","choices":[
      {"art":"sheaf-of-rice","label":"Farm fields","right":true,"say":"Farm fields! Yes! Fields are big, with lots of room. And some very kind farmers said yes!"},
      {"art":"bathtub","label":"Bathtub","say":"A bathtub! Splish, splash! It would be full in no time. Find a much bigger place!"},
      {"art":"teacup-without-handle","label":"Teacup","say":"A teacup! One little sip, and it’s full. Ha ha! Find a much, much bigger place!"}
    ]}
  ],
  "rosetta-stone-and-hieroglyphs": [
    {"after":3,"type":"choose","title":"Crack the secret code!","ask":"The stone says the same message three times, in three kinds of writing. How could that help us read the little pictures? Count all the pictures, find a writing we already know, or ask the soldiers?","choices":[
      {"art":"abacus","label":"Count the pictures","say":"Count the pictures! Then we know how many there are, but not what they say. What else could we try?"},
      {"art":"open-book","label":"Writing we know","right":true,"say":"Find a writing we already know! Yes! Then we know what the message says, and the pictures say the same thing."},
      {"art":"guard","label":"Ask the soldiers","say":"Ask the soldiers! They found the stone, but they could not read the pictures either. Have another think!"}
    ]},
    {"after":8,"type":"order","title":"Write with pictures!","ask":"Let’s play a picture code! Each picture makes the first sound of its name. Can you spell the word dog? You have a goat, a duck, and an octopus. Tap them in order!","wrong":"Listen to the word slowly. D, o, g. Which picture starts with the next sound?","done":"Duck, octopus, goat. That spells dog! You wrote a word with pictures, a bit like the Egyptians did!","choices":[
      {"art":"goat","label":"Goat","place":3,"say":"Goat! G, like the end of dog."},
      {"art":"duck","label":"Duck","place":1,"say":"Duck! D. That is how dog starts."},
      {"art":"octopus","label":"Octopus","place":2,"say":"Octopus! O. Now we need the last sound."}
    ]}
  ],
  "schliemann-and-troy": [
    {"after":1,"type":"choose","title":"A very sneaky trick","ask":"In the old stories, Greek soldiers wanted to get inside Troy, but the walls were too strong. What trick did they use? A big balloon, a long tunnel, or a giant wooden horse?","choices":[
      {"art":"balloon","label":"Big balloon","say":"A balloon! Up and over the wall! But nobody had balloons like that yet. What else could it be?"},
      {"art":"hole","label":"Long tunnel","say":"A tunnel! That is clever thinking. But the story tells of an even stranger trick. Guess again!"},
      {"art":"carousel-horse","label":"Wooden horse","right":true,"say":"A giant wooden horse! Yes! But how can a wooden horse get soldiers into a city? Let’s find out."}
    ]},
    {"after":5,"type":"choose","title":"Which city came first?","ask":"The cities were stacked up like layers of a cake. Which one is the oldest? The one at the top, the one in the middle, or the one at the bottom?","choices":[
      {"art":"up-arrow","label":"Top","say":"The top! To build there, the other cities had to be there already. So which one came before them all?"},
      {"art":"down-arrow","label":"Bottom","right":true,"say":"The bottom! Yes! It was built first, and the others were built on top. Digging down is like going back in time!"},
      {"art":"left-right-arrow","label":"Middle","say":"The middle! It is old, but there is something even older underneath it. Where would you dig now?"}
    ]}
  ],
  "antikythera-mechanism-1901": [
    {"after":3,"type":"choose","title":"What’s in the rock?","ask":"The lumpy green rock cracked open. Somebody looked inside, and was so surprised! What do you think was in there? Tiny wheels, a sleeping crab, or a birthday cake?","choices":[
      {"art":"gear","label":"Tiny wheels","right":true,"say":"Tiny wheels! Yes! Wheels with little teeth, hiding in an old rock. What could they be for?"},
      {"art":"crab","label":"Sleeping crab","say":"A sleeping crab! Snip, snap! No crab was in there. It was something that people had made. Try again!"},
      {"art":"birthday-cake","label":"Birthday cake","say":"A birthday cake! It would be very soggy after all that time in the sea. Pick another one!"}
    ]},
    {"after":5,"type":"choose","title":"What was it for?","ask":"So it was a machine! You turned a handle, and the little wheels moved. What do you think the machine did? Make toast, show the Sun and Moon, or wash clothes?","choices":[
      {"art":"bread","label":"Make toast","say":"Make toast! Yum, but there was no toast in it. This machine was for finding things out. Guess again!"},
      {"art":"socks","label":"Wash clothes","say":"Wash clothes! Those poor tiny wheels would get full of socks. What else might it do?"},
      {"art":"crescent-moon","label":"Show Sun and Moon","right":true,"say":"Show the Sun and Moon! Yes! It was like a little sky that you could hold."}
    ]}
  ],
  "machu-picchu-1911": [
    {"after":3,"type":"choose","title":"Water for the city","ask":"The city is high on a mountain, and everyone needs water. You are the builder! Will you carry buckets up from the river, lead water down from a spring, or wait for rain?","choices":[
      {"art":"bucket","label":"Carry buckets","say":"Carry buckets! That could work, but it is a very long, steep climb, every single day. Is there an easier way?"},
      {"art":"fountain","label":"Water from a spring","right":true,"say":"Water from a spring! Yes! Water runs downhill all by itself, so nobody has to carry it up."},
      {"art":"cloud-with-rain","label":"Wait for rain","say":"Wait for rain! But some days there is no rain, and people still get thirsty. What else could you do?"}
    ]}
  ],
  "tutankhamuns-tomb-1922": [
    {"after":4,"type":"choose","title":"The closed door","ask":"The stairs go down to a closed door. Nobody has looked inside for a very long time! What will you do first? Smash the door, make a small hole and peek, or sing to it?","choices":[
      {"art":"hammer","label":"Smash the door","say":"Smash the door! Crash! Oh dear, you might break something precious inside. Can you think of a gentler way?"},
      {"art":"musical-notes","label":"Sing to it","say":"Sing to the door! What a lovely song. But the door just stays shut. What else could you try?"},
      {"art":"eye","label":"Make a hole, peek","right":true,"say":"Make a small hole and peek! Yes! That is careful and clever. Now, what can we see in there?"}
    ]},
    {"after":6,"type":"collect","title":"What did the king pack?","ask":"The young king lived long, long ago. Four of these things were in his tomb. Can you find them? A board game, a television, a golden chair, a bicycle, food, and rings and jewels.","done":"You found all four! There were so many more things too. Let’s hear about them.","choices":[
      {"art":"chess-pawn","label":"Board game","right":true,"say":"A board game! Yes! Even a king likes to play."},
      {"art":"television","label":"Television","say":"A television! Those came much, much later. So no cartoons for this king! Keep looking."},
      {"art":"chair","label":"Golden chair","right":true,"say":"A golden chair! Yes! A chair for a king is called a throne."},
      {"art":"bicycle","label":"Bicycle","say":"A bicycle! Nobody had made one yet. The king rode in a chariot. What else can you find?"},
      {"art":"bread","label":"Food","right":true,"say":"Food! Yes! They thought the king would need it in his next life."},
      {"art":"ring","label":"Jewels","right":true,"say":"Rings and jewels! Yes! So much shiny gold!"}
    ]}
  ],
  "sutton-hoo-ship-burial-1939": [
    {"after":5,"type":"choose","title":"Hide the treasure!","ask":"A war was coming, and the treasure had to be kept safe. Where would you hide it? In a train tunnel deep under the ground, on top of a tall tower, or in a pond?","choices":[
      {"art":"metro","label":"Train tunnel","right":true,"say":"In a train tunnel! Yes! Deep under the ground, with lots of earth on top to keep it safe."},
      {"art":"tokyo-tower","label":"Tall tower","say":"On a tall tower! What a view! But everyone can see it up there. Where is a better place to hide?"},
      {"art":"duck","label":"In a pond","say":"In a pond! The ducks would love it. But old iron gets rusty in water. Try a drier place!"}
    ]}
  ],
  "lascaux-cave-paintings-1940": [
    {"after":4,"type":"choose","title":"Make some paint!","ask":"There were no shops back then. So where did the cave painters get their colors? From berries, from crayons, or from colored rocks?","choices":[
      {"art":"blueberries","label":"Berries","say":"Berries! Good thinking, they do have bright juice. But these painters used something much harder. Guess again!"},
      {"art":"crayon","label":"Crayons","say":"Crayons! They would be fun in a cave. But nobody had made crayons yet. What could you find outdoors?"},
      {"art":"rock","label":"Colored rocks","right":true,"say":"Colored rocks! Yes! Some rocks are red, or yellow, or black. Crush them up, and you have paint!"}
    ]},
    {"after":7,"type":"choose","title":"Save the paintings!","ask":"The cave is closed, but people still want to see the paintings. What would you do? Let people in with no lights, make a copy of the cave, or wash the walls?","choices":[
      {"art":"flashlight","label":"No lights","say":"No lights! Then nobody sees anything. Bump! And their breath can still hurt the paintings. What else could we do?"},
      {"art":"framed-picture","label":"Make a copy","right":true,"say":"Make a copy! Yes! Then everyone can look, and the real paintings stay safe."},
      {"art":"soap","label":"Wash the walls","say":"Wash the walls! Oh no, the old paint might wash off too! Can you think of something safer?"}
    ]}
  ],
  "dead-sea-scrolls-1947": [
    {"after":2,"type":"choose","title":"What went crack?","ask":"You throw a stone into a dark cave. Crack! Something broke. What do you think was in there? A window, a clay jar, or a giant egg?","choices":[
      {"art":"window","label":"Window","say":"A window! Windows do go crack. But who would put a window inside a dark cave? Try another one!"},
      {"art":"amphora","label":"Clay jar","right":true,"say":"A clay jar! Yes! But who put a jar in a cave? And what is inside it? Let’s look."},
      {"art":"egg","label":"Giant egg","say":"A giant egg! Watch out for the mother bird! But it was something that people had made. Guess again!"}
    ]}
  ],
  "terracotta-army-1974": [
    {"after":4,"type":"choose","title":"Look at their faces","ask":"There are thousands of clay soldiers. If you walked along and looked at their faces, what would you see? All the same face, no faces at all, or lots of different faces?","choices":[
      {"art":"busts-in-silhouette","label":"All the same","say":"All the same! That would be quicker to make. But the makers took much more care than that. Try again!"},
      {"art":"face-without-mouth","label":"No faces","say":"No faces! Ooh, spooky. But these soldiers do have eyes and noses and mouths. What else could it be?"},
      {"art":"person-beard","label":"Different faces","right":true,"say":"Different faces! Yes! Just like real people. Some even have beards!"}
    ]},
    {"after":6,"type":"choose","title":"When they were new","ask":"Today the soldiers look brown and gray. But what did they look like when they were brand new? Bright colors, gold all over, or white like snow?","choices":[
      {"art":"artist-palette","label":"Bright colors","right":true,"say":"Bright colors! Yes! Red, green, blue, and purple! So where did all the colors go?"},
      {"art":"coin","label":"Gold all over","say":"Gold all over! How shiny! But that is a lot of gold for thousands of soldiers. Guess again!"},
      {"art":"snowman","label":"White like snow","say":"White like snow! Like an army of snowmen! They did not look like that. Have another go!"}
    ]}
  ],
  "finding-the-titanic-robert-ballard-1985": [
    {"after":2,"type":"choose","title":"Find the lost ship","ask":"The sea floor is huge and very dark. You are the explorer, and you need a clue! Will you look for the ship’s lights, listen for its horn, or look for a trail of little pieces?","choices":[
      {"art":"light-bulb","label":"Ship’s lights","say":"The ship’s lights! They went out long ago, so it is all dark down there. What else could show the way?"},
      {"art":"puzzle-piece","label":"Trail of pieces","right":true,"say":"A trail of little pieces! Yes! It is like a trail of crumbs. Follow it, and it leads to the ship!"},
      {"art":"postal-horn","label":"Ship’s horn","say":"The ship’s horn! Toot! But the old ship is quiet now. Try another clue!"}
    ]}
  ],
  "otzi-the-iceman-1991": [
    {"after":3,"type":"choose","title":"Keep your feet warm!","ask":"It is cold and snowy on the mountain. What did the Iceman put in his shoes to keep his feet warm? Popcorn, feathers, or grass?","choices":[
      {"art":"popcorn","label":"Popcorn","say":"Popcorn! Crunch, crunch, with every step! That would be a funny walk. Pick another one!"},
      {"art":"feather","label":"Feathers","say":"Feathers! Good idea, feathers are warm. But he used something else, that grows on the ground. Try again!"},
      {"art":"herb","label":"Grass","right":true,"say":"Grass! Yes! Dry grass is soft, and it keeps the warm air in. Clever!"}
    ]},
    {"after":5,"type":"collect","title":"Pack for the mountain!","ask":"Let’s go up the mountain with Ötzi, more than five thousand years ago! Find the three things he had. An axe, a phone, a warm coat, a flashlight, and a bow and arrows.","done":"An axe, a coat, and a bow and arrows. Now we are ready for the mountain!","choices":[
      {"art":"axe","label":"Axe","right":true,"say":"An axe! Yes! His was made of shiny copper."},
      {"art":"mobile-phone","label":"Phone","say":"A phone! Nobody had one back then. Who would he call? Keep packing!"},
      {"art":"coat","label":"Warm coat","right":true,"say":"A warm coat! Yes! His was made of animal skin."},
      {"art":"flashlight","label":"Flashlight","say":"A flashlight! There were no batteries yet. He had to use fire for light. What else can we pack?"},
      {"art":"bow-and-arrow","label":"Bow and arrows","right":true,"say":"A bow and arrows! Yes! Those are good for hunting."}
    ]}
  ],
  "king-under-the-car-park-richard-iii-2012": [
    {"after":5,"type":"choose","title":"Is it really him?","ask":"Maybe this is the lost king! But how can we be sure? Look for a crown, ask a ghost, or test the tiny family code that hides inside our bodies?","choices":[
      {"art":"crown","label":"Look for a crown","say":"Look for a crown! That would be a clue. But anyone can put on a crown! How can we be really sure?"},
      {"art":"dna","label":"Family code","right":true,"say":"The family code! Yes! It is called DNA. People in one family share some of it. Does it match?"},
      {"art":"ghost","label":"Ask a ghost","say":"Ask a ghost! Boo! No ghost came to help. Scientists need something they can test. Try again!"}
    ]}
  ],
  "hidden-city-of-angkor-lidar": [
    {"after":3,"type":"choose","title":"Peek under the jungle","ask":"A city is hidden under thick jungle. You want to see the ground, and keep the trees safe too! Will you fly over with a special light, cut down the trees, or ask the monkeys?","choices":[
      {"art":"helicopter","label":"Fly with a light","right":true,"say":"Fly over with a special light! Yes! But how can light get past all those leaves? Let’s see."},
      {"art":"axe","label":"Cut the trees","say":"Cut down the trees! Then the animals lose their homes, and it takes years. What is a kinder way?"},
      {"art":"monkey","label":"Ask the monkeys","say":"Ask the monkeys! Ooh ooh, ah ah! They may know, but we can’t understand them. Try another one!"}
    ]}
  ],
  "first-stone-tools-lomekwi": [
    {"after":2,"type":"choose","title":"What is it good for?","ask":"Now somebody has a small, sharp piece of stone. It is the start of something big! What could they do with it? Eat soup, cut things, or call a friend?","choices":[
      {"art":"spoon","label":"Eat soup","say":"Eat soup! The soup would run right off a flat stone. What is a sharp edge good for?"},
      {"art":"telephone-receiver","label":"Call a friend","say":"Call a friend! Hello, hello? The stone does not answer. Try another one!"},
      {"art":"scissors","label":"Cut things","right":true,"say":"Cut things! Yes! A sharp edge can do what our fingers can’t."}
    ]},
    {"after":8,"type":"order","title":"From old to new","ask":"People kept making new tools. Which came first, and which came last? A computer, a sharp stone, and a metal hammer. Tap the oldest one first!","wrong":"Hmm, think about which one is easier to make. Which would people have sooner?","done":"A stone, a hammer, a computer. That took more than three million years!","choices":[
      {"art":"laptop","label":"Computer","place":3,"say":"The computer! That is the newest one. People needed many, many other tools to make it."},
      {"art":"rock","label":"Sharp stone","place":1,"say":"The sharp stone! Yes, that came first."},
      {"art":"hammer","label":"Metal hammer","place":2,"say":"The metal hammer! People had to learn how to make metal first."}
    ]}
  ],
  "lucy-and-laetoli-footprints": [
    {"after":5,"type":"choose","title":"A very silly game","ask":"Later, some scientists in hot, dry Africa were playing. They threw something at each other! It was dry, and it came from a very big animal. Was it snowballs, elephant poop, or pancakes?","choices":[
      {"art":"snowflake","label":"Snowballs","say":"Snowballs! Fun! But it was hot and dry there, with no snow. And snow does not come from an animal! Try again!"},
      {"art":"pile-of-poo","label":"Elephant poop","right":true,"say":"Elephant poop! Yes, really! Dried elephant poop! And that silly game led to something amazing."},
      {"art":"pancakes","label":"Pancakes","say":"Pancakes! Flip, flop! But pancakes don’t come from a big animal. Who is big, and lives in Africa?"}
    ]},
    {"after":7,"type":"choose","title":"Who else walks like that?","ask":"Walkers like Lucy left footprints in the ash. They walked up tall, on two legs. What do you think their footprints look like? A horse’s, a bird’s, or yours?","choices":[
      {"art":"horse","label":"A horse’s","say":"A horse’s! Clip, clop! But a horse walks on four hard hooves. Who walks on two feet, with five toes?"},
      {"art":"rooster","label":"A bird’s","say":"A bird’s! Birds do walk on two legs. But their thin toes make a very different mark. Guess again!"},
      {"art":"foot","label":"Yours","right":true,"say":"Yours! Yes! Look down at your own foot, and wiggle your toes!"}
    ]}
  ],
  "first-dogs-oberkassel-puppy": [
    {"after":2,"type":"choose","title":"Which wolves stayed?","ask":"Some wolves stayed near people, and their puppies grew up there too. After a very long time, they became dogs. Which wolves do you think stayed? The angriest, the friendliest, or the sleepiest?","choices":[
      {"art":"angry-face","label":"The angriest","say":"The angriest! Grrr! People would not want those wolves near their children. Which ones would you like near you?"},
      {"art":"hugging-face","label":"The friendliest","right":true,"say":"The friendliest! Yes! People liked calm, friendly wolves, and those wolves got good scraps to eat."},
      {"art":"sleeping-face","label":"The sleepiest","say":"The sleepiest! Zzz. They might sleep right through dinner! Try another one."}
    ]},
    {"after":5,"type":"collect","title":"Jobs for dogs","ask":"Today, dogs help people in many ways. Find three real jobs for dogs! Drive a bus, look after sheep, help people who can’t see, cook dinner, or find people lost in snow.","done":"You found three real dog jobs! What good, clever dogs!","choices":[
      {"art":"bus","label":"Drive a bus","say":"Drive a bus! Woof, all aboard! But those paws can’t turn the wheel. Look for another job!"},
      {"art":"ewe","label":"Look after sheep","right":true,"say":"Look after sheep! Yes! Dogs run around the sheep to keep them together."},
      {"art":"person-with-white-cane","label":"Help people walk","right":true,"say":"Help people who can’t see! Yes! A guide dog helps its person walk safely."},
      {"art":"cooking","label":"Cook dinner","say":"Cook dinner! I think the dog would eat it all first. What else could a dog do?"},
      {"art":"snow-capped-mountain","label":"Find lost people","right":true,"say":"Find people lost in snow! Yes! A dog’s nose can smell them, even under the snow."}
    ]}
  ],
  "gobekli-tepe": [
    {"after":3,"type":"collect","title":"What’s on the stones?","ask":"The builders carved animals that lived around them. Which three do you think are on the stones? A fox, a penguin, a snake, a wild boar, or a dinosaur?","done":"A fox, a snake, and a wild boar. And there are even more animals on the stones!","choices":[
      {"art":"fox","label":"Fox","right":true,"say":"A fox! Yes! There are foxes on the stones."},
      {"art":"penguin","label":"Penguin","say":"A penguin! Penguins live far, far away from this hill. Look for another animal!"},
      {"art":"snake","label":"Snake","right":true,"say":"A snake! Yes! Sssss! Wiggly snakes on the stone."},
      {"art":"boar","label":"Wild boar","right":true,"say":"A wild boar! Yes! That is a wild pig with big tusks."},
      {"art":"t-rex","label":"Dinosaur","say":"A dinosaur! Stomp, stomp! But the dinosaurs were gone long, long before people came. Try another one!"}
    ]},
    {"after":6,"type":"choose","title":"Time for a feast!","ask":"The builders made big feasts. But remember, there were no farms yet! So what did they eat a lot of? Cheese from farm cows, wild gazelle, or corn from a field?","choices":[
      {"art":"cheese-wedge","label":"Cheese","say":"Cheese! Yum! But nobody kept cows yet, so there was no milk for cheese. What could they find in the wild?"},
      {"art":"deer","label":"Wild gazelle","right":true,"say":"Wild gazelle! Yes! A gazelle looks a bit like a small deer. No farms, so they had to hunt."},
      {"art":"ear-of-corn","label":"Corn","say":"Corn! Crunchy! But corn from a field needs a farmer, and there were none yet. Try again!"}
    ]}
  ],
  "first-farmers-wheat": [
    {"after":2,"type":"choose","title":"Fill your basket!","ask":"You are picking wheat seeds to eat. Which plant will fill your basket best? One that dropped its seeds on the ground, one that holds on to its seeds, or one the birds have eaten?","choices":[
      {"art":"fallen-leaf","label":"Dropped its seeds","say":"The one that dropped its seeds! Now you must pick tiny seeds out of the dirt. Which is easier?"},
      {"art":"sheaf-of-rice","label":"Holds its seeds","right":true,"say":"The one that holds its seeds! Yes! They are all there, ready to pick. And that changed everything!"},
      {"art":"bird","label":"Birds ate it","say":"The one the birds ate! Tweet, tweet, all gone. Your basket is still empty. Try another one!"}
    ]},
    {"after":4,"type":"collect","title":"Animals for the farm","ask":"Now the farmers want to keep animals near their homes. Which four did they tame? A lion, a goat, a pig, a crocodile, a sheep, or a cow?","done":"Goats, pigs, sheep, and cows! You still find them on farms today.","choices":[
      {"art":"lion","label":"Lion","say":"A lion! Roar! It might eat all the other animals. Let’s pick one that is safer!"},
      {"art":"goat","label":"Goat","right":true,"say":"A goat! Yes! Goats were some of the very first farm animals."},
      {"art":"pig","label":"Pig","right":true,"say":"A pig! Yes! Oink! Farm pigs came from wild boar."},
      {"art":"crocodile","label":"Crocodile","say":"A crocodile! Snap, snap! Who wants to feed that one? Not me! Keep looking."},
      {"art":"ewe","label":"Sheep","right":true,"say":"A sheep! Yes! Sheep give us warm wool."},
      {"art":"cow","label":"Cow","right":true,"say":"A cow! Yes! Cows give us milk."}
    ]}
  ],
  "invention-of-writing-sumer": [
    {"after":3,"type":"choose","title":"Where will you write?","ask":"You want to make marks that will stay for a very long time. But you have no paper! Where will you write? On soft clay, on water, or in the sand?","choices":[
      {"art":"brown-square","label":"Soft clay","right":true,"say":"On soft clay! Yes! It is easy to press marks into. Then it dries hard, and the marks stay!"},
      {"art":"water-wave","label":"Water","say":"On water! Splash! Your marks are gone already. What would keep them?"},
      {"art":"beach-with-umbrella","label":"Sand","say":"In the sand! That is fun to do. But then the wind blows, and your marks are gone. Try again!"}
    ]},
    {"after":7,"type":"choose","title":"Read the old picture","ask":"The first writing used little pictures. One picture was a bowl. It stood for a word. Which word do you think it was? Hat, boat, or food?","choices":[
      {"art":"top-hat","label":"Hat","say":"Hat! A bowl on your head looks very funny! But think, what do we put in a bowl?"},
      {"art":"canoe","label":"Boat","say":"Boat! A bowl does look a bit like a little boat. But what do we use a bowl for every day?"},
      {"art":"pot-of-food","label":"Food","right":true,"say":"Food! Yes! You just read a word that is more than five thousand years old!"}
    ]}
  ],
  "stonehenge": [
    {"after":3,"type":"choose","title":"Move the giant stones!","ask":"The stones are so heavy! And there are no machines. How do you think people moved them? With a wizard’s magic, on wooden sledges with lots of people pulling, or on a big truck?","choices":[
      {"art":"person-mage","label":"Wizard’s magic","say":"A wizard’s magic! An old legend says just that! But real people did it, with hard work. How could they do it?"},
      {"art":"sled","label":"Wooden sledges","right":true,"say":"On wooden sledges! Yes! One person can’t do it, but lots of people pulling together can. Heave, ho!"},
      {"art":"articulated-lorry","label":"Big truck","say":"On a big truck! Vroom! That would help a lot. But trucks came thousands of years later. Try again!"}
    ]}
  ],
  "building-great-pyramid-merer-logbook": [
    {"after":5,"type":"choose","title":"Move the giant stone!","ask":"The stones are as heavy as cars, and the sand is hard to pull them over. What could you pour on the sand to help? Honey, water, or feathers?","choices":[
      {"art":"honey-pot","label":"Honey","say":"Honey! Oh no, so sticky! The stone would get stuck. Can you find something better?"},
      {"art":"droplet","label":"Water","right":true,"say":"Water! Yes! Wet sand is firmer, so heavy things slide more easily. Let’s see them do it."},
      {"art":"feather","label":"Feathers","say":"Feathers! That would tickle! But the heavy stone would just squash them. Have another try."}
    ]},
    {"after":8,"type":"collect","title":"Help the pyramid builders!","ask":"Let’s build a pyramid, just like long ago! Find three things the builders really had. A truck, a boat, a sledge, a crane, or bread.","done":"You found all three! Boats, sledges, and bread helped build a giant pyramid that still stands today.","choices":[
      {"art":"delivery-truck","label":"Truck","say":"A truck! That would be so handy, but nobody had trucks yet. Keep looking!"},
      {"art":"sailboat","label":"Boat","right":true,"say":"A boat! Yes! Boats carried the stones down the river Nile."},
      {"art":"sled","label":"Sledge","right":true,"say":"A sledge! Yes! The workers dragged the big blocks on it."},
      {"art":"building-construction","label":"Crane","say":"A crane! Not yet. They had to build without one. What else can you find?"},
      {"art":"bread","label":"Bread","right":true,"say":"Bread! Yes! Hungry builders need lots to eat."}
    ]}
  ],
  "deir-el-medina-workers-strike": [
    {"after":2,"type":"choose","title":"Where is the paper?","ask":"The workers want to write notes, but paper costs too much. What could they write on for free? A donkey, blowing sand, or bits of broken pots?","choices":[
      {"art":"donkey","label":"A donkey","say":"A donkey! Ha! Your note might walk away! Let’s find something that stays still."},
      {"art":"desert","label":"Blowing sand","say":"Blowing sand! You can write in sand, but the wind soon blows your note away. Try again!"},
      {"art":"amphora","label":"Broken pots","right":true,"say":"Broken pots! Clever! They are free, and the writing stays on. Let’s see!"}
    ]},
    {"after":6,"type":"choose","title":"No food today!","ask":"The workers are hungry. Their food is their pay, and it didn’t come! What could they do so the king’s helpers listen? Stop work together, paint faster, or paint some bread?","choices":[
      {"art":"raised-hand","label":"Stop work together","right":true,"say":"Stop work together! Yes! Without the workers, no tombs get made. Now someone has to listen!"},
      {"art":"paintbrush","label":"Paint faster","say":"Paint faster! That is hard when your tummy is empty. And nobody would know you are hungry. Try another one!"},
      {"art":"bread","label":"Paint some bread","say":"Paint some bread! It might look yummy, but you can’t eat a painting! What else could they do?"}
    ]}
  ],
  "olympic-games-ancient-and-modern": [
    {"after":2,"type":"choose","title":"Get to the Games!","ask":"Everyone wants to go to the Games. But the Greek cities often fight each other! How can people travel safely? Dress up as sheep, stop the fighting, or fly in a helicopter?","choices":[
      {"art":"ewe","label":"Dress as sheep","say":"Dress up as sheep! Baa! That is funny, but it’s a long way to walk in all that wool. Try another idea!"},
      {"art":"dove","label":"Stop the fighting","right":true,"say":"Stop the fighting! What a good idea! Let’s see if the Greeks thought so too."},
      {"art":"helicopter","label":"Helicopter","say":"A helicopter! Whoosh! But nobody had one for a very, very long time. What else could work?"}
    ]},
    {"after":8,"type":"collect","title":"Your own old Olympics!","ask":"Let’s hold the Games the way the Greeks did long ago! Find three sports they had. Running, skateboarding, wrestling, throwing the discus, or snowboarding.","done":"You found all three! The Games can begin. Ready, set, go!","choices":[
      {"art":"person-running","label":"Running","right":true,"say":"Running! Yes! The very first Games had just one short race."},
      {"art":"skateboard","label":"Skateboarding","say":"Skateboarding! That’s in the Olympics today, but the old Greeks had no skateboards. Keep looking!"},
      {"art":"person-wrestling","label":"Wrestling","right":true,"say":"Wrestling! Yes! Strong Greek athletes loved to wrestle."},
      {"art":"flying-disc","label":"Discus","right":true,"say":"The discus! Yes! It’s a heavy round plate, and they threw it as far as they could."},
      {"art":"snowboarder","label":"Snowboarding","say":"Snowboarding! Brrr! The old Games were in hot summer. Find another one!"}
    ]}
  ],
  "siddhartha-gautama-turning-point": [
    {"after":4,"type":"choose","title":"A place to think","ask":"Siddhartha has a very big question. He needs to think for a long, long time. Where do you think he went? A noisy party, under a tree, or a bumpy roller coaster?","choices":[
      {"art":"deciduous-tree","label":"Under a tree","right":true,"say":"Under a tree! Yes, it’s quiet and shady there. A good place for big thoughts."},
      {"art":"party-popper","label":"Noisy party","say":"A noisy party! Parties are fun, but it’s hard to think with all that noise. Where is it quiet?"},
      {"art":"roller-coaster","label":"Roller coaster","say":"A roller coaster! Wheee! It’s hard to think upside down, and there weren’t any yet. Pick another place!"}
    ]},
    {"after":7,"type":"collect","title":"Be kind and calm","ask":"The Buddha taught people to be kind and calm. Can you find three things that are kind or calm? Hugging a sad friend, shouting, sharing a cookie, teasing the cat, or a slow breath.","done":"You found all three! You can try one of them today.","choices":[
      {"art":"people-hugging","label":"Hug a friend","right":true,"say":"Hug a sad friend! Yes, that is very kind."},
      {"art":"pouting-face","label":"Shouting","say":"Shouting! Everyone gets cross sometimes. But shouting doesn’t feel calm. Look for another one!"},
      {"art":"cookie","label":"Share a cookie","right":true,"say":"Share a cookie! Yes! Sharing is kind, and your friend will smile."},
      {"art":"cat","label":"Tease the cat","say":"Tease the cat! Oh, the cat would not like that. The Buddha taught people to be kind to animals too. Keep looking!"},
      {"art":"wind-face","label":"Slow breath","right":true,"say":"A slow breath! Yes! In, and out. That helps you feel calm."}
    ]}
  ],
  "battle-of-marathon-490-bc": [
    {"after":4,"type":"choose","title":"Tell the good news!","ask":"The Greeks won, and the people in Athens don’t know yet! It’s far away. How can they hear the news fast? Send a turtle, make a phone call, or send a runner?","choices":[
      {"art":"turtle","label":"Send a turtle","say":"Send a turtle! What a nice turtle. But it would take a very, very long time. Who is faster?"},
      {"art":"telephone","label":"Phone call","say":"A phone call! Ring ring! But there were no phones yet. How else could the news travel?"},
      {"art":"person-running","label":"Send a runner","right":true,"say":"Send a runner! Yes! Run, run, run! Listen to this famous old story."}
    ]}
  ],
  "thermopylae-and-salamis-480-bc": [
    {"after":1,"type":"choose","title":"Be the clever captain!","ask":"A huge army is coming, and you have only a few helpers. Where could a few people block the way? A wide open field, a narrow path by a mountain, or inside a tent?","choices":[
      {"art":"sheaf-of-rice","label":"Wide field","say":"A wide field! There, the big army could walk all around you. Try a smaller space!"},
      {"art":"mountain","label":"Narrow path","right":true,"say":"A narrow path! Clever! Only a few soldiers can squeeze through at a time."},
      {"art":"tent","label":"Inside a tent","say":"Inside a tent! Cozy! But the army would just walk past you. Where could you block the way?"}
    ]},
    {"after":6,"type":"choose","title":"What makes it go?","ask":"The Greek ships were very fast, and they had no motors! What made them zoom in the sea fight? Lots of people rowing, dolphins pulling, or a big fan?","choices":[
      {"art":"person-rowing-boat","label":"People rowing","right":true,"say":"People rowing! Yes! One hundred and seventy people rowed each ship, all together. Splash, splash, splash!"},
      {"art":"dolphin","label":"Dolphins pulling","say":"Dolphins pulling! That would be amazing! But dolphins like to swim their own way. Guess again!"},
      {"art":"cyclone","label":"A big fan","say":"A big fan! Whirr! But there was no electricity to make it spin. What else could it be?"}
    ]}
  ],
  "democracy-in-athens-and-ostracism": [
    {"after":3,"type":"choose","title":"Make it fair!","ask":"There are jobs to do for the city. Lots of people could do them. What’s a fair way to pick? The loudest person, the tallest person, or a lucky draw?","choices":[
      {"art":"megaphone","label":"The loudest","say":"The loudest! Ouch, my ears! Then quiet people would never get a turn. Is there a fairer way?"},
      {"art":"giraffe","label":"The tallest","say":"The tallest! Then short people would never get a turn. Let’s find a way that is fair for everyone."},
      {"art":"game-die","label":"A lucky draw","right":true,"say":"A lucky draw! Yes! Then everyone has the same chance. And the Greeks had a special machine for it!"}
    ]},
    {"after":6,"type":"choose","title":"What will Aristides do?","ask":"A man can’t write. He asks a stranger to write the name Aristides, to send Aristides away. But the stranger is Aristides! What does he do? Run away, draw a duck, or write his own name?","choices":[
      {"art":"person-running","label":"Run away","say":"Run away! He could have done that. But Aristides was not that kind of man. Guess again!"},
      {"art":"writing-hand","label":"Write his name","right":true,"say":"Write his own name! Really? That would be very honest! Let’s find out."},
      {"art":"duck","label":"Draw a duck","say":"Draw a duck! Quack! That’s funny, but it would be a trick on the man. Try another one!"}
    ]}
  ],
  "alexander-the-great-conquests": [
    {"after":2,"type":"choose","title":"The impossible knot!","ask":"A legend tells of a rope with a giant knot. Everyone pulled and pulled, but nobody could untie it! What did Alexander do? Take a nap, cut it, or ask a mouse to nibble it?","choices":[
      {"art":"bed","label":"Take a nap","say":"Take a nap! Zzz. When he woke up, the knot would still be there. Try another idea!"},
      {"art":"dagger","label":"Cut it","right":true,"say":"Cut it! Wow, what a bold idea! Nobody had thought of that. Listen!"},
      {"art":"mouse","label":"Ask a mouse","say":"Ask a mouse! Nibble, nibble! Smart, but that could take all week. Is there a faster way?"}
    ]}
  ],
  "ashoka-kalinga-and-rock-edicts": [
    {"after":3,"type":"choose","title":"A message that lasts","ask":"Ashoka wants to tell everyone to be kind. His message must last for years and years. How could he send it? Tell a parrot, write it in snow, or carve it in rock?","choices":[
      {"art":"parrot","label":"Tell a parrot","say":"Tell a parrot! Be kind, squawk! But the parrot might forget, or fly away. What lasts longer?"},
      {"art":"snowman","label":"Write in snow","say":"Write it in snow! Pretty! But then the sun comes out, and the message melts. Try another one!"},
      {"art":"rock","label":"Carve in rock","right":true,"say":"Carve it in rock! Yes! Rock is strong and lasts a very long time."}
    ]},
    {"after":5,"type":"collect","title":"You are the kind king!","ask":"Now you are the kind king! Tired people and animals walk on long, hot roads. Find three things to help them. Shady trees, cactus beds, water to drink, hospitals, or heavy rocks to carry.","done":"You found all three! Ashoka did these things too. What a kind king you are!","choices":[
      {"art":"deciduous-tree","label":"Shady trees","right":true,"say":"Shady trees! Yes! Now there is a cool place to rest."},
      {"art":"cactus","label":"Cactus beds","say":"Cactus beds! Ouch, ouch, ouch! Let’s find something nicer for them."},
      {"art":"droplet","label":"Water","right":true,"say":"Water! Yes! Everyone gets thirsty on a hot road."},
      {"art":"hospital","label":"Hospitals","right":true,"say":"Hospitals! Yes! Sick people and sick animals can get help there."},
      {"art":"rock","label":"Heavy rocks","say":"Heavy rocks! Oof! That would make them even more tired. Keep looking!"}
    ]}
  ],
  "first-emperor-of-china": [
    {"after":3,"type":"choose","title":"Fix the bumpy roads!","ask":"Cart wheels make deep tracks in the road. But the carts are all different sizes, so wheels don’t fit the tracks! What could the emperor do? Make carts the same size, teach carts to hop, or tie on balloons?","choices":[
      {"art":"wheel","label":"Same size carts","right":true,"say":"Same size carts! Yes! Then every wheel fits in the same tracks. Roll on!"},
      {"art":"kangaroo","label":"Hopping carts","say":"Hopping carts! Boing, boing! Everything would fall out! Try another idea."},
      {"art":"balloon","label":"Tie on balloons","say":"Tie on balloons! Up, up! But carts are much too heavy for that. What else could he do?"}
    ]},
    {"after":7,"type":"choose","title":"Who guards the emperor?","ask":"The emperor wanted someone to guard him in his tomb. So people made thousands of something out of clay. What was it? Clay ducks, clay teddy bears, or clay soldiers?","choices":[
      {"art":"duck","label":"Clay ducks","say":"Clay ducks! Quack! Cute, but ducks are not very good guards. Who would be better?"},
      {"art":"teddy-bear","label":"Clay teddy bears","say":"Clay teddy bears! Good for cuddles, but not so good at guarding. Guess again!"},
      {"art":"guard","label":"Clay soldiers","right":true,"say":"Clay soldiers! Yes! Now turn the page and meet them."}
    ]}
  ],
  "hannibal-war-elephants-alps-218-bc": [
    {"after":5,"type":"choose","title":"Help the scared elephants!","ask":"The elephants are scared of the water! How can you get them over the river? Push them hard, give them swimsuits, or make a raft that looks like the ground?","choices":[
      {"art":"rightwards-pushing-hand","label":"Push them","say":"Push them! Ooof! An elephant is much too heavy. And it’s already scared. Be gentle and try again!"},
      {"art":"wood","label":"A ground raft","right":true,"say":"A raft that looks like the ground! Clever! An elephant likes ground under its feet."},
      {"art":"one-piece-swimsuit","label":"Swimsuits","say":"Swimsuits! Very pretty! But the elephants would still be scared. What would help them feel safe?"}
    ]},
    {"after":12,"type":"order","title":"Follow the elephants!","ask":"Let’s make the long trip again! Tap the places in order, from first to last. The snowy mountains, Italy, Spain, and the wide river.","wrong":"Not yet! Think about the trip. They started in Spain, and a wide river came before the snow.","done":"You did it! What a long, long walk for an elephant!","choices":[
      {"art":"snow-capped-mountain","label":"Snowy mountains","place":3,"say":"The snowy mountains! Brrr! Careful on the icy path."},
      {"art":"classical-building","label":"Italy","place":4,"say":"Italy! They made it over the mountains. Rome was so surprised!"},
      {"art":"footprints","label":"Start in Spain","place":1,"say":"Spain! Off they go. Stomp, stomp, stomp!"},
      {"art":"water-wave","label":"Wide river","place":2,"say":"The wide river! The elephants float across on rafts."}
    ]}
  ],
  "frontinus-water-of-rome": [
    {"after":3,"type":"choose","title":"Cross the valley!","ask":"Oh no! The water channel comes to a deep valley. Water can’t jump! How can it get to the other side? Frogs with cups, a tall bridge, or a big balloon?","choices":[
      {"art":"frog","label":"Frogs with cups","say":"Frogs with cups! Hop, splash, oops! They would spill it all. Try another idea!"},
      {"art":"balloon","label":"A big balloon","say":"A big balloon! Water is very heavy, and the city needs so much of it. What is stronger?"},
      {"art":"bridge-at-night","label":"A tall bridge","right":true,"say":"A tall bridge! Yes! A bridge just for water. Let’s see one!"}
    ]},
    {"after":6,"type":"choose","title":"Where did it go?","ask":"You are the detective! Somebody is taking Rome’s water, and nobody can see how. What are they using? Secret pipes, giant straws, or thirsty elephants?","choices":[
      {"art":"potable-water","label":"Secret pipes","right":true,"say":"Secret pipes! Good thinking, detective! Let’s find out who did it."},
      {"art":"cup-with-straw","label":"Giant straws","say":"Giant straws! Slurp! That would be very noisy, and everyone would see. Look for another clue!"},
      {"art":"elephant","label":"Thirsty elephants","say":"Thirsty elephants! They do drink a lot! But someone would notice an elephant. Try again, detective!"}
    ]}
  ],
  "secret-of-silk-silkworm-eggs": [
    {"after":1,"type":"choose","title":"Who makes silk?","ask":"Silk is so soft and shiny. It was a big secret where it came from! Who makes the thread? Sheep, clouds, or caterpillars?","choices":[
      {"art":"ewe","label":"Sheep","say":"Sheep! Good guess. Sheep give us wool for warm sweaters. But silk comes from someone much smaller!"},
      {"art":"bug","label":"Caterpillars","right":true,"say":"Caterpillars! Yes, really! Those little wiggly ones. Let’s meet them."},
      {"art":"cloud","label":"Clouds","say":"Clouds! They do look soft. But clouds are made of tiny drops of water. Guess again!"}
    ]},
    {"after":6,"type":"choose","title":"Hide the tiny eggs!","ask":"A story says some travelers had to carry tiny silkworm eggs, and nobody could know! Where did they hide them? Inside hollow walking sticks, in a sandwich, or in a loud drum?","choices":[
      {"art":"white-cane","label":"Walking sticks","right":true,"say":"Hollow walking sticks! Sneaky! Who would ever look inside a stick?"},
      {"art":"sandwich","label":"A sandwich","say":"A sandwich! Uh oh, what if someone gets hungry? Find a safer place!"},
      {"art":"drum","label":"A loud drum","say":"A loud drum! Boom, boom! Everyone would turn and look. Try a quieter place!"}
    ]}
  ],
  "muhammad-and-the-hijra-622": [
    {"after":5,"type":"choose","title":"A little helper","ask":"A story says they hid in a cave on the way. Then a helper covered the door, so it looked like nobody was inside. Who was it? An elephant, a rooster, or a spider?","choices":[
      {"art":"elephant","label":"Elephant","say":"An elephant! An elephant could fill up the door. But everyone would come to look! Think of someone small."},
      {"art":"rooster","label":"Rooster","say":"A rooster! Cock a doodle doo! That is too loud for a hiding place. Who is very quiet?"},
      {"art":"spider","label":"Spider","right":true,"say":"A spider! Yes, so small and so quiet. What can a spider make? Let’s see."}
    ]}
  ],
  "maya-code-knorozov": [
    {"after":5,"type":"choose","title":"Crack the code!","ask":"You are the code breaker! Nobody can read the Maya signs. What is the secret of many of them? They are only pictures, they are sounds you can say, or they are dance steps?","choices":[
      {"art":"framed-picture","label":"Only pictures","say":"Only pictures! Many experts thought so too. But then they still couldn’t read them. Try another idea!"},
      {"art":"speaking-head","label":"Sounds","right":true,"say":"Sounds you can say! Yes! Put the sounds together, and you get words. Let’s see who found out."},
      {"art":"footprints","label":"Dance steps","say":"Dance steps! Step, hop, spin! Fun, but that is not the secret. Guess again, code breaker!"}
    ]}
  ],
  "genghis-khan-and-mongol-empire": [
    {"after":1,"type":"collect","title":"Pack up, we’re moving!","ask":"The families often moved to find fresh grass for their animals. Now you are moving too! Find three things to take. A warm coat, a bathtub, a round tent, a piano, or horses.","done":"All packed! You have a home, warm clothes, and horses to ride. Off we go!","choices":[
      {"art":"coat","label":"Warm coat","right":true,"say":"A warm coat! Yes! Winter on the grasslands is freezing."},
      {"art":"bathtub","label":"Bathtub","say":"A bathtub! Splash! But it’s so heavy for your poor horse. What else could you take?"},
      {"art":"hut","label":"Round tent","right":true,"say":"A round tent! Yes! You take your whole house with you."},
      {"art":"musical-keyboard","label":"Piano","say":"A piano! Plink, plonk! Much too big to carry every time you move. Keep looking!"},
      {"art":"horse","label":"Horses","right":true,"say":"Horses! Yes! They can carry you and your things."}
    ]},
    {"after":4,"type":"choose","title":"Super fast news!","ask":"You have big news to carry very, very far. But your horse is getting tired! What could you do? Carry the horse, change to a fresh horse, or ride a sheep?","choices":[
      {"art":"flexed-biceps","label":"Carry the horse","say":"Carry the horse! Wow, you must be strong! But that would be very slow. Try another idea!"},
      {"art":"ewe","label":"Ride a sheep","say":"Ride a sheep! Baa! Sheep are soft, but not very fast. What else could you ride?"},
      {"art":"horse","label":"A fresh horse","right":true,"say":"A fresh horse! Yes! Your tired horse can rest, and you can keep going fast."}
    ]}
  ],
  "magna-carta-1215": [
    {"after":4,"type":"choose","title":"Who follows the rules?","ask":"The lords wrote a big idea in Magna Carta. Who has to follow the rules? Only farmers, only horses, or even the king?","choices":[
      {"art":"farmer","label":"Only farmers","say":"Only farmers! Hmm, would that be fair? The farmers wouldn’t think so. Try again!"},
      {"art":"horse","label":"Only horses","say":"Only horses! Neigh! Horses can’t even read the rules. Guess again!"},
      {"art":"crown","label":"Even the king","right":true,"say":"Even the king! Yes! That was a very big idea back then."}
    ]},
    {"after":7,"type":"collect","title":"Make your own fair rules!","ask":"Now you can make fair rules for everybody! Find three fair ones. Take turns on the slide, one person gets all the toys, same size cake for everyone, only tall people talk, or listen to each other.","done":"You found three fair rules! King John could have learned a lot from you.","choices":[
      {"art":"playground-slide","label":"Take turns","right":true,"say":"Take turns! Yes! Then everyone gets to slide."},
      {"art":"teddy-bear","label":"One gets all","say":"One person gets all the toys! Then everybody else would be sad. Look for a fairer one!"},
      {"art":"birthday-cake","label":"Same size cake","right":true,"say":"Same size cake! Yes! Yum, and everyone is happy."},
      {"art":"giraffe","label":"Only tall people","say":"Only tall people talk! But short people have good ideas too. Find another one!"},
      {"art":"ear","label":"Listen to others","right":true,"say":"Listen to each other! Yes! Everyone gets to be heard."}
    ]}
  ],
  "siege-of-rochester-castle-1215": [
    {"after":2,"type":"collect","title":"Build your own castle!","ask":"You are building a castle! Find three things that help keep enemies out. Thick walls, a slide over the wall, water all around, a strong gate, or walls made of cheese.","done":"Your castle is ready! Nobody can sneak in now. Let’s see what real castles had.","choices":[
      {"art":"brick","label":"Thick walls","right":true,"say":"Thick walls! Yes! Very hard to break."},
      {"art":"playground-slide","label":"A slide","say":"A slide over the wall! Wheee! But then everyone could slide right in. Keep looking!"},
      {"art":"water-wave","label":"Water all around","right":true,"say":"Water all around! Yes! That is called a moat."},
      {"art":"cheese-wedge","label":"Cheese walls","say":"Cheese walls! Yum! But the mice would eat your castle. Find something stronger!"},
      {"art":"locked","label":"A strong gate","right":true,"say":"A strong gate! Yes! Close it tight at night."}
    ]},
    {"after":4,"type":"choose","title":"A very strong tower!","ask":"The stone tower is giant, and its walls are so thick! How could the king’s soldiers make a stone tower wobble? Blow on it, dig under it, or tickle it?","choices":[
      {"art":"wind-face","label":"Blow on it","say":"Blow on it! Huff and puff! That doesn’t work on stone. Try another idea!"},
      {"art":"pick","label":"Dig under it","right":true,"say":"Dig under it! Yes! A tower needs solid ground below. Let’s see their very strange plan."},
      {"art":"feather","label":"Tickle it","say":"Tickle it! Hee hee! But stones don’t giggle. What else could they do?"}
    ]}
  ],
  "great-zimbabwe": [
    {"after":1,"type":"choose","title":"No glue at all!","ask":"The builders made huge walls with no glue at all! How did the stones stay up? They fit together neatly, they stuck with honey, or they were tied with yarn?","choices":[
      {"art":"puzzle-piece","label":"Fit together","right":true,"say":"They fit together! Yes! The builders cut each stone with care, like pieces of a puzzle."},
      {"art":"honey-pot","label":"Honey","say":"Honey! Sticky and sweet! But ants and bees would love it, and the walls would slip. Guess again!"},
      {"art":"yarn","label":"Yarn","say":"Yarn! That’s a lot of knots! Yarn is too weak to hold heavy stones. Try another one!"}
    ]},
    {"after":5,"type":"choose","title":"Find out the truth!","ask":"Some visitors said the wrong thing about who built the city. How can we find out what is true? Flip a coin, shout the loudest, or look for clues?","choices":[
      {"art":"coin","label":"Flip a coin","say":"Flip a coin! Coins are fun, but a coin doesn’t know who built the city. Is there a better way?"},
      {"art":"megaphone","label":"Shout loudest","say":"Shout the loudest! Being loud doesn’t make you right. Try another way!"},
      {"art":"magnifying-glass-tilted-left","label":"Look for clues","right":true,"say":"Look for clues! Yes! Look carefully, and the old city can tell you its story."}
    ]}
  ],
  "mansa-musa-pilgrimage-to-mecca-1324": [
    {"after":1,"type":"choose","title":"Better than gold?","ask":"Traders carried gold across the hot desert. They brought back something else that was precious. You may have it in your kitchen! What was it? Sand, salt, or old socks?","choices":[
      {"art":"desert","label":"Sand","say":"Sand! The desert has so much sand already. Nobody needs to buy it! Guess again."},
      {"art":"salt","label":"Salt","right":true,"say":"Salt! Yes! It keeps food from going bad, and people need some when it’s hot."},
      {"art":"socks","label":"Old socks","say":"Old socks! Pee yew! Nobody wants to trade gold for those. Try another one!"}
    ]},
    {"after":6,"type":"choose","title":"Save the books!","ask":"Hundreds of years later, the wonderful old books were in danger. You are the librarian! How would you keep them safe? Leave them there, fly them like kites, or hide them and carry them away?","choices":[
      {"art":"books","label":"Leave them","say":"Leave them there! But they are not safe there now. What else could you do?"},
      {"art":"kite","label":"Fly like kites","say":"Fly them like kites! Whoosh! The old pages might tear. Try something more careful."},
      {"art":"package","label":"Hide and carry","right":true,"say":"Hide them and carry them away! Yes! Shh, very quietly. Real librarians were that brave!"}
    ]}
  ],
  "joan-of-arc-1429-1431": [
    {"after":2,"type":"choose","title":"The prince plays a trick!","ask":"Joan is coming to meet the prince. A story says he wanted to test her, so he hid! Where did he hide? In a giant pie, in a crowd of people, or under a horse?","choices":[
      {"art":"pie","label":"A giant pie","say":"In a giant pie! Yum, but so sticky! A prince would not like that. Look somewhere else!"},
      {"art":"busts-in-silhouette","label":"In a crowd","right":true,"say":"In a crowd! Yes! Joan had to find him with so many people there. Can she do it?"},
      {"art":"horse","label":"Under a horse","say":"Under a horse! Everyone would see his feet! Try a better hiding place."}
    ]}
  ],
  "gutenberg-movable-type-and-jikji": [
    {"after":3,"type":"choose","title":"Make a metal letter!","ask":"When you press a stamp on paper, the picture flips around! So how must the metal letters be made, to come out right? Backwards, out of cheese, or round like a ball?","choices":[
      {"art":"mirror","label":"Backwards","right":true,"say":"Backwards! Yes! Just like in a mirror. Then they look right on the paper."},
      {"art":"cheese-wedge","label":"Out of cheese","say":"Out of cheese! Squish! One press, and your letter is flat. Try another one!"},
      {"art":"soccer-ball","label":"Round like a ball","say":"Round like a ball! Then they would roll right off the table! What else could it be?"}
    ]},
    {"after":8,"type":"order","title":"Print your own page!","ask":"Now you are the printer! Tap the jobs in order, from first to last. Press it down, line up the letters, lift off the page, and put on the ink.","wrong":"Not yet! What do you need first? Letters, then ink, then a good squeeze.","done":"You printed a page! Now do it again, a hundred times!","choices":[
      {"art":"clamp","label":"Press it down","place":3,"say":"Press it down! Squeeze the paper onto the letters."},
      {"art":"puzzle-piece","label":"Line up letters","place":1,"say":"Line up the letters! One by one, they fit together in rows."},
      {"art":"page-facing-up","label":"Lift the page","place":4,"say":"Lift off the page! Look, words!"},
      {"art":"paintbrush","label":"Put on ink","place":2,"say":"Put on the ink! Sticky and black."}
    ]}
  ],
  "fall-of-constantinople-1453": [
    {"after":3,"type":"choose","title":"Ships on dry land!","ask":"The chain blocks the harbor, so the sultan wants to take his ships over a hill! But ships can’t walk. How can they get over? Slippery logs, lots of balloons, or giant shoes?","choices":[
      {"art":"balloon","label":"Lots of balloons","say":"Lots of balloons! Up we go! But a ship is much too heavy for balloons. Try another idea!"},
      {"art":"running-shoe","label":"Giant shoes","say":"Giant shoes! Stomp, stomp! Ships don’t have feet, silly! What else could work?"},
      {"art":"wood","label":"Slippery logs","right":true,"say":"Slippery logs! Yes! Then a heavy ship can slide. Heave, ho! Let’s watch."}
    ]}
  ],
  "leonardo-da-vinci-flying-machines": [
    {"after":2,"type":"choose","title":"Who can teach him?","ask":"Leonardo dreams of flying. Who could he watch to learn how? Turtles, cows, or birds?","choices":[
      {"art":"turtle","label":"Turtles","say":"Turtles! They are good at being slow. But they stay on the ground or in the water. Look up higher!"},
      {"art":"bird","label":"Birds","right":true,"say":"Birds! Yes! Flap, flap, glide! Leonardo looked very, very closely."},
      {"art":"cow","label":"Cows","say":"Cows! Moo! A flying cow would be a big surprise. Who really has wings?"}
    ]},
    {"after":5,"type":"choose","title":"Why won’t it fly?","ask":"Leonardo drew big wings for a person to flap. But they could never work! Why not? Our arms aren’t strong enough, the birds would laugh, or the sky is full?","choices":[
      {"art":"bird","label":"Birds would laugh","say":"The birds would laugh! Tweet, hee hee! That’s funny, but it wouldn’t stop the machine. Think again!"},
      {"art":"cloud","label":"The sky is full","say":"The sky is full! Look up. There is lots and lots of room! What else could it be?"},
      {"art":"flexed-biceps","label":"Arms too weak","right":true,"say":"Our arms aren’t strong enough! Yes! Birds have very strong flying muscles, and we don’t."}
    ]}
  ],
  "tenochtitlan-and-cortes-1519-1521": [
    {"after":2,"type":"choose","title":"A garden in a lake?","ask":"The city is in the middle of a lake, and everyone needs food! Where could the farmers grow it? On gardens in the water, on turtles, or on clouds?","choices":[
      {"art":"seedling","label":"Water gardens","right":true,"say":"Gardens in the water! Yes! They piled up mud and reeds to make them. Let’s see!"},
      {"art":"turtle","label":"On turtles","say":"On turtles! Then your corn would swim away! Try another place."},
      {"art":"cloud","label":"On clouds","say":"On clouds! Too high up, and you would fall right through. Guess again!"}
    ]},
    {"after":6,"type":"choose","title":"What is under the street?","ask":"A new city was built on top of the old one. Hundreds of years later, workers dug a hole in the street. What did they find? A lost bus, a big carved stone, or a sleeping dinosaur?","choices":[
      {"art":"bus","label":"A lost bus","say":"A lost bus! Beep beep! No, this was something much, much older. Dig again!"},
      {"art":"t-rex","label":"Sleeping dinosaur","say":"A sleeping dinosaur! Shh! Don’t wake it! No, this was something people had made. Dig again!"},
      {"art":"rock","label":"Carved stone","right":true,"say":"A big carved stone! Yes! The old city was still hiding down there."}
    ]}
  ],
  "inca-empire-chasquis-and-atahualpa": [
    {"after":2,"type":"choose","title":"Send a message fast!","ask":"You have a message to send far across the mountains. There are no horses here. What is the fastest way? One tired runner, a snail, or lots of runners taking turns?","choices":[
      {"art":"tired-face","label":"One tired runner","say":"One tired runner! Puff, puff! After a while, he needs to rest. How could he get some help?"},
      {"art":"snail","label":"A snail","say":"A snail! It would get there, but maybe after your birthday. And the next one! Try again."},
      {"art":"person-running","label":"Runners in turns","right":true,"say":"Runners taking turns! Yes! Each one runs a short way, so nobody gets too tired."}
    ]},
    {"after":4,"type":"choose","title":"How many potatoes?","ask":"The Incas had to remember lots of numbers, but they didn’t write them on paper. What did they use? Knots in strings, spots on llamas, or piles of snow?","choices":[
      {"art":"llama","label":"Spots on llamas","say":"Spots on llamas! Hold still, llama! But llamas walk away with your numbers. Guess again!"},
      {"art":"knot","label":"Knots in strings","right":true,"say":"Knots in strings! Yes! The knots stay tied, so the numbers stay safe. Let’s look!"},
      {"art":"snowflake","label":"Piles of snow","say":"Piles of snow! Oh no, here comes the sun! Your numbers melt. Try another one!"}
    ]}
  ],
  "spanish-armada-1588": [
    {"after":4,"type":"choose","title":"One thing first!","ask":"Here come the Spanish ships! But a story says the English captain wanted to finish something first. What was it? A bubble bath, a game with balls, or a giant cake?","choices":[
      {"art":"bathtub","label":"A bubble bath","say":"A bubble bath! Splish, splash! Then he would be a very clean captain. But that’s not the story. Guess again!"},
      {"art":"bowling","label":"A ball game","right":true,"say":"A game with balls! Yes! He didn’t want to stop in the middle. Would you?"},
      {"art":"birthday-cake","label":"A giant cake","say":"A giant cake! Yum! But there was no cake in this story. Try another one!"}
    ]},
    {"after":6,"type":"choose","title":"A giant push!","ask":"Something pushed the Spanish ships far away. You can’t see it, but you can feel it on your face! What was it? The wind, a whale, or a robot?","choices":[
      {"art":"wind-face","label":"The wind","right":true,"say":"The wind! Yes! It fills the sails and pushes. Whoosh!"},
      {"art":"whale","label":"A whale","say":"A whale! Whales are big and strong. But you can see a whale! What can’t you see?"},
      {"art":"robot","label":"A robot","say":"A robot! Beep boop! There were no robots then. What can you feel but not see?"}
    ]}
  ],
  "taj-mahal": [
    {"after":2,"type":"choose","title":"Who can carry it?","ask":"The emperor needs big, heavy stones for the beautiful tomb. People work hard, but they need strong helpers. Who can help carry? Cats, elephants, or ducks?","choices":[
      {"art":"cat","label":"Cats","say":"Cats! They would rather take a nap on the stones. Who is bigger and stronger?"},
      {"art":"duck","label":"Ducks","say":"Ducks! Quack! A duck can’t lift a big stone. Try someone much bigger!"},
      {"art":"elephant","label":"Elephants","right":true,"say":"Elephants! Yes! So big, so strong, and very good helpers."}
    ]},
    {"after":5,"type":"choose","title":"The color surprise!","ask":"The Taj Mahal is white. But it looks pink, then white, then gold, all in one day! Why? People paint it each time, the sunlight changes, or it is shy?","choices":[
      {"art":"sunrise","label":"Sunlight changes","right":true,"say":"The sunlight changes! Yes! White stone shows the colors of the light. Let’s see!"},
      {"art":"paintbrush","label":"People paint it","say":"People paint it! Three times a day? Their arms would be so tired! Guess again."},
      {"art":"smiling-face-with-smiling-eyes","label":"It is shy","say":"It is shy! Aww! People can turn pink, but buildings can’t be shy. What else changes all day?"}
    ]}
  ],
  "american-independence-and-statue-of-liberty": [
    {"after":5,"type":"choose","title":"How will it get there?","ask":"The giant statue is in France. It has to cross the whole ocean to America! How would you move it? With balloons, in lots of boxes, or pulled by a whale?","choices":[
      {"art":"balloon","label":"Balloons","say":"Balloons! That would look amazing. But the statue is much too heavy for balloons. What else could work?"},
      {"art":"spouting-whale","label":"A whale","say":"A whale! What a strong helper. But whales don’t know the way to America. Try another idea!"},
      {"art":"package","label":"Lots of boxes","right":true,"say":"Lots of boxes! Yes! A giant thing is easier to move in little pieces. Guess how many boxes!"}
    ]},
    {"after":8,"type":"order","title":"Build the statue!","ask":"Now you are the builder! Can you do the jobs in order? Look for these: put it together in America, build it in France, sail over the ocean, and pack it in boxes. What comes first?","wrong":"Good thinking, but something else has to happen before that. Where did the statue start?","done":"You did it! The Statue of Liberty is standing tall, all the way across the ocean!","choices":[
      {"art":"statue-of-liberty","label":"Put together","place":4,"say":"Put it together! Every piece goes back in its place. Hello, America!"},
      {"art":"hammer","label":"Build it","place":1,"say":"Build it! Bang, bang, bang! The workers made it in France."},
      {"art":"ship","label":"Sail over","place":3,"say":"Sail over the ocean! Up and down go the waves."},
      {"art":"package","label":"Pack it","place":2,"say":"Pack it in boxes! Be careful with her nose!"}
    ]}
  ],
  "french-revolution-1789-to-napoleon": [
    {"after":3,"type":"choose","title":"What about the prison?","ask":"Now the people have the king’s big stone prison. They don’t like it at all! What did they do with it? Paint it pink, take it apart, or give it back to the king?","choices":[
      {"art":"paintbrush","label":"Paint it pink","say":"Paint it pink! That would be funny. But under the paint, it would still be a prison. Try another idea!"},
      {"art":"rock","label":"Take it apart","right":true,"say":"Take it apart! Yes! They wanted that prison to be gone. Let’s see how they did it."},
      {"art":"crown","label":"Give it back","say":"Give it back! Hmm, then the king could use it as a prison again. What else could they do?"}
    ]},
    {"after":6,"type":"choose","title":"Happy holiday, France!","ask":"France still remembers that day, every July. It is a big summer party! What do people watch in the night sky? Snowflakes, fireworks, or a rainbow?","choices":[
      {"art":"fireworks","label":"Fireworks","right":true,"say":"Fireworks! Yes! Whoosh, boom, sparkle! Let’s hear which day it is."},
      {"art":"snowflake","label":"Snowflakes","say":"Snowflakes! So pretty. But July is summer in France, and it’s much too warm for snow. Guess again!"},
      {"art":"rainbow","label":"A rainbow","say":"A rainbow! Lovely colors! But a rainbow needs sunshine, and this party goes on after dark. What else is colorful?"}
    ]}
  ],
  "samuel-slater-mill": [
    {"after":4,"type":"choose","title":"Carry the secret!","ask":"Samuel Slater wants to build the machines in America. But nobody may take drawings away! How can he bring the secret with him? In a backpack, in his head, or with a parrot?","choices":[
      {"art":"backpack","label":"In a backpack","say":"In a backpack! Hmm, the guards could look inside and find the drawings. Where would nobody look?"},
      {"art":"parrot","label":"With a parrot","say":"With a parrot! Uh oh, a parrot might tell the secret to everybody! Can you think of a quieter place?"},
      {"art":"brain","label":"In his head","right":true,"say":"In his head! Yes! Nobody can see what you remember. Let’s see if he could do it."}
    ]},
    {"after":7,"type":"collect","title":"What is made from thread?","ask":"The machines made lots and lots of thread. What can we make with thread? Find three things! Look at the shirt, the spoon, the socks, the rock, and the dress.","done":"You found them all! A shirt, socks, and a dress. Look at your own clothes. Can you see the tiny threads?","choices":[
      {"art":"t-shirt","label":"Shirt","right":true,"say":"A shirt! Yes, it is made of many, many thin threads."},
      {"art":"spoon","label":"Spoon","say":"A spoon! Spoons are hard and shiny. Thread is soft. Look for something soft!"},
      {"art":"socks","label":"Socks","right":true,"say":"Socks! Yes! Soft, warm threads for your toes."},
      {"art":"rock","label":"Rock","say":"A rock! Nobody can sew a rock. Look for something you can wear!"},
      {"art":"dress","label":"Dress","right":true,"say":"A dress! Yes! Thread makes the cloth, and thread sews it together."}
    ]}
  ],
  "haitian-revolution-1791-1804": [
    {"after":3,"type":"choose","title":"What is freedom like?","ask":"Toussaint said freedom is like something with deep roots. Even if someone cuts it down, it can grow back! What was he thinking of? A tree, a candle, or a chair?","choices":[
      {"art":"candle","label":"A candle","say":"A candle! It gives a lovely light. But a candle has no roots, and it can’t grow. What does grow?"},
      {"art":"deciduous-tree","label":"A tree","right":true,"say":"A tree! Yes! Its roots are deep and strong. Let’s hear when he said it."},
      {"art":"chair","label":"A chair","say":"A chair! It has legs, but no roots! Think of something that grows in the ground."}
    ]},
    {"after":6,"type":"choose","title":"The special soup","ask":"Haiti is free! Every New Year’s Day, families there share a special soup. It is warm and orange. What big, round thing is in it? Broccoli, blueberries, or pumpkin?","choices":[
      {"art":"broccoli","label":"Broccoli","say":"Broccoli! Good for you! But broccoli is green, and this soup is orange. Look for something orange!"},
      {"art":"blueberries","label":"Blueberries","say":"Blueberries! Those are small, and they could turn the soup purple! What is big and orange?"},
      {"art":"jack-o-lantern","label":"Pumpkin","right":true,"say":"Pumpkin! Yes! Big, round, and orange. What a tasty way to remember being free."}
    ]}
  ],
  "napoleon-march-to-moscow-1812": [
    {"after":3,"type":"choose","title":"What is Russia’s plan?","ask":"Napoleon wants one big battle, so he can win fast. The Russians know their country is huge! What did their army do? Move back farther and farther, give up right away, or hide under a bed?","choices":[
      {"art":"footprints","label":"Move back","right":true,"say":"Move back! Yes! Now Napoleon has to follow them, on and on. That won’t be fast at all!"},
      {"art":"white-flag","label":"Give up","say":"Give up! That is what Napoleon hoped for. But the Russians had another idea. What could it be?"},
      {"art":"bed","label":"Hide under a bed","say":"Hide under a bed! Ha! A whole army won’t fit under there. Try another idea!"}
    ]},
    {"after":8,"type":"collect","title":"Get ready for winter!","ask":"Napoleon planned a short trip. But now winter is coming, and Russian winters are very cold! What should people wear in the snow? Find four things: a coat, sandals, gloves, a swimsuit, a scarf, and boots.","done":"Coat, gloves, scarf, and boots! You are ready for the snow. But was Napoleon’s army ready?","choices":[
      {"art":"coat","label":"Coat","right":true,"say":"A coat! Yes! Button it all the way up."},
      {"art":"thong-sandal","label":"Sandals","say":"Sandals! Brrr, your toes would be freezing! Save those for the beach. What else would be warm?"},
      {"art":"gloves","label":"Gloves","right":true,"say":"Gloves! Yes! Now your fingers are cozy."},
      {"art":"one-piece-swimsuit","label":"Swimsuit","say":"A swimsuit! That is for splashing in summer. Look for something warm!"},
      {"art":"scarf","label":"Scarf","right":true,"say":"A scarf! Yes! Wrap it around and around."},
      {"art":"hiking-boot","label":"Boots","right":true,"say":"Boots! Yes! Good for stomping through snow."}
    ]}
  ],
  "harriet-tubman-lincoln-and-end-of-slavery": [
    {"after":1,"type":"choose","title":"Which way is north?","ask":"Harriet must go north to be free. She will walk in the dark, so nobody sees her. What can show her the way? An owl, a star, or a clock?","choices":[
      {"art":"owl","label":"An owl","say":"An owl! Owls are awake at night, too. But an owl flies wherever it likes. What stays in the north?"},
      {"art":"glowing-star","label":"A star","right":true,"say":"A star! Yes! One special star always shows where north is. Clever Harriet knew which one."},
      {"art":"mantelpiece-clock","label":"A clock","say":"A clock! A clock tells you what time it is. It can’t tell you which way to walk. Look up high!"}
    ]}
  ],
  "new-zealand-women-vote-1893": [
    {"after":3,"type":"choose","title":"How long is it?","ask":"So many people signed! The women glued all the pages together, end to end. How long was the letter? As long as a bed, as long as a bus, or longer than a football field?","choices":[
      {"art":"bed","label":"A bed","say":"A bed! That is a long letter already. But thousands and thousands of people signed. Think bigger!"},
      {"art":"bus","label":"A bus","say":"A bus! Wow, that is long! But their letter was even longer. Can you guess again?"},
      {"art":"stadium","label":"A football field","right":true,"say":"Longer than a football field! Yes! Can you believe it? Let’s see just how long it was."}
    ]}
  ],
  "how-first-world-war-began-1914": [
    {"after":6,"type":"choose","title":"Something to remember","ask":"Today, people wear something small and red to remember the soldiers. It grew in the fields where they had been. What is it? A shell, a feather, or a flower?","choices":[
      {"art":"hibiscus","label":"A flower","right":true,"say":"A flower! Yes. Red flowers grew there, all over the muddy ground. Let’s hear what they are called."},
      {"art":"spiral-shell","label":"A shell","say":"A shell! Shells are beautiful, but they come from the sea. What grows in a field?"},
      {"art":"feather","label":"A feather","say":"A feather! Feathers grow on birds, not in the ground. What could grow up from the soil?"}
    ]}
  ],
  "christmas-truce-1914": [
    {"after":1,"type":"choose","title":"What is that sound?","ask":"Shh! It is Christmas Eve. The soldiers hear a surprising sound from the other side. What do you think it is? A lion, people singing, or an alarm clock?","choices":[
      {"art":"lion","label":"A lion","say":"A lion! Roar! That would be a surprise! But there were no lions there. Listen again!"},
      {"art":"alarm-clock","label":"An alarm clock","say":"An alarm clock! Ring, ring! No, this sound was much sweeter. What do people do at Christmas?"},
      {"art":"musical-notes","label":"Singing","right":true,"say":"Singing! Yes! Even far from home, it was Christmas. What were they singing?"}
    ]},
    {"after":4,"type":"choose","title":"Time to play!","ask":"Now the soldiers are smiling together. It is a cold winter day, and there is a big, open field. What could they play? Ball, video games, or swimming?","choices":[
      {"art":"video-game","label":"Video games","say":"Video games! Fun! But nobody had invented them yet. What could they play back then?"},
      {"art":"soccer-ball","label":"Ball","right":true,"say":"Ball! Yes! You can play that with anyone, even if you don’t speak the same language."},
      {"art":"person-swimming","label":"Swimming","say":"Swimming! Brrr! It was December, and there was no pool. What would keep them warm?"}
    ]}
  ],
  "gandhis-salt-march-1930": [
    {"after":5,"type":"choose","title":"Where is the salt?","ask":"Salt is hiding in seawater, but you can’t see it! People put seawater in a pan. Now, how can they get the salt out? With a fishing rod, with a magnet, or with the hot sun?","choices":[
      {"art":"sun-with-face","label":"The hot sun","right":true,"say":"The hot sun! Yes! The water slowly dries up, and the salt stays behind. What a clever trick!"},
      {"art":"fishing-pole","label":"A fishing rod","say":"A fishing rod! That is for catching fish. Salt won’t bite a hook! What else could help?"},
      {"art":"magnet","label":"A magnet","say":"A magnet! Magnets pull on iron, but not on salt. What could make the water go away?"}
    ]}
  ],
  "evacuation-of-dunkirk-1940": [
    {"after":1,"type":"choose","title":"A secret place","ask":"People in England are planning a big rescue. The plan must stay secret! Where would you work on it? In a busy playground, in a tunnel, or up on a stage?","choices":[
      {"art":"playground-slide","label":"A playground","say":"A playground! That would be a fun place to work. But everyone would hear the secret! Try somewhere hidden."},
      {"art":"hole","label":"A tunnel","right":true,"say":"A tunnel! Yes! It is hidden and safe down there. Let’s see where the tunnels were."},
      {"art":"microphone","label":"A stage","say":"A stage! Then the whole crowd would hear the plan! Where could nobody see you?"}
    ]},
    {"after":3,"type":"choose","title":"You are the captain!","ask":"The water near the beach is not deep. Big ships would get stuck in the sand! What should you send to pick up the soldiers? A bigger ship, a train, or lots of little boats?","choices":[
      {"art":"passenger-ship","label":"A bigger ship","say":"A bigger ship! It has lots of room. But it would get stuck in the sand, too. What needs less water?"},
      {"art":"locomotive","label":"A train","say":"A train! Choo choo! But there are no train tracks on the sea. What else could go there?"},
      {"art":"motor-boat","label":"Little boats","right":true,"say":"Little boats! Yes, captain! Little boats can float where the water is not deep. Who will come and help?"}
    ]}
  ],
  "navajo-code-talkers-wwii": [
    {"after":2,"type":"choose","title":"Keep it secret!","ask":"You need to send a secret message by radio. But the enemy is listening! What would you do? Talk louder, talk slower, or use words the enemy doesn’t know?","choices":[
      {"art":"speech-balloon","label":"Words nobody knows","right":true,"say":"Words the enemy doesn’t know! Yes! They can listen all day and still not understand. Who knew words like that?"},
      {"art":"megaphone","label":"Talk louder","say":"Talk louder! Then the enemy would hear you even better! Can you think of something more secret?"},
      {"art":"snail","label":"Talk slower","say":"Talk slower! Slow words are easier to understand, for the enemy, too! Try another trick."}
    ]},
    {"after":3,"type":"choose","title":"Make a code word!","ask":"The code talkers needed a secret word for a tank. A tank has a very hard outside, and it crawls along the ground. Which animal is like a tank? A butterfly, a rabbit, or a turtle?","choices":[
      {"art":"butterfly","label":"Butterfly","say":"A butterfly! Butterflies are soft and light, and they fly. What animal has a hard outside?"},
      {"art":"turtle","label":"Turtle","right":true,"say":"A turtle! Yes! It has a hard shell, just like a tank. You would be a great code maker!"},
      {"art":"rabbit","label":"Rabbit","say":"A rabbit! Rabbits are fluffy, and they hop! What animal is hard on the outside?"}
    ]}
  ],
  "rescue-of-danish-jews-1943": [
    {"after":6,"type":"collect","title":"Be a good neighbor","ask":"The families were away in Sweden for a long time. What could a kind neighbor look after for them? Find three things! Look at the cat, a cloud, the plants, a dinosaur, and the house.","done":"The cat, the plants, and the house! What a good neighbor you are. Now, let’s see what the families found when they came home.","choices":[
      {"art":"cat","label":"The cat","right":true,"say":"The cat! Yes! Cats need food, water, and somebody to pet them."},
      {"art":"cloud","label":"A cloud","say":"A cloud! Clouds float away all by themselves. What needs someone to care for it?"},
      {"art":"potted-plant","label":"The plants","right":true,"say":"The plants! Yes! A little water keeps them green."},
      {"art":"sauropod","label":"A dinosaur","say":"A dinosaur! That would be a very big pet! But there are no dinosaurs like that now. What else?"},
      {"art":"house","label":"The house","right":true,"say":"The house! Yes! Keep it safe until the family comes back."}
    ]}
  ],
  "d-day-weather-forecast-and-inflatable-army-1944": [
    {"after":3,"type":"choose","title":"Peek inside the tank!","ask":"From far away, the blow-up tanks look real. But what is inside them? Rocks, air, or water?","choices":[
      {"art":"rock","label":"Rocks","say":"Rocks! That would be a very lumpy tank! Think about a beach ball. What do you blow into it?"},
      {"art":"droplet","label":"Water","say":"Water! Splish, splash! That would make a wobbly tank. What do you blow into a beach ball?"},
      {"art":"balloon","label":"Air","right":true,"say":"Air! Yes! Just like a balloon. So, do you think a blow-up tank is heavy or light?"}
    ]},
    {"after":5,"type":"choose","title":"You are the general!","ask":"The ships are ready to cross the sea. But a big storm is coming, with giant waves! What will you do, General? Wait a bit, go right now, or swim instead?","choices":[
      {"art":"hourglass-not-done","label":"Wait a bit","right":true,"say":"Wait a bit! Good thinking, General! The real general waited, too. But will the storm ever stop?"},
      {"art":"ship","label":"Go right now","say":"Go right now! You are brave! But the giant waves could tip the boats. What would be safer?"},
      {"art":"person-swimming","label":"Swim instead","say":"Swim instead! Oh no, the waves are even bigger when you are in them! Try another plan, General."}
    ]}
  ],
  "berlin-airlift-1948-1949": [
    {"after":3,"type":"collect","title":"Pack the plane!","ask":"You are the pilot! The people in Berlin are hungry. Find three foods to pack! Look at the bread, the sofa, the milk, the horn, and the potatoes.","done":"Bread, milk, and potatoes! Your plane is full of good food. Ready for takeoff!","choices":[
      {"art":"bread","label":"Bread","right":true,"say":"Bread! Yes! The real planes carried flour, so people could bake it."},
      {"art":"couch-and-lamp","label":"Sofa","say":"A sofa! It is soft, but you can’t eat it, and it takes up so much room! Look for food."},
      {"art":"glass-of-milk","label":"Milk","right":true,"say":"Milk! Yes! The real planes carried milk powder. Just add water!"},
      {"art":"trumpet","label":"Horn","say":"A horn! Toot, toot! It makes music, but it won’t fill a hungry tummy. What will?"},
      {"art":"potato","label":"Potatoes","right":true,"say":"Potatoes! Yes! The real planes carried dried ones, because they are lighter."}
    ]},
    {"after":5,"type":"choose","title":"A sweet surprise","ask":"One kind pilot wants to drop candy to the children. It must float down slowly and land softly. What should he tie to it? A bowling ball, a key, or a tiny parachute?","choices":[
      {"art":"bowling","label":"A bowling ball","say":"A bowling ball! Oh no, that would fall with a big thump! What floats down slowly?"},
      {"art":"parachute","label":"A tiny parachute","right":true,"say":"A tiny parachute! Yes! It catches the air and floats down, down, down. Here comes the candy!"},
      {"art":"old-key","label":"A key","say":"A key! That would make the candy drop even faster. What could catch the air?"}
    ]}
  ],
  "montgomery-bus-boycott-1955-1956": [
    {"after":4,"type":"collect","title":"How will they get there?","ask":"No more bus! But people still have to get to work. How can they go? Find two good ways! Walking, a rocket, sharing a car, or a flying saucer.","done":"Walking and sharing cars! That takes a lot of work, and a lot of friends. How long did they keep going?","choices":[
      {"art":"person-walking","label":"Walking","right":true,"say":"Walking! Yes! Step, step, step. Even when it was a long way."},
      {"art":"rocket","label":"Rocket","say":"A rocket! Whoosh! You would fly right past your job and into space! Try something closer to the ground."},
      {"art":"automobile","label":"Sharing a car","right":true,"say":"Sharing a car! Yes! Hop in, everybody! Friends can help friends."},
      {"art":"flying-saucer","label":"Flying saucer","say":"A flying saucer! That is only in make believe stories. What could people really use?"}
    ]},
    {"after":6,"type":"choose","title":"Who can decide?","ask":"Are the bus rules against the biggest laws of the country? Somebody has to decide! Whose job is that? A cook, a judge, or a clown?","choices":[
      {"art":"cook","label":"A cook","say":"A cook! A cook decides what is for dinner. Who decides about laws?"},
      {"art":"clown-face","label":"A clown","say":"A clown! A clown makes us laugh. But this question is serious. Who listens, and then decides what is fair?"},
      {"art":"judge","label":"A judge","right":true,"say":"A judge! Yes! Judges listen to both sides and decide about laws. What will the top judges say?"}
    ]}
  ],
  "cuban-missile-crisis-arkhipov-1962": [
    {"after":4,"type":"choose","title":"What would you say?","ask":"The submarine captain can’t hear any news. He is scared, and he thinks a war has started. What would you tell him? Stay calm, fight right now, or close your eyes?","choices":[
      {"art":"angry-face","label":"Fight now","say":"Fight now! Hmm, but what if there is no war? Fighting could start one! What is a wiser thing to say?"},
      {"art":"see-no-evil-monkey","label":"Close your eyes","say":"Close your eyes! It feels good to hide when you are scared. But then you can’t find out what is true. Try another!"},
      {"art":"relieved-face","label":"Stay calm","right":true,"say":"Stay calm! Yes! Take a slow breath and find out first. Was there someone that wise on board?"}
    ]},
    {"after":6,"type":"choose","title":"No more mix ups!","ask":"Phew! Now the two leaders want to talk quickly next time, before there is trouble. How can they do that? A special line, a letter carried by a snail, or shouting across the sea?","choices":[
      {"art":"snail","label":"A snail","say":"A snail! Cute, but so slow! The letter would take years and years. What is faster?"},
      {"art":"telephone","label":"A special line","right":true,"say":"A special line! Yes! Then a message can get there fast. Talking is better than fighting."},
      {"art":"loudspeaker","label":"Shouting","say":"Shouting! Hello over there! But the ocean is much too wide. Nobody would hear. What else could they do?"}
    ]}
  ],
  "fall-of-the-berlin-wall-1989": [
    {"after":2,"type":"choose","title":"Up, up, and away!","ask":"Two families sewed something very big at home, out of sheets and curtains. Then it carried them up, up, and right over the border! What was it? A giant kite, a balloon, or a superhero cape?","choices":[
      {"art":"balloon","label":"A balloon","right":true,"say":"A balloon! Yes! A huge one, full of hot air. Can you imagine sewing that? Let’s hear more."},
      {"art":"kite","label":"A giant kite","say":"A giant kite! It flies so well! But it would be hard for a whole family to ride on one. Guess again!"},
      {"art":"person-superhero","label":"A cape","say":"A superhero cape! Swoosh! Capes look great, but they can’t really make you fly. What could?"}
    ]},
    {"after":6,"type":"choose","title":"A piece to keep","ask":"Everyone wants to remember this happy night. What could they take home and keep? A snowman, a whole gate, or a little bit of the wall?","choices":[
      {"art":"snowman","label":"A snowman","say":"A snowman! Oh dear, he would melt in the warm house. What would last a long time?"},
      {"art":"door","label":"A whole gate","say":"A whole gate! That is much too big and heavy to carry home. What would fit in your pocket?"},
      {"art":"rock","label":"A bit of wall","right":true,"say":"A bit of the wall! Yes! Small enough for a pocket, and it lasts and lasts."}
    ]}
  ],
  "south-africa-1994-election": [
    {"after":4,"type":"choose","title":"The big day","ask":"At last, new rules say that everyone can vote! Some people have waited their whole lives for this. What did they do on voting day? Stay in bed, stand in long lines, or go surfing?","choices":[
      {"art":"person-in-bed","label":"Stay in bed","say":"Stay in bed! Sleeping is nice. But this was the day they had waited for! What would you do?"},
      {"art":"busts-in-silhouette","label":"Stand in line","right":true,"say":"Stand in line! Yes! Nobody wanted to miss it. How long do you think the lines were?"},
      {"art":"person-surfing","label":"Go surfing","say":"Go surfing! What fun! But the sea will still be there tomorrow. What was special about today?"}
    ]},
    {"after":6,"type":"choose","title":"What will he wear?","ask":"South Africa’s rugby team is playing for a big cup! President Mandela wants to show that the team belongs to everyone. What should he wear? A team shirt, a crown, or a spacesuit?","choices":[
      {"art":"crown","label":"A crown","say":"A crown! Shiny! But Mandela was a president, not a king. What would show he loves the team?"},
      {"art":"astronaut","label":"A spacesuit","say":"A spacesuit! Three, two, one, blast off! It would be hard to clap in those gloves. Try another!"},
      {"art":"t-shirt","label":"A team shirt","right":true,"say":"A team shirt! Yes! It says, we are all on the same team. Let’s see!"}
    ]}
  ],
  "malala-yousafzai-right-to-education": [
    {"after":2,"type":"choose","title":"How can she tell?","ask":"Malala wants the world to know what is happening. But it is not safe to use her own name. What could she do? Write with a secret name, tell only her shoe, or say nothing?","choices":[
      {"art":"notebook","label":"A secret name","right":true,"say":"Write with a secret name! Yes! People can read her words, but they won’t know who wrote them."},
      {"art":"running-shoe","label":"Tell her shoe","say":"Tell her shoe! Ha! A shoe is good at keeping secrets. But it can’t tell the world. Try again!"},
      {"art":"zipper-mouth-face","label":"Say nothing","say":"Say nothing! Sometimes being quiet feels safer. But Malala wanted people to know. How could she tell them?"}
    ]},
    {"after":5,"type":"collect","title":"What helps us learn?","ask":"Malala is well again, and she has something to tell the world! What helps children learn? Find three! Look at the book, the crown, the teacher, the big diamond, and the pen.","done":"A book, a teacher, and a pen! Now listen to what Malala said about them.","choices":[
      {"art":"open-book","label":"Book","right":true,"say":"A book! Yes! It is full of stories and ideas."},
      {"art":"crown","label":"Crown","say":"A crown! It sparkles, but it can’t teach you to read. What could?"},
      {"art":"teacher","label":"Teacher","right":true,"say":"A teacher! Yes! Teachers help us when things are tricky."},
      {"art":"gem-stone","label":"Diamond","say":"A diamond! It is pretty and costs a lot, but it can’t answer your questions. Look again!"},
      {"art":"pen","label":"Pen","right":true,"say":"A pen! Yes! With a pen, you can write down your own ideas."}
    ]}
  ],
  "the-alphabet-phoenician-to-roman": [
    {"after":2,"type":"choose","title":"Make writing easier!","ask":"Hundreds of little pictures are so hard to learn! How could you make writing easier? Draw even more pictures, stop writing, or make one sign for each sound?","choices":[
      {"art":"framed-picture","label":"More pictures","say":"Even more pictures! Then there is even more to learn! Phew! Try another idea."},
      {"art":"ear","label":"Sign for each sound","right":true,"say":"One sign for each sound! Yes! Then you only need a few signs to write any word you can say."},
      {"art":"prohibited","label":"Stop writing","say":"Stop writing! But then there would be no letters and no storybooks! What else could we do?"}
    ]},
    {"after":6,"type":"choose","title":"The secret in letter A","ask":"Our letter A began as a picture of an animal! Here is a clue: turn A upside down, and you see two horns. Which animal is it? A snake, a duck, or an ox?","choices":[
      {"art":"snake","label":"Snake","say":"A snake! Sss! That looks more like a letter S. And it has no horns! Try again."},
      {"art":"duck","label":"Duck","say":"A duck! Quack! Ducks have a beak, but no horns. Look for an animal with horns!"},
      {"art":"ox","label":"Ox","right":true,"say":"An ox! Yes! You spotted the two horns. Well done, detective!"}
    ]}
  ],
  "money-coins-and-paper-currency": [
    {"after":1,"type":"choose","title":"What makes good money?","ask":"Trading fish for bread is tricky! We need money. It should be small, and it should last a long time. What would you use? Shells, snowballs, or watermelons?","choices":[
      {"art":"spiral-shell","label":"Shells","right":true,"say":"Shells! Yes! Small, pretty, hard, and easy to count. Off to the market!"},
      {"art":"snowman-without-snow","label":"Snowballs","say":"Snowballs! Brrr! They would melt, and then you have only a puddle! Pick another one."},
      {"art":"watermelon","label":"Watermelons","say":"Watermelons! Yum, but try fitting one in your pocket! And they go bad. Try again."}
    ]},
    {"after":5,"type":"choose","title":"The coins are too heavy!","ask":"A long string of coins is so heavy! What could people in China carry instead? Leaves from a tree, paper money, or even bigger coins?","choices":[
      {"art":"fallen-leaf","label":"Leaves","say":"Leaves! Nice and light. But anyone could pick a whole tree full and be rich! Guess again."},
      {"art":"coin","label":"Bigger coins","say":"Bigger coins! Oof! Those are even heavier! We want something light."},
      {"art":"page-facing-up","label":"Paper money","right":true,"say":"Paper money! Yes! It is light and easy to carry. What a good idea!"}
    ]}
  ],
  "zero-and-our-numbers": [
    {"after":3,"type":"choose","title":"Find the zero!","ask":"Zero is the number for nothing at all. Which picture shows zero eggs? This nest with eggs, this one egg, or this empty nest?","choices":[
      {"art":"nest-with-eggs","label":"Nest with eggs","say":"The nest with eggs! There are eggs in there, so it isn’t zero. Look for no eggs!"},
      {"art":"empty-nest","label":"Empty nest","right":true,"say":"The empty nest! Yes! No eggs at all. That is zero! But what can a nothing number do?"},
      {"art":"egg","label":"One egg","say":"One egg! That is number one. Zero is even less! Try again."}
    ]},
    {"after":7,"type":"order","title":"Count the wheels!","ask":"Let’s count wheels, and start with zero! A car, a sled, a bicycle, and one wheel all alone. Tap the one with no wheels first, then one, then more and more.","wrong":"Hmm, count the wheels again. Which has the fewest wheels now?","done":"Zero, one, two, four! You can count, and you started with zero!","choices":[
      {"art":"automobile","label":"Car","place":4,"say":"A car! Four wheels. Vroom!"},
      {"art":"bicycle","label":"Bicycle","place":3,"say":"A bicycle! Two wheels. Ring, ring!"},
      {"art":"sled","label":"Sled","place":1,"say":"A sled! Zero wheels. It just slides! Whee!"},
      {"art":"wheel","label":"One wheel","place":2,"say":"One wheel, all alone! That makes one."}
    ]}
  ],
  "chocolate-cacao-to-chocolate-bar": [
    {"after":2,"type":"choose","title":"What were the beans for?","ask":"Cacao beans were small, and everyone wanted them! The Aztecs made drinks from them. What else did they use the beans for? For building houses, for money, or for soft pillows?","choices":[
      {"art":"house","label":"Building houses","say":"For building houses! Such tiny beans would make a very wobbly house! Guess again."},
      {"art":"bed","label":"Soft pillows","say":"For soft pillows! Ouch! Beans are hard and lumpy. Try another one!"},
      {"art":"coin","label":"Money","right":true,"say":"For money! Yes! Imagine paying at the shop with beans!"}
    ]},
    {"after":6,"type":"choose","title":"You are the chocolate maker!","ask":"The first chocolate bars were not as smooth and creamy as ours. What could you add to make chocolate creamy? Milk, onion, or carrot?","choices":[
      {"art":"glass-of-milk","label":"Milk","right":true,"say":"Milk! Yes! Milk makes it soft and creamy. Yum! Let’s go to Switzerland!"},
      {"art":"onion","label":"Onion","say":"Onion! Pee yew! Onion chocolate? That might make you cry! Try another one."},
      {"art":"carrot","label":"Carrot","say":"Carrot! Crunch, crunch! That won’t make it creamy. What else is in the kitchen?"}
    ]}
  ],
  "the-potato-andes-to-europe-and-ireland": [
    {"after":2,"type":"choose","title":"Keep the potatoes!","ask":"High in the mountains, nights are icy and days are sunny. How could farmers keep potatoes for years? Put them in a bath, freeze them and dry them in the sun, or paint them?","choices":[
      {"art":"bathtub","label":"A bath","say":"A bath! Splash! Potatoes left in water go soft and mushy. Try something else!"},
      {"art":"sun","label":"Freeze and dry","right":true,"say":"Freeze them and dry them in the sun! Yes! Dry food lasts much longer. Clever farmers!"},
      {"art":"artist-palette","label":"Paint them","say":"Paint them! What pretty potatoes! But paint won’t keep them good to eat. Guess again!"}
    ]},
    {"after":7,"type":"collect","title":"Dig up your dinner!","ask":"Potatoes grow under the ground. What else does? You are the farmer! Find three foods to dig up. A potato, an apple, a carrot, a banana, and garlic.","done":"You dug up all three! What a good farmer. Now wash off the mud!","choices":[
      {"art":"red-apple","label":"Apple","say":"An apple! Apples grow up high on a tree. Look down under the ground!"},
      {"art":"potato","label":"Potato","right":true,"say":"A potato! Yes! Dig, dig, dig, and there it is!"},
      {"art":"garlic","label":"Garlic","right":true,"say":"Garlic! Yes! It hides under the ground, with green leaves on top."},
      {"art":"banana","label":"Banana","say":"A banana! Bananas hang up high in big bunches. No digging for those! Keep looking."},
      {"art":"carrot","label":"Carrot","right":true,"say":"A carrot! Yes! Pull the green top, and pop, out it comes!"}
    ]}
  ],
  "calendar-and-missing-days-1582": [
    {"after":3,"type":"choose","title":"Fix the calendar!","ask":"Every year has a little bit of a day left over. After four years, the bits make one whole day! What should we do? Tell Earth to hurry, add an extra day, or throw the calendar away?","choices":[
      {"art":"globe-showing-europe-africa","label":"Hurry, Earth!","say":"Hurry up, Earth! Sorry, the Earth doesn’t listen to us! Try another idea."},
      {"art":"wastebasket","label":"Throw it away","say":"Throw it away! But then how would we know when it’s your birthday? Pick another one!"},
      {"art":"calendar","label":"Add a day","right":true,"say":"Add an extra day! Yes! Then the calendar can catch up. Do you know which day it is?"}
    ]},
    {"after":7,"type":"order","title":"Turn the year around!","ask":"A calendar keeps step with the seasons. Can you put them in order? Autumn leaves, a winter snowman, summer sun, and spring flowers. Start with the snowman!","wrong":"Almost! Think about the weather. What comes after this season?","done":"Winter, spring, summer, autumn! You went all the way around the Sun!","choices":[
      {"art":"maple-leaf","label":"Autumn leaves","place":4,"say":"Autumn leaves! Red and gold, falling down."},
      {"art":"snowman","label":"Winter snowman","place":1,"say":"A winter snowman! Brrr! Put on your hat."},
      {"art":"sun-with-face","label":"Summer sun","place":3,"say":"Summer sun! Hot, sunny days. Time to swim!"},
      {"art":"tulip","label":"Spring flowers","place":2,"say":"Spring flowers! The snow melts, and up they come."}
    ]}
  ],
  "food-in-cans-appert-and-can-opener": [
    {"after":2,"type":"choose","title":"Win the big prize!","ask":"Can you keep food fresh and win the prize? What will you try? Hide it under the bed, close it up tight in a jar and cook it, or sing it a song?","choices":[
      {"art":"bed","label":"Under the bed","say":"Hide it under the bed! Uh oh! Soon there would be a very bad smell in your bedroom. Try again."},
      {"art":"jar","label":"Shut in a jar","right":true,"say":"Close it up tight in a jar and cook it! Yes! That’s the prize winner! But why does it work?"},
      {"art":"musical-notes","label":"Sing a song","say":"Sing it a song! La la la! Lovely, but the food still goes bad. Try another one!"}
    ]},
    {"after":5,"type":"choose","title":"How do you open it?","ask":"You are a hungry explorer with a thick metal can. There is no can opener! What do the explorers use? A feather, a spoon, or a hammer?","choices":[
      {"art":"hammer","label":"Hammer","right":true,"say":"A hammer! Yes! Bang, bang, bang! What a lot of work just to get some dinner!"},
      {"art":"feather","label":"Feather","say":"A feather! Tickle, tickle! The can doesn’t laugh, and it doesn’t open. Try again!"},
      {"art":"spoon","label":"Spoon","say":"A spoon! Good for eating the food, but too weak for thick metal. What is stronger?"}
    ]}
  ],
  "the-bicycle-karl-drais-1817": [
    {"after":3,"type":"choose","title":"How does it go?","ask":"Karl’s running machine has a seat and two wheels. But it has no pedals and no motor! How does he make it go? With a sail, with his feet, or with a horse?","choices":[
      {"art":"sailboat","label":"With a sail","say":"With a sail! Whoosh! That’s great for a boat. But Karl’s machine has no sail. Guess again!"},
      {"art":"foot","label":"With his feet","right":true,"say":"With his feet! Yes! That’s why it was called a running machine. Ready, steady, push!"},
      {"art":"horse","label":"With a horse","say":"With a horse! But horses cost too much to feed. Karl wanted to go without one! Try again."}
    ]}
  ],
  "great-stink-london-sewers-1858": [
    {"after":3,"type":"choose","title":"Stop the big stink!","ask":"You are the engineer! Dirty water keeps going into the river. How will you stop the stink for good? Spray perfume, hold your nose, or build big tunnels to take the dirty water away?","choices":[
      {"art":"lotion-bottle","label":"Spray perfume","say":"Spray perfume! Nice, but the dirty water is still there. Soon it would stink again! Try another idea."},
      {"art":"nose","label":"Hold your nose","say":"Hold your nose! You can’t do that all day! And the river is still dirty. What else?"},
      {"art":"hole","label":"Big tunnels","right":true,"say":"Big tunnels! Yes! Now the dirty water has its own way to go. Who will build them?"}
    ]},
    {"after":7,"type":"choose","title":"Who lives here now?","ask":"The river in London is much cleaner now. Which animal might you see swimming there today? A camel, a seal, or a polar bear?","choices":[
      {"art":"seal","label":"Seal","right":true,"say":"A seal! Yes! Seals like to eat fish, so there must be fish there too!"},
      {"art":"camel","label":"Camel","say":"A camel! Camels live in dry, sandy places. What a wet surprise that would be! Guess again."},
      {"art":"polar-bear","label":"Polar bear","say":"A polar bear! They live far away in the icy north. Who else likes to swim?"}
    ]}
  ],
  "the-teddy-bear-1902": [
    {"after":4,"type":"choose","title":"What will she make?","ask":"A shop owner has soft cloth, a needle, and thread. Everyone is talking about the little bear in the picture! What will she make? A drum, a soft toy bear, or a cake?","choices":[
      {"art":"drum","label":"Drum","say":"A drum! Boom, boom! You can’t sew a loud drum from soft cloth. Try another one!"},
      {"art":"birthday-cake","label":"Cake","say":"A cake! Yum! But you don’t make a cake with a needle and thread! Guess again."},
      {"art":"teddy-bear","label":"Soft toy bear","right":true,"say":"A soft toy bear! Yes! Soft and just right for hugs. Where will she put it?"}
    ]}
  ],
  "velcro-george-de-mestral-1941": [
    {"after":2,"type":"choose","title":"Why do burrs stick?","ask":"The burrs stick to the dog’s fur, and they won’t let go! You are the detective. What is their secret? Sticky honey, tiny hooks, or magnets?","choices":[
      {"art":"honey-pot","label":"Sticky honey","say":"Sticky honey! Good guess! But burrs are dry, not gooey. Look closer, detective!"},
      {"art":"hook","label":"Tiny hooks","right":true,"say":"Tiny hooks! Yes! They are so small that you need a microscope to see them well. Let’s look!"},
      {"art":"magnet","label":"Magnets","say":"Magnets! They stick to some metal things. But dogs are not made of metal! Try again."}
    ]},
    {"after":7,"type":"choose","title":"Now you are the inventor!","ask":"George copied an idea from a plant. Now you copy one from an animal! You want shoes that help you swim fast. Whose feet will you copy? A cat, a horse, or a duck?","choices":[
      {"art":"cat","label":"Cat","say":"A cat! Cat feet are soft and quiet, good for sneaking. Who has feet made for swimming?"},
      {"art":"horse","label":"Horse","say":"A horse! Hard hooves are great for running on the ground. Think of an animal that loves water!"},
      {"art":"duck","label":"Duck","right":true,"say":"A duck! Yes! Ducks have wide, flat feet that push the water. You just invented swim fins!"}
    ]}
  ],
  "lego-billund": [
    {"after":1,"type":"choose","title":"Help the carpenter!","ask":"Nobody can buy a big house now. But the carpenter still has small bits of wood. What could he make and sell? Toy ducks, warm socks, or ice cream?","choices":[
      {"art":"duck","label":"Toy ducks","right":true,"say":"Toy ducks! Yes! Small, fun, and made of wood. Quack, quack! What else did he make?"},
      {"art":"socks","label":"Warm socks","say":"Warm socks! Socks made of wood? Ouch, scratchy! Try again."},
      {"art":"ice-cream","label":"Ice cream","say":"Ice cream! Yum! But you can’t make it out of wood. What can you make with wood?"}
    ]},
    {"after":4,"type":"choose","title":"Fix the wobbly bricks!","ask":"The towers fall apart! Bricks should hold tight, but come apart when you want. What would you do? Cover them in honey, wrap them in string, or put tubes inside that grip?","choices":[
      {"art":"honey-pot","label":"Honey","say":"Honey! So sticky! Sticky bricks, sticky hands, sticky floor! Try another idea."},
      {"art":"yarn","label":"String","say":"String! You would have to tie and untie it every time. That’s slow! What else could work?"},
      {"art":"puzzle-piece","label":"Tubes that grip","right":true,"say":"Tubes inside that grip! Yes! They hold on tight, and you can still pull them apart. Click!"}
    ]}
  ],
  "michelangelo-and-sistine-ceiling": [
    {"after":3,"type":"choose","title":"So high up!","ask":"The ceiling is very, very high. How can Michelangelo reach it to paint it? Jump like a kangaroo, build something tall to stand on, or use a very long brush?","choices":[
      {"art":"kangaroo","label":"Jump","say":"Jump like a kangaroo! Boing! It would be hard to paint a face while you bounce. Try another idea!"},
      {"art":"ladder","label":"Build something tall","right":true,"say":"Build something tall! Yes! Then he can climb up and stand close to the ceiling. But for how long?"},
      {"art":"paintbrush","label":"A long brush","say":"A very long brush! Clever! But it would wobble, and he wanted to paint little eyes and fingers. What else?"}
    ]},
    {"after":6,"type":"choose","title":"The ceiling detective","ask":"Hundreds of years went by. The bright ceiling slowly turned dark! Detective, what made it so dark? Smoke from candles, chocolate, or ink from an octopus?","choices":[
      {"art":"octopus","label":"Octopus ink","say":"Octopus ink! An octopus on the ceiling? That would be a surprise! Look for something you might see inside a church."},
      {"art":"chocolate-bar","label":"Chocolate","say":"Chocolate! Yum! But nobody can throw chocolate that high. What floats up all by itself?"},
      {"art":"candle","label":"Candle smoke","right":true,"say":"Candle smoke! Yes, detective! Smoke floats up, and it leaves dark dust called soot. Can anyone clean it?"}
    ]}
  ],
  "shakespeare-globe-and-first-folio-1623": [
    {"after":4,"type":"choose","title":"Save the plays!","ask":"Shakespeare’s plays are on loose papers. They could get lost forever! How would you save them? Teach them to a parrot, print them in a book, or make paper hats?","choices":[
      {"art":"parrot","label":"Teach a parrot","say":"Teach a parrot! Squawk! Parrots can learn some words, but not whole plays. Try another idea!"},
      {"art":"top-hat","label":"Make paper hats","say":"Make paper hats! Very fancy! But then nobody could read the plays. How could lots of people read them?"},
      {"art":"closed-book","label":"Print a book","right":true,"say":"Print a book! Yes! Then many people can have the plays and keep them safe. Who did it?"}
    ]},
    {"after":6,"type":"collect","title":"Put on a play!","ask":"Let’s put on a play, just like long ago! Remember, there was no electricity. Find four things you could use: masks, a light bulb, a crown, a drum, a television, and a trumpet.","done":"Masks, a crown, a drum, and a trumpet! Everyone is ready. Let the play begin!","choices":[
      {"art":"performing-arts","label":"Masks","right":true,"say":"Masks! Yes! One is happy, and one is sad. Who will you be?"},
      {"art":"light-bulb","label":"Light bulb","say":"A light bulb! Light bulbs need electricity. Long ago, the sun lit up the stage. What else can you find?"},
      {"art":"crown","label":"Crown","right":true,"say":"A crown! Yes! Now you can play a king or a queen."},
      {"art":"drum","label":"Drum","right":true,"say":"A drum! Yes! Boom, boom! Here comes the army!"},
      {"art":"television","label":"Television","say":"A television! Nobody had invented it yet. Look for something older."},
      {"art":"trumpet","label":"Trumpet","right":true,"say":"A trumpet! Yes! Toot, toot! The play is starting!"}
    ]}
  ],
  "sequoyah-and-cherokee-writing-system": [
    {"after":3,"type":"choose","title":"A better idea","ask":"A picture for every word is too much to remember! What else could Sequoyah try? Draw even more pictures, make a mark for each sound, or only write about cats?","choices":[
      {"art":"framed-picture","label":"More pictures","say":"More pictures! Oh no, there are already thousands! Nobody could remember them all. What would be fewer?"},
      {"art":"cat","label":"Only cats","say":"Only cats! Meow! That would be easy, but people want to write about other things, too. Try again!"},
      {"art":"ear","label":"A mark for sounds","right":true,"say":"A mark for each sound! Yes! There are many, many words, but not so many sounds. Let’s see if it works."}
    ]},
    {"after":6,"type":"choose","title":"A giant name","ask":"Something giant in America may be named after Sequoyah! Here is a clue. It starts as a tiny seed. What is it? A tree, a whale, or a mountain?","choices":[
      {"art":"deciduous-tree","label":"A tree","right":true,"say":"A tree! Yes! A tiny seed can become a giant tree. This kind is one of the biggest of all!"},
      {"art":"whale","label":"A whale","say":"A whale! Whales are giant! But a whale starts as a baby whale, not a seed. What grows from a seed?"},
      {"art":"mountain","label":"A mountain","say":"A mountain! That is really giant! But you can’t plant a mountain. What could you plant?"}
    ]}
  ],
  "beethovens-ninth-symphony-1824": [
    {"after":2,"type":"choose","title":"How can we talk?","ask":"Beethoven can’t hear his friends anymore. But he can still see very well! How can they tell him things? Whisper, write it down, or ring a bell?","choices":[
      {"art":"shushing-face","label":"Whisper","say":"Whisper! A whisper is even harder to hear. Remember, Beethoven can still see. What could he look at?"},
      {"art":"memo","label":"Write it down","right":true,"say":"Write it down! Yes! Then he can read it with his eyes. What did they write in?"},
      {"art":"bell","label":"Ring a bell","say":"Ring a bell! Ding, ding! But he can’t hear the bell, either. How could his eyes help him?"}
    ]},
    {"after":5,"type":"choose","title":"Help Beethoven!","ask":"The music is over. Everybody is clapping! But Beethoven is looking the other way, and he can’t hear them. How can a singer help? Turn him around, clap louder, or play a trumpet?","choices":[
      {"art":"clapping-hands","label":"Clap louder","say":"Clap louder! That is kind! But he can’t hear it, even if it is very loud. What could he see?"},
      {"art":"trumpet","label":"Play a trumpet","say":"Play a trumpet! Toot! But he can’t hear that, either. Could he use his eyes?"},
      {"art":"clockwise-vertical-arrows","label":"Turn him around","right":true,"say":"Turn him around! Yes! Then he can see all the happy people. What a kind idea!"}
    ]}
  ],
  "louis-braille-and-raised-dot-writing": [
    {"after":3,"type":"choose","title":"Reading in the dark","ask":"Soldiers wanted to read notes at night, with no light at all. Their eyes couldn’t help, but their fingers could! What did they use? Bright colors, bumpy dots, or a mirror?","choices":[
      {"art":"game-die","label":"Bumpy dots","right":true,"say":"Bumpy dots! Yes! Fingers can feel little bumps, even in the dark. Who showed this to Louis?"},
      {"art":"artist-palette","label":"Bright colors","say":"Bright colors! Beautiful! But in the dark, you can’t see colors, and your fingers can’t feel them. What could fingers feel?"},
      {"art":"mirror","label":"A mirror","say":"A mirror! In the dark, a mirror shows nothing at all. What could your fingers feel?"}
    ]},
    {"after":6,"type":"choose","title":"Find the dots!","ask":"Be a detective! Blind people need to know which button to press. So some buttons have braille dots next to them. Where could you find some? On a fish, on a cloud, or in an elevator?","choices":[
      {"art":"fish","label":"On a fish","say":"On a fish! Fish have fins and scales, but no buttons! Where do you press a button?"},
      {"art":"elevator","label":"In an elevator","right":true,"say":"In an elevator! Yes, detective! Next time you ride in one, look for the little dots."},
      {"art":"cloud","label":"On a cloud","say":"On a cloud! That is too high to reach, and there are no buttons up there. Look somewhere closer!"}
    ]}
  ],
  "edisons-phonograph-1877": [
    {"after":4,"type":"choose","title":"What will we hear?","ask":"Edison shouted a song about a lamb. Now he puts the needle back at the start and turns the handle again. What will come out? A real lamb, soap bubbles, or his own voice?","choices":[
      {"art":"ewe","label":"A real lamb","say":"A real lamb! Baa! That would be a magic machine! But there is no lamb inside. What did the needle write down?"},
      {"art":"speaking-head","label":"His own voice","right":true,"say":"His own voice! Yes! The tiny dents saved the sound. Nobody had ever done that before!"},
      {"art":"bubbles","label":"Soap bubbles","say":"Soap bubbles! Pop, pop! Pretty, but there is no soap in this machine. What did Edison put into it?"}
    ]},
    {"after":7,"type":"order","title":"Record your voice!","ask":"Now you can use Edison’s machine! What happens first, next, and last? Listen to your voice, talk into the machine, and the needle makes dents.","wrong":"Almost! Think about it. Before the machine can save a sound, somebody has to make one.","done":"Hooray! You saved your voice! What would you say to the machine?","choices":[
      {"art":"ear","label":"Listen","place":3,"say":"Listen! Out comes your voice. Hello, hello!"},
      {"art":"speaking-head","label":"Talk","place":1,"say":"Talk! Say something funny, nice and loud."},
      {"art":"sewing-needle","label":"Needle makes dents","place":2,"say":"The needle makes dents! Each tiny dent helps save your sound."}
    ]}
  ],
  "theft-of-the-mona-lisa-1911": [
    {"after":5,"type":"choose","title":"The empty wall","ask":"The Mona Lisa is gone! When the museum opens again, there is only an empty space. What did people do? Come to look at the empty space, paint the wall pink, or stay away?","choices":[
      {"art":"eyes","label":"Look at nothing","right":true,"say":"Look at the empty space! Yes! Isn’t that funny? Everybody wanted to see where she used to be."},
      {"art":"paintbrush","label":"Paint the wall","say":"Paint the wall pink! The museum wouldn’t like that! What else might curious people do?"},
      {"art":"house","label":"Stay away","say":"Stay away! You might think so, with no painting to see. But people were very curious! Guess again."}
    ]},
    {"after":6,"type":"choose","title":"You are the detective!","ask":"Where did the painting go? Here are two clues! The man who took it was from Italy. Leonardo was from Italy, too. Where should we look? On the moon, under the sea, or in Italy?","choices":[
      {"art":"full-moon","label":"On the moon","say":"On the moon! Nobody had been to the moon yet, not even a thief! Think about the clues."},
      {"art":"water-wave","label":"Under the sea","say":"Under the sea! Oh no, the painting would get all wet! Think about the two clues again."},
      {"art":"pizza","label":"In Italy","right":true,"say":"In Italy! Yes, detective! That is the land where pizza comes from. How long did it take to find her?"}
    ]}
  ]
}
};

// The stories in the listening version, and their "detective moments".
// Story text comes from ../stories.js; everything here is extra. "after" is the page number a moment follows.
// Every ask / say line is spoken: after changing one, run tools/make_audio.py.
window.LISTEN = {
  "voice": "af_heart",
  "ui": {
    "home": "Hello! Which story would you like?",
    "end": "The end! Would you like another story?"
  },
  "stories": [
    {
      "id": "james-lind-scurvy-1747",
      "theme": "sea",
      "cover": 6,
      "moments": [
        {
          "after": 5,
          "type": "choose",
          "title": "You are the doctor!",
          "ask": "Now you are the doctor! Which one do you think will make the sailors better? Cider, vinegar, seawater, or oranges and lemons?",
          "choices": [
            { "art": "cider", "label": "Cider", "say": "Cider! Good guess. Those two sailors got a tiny bit better, but they were still sick. Try another one!" },
            { "art": "vinegar", "label": "Vinegar", "say": "Vinegar! Sour, like a lemon. But those sailors stayed sick. Try another one!" },
            { "art": "seawater", "label": "Seawater", "say": "Seawater! Yuck, so salty! Those sailors stayed sick. Try another one!" },
            { "art": "citrus", "label": "Oranges and lemons", "right": true, "say": "Oranges and lemons! Yes! Let’s see what happened to those two sailors." }
          ]
        },
        {
          "after": 8,
          "type": "collect",
          "title": "Pack the ship!",
          "ask": "You are going on a long trip at sea. Find the three foods that are full of vitamin C, and pack them on your ship!",
          "done": "Hooray! Your ship is packed. No scurvy for your sailors!",
          "choices": [
            { "art": "biscuit", "label": "Dry biscuit", "say": "A dry biscuit! It lasts a long time, but it has no vitamin C." },
            { "art": "strawberry", "label": "Strawberry", "right": true, "say": "A strawberry! Yes, it’s full of vitamin C!" },
            { "art": "meat", "label": "Salted meat", "say": "Salted meat! Sailors ate lots of it. But it didn’t stop scurvy." },
            { "art": "broccoli", "label": "Broccoli", "right": true, "say": "Broccoli! Yes! Lots of vitamin C, and it isn’t even a fruit!" },
            { "art": "pepper", "label": "Red pepper", "right": true, "say": "A red pepper! Yes, it’s full of vitamin C!" }
          ]
        }
      ]
    },
    {
      "id": "london-cholera-1854",
      "theme": "brick",
      "cover": 3,
      "moments": [
        {
          "after": 3,
          "type": "map",
          "title": "Be a detective!",
          "ask": "Now you are the detective! Every red dot is a home where someone got sick. The blue pumps are where people get water. Which pump do you think is the bad one?",
          "wrong": "Hmm. There are only a few dots near this pump. Which pump has the most dots around it?",
          "right": "You found it! So many dots, all around one pump. That is just what Doctor Snow saw!"
        },
        {
          "after": 4,
          "type": "choose",
          "title": "A puzzle!",
          "ask": "Here is a puzzle. Right next to the bad pump, there was a brewery, a place that makes beer. But the workers there didn’t get sick! Why not? Did they wear warm hats? Did they hold their noses? Or did they drink something else?",
          "choices": [
            { "art": "hat", "label": "Warm hats", "say": "Warm hats! That’s a funny idea. But a hat can’t stop bad water. Try another one!" },
            { "art": "nose", "label": "Held their noses", "say": "They held their noses! Most doctors thought bad smells made people sick. But it wasn’t the smell. Try another one!" },
            { "art": "mug", "label": "Drank something else", "right": true, "say": "They drank something else! Yes! You think like Doctor Snow. Let’s find out what they drank." }
          ]
        }
      ]
    },
    {
      "id": "sinking-and-recovery-of-the-vasa",
      "theme": "deep",
      "cover": 1,
      "moments": [
        {
          "after": 5,
          "type": "ship",
          "title": "Can you fix the ship?",
          "ask": "Can you make a ship that stays up? Put heavy stones at the bottom, or take cannons off the top. Then blow the wind!",
          "wrong": "Whoosh! Over it goes, just like the Vasa! Try more stones down low, or fewer cannons up high.",
          "right": "Hooray! It leans, but it stays up! Heavy things down low keep a ship steady."
        }
      ]
    }
  ]
};

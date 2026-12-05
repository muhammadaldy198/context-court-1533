// cases.js — the 12 case files. Each sentence contains one invented word ({word});
// the evidence phrases inside the sentence prove exactly one of the four meanings.
window.CASES = [
  {
    word: "torvane", pos: "noun",
    sentence: "Because the bridge was closed, Mara took the {word} across the river, and it floated her car to the far bank in ten minutes.",
    evidence: ["floated her car", "across the river", "far bank"],
    options: [
      "a ferry that carries cars across water",
      "a tunnel running under a river",
      "a ticket for crossing a bridge",
      "a map of roads along a river"
    ],
    answer: 0, meaning: "a car ferry",
    why: "It floated her car across the river to the far bank — only a ferry carries a car over water."
  },
  {
    word: "plim", pos: "verb",
    sentence: "Jonah plimmed the wet shirt over the railing so the sun and wind could dry it by noon.",
    evidence: ["wet shirt", "over the railing", "sun and wind could dry it"],
    options: [
      "washed something in soapy water",
      "folded something into a drawer",
      "hung something out to dry",
      "tore something into strips"
    ],
    answer: 2, meaning: "to hang out to dry",
    why: "A wet shirt over a railing in sun and wind is being hung out to dry, not washed or folded."
  },
  {
    word: "grelp", pos: "noun",
    sentence: "The soup needed grelp, so Ana squeezed a lemon into the pot until the broth tasted bright and sour.",
    evidence: ["squeezed a lemon", "bright and sour"],
    options: [
      "a sour, lemony seasoning",
      "a pinch of salt",
      "a handful of chopped herbs",
      "a splash of cream"
    ],
    answer: 0, meaning: "a sour lemony seasoning",
    why: "She added it by squeezing a lemon until the broth tasted sour — grelp is the sour seasoning."
  },
  {
    word: "vostle", pos: "verb",
    sentence: "The toddler vostled toward his mother, taking wobbly steps and grabbing the sofa whenever he nearly fell.",
    evidence: ["wobbly steps", "nearly fell"],
    options: [
      "ran at full speed",
      "walked unsteadily, almost falling",
      "crawled on hands and knees",
      "jumped up and down"
    ],
    answer: 1, meaning: "to walk unsteadily",
    why: "Wobbly steps and nearly falling describe unsteady walking — he is upright, not crawling or running."
  },
  {
    word: "quindle", pos: "noun",
    sentence: "Before the guests arrived, Priya lit the quindle on the table; its wax melted slowly around a small, steady flame.",
    evidence: ["lit the", "wax melted", "steady flame"],
    options: [
      "a glass vase of flowers",
      "a folded cloth napkin",
      "a bowl of fruit",
      "a wax candle"
    ],
    answer: 3, meaning: "a wax candle",
    why: "It is lit, its wax melts, and it holds a flame — the quindle can only be a candle."
  },
  {
    word: "brask", pos: "adjective",
    sentence: "The brask soup burned Leo's tongue, so he blew on every spoonful and waited for it to cool.",
    evidence: ["burned Leo's tongue", "waited for it to cool"],
    options: [
      "very salty",
      "extremely hot",
      "thick and creamy",
      "full of spices"
    ],
    answer: 1, meaning: "extremely hot",
    why: "It burned his tongue and he waited for it to cool — brask means hot, not salty or spicy."
  },
  {
    word: "solm", pos: "verb",
    sentence: "To solm the tent against the storm, they drove stakes into the ground and tightened every rope.",
    evidence: ["against the storm", "drove stakes", "tightened every rope"],
    options: [
      "to pack something away",
      "to decorate something with flags",
      "to fasten something down securely",
      "to carry something uphill"
    ],
    answer: 2, meaning: "to fasten down securely",
    why: "Stakes in the ground and tightened ropes against a storm mean fastening the tent down."
  },
  {
    word: "halvet", pos: "noun",
    sentence: "She dropped her keys into the halvet by the door, where they clinked against the coins resting in its shallow bowl.",
    evidence: ["dropped her keys into", "coins", "shallow bowl"],
    options: [
      "a shallow bowl for keys and coins",
      "a hook for hanging coats",
      "a mat for wiping shoes",
      "a lock on a front door"
    ],
    answer: 0, meaning: "a shallow key bowl",
    why: "Keys and coins rest inside its shallow bowl — a halvet holds small things by the door."
  },
  {
    word: "tessel", pos: "verb",
    sentence: "The librarian tesseled the returned books by subject, placing history on one shelf and poetry on another.",
    evidence: ["by subject", "history on one shelf", "poetry on another"],
    options: [
      "to repair a torn cover",
      "to read a book aloud",
      "to sort things into groups",
      "to stamp a due date"
    ],
    answer: 2, meaning: "to sort into groups",
    why: "History goes on one shelf and poetry on another — she is sorting the books by subject."
  },
  {
    word: "wexen", pos: "adjective",
    sentence: "After three nights without sleep, the nurse felt wexen, her eyelids heavy and her thoughts slow.",
    evidence: ["three nights without sleep", "eyelids heavy"],
    options: [
      "wide awake and alert",
      "completely exhausted",
      "hungry and thirsty",
      "calm and cheerful"
    ],
    answer: 1, meaning: "completely exhausted",
    why: "Three nights without sleep and heavy eyelids prove exhaustion, not alertness or hunger."
  },
  {
    word: "prindle", pos: "noun",
    sentence: "The mechanic used a prindle to loosen the rusted bolt, turning its handle until the metal finally gave way.",
    evidence: ["loosen the rusted bolt", "turning its handle"],
    options: [
      "a spray that dissolves rust",
      "a hammer for striking metal",
      "a cloth for wiping grease",
      "a wrench-like tool for turning bolts"
    ],
    answer: 3, meaning: "a wrench-like tool",
    why: "Turning its handle loosens the bolt — a prindle grips and turns bolts like a wrench."
  },
  {
    word: "skarn", pos: "noun",
    sentence: "The old map marked a skarn where the road ended: a steep drop to the sea far below, with no path down.",
    evidence: ["road ended", "steep drop", "no path down"],
    options: [
      "a sandy beach",
      "a steep cliff",
      "a harbour for boats",
      "a bridge over water"
    ],
    answer: 1, meaning: "a steep cliff",
    why: "The road ends at a steep drop to the sea with no path down — that is a cliff, not a beach or harbour."
  }
];

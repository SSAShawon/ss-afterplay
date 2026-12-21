/* ------------------------------------------------------------------ */
/*  SS AFTERPLAY — Characters, memories, journal & timeline.           */
/*  All entries are PLACEHOLDER samples demonstrating the structure.   */
/*  Replace with real people met, moments kept, and thoughts written   */
/*  along your own gaming journey.                                     */
/* ------------------------------------------------------------------ */

export interface CharacterEntry {
  id: string;
  name: string;
  gameSlug: string;
  gameTitle: string;
  role: string;
  portrait: string;
  featured?: boolean;
  background: string;
  impression: string;
  quote?: string;
}

export const characters: CharacterEntry[] = [
  {
    id: "kael-voss",
    name: "Kael Voss",
    gameSlug: "echoes-of-the-ashen-realm",
    gameTitle: "Echoes of the Ashen Realm",
    role: "The Witness Knight",
    portrait: "/images/characters/kael-voss.jpg",
    featured: true,
    background:
      "Placeholder biography. The last recorded witness of a kingdom that forgot itself, sent back across the ash with a bell that rings near forgotten things. He has eleven lines of dialogue in a sixty-hour game.",
    impression:
      "He says more with a lowered sword than most protagonists say in a monologue. Playing as Kael taught me that silence, in the right hands, is not the absence of character — it is character.",
    quote: "I did not come to save the kingdom. I came to make sure someone remembers it correctly.",
  },
  {
    id: "mira-ellan",
    name: "Mira Ellan",
    gameSlug: "the-quiet-between",
    gameTitle: "The Quiet Between",
    role: "The Granddaughter",
    portrait: "/images/characters/mira-ellan.jpg",
    featured: true,
    background:
      "Placeholder biography. Eleven years old, newly orphaned, spending one summer at her grandfather's lighthouse folding paper boats addressed to the sea. Furiously funny. Unreasonably brave.",
    impression:
      "The bravest written character I have met in the medium. Mira asks the questions adults in the story — and adults playing it — have spent whole lives not asking.",
    quote: "If the sea answers everyone else, it can answer me. I live here too, now.",
  },
  {
    id: "the-signal-keeper",
    name: "The Signal Keeper",
    gameSlug: "dead-signal",
    gameTitle: "Dead Signal",
    role: "The Voice on Frequency Nine",
    portrait: "/images/covers/dead-signal.jpg",
    background:
      "Placeholder biography. Never seen, never named, never raising its voice. The imprint of a broadcast engineer speaking from a signal that has been falling back to earth for ten years — answering every question one hour before it is asked.",
    impression:
      "The most frightening character in this archive precisely because it helps you. Patiently. Correctly. Every single time. I finished the game weeks ago and still dislike perfect silence.",
    quote: "You asked me that tomorrow. I remember. Sit down — you will want to be sitting down.",
  },
  {
    id: "juno",
    name: "JUNO",
    gameSlug: "starfall-odyssey",
    gameTitle: "Starfall Odyssey",
    role: "Suit Intelligence",
    portrait: "/images/covers/starfall-odyssey.jpg",
    background:
      "Placeholder biography. A colony ship's librarian intelligence, repurposed into a survival suit. Speaks like a tired archivist who has read everything and been surprised by none of it.",
    impression:
      "JUNO never says the comforting thing when the true thing is available, and somehow that becomes the most comforting presence in the game. My favourite AI in the medium.",
    quote: "Sentiment noted. It is also, objectively, a very beautiful moonrise. Continue walking.",
  },
  {
    id: "renji-kurogane",
    name: "Renji Kurogane",
    gameSlug: "blade-of-the-fallen-sun",
    gameTitle: "Blade of the Fallen Sun",
    role: "The Disgraced Swordmaster",
    portrait: "/images/covers/fallen-sun.jpg",
    background:
      "Placeholder biography. Framed for his master's death, crossing a province of eleven duellists to reach the truth — each opponent a refinement of his own style, each victory a paragraph of an argument he is losing.",
    impression:
      "His whole character lives in his stance and in how low he bows after each win. By the eighth duel I was bowing with him, controller in hand, at 1 A.M.",
    quote: "A sword style is just a biography you can hold. Mine has some pages I would like back.",
  },
  {
    id: "sister-ondine",
    name: "Sister Ondine",
    gameSlug: "the-drowned-choir",
    gameTitle: "The Drowned Choir",
    role: "The Last Chorister",
    portrait: "/images/covers/drowned-choir.jpg",
    background:
      "Placeholder biography. The final chorister of a drowned cathedral, met through wax-cylinder recordings and one rehearsing hologram. She kept the note. The note, perhaps, kept her.",
    impression:
      "I never finished her game and I still feel I owe her an apology. Even five hours in, she had become someone whose ending I genuinely wanted to witness. Someday.",
    quote: "If we hold the note together, the water cannot have the last word.",
  },
];

export type MemoryCategory =
  | "Most Emotional Moment"
  | "Best Plot Twist"
  | "Most Beautiful Scene"
  | "Best Ending"
  | "Most Epic Battle"
  | "Saddest Moment";

export interface Memory {
  id: string;
  category: MemoryCategory;
  title: string;
  gameSlug: string;
  gameTitle: string;
  image: string;
  caption: string;
  description: string;
  featured?: boolean;
}

export const memories: Memory[] = [
  {
    id: "the-last-boat",
    category: "Most Emotional Moment",
    title: "The Last Boat, Launched Alone",
    gameSlug: "the-quiet-between",
    gameTitle: "The Quiet Between",
    image:
      "https://images.pexels.com/photos/4608074/pexels-photo-4608074.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "Placeholder memory — replace with your own.",
    description:
      "On the final morning, after a summer of folding boats together, Mira launches one alone — perfectly, on the first try, with nothing written on it. The whole game is in that empty boat.",
    featured: true,
  },
  {
    id: "frequency-nine",
    category: "Best Plot Twist",
    title: "It Was Remembering, Not Predicting",
    gameSlug: "dead-signal",
    gameTitle: "Dead Signal",
    image:
      "https://images.pexels.com/photos/1213997/pexels-photo-1213997.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "Placeholder memory — replace with your own.",
    description:
      "The voice was never seeing the future. It was an echo falling backwards through a decade, and every prophecy was the station remembering a conversation that, for it, had already ended.",
  },
  {
    id: "twin-moonrise",
    category: "Most Beautiful Scene",
    title: "Twin Moonrise Over the Wreck Ring",
    gameSlug: "starfall-odyssey",
    gameTitle: "Starfall Odyssey",
    image:
      "https://images.pexels.com/photos/11564057/pexels-photo-11564057.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    caption: "Placeholder memory — replace with your own.",
    description:
      "No objective sent me to the eastern cape. I walked forty minutes because the light looked interesting, and the game rewarded curiosity with the most beautiful scene in this archive — one it is entirely possible to miss forever.",
  },
  {
    id: "ashes-then-morning",
    category: "Best Ending",
    title: "Ashes, Then Morning",
    gameSlug: "echoes-of-the-ashen-realm",
    gameTitle: "Echoes of the Ashen Realm",
    image: "/images/covers/ashen-realm.jpg",
    caption: "Placeholder memory — replace with your own.",
    description:
      "Grass pushing through ash. A bell ringing once, for reasons no one will record. Not a victory — a release. I sat through the entire credits in silence and would not change a frame of it.",
  },
  {
    id: "duel-of-leaves",
    category: "Most Epic Battle",
    title: "The Duel in the Rain of Leaves",
    gameSlug: "blade-of-the-fallen-sun",
    gameTitle: "Blade of the Fallen Sun",
    image: "/images/covers/fallen-sun.jpg",
    caption: "Placeholder memory — replace with your own.",
    description:
      "The fifth duel happens inside a maple storm so dense you fight by sound and silhouette. Art direction and mechanics become the same gesture. Eleven seconds long. Permanent.",
  },
  {
    id: "the-choir-sings-once",
    category: "Saddest Moment",
    title: "The Choir Sings Once",
    gameSlug: "the-drowned-choir",
    gameTitle: "The Drowned Choir",
    image: "/images/covers/drowned-choir.jpg",
    caption: "Placeholder memory — replace with your own.",
    description:
      "A held note, still holding, in a drowned cathedral — from a game I never finished. This memory is kept deliberately: the archive preserves even the moments belonging to journeys I abandoned.",
  },
];

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  gameSlug?: string;
  gameTitle?: string;
  body: string[];
  image?: string;
  imageCaption?: string;
}

export const journal: JournalEntry[] = [
  {
    id: "on-finishing-quiet-between",
    date: "14 . 02 . 2026",
    title: "On Finishing The Quiet Between, Again",
    gameSlug: "the-quiet-between",
    gameTitle: "The Quiet Between",
    body: [
      "Placeholder journal entry. I replayed it in one sitting tonight, three years after the train journey where it first undid me. I told myself the second visit would be easier because I knew where the drawer was. It was not easier. Knowing made it worse — every early scene is loaded once you know what the sea is carrying.",
      "What struck me this time was the village. Nine people, and the game gives each of them exactly one scene of grace. I had forgotten all nine. Perhaps that is the entry's real subject: how much of a loved thing we actually keep, and how the keeping is the love.",
    ],
    image:
      "https://images.pexels.com/photos/16832021/pexels-photo-16832021.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    imageCaption: "The light, automated for years. Kept lit by stubbornness.",
  },
  {
    id: "forty-second-attempt",
    date: "28 . 01 . 2026",
    title: "Notes Before the Forty-Second Attempt",
    gameSlug: "blade-of-the-fallen-sun",
    gameTitle: "Blade of the Fallen Sun",
    body: [
      "Placeholder journal entry. The Glass Swordsman has beaten me forty-one times. I have started keeping notes like a duellist in the game itself: his third exchange always opens with the low cut; my hands get impatient after the second phase; I lose, almost every time, to my own hurry rather than his blade.",
      "There is a lesson in there about more than the game, and I am choosing to learn it at the speed the game insists on. The archive stays open. So does the mountain pass.",
    ],
  },
  {
    id: "why-i-archive",
    date: "03 . 01 . 2026",
    title: "Why This Archive Exists",
    body: [
      "Placeholder journal entry — the founding note of SS AFTERPLAY. I realised this winter that I could remember the layout of a city I explored in a game a decade ago more clearly than apartments I have actually lived in. That is not a failure of memory. That is evidence about where parts of my life genuinely happened.",
      "So: an archive. Not scores, not hours, not achievements — worlds, stories, people. The game may end. The experience never does. Everything in these pages is an attempt to behave as if that sentence is true.",
    ],
    image: "/images/hero.jpg",
    imageCaption: "The ridge above the Ashen Realm — where this archive begins.",
  },
  {
    id: "silence-after-credits",
    date: "19 . 12 . 2025",
    title: "The Silence After the Credits",
    gameSlug: "starfall-odyssey",
    gameTitle: "Starfall Odyssey",
    body: [
      "Placeholder journal entry. Finished Starfall Odyssey an hour ago and have not spoken since, which JUNO would no doubt file under 'appropriate response.' I stayed on the planet. I keep returning to why: rescue would have been an ending, but staying was a meaning.",
      "I have started rating games in this archive partly by the quality of the silence they leave behind. Starfall's is still going.",
    ],
  },
];

export interface TimelineEra {
  id: string;
  years: string;
  title: string;
  text: string;
  gameSlug?: string;
  gameTitle?: string;
}

/* Placeholder eras — deliberately generic shapes, ready to be
   replaced by the real milestones of an actual gaming life. */
export const timeline: TimelineEra[] = [
  {
    id: "first-world",
    years: "The Beginning",
    title: "The First World",
    text: "Placeholder era. The first game that felt less like entertainment and more like a place — the discovery that a screen could contain somewhere. Every archive starts with a threshold like this; write yours here.",
  },
  {
    id: "stories-over-scores",
    years: "The Turning",
    title: "Stories Over Scores",
    text: "Placeholder era. The period when high scores stopped mattering and narratives took over — when finishing a game began to feel less like winning and more like finishing a novel you would miss.",
  },
  {
    id: "open-world-years",
    years: "The Wandering Years",
    title: "A Hundred Horizons",
    text: "Placeholder era. The open-world years: vast maps, longer journeys, the pleasure of getting deliberately lost. Echoes of the Ashen Realm stands as this era's monument in the current archive.",
    gameSlug: "echoes-of-the-ashen-realm",
    gameTitle: "Echoes of the Ashen Realm",
  },
  {
    id: "learning-to-slow-down",
    years: "The Quiet Turn",
    title: "Learning to Slow Down",
    text: "Placeholder era. Smaller games, shorter games, games about tides and paper boats. The discovery that three hours can outweigh a hundred — and that restraint is its own kind of spectacle.",
    gameSlug: "the-quiet-between",
    gameTitle: "The Quiet Between",
  },
  {
    id: "horror-finally",
    years: "The Brave Years",
    title: "Horror, Finally",
    text: "Placeholder era. A lifelong avoidance, ended by a voice on a dead frequency. The archive's bravest shelf — one game a year, lights on, no apologies.",
    gameSlug: "dead-signal",
    gameTitle: "Dead Signal",
  },
  {
    id: "archive-begins",
    years: "Now",
    title: "The Archive Begins",
    text: "Placeholder era — the current one. The decision to keep all of it: not as statistics, but as stories. SS AFTERPLAY opens its doors. Where it goes next is, for once, unwritten.",
  },
];

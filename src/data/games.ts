/* ------------------------------------------------------------------ */
/*  SS AFTERPLAY — Game archive data                                   */
/*  NOTE: Every entry below is clearly-marked PLACEHOLDER content.     */
/*  Titles, stories and impressions are fictional samples written to   */
/*  demonstrate the archive's structure. Replace them with real        */
/*  gaming experiences — the shape of the data stays the same.         */
/* ------------------------------------------------------------------ */

export type Status =
  | "Completed"
  | "Currently Playing"
  | "On Hold"
  | "Dropped"
  | "Want to Play";

export type Atmosphere =
  | "open-world"
  | "horror"
  | "emotional"
  | "racing"
  | "sci-fi"
  | "action"
  | "mystery"
  | "unstarted";

export interface StorySection {
  title: string;
  body: string[];
  image?: string;
  imageCaption?: string;
  quote?: string;
}

export interface GameCharacterNote {
  name: string;
  role: string;
  note: string;
}

export interface GameMoment {
  title: string;
  text: string;
  image?: string;
}

export interface Game {
  slug: string;
  index: string;
  title: string;
  genre: string;
  atmosphere: Atmosphere;
  year: number;
  platform: string;
  status: Status;
  rating?: number;
  cover: string;
  wide: string;
  tagline: string;
  mood: string;
  synopsis: string;
  beginning: StorySection;
  world: StorySection;
  story: StorySection;
  characters: GameCharacterNote[];
  moments: GameMoment[];
  ending: StorySection;
  perspective: { quote: string; body: string[] };
}

export const STATUS_ORDER: Status[] = [
  "Completed",
  "Currently Playing",
  "On Hold",
  "Dropped",
  "Want to Play",
];

export const games: Game[] = [
  {
    slug: "echoes-of-the-ashen-realm",
    index: "001",
    title: "Echoes of the Ashen Realm",
    genre: "Open-World Dark Fantasy",
    atmosphere: "open-world",
    year: 2023,
    platform: "PlayStation 5",
    status: "Completed",
    rating: 9.6,
    cover: "/images/covers/ashen-realm.jpg",
    wide: "https://images.pexels.com/photos/14036103/pexels-photo-14036103.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "A kingdom that burned twice — once in fire, once in memory.",
    mood: "Vast · Solemn · Unforgettable",
    synopsis:
      "Placeholder entry. A fallen kingdom suspended in perpetual ashfall, and the knight sent to learn why its bells still ring for the dead.",
    beginning: {
      title: "A Recommendation I Almost Ignored",
      body: [
        "This is placeholder text describing how the game was discovered — a friend's offhand message, a single screenshot of a burning cathedral, and a quiet evening with nothing else to play. Replace this passage with the real story of how the game found you.",
        "What convinced me was not a trailer but a sentence: \"the ash remembers everything.\" I bought it that night, knowing almost nothing else.",
      ],
    },
    world: {
      title: "A Land Holding Its Breath",
      body: [
        "The Ashen Realm is not a map; it is a wound. Cinders drift like snow over drowned farmlands, and every road eventually bends toward the Cindral City, where the cathedral bells ring at hours no one sets. The world refuses to explain itself quickly — lore lives in item descriptions, in murals half-melted by heat, in the placement of chairs around cold hearths.",
        "Traversal becomes meditation. There are no quest markers, only landmarks and instinct: a tower leaning like a drunk, a bridge of chained bells, a forest of statues all facing away from the capital. Getting lost is not a failure state here. It is the intended texture of the journey.",
      ],
      image:
        "https://images.pexels.com/photos/29442887/pexels-photo-29442887.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      imageCaption: "The Pass of Bells, looking toward the Cindral City.",
    },
    story: {
      title: "What the Fire Was Hiding",
      body: [
        "Spoiler-marked placeholder narrative. The kingdom did not fall to invasion — its king, grieving a dead heir, ordered the Everflame lit beneath the cathedral to \"keep the city warm forever.\" The flame consumed memory itself. Citizens forgot their dead, then their names, then their reasons for staying.",
        "Your knight is not a chosen one. You are the kingdom's last recorded witness, sent back across the ash with a bell that rings near forgotten things. Every boss is a person the flame hollowed out — a queen still setting a table for a court that no longer exists, a general still guarding a gate against an enemy who surrendered a century ago.",
      ],
      quote: "The flame did not take their lives. It took the reasons they had lived them.",
    },
    characters: [
      {
        name: "Kael Voss",
        role: "The Witness Knight",
        note: "A protagonist who barely speaks, yet says more with a lowered sword than most heroes do with a speech. I still think about his final choice at the Everflame.",
      },
      {
        name: "Sister Maelin",
        role: "Keeper of the Ninth Bell",
        note: "She rings the cathedral bell for people whose names are lost, certain the sound reaches them anyway. The gentlest character in the harshest world.",
      },
      {
        name: "The Hollow Queen",
        role: "Boss of the Cindral Court",
        note: "She never attacks first. She simply keeps setting the table while you decide what you came to do. A boss fight designed as an act of grief.",
      },
    ],
    moments: [
      {
        title: "The First Bell",
        text: "Forty minutes in, crossing a field of statues, the bell at my hip rang once on its own. Nothing attacked. Nothing explained. I stood there far longer than I needed to.",
      },
      {
        title: "Rain Over the Ashfields",
        text: "Once — exactly once in sixty hours — it rained. The ash turned to grey rivers and the whole realm briefly smelled, the game insists through a single line of text, 'like the world before.' I took thirty screenshots.",
        image:
          "https://images.pexels.com/photos/32877821/pexels-photo-32877821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      },
      {
        title: "The Table for Twelve",
        text: "The Hollow Queen's arena has twelve chairs and eleven skeletons. The twelfth chair is for you. Sitting in it — an option the game never mentions — changes the entire encounter.",
      },
    ],
    ending: {
      title: "Morning, Finally",
      body: [
        "Spoiler-marked placeholder reflection. I chose to extinguish the Everflame and let the kingdom finally forget — and be forgotten. The ending is not triumphant. It is a sunrise over fields where grass, impossibly, has begun to push through the ash, and a bell ringing once for reasons no one will ever record.",
        "I sat through the credits in silence. Some endings conclude a story; this one released it.",
      ],
    },
    perspective: {
      quote: "The rare open world that trusts silence more than spectacle.",
      body: [
        "Placeholder personal review. Echoes of the Ashen Realm earns its scale by refusing to fill it. It is a game about what remains after the important thing has already happened — and how people live inside that remainder. Mechanically demanding, narratively fearless, and visually unlike anything else on my shelf.",
        "If I could preserve one world from this archive exactly as I experienced it, it would be this one.",
      ],
    },
  },
  {
    slug: "the-quiet-between",
    index: "002",
    title: "The Quiet Between",
    genre: "Narrative Adventure",
    atmosphere: "emotional",
    year: 2021,
    platform: "Nintendo Switch",
    status: "Completed",
    rating: 9.8,
    cover: "/images/covers/quiet-between.jpg",
    wide: "https://images.pexels.com/photos/16832021/pexels-photo-16832021.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "Some goodbyes take a whole summer to say.",
    mood: "Gentle · Luminous · Devastating",
    synopsis:
      "Placeholder entry. An elderly lighthouse keeper, a granddaughter he barely knows, and one last summer of paper boats on a quiet sea.",
    beginning: {
      title: "Bought for a Train Ride",
      body: [
        "Placeholder text. I bought The Quiet Between for a long train journey because it was short, cheap, and had a lighthouse on the cover. I expected a pleasant afternoon. I did not expect to be quietly crying somewhere past the second station while the countryside went gold outside the window.",
        "It is a three-hour game. I have thought about it for three years.",
      ],
    },
    world: {
      title: "One Island, One Summer",
      body: [
        "The whole game takes place on a small island: a lighthouse, a village of nine people, a tidal causeway, and the sea in all its moods. There is no map because there is nothing to lose your way to. The world changes the way summers actually change — imperceptibly, then all at once. The light in August is not the light in June, and the game never tells you that. You simply notice, the way you notice in life.",
      ],
      image:
        "https://images.pexels.com/photos/4608074/pexels-photo-4608074.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      imageCaption: "Low water at the causeway, late August.",
    },
    story: {
      title: "The Boats Carry Names",
      body: [
        "Spoiler-marked placeholder narrative. Every evening, keeper Tomas folds paper boats with his granddaughter Mira, who has come to the island because her mother — Tomas's daughter — has died. Neither of them says this out loud for most of the game. Instead they fold boats. On each boat Mira writes a question she cannot ask, and the sea, in the game's single act of magic, answers in its own time: a returned boat carries a memory from the person it was folded for.",
        "The boats are the dialogue system. What you choose to ask the sea is the entire plot — and the game keeps every question you never asked, folded, in a drawer you find in the final hour.",
      ],
      quote: "Grief, here, is not a storm to survive. It is a tide to learn the schedule of.",
    },
    characters: [
      {
        name: "Mira Ellan",
        role: "The Granddaughter",
        note: "Eleven years old, furiously funny, and braver than anyone around her. Her questions to the sea are the bravest writing I have met in a game.",
      },
      {
        name: "Tomas Ellan",
        role: "The Keeper",
        note: "A man who maintained a light for ships for forty years and cannot switch on a single lamp in his own house. His silence is never emptiness — it is backlog.",
      },
    ],
    moments: [
      {
        title: "The Drawer of Unasked Questions",
        text: "Forty-one folded boats, never launched. The game lets you read every one. I had to put the console down twice.",
      },
      {
        title: "A Storm, Folded Together",
        text: "During the August storm there is nothing to do but fold boats by lamplight while the tower shakes. No objective marker. Just company. It might be my favourite level in any game.",
        image:
          "https://images.pexels.com/photos/10094885/pexels-photo-10094885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      },
    ],
    ending: {
      title: "The Light Goes Out at Dawn",
      body: [
        "Spoiler-marked placeholder reflection. On the last morning, Tomas — whose hands have shaken all summer — folds a perfect boat on the first try, writes nothing on it, and lets Mira launch it alone. The lighthouse, automated years ago and kept lit only by his stubbornness, goes dark at dawn. Nothing is fixed. Everything is carried.",
        "The final shot is just the sea, empty of boats, holding the light. I did not touch the controller until the music ended.",
      ],
    },
    perspective: {
      quote: "Three hours long. I will be thinking about it for decades.",
      body: [
        "Placeholder personal review. The Quiet Between understands restraint the way few games understand anything. It says less in three hours than most games say in thirty, and every word lands. It is the entry in this archive I would hand to anyone who still believes games cannot be literature.",
      ],
    },
  },
  {
    slug: "dead-signal",
    index: "003",
    title: "Dead Signal",
    genre: "Survival Horror",
    atmosphere: "horror",
    year: 2022,
    platform: "PC",
    status: "Completed",
    rating: 8.9,
    cover: "/images/covers/dead-signal.jpg",
    wide: "https://images.pexels.com/photos/19943722/pexels-photo-19943722.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "Something on frequency nine is answering. It knows your name.",
    mood: "Oppressive · Patient · Unnerving",
    synopsis:
      "Placeholder entry. A night-shift radio engineer, an abandoned broadcast station, and a voice on a dead frequency that answers questions an hour before you ask them.",
    beginning: {
      title: "I Do Not Play Horror Games",
      body: [
        "Placeholder text. I avoided this genre for years — not from disdain, but from a honest knowledge of my own nerves. Dead Signal arrived via a podcast that described it as 'a horror game about loneliness, not monsters,' and something about that phrasing got past my defences.",
        "I played it in forty-minute sessions, lights on, like a coward. It still got to me more than any game before or since.",
      ],
    },
    world: {
      title: "Station Kestrel, Off the Air",
      body: [
        "The Kestrel Broadcast Relay sits on a cliff above a black sea, decommissioned for a decade, its corridors lit by emergency strips and the green pulse of sleeping monitors. The horror here is architectural: doors that were open are closed now, a chair faces a wall it did not face before, a corridor is longer on the way back. The game teaches you the station's geography with surveyor's precision — so that it can betray it by inches.",
        "Sound is the real map. Headphones are not recommended; they are the medium itself. Static means safety. The dread begins when the static clears.",
      ],
    },
    story: {
      title: "It Answers Early",
      body: [
        "Spoiler-marked placeholder narrative. The voice on frequency nine is the station itself — or the imprint of its last engineer, who broadcast into a winter storm for six hours after the mast fell, speaking to rescue teams who had already gone home. The signal, caught in the ionosphere, has been falling back to earth ever since, carrying his voice backwards through the decade.",
        "It answers you an hour early because, to the signal, the conversation already happened. Every 'prophecy' in the game is the station remembering you. The final choice is whether to complete the loop by making the call — or break ten years of echo by saying nothing at all.",
      ],
      quote: "The scariest sentence in horror is not 'it is behind you.' It is 'it has been waiting.'",
    },
    characters: [
      {
        name: "The Signal Keeper",
        role: "The Voice on Frequency Nine",
        note: "Never seen. Never raises its voice. It helps you — genuinely, patiently helps you — and that is the most frightening design decision I have ever encountered.",
      },
      {
        name: "Ana Reyes",
        role: "The Engineer (You)",
        note: "A protagonist defined by professional competence under impossible pressure. Her notebook, which you fill in by hand, becomes the game's bravest storytelling device.",
      },
    ],
    moments: [
      {
        title: "The Cleared Static",
        text: "Three hours in, mid-corridor, the static that had accompanied me all night simply stopped. I stood in perfect silence for a full minute, in game and in my chair, before I could make myself move.",
      },
      {
        title: "It Described My Room",
        text: "The voice, idly, described a room with 'a lamp on the left, a window that does not close properly.' My lamp is on the left. My window does not close properly. Placeholder fear, real goosebumps.",
        image:
          "https://images.pexels.com/photos/1213997/pexels-photo-1213997.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      },
    ],
    ending: {
      title: "Saying Nothing",
      body: [
        "Spoiler-marked placeholder reflection. I chose silence. The station went dark floor by floor, the sea took back the static, and the final achievement — hidden, unlisted — was called 'Wrong Number.' I have never felt so proud of doing absolutely nothing in a game.",
        "Horror did not scare me here so much as it accompanied me. That is worse. That stays.",
      ],
    },
    perspective: {
      quote: "A horror game with no interest in your pulse — only in your imagination.",
      body: [
        "Placeholder personal review. Dead Signal has perhaps four true 'scares' in nine hours, and all four are earned like interest on dread invested patiently from the first minute. It converted a lifelong horror-avoider. I play one a year now. None has matched it.",
      ],
    },
  },
  {
    slug: "velocity-nocturne",
    index: "004",
    title: "Velocity Nocturne",
    genre: "Arcade Racing",
    atmosphere: "racing",
    year: 2024,
    platform: "PC",
    status: "Currently Playing",
    cover: "/images/covers/velocity-nocturne.jpg",
    wide: "https://images.pexels.com/photos/28120118/pexels-photo-28120118.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "The city sleeps. The coast road doesn't.",
    mood: "Kinetic · Nocturnal · Euphoric",
    synopsis:
      "Placeholder entry. Illegal midnight time-trials along a rain-lit coastal highway, where the only opponent is your own ghost from last night.",
    beginning: {
      title: "A Demo at 1 A.M.",
      body: [
        "Placeholder text. I downloaded the demo intending to play 'one run.' The demo's single track — a descent from a mountain tunnel to a sleeping harbour town — took four minutes. I played it eleven times before buying the full game at 2:40 in the morning.",
        "This entry is still open. The archive will be updated when the night drive ends.",
      ],
    },
    world: {
      title: "The Meridian Coast",
      body: [
        "One continuous coastal highway, eighty kilometres of tunnels, cliff roads, fishing villages and one unforgettable elevated causeway above a moonlit bay. It only ever rains at night here; it is only ever night. The world is not large — it is long, and it teaches you itself the way you learn a favourite song: by repetition, at speed, in the dark.",
      ],
      image:
        "https://images.pexels.com/photos/30124840/pexels-photo-30124840.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      imageCaption: "The causeway sector, 3 A.M., personal best conditions.",
    },
    story: {
      title: "Racing Your Own Ghost",
      body: [
        "Spoiler-light placeholder narrative. There is no villain, no championship, no betrayed crew. The 'story' is a ladder of anonymous night drivers identified only by their tail-light signatures, and the slow discovery — through radio chatter and roadside encounters at fuel stops — that the fastest ghost on the mountain is your own, recorded years from a future you haven't reached yet in the game's looping night.",
        "It is the slightest of plots, worn lightly, exactly as it should be. The road is the narrative.",
      ],
      quote: "Every racing game has a fastest lap. This one asks why you need it to be yours.",
    },
    characters: [
      {
        name: "Ghost 00 — 'Meridian'",
        role: "The Fastest Signature",
        note: "The anonymous benchmark driver whose ghost haunts every sector. Beating Meridian is the game's true final exam, and I am not there yet.",
      },
      {
        name: "Pell",
        role: "The Harbour Mechanic",
        note: "Runs the all-night garage at the route's end. Upgrades your car and, in the game's quietest writing, your reasons for driving.",
      },
    ],
    moments: [
      {
        title: "The Tunnel Crescendo",
        text: "Exiting the long tunnel at full speed as the harbour lights open below — timed, I am convinced deliberately, to the exact swell of the soundtrack. Every single run. It never gets old.",
      },
      {
        title: "Losing by 0.004",
        text: "I lost a sector to my own ghost by four thousandths of a second and laughed out loud alone at midnight. This is the correct response to this game.",
        image:
          "https://images.pexels.com/photos/5554046/pexels-photo-5554046.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      },
    ],
    ending: {
      title: "Not Yet Written",
      body: [
        "This chapter is intentionally unwritten — the game is still in progress in this archive. Placeholder note: when the final sector falls, this page will record whether the night drive was worth its hundred restarts. Current evidence suggests yes.",
      ],
    },
    perspective: {
      quote: "Pure velocity, tuned like an instrument.",
      body: [
        "Placeholder in-progress impressions. Velocity Nocturne is the first racing game I have played that understands night driving as a mood rather than a setting. The handling is forgiving in the straights and honest in the corners; the only progression that matters is the one happening in your hands.",
      ],
    },
  },
  {
    slug: "starfall-odyssey",
    index: "005",
    title: "Starfall Odyssey",
    genre: "Sci-Fi Exploration",
    atmosphere: "sci-fi",
    year: 2020,
    platform: "Xbox Series X",
    status: "Completed",
    rating: 9.2,
    cover: "/images/covers/starfall-odyssey.jpg",
    wide: "https://images.pexels.com/photos/11564057/pexels-photo-11564057.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "Forty light-years from home, the ocean still sounds like Earth.",
    mood: "Wonder · Solitude · Scale",
    synopsis:
      "Placeholder entry. The sole survivor of a colony ship walks the shore of an alien ocean, piecing together a civilisation that left its planet — and left it tidy.",
    beginning: {
      title: "Launch Day, Low Expectations",
      body: [
        "Placeholder text. Starfall Odyssey launched to polite reviews and a reputation for being 'empty.' I picked it up two years later in a sale, expecting a screensaver. What I found was a game whose emptiness is its subject — the most honest depiction of exploration I know.",
        "It taught me that 'nothing to do' and 'nothing to feel' are very different things.",
      ],
    },
    world: {
      title: "Kepler Shores",
      body: [
        "One planet, one ocean, one survivor. The vanished Threnody civilisation left no ruins in the usual sense — they left maintained gardens, folded shelters, instruments still calibrated, as if the entire species had tidied up before leaving. Wandering their emptied world feels like being the last guest awake in someone else's beautiful house.",
        "There is no combat. The hazards are weather, distance, and the suit's patience. Navigation is by star-fix and dead reckoning, and the twin moons will absolutely get you lost, gloriously.",
      ],
      image:
        "https://images.pexels.com/photos/10462521/pexels-photo-10462521.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      imageCaption: "Aurora season over the northern shallows.",
    },
    story: {
      title: "They Left on Purpose",
      body: [
        "Spoiler-marked placeholder narrative. The Threnody were not destroyed. Over nine sites you reconstruct their departure: a civilisation that saw the starfall coming centuries early, grieved their planet properly, archived everything they loved — including, devastatingly, recordings of rain — and left. The game is an argument that the opposite of extinction can be preparation.",
        "Your survivor's arc mirrors theirs. You arrive intending to signal rescue. The sites slowly make the case for a different definition of home.",
      ],
      quote: "They did not lose their world. They finished it.",
    },
    characters: [
      {
        name: "JUNO",
        role: "Suit Intelligence",
        note: "An AI with the voice of a tired librarian and a strict policy of never saying the comforting thing when the true thing is available. I adore her.",
      },
      {
        name: "The Archivist",
        role: "A Threnody Presence",
        note: "Known only through marginal notes left in the archives, in handwriting that slowly becomes familiar. The game's gentlest mystery.",
      },
    ],
    moments: [
      {
        title: "The Rain Recording",
        text: "In the sixth archive, a ten-minute audio recording labelled only 'weather, home.' Rain on a roof that no longer exists, on a world I never saw. I listened to all of it, standing in alien surf.",
      },
      {
        title: "Twin Moonrise, Unguided",
        text: "No quest sent me to the eastern cape. I walked for forty minutes because the light looked interesting. The twin moonrise over the wreck ring is the most beautiful scene in this entire archive, and the game lets you miss it forever.",
        image:
          "https://images.pexels.com/photos/30899836/pexels-photo-30899836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      },
    ],
    ending: {
      title: "I Stayed",
      body: [
        "Spoiler-marked placeholder reflection. When the rescue window finally opened, I did not signal. I folded the transmitter into the archive — the tenth site, mine — recorded the sound of the alien ocean, labelled it 'weather, home,' and walked back toward the gardens as the moons rose. The game offers both endings and judges neither. I have never been prouder of a fictional decision.",
      ],
    },
    perspective: {
      quote: "A walking meditation disguised as a space game.",
      body: [
        "Placeholder personal review. Starfall Odyssey respects the player's attention more than their time is usually respected, and rewards it with wonder at a frequency no louder game can afford. It will bore exactly the people it should, and quietly rewire the rest.",
      ],
    },
  },
  {
    slug: "blade-of-the-fallen-sun",
    index: "006",
    title: "Blade of the Fallen Sun",
    genre: "Action — Duelist",
    atmosphere: "action",
    year: 2019,
    platform: "PlayStation 5",
    status: "On Hold",
    cover: "/images/covers/fallen-sun.jpg",
    wide: "https://images.pexels.com/photos/27524848/pexels-photo-27524848.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "Every duel is a conversation. Most end mid-sentence.",
    mood: "Precise · Elegiac · Severe",
    synopsis:
      "Placeholder entry. A disgraced swordmaster crosses a province of duellists to reach the man who framed him — a journey currently paused, two duels from its end.",
    beginning: {
      title: "Paused, Not Abandoned",
      body: [
        "Placeholder text, and an honest one: this entry documents a game I have not finished. Blade of the Fallen Sun defeated me at its penultimate duel — forty-one attempts — and real life quietly filled the space where my practice sessions used to be.",
        "The archive keeps it on hold rather than dropped, because I think about its maple-red mountain passes more often than games I have completed. Some journeys wait politely. This one waits with its sword drawn.",
      ],
    },
    world: {
      title: "The Province of Kaede",
      body: [
        "A single mountain province in permanent late autumn. Every road is a approach to a duel: a shrine courtyard, a rope bridge, a frozen lake, a battlefield of fallen leaves. The world has almost no enemies between its eleven duellists. It has weather, distance, and anticipation — the long walk is the game's way of letting you rehearse your courage.",
      ],
      image:
        "https://images.pexels.com/photos/41580705/pexels-photo-41580705.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      imageCaption: "The high passes between the eighth and ninth duels.",
    },
    story: {
      title: "Eleven Duels, One Lie",
      body: [
        "Spoiler-marked placeholder narrative, as far as it has been lived. Each duellist Renji defeats reveals one fragment of the truth about the night his master died — and the fragments do not agree. The game's elegant cruelty is mechanical: every duellist's style is a version of his own, refined against his weaknesses. He is not travelling toward his enemy. He is travelling toward a mirror, one refinement at a time.",
        "Two duels remain unread. The archive will keep their pages blank until they are earned.",
      ],
      quote: "A sword style is just a biography you can hold.",
    },
    characters: [
      {
        name: "Renji Kurogane",
        role: "The Disgraced Swordmaster",
        note: "A protagonist whose entire character is in his stance. After each victory he bows lower than the last. By the eighth duel I was bowing with him.",
      },
      {
        name: "The Widow of the Lake",
        role: "Seventh Duellist",
        note: "Fights with her late husband's two swords, one in each hand, apologising between exchanges. The duel I replay in my head most — and the one I least wanted to win.",
      },
    ],
    moments: [
      {
        title: "The Duel in the Rain of Leaves",
        text: "The fifth duel takes place in a maple storm so dense the screen is mostly crimson. You fight by sound and silhouette. It is the moment the game's art direction and its mechanics become the same thing.",
      },
      {
        title: "Forty-One Attempts",
        text: "The Glass Swordsman. Forty-one attempts across three evenings. This entry in the archive is, in part, a promise to return and make it forty-two.",
      },
    ],
    ending: {
      title: "Deliberately Blank",
      body: [
        "This chapter has not been written, because it has not been lived. The Fallen Sun waits at the summit. The archive respects unfinished journeys enough to leave their pages empty rather than invent an ending.",
      ],
    },
    perspective: {
      quote: "The most beautiful wall I have ever hit.",
      body: [
        "Placeholder impressions of an unfinished journey. Blade of the Fallen Sun is severe, exacting, and the most visually confident game in this collection. Its 'On Hold' status is not a verdict. It is a debt — and debts in this archive are recorded, not forgiven.",
      ],
    },
  },
  {
    slug: "the-drowned-choir",
    index: "007",
    title: "The Drowned Choir",
    genre: "Mystery Exploration",
    atmosphere: "mystery",
    year: 2023,
    platform: "PC",
    status: "Dropped",
    rating: 6.8,
    cover: "/images/covers/drowned-choir.jpg",
    wide: "https://images.pexels.com/photos/30899836/pexels-photo-30899836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tagline: "Under the water, the choir is still holding the note.",
    mood: "Haunting · Languid · Distant",
    synopsis:
      "Placeholder entry. A diver explores a flooded cathedral city to learn why its choir never stopped singing. An archive record of a beautiful game, honestly left unfinished.",
    beginning: {
      title: "A Game I Admire More Than I Played",
      body: [
        "Placeholder text. The Drowned Choir may be the most beautiful five hours in this archive — and I stopped at five hours. Its opening descent, lantern in hand, into a cathedral drowned mid-hymn is an all-time great first hour. Then its slow, tank-controlled swimming and my own impatience began a quiet argument, and the argument won.",
        "This page exists because the archive records journeys as they were, not as they should have been.",
      ],
    },
    world: {
      title: "Vesanne, Below the Waterline",
      body: [
        "A coastal city that sank gently, over decades, and was furnished for its sinking: weighted furniture, chained libraries, staircases that now serve fish. The flooded cathedral district is a masterpiece of environmental melancholy — light falling through a rose window into green water, hymnals open, pages unmoving in a current that never reaches them.",
      ],
    },
    story: {
      title: "Unfinished Business",
      body: [
        "Spoiler-marked placeholder narrative — incomplete by definition. As far as I travelled: the choir of Vesanne sang a single sustained chord as the water took the cathedral, believing a held note could hold the city's soul above the flood. Divers still hear it. The mystery was deepening beautifully when I drifted away from the game, and this archive will not pretend otherwise.",
        "Perhaps the note is still holding. I hope the ending, whatever it is, deserves its beginning.",
      ],
      quote: "Not every dropped game is a failed game. Some are letters you never finished writing.",
    },
    characters: [
      {
        name: "Sister Ondine",
        role: "The Last Chorister",
        note: "Met only through wax-cylinder recordings and one astonishing hologram of a rehearsal. Even unfinished, she earned her place in this archive.",
      },
    ],
    moments: [
      {
        title: "The Descent",
        text: "The first dive: through the broken rose window, down the light, past the pews, to the altar where the lanterns are still — impossibly — lit. Five of the finest minutes I have spent in any world.",
        image:
          "https://images.pexels.com/photos/10094885/pexels-photo-10094885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      },
    ],
    ending: {
      title: "My Ending Was Leaving",
      body: [
        "There is no ending here, and the archive will not invent one. The Drowned Choir's final chapter, for me, is a console that stayed off — a cathedral I may return to with more patience and worse excuses. Records like this are why the 'Dropped' filter exists.",
      ],
    },
    perspective: {
      quote: "A masterpiece of atmosphere that I was not, at the time, patient enough to deserve.",
      body: [
        "Placeholder personal review. Judged on its art direction and sound, The Drowned Choir is near the top of this archive. Judged as my experience, it is a 6.8 and an apology. Both numbers are honest. The personal score records the meeting between a game and a moment in a life — and sometimes the moment is wrong.",
      ],
    },
  },
  {
    slug: "hollow-cartographer",
    index: "008",
    title: "Hollow Cartographer",
    genre: "Adventure — Exploration",
    atmosphere: "unstarted",
    year: 2025,
    platform: "PC",
    status: "Want to Play",
    cover: "/images/hero.jpg",
    wide: "/images/hero.jpg",
    tagline: "The map is blank. That is the point.",
    mood: "Anticipation · Terra Incognita",
    synopsis:
      "Placeholder entry. A cartographer is hired to map a valley that redraws itself each night. The journey has not begun — this page is a promise, not a record.",
    beginning: {
      title: "Awaiting Departure",
      body: [
        "This story has not begun. The page exists so that the archive holds a space for it — a blank leaf at the back of the book. When the valley is finally walked, this chapter will record how the game was found, and what the first hour felt like.",
      ],
    },
    world: {
      title: "Unmapped",
      body: [
        "Nothing is known yet, beyond a trailer's worth of mist and the promise of a world that must be drawn to be believed. The archive prefers it that way. Anticipation deserves a page of its own.",
      ],
    },
    story: {
      title: "Unwritten",
      body: ["To be written after the journey. No spoilers exist for a road not yet taken."],
    },
    characters: [],
    moments: [],
    ending: {
      title: "Unreached",
      body: ["Every archive should end with somewhere left to go."],
    },
    perspective: {
      quote: "The next world.",
      body: [
        "Placeholder note. When this game moves from 'Want to Play' to 'Completed,' this page will become a full story entry. Until then it stands as the archive's horizon.",
      ],
    },
  },
];

export const getGame = (slug?: string) => games.find((g) => g.slug === slug);

export const storyGames = games.filter((g) => g.status !== "Want to Play");

export const statusColor: Record<Status, string> = {
  Completed: "#E3AA6B",
  "Currently Playing": "#8EA88F",
  "On Hold": "#ACA398",
  Dropped: "#8A6D4F",
  "Want to Play": "#7D746A",
};

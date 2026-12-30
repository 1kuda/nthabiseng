import { embeddedPhotos } from "./embeddedPhotos";

// =========================================================================
// KUDA & NTHABISENG BIRTHDAY DATA & CUSTOMIZER
// You can edit text, photos, and reasons here or use the on-page editor!
// =========================================================================

export interface Reason {
  year: number;
  title: string;
  icon: string;
  description: string;
  sparkleTag: string;
}

export interface PolaroidPhoto {
  id: string;
  title: string;
  caption: string;
  dateTag: string;
  // Filled automatically from src/assets/photos/<fileName> (see README.txt there)
  imageUrl: string;
  fileName: string;
  // Tells Kuda which photo belongs in the frame while it is empty
  hint: string;
  // CSS object-position so faces stay in frame inside the square polaroid
  focus: string;
  // Crop (instead of fit) in the big popup view. Used for screenshots.
  lightboxCrop?: boolean;
  rotation: string;
}

export const DEFAULT_BIRTHDAY_INFO = {
  herName: "Nthabiseng",
  herNickname: "Nthalala",
  myName: "Kuda",
  herAge: 16,
  myAge: 17,
  birthDate: "31 December",
  favoriteSong: "Who knows by Daniel Caesar",
  songVibe: "Smooth, romantic Daniel Caesar acoustic R&B chords",
  insideJoke: "When you try to act mad at me but your smile gives you away in less than three seconds.",
};

export const DEFAULT_LOVE_LETTER = {
  salutation: "Heyy baby,",
  paragraphs: [
    "Today you do not only turn 16, but you're blessed by God to reach another chapter within your life, and I'm truly grateful for that. I hope you have the best day ever. And yes, I know things might be hard or might not go the way you want them to, but just endure the pain, as you will reap in due season.",
    "It's all a process really.",
    "I pray you keep growing in every aspect of your life, and I pray I'm also part of this journey.",
    "I always want you to remember I will forever love you and you will forever be in my heart, no matter what. No matter the situation, I'm going to let my love for you always win. This is real, man.",
    "You're everything I ever wanted, and by that I only wish you none other than happiness and the Lord's blessings within your life.",
    "I love you boo, happy sweet 16.",
  ],
  signOff: "",
  signature: "- Kuda 💙",
};

export const DEFAULT_SIXTEEN_REASONS: Reason[] = [
  {
    year: 1,
    title: "Your Unstoppable Smile",
    icon: "Sparkles",
    description: "The way your face lights up when something genuinely makes you happy. It can turn my worst day completely around in a fraction of a second.",
    sparkleTag: "Sweet & Radiant",
  },
  {
    year: 2,
    title: "That Melodic Laugh",
    icon: "Heart",
    description: "Especially the quiet giggle when you're trying so hard not to laugh at my bad jokes. That sound is my absolute favorite song.",
    sparkleTag: "Music to my ears",
  },
  {
    year: 3,
    title: "How Caring Your Heart Is",
    icon: "Smile",
    description: "You genuinely care about the people you love. You listen with your whole heart and notice the little things no one else does.",
    sparkleTag: "Pure Kindness",
  },
  {
    year: 4,
    title: "The Nickname 'Nthalala'",
    icon: "Star",
    description: "Saying your nickname always puts a smile on my face. You are uniquely, wonderfully you, and nobody else compares.",
    sparkleTag: "Only Yours",
  },
  {
    year: 5,
    title: "Your Effortless Beauty",
    icon: "Gem",
    description: "Whether you're dressed up or just chilling in an oversized hoodie with messy hair, you are breathtaking. Truly the prettiest girl in any room.",
    sparkleTag: "Naturally Breathtaking",
  },
  {
    year: 6,
    title: "Our Quiet Moments",
    icon: "Moon",
    description: "Just listening to music together, talking about life, or comfortable silence where we don't even need words to understand each other.",
    sparkleTag: "My Safe Place",
  },
  {
    year: 7,
    title: "The Way You Say My Name",
    icon: "Feather",
    description: "Whenever you call out 'Kuda', it sounds warmer than anyone else could ever say it. It never fails to give me butterflies.",
    sparkleTag: "Butterflies Every Time",
  },
  {
    year: 8,
    title: "Your Playful Sassy Side",
    icon: "Flame",
    description: "When you tease me, roll your eyes, or hit me with that sassy look. You keep me on my toes and make life so much fun.",
    sparkleTag: "Cute & Sassy",
  },
  {
    year: 9,
    title: "Our Daniel Caesar Vibe",
    icon: "Music",
    description: "Whenever 'Who knows' plays or we share songs that speak what words can't quite capture. You make soul music feel alive.",
    sparkleTag: "Smooth & Dreamy",
  },
  {
    year: 10,
    title: "How Smart & Driven You Are",
    icon: "Compass",
    description: "Watching you focus, learn, and push yourself. I admire your mind and your strength more than you probably realize.",
    sparkleTag: "Inspiring to Me",
  },
  {
    year: 11,
    title: "Your Warm Embraces",
    icon: "Sun",
    description: "Hugging you feels like coming home after a long journey. All the noise of the world just disappears into peace.",
    sparkleTag: "Warmest Hugs",
  },
  {
    year: 12,
    title: "When You Try to Act Mad",
    icon: "Laugh",
    description: "Our classic inside joke: you try to cross your arms and look serious, but you break into a smile in under three seconds flat.",
    sparkleTag: "Failed Poker Face",
  },
  {
    year: 13,
    title: "How You Make Ordinary Days Special",
    icon: "Coffee",
    description: "A random Tuesday texting you or running an errand together feels better than any grand holiday without you.",
    sparkleTag: "My Favorite Company",
  },
  {
    year: 14,
    title: "Your Honest Loyalty",
    icon: "ShieldCheck",
    description: "You are true to yourself and the people you love. Knowing I have you in my corner is the biggest blessing I could ask for.",
    sparkleTag: "Solid & Real",
  },
  {
    year: 15,
    title: "The Way You Believe in Me",
    icon: "Rocket",
    description: "At 17, having you cheer me on gives me confidence I didn't know I had. You make me want to be the best guy possible for you.",
    sparkleTag: "My Biggest Supporter",
  },
  {
    year: 16,
    title: "Just Simply Being You",
    icon: "Crown",
    description: "You're 16 today! Out of all 8 billion people on this planet, God gave me you to love. Happy Birthday, my beautiful Nthabiseng.",
    sparkleTag: "My Whole Heart",
  },
];

// =========================================================================
// THE "BE MY GIRLFRIEND" PROPOSAL MESSAGE (Kuda's own words to Nthabiseng)
// Feel free to edit any line below — it reads out paragraph by paragraph.
// =========================================================================
export const PROPOSAL_MESSAGE = {
  introTag: "Something I've been meaning to tell you",
  paragraphs: [
    "So like from the start I have really always only wanted you, iwl to you. And to be so fr with you, I don't even deserve any single bit of your love. I'm really sorry for what happened when we tried this at first. I should have broke up with A before I started talking to you. I felt more at home with you and I'm really glad you gave me this second chance I have always wanted with you.",
    "You were always everything I ever wanted and I'm glad at the end of this everything will be mine. I want to do it right this time and I wanna do it the right way.",
    "I really wish you could see yourself in my eyes man. You're the finest baby, you really are. Everything about you is just surreal and I hope you get to realize your worth to me man.",
    "I longed wished for someone to tell my family problems and tbh I never got one but you man, YOU. You have changed it. I take so long to trust people and I hate it but that's how I am because of my past and I really hope I stay with you till I see the grave man, no joke.",
    "I have always wanted it to be you and I want it to be you rn.",
  ],
  theQuestion: "Like a moth to a flame I shall be eternally mesmerized and drawn towards your love, Nthabiseng — can you be my girlfriend bro?",
  yesResponses: [
    "Nthalala said YES! 💙🌸",
    "It's official — Kuda & Nthabiseng 💙",
    "You just made me the happiest guy alive 🌸",
    "Forever starts right now, my girlfriend 💙✨",
  ],
  thinkingNudges: [
    "Take your time... but also I'm kinda nervous rn 😅💙",
    "Just so you know, there's only one right answer 🌸",
    "I'll wait forever for you, no pressure at all 💙",
    "My heart is beating so fast right now... 🌸",
    "Nthalala please 😭💙 I'm literally begging",
  ],
};

// =========================================================================
// YOUR 5 PHOTOS
// Put the image files in  src/assets/photos/  named photo-1 ... photo-5
// (.jpg / .jpeg / .png / .webp). Full instructions: src/assets/photos/README.txt
// Titles, captions and tags below are all editable.
// =========================================================================
const localPhotoFiles = import.meta.glob("../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function localPhoto(name: string): string {
  const match = Object.keys(localPhotoFiles).find((path) => {
    const file = path.split("/").pop() ?? "";
    return file.replace(/\.[^.]+$/, "").toLowerCase() === name;
  });
  return embeddedPhotos[name] ?? (match ? localPhotoFiles[match] : "");
}

export const DEFAULT_POLAROID_MEMORIES: PolaroidPhoto[] = [
  {
    id: "photo-1",
    title: "Your Silly Side",
    caption: "Tongue out, peace sign up, and me trying to keep a straight face. It never lasts around you.",
    dateTag: "Peace Sign Energy ✌️",
    imageUrl: localPhoto("photo-1"),
    fileName: "photo-1.jpg",
    hint: "Parking lot, tongue out",
    focus: "50% 30%",
    rotation: "-rotate-2",
  },
  {
    id: "photo-2",
    title: "Blurry & Perfect",
    caption: "Totally out of focus and somehow still my favorite. Look how happy you are.",
    dateTag: "Pure Chaos 💙",
    imageUrl: localPhoto("photo-2"),
    fileName: "photo-2.jpg",
    hint: "The blurry laughing one",
    focus: "50% 35%",
    rotation: "rotate-3",
  },
  {
    id: "photo-3",
    title: "Our Biggest Smiles",
    caption: "Two big smiles and one perfect night. I'd live it all again just to stand next to you.",
    dateTag: "Under the Night Lights",
    imageUrl: localPhoto("photo-3"),
    fileName: "photo-3.jpg",
    hint: "Both smiling on the field",
    focus: "50% 28%",
    rotation: "-rotate-1",
  },
  {
    id: "photo-4",
    title: "Golden Hour, Golden You",
    caption: "The sun couldn't help itself. You glow, Nthalala.",
    dateTag: "Sunlight Looks Good On You",
    imageUrl: localPhoto("photo-4"),
    fileName: "photo-4.jpg",
    hint: "Her in the golden sunlight",
    focus: "50% 22%",
    rotation: "rotate-2",
  },
  {
    id: "photo-5",
    title: "Rosy Hair, Rosy Heart",
    caption: "Serious face on, but I can still see the softness underneath. Every look suits you.",
    dateTag: "Main Character Moment 🌸",
    imageUrl: localPhoto("photo-5"),
    fileName: "photo-5.jpg",
    hint: "Her with the red and pink hair",
    focus: "50% 20%",
    lightboxCrop: true,
    rotation: "-rotate-3",
  },
];

// =========================================================================
// LOCAL STORAGE HELPERS
// NOTE: The storage keys are versioned (v2). The old un-versioned keys are
// actively cleared on load, so any previously edited/test reasons can never
// override Kuda's original 16 reasons again.
// =========================================================================
export const REASONS_STORAGE_KEY = "nthabiseng_bday_reasons_v2";
export const POLAROIDS_STORAGE_KEY = "nthabiseng_bday_polaroids_v2";

// Old keys from earlier builds — safe to remove
const LEGACY_KEYS = [
  "nthabiseng_bday_reasons",
  "nthabiseng_bday_polaroids",
  "nthabiseng_bday_polaroids_v2",
];

function clearLegacyKeys() {
  if (typeof window === "undefined") return;
  try {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore storage errors (private browsing etc.)
  }
}

export function getSavedBirthdayInfo() {
  if (typeof window === "undefined") return DEFAULT_BIRTHDAY_INFO;
  return DEFAULT_BIRTHDAY_INFO;
}

export function getSavedReasons(): Reason[] {
  if (typeof window === "undefined") return DEFAULT_SIXTEEN_REASONS;
  clearLegacyKeys();
  try {
    const saved = localStorage.getItem(REASONS_STORAGE_KEY);
    if (!saved) return DEFAULT_SIXTEEN_REASONS;
    const parsed = JSON.parse(saved) as Reason[];
    // Only accept a saved list that is actually complete and valid
    if (!Array.isArray(parsed) || parsed.length !== 16) {
      return DEFAULT_SIXTEEN_REASONS;
    }
    return parsed;
  } catch {
    return DEFAULT_SIXTEEN_REASONS;
  }
}

export function saveReasons(reasons: Reason[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REASONS_STORAGE_KEY, JSON.stringify(reasons));
  } catch {
    // Ignore storage errors
  }
}

export function resetReasons(): Reason[] {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem(REASONS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return DEFAULT_SIXTEEN_REASONS;
}

// Photos + captions now live in this file / src/assets/photos, so nothing is
// read back from localStorage (a stale saved copy could hide your real photos).
export function getSavedPolaroids(): PolaroidPhoto[] {
  clearLegacyKeys();
  return DEFAULT_POLAROID_MEMORIES;
}

export function savePolaroids(_polaroids: PolaroidPhoto[]) {
  // Intentionally a no-op. Edit DEFAULT_POLAROID_MEMORIES instead.
}

export function resetPolaroids(): PolaroidPhoto[] {
  return DEFAULT_POLAROID_MEMORIES;
}

export const BIRTHDAY_INFO = DEFAULT_BIRTHDAY_INFO;
export const LOVE_LETTER = DEFAULT_LOVE_LETTER;
export const SIXTEEN_REASONS = DEFAULT_SIXTEEN_REASONS;
export const POLAROID_MEMORIES = DEFAULT_POLAROID_MEMORIES;

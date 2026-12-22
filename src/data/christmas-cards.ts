export interface ChristmasCard {
  id: string;
  title: string;
  alt: string;
  src: string;
  wish: string;
}

export const CHRISTMAS_CARDS: ChristmasCard[] = [
  {
    id: "merry-gathering",
    title: "A Merry Gathering",
    alt: "Illustrated characters celebrating Christmas together",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928391/Characters_celebrating_Christmas__44b47465_oz6mst.png",
    wish: "May your home be filled with the laughter of old friends, the glow of warm lights, and memories that stay long after December."
  },
  {
    id: "season-of-joy",
    title: "Season of Joy",
    alt: "Illustrated characters sharing festive Christmas cheer",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928373/Characters_celebrating_Christmas__2bb873e3_xkbu3e.png",
    wish: "Wishing you a gentle season where every moment feels unhurried and every room feels bright."
  },
  {
    id: "warmest-wishes",
    title: "Warmest Wishes",
    alt: "Illustrated characters celebrating Christmas with warmth",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928356/Characters_celebrating_Christmas__eb92e507_alegjs.png",
    wish: "Here is to cozy evenings, shared stories, and small kindnesses that make winter feel soft."
  },
  {
    id: "holiday-magic",
    title: "Holiday Magic",
    alt: "Illustrated Christmas celebration scene",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928355/Characters_celebrating_Christmas__20b56f8f_xeivll.png",
    wish: "May the spirit of Christmas wrap around you like a favorite scarf and bring peace to your days."
  },
  {
    id: "bright-tidings",
    title: "Bright Tidings",
    alt: "Illustrated characters enjoying Christmas festivities",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928354/Characters_celebrating_Christmas__26518f12_kv1hx9.png",
    wish: "Sending you a pocketful of cheer, a quiet heart, and every good wish for the year ahead."
  },
  {
    id: "under-the-comet",
    title: "Under the Winter Comet",
    alt: "Two people watching a bright winter comet in the night sky",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928351/Two_people_watching_comet_a97369cf_zx0ru9.png",
    wish: "May the quiet wonder of a December night remind you how bright the year ahead can be."
  },
  {
    id: "evergreen-blessings",
    title: "Evergreen Blessings",
    alt: "Illustrated characters celebrating Christmas together",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797928354/Characters_celebrating_Christmas__455a20bc_hddrpr.png",
    wish: "May your days be soft with snow, bright with small mercies, and warm with the company you love."
  },
  {
    id: "campus-christmas",
    title: "Campus Christmas",
    alt: "Students celebrating Christmas together",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797957657/Students_celebrating_Christmas_i__a079fa54_bxuhat.png",
    wish: "Wishing you bright nights, good friends by your side, and joyful memories that carry into the new year."
  },
  {
    id: "journey-of-light",
    title: "A Journey of Light",
    alt: "Frieren, Fern and Stark celebrating Christmas",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797957656/Frieren__Fern_and_Stark_celebrat__e383be55_tq8jtx.png",
    wish: "Even the longest winter road feels warm when shared with companions who bring light to every mile."
  },
  {
    id: "home-for-the-holidays",
    title: "Home for the Holidays",
    alt: "Family celebrating Christmas together",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797957646/Family_celebrating_Christmas_tog__66be2e17_snxym8.png",
    wish: "May your home be wrapped in peace, warm laughter, and the quiet comfort of being together."
  },
  {
    id: "festive-fellowship",
    title: "Festive Fellowship",
    alt: "Illustrated characters celebrating Christmas in festive spirit",
    src: "https://res.cloudinary.com/dcyyg32oj/image/upload/v1797957646/Characters_celebrating_Christmas__966ae971_fx7s6q.png",
    wish: "Here is to cheerful gatherings, timeless stories, and a season sparkling with kindness."
  }
];

export function getCardById(id: string): ChristmasCard | undefined {
  return CHRISTMAS_CARDS.find((c) => c.id === id);
}

export function getCardShareUrl(id: string): string {
  return `${window.location.origin}/card/${id}`;
}

import type { MediaKey } from "./media";

export const business = {
  name: "Piccolinas Party",
  legal: "Piccolinas Party Decoration & Rental",
  founded: 2005,
  city: "Merced",
  region: "California",
  serviceArea: "Central Valley & Beyond",
};

export const nav = {
  left: [
    { href: "#services", label: "Services" },
    { href: "#rentals", label: "Rentals" },
    { href: "#portfolio", label: "Portfolio" },
  ],
  right: [
    { href: "#story", label: "Our Story" },
    { href: "#shop", label: "Shop" },
  ],
};

export const marquee = [
  "Weddings",
  "Quinceañeras",
  "Birthdays",
  "Baby Showers",
  "Graduations",
  "Corporate Galas",
  "University Events",
  "Custom Centerpieces",
  "Artisan Piñatas",
  "Party Rentals",
];

export const timeline = [
  {
    year: "2005",
    label: "Founded",
    detail: "Established in Merced with a singular vision: bring extraordinary beauty to every celebration.",
  },
  {
    year: "2010",
    label: "Growing",
    detail: "Expanded into corporate galas and university events across the Central Valley.",
  },
  {
    year: "2015",
    label: "Milestone",
    detail: "Crossed 200 events, with our quinceañera and wedding collections earning regional acclaim.",
  },
  {
    year: "2020",
    label: "Resilient",
    detail: "Navigated unprecedented times and emerged stronger, with new offerings and deeper relationships.",
  },
  {
    year: "Today",
    label: "Excellence",
    detail: "More than 500 celebrations later, still crafting magic one unforgettable event at a time.",
  },
];

type Service = {
  title: string;
  sub: string;
  desc: string;
  image: { key: MediaKey } | { src: string };
};

export const featuredServices: Service[] = [
  {
    title: "Weddings",
    sub: "Full-service design",
    desc: "From the first concept to the final farewell, we design every drape, bloom and candle so your love story has a stage worthy of it.",
    image: { key: "weddings" },
  },
  {
    title: "Quinceañeras",
    sub: "Bespoke styling",
    desc: "A milestone deserves a court worthy of its honoree: thrones, backdrops, florals and staging made entirely around her.",
    image: { key: "quince" },
  },
];

export const services: Service[] = [
  {
    title: "Birthdays & Milestones",
    sub: "Celebrations of joy",
    desc: "First birthdays to milestone years, styled with balloon installations, dessert tables and themed décor.",
    image: { key: "celebrations" },
  },
  {
    title: "Baby Showers",
    sub: "Soft & sweet",
    desc: "Gentle palettes, organic garlands and welcoming tablescapes for the newest guest of honor.",
    image: { key: "babyShower" },
  },
  {
    title: "Corporate & University",
    sub: "Galas, graduations, school events",
    desc: "Polished, on-time production for galas, commencement celebrations and campus events.",
    image: { key: "corporate" },
  },
  {
    title: "Custom Centerpieces",
    sub: "Artisan crafted",
    desc: "Handmade to your palette and theme. No two alike, just as no two celebrations are alike.",
    image: { key: "centerpiece" },
  },
  {
    title: "Foam Cutouts",
    sub: "Names, numbers & monograms",
    desc: "Custom foam letters and figures for backdrops, entrances and photo moments.",
    image: { src: "/images/decoration3.jpg" },
  },
  {
    title: "Artisan Piñatas",
    sub: "Any size, any theme",
    desc: "A beloved tradition, handcrafted in any character, color or size you can imagine.",
    image: { src: "/images/pinata1.jpg" },
  },
];

export const process = [
  {
    title: "Consult",
    text: "Tell us about the date, the venue and the feeling you want guests to walk into.",
  },
  {
    title: "Design",
    text: "We build your palette, florals, backdrops and rental list into one cohesive plan.",
  },
  {
    title: "Install",
    text: "Our team delivers, sets and styles everything on site, on schedule, every time.",
  },
  {
    title: "Celebrate",
    text: "You enjoy the day. We return afterward to break down and take it all away.",
  },
];

export const rentals: {
  title: string;
  sub: string;
  text: string;
  key: MediaKey;
  wide?: boolean;
}[] = [
  {
    title: "Tables",
    sub: "Banquet · Round · Cocktail",
    text: "Every size for every guest count, with linens to match your design.",
    key: "tables",
    wide: true,
  },
  {
    title: "Chairs",
    sub: "Chiavari · Cross-back · Folding",
    text: "Gold Chiavari, natural cross-back and padded folding, individually or in packages.",
    key: "chairs",
    wide: true,
  },
  {
    title: "Tents & Canopies",
    sub: "Frame & pole",
    text: "Sheltered, elegant outdoor spaces in multiple configurations, rain or shine.",
    key: "tents",
  },
  {
    title: "Patio Heaters",
    sub: "Propane",
    text: "Keep guests comfortable so the party never ends when the temperature drops.",
    key: "heaters",
  },
];

export const testimonials = [
  {
    quote:
      "Piccolinas Party transformed our wedding venue into something from a fairytale. Every single detail was beyond what we imagined.",
    author: "Sofia & Miguel R.",
    event: "Wedding, Merced",
  },
  {
    quote:
      "For our daughter's quinceañera they created an atmosphere so stunning our guests still talk about it years later. Professional, creative and truly dedicated.",
    author: "Marisol V.",
    event: "Quinceañera",
  },
  {
    quote:
      "I've worked with Piccolinas on multiple university events. Their reliability and artistry are unmatched in the Central Valley.",
    author: "Dr. James T.",
    event: "University Event Coordinator",
  },
];

export const eventTypes = [
  "Wedding",
  "Quinceañera",
  "Birthday",
  "Baby Shower",
  "Graduation",
  "Corporate / University",
  "School Event",
  "Piñata Order",
  "Rental Inquiry",
  "Other",
];

export type ShopProduct = { name: string; src: string; tag: string | null };

/* Fallback shop items, shown when the Supabase shop_items table has nothing for a tab.
   The admin (/admin/shop) is the place to manage these going forward. */
export const shop: Record<"decorations" | "foamcutouts" | "pinatas", ShopProduct[]> = {
  decorations: [
    { name: "Golden Cascading Tower", src: "/images/decoration10.jpg", tag: "Signature" },
    { name: "Floral Dream Arrangement", src: "/images/decoration12.jpg", tag: null },
    { name: "Rose Garden Centerpiece", src: "/images/decoration13.jpg", tag: null },
    { name: "Crystal & Gold Setting", src: "/images/decoration9.jpg", tag: null },
  ],
  foamcutouts: [{ name: "Custom Name Display", src: "/images/decoration3.jpg", tag: "Popular" }],
  pinatas: [
    "Star Burst Piñata",
    "Princess Theme Piñata",
    "Unicorn Piñata",
    "Birthday Explosion Piñata",
    "Floral Piñata Design",
    "Animal Theme Piñata",
    "Rainbow Mini Piñata",
    "Color Confetti Piñata",
    "Geometric Piñata",
    "Custom Portrait Piñata",
    "Fiesta Jumbo Piñata",
    "Celebration Burst Piñata",
  ].map((name, i) => ({ name, src: `/images/pinata${i + 1}.jpg`, tag: i === 9 ? "Custom" : null })),
};

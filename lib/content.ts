import type { StaticImageData } from "next/image";

import sunsetPanorama from "@/public/images/exterior/sunset-panorama.webp";
import nightFront from "@/public/images/exterior/night-front.webp";
import nightFacade from "@/public/images/exterior/night-facade.webp";
import dayView from "@/public/images/exterior/day-view.webp";
import rearView from "@/public/images/exterior/rear-view.webp";
import aerial from "@/public/images/exterior/aerial.webp";
import rooftopCrown from "@/public/images/exterior/rooftop-crown.webp";
import lobbyEntrance from "@/public/images/interior/lobby-entrance.webp";
import lobbyReception from "@/public/images/interior/lobby-reception.webp";
import lobbyLounge from "@/public/images/interior/lobby-lounge.webp";
import lobbySeating from "@/public/images/interior/lobby-seating.webp";
import rooftopPool from "@/public/images/amenities/rooftop-pool.webp";
import skyCafe from "@/public/images/amenities/sky-cafe.webp";
import cafeBar from "@/public/images/amenities/cafe-bar.webp";
import firePit from "@/public/images/amenities/fire-pit-lounge.webp";
import cinema from "@/public/images/lifestyle/cinema.webp";
import restaurant from "@/public/images/lifestyle/restaurant.webp";
import cafe from "@/public/images/lifestyle/cafe.webp";
import mall from "@/public/images/lifestyle/mall.webp";

export const IMAGES = {
  sunsetPanorama,
  nightFront,
  nightFacade,
  dayView,
  rearView,
  aerial,
  rooftopCrown,
  lobbyEntrance,
  lobbyReception,
  lobbyLounge,
  lobbySeating,
  rooftopPool,
  skyCafe,
  cafeBar,
  firePit,
};

export type HighlightIcon =
  | "tower"
  | "sea"
  | "curve"
  | "pool"
  | "lobby"
  | "lift"
  | "shield"
  | "join"
  | "train";

export const HIGHLIGHTS: { icon: HighlightIcon; title: string; text: string }[] = [
  { icon: "tower", title: "23 storeys above Mahim", text: "A new landmark on the Mahim West skyline." },
  { icon: "sea", title: "Sea-view residences", text: "Homes that look out over Mahim towards the sea." },
  { icon: "curve", title: "A façade drawn in curves", text: "Sculpted light lines run the full height of the tower." },
  { icon: "pool", title: "Rooftop pool and café", text: "Pool deck, pergola café and fire-pit lounge at the top." },
  { icon: "lobby", title: "Marble entrance lobby", text: "Cove-lit sculpted ceiling, concierge desk and lounge." },
  { icon: "lift", title: "Three lifts on every floor", text: "A passenger lift, a fire lift and a fire-evacuation lift." },
  { icon: "shield", title: "Fire smoke-check lobby", text: "A protected lobby at the stair core on each floor." },
  { icon: "join", title: "Jodi homes", text: "Two adjoining 1+1 BHK Jodi flats combine into a spacious residence." },
  { icon: "train", title: "2 minutes to Mahim station", text: "Western and Harbour line trains, 0.5 km away." },
];

export type Amenity = {
  id: string;
  name: string;
  text: string;
  image: StaticImageData;
  alt: string;
};

export const AMENITIES: Amenity[] = [
  {
    id: "pool",
    name: "Rooftop pool",
    text: "A glass-walled pool deck with sun loungers and a water cascade, open to the sky.",
    image: rooftopPool,
    alt: "Rooftop swimming pool with loungers, umbrellas and glass walls at dusk",
  },
  {
    id: "cafe",
    name: "Sky café",
    text: "Café seating under a pergola of hanging greens, with the city spread out below.",
    image: skyCafe,
    alt: "Rooftop café with wooden pergola, pendant lights and lounge seating",
  },
  {
    id: "bar",
    name: "Café bar and terrace",
    text: "A marble espresso bar on the terrace, a few steps from the pool deck.",
    image: cafeBar,
    alt: "Marble café counter on the rooftop terrace beside the pool",
  },
  {
    id: "firepit",
    name: "Fire-pit lounge",
    text: "Wraparound seating around an open fire, made for long evenings outdoors.",
    image: firePit,
    alt: "Rooftop lounge with curved seating around a fire pit at sunset",
  },
  {
    id: "lobby",
    name: "Entrance lobby",
    text: "Marble floors with flowing inlays, a sculpted cove-lit ceiling and a concierge desk to welcome you home.",
    image: lobbyEntrance,
    alt: "Entrance lobby with marble floor inlays, curved ceiling lights and reception desk",
  },
  {
    id: "lounge",
    name: "Lobby lounge",
    text: "A quiet waiting lounge with soft seating and lit display shelving.",
    image: lobbySeating,
    alt: "Lobby lounge with sofa, armchair, gold chandelier and shelving",
  },
];

export type Configuration = {
  id: string;
  name: string;
  configuration: string; // matches CONFIGURATION_OPTIONS
  area: string;
  summary: string;
  points: string[];
  tone: "silk" | "ivory" | "rust" | "night";
};

export const CONFIGURATIONS: Configuration[] = [
  {
    id: "studio",
    name: "Studio",
    configuration: "Studio (1 RK)",
    area: "257",
    summary: "A compact first home or rental investment.",
    points: ["Living and dining room", "Separate kitchen", "One toilet"],
    tone: "silk",
  },
  {
    id: "1bhk",
    name: "1 BHK",
    configuration: "1 BHK",
    area: "407 – 428",
    summary: "Four layouts on the typical floor, each with two toilets.",
    points: ["Living room up to 17′1″ × 9′8″", "Bedroom up to 11′6″ × 11′0″", "Two toilets"],
    tone: "ivory",
  },
  {
    id: "2bhk",
    name: "2 BHK",
    configuration: "2 BHK",
    area: "575 – 675",
    summary: "Room to grow, with a 22-foot living and dining room in the larger layout.",
    points: ["Two bedrooms", "Living and dining up to 22′5″ × 11′6″", "Three toilets"],
    tone: "rust",
  },
  {
    id: "jodi",
    name: "1+1 Jodi",
    configuration: "1+1 Jodi",
    area: "847",
    summary: "Two adjoining homes joined into one generous family residence.",
    points: ["Three bedrooms, largest 16′1″ × 11′0″", "Kitchen 9′10″ × 9′4″", "Three toilets"],
    tone: "night",
  },
];

export const TRANSIT = [
  { name: "Mahim railway station", distance: "0.5 km", time: "2 min" },
  { name: "Metro station", distance: "1.0 km", time: "4 min" },
  { name: "Bandra–Worli Sea Link", distance: "2.0 km" },
  { name: "Western Express Highway", distance: "2.5 km" },
  { name: "Mahim–Sion Link Road", distance: "2.5 km" },
  { name: "Mumbai international airport", distance: "9.0 km" },
];

export const NEARBY: { group: string; places: { name: string; distance: string }[] }[] = [
  {
    group: "Healthcare and education",
    places: [
      { name: "Bombay Scottish School", distance: "0.7 km" },
      { name: "S.L. Raheja Hospital", distance: "1.0 km" },
      { name: "D.G. Ruparel College", distance: "2.5 km" },
    ],
  },
  {
    group: "Shopping, dining and entertainment",
    places: [
      { name: "Irani Café", distance: "0.5 km" },
      { name: "Star City Mall", distance: "0.7 km" },
      { name: "Jaffer Bhai's Delhi Darbar", distance: "1.0 km" },
      { name: "Jio World Drive, BKC", distance: "4.0 km" },
      { name: "Phoenix Palladium, Lower Parel", distance: "5.0 km" },
    ],
  },
  {
    group: "Places of worship",
    places: [
      { name: "Shree Shitala Devi Temple", distance: "0.7 km" },
      { name: "Local masjid", distance: "0.9 km" },
      { name: "St. Michael's Church", distance: "1.0 km" },
    ],
  },
  {
    group: "Everyday essentials",
    places: [{ name: "Major banks and ATMs", distance: "0.3 km" }],
  },
];

export const LIFESTYLE = [
  { label: "Cinema", place: "Star City, 0.7 km", image: cinema, alt: "Couple watching a film in a cinema" },
  { label: "Dining", place: "Delhi Darbar, 1.0 km", image: restaurant, alt: "Couple dining at a restaurant in the evening" },
  { label: "Café", place: "Irani Café, 0.5 km", image: cafe, alt: "Friends at a café table with coffee and pastries" },
  { label: "Shopping", place: "Jio World Drive, 4.0 km", image: mall, alt: "Family walking through a shopping mall with bags" },
];

export type GalleryCategory = "Exterior" | "Lobby" | "Rooftop";

export const GALLERY: { image: StaticImageData; alt: string; category: GalleryCategory; wide?: boolean }[] = [
  { image: sunsetPanorama, alt: "Jenix Heights at sunset beside a lit avenue", category: "Exterior", wide: true },
  { image: nightFacade, alt: "Night view of the curved, lit façade and entrance signage", category: "Exterior" },
  { image: lobbyEntrance, alt: "Entrance lobby with sculpted ceiling and marble floor", category: "Lobby" },
  { image: rooftopPool, alt: "Rooftop pool deck at dusk", category: "Rooftop" },
  { image: dayView, alt: "Jenix Heights in daylight from the street", category: "Exterior" },
  { image: lobbyReception, alt: "Reception desk with marble feature wall and chandelier", category: "Lobby" },
  { image: rooftopCrown, alt: "Aerial view of the rooftop terraces lit at night", category: "Rooftop", wide: true },
  { image: skyCafe, alt: "Rooftop café under a planted pergola", category: "Rooftop" },
  { image: nightFront, alt: "Jenix Heights at night from the avenue", category: "Exterior" },
  { image: lobbyLounge, alt: "Lobby lounge beside the lift lobby", category: "Lobby" },
  { image: firePit, alt: "Fire-pit lounge on the roof terrace", category: "Rooftop" },
  { image: aerial, alt: "Aerial view of the tower surrounded by trees", category: "Exterior" },
  { image: lobbySeating, alt: "Lobby seating with shelving and armchair", category: "Lobby" },
  { image: cafeBar, alt: "Café bar on the rooftop terrace", category: "Rooftop" },
  { image: rearView, alt: "Rear elevation of the tower at dusk", category: "Exterior" },
];

export const FAQS = [
  {
    q: "Where exactly is Jenix Heights?",
    a: "On MM Chotani Road in Mahim West, Mumbai 400016. Mahim railway station is 0.5 km away, and the Bandra–Worli Sea Link is 2 km away.",
  },
  {
    q: "Which home sizes are available?",
    a: "Studio (1 RK) homes of 257 sq.ft, 1 BHK homes from 407 to 428 sq.ft, 2 BHK homes from 575 to 675 sq.ft and 1+1 Jodi flats of 847 sq.ft. Areas are carpet areas as marked on the architect's plans.",
  },
  {
    q: "What is a Jodi home?",
    a: "Two adjoining homes on the same floor combined into one. At Jenix Heights, two 1 BHK homes join to form a 1+1 Jodi flat of 847 sq.ft, with three bedrooms and a larger kitchen.",
  },
  {
    q: "What amenities does the building have?",
    a: "A rooftop pool, a sky café with a terrace bar, a fire-pit lounge and a marble entrance lobby with a waiting lounge. Every floor has a passenger lift, a fire lift and a fire-evacuation lift.",
  },
  {
    q: "Who is building Jenix Heights?",
    a: "The project is by Jenix Group, constructed by Alif Constructions (building in South Mumbai since 2001) and marketed by Urbanex Estate.",
  },
  {
    q: "How do I get the price and visit the site?",
    a: "Prices depend on the floor and layout. Call us, message us on WhatsApp or send the enquiry form, and our team will share the current price and set up a visit to the site office on MM Chotani Road.",
  },
];

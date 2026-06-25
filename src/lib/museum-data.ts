/**
 * Senzia Museum of Art History — shared content layer.
 * All artwork titles and artists below are invented for this fictional
 * educational museum. Image files live in /public/gallery.
 */

export type Artwork = {
  id: string;
  title: string;
  artist: string;
  year: string;
  movement: string;
  medium: string;
  image: string;
  accent: string; // tailwind-ish hex for thematic tinting
  blurb: string;
};

/* ------------------------------------------------------------------ */
/* Hero spotlight masterpieces (cross-fade carousel)                   */
/* ------------------------------------------------------------------ */
export const heroArtworks: (Artwork & { note: string })[] = [
  {
    id: "hero-renaissance",
    title: "The Annunciation at Daybreak",
    artist: "School of Florence",
    year: "c. 1485",
    movement: "High Renaissance",
    medium: "Tempera and oil on panel",
    image: "/gallery/hero-renaissance.png",
    accent: "#c9a35a",
    note: "Sfumato dissolves the seam between the angel's wing and the morning air.",
    blurb:
      "A study in measured grace: the loggia's strict perspective frames a moment of stillness, the first light arriving with the messenger.",
  },
  {
    id: "hero-baroque",
    title: "Scholar by Candlelight",
    artist: "After the manner of Utrecht",
    year: "c. 1640",
    movement: "Dutch Baroque",
    medium: "Oil on canvas",
    image: "/gallery/hero-baroque.png",
    accent: "#b87333",
    note: "A single flame carves the figure out of the surrounding dark.",
    blurb:
      "Tenebrism at its purest — the world outside the candle's reach simply ceases to be, leaving only thought and the page.",
  },
  {
    id: "hero-impressionism",
    title: "Garden by the Lily Pond",
    artist: "French School, Giverny",
    year: "c. 1899",
    movement: "Impressionism",
    medium: "Oil on canvas",
    image: "/gallery/hero-impressionism.png",
    accent: "#7fa08a",
    note: "Light is not depicted; it is assembled from a hundred broken strokes.",
    blurb:
      "The pond holds the sky as faithfully as the trees do. Figure and reflection share one flickering, dappled substance.",
  },
  {
    id: "hero-modern",
    title: "Field Theory No. 7",
    artist: "New York School",
    year: "c. 1958",
    movement: "Abstract Expressionism",
    medium: "Oil and enamel on canvas",
    image: "/gallery/hero-modern.png",
    accent: "#c44536",
    note: "Gesture as autobiography — the canvas records a body in motion.",
    blurb:
      "No subject but the act itself. Three colours argue, then agree; the painting is the record of their negotiation.",
  },
];

/* ------------------------------------------------------------------ */
/* Magnifier still life (conservator's lens)                           */
/* ------------------------------------------------------------------ */
export const magnifierArtwork: Artwork & { details: { x: number; y: number; label: string }[] } = {
  id: "still-life",
  title: "Vanitas with Silver Goblet",
  artist: "Dutch Golden Age, Circle of Leiden",
  year: "c. 1652",
  movement: "Dutch Baroque",
  medium: "Oil on oak panel",
  image: "/gallery/magnifier-still-life.png",
  accent: "#b87333",
  blurb:
    "A meditation on transience: the overturned goblet, the half-peeled lemon still bright, the skull that turns every luxury into a question.",
  details: [
    { x: 26, y: 34, label: "Silver goblet, overturned" },
    { x: 52, y: 58, label: "Lemon, spiral peel" },
    { x: 74, y: 46, label: "Ripe grapes" },
    { x: 40, y: 70, label: "Ivory skull" },
    { x: 64, y: 78, label: "Pocket watch, stopped" },
  ],
};

/* ------------------------------------------------------------------ */
/* Genre timeline — eight centuries, cards sized by movement duration  */
/* ------------------------------------------------------------------ */
export type Era = {
  id: string;
  name: string;
  start: number;
  end: number;
  image: string;
  accent: string;
  essence: string;
  artists: string[];
  description: string;
};

export const eras: Era[] = [
  {
    id: "gothic",
    name: "Gothic",
    start: 1150,
    end: 1400,
    image: "/gallery/era-gothic.png",
    accent: "#d4af37",
    essence: "Gold ground, elongated saints, the divine made flat and luminous.",
    artists: ["Cimabue", "Duccio", "Giotto"],
    description:
      "Before perspective came reverence. Gothic painting pressed holy figures onto gold leaf, weightless and frontal, the background a field of pure light. The goal was not likeness but presence.",
  },
  {
    id: "renaissance",
    name: "Renaissance",
    start: 1400,
    end: 1600,
    image: "/gallery/era-renaissance.png",
    accent: "#c9a35a",
    essence: "Perspective, anatomy, and the rediscovery of the human glance.",
    artists: ["Masaccio", "Botticelli", "Raphael", "Titian"],
    description:
      "The world tilted toward the viewer. Linear perspective gave painting depth; classical anatomy gave it weight; and the figures, at last, looked back. Harmony became a measurable science.",
  },
  {
    id: "baroque",
    name: "Baroque",
    start: 1600,
    end: 1750,
    image: "/gallery/era-baroque.png",
    accent: "#b87333",
    essence: "Chiaroscuro, theatre, and the single shaft of dramatic light.",
    artists: ["Caravaggio", "Rembrandt", "Vermeer", "Bernini"],
    description:
      "Painting became a stage. A candle, a sword, a glance — everything was lit as if for one decisive moment. Shadow did as much work as light, and the viewer stood inside the scene.",
  },
  {
    id: "rococo",
    name: "Rococo",
    start: 1700,
    end: 1785,
    image: "/gallery/era-rococo.png",
    accent: "#e0a899",
    essence: "Pastel silks, garden flirtations, ornament as a way of life.",
    artists: ["Watteau", "Boucher", "Fragonard"],
    description:
      "The grand theatre gave way to the garden party. Rococo traded gravity for grace, painting the aristocracy at play among shellwork and pink silk, every surface curled and aware of itself.",
  },
  {
    id: "neoclassicism",
    name: "Neoclassicism",
    start: 1760,
    end: 1840,
    image: "/gallery/era-neoclassicism.png",
    accent: "#9da8b0",
    essence: "Rome recalled: clean line, stoic virtue, the moral outline.",
    artists: ["David", "Ingres", "Canova"],
    description:
      "A reaction in the name of reason. Neoclassicism stripped the curls away and returned to the marble: crisp draughtsmanship, balanced compositions, and subjects drawn from civic virtue.",
  },
  {
    id: "romanticism",
    name: "Romanticism",
    start: 1780,
    end: 1850,
    image: "/gallery/era-romanticism.png",
    accent: "#6b7f8a",
    essence: "The sublime: storm, mountain, and the small figure on the cliff.",
    artists: ["Turner", "Friedrich", "Géricault", "Delacroix"],
    description:
      "Reason was not enough. Romanticism reached for awe — the avalanche, the shipwreck, the tiny figure beneath an enormous sky. Feeling was admitted back into the frame, and it was vast.",
  },
  {
    id: "impressionism",
    name: "Impressionism",
    start: 1860,
    end: 1900,
    image: "/gallery/era-impressionism.png",
    accent: "#7fa08a",
    essence: "Light caught in motion, one broken brushstroke at a time.",
    artists: ["Monet", "Renoir", "Degas", "Cassatt"],
    description:
      "Painting left the studio. The Impressionists chased light across fields and ponds, laying down adjacent strokes that the eye would mix at a distance. The subject was no longer the thing — it was the light on the thing.",
  },
  {
    id: "modernism",
    name: "Modernism",
    start: 1900,
    end: 1970,
    image: "/gallery/era-cubism.png",
    accent: "#a8794b",
    essence: "The frame broken, the figure fractured, paint freed from likeness.",
    artists: ["Picasso", "Kandinsky", "Rothko", "Pollock"],
    description:
      "The camera had won the likeness, so painting went elsewhere. Cubism shattered the object; abstraction dissolved it. By mid-century the canvas itself — its scale, its gesture, its colour — had become the subject.",
  },
];

/* ------------------------------------------------------------------ */
/* Virtual tour — three wings, each a draggable panorama               */
/* ------------------------------------------------------------------ */
export type Hotspot = {
  id: string;
  /** position on the panorama image, as percentages of width/height */
  x: number;
  y: number;
  label: string;
  toHall: string; // id of destination hall
  kind: "teleport" | "info";
  info?: string;
};

export type Hall = {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  accent: string;
  artworks: { title: string; year: string; x: number }[];
  hotspots: Hotspot[];
};

export const halls: Hall[] = [
  {
    id: "hall-1",
    name: "Hall I — The Classical Wing",
    subtitle: "Renaissance & Baroque",
    image: "/gallery/tour-hall-1.png",
    accent: "#c9a35a",
    artworks: [
      { title: "The Annunciation at Daybreak", year: "1485", x: 18 },
      { title: "Portrait of a Cardinal", year: "1532", x: 38 },
      { title: "Scholar by Candlelight", year: "1640", x: 60 },
      { title: "Still Life with Silver", year: "1652", x: 82 },
    ],
    hotspots: [
      { id: "h1-to-2", x: 90, y: 62, label: "To the Light Wing →", toHall: "hall-2", kind: "teleport" },
      { id: "h1-info-1", x: 38, y: 40, label: "Portrait of a Cardinal", toHall: "hall-1", kind: "info", info: "Attributed to the workshop of Sebastiano del Piombo, c. 1532. Oil on canvas, transferred from panel." },
    ],
  },
  {
    id: "hall-2",
    name: "Hall II — The Light Wing",
    subtitle: "Impressionism & Post-Impressionism",
    image: "/gallery/tour-hall-2.png",
    accent: "#7fa08a",
    artworks: [
      { title: "Garden by the Lily Pond", year: "1899", x: 22 },
      { title: "Woman with a Parasol", year: "1886", x: 46 },
      { title: "Wheatfield at Noon", year: "1888", x: 68 },
      { title: "The Bridge at Argenteuil", year: "1874", x: 86 },
    ],
    hotspots: [
      { id: "h2-to-1", x: 8, y: 62, label: "← Back to Classical Wing", toHall: "hall-1", kind: "teleport" },
      { id: "h2-to-3", x: 92, y: 62, label: "To the Modern Wing →", toHall: "hall-3", kind: "teleport" },
      { id: "h2-info-1", x: 46, y: 38, label: "Woman with a Parasol", toHall: "hall-2", kind: "info", info: "Painted in a single afternoon session, 1886. The wind direction is recorded in the grass." },
    ],
  },
  {
    id: "hall-3",
    name: "Hall III — The Modern Wing",
    subtitle: "Abstract Expressionism & Beyond",
    image: "/gallery/tour-hall-3.png",
    accent: "#c44536",
    artworks: [
      { title: "Field Theory No. 7", year: "1958", x: 20 },
      { title: "Untitled (Red over Black)", year: "1964", x: 44 },
      { title: "Composition in Ochre", year: "1971", x: 66 },
      { title: "Late Geometry", year: "1983", x: 86 },
    ],
    hotspots: [
      { id: "h3-to-2", x: 8, y: 62, label: "← Back to the Light Wing", toHall: "hall-2", kind: "teleport" },
      { id: "h3-info-1", x: 20, y: 40, label: "Field Theory No. 7", toHall: "hall-3", kind: "info", info: "Oil and enamel on canvas, 1958. Standing 2.4m tall, it was painted flat on the studio floor." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Audio guide — circular progress rings                               */
/* ------------------------------------------------------------------ */
export type Track = {
  id: string;
  index: number;
  title: string;
  artwork: string;
  narrator: string;
  duration: number; // seconds
  movement: string;
  description: string;
};

export const tracks: Track[] = [
  {
    id: "tr-1",
    index: 1,
    title: "On the Annunciation at Daybreak",
    artwork: "/gallery/hero-renaissance.png",
    narrator: "Dr. Elena Marchetti",
    duration: 184,
    movement: "High Renaissance",
    description:
      "How a single column divides the sacred from the everyday — and why the angel waits at the threshold of the loggia.",
  },
  {
    id: "tr-2",
    index: 2,
    title: "Reading the Candlelight",
    artwork: "/gallery/hero-baroque.png",
    narrator: "Prof. Hendrik Vos",
    duration: 212,
    movement: "Dutch Baroque",
    description:
      "Tenebrism as theology: the painting argues that only what is illuminated truly exists.",
  },
  {
    id: "tr-3",
    index: 3,
    title: "A Hundred Broken Strokes",
    artwork: "/gallery/era-impressionism.png",
    narrator: "Mme. Claire Dubois",
    duration: 167,
    movement: "Impressionism",
    description:
      "Why the pond was painted from the same spot forty-seven times, and what the light did at each hour.",
  },
  {
    id: "tr-4",
    index: 4,
    title: "The Gesture and the Body",
    artwork: "/gallery/hero-modern.png",
    narrator: "Dr. Marcus Hale",
    duration: 243,
    movement: "Abstract Expressionism",
    description:
      "The canvas as arena: how a painting came to record not an image but an event.",
  },
  {
    id: "tr-5",
    index: 5,
    title: "Vanitas: Everything That Passes",
    artwork: "/gallery/magnifier-still-life.png",
    narrator: "Dr. Sofia van der Berg",
    duration: 198,
    movement: "Dutch Baroque",
    description:
      "The lemon, the goblet, the skull. A 1652 meditation on luxury and its swift departure.",
  },
  {
    id: "tr-6",
    index: 6,
    title: "The Long Shadow of Rome",
    artwork: "/gallery/era-neoclassicism.png",
    narrator: "Prof. Adrian Cole",
    duration: 176,
    movement: "Neoclassicism",
    description:
      "Why a revolution reached two thousand years into the past to find its moral vocabulary.",
  },
];

/* Helper: format seconds as m:ss */
export function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

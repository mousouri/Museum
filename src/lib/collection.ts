/**
 * Senzia Museum — the browsable collection.
 * A unified array of all 13 artworks on display, each with full metadata
 * for the collection grid, detail view, and comparison tool.
 *
 * All titles/artists are invented for this fictional educational museum.
 */

export type CollectionPiece = {
  id: string;
  title: string;
  artist: string;
  year: string; // display string, e.g. "c. 1485"
  yearNum: number; // numeric, for sorting
  movement: string;
  medium: string;
  dimensions: string;
  image: string;
  accent: string;
  gallery: string;
  blurb: string; // short, for grid card
  description: string; // longer, for detail view
  provenance: { year: string; note: string }[];
  conservatorNotes: string;
  audioTrackId?: string;
  relatedIds: string[];
};

export const collection: CollectionPiece[] = [
  {
    id: "annunciation",
    title: "The Annunciation at Daybreak",
    artist: "School of Florence",
    year: "c. 1485",
    yearNum: 1485,
    movement: "High Renaissance",
    medium: "Tempera and oil on panel",
    dimensions: "118 × 92 cm",
    image: "/gallery/hero-renaissance.png",
    accent: "#c9a35a",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "The archangel arrives at the threshold of a columned loggia; sfumato dissolves the seam between wing and morning air.",
    description:
      "A study in measured grace. The loggia's strict one-point perspective frames a moment of stillness — the first light arriving with the messenger. The angel's weight is on the forward foot; the maiden's knee bends in answer. Every architectural element directs the eye to the encounter at the centre, where two gestures almost meet. The panel was likely commissioned for a private chapel and bears the marks of at least two hands in the workshop.",
    provenance: [
      { year: "1485", note: "Commissioned for the Capponi chapel, Florence" },
      { year: "1631", note: "Transferred to the Aldobrandini collection, Rome" },
      { year: "1812", note: "Recorded in the Orleans inventory, Paris" },
      { year: "1934", note: "Acquired by the Senzia Museum at auction" },
    ],
    conservatorNotes:
      "X-radiography reveals a complete underdrawing in metalpoint, with the angel's right hand repositioned twice during painting. The gold halo is leaf, not paint. A 1987 cleaning removed discoloured varnish without loss to the original glazes.",
    audioTrackId: "tr-1",
    relatedIds: ["architects-lesson", "assumption", "vanitas"],
  },
  {
    id: "scholar",
    title: "Scholar by Candlelight",
    artist: "After the manner of Utrecht",
    year: "c. 1640",
    yearNum: 1640,
    movement: "Dutch Baroque",
    medium: "Oil on canvas",
    dimensions: "74 × 61 cm",
    image: "/gallery/hero-baroque.png",
    accent: "#b87333",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "A single flame carves the figure out of the surrounding dark; the world beyond the candle's reach simply ceases to be.",
    description:
      "Tenebrism at its purest. The scholar leans into his work, the page catching the only light in the room. The crimson drapery behind him is barely there — a warm breath of colour at the edge of visibility. The painting argues, quietly, that only what is illuminated truly exists. The quill is mid-stroke; the hour is late; the skull on the shelf is the one object the candle refuses to fully reveal.",
    provenance: [
      { year: "1640", note: "Painted in the circle of the Utrecht Caravaggisti" },
      { year: "1718", note: "Hung in a private study in Leiden" },
      { year: "1894", note: "Sold at Christie's, London" },
      { year: "1952", note: "Donated to the Senzia Museum by the Hale family" },
    ],
    conservatorNotes:
      "Infrared reflectography shows no underdrawing — the artist worked directly in dark tones, building form from shadow outward. The candle flame was repainted at least once; the current flame is slightly smaller than the original. Wax impasto in the highlights is intact and stable.",
    audioTrackId: "tr-2",
    relatedIds: ["vanitas", "assumption", "annunciation"],
  },
  {
    id: "garden-pond",
    title: "Garden by the Lily Pond",
    artist: "French School, Giverny",
    year: "c. 1899",
    yearNum: 1899,
    movement: "Impressionism",
    medium: "Oil on canvas",
    dimensions: "100 × 100 cm",
    image: "/gallery/hero-impressionism.png",
    accent: "#7fa08a",
    gallery: "Hall II — The Light Wing",
    blurb:
      "The pond holds the sky as faithfully as the trees do. Light is not depicted; it is assembled from a hundred broken strokes.",
    description:
      "Painted from the same spot on forty-seven separate mornings, this canvas records not the garden but the light upon it. The figures with parasols are anchors — they give the eye somewhere to rest among the shimmer. The water lilies are laid in with strokes that change direction every few centimetres, each catching a different facet of the moving surface. Up close, it is chaos; at a distance, it resolves into a vibrating, breathable afternoon.",
    provenance: [
      { year: "1899", note: "Painted at Giverny, studio of the French School" },
      { year: "1905", note: "Exhibited at the Salon d'Automne, Paris" },
      { year: "1923", note: "Private collection, Lyon" },
      { year: "1968", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The canvas is unlined, preserving the original surface texture. Cadmium yellow in the highlights has shown minor fading. Cross-section analysis confirms the use of a lead-white ground typical of the period. No retouching has been necessary since 1968.",
    audioTrackId: "tr-3",
    relatedIds: ["woman-parasol", "field-theory", "architects-lesson"],
  },
  {
    id: "field-theory",
    title: "Field Theory No. 7",
    artist: "New York School",
    year: "c. 1958",
    yearNum: 1958,
    movement: "Abstract Expressionism",
    medium: "Oil and enamel on canvas",
    dimensions: "240 × 200 cm",
    image: "/gallery/hero-modern.png",
    accent: "#c44536",
    gallery: "Hall III — The Modern Wing",
    blurb:
      "Gesture as autobiography. Three colours argue, then agree; the painting is the record of their negotiation.",
    description:
      "No subject but the act itself. The canvas — over two metres tall — was painted flat on the studio floor, the artist moving around and across it. Ochre, crimson, and black are laid in sweeping gestures that record the full arc of the arm; the enamel pools and breaks where the brush lifted. The painting is not a picture of something; it is the something — an event preserved in pigment. Standing before it, the viewer stands where the artist stood, in the middle of the making.",
    provenance: [
      { year: "1958", note: "Painted in a studio on Tenth Street, New York" },
      { year: "1962", note: "First exhibited at the Stable Gallery" },
      { year: "1971", note: "Private collection, Connecticut" },
      { year: "1995", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The enamel paint has developed fine craquelure in the thickest passages, consistent with its drying properties. The canvas is unprimed in the lower right quadrant, a deliberate choice by the artist. Surface dust is removed annually with a soft brush; no varnish has ever been applied.",
    audioTrackId: "tr-4",
    relatedIds: ["violin-newspaper", "garden-pond", "late-geometry"],
  },
  {
    id: "vanitas",
    title: "Vanitas with Silver Goblet",
    artist: "Dutch Golden Age, Circle of Leiden",
    year: "c. 1652",
    yearNum: 1652,
    movement: "Dutch Baroque",
    medium: "Oil on oak panel",
    dimensions: "82 × 65 cm",
    image: "/gallery/magnifier-still-life.png",
    accent: "#b87333",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "The overturned goblet, the half-peeled lemon, the skull. A 1652 meditation on luxury and its swift departure.",
    description:
      "Every object is a sentence in a sermon on transience. The silver goblet, overturned, has spilled its last wine; the lemon, half-peeled, is bright against the dark — its beauty already beginning to brown at the edges. The grapes are full, the oyster shells are empty, the pocket watch has stopped. The skull does not dominate; it sits among the luxuries as one more object on the table, no more and no less permanent than the rest. The candlelight is patient; it illuminates each thing equally, as if to say: all of this will go.",
    provenance: [
      { year: "1652", note: "Painted in the circle of the Leiden fijnschilders" },
      { year: "1701", note: "Inventory of a merchant's home, Amsterdam" },
      { year: "1859", note: "Acquired by a private collector in The Hague" },
      { year: "1941", note: "Hidden during wartime; recovered 1946" },
      { year: "1973", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The oak panel is in exceptional condition with no warping. The lemon peel retains visible impasto ridges from the original brushwork. X-ray shows the skull was enlarged during painting — the artist gave it more presence as the composition developed. The silver goblet contains traces of real silver powder mixed into the paint.",
    audioTrackId: "tr-5",
    relatedIds: ["scholar", "assumption", "annunciation"],
  },
  {
    id: "triptych-virgin",
    title: "Triptych of the Virgin",
    artist: "Workshop of the Lower Rhine",
    year: "c. 1320",
    yearNum: 1320,
    movement: "Gothic",
    medium: "Tempera on wood, gold leaf",
    dimensions: "96 × 140 cm (open)",
    image: "/gallery/era-gothic.png",
    accent: "#d4af37",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "Gold ground and elongated saints. The divine made flat, frontal, and luminous — presence before perspective.",
    description:
      "Before perspective came reverence. The triptych's centre panel holds the Virgin enthroned, frontal and weightless, against a field of gold leaf that is not background but light itself. The saints on the wings are elongated, their drapery a pattern of folded line rather than modelled form. There is no depth here, no shadow — the figures exist in a space that is not of this world. The gold was meant to catch candlelight and move; in a dark chapel, the painting breathed.",
    provenance: [
      { year: "1320", note: "Commissioned for a convent church, Lower Rhine" },
      { year: "1566", note: "Hidden during the Beeldenstorm" },
      { year: "1803", note: "Secularised with the convent" },
      { year: "1928", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The gold leaf is original and remarkably intact, protected by the closed wings for centuries. The panel has a vertical crack repaired in the 19th century with a butterfly insert. Tempera colours remain vivid due to the absence of varnish discolouration. The hinges are original iron, still functional.",
    relatedIds: ["architects-lesson", "annunciation", "assumption"],
  },
  {
    id: "architects-lesson",
    title: "The Architect's Lesson",
    artist: "Florentine Workshop",
    year: "c. 1460",
    yearNum: 1460,
    movement: "Early Renaissance",
    medium: "Fresco, transferred to canvas",
    dimensions: "140 × 110 cm",
    image: "/gallery/era-renaissance.png",
    accent: "#c9a35a",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "Harmonious figures in an architectural setting — the moment painting discovered linear perspective.",
    description:
      "The world tilted toward the viewer. Here, for the first time in the collection, space is constructed mathematically — the floor tiles recede to a single vanishing point at the master's eye. The figures have weight; their feet rest on the ground. The architecture is not backdrop but structure, the same geometry that builds the dome of the cathedral. The lesson being taught is not written on the scroll; it is the painting itself, demonstrating that the visible world can be measured and made.",
    provenance: [
      { year: "1460", note: "Painted as a fresco in a Florentine palazzo" },
      { year: "1820", note: "Detached from the wall and transferred to canvas" },
      { year: "1888", note: "Acquired by a dealer in Florence" },
      { year: "1947", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The transfer from fresco to canvas has preserved the composition but flattened the surface texture. Pentimenti visible in raking light show the vanishing point was adjusted during painting. The blue of the master's robe is azurite, now slightly greened by the binding medium. Areas of loss along the bottom edge were inpainted in 1961.",
    relatedIds: ["annunciation", "triptych-virgin", "assumption"],
  },
  {
    id: "assumption",
    title: "The Assumption of the Saints",
    artist: "Roman Workshop",
    year: "c. 1620",
    yearNum: 1620,
    movement: "Baroque",
    medium: "Oil on canvas",
    dimensions: "290 × 180 cm",
    image: "/gallery/era-baroque.png",
    accent: "#b87333",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "A dramatic ascent into swirling clouds. Diagonal composition, golden light from above — the theatre of the divine.",
    description:
      "Painting became a stage. The composition climbs on a steep diagonal — earth below, clouds above, and a single shaft of light descending from the upper left. The saints do not float serenely; they strain upward, drapery billowing, faces turned to the source of light. The viewer stands inside the scene, looking up. Every element is arranged for maximum emotional effect: the dark margins push the eye to the bright centre, where the light breaks through the clouds like a door opening.",
    provenance: [
      { year: "1620", note: "Painted for a Roman church, high altarpiece" },
      { year: "1798", note: "Removed during the French occupation" },
      { year: "1842", note: "Private collection, Genoa" },
      { year: "1936", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The large canvas has been lined twice; the current lining dates to 1955. The golden light is built from multiple translucent glazes of lead-tin yellow and ochre. A tear in the lower right (1.2 m) was repaired before acquisition. The original frame is lost; the current frame is a 19th-century replacement.",
    relatedIds: ["annunciation", "scholar", "vanitas"],
  },
  {
    id: "garden-party",
    title: "The Garden Party",
    artist: "French Rococo Workshop",
    year: "c. 1745",
    yearNum: 1745,
    movement: "Rococo",
    medium: "Oil on canvas",
    dimensions: "130 × 160 cm",
    image: "/gallery/era-rococo.png",
    accent: "#e0a899",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "Aristocratic figures at play among shellwork and pink silk. Ornament as a way of life.",
    description:
      "The grand theatre gave way to the garden party. Here, grace is everything. The figures converse, flirt, and pretend not to notice one another among topiary and fountains. Their silks — pink, pale blue, ivory — catch the diffuse light of a late afternoon. Every surface is curled and aware of itself: the foliage, the scrollwork of the bench, the ribbons on the gowns. There is no drama here, only the delicate social choreography of a world that knows it is beautiful and intends to remain so for as long as the light holds.",
    provenance: [
      { year: "1745", note: "Commissioned for a Parisian hôtel particulier" },
      { year: "1789", note: "Sequestered during the Revolution" },
      { year: "1815", note: "Restored to the family" },
      { year: "1901", note: "Sold at auction, Paris" },
      { year: "1959", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The varnish has yellowed slightly, warming the already-pastel palette. The pinks are a mixture of carmine and lead white, stable but light-sensitive. A water stain in the upper left corner dates from the 19th century. The canvas was relined in 1920 using a glue-paste method.",
    relatedIds: ["oath-consul", "assumption", "architects-lesson"],
  },
  {
    id: "oath-consul",
    title: "The Oath of the Consul",
    artist: "French Neoclassical Studio",
    year: "c. 1795",
    yearNum: 1795,
    movement: "Neoclassicism",
    medium: "Oil on canvas",
    dimensions: "260 × 210 cm",
    image: "/gallery/era-neoclassicism.png",
    accent: "#9da8b0",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "Stoic Roman figures in a marble setting. Clean line, civic virtue, the moral outline of Rome recalled.",
    description:
      "A reaction in the name of reason. The curls and pastels of the Rococo are gone; in their place, the marble. The composition is built on horizontals and verticals — the arches, the spear, the outstretched arm. The figures stand like statues, their drapery carved in sharp folds. The subject is Roman, but the message is contemporary: a revolution reaching two thousand years into the past to find its moral vocabulary. The oath is the painting's still centre; everything else is geometry arranged around it.",
    provenance: [
      { year: "1795", note: "Painted in the studio of a Parisian neoclassicist" },
      { year: "1812", note: "Hung in a government building" },
      { year: "1873", note: "Transferred to a national collection" },
      { year: "1944", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The painting is in excellent condition, with a smooth, almost enamel-like surface. The artist used a restricted palette of earth pigments and lead white. Infrared shows precise underdrawing in every figure. A small area of flaking in the lower left was consolidated in 1982.",
    relatedIds: ["garden-party", "cliffside-dusk", "architects-lesson"],
  },
  {
    id: "cliffside-dusk",
    title: "Cliffside at Dusk",
    artist: "German Romantic Circle",
    year: "c. 1825",
    yearNum: 1825,
    movement: "Romanticism",
    medium: "Oil on canvas",
    dimensions: "110 × 170 cm",
    image: "/gallery/era-romanticism.png",
    accent: "#6b7f8a",
    gallery: "Hall I — The Classical Wing",
    blurb:
      "A towering storm-lit mountain, a tiny figure on the cliff edge. The sublime: awe and solitude in one frame.",
    description:
      "Reason was not enough. The mountain fills the canvas, its peak lost in storm cloud, its flanks streaked with the last light. The figure on the cliff edge is barely there — a speck of human presence before an immensity that does not notice it. This is the sublime: not the beautiful, which can be held, but the vast, which cannot. The painting does not comfort; it confronts. The sky is not a backdrop; it is the subject, and it is indifferent.",
    provenance: [
      { year: "1825", note: "Painted in the circle of the German Romantics" },
      { year: "1860", note: "Private collection, Dresden" },
      { year: "1920", note: "Acquired by a collector in Munich" },
      { year: "1961", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The dark passages have suffered from bituminous paint deterioration, causing a subtle crackle pattern in the mountain's shadow. The figure on the cliff is barely visible to the naked eye but is clearly present in X-ray. The sky was painted wet-into-wet in a single session.",
    relatedIds: ["oath-consul", "garden-pond", "assumption"],
  },
  {
    id: "woman-parasol",
    title: "Woman with a Parasol",
    artist: "French Impressionist Circle",
    year: "c. 1886",
    yearNum: 1886,
    movement: "Impressionism",
    medium: "Oil on canvas",
    dimensions: "81 × 60 cm",
    image: "/gallery/era-impressionism.png",
    accent: "#7fa08a",
    gallery: "Hall II — The Light Wing",
    blurb:
      "A woman with a parasol in a field of poppies. Broken colour, dappled sunlight, the wind recorded in the grass.",
    description:
      "Painted in a single afternoon, this canvas captures a moment that lasted perhaps twenty minutes. The wind direction is recorded in the grass — every blade leans the same way. The parasol is a disc of cool light against the warm field; the woman's face is in shadow, her features barely suggested. The poppies are not painted as flowers but as touches of red, laid in at the very end, each one a separate decision. The painting is not about the woman; it is about the light that touched her for one afternoon and then moved on.",
    provenance: [
      { year: "1886", note: "Painted in the countryside near Giverny" },
      { year: "1891", note: "Exhibited at Durand-Ruel, Paris" },
      { year: "1910", note: "Private collection, Boston" },
      { year: "1970", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The canvas is unlined and retains its original tacking margins. The grass was painted with short, rapid strokes of viridian and chrome yellow. A faint fingerprint in the upper right corner is likely the artist's. No varnish present; the surface is matte as intended.",
    relatedIds: ["garden-pond", "field-theory", "cliffside-dusk"],
  },
  {
    id: "violin-newspaper",
    title: "Violin and Newspaper",
    artist: "Parisian Modernist Circle",
    year: "c. 1912",
    yearNum: 1912,
    movement: "Cubism",
    medium: "Oil on canvas",
    dimensions: "100 × 73 cm",
    image: "/gallery/era-cubism.png",
    accent: "#a8794b",
    gallery: "Hall III — The Modern Wing",
    blurb:
      "Fractured geometric planes in muted ochre and grey. The object broken open and reassembled — the frame shattered.",
    description:
      "The camera had won the likeness, so painting went elsewhere. Here the violin is not depicted but dismantled — its body, neck, and strings scattered across the canvas in faceted planes that show every side at once. The newspaper is a fragment of printed text, pasted into the composition as a reminder that this is a painting about seeing, not about a violin. The palette is deliberately restrained — browns, greys, ochre — so that the eye attends to structure, not colour. This is analysis made visible: the object taken apart and the parts arranged on a flat surface, honestly, without the pretence of a window.",
    provenance: [
      { year: "1912", note: "Painted in a studio at Montmartre" },
      { year: "1916", note: "Collected by a dealer in the rue Lafitte" },
      { year: "1934", note: "Private collection, Zurich" },
      { year: "1981", note: "Acquired by the Senzia Museum" },
    ],
    conservatorNotes:
      "The surface includes areas of simulated collage (painted newspaper text) rather than actual pasted paper. The faceted planes were built up in thin, opaque layers. A fine network of age craquelure is present but stable. The original frame is a simple strip frame, consistent with the period.",
    relatedIds: ["field-theory", "late-geometry", "garden-pond"],
  },
];

// Derived: all movements, sorted chronologically
export const movements: string[] = Array.from(
  new Set(collection.map((p) => p.movement))
).sort(
  (a, b) =>
    collection.find((p) => p.movement === a)!.yearNum -
    collection.find((p) => p.movement === b)!.yearNum
);

export function getPiece(id: string): CollectionPiece | undefined {
  return collection.find((p) => p.id === id);
}

export function getRelated(piece: CollectionPiece): CollectionPiece[] {
  return piece.relatedIds
    .map((id) => getPiece(id))
    .filter((p): p is CollectionPiece => Boolean(p));
}

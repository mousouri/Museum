// Image generation script for the Lumen Museum of Art History.
// Generates 16 artworks SEQUENTIALLY (to avoid 429 rate limits) into /public/gallery.
// Valid sizes must have both dims as multiples of 32 between 512-2880, <= 2^22 px.
// Run: bun run scripts/gen-images.ts
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "public", "gallery");
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

type Job = { file: string; size: string; prompt: string };

const jobs: Job[] = [
  // ---- Hero (4 cinematic masterpieces, 1344x768) ----
  {
    file: "hero-renaissance.png",
    size: "1344x768",
    prompt:
      "Italian High Renaissance painting of the Annunciation, an archangel with luminous wings appearing before a kneeling maiden in a columned loggia, soft sfumato modelling, egg tempera and oil on panel, golden afternoon light, harmonious balanced composition, museum masterpiece, ultra detailed, 16th century",
  },
  {
    file: "hero-baroque.png",
    size: "1344x768",
    prompt:
      "Baroque chiaroscuro painting of a scholar at a candlelit desk writing, deep shadows, single warm light source, rich crimson drapery, tenebrism, dramatic realism, oil on canvas, museum masterpiece, ultra detailed, 17th century",
  },
  {
    file: "hero-impressionism.png",
    size: "1344x768",
    prompt:
      "Impressionist painting of a sunlit garden beside a lily pond, figures with parasols, broken visible brushstrokes, dappled light, vibrant pastels, oil on canvas, museum masterpiece, ultra detailed, late 19th century",
  },
  {
    file: "hero-modern.png",
    size: "1344x768",
    prompt:
      "Abstract expressionist painting, bold layered fields of ochre crimson and black with energetic gestural strokes, mid-century modern, large scale, oil on canvas, museum masterpiece, ultra detailed, mid 20th century",
  },
  // ---- Magnifier still life (high detail, 1536x1024) ----
  {
    file: "magnifier-still-life.png",
    size: "1536x1024",
    prompt:
      "Dutch Golden Age vanitas still life, overturned silver goblet, peeled lemon with spiral peel, ripe grapes, oyster shells, walnut, ivory skull, pocket watch, silk velvet cloth on dark oak table, candlelight, extreme fine detail, every texture crisp, museum oil on canvas, 17th century",
  },
  // ---- Timeline era thumbnails (8, square 1024x1024) ----
  {
    file: "era-gothic.png",
    size: "1024x1024",
    prompt:
      "Gothic altarpiece panel, gilded gold leaf background, elongated solemn saints with halos, tempera on wood, Byzantine influence, medieval, ultra detailed, museum quality",
  },
  {
    file: "era-renaissance.png",
    size: "1024x1024",
    prompt:
      "Early Renaissance fresco, harmonious figures in architectural setting, soft linear perspective, muted earth tones, tempera, 15th century Italy, museum quality, ultra detailed",
  },
  {
    file: "era-baroque.png",
    size: "1024x1024",
    prompt:
      "Baroque religious painting, dramatic ascent into swirling clouds, golden light from above, dynamic diagonal composition, rich drapery, oil on canvas, museum quality, ultra detailed",
  },
  {
    file: "era-rococo.png",
    size: "1024x1024",
    prompt:
      "Rococo fête galante, aristocratic figures conversing in a garden, pastel pink and blue silks, ornate foliage, ornamental elegance, oil on canvas, museum quality, ultra detailed",
  },
  {
    file: "era-neoclassicism.png",
    size: "1024x1024",
    prompt:
      "Neoclassical painting, stoic Roman figures in marble setting, crisp draughtsmanship, restrained palette, balanced composition, oil on canvas, museum quality, ultra detailed",
  },
  {
    file: "era-romanticism.png",
    size: "1024x1024",
    prompt:
      "Romantic sublime landscape, towering storm-lit mountain, tiny figure on a cliff edge, vast dramatic sky, awe and solitude, oil on canvas, museum quality, ultra detailed",
  },
  {
    file: "era-impressionism.png",
    size: "1024x1024",
    prompt:
      "Impressionist scene, woman with parasol in a field of poppies, broken color, dappled sunlight, soft haze, oil on canvas, museum quality, ultra detailed",
  },
  {
    file: "era-cubism.png",
    size: "1024x1024",
    prompt:
      "Analytical cubist still life, fractured geometric planes in muted browns greys and ochre, violin and newspaper on a table, faceted forms, oil on canvas, museum quality, ultra detailed",
  },
  // ---- Virtual tour gallery panoramas (3, wide 2304x768 = 3:1) ----
  {
    file: "tour-hall-1.png",
    size: "2304x768",
    prompt:
      "Wide interior panorama of a classical art museum gallery, Renaissance and Baroque oil paintings in gilded frames on warm burgundy walls, polished parquet floor, marble columns, soft museum spotlights, ornate coffered ceiling, no people, photorealistic architectural photography, symmetrical composition",
  },
  {
    file: "tour-hall-2.png",
    size: "2304x768",
    prompt:
      "Wide interior panorama of a light impressionist museum gallery, pale walls with framed landscape paintings, pale oak floor, large skylight with diffuse daylight, minimalist benches, no people, photorealistic architectural photography, symmetrical composition",
  },
  {
    file: "tour-hall-3.png",
    size: "2304x768",
    prompt:
      "Wide interior panorama of a contemporary art museum wing, white cube space, large abstract canvases on white walls, polished concrete floor, track lighting, soaring ceiling, no people, photorealistic architectural photography, symmetrical composition",
  },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function generate(zai: any, job: Job) {
  const outPath = path.join(OUT, job.file);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 10000) {
    console.log(`[skip] ${job.file} already exists`);
    return { ...job, ok: true, skipped: true };
  }
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const t0 = Date.now();
      const resp = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size,
      });
      const b64 = resp.data[0].base64;
      const buf = Buffer.from(b64, "base64");
      fs.writeFileSync(outPath, buf);
      const dt = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`[ok] ${job.file} (${(buf.length / 1024).toFixed(0)}KB, ${dt}s)`);
      return { ...job, ok: true };
    } catch (e: any) {
      const msg = e?.message ?? String(e);
      console.log(`[retry ${attempt}] ${job.file}: ${msg.slice(0, 120)}`);
      // longer backoff for rate limits
      await sleep(3000 * attempt);
    }
  }
  console.log(`[FAIL] ${job.file}`);
  return { ...job, ok: false };
}

(async () => {
  const LIMIT = process.env.LIMIT ? parseInt(process.env.LIMIT, 10) : jobs.length;
  console.log(`Generating up to ${LIMIT} new images (skipping existing) into ${OUT} ...`);
  const zai = await ZAI.create();
  const t0 = Date.now();
  const results: { file: string; ok: boolean }[] = [];
  let generated = 0;
  for (let i = 0; i < jobs.length; i++) {
    if (generated >= LIMIT) {
      console.log(`[stop] reached LIMIT of ${LIMIT} new images`);
      break;
    }
    const job = jobs[i];
    const existed =
      fs.existsSync(path.join(OUT, job.file)) &&
      fs.statSync(path.join(OUT, job.file)).size > 10000;
    const r = await generate(zai, job);
    results.push(r);
    if (!existed && r.ok) generated++;
    if (i < jobs.length - 1) await sleep(1200);
  }
  const ok = results.filter((r) => r.ok).length;
  const fail = results.filter((r) => !r.ok);
  console.log(`Done in ${((Date.now() - t0) / 1000).toFixed(1)}s — ${ok}/${results.length} ok (${generated} newly generated)`);
  if (fail.length) {
    console.log("Failed:", fail.map((f) => f.file));
  }
})();

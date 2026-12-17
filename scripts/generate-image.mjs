#!/usr/bin/env node
/**
 * Automated Photorealistic Image Pipeline (< 100 KB WebP) for EarPadMatcher.com
 * STRICT HARD LIMITS:
 * - ONLY runs for items with type === "transactional" AND requiresImage === true
 * - HARD CIRCUIT BREAKER: MAX_IMAGES = 20 across the entire project (blocks any 21st image call!)
 * - Calls Supabase Edge Function `earpadmatcher-images` (gpt-image-2.5-flare, quality="low", output_format="webp")
 * - Verifies & compresses with `sharp` strictly under 100 KB (< 102,400 bytes)
 * - Tracks visual signatures in data/used-image-prompts.json for zero visual repetition on Home
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug best-sony-wh-1000xm5-replacement-ear-pads
 *   node scripts/generate-image.mjs --all-pending
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/earpadmatcher-images";
const TOKEN = "epm-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
const MAX_IMAGES = 20; // STRICT HARD CAP from project specification

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level editorial framing across a dark matte audio engineering desk",
  "50mm shallow depth-of-field macro highlighting stitched ear pad seams and memory foam bevels",
  "three-quarter elevated angle looking cleanly across an acoustic testing bench",
  "diagonal documentary close-up showing headphone ear cup geometry and replacement cushions",
  "low-angle flagship product shot emphasizing brushed aluminum yokes and plush cushion thickness",
  "40mm clean overhead-tilted flatlay with architectural studio alignment",
  "85mm tight macro detail focusing on perforated sheepskin, cooling gel fabric, and clip rings",
  "wide-medium studio frame pairing over-ear headphones and replacement accessories in crisp focus",
];

const LIGHTINGS = [
  "soft diffused cool studio key light with subtle violet edge rim reflection",
  "crisp neutral 5200K overhead softbox illumination with clean dark-surface shadows",
  "warm late-afternoon architectural daylight grazing textured walnut and leather grain",
  "cool overcast studio window light with high-contrast metallic highlights",
  "cinematic side-lit audio flagship lighting with subtle ice-cyan hardware sheen",
  "balanced matte editorial lighting revealing fine fabric weave and foam contours",
];

const SETTINGS = [
  "minimalist matte obsidian slate audio testing studio bench",
  "brushed anodized titanium and dark oak mastering desk",
  "architectural charcoal concrete surface inside a modern headphone acoustics lab",
  "warm dark walnut desk beside blurred studio monitor hardware",
  "sleek dark acoustic foam workbench with clean studio cable management",
  "frosted architectural glass and graphite electronics design table",
];

const PALETTES = [
  "deep obsidian black, brushed titanium silver, subtle electric violet rim, charcoal foam",
  "matte graphite, midnight navy, ice-cyan cooling gel accent, warm walnut",
  "anodized aluminum silver, sandstone cream, dark slate gray, subtle copper hardware",
  "carbon black, crimson metallic trim, matte slate, crisp neutral white highlights",
  "deep charcoal, warm dark chestnut wood, perforated black lambskin, soft platinum",
  "matte basalt gray, emerald rim accent, breathable dark sports mesh, steel hardware",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function loadPlan() {
  return fs
    .readFileSync(SEO_PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function getExistingImageFiles() {
  if (!fs.existsSync(OUT_DIR)) return [];
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp"));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  const usedAngles = new Set(usedList.slice(-3).map((u) => u.camera));
  for (let offset = 0; offset < 128; offset++) {
    const idx = item.id + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 3) % SETTINGS.length];
    const palette = PALETTES[(idx + 5) % PALETTES.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}`;
    if (!usedSignatures.has(signature) && (!usedAngles.has(camera) || offset > 16)) {
      return { camera, lighting, setting, palette, signature };
    }
  }
  const idx = item.id;
  return {
    camera: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[(idx + 1) % LIGHTINGS.length],
    setting: SETTINGS[(idx + 2) % SETTINGS.length],
    palette: PALETTES[(idx + 4) % PALETTES.length],
    signature: `unique-${item.id}-${Date.now()}`,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 76;

  for (let attempt = 0; attempt < 12; attempt++) {
    const out = await sharp(buffer)
      .resize({
        width,
        height: Math.round((width * 9) / 16),
        fit: "cover",
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 44) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.85));
      quality = Math.max(36, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, height: 360, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 34, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-image/informational item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  const existingFiles = getExistingImageFiles();
  const alreadyExists = fs.existsSync(outPath);

  if (!force && alreadyExists) {
    const sz = fs.statSync(outPath).size;
    if (sz < MAX_BYTES && sz > 2000) {
      return { slug: item.slug, skipped: true, bytes: sz };
    }
  }

  // HARD CIRCUIT BREAKER: never exceed 20 total distinct images in public/images/articles/
  if (!alreadyExists && existingFiles.length >= MAX_IMAGES) {
    throw new Error(
      `HARD CAP BLOCKED: Already reached MAX_IMAGES=${MAX_IMAGES} in ${OUT_DIR}. Refusing to call image API for ${item.slug}.`
    );
  }

  const used = loadUsedPrompts();
  if (!alreadyExists && used.length >= MAX_IMAGES) {
    throw new Error(
      `HARD CAP BLOCKED: data/used-image-prompts.json already tracks ${used.length}/${MAX_IMAGES} images.`
    );
  }

  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.title;
  const prompt = `${subject}, photographed on a ${combo.setting}, ${combo.camera}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-epm-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const latestUsed = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  latestUsed.push({
    slug: item.slug,
    subject,
    setting: combo.setting,
    camera: combo.camera,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(latestUsed);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const force = args.includes("--force");
  const allPending = args.includes("--all-pending");

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const plan = loadPlan();
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found in seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  } else if (allPending) {
    const plan = loadPlan().filter((x) => x.type === "transactional" && x.requiresImage === true);
    if (plan.length !== MAX_IMAGES) {
      console.error(`Plan error: expected ${MAX_IMAGES} requiresImage items, found ${plan.length}`);
      process.exit(1);
    }
    const results = [];
    for (const item of plan) {
      const r = await generateImageForItem(item, { force });
      console.log(`[${results.length + 1}/${MAX_IMAGES}] ${r.slug}: ${r.skipped ? "SKIP" : "GEN"} (${Math.round(r.bytes / 1024)} KB)`);
      results.push(r);
    }
    console.log(`DONE: ${results.length}/${MAX_IMAGES} images verified < 100 KB.`);
  }
}

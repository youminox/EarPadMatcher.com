#!/usr/bin/env node
/**
 * Complete Stage 3 Final Audit for EarPadMatcher.com
 * Verifies:
 * - 240/240 articles completed & valid on disk
 * - 120 transactional (>= 1,100 words, 4-6 real Amazon models) + 120 informational (>= 850 words, 0 images)
 * - Strictly 20 .webp images (< 100 KB each) + 20 unique entries in data/used-image-prompts.json
 * - 48 Day-1 indexed (6/cluster) + 192 vault (drip schedule intact)
 * - Zero global canonical in layout.tsx, AdSense Auto Ads + ads.txt verified, Amazon tags charlielingan-20 / charlielingan-21
 * - Zero massive article JSON leaks in .next/static/chunks
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");

const errors = [];

const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));

const pending = plan.filter((x) => x.status !== "completed");
if (plan.length !== 240) errors.push(`Expected 240 planned articles, got ${plan.length}`);
if (pending.length > 0) errors.push(`${pending.length} articles are still not marked completed`);

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
if (files.length !== 240) errors.push(`Expected 240 JSON files in src/content/articles, got ${files.length}`);

const imgs = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (imgs.length !== 20) errors.push(`Expected strictly 20 .webp images, got ${imgs.length}`);
for (const f of imgs) {
  const sz = fs.statSync(path.join(IMAGES_DIR, f)).size;
  if (sz >= 100 * 1024 || sz < 2000) errors.push(`Image ${f} size invalid: ${sz} bytes`);
}

if (!fs.existsSync(USED_PROMPTS_PATH)) {
  errors.push("Missing data/used-image-prompts.json");
} else {
  const used = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  if (used.length !== 20) errors.push(`Expected 20 entries in used-image-prompts.json, got ${used.length}`);
  const sigs = new Set(used.map((u) => u.signature));
  if (sigs.size !== 20) errors.push(`Duplicate visual signatures in used-image-prompts.json: ${sigs.size}/20`);
}

// Check layout.tsx has NO global canonical and HAS AdSense client
const layoutSrc = fs.readFileSync(path.join(ROOT, "src", "app", "layout.tsx"), "utf8");
if (layoutSrc.includes("canonical:")) errors.push("RootLayout must NOT declare a global canonical!");
if (!layoutSrc.includes("adsbygoogle.js")) errors.push("Missing Google AdSense Auto Ads script in layout.tsx");

const adsTxt = fs.readFileSync(path.join(ROOT, "public", "ads.txt"), "utf8");
if (!adsTxt.includes("pub-1070738569472471")) errors.push("public/ads.txt missing pub-1070738569472471");

const amazonSrc = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonSrc.includes("charlielingan-20") || !amazonSrc.includes("charlielingan-21")) {
  errors.push("src/lib/amazon.ts missing charlielingan-20 / charlielingan-21");
}

// Check .next/static/chunks for article body leaks if built
const chunksDir = path.join(ROOT, ".next", "static", "chunks");
if (fs.existsSync(chunksDir)) {
  const walk = (dir) => {
    let out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out = out.concat(walk(full));
      else if (entry.name.endsWith(".js")) out.push(full);
    }
    return out;
  };
  const jsFiles = walk(chunksDir);
  const largest = jsFiles.reduce((max, f) => Math.max(max, fs.statSync(f).size), 0);
  console.log(`Client JS chunks checked: ${jsFiles.length} files, largest=${Math.round(largest / 1024)} KB`);
  if (largest > 450 * 1024) {
    errors.push(`Suspiciously large client JS chunk (${Math.round(largest / 1024)} KB) — check for server-only leak`);
  }
}

// Run verify-batch across all 240 items
try {
  execSync("node scripts/verify-batch.mjs", { stdio: "inherit" });
} catch {
  errors.push("verify-batch.mjs failed");
}

if (errors.length > 0) {
  console.error("FINAL AUDIT FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
  process.exit(1);
}
console.log("=== FINAL AUDIT PASSED 100% (240/240 ARTICLES + 20/20 IMAGES + ISR VAULT + CLEAN BUNDLE) ===");

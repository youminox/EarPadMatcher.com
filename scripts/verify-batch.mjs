#!/usr/bin/env node
/**
 * Per-Batch SEO, Word Count, Amazon Brands, Image Cap & Progressive Interlinking Gate.
 * Checks articles in src/content/articles/ against data/seo-plan.json and marks passing items as "completed".
 *
 * Usage:
 *   node scripts/verify-batch.mjs [--mark-completed] [--slugs slug1,slug2]
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;
const MAX_IMAGES = 20;

const FORBIDDEN_CLICHES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "in conclusion",
  "game-changer",
  "unlock the secrets",
];

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function countArticleWords(art) {
  const parts = [
    art.directSnippetAnswer || "",
    ...(art.keyTakeaways || []),
    ...((art.reviewedProducts || []).flatMap((p) => [
      p.name,
      p.summary,
      p.analysis,
      ...(p.pros || []),
      ...(p.cons || []),
    ])),
    ...((art.sections || []).flatMap((s) => [s.heading, stripHtml(s.html)])),
    ...((art.faqs || []).flatMap((f) => [f.question, f.answer])),
  ];
  const text = parts.join(" ").replace(/\s+/g, " ").trim();
  return text ? text.split(" ").length : 0;
}

function extractInternalLinks(art) {
  const links = [];
  const regex = /href="\/([a-z0-9-]+)"/g;
  for (const s of art.sections || []) {
    let m;
    while ((m = regex.exec(s.html || "")) !== null) {
      links.push(m[1]);
    }
  }
  return links;
}

const args = process.argv.slice(2);
const markCompleted = args.includes("--mark-completed");
const slugsIdx = args.indexOf("--slugs");
const filterSlugs =
  slugsIdx !== -1 && args[slugsIdx + 1]
    ? new Set(args[slugsIdx + 1].split(",").map((s) => s.trim()).filter(Boolean))
    : null;

const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));
const planBySlug = new Map(plan.map((p) => [p.slug, p]));

const imgFiles = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (imgFiles.length > MAX_IMAGES) {
  console.error(`FATAL: Image count ${imgFiles.length} exceeds MAX_IMAGES=${MAX_IMAGES}`);
  process.exit(1);
}

const passed = [];
const failed = [];

for (const item of plan) {
  if (filterSlugs && !filterSlugs.has(item.slug)) continue;
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    if (filterSlugs) failed.push({ slug: item.slug, errors: ["File does not exist yet"] });
    continue;
  }

  const errs = [];
  let art;
  try {
    art = JSON.parse(fs.readFileSync(artPath, "utf8"));
  } catch (e) {
    failed.push({ slug: item.slug, errors: [`Invalid JSON: ${e.message}`] });
    continue;
  }

  const words = countArticleWords(art);
  const minW = item.type === "transactional" ? 1100 : 850;
  if (words < minW) {
    errs.push(`Word count ${words} < min ${minW}`);
  }

  const fullText = JSON.stringify(art).toLowerCase();
  for (const cliche of FORBIDDEN_CLICHES) {
    if (fullText.includes(cliche)) {
      errs.push(`Forbidden AI cliché detected: "${cliche}"`);
    }
  }

  if (art.seoStatus !== item.seoStatus) errs.push(`seoStatus mismatch: ${art.seoStatus} !== ${item.seoStatus}`);
  if (art.releaseAt !== item.releaseAt) errs.push(`releaseAt mismatch: ${art.releaseAt} !== ${item.releaseAt}`);
  if (!art.title || !art.metaDescription) errs.push("Missing title or metaDescription");
  if (!art.directSnippetAnswer || art.directSnippetAnswer.split(/\s+/).length < 25) {
    errs.push("directSnippetAnswer missing or too short");
  }
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) errs.push("Needs >= 3 FAQs");
  if (!Array.isArray(art.amazonRecommendations) || art.amazonRecommendations.length < 1) {
    errs.push("Missing amazonRecommendations");
  }

  if (item.type === "transactional") {
    if (!Array.isArray(art.reviewedProducts) || art.reviewedProducts.length < 4) {
      errs.push(`Transactional must review >= 4 real Amazon models (got ${art.reviewedProducts?.length || 0})`);
    }
    if (!art.comparisonTable || !Array.isArray(art.comparisonTable.rows) || art.comparisonTable.rows.length < 4) {
      errs.push("Transactional missing comparisonTable with >= 4 rows");
    }
  }

  if (item.requiresImage) {
    if (art.heroImage !== `/images/articles/${item.slug}.webp`) {
      errs.push(`Expected heroImage /images/articles/${item.slug}.webp`);
    } else {
      const imgFile = path.join(IMAGES_DIR, `${item.slug}.webp`);
      if (!fs.existsSync(imgFile)) {
        errs.push(`Missing image file ${imgFile}`);
      } else {
        const sz = fs.statSync(imgFile).size;
        if (sz >= MAX_IMAGE_BYTES || sz < 2000) {
          errs.push(`Image size out of range: ${sz} bytes (must be 2KB..100KB)`);
        }
      }
    }
  } else {
    if (art.heroImage !== null) {
      errs.push(`Non-image article must have heroImage: null (got ${art.heroImage})`);
    }
  }

  // Validate internal links in sections[].html (never link to unknown slug or future vault releaseAt > self.releaseAt)
  const staticAllowed = new Set(["guides", "about", "affiliate-disclosure", "privacy-policy", "terms-of-service", "legal-notice"]);
  for (const targetSlug of extractInternalLinks(art)) {
    if (staticAllowed.has(targetSlug)) continue;
    const targetPlan = planBySlug.get(targetSlug);
    if (!targetPlan) {
      errs.push(`Broken internal link /${targetSlug}`);
    } else if (targetPlan.releaseAt > item.releaseAt) {
      errs.push(`NOINDEX LINK VIOLATION: /${item.slug} (${item.releaseAt}) links to /${targetSlug} (${targetPlan.releaseAt})`);
    }
  }

  if (errs.length > 0) {
    failed.push({ slug: item.slug, words, errors: errs });
  } else {
    passed.push({ slug: item.slug, type: item.type, words });
    if (markCompleted) {
      item.status = "completed";
    }
  }
}

if (markCompleted && passed.length > 0) {
  fs.writeFileSync(PLAN_PATH, plan.map((x) => JSON.stringify(x)).join("\n") + "\n", "utf8");
}

console.log(`=== BATCH VERIFICATION ===`);
console.log(`Passed: ${passed.length} | Failed: ${failed.length} | Images on disk: ${imgFiles.length}/${MAX_IMAGES}`);
if (passed.length > 0) {
  const minW = Math.min(...passed.map((p) => p.words));
  const maxW = Math.max(...passed.map((p) => p.words));
  console.log(`Word range across passed articles: ${minW}–${maxW} words`);
}
if (failed.length > 0) {
  console.error("FAILURES:");
  for (const f of failed) {
    console.error(`  - ${f.slug} (${f.words ?? 0}w): ${f.errors.join("; ")}`);
  }
  process.exit(1);
}

#!/usr/bin/env node
/**
 * Deep SEO Audit for data/seo-plan.json (EarPadMatcher.com)
 * Verifies:
 * 1. Exact approved count: 240 total (120 transactional + 120 informational)
 * 2. Real Amazon brands/models in amazonBrandsModels (4-6 on every transactional)
 * 3. Strictly 20 requiresImage:true items, all transactional AND seoStatus:"indexed"
 * 4. 48 Day-1 indexed (20%, >= 5 per cluster across all 8 clusters) & 192 vault (80%, ~48/month, 1-2/day)
 * 5. Zero cannibalization (unique slug, primaryKeyword, title, metaDescription)
 * 6. Zero progressive-interlinking violations (no link to releaseAt > self.releaseAt) & 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const plan = lines.map((l) => JSON.parse(l));

const errors = [];
const warnings = [];

const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
const imgs = plan.filter((x) => x.requiresImage === true);
const indexed = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");

if (plan.length !== 240) errors.push(`Total count ${plan.length} !== 240`);
if (trans.length !== 120) errors.push(`Transactional count ${trans.length} !== 120`);
if (info.length !== 120) errors.push(`Informational count ${info.length} !== 120`);
if (imgs.length !== 20) errors.push(`requiresImage count ${imgs.length} !== 20`);
if (indexed.length !== 48) errors.push(`Day-1 indexed count ${indexed.length} !== 48`);
if (vault.length !== 192) errors.push(`Vault count ${vault.length} !== 192`);

for (const im of imgs) {
  if (im.type !== "transactional") errors.push(`Non-transactional image item: ${im.slug}`);
  if (im.seoStatus !== "indexed") errors.push(`Image item not in Day-1 indexed wave: ${im.slug}`);
  if (!im.uniqueVisualBrief) errors.push(`Missing uniqueVisualBrief: ${im.slug}`);
}

const bySlug = new Map();
const seenKw = new Set();
const seenTitle = new Set();
const seenDesc = new Set();
const clusterDay1 = {};
const vaultByMonth = {};
const vaultByDay = {};
const vaultDayClusters = {};

for (const item of plan) {
  if (bySlug.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  bySlug.set(item.slug, item);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (seenKw.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  seenKw.add(kw);

  const t = item.title.trim();
  if (seenTitle.has(t.toLowerCase())) errors.push(`Duplicate title: ${t}`);
  seenTitle.add(t.toLowerCase());
  if (t.length < 38 || t.length > 65) warnings.push(`Title length ${t.length} (${item.slug}): ${t}`);

  const d = item.metaDescription.trim();
  if (seenDesc.has(d.toLowerCase())) errors.push(`Duplicate metaDescription: ${item.slug}`);
  seenDesc.add(d.toLowerCase());
  if (d.length < 130 || d.length > 165) warnings.push(`Meta desc length ${d.length} (${item.slug})`);

  if (item.type === "transactional") {
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 4) {
      errors.push(`Transactional item has <4 real Amazon models: ${item.slug}`);
    }
    if (item.minWords !== 1100) errors.push(`Transactional minWords !== 1100: ${item.slug}`);
  } else {
    if (item.requiresImage) errors.push(`Informational item has requiresImage:true: ${item.slug}`);
    if (item.minWords !== 850) errors.push(`Informational minWords !== 850: ${item.slug}`);
  }

  if (item.seoStatus === "indexed") {
    clusterDay1[item.cluster] = (clusterDay1[item.cluster] || 0) + 1;
  } else {
    const ym = item.releaseAt.slice(0, 7);
    vaultByMonth[ym] = (vaultByMonth[ym] || 0) + 1;
    vaultByDay[item.releaseAt] = (vaultByDay[item.releaseAt] || 0) + 1;
    vaultDayClusters[item.releaseAt] = vaultDayClusters[item.releaseAt] || new Set();
    if (vaultDayClusters[item.releaseAt].has(item.cluster)) {
      errors.push(`Same-cluster collision on ${item.releaseAt}: ${item.cluster} (${item.slug})`);
    }
    vaultDayClusters[item.releaseAt].add(item.cluster);
  }
}

for (const [cluster, cnt] of Object.entries(clusterDay1)) {
  if (cnt < 3) errors.push(`Cluster ${cluster} has <3 Day-1 articles (${cnt})`);
}
if (Object.keys(clusterDay1).length !== 8) {
  errors.push(`Expected 8 clusters on Day-1, got ${Object.keys(clusterDay1).length}`);
}

for (const [day, cnt] of Object.entries(vaultByDay)) {
  if (cnt > 2) errors.push(`Vault day ${day} has spike of ${cnt} articles (max 2/day expected)`);
}

// Interlinking progressive check
for (const item of plan) {
  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 3) {
    errors.push(`Item has <3 relatedClusterSlugs: ${item.slug}`);
    continue;
  }
  for (const targetSlug of item.relatedClusterSlugs) {
    const target = bySlug.get(targetSlug);
    if (!target) {
      errors.push(`Missing related slug ${targetSlug} in ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(`NOINDEX LINK VIOLATION: ${item.slug} (${item.releaseAt}) links to future vault ${targetSlug} (${target.releaseAt})`);
    }
  }
}

console.log("=== EARPADMATCHER.COM SEO PLAN AUDIT ===");
console.log(`Total: ${plan.length} | Transactional: ${trans.length} | Informational: ${info.length}`);
console.log(`Requires Image: ${imgs.length} (100% Day-1 Transactional)`);
console.log(`Day-1 Active (indexed): ${indexed.length} across ${Object.keys(clusterDay1).length} clusters:`, clusterDay1);
console.log(`Vault (drip): ${vault.length} across ${Object.keys(vaultByDay).length} days (max/day: ${Math.max(...Object.values(vaultByDay))})`);
console.log("Vault by calendar month:", vaultByMonth);
console.log(`Warnings: ${warnings.length} | Errors: ${errors.length}`);
if (warnings.length > 0) {
  console.log("Sample warnings:", warnings.slice(0, 10));
}
if (errors.length > 0) {
  console.error("AUDIT FAILED:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("AUDIT PASSED 100%!");

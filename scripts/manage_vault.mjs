#!/usr/bin/env node
/**
 * EarPadMatcher.com ISR Drip-Feed Vault Manager CLI (modeled on fuxion.site)
 *
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs status --as-of 2027-02-15
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function loadPlan() {
  return fs
    .readFileSync(PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function savePlan(plan) {
  fs.writeFileSync(PLAN_PATH, plan.map((x) => JSON.stringify(x)).join("\n") + "\n", "utf8");
}

function isPublished(item, asOf) {
  if (item.seoStatus === "indexed") return true;
  if (item.seoStatus === "vault" && item.releaseAt) return asOf >= item.releaseAt;
  return false;
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";

if (cmd === "status") {
  const asOfIdx = args.indexOf("--as-of");
  const asOf = asOfIdx !== -1 && args[asOfIdx + 1] ? args[asOfIdx + 1] : new Date().toISOString().slice(0, 10);
  const plan = loadPlan();
  const completedFiles = fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).length
    : 0;

  const active = plan.filter((a) => isPublished(a, asOf));
  const day1 = plan.filter((a) => a.seoStatus === "indexed");
  const unlocked = plan.filter((a) => a.seoStatus === "vault" && a.releaseAt && asOf >= a.releaseAt);
  const pending = plan
    .filter((a) => a.seoStatus === "vault" && a.releaseAt && asOf < a.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  const byMonth = {};
  for (const a of pending) {
    const ym = a.releaseAt.slice(0, 7);
    byMonth[ym] = (byMonth[ym] || 0) + 1;
  }

  console.log(`=== EARPADMATCHER.COM SEO VAULT STATUS (as of ${asOf}) ===`);
  console.log(`Total planned articles:      ${plan.length} (${completedFiles} written in src/content/articles)`);
  console.log(`  Active & indexable now:    ${active.length} (${day1.length} Day-1 + ${unlocked.length} unlocked from vault)`);
  console.log(`  Scheduled in drip vault:   ${pending.length}`);
  console.log(`  Transactional / Info:      ${plan.filter((a) => a.type === "transactional").length} / ${plan.filter((a) => a.type === "informational").length}`);
  console.log(`  Featured with images:      ${plan.filter((a) => a.requiresImage).length} (all Day-1 active)`);
  console.log("\nUpcoming monthly schedule:");
  for (const ym of Object.keys(byMonth).sort()) {
    console.log(`  ${ym}: +${byMonth[ym]} articles`);
  }
  if (pending.length > 0) {
    console.log("\nNext 10 scheduled releases:");
    for (const a of pending.slice(0, 10)) {
      console.log(`  ${a.releaseAt} | [${a.type}] [${a.cluster}] /${a.slug}`);
    }
  }
} else if (cmd === "release") {
  const cntIdx = args.indexOf("--count");
  const count = cntIdx !== -1 && args[cntIdx + 1] ? Math.max(1, parseInt(args[cntIdx + 1], 10)) : 5;
  const today = new Date().toISOString().slice(0, 10);
  const plan = loadPlan();
  const pending = plan
    .filter((a) => a.seoStatus === "vault" && a.releaseAt && today < a.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);
  const toPromote = pending.slice(0, count);

  for (const item of toPromote) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artPath)) {
      const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  savePlan(plan);
  console.log(`Promoted ${toPromote.length} vault articles to indexed (date=${today}):`);
  for (const item of toPromote) {
    console.log(`  + /${item.slug} (${item.title})`);
  }
} else {
  console.error("Unknown command. Use: status [--as-of YYYY-MM-DD] | release --count N");
  process.exit(1);
}

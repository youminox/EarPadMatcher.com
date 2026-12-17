#!/usr/bin/env node
/**
 * Syncs EarPadMatcher.com articles metadata to Supabase (`earpadmatcher_articles`)
 * via `earpadmatcher-chat` Edge Function `sync_articles` action.
 * Respects ISR Vault status: only currently published articles are marked `active: true` so
 * the AI chat only recommends indexable, live URLs.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/earpadmatcher-chat";
const SYNC_KEY = "epm-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");
const TODAY = new Date().toISOString().slice(0, 10);

const CLUSTER_NAMES = {
  "sony-ear-pads-parts": "Sony Headphones Ear Pads & Parts",
  "bose-ear-pads-parts": "Bose QuietComfort & NC Replacement Parts",
  "apple-beats-cushions": "Apple AirPods Max & Beats Cushions",
  "sennheiser-audiophile-pads": "Sennheiser & Studio Audiophile Ear Pads",
  "gaming-headset-pads": "Logitech, Razer & HyperX Gaming Ear Pads",
  "jbl-universal-aftermarket": "JBL, Universal Sizing & Brand Showdowns",
  "headbands-cables-cases": "Headbands, Boom Mic Cables & Hard Cases",
  "care-cleaning-durability": "Cleaning, Peeling Science & Care Gear",
};

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const isLive = a.seoStatus === "indexed" || (a.seoStatus === "vault" && a.releaseAt && TODAY >= a.releaseAt);
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.metaDescription,
    featured_image: a.requiresImage ? a.heroImage : null,
    read_time: `${a.readTimeMinutes} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")}`.toLowerCase(),
    active: Boolean(isLive),
  };
});

const CHUNK = 120;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}

const activeCount = rows.filter((r) => r.active).length;
console.log(`SUPABASE SYNC COMPLETE: ${synced} total (${activeCount} active Day-1, ${synced - activeCount} scheduled vault).`);

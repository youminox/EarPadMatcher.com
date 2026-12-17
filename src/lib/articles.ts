import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Article, ArticleCardDTO } from "@/lib/types";
import { getClusterMeta } from "@/lib/site";

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let cachedArticles: Article[] | null = null;
let cachedMap: Map<string, Article> | null = null;

function loadAllRawArticles(): Article[] {
  if (cachedArticles && process.env.NODE_ENV === "production") {
    return cachedArticles;
  }
  if (!fs.existsSync(ARTICLES_DIR)) {
    return [];
  }
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const list: Article[] = [];
  for (const file of files) {
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")) as Article;
      if (parsed && parsed.slug) {
        list.push(parsed);
      }
    } catch {
      // Skip malformed file during incremental builds
    }
  }
  list.sort((a, b) => a.id - b.id);
  cachedArticles = list;
  cachedMap = new Map(list.map((a) => [a.slug, a]));
  return list;
}

export function getTodayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/**
 * Server-only ISR Vault gate (modeled on fuxion.site):
 * - Day-1 "indexed" articles are always published.
 * - Scheduled "vault" articles unlock automatically once todayIso >= releaseAt
 *   unless VAULT_DRIP_DISABLED="true" or todayIso < VAULT_PAUSE_UNTIL.
 */
export function isArticlePublished(
  article: Pick<Article, "seoStatus" | "releaseAt">,
  now: Date | string = new Date()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const todayIso = typeof now === "string" ? now : getTodayIso(now);
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

export function getAllRenderableArticles(): Article[] {
  return loadAllRawArticles();
}

export function getPublishedArticles(now: Date | string = new Date()): Article[] {
  return loadAllRawArticles().filter((a) => isArticlePublished(a, now));
}

export function getPublishedSlugSet(now: Date | string = new Date()): Set<string> {
  return new Set(getPublishedArticles(now).map((a) => a.slug));
}

export function getArticleBySlug(slug: string): Article | undefined {
  loadAllRawArticles();
  return cachedMap?.get(slug);
}

export function getPublishedArticlesByCluster(
  cluster: string,
  now: Date | string = new Date()
): Article[] {
  return getPublishedArticles(now)
    .filter((a) => a.cluster === cluster)
    .sort((a, b) => {
      if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
      if (a.releaseAt !== b.releaseAt) return b.releaseAt.localeCompare(a.releaseAt);
      return a.id - b.id;
    });
}

/**
 * Home Visual Showcase feed: STRICTLY published transactional articles with real <100 KB WebP photos.
 */
export function getFeaturedVisualArticles(now: Date | string = new Date()): Article[] {
  return getPublishedArticles(now)
    .filter((a) => a.type === "transactional" && a.requiresImage === true && Boolean(a.heroImage))
    .sort((a, b) => a.id - b.id);
}

export function getDynamicRelatedArticles(
  article: Article,
  limit = 4,
  now: Date | string = new Date()
): Article[] {
  const published = getPublishedArticles(now).filter((a) => a.slug !== article.slug);
  const sameClusterOtherType = published.filter(
    (a) => a.cluster === article.cluster && a.type !== article.type
  );
  const sameClusterSameType = published.filter(
    (a) => a.cluster === article.cluster && a.type === article.type
  );
  const fallback = published.filter((a) => a.cluster !== article.cluster);

  const combined = [...sameClusterOtherType, ...sameClusterSameType, ...fallback];
  const unique: Article[] = [];
  const seen = new Set<string>();
  for (const item of combined) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      unique.push(item);
      if (unique.length >= limit) break;
    }
  }
  return unique;
}

export function toArticleCardDTO(article: Article): ArticleCardDTO {
  const meta = getClusterMeta(article.cluster);
  return {
    slug: article.slug,
    type: article.type,
    cluster: article.cluster,
    clusterShortName: meta?.shortName || article.cluster,
    title: article.title,
    metaDescription: article.metaDescription,
    releaseAt: article.releaseAt,
    readTimeMinutes: article.readTimeMinutes,
    requiresImage: article.requiresImage,
    heroImage: article.requiresImage ? article.heroImage : null,
    heroImageAlt: article.requiresImage ? article.heroImageAlt : null,
    mountingBadge: article.mountingBadge,
  };
}

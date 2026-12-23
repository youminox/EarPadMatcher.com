import { NextResponse } from "next/server";
import { getPublishedArticles, getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return [
    { name: "pages.xml" },
    ...CLUSTERS.map((c) => ({ name: `${c.slug}.xml` })),
  ];
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  if (!name.endsWith(".xml")) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const key = name.slice(0, -4);
  const urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];

  if (key === "pages") {
    const published = getPublishedArticles();
    const latestPublished = published.reduce(
      (acc, a) => (a.releaseAt > acc ? a.releaseAt : acc),
      LAUNCH_DATE
    );
    urls.push(
      { loc: `${SITE_URL}/`, lastmod: latestPublished, changefreq: "daily", priority: "1.0" },
      { loc: `${SITE_URL}/guides`, lastmod: latestPublished, changefreq: "daily", priority: "0.9" }
    );
    for (const c of CLUSTERS) {
      const cArts = published.filter((a) => a.cluster === c.slug);
      const maxD = cArts.reduce((acc, a) => (a.releaseAt > acc ? a.releaseAt : acc), LAUNCH_DATE);
      urls.push({
        loc: `${SITE_URL}/category/${c.slug}`,
        lastmod: maxD,
        changefreq: "weekly",
        priority: "0.85",
      });
    }
    urls.push({
      loc: `${SITE_URL}/carlos-eden-lingan-borja`,
      lastmod: "2026-12-23",
      changefreq: "monthly",
      priority: "0.7",
    });
    for (const p of ["/about", "/affiliate-disclosure", "/privacy-policy", "/terms-of-service", "/legal-notice"]) {
      urls.push({
        loc: `${SITE_URL}${p}`,
        lastmod: LAUNCH_DATE,
        changefreq: "yearly",
        priority: "0.4",
      });
    }
  } else {
    const clusterExists = CLUSTERS.some((c) => c.slug === key);
    if (!clusterExists) {
      return new NextResponse("Not Found", { status: 404 });
    }
    const articles = getPublishedArticlesByCluster(key);
    for (const art of articles) {
      urls.push({
        loc: `${SITE_URL}/${art.slug}`,
        lastmod: art.releaseAt,
        changefreq: art.type === "transactional" ? "monthly" : "monthly",
        priority: art.requiresImage ? "0.9" : art.type === "transactional" ? "0.8" : "0.75",
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}

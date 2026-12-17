import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function GET() {
  const published = getPublishedArticles();
  const sitemaps: Array<{ loc: string; lastmod: string }> = [
    { loc: `${SITE_URL}/sitemaps/pages.xml`, lastmod: LAUNCH_DATE },
  ];

  for (const cluster of CLUSTERS) {
    const clusterArts = published.filter((a) => a.cluster === cluster.slug);
    if (clusterArts.length === 0) continue;
    const maxDate = clusterArts.reduce(
      (acc, a) => (a.releaseAt > acc ? a.releaseAt : acc),
      LAUNCH_DATE
    );
    sitemaps.push({
      loc: `${SITE_URL}/sitemaps/${cluster.slug}.xml`,
      lastmod: maxDate,
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (s) => `  <sitemap>
    <loc>${s.loc}</loc>
    <lastmod>${s.lastmod}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>
`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}

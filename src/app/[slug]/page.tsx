import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllRenderableArticles,
  getArticleBySlug,
  getDynamicRelatedArticles,
  isArticlePublished,
  toArticleCardDTO,
} from "@/lib/articles";
import { getClusterMeta, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalProductCards from "@/components/TransactionalProductCards";
import FaqAccordion from "@/components/FaqAccordion";
import ArticleCard from "@/components/ArticleCard";
import OpenChatButton from "@/components/OpenChatButton";
import JsonLd from "@/components/JsonLd";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}`;
  const hasImage = article.requiresImage && Boolean(article.heroImage);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.releaseAt,
      modifiedTime: article.updatedAt || article.releaseAt,
      ...(hasImage && article.heroImage
        ? { images: [{ url: `${SITE_URL}${article.heroImage}`, width: 960, height: 540, alt: article.heroImageAlt || article.title }] }
        : {}),
    },
    twitter: {
      card: hasImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const clusterMeta = getClusterMeta(article.cluster);
  const related = getDynamicRelatedArticles(article, 4).map(toArticleCardDTO);
  const hasImage =
    article.type === "transactional" &&
    article.requiresImage === true &&
    Boolean(article.heroImage);

  const canonicalUrl = `${SITE_URL}/${article.slug}`;

  const schemas: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: clusterMeta?.name || article.cluster,
          item: `${SITE_URL}/category/${article.cluster}`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      author: {
        "@type": "Organization",
        name: `${SITE_DOMAIN} Acoustic Testing Team`,
        url: `${SITE_URL}/about`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      ...(hasImage && article.heroImage ? { image: `${SITE_URL}${article.heroImage}` } : {}),
    },
  ];

  if (
    article.type === "transactional" &&
    Array.isArray(article.reviewedProducts) &&
    article.reviewedProducts.length > 0
  ) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: article.title,
      numberOfItems: article.reviewedProducts.length,
      itemListElement: article.reviewedProducts.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        description: p.summary,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <JsonLd data={schemas} />

      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: clusterMeta?.shortName || article.cluster, href: `/category/${article.cluster}` },
            { label: article.title },
          ]}
        />

        {/* Header: Variant A (with photo, strictly 20 flagship transactional) vs Variant B (typographic engineering header) */}
        <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#131726] via-[#0f121e] to-[#0a0c14] p-6 sm:p-9 shadow-2xl">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <Link
              href={`/category/${article.cluster}`}
              className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-semibold text-violet-200 transition hover:bg-violet-500/30"
            >
              {clusterMeta?.badgeText || article.cluster}
            </Link>
            <span
              className={`rounded-full px-3 py-1 font-semibold ${
                article.type === "transactional"
                  ? "border border-amber-400/30 bg-amber-500/15 text-amber-200"
                  : "border border-sky-400/30 bg-sky-500/15 text-sky-200"
              }`}
            >
              {article.type === "transactional" ? "Hands-On Comparison" : "Technical Guide"}
            </span>
            {article.mountingBadge && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
                {article.mountingBadge}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-300">{article.metaDescription}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-400">
            <span>
              By <strong className="text-slate-200">EarPadMatcher Acoustic Lab</strong>
            </span>
            <span>Updated: {article.releaseAt}</span>
            <span>{article.readTimeMinutes} min read</span>
            <Link href="/about" className="text-sky-300 hover:text-white underline underline-offset-2">
              How We Test &amp; Verify Fit
            </Link>
          </div>

          {/* Transparent Affiliate Disclosure near top */}
          <p className="mt-4 rounded-xl border border-white/10 bg-[#090a0f]/75 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
            <strong className="text-slate-200">Reader-Supported Disclosure:</strong> When you purchase replacement ear pads or accessories through our Amazon links, EarPadMatcher.com earns a small affiliate commission at no extra cost to you.{" "}
            <Link href="/affiliate-disclosure" className="text-violet-300 underline">
              Learn more
            </Link>
            .
          </p>

          {/* Variant A ONLY: Verified <100 KB WebP Photography */}
          {hasImage && article.heroImage && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#090a0f]">
              <img
                src={article.heroImage}
                alt={article.heroImageAlt || article.title}
                width={960}
                height={540}
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        {/* Direct Answer / Quick Verdict Box (Featured Snippets & Retention) */}
        <section className="my-8 rounded-3xl border border-sky-400/25 bg-gradient-to-br from-sky-500/10 via-[#11141e] to-[#0c0f17] p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
            {article.type === "transactional" ? "Quick Verdict & Fit Summary" : "Quick Answer"}
          </p>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white font-medium">
            {article.directSnippetAnswer}
          </p>
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-xs sm:text-sm text-slate-200">
              {article.keyTakeaways.map((kt, idx) => (
                <li key={idx} className="flex items-start gap-2 rounded-xl bg-white/5 px-3 py-2">
                  <span className="mt-0.5 text-violet-400 font-bold">◆</span>
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Above-the-Fold Quick Comparison Table for Transactional Guides */}
        {article.type === "transactional" &&
          article.comparisonTable &&
          article.comparisonTable.rows.length > 0 && (
            <section id="comparison-table" className="my-8 scroll-mt-24">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-white">
                  Quick Side-by-Side Comparison
                </h2>
                <span className="text-xs text-slate-400">Verified Amazon Models</span>
              </div>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-[#11141e]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-violet-500/15 text-white">
                      {article.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 font-semibold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.comparisonTable.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b border-white/5 last:border-b-0 odd:bg-transparent even:bg-white/[0.02]"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-white" : "text-slate-300"}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

        {/* Table of Contents (Jump Links for Google SERP) */}
        {article.toc && article.toc.length > 0 && (
          <nav
            aria-label="Table of Contents"
            className="my-8 rounded-2xl border border-white/10 bg-[#11141e]/90 p-5"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
              In This Guide
            </p>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
              {article.toc.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex items-baseline gap-2 text-slate-300 transition hover:text-sky-300"
                  >
                    <span className="font-mono text-xs text-slate-500">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Detailed Reviewed Product Cards for Transactional Pages */}
        {article.type === "transactional" &&
          article.reviewedProducts &&
          article.reviewedProducts.length > 0 && (
            <TransactionalProductCards products={article.reviewedProducts} />
          )}

        {/* Main Body Sections */}
        <div className="article-prose">
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <h2>{sec.heading}</h2>
              <div dangerouslySetInnerHTML={{ __html: sec.html }} />
            </section>
          ))}
        </div>

        {/* Contextual Amazon Product Box (MANDATORY on 100% of informational & transactional pages) */}
        <AmazonAffiliateBox
          sectionTitle={
            article.type === "transactional"
              ? "Top Verified Picks on Amazon"
              : "Recommended Replacement Gear & Tools for This Guide"
          }
          sectionSubtitle="Direct real-brand matches on Amazon with automatic US / Spain store routing."
          products={article.amazonRecommendations}
        />

        {/* Interactive FAQ Accordion */}
        <FaqAccordion faqs={article.faqs} />

        {/* E-E-A-T Editorial Authority Box + Chat CTA */}
        <section className="my-10 rounded-3xl border border-white/10 bg-[#11141e] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
                EarPadMatcher Acoustic &amp; Fit Methodology
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every ear pad guide on {SITE_DOMAIN} verifies physical mounting clips, internal ear-cup measurements in millimeters, foam rebound density, and ANC seal behavior across real Amazon aftermarket makers (Wicked Cushions, Dekoni Audio, Soulwit, Brainwavz, Geekria, Misodiko, and OEM kits).
              </p>
            </div>
            <div className="shrink-0">
              <OpenChatButton
                prompt={`I am reading "${article.title}". Can you double-check compatibility for my headphone model?`}
                label="Verify Fit With AI →"
              />
            </div>
          </div>
        </section>

        {/* Dynamic Related Guides (STRICTLY filtered by isArticlePublished so 0 links go to noindex vault pages) */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-white/10 pt-10">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-white">
                Related Guides in {clusterMeta?.shortName || "This Category"}
              </h2>
              <Link
                href={`/category/${article.cluster}`}
                className="text-xs font-semibold text-sky-300 hover:text-white"
              >
                Explore Hub →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

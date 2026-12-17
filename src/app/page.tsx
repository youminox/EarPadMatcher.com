import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedVisualArticles,
  getPublishedArticles,
  toArticleCardDTO,
} from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import EarPadMatcherTool from "@/components/EarPadMatcherTool";
import FeaturedVisualGuides from "@/components/home/FeaturedVisualGuides";
import UpgradeComparisonSlider from "@/components/home/UpgradeComparisonSlider";
import AcousticAnatomyOrbit from "@/components/home/AcousticAnatomyOrbit";
import AcousticScrollStory from "@/components/home/AcousticScrollStory";
import CompatibilityCounters from "@/components/home/CompatibilityCounters";
import ArticleCard from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "EarPadMatcher.com — Find Exact Replacement Ear Pads & Headphone Parts",
  description:
    "Interactive headphone ear pad compatibility finder and acoustic review lab. Match cooling gel, memory foam, sheepskin, headband wraps, cables, and cases for Sony, Bose, Apple, Beats, JBL, Sennheiser, Logitech, Razer, and HyperX.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    url: `${SITE_URL}/`,
    title: "EarPadMatcher.com — Headphone Ear Pad Fit Finder & Reviews",
    description:
      "Select your headphone brand and model to match exact-fit replacement ear pads, cooling gel upgrades, headband cushions, cables, and travel cases.",
  },
};

export default function HomePage() {
  const published = getPublishedArticles();
  const publishedSlugs = published.map((a) => a.slug);
  const featuredVisual = getFeaturedVisualArticles().map(toArticleCardDTO);
  const recentInformational = published
    .filter((a) => a.type === "informational")
    .slice(0, 6)
    .map(toArticleCardDTO);

  const clusterCounts: Record<string, number> = {};
  for (const a of published) {
    clusterCounts[a.cluster] = (clusterCounts[a.cluster] || 0) + 1;
  }

  const websiteSchema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_DOMAIN,
      alternateName: SITE_NAME,
      url: `${SITE_URL}/`,
      description:
        "Specialized US headphone replacement ear pad compatibility finder, acoustic comparison guides, and maintenance resource.",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
      email: "info@charlielingan.com",
    },
  ];

  return (
    <>
      <JsonLd data={websiteSchema} />

      {/* Flagship Studio Hero (motionsites.ai/design/headphones dark acoustic direction) */}
      <section className="studio-hero-bg relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-200">
              Precision Acoustic Fit · US Replacement Parts Lab
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
              Where Silence Meets{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-sky-300 to-amber-300">
                Perfect Fit.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Don&apos;t throw away $350 headphones over peeling pleather. Select your exact brand and model below to match verified cooling gel, memory foam, sheepskin, headband wraps, cables, and hard cases on Amazon.
            </p>
          </div>

          <div className="mt-10">
            <EarPadMatcherTool publishedSlugs={publishedSlugs} />
          </div>
        </div>
      </section>

      <CompatibilityCounters />

      {/* Home Featured Visual Buying Guides Showcase (ONLY the 20 real <100 KB .webp transactional guides) */}
      <FeaturedVisualGuides articles={featuredVisual} />

      {/* Interactive Before/After Slider */}
      <UpgradeComparisonSlider />

      {/* 8 Semantic Brand & Accessory Silo Hubs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" data-reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-300">
              8 Specialized Research Hubs
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
              Browse by Headphone Brand or Accessory Category
            </h2>
          </div>
          <Link href="/guides" className="text-xs font-semibold text-sky-300 hover:text-white">
            View all {published.length} live guides →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((cluster) => (
            <Link
              key={cluster.slug}
              href={`/category/${cluster.slug}`}
              className={`card-lift flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-5 ${cluster.accent}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#090a0f]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-200">
                    {cluster.badgeText}
                  </span>
                  <span className="font-mono text-[11px] text-slate-300">
                    {clusterCounts[cluster.slug] || 0} guides
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-lg font-bold text-white leading-snug">
                  {cluster.name}
                </h3>
                <p className="mt-1.5 text-[11px] font-medium text-sky-300">{cluster.eyebrow}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {cluster.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-white">
                Open Hub →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6-Layer Anatomy Explorer */}
      <AcousticAnatomyOrbit />

      {/* 4-Step Engineering Story */}
      <AcousticScrollStory />

      {/* Foundational Maintenance, Installation & Acoustic Guides */}
      {recentInformational.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" data-reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
                Installation, Cleaning &amp; Acoustics
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
                Essential Repair &amp; Maintenance Guides
              </h2>
            </div>
            <Link href="/guides" className="text-xs font-semibold text-violet-300 hover:text-white">
              Browse full library →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recentInformational.map((art) => (
              <ArticleCard key={art.slug} article={art} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

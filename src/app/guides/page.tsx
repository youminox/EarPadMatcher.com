import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticles, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export const metadata: Metadata = {
  title: "All Headphone Ear Pad Guides & Comparisons",
  description:
    "Browse every published ear pad comparison, installation walkthrough, cleaning guide, and headphone accessory review on EarPadMatcher.com.",
  alternates: { canonical: `${SITE_URL}/guides` },
};

export default function GuidesIndexPage() {
  const allPublished = getPublishedArticles()
    .sort((a, b) => {
      if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
      if (a.releaseAt !== b.releaseAt) return b.releaseAt.localeCompare(a.releaseAt);
      return a.id - b.id;
    })
    .map(toArticleCardDTO);

  const totalPages = Math.max(1, Math.ceil(allPublished.length / PAGE_SIZE));
  const slice = allPublished.slice(0, PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All Guides" }]} />

      <header className="rounded-3xl border border-white/10 bg-[#11141e] p-7 sm:p-10">
        <span className="inline-block rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-200">
          Complete Library
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
          All Headphone Ear Pad &amp; Accessory Guides
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-300">
          Explore {allPublished.length} live buying guides, brand showdowns, mounting walkthroughs, and care manuals across our 8 specialized hubs.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="rounded-full border border-white/10 bg-[#090a0f] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-400/50 hover:text-white"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <ArticleCard key={art.slug} article={art} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? "/guides" : `/guides/page/${p}`}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                p === 1
                  ? "bg-violet-500 text-white"
                  : "border border-white/10 bg-[#11141e] text-slate-300 hover:border-violet-400/50 hover:text-white"
              }`}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}

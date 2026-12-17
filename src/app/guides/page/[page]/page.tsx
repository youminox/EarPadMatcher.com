import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticles, toArticleCardDTO } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";

export const revalidate = 86400;
const PAGE_SIZE = 24;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  return {
    title: `All Headphone Ear Pad Guides — Page ${pageNum}`,
    description: "Browse published headphone ear pad comparisons, repair tutorials, and accessory guides.",
    alternates: {
      canonical: pageNum === 1 ? `${SITE_URL}/guides` : `${SITE_URL}/guides/page/${pageNum}`,
    },
  };
}

export default async function GuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  const allPublished = getPublishedArticles()
    .sort((a, b) => {
      if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
      if (a.releaseAt !== b.releaseAt) return b.releaseAt.localeCompare(a.releaseAt);
      return a.id - b.id;
    })
    .map(toArticleCardDTO);

  const totalPages = Math.max(1, Math.ceil(allPublished.length / PAGE_SIZE));
  if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PAGE_SIZE;
  const slice = allPublished.slice(start, start + PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "All Guides", href: "/guides" },
          { label: `Page ${pageNum}` },
        ]}
      />
      <h1 className="font-display text-3xl font-extrabold text-white">
        All Published Guides — Page {pageNum}
      </h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <ArticleCard key={art.slug} article={art} />
        ))}
      </div>
      <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={p === 1 ? "/guides" : `/guides/page/${p}`}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              p === pageNum
                ? "bg-violet-500 text-white"
                : "border border-white/10 bg-[#11141e] text-slate-300 hover:border-violet-400/50 hover:text-white"
            }`}
          >
            {p}
          </Link>
        ))}
      </nav>
    </div>
  );
}

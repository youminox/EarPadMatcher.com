import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticlesByCluster, toArticleCardDTO } from "@/lib/articles";
import { CLUSTERS, getClusterMeta, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";

export const revalidate = 86400;
export const PAGE_SIZE = 24;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) return {};
  const url = `${SITE_URL}/category/${meta.slug}`;
  return {
    title: `${meta.name} — Replacement Guides & Comparisons`,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: { url, title: meta.name, description: meta.description },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) notFound();

  const allInCluster = getPublishedArticlesByCluster(cluster).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(allInCluster.length / PAGE_SIZE));
  const slice = allInCluster.slice(0, PAGE_SIZE);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: meta.name,
    description: meta.description,
    url: `${SITE_URL}/category/${meta.slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "All Guides", href: "/guides" },
          { label: meta.name },
        ]}
      />

      <header className={`rounded-3xl border bg-gradient-to-br p-7 sm:p-10 ${meta.accent}`}>
        <span className="inline-block rounded-full bg-[#090a0f]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-200">
          {meta.badgeText}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
          {meta.name}
        </h1>
        <p className="mt-2 text-xs font-semibold text-sky-300">{meta.eyebrow}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200">{meta.description}</p>
        <p className="mt-4 text-xs text-slate-300">
          Showing {slice.length} of {allInCluster.length} published guides in this hub.
        </p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <ArticleCard key={art.slug} article={art} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? `/category/${meta.slug}` : `/category/${meta.slug}/page/${p}`}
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

import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/types";

/**
 * Home Featured Visual Showcase:
 * STRICT RULE: Displays ONLY published transactional guides that have a verified < 100 KB .webp photo.
 * Never renders gray placeholders or imageless articles in this gallery.
 */
export default function FeaturedVisualGuides({
  articles,
}: {
  articles: ArticleCardDTO[];
}) {
  const withPhotos = articles.filter((a) => a.requiresImage && Boolean(a.heroImage));
  if (withPhotos.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" data-reveal>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
            Flagship Product Showdowns
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
            Featured Replacement Ear Pad &amp; Gear Comparisons
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Hands-on comparisons of Wicked Cushions, Dekoni Audio, Soulwit, Brainwavz, Geekria, and OEM replacement parts across the most popular headphones in the US.
          </p>
        </div>

        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition hover:text-white"
        >
          Browse all active guides →
        </Link>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {withPhotos.map((art, idx) => (
          <Link
            key={art.slug}
            href={`/${art.slug}`}
            className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11141e]"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#0c0f17]">
              <img
                src={art.heroImage!}
                alt={art.heroImageAlt || art.title}
                width={960}
                height={540}
                loading={idx < 4 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#090a0f]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-200 backdrop-blur-md">
                {art.clusterShortName}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="font-display text-base font-bold leading-snug text-white transition group-hover:text-violet-300">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {art.metaDescription}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[11px] text-slate-400">
                <span className="font-semibold text-amber-300">Compare Top Picks →</span>
                <span>{art.readTimeMinutes} min read</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

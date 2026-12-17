import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/types";

export default function ArticleCard({ article }: { article: ArticleCardDTO }) {
  const hasImage = article.requiresImage && Boolean(article.heroImage);

  return (
    <Link
      href={`/${article.slug}`}
      className="card-lift group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#11141e]"
    >
      {hasImage && (
        <div className="relative aspect-video w-full overflow-hidden bg-[#0c0f17]">
          <img
            src={article.heroImage!}
            alt={article.heroImageAlt || article.title}
            width={960}
            height={540}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                article.type === "transactional"
                  ? "border border-amber-400/30 bg-amber-500/15 text-amber-200"
                  : "border border-sky-400/30 bg-sky-500/15 text-sky-200"
              }`}
            >
              {article.type === "transactional" ? "Buyer's Comparison" : "How-To & Lab Guide"}
            </span>
            <span className="text-[11px] text-slate-500">{article.clusterShortName}</span>
          </div>

          <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white transition group-hover:text-violet-300">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
            {article.metaDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-[11px] text-slate-400">
          <span>{article.readTimeMinutes} min read</span>
          <span className="font-semibold text-violet-300 group-hover:text-white">
            Read Guide →
          </span>
        </div>
      </div>
    </Link>
  );
}

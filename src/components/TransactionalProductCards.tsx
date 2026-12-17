"use client";

import { useEffect, useState } from "react";
import type { ReviewedProduct } from "@/lib/types";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function TransactionalProductCards({
  products,
}: {
  products: ReviewedProduct[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!products || products.length === 0) return null;

  return (
    <div id="in-depth-reviews" className="my-10 space-y-6 scroll-mt-24">
      <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
        In-Depth Reviews of Every Tested Model
      </h2>

      {products.map((prod) => (
        <article
          key={`${prod.rank}-${prod.name}`}
          className="rounded-3xl border border-white/10 bg-[#11141e] p-5 sm:p-7 shadow-lg transition hover:border-violet-400/35"
        >
          <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-500 text-xs font-bold text-white">
                  {prod.rank}
                </span>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                  {prod.badge}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Brand: <strong className="text-slate-200">{prod.brand}</strong>
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{prod.name}</h3>
              <p className="mt-1 text-sm text-violet-300 font-medium">
                Best For: {prod.bestFor}
              </p>
            </div>

            <a
              href={buildAmazonSearchUrl(region === "ES" && prod.queryES ? prod.queryES : prod.queryUS, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-5 py-3 text-xs font-bold text-[#090a0f] transition hover:bg-amber-300"
            >
              View on Amazon {region === "ES" ? "ES" : "US"} ↗
            </a>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-white/5 bg-[#090a0f]/80 p-3">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500">Material</span>
              <span className="mt-0.5 block text-xs font-semibold text-slate-200">{prod.material}</span>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#090a0f]/80 p-3">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500">Mounting</span>
              <span className="mt-0.5 block text-xs font-semibold text-slate-200">{prod.mountingStyle}</span>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#090a0f]/80 p-3">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500">Thickness</span>
              <span className="mt-0.5 block text-xs font-semibold text-slate-200">{prod.thicknessMm}</span>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#090a0f]/80 p-3">
              <span className="block text-[10px] uppercase tracking-wider text-slate-500">ANC / Sound</span>
              <span className="mt-0.5 block text-xs font-semibold text-slate-200">{prod.ancImpact}</span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-200 font-medium">{prod.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{prod.analysis}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">Pros</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                {prod.pros.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">+</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-300">Cons</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                {prod.cons.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">−</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductCard,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  sectionTitle: string;
  sectionSubtitle?: string;
  products: AmazonProductCard[];
}

export default function AmazonAffiliateBox({
  sectionTitle,
  sectionSubtitle,
  products,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!products || products.length === 0) return null;

  return (
    <section
      aria-label="Verified Amazon Replacement Picks"
      className="my-10 rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#141827] via-[#101320] to-[#0b0d15] p-5 sm:p-7 shadow-xl"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
            Amazon Verified Matches ({region === "ES" ? "Amazon.es" : "Amazon.com"})
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-white">{sectionTitle}</h3>
          {sectionSubtitle && (
            <p className="mt-1 text-sm text-slate-400">{sectionSubtitle}</p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {products.slice(0, 3).map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0d14]/90 p-4 transition hover:border-amber-400/40"
          >
            <div>
              <span className="inline-block rounded-md bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-200">
                {product.badge}
              </span>
              <h4 className="mt-2 font-display text-base font-bold text-white leading-snug">
                {product.title}
              </h4>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">{product.subtitle}</p>
              {product.features && product.features.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {product.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-0.5 text-sky-400">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <a
              href={buildAmazonUrl(product, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-[#090a0f] transition hover:bg-amber-300"
            >
              {product.ctaLabel || "Check Price on Amazon"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-slate-500">
        Affiliate Disclosure: Links above route automatically to {region === "ES" ? "Amazon.es" : "Amazon.com"} using our Amazon Associates ID. Purchases earn a small commission at zero extra cost to you.
      </p>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BRANDS_ORDER,
  HEADPHONE_MODELS,
  PART_MODES,
  type HeadphoneMatchItem,
  type PartMode,
} from "@/lib/headphone-database";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

interface EarPadMatcherToolProps {
  publishedSlugs: string[];
}

export default function EarPadMatcherTool({ publishedSlugs }: EarPadMatcherToolProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");
  const [selectedBrand, setSelectedBrand] = useState<string>("Sony");
  const [selectedModelId, setSelectedModelId] = useState<string>("sony-wh-1000xm5");
  const [partMode, setPartMode] = useState<PartMode>("cooling-gel");
  const [quickFilter, setQuickFilter] = useState<string>("");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const brandModels = useMemo(
    () => HEADPHONE_MODELS.filter((m) => m.brand === selectedBrand),
    [selectedBrand]
  );

  const searchMatches = useMemo(() => {
    const q = quickFilter.trim().toLowerCase();
    if (!q) return [];
    return HEADPHONE_MODELS.filter(
      (m) =>
        m.brand.toLowerCase().includes(q) ||
        m.model.toLowerCase().includes(q) ||
        m.mountType.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [quickFilter]);

  const activeModel: HeadphoneMatchItem = useMemo(() => {
    return (
      HEADPHONE_MODELS.find((m) => m.id === selectedModelId) ||
      brandModels[0] ||
      HEADPHONE_MODELS[0]
    );
  }, [selectedModelId, brandModels]);

  function handleBrandSelect(brand: string) {
    setSelectedBrand(brand);
    setQuickFilter("");
    const first = HEADPHONE_MODELS.find((m) => m.brand === brand);
    if (first) setSelectedModelId(first.id);
  }

  function handleQuickPick(item: HeadphoneMatchItem) {
    setSelectedBrand(item.brand);
    setSelectedModelId(item.id);
    setQuickFilter("");
  }

  const recommendations = activeModel.recommendedBrands[partMode];
  const guideHref = publishedSet.has(activeModel.guideSlug)
    ? `/${activeModel.guideSlug}`
    : `/category/${activeModel.cluster}`;
  const installHref =
    activeModel.installSlug && publishedSet.has(activeModel.installSlug)
      ? `/${activeModel.installSlug}`
      : null;

  return (
    <div
      id="matcher"
      className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-7 lg:p-8 shadow-2xl shadow-violet-950/30"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Interactive Compatibility Engine
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Match Your Exact Headphone Ear Pads &amp; Parts
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="text"
              value={quickFilter}
              onChange={(e) => setQuickFilter(e.target.value)}
              placeholder="Quick search (e.g., XM5, QC45, Cloud II)..."
              aria-label="Search headphone model"
              className="w-full rounded-xl border border-white/15 bg-[#090a0f]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
            />
            {searchMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-xl border border-white/15 bg-[#11141e] shadow-2xl">
                {searchMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleQuickPick(m)}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs text-slate-200 transition hover:bg-violet-500/20 cursor-pointer"
                  >
                    <span className="font-semibold text-white">
                      {m.brand} {m.model}
                    </span>
                    <span className="text-[11px] text-sky-300">{m.mountType.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Step 1: Brand pills */}
        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
            1. Select Headphone Brand
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {BRANDS_ORDER.map((brand) => {
              const active = brand === selectedBrand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => handleBrandSelect(brand)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-violet-500 to-sky-500 text-[#090a0f] shadow-lg shadow-violet-500/25"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 & Step 3: Model + Part Priority */}
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div>
            <label
              htmlFor="epm-model-select"
              className="block text-[11px] font-semibold uppercase tracking-widest text-slate-400"
            >
              2. Select Model ({selectedBrand})
            </label>
            <select
              id="epm-model-select"
              value={activeModel.id}
              onChange={(e) => setSelectedModelId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/15 bg-[#090a0f] px-4 py-3 text-sm font-medium text-white focus:border-violet-400 focus:outline-none"
            >
              {brandModels.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.brand} {m.model}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              3. Replacement Part or Upgrade Goal
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PART_MODES.map((pm) => {
                const isSelected = pm.id === partMode;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPartMode(pm.id)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition text-center cursor-pointer ${
                      isSelected
                        ? "border border-sky-400/60 bg-sky-500/20 text-sky-200"
                        : "border border-white/10 bg-[#090a0f]/70 text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {pm.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Match Spec Result Card */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#090a0f]/85 p-5">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                  {activeModel.mountType}
                </span>
                <span className="rounded-md bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                  {activeModel.dimensionsMm}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {activeModel.brand} {activeModel.model} —{" "}
                <span className="text-sky-300">
                  {PART_MODES.find((p) => p.id === partMode)?.label}
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={guideHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/40 bg-violet-500/15 px-3.5 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/30 hover:text-white"
              >
                Read Full Comparison →
              </Link>
              {installHref && (
                <Link
                  href={installHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  Install Guide
                </Link>
              )}
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-100">
            <strong className="font-semibold text-amber-300">Acoustic &amp; Fit Check:</strong>{" "}
            {activeModel.ancWarning}
          </div>

          <div className="mt-5 grid gap-3.5 md:grid-cols-3">
            {recommendations.map((rec, i) => (
              <div
                key={`${activeModel.id}-${partMode}-${i}`}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121623] p-4 transition hover:border-violet-400/40"
              >
                <div>
                  <span className="inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    {i === 0 ? "Top Verified Match" : i === 1 ? "Strong Alternative" : "Value / Specialist"}
                  </span>
                  <h4 className="mt-2 font-display text-sm font-bold text-white leading-snug">
                    {rec.name}
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{rec.note}</p>
                </div>

                <a
                  href={buildAmazonSearchUrl(rec.queryUS, region)}
                  target="_blank"
                  rel="nofollow sponsored"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-3.5 py-2.5 text-xs font-bold text-[#090a0f] transition hover:bg-amber-300"
                >
                  Check on Amazon {region === "ES" ? "(ES)" : "(US)"}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>
              Don&apos;t see your exact model? Our AI Fit Advisor checks dimensions &amp; universal sizing in seconds.
            </span>
            <button
              type="button"
              onClick={() =>
                openChat(
                  `I own ${activeModel.brand} ${activeModel.model} and want the best ${PART_MODES.find((p) => p.id === partMode)?.label}. What fits best?`
                )
              }
              className="font-semibold text-violet-300 hover:text-violet-200 underline underline-offset-2 cursor-pointer"
            >
              Ask AI Fit Advisor about {activeModel.model} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

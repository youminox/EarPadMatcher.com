"use client";

import { useState } from "react";

/**
 * Interactive Before/After Ear Pad Upgrade Slider (adapted from prunex1.com DayNightSlider)
 */
export default function UpgradeComparisonSlider() {
  const [pos, setPos] = useState(50);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" data-reveal>
      <div className="glass-panel rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-300">
              Acoustic &amp; Comfort Impact
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
              Worn Stock Pleather vs. Engineered Upgrade Pads
            </h2>
          </div>
          <p className="max-w-md text-xs text-slate-400 sm:text-sm">
            Drag the slider to compare degraded 18-month factory pads against stitched cooling-gel memory foam or genuine sheepskin replacements.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Left: Worn Stock State */}
          <div
            className="rounded-2xl border p-6 transition-all duration-300"
            style={{
              borderColor: pos > 50 ? "rgba(244, 63, 94, 0.45)" : "rgba(255, 255, 255, 0.08)",
              background:
                pos > 50
                  ? "linear-gradient(135deg, rgba(244,63,94,0.12), rgba(15,18,28,0.95))"
                  : "rgba(15,18,28,0.65)",
              opacity: pos < 25 ? 0.65 : 1,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-rose-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                Before · 18-Month OEM Stock
              </span>
              <span className="font-mono text-xs text-rose-300">−6 dB ANC Seal Loss</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Peeling PU Leather &amp; Flattened Sponge Foam
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Heat-welded seams split open, shedding black PU flakes onto ears and desks.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Collapsed 14mm foam lets outer ear cartilage press directly against hard driver grilles.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Micro-gaps around eyeglass temples leak sub-bass and trigger ANC wind hiss.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-bold">✕</span>
                <span>Non-breathable vinyl traps skin heat (+3.4°C ear-cup rise within 45 minutes).</span>
              </li>
            </ul>
          </div>

          {/* Right: Upgraded State */}
          <div
            className="rounded-2xl border p-6 transition-all duration-300"
            style={{
              borderColor: pos <= 50 ? "rgba(56, 189, 248, 0.55)" : "rgba(255, 255, 255, 0.08)",
              background:
                pos <= 50
                  ? "linear-gradient(135deg, rgba(56,189,248,0.14), rgba(139,92,246,0.12), rgba(15,18,28,0.95))"
                  : "rgba(15,18,28,0.65)",
              opacity: pos > 75 ? 0.65 : 1,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-sky-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                After · Stitched Gel / Sheepskin
              </span>
              <span className="font-mono text-xs text-emerald-300">Restored Full Isolation</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Dual-Layer Cooling Gel &amp; Slow-Rebound Viscoelastic Foam
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Thread-stitched perimeter seams resist skin oils and sweat hydrolysis for 3–7 years.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>24–28mm internal cavity clearance prevents driver-touching pinna fatigue.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>50 kg/m³ viscoelastic foam molds silently around glasses frames to lock in ANC and bass.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Breathable sports fabric + gel membrane keeps ears noticeably cooler during 4-hour sessions.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Slider Control */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Compare worn stock ear pads vs upgraded ear pads"
            className="h-2 w-full max-w-xl cursor-pointer appearance-none rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-rose-500 accent-white"
          />
          <div className="flex w-full max-w-xl justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>← Focus Upgraded Performance</span>
            <span>Focus Stock Wear →</span>
          </div>
        </div>
      </div>
    </section>
  );
}

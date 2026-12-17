"use client";

import { useState } from "react";

const LAYERS = [
  {
    id: "contact",
    num: "01",
    name: "Skin-Contact Surface",
    short: "Sports Mesh / Sheepskin / Velour",
    detail:
      "Controls skin temperature, beard-stubble abrasion resistance, and high-frequency sound reflection. Sports mesh and velour breathe best; genuine sheepskin resists hydrolysis for 7+ years.",
    metric: "Durability: 2–7 yrs",
  },
  {
    id: "gel",
    num: "02",
    name: "Cooling Gel Membrane",
    short: "Thermal-Sink Layer",
    detail:
      "A sealed medical-grade hydrogel layer bonded directly beneath breathable top cloth pulls heat away from your ears during the first 60–90 minutes of gaming or commuting.",
    metric: "−2.5°C to −3.4°C feel",
  },
  {
    id: "foam",
    num: "03",
    name: "Viscoelastic Memory Foam",
    short: "45–60 kg/m³ Slow Rebound",
    detail:
      "Unlike cheap fast-bounce sponge foam that flattens in months, high-density viscoelastic memory foam molds slowly around eyeglass temples without breaking the ANC bass seal.",
    metric: "Depth: 20–30 mm",
  },
  {
    id: "seam",
    num: "04",
    name: "Stitched vs. RF Seam",
    short: "Perimeter Split Prevention",
    detail:
      "Factory OEM pads often use RF heat-welded glue seams that split open from sweat oils. Thread-stitched reinforced seams from Wicked Cushions and Dekoni eliminate blowouts.",
    metric: "3× Seam Strength",
  },
  {
    id: "scrim",
    num: "05",
    name: "Acoustic Dust Scrim",
    short: "Driver & ANC Mic Shield",
    detail:
      "Thin open-cell acoustic fabric keeps hair, dandruff, and sweat away from delicate driver diaphragms while keeping optical proximity sensors and ANC microphones unobstructed.",
    metric: "0 dB Treble Muffling",
  },
  {
    id: "ring",
    num: "06",
    name: "Mounting Interface",
    short: "Snap / Twist / Magnet / 3M VHB",
    detail:
      "Every headphone chassis locks differently: Sony 6-tab rings, Bose 10-tab skirts, AirPods Max magnets, Beats 3M VHB rings, or universal lip-groove stretch channels.",
    metric: "5 Chassis Systems",
  },
];

/**
 * Interactive 6-Layer Ear Pad Anatomy Explorer (adapted from prunex1.com IngredientOrbit)
 */
export default function AcousticAnatomyOrbit() {
  const [activeId, setActiveId] = useState<string>(LAYERS[0].id);
  const current = LAYERS.find((l) => l.id === activeId) || LAYERS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" data-reveal>
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-violet-300">
          Exploded Hardware Engineering
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          Inside a High-Performance Ear Pad: 6 Critical Layers
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400">
          Select any engineering layer below to see how aftermarket brands like Wicked Cushions, Dekoni Audio, Soulwit, and Brainwavz tune comfort, acoustics, and longevity.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
          {LAYERS.map((layer) => {
            const active = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                  active
                    ? "border-violet-400 bg-gradient-to-br from-violet-500/20 to-sky-500/10 shadow-lg shadow-violet-900/30"
                    : "border-white/10 bg-[#11141e] hover:border-white/25"
                }`}
              >
                <span className="font-mono text-xs font-bold text-violet-400">{layer.num}</span>
                <p className="mt-1.5 font-display text-sm font-bold text-white">{layer.name}</p>
                <p className="mt-1 text-[11px] text-slate-400">{layer.short}</p>
              </button>
            );
          })}
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
              Layer {current.num} / 06
            </span>
            <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-0.5 text-[11px] font-semibold text-violet-200">
              {current.metric}
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold text-white">{current.name}</h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {current.short}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">{current.detail}</p>
        </div>
      </div>
    </section>
  );
}

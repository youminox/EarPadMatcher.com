import Link from "next/link";

const STEPS = [
  {
    step: "01",
    title: "Match the Physical Mounting Interface First",
    body: "Even two headphones from the same brand—like Sony WH-1000XM4 and WH-1000XM5 or Bose QC45 and QC Ultra—use completely incompatible clip tabs and sensor cutouts. Checking your exact chassis prevents snapped bezels.",
    ctaLabel: "Explore Mounting Systems",
    href: "/category/jbl-universal-aftermarket",
  },
  {
    step: "02",
    title: "Protect Active Noise Cancellation (ANC) Seal",
    body: "Solid protein leather, genuine sheepskin, and sealed hybrid gel pads preserve low-frequency ANC attenuation. Swapping porous velour onto Sony or Bose ANC headsets can drop cabin noise cancellation by 5–8 dB.",
    ctaLabel: "Read Sony & Bose ANC Guides",
    href: "/category/sony-ear-pads-parts",
  },
  {
    step: "03",
    title: "Match Cavity Depth & Glasses Compliance",
    body: "If your outer ear cartilage touches the hard driver plate or eyeglass frames break bass seal, stepping up to 25–28mm slow-rebound viscoelastic foam or micro-suede eliminates pressure hotspots immediately.",
    ctaLabel: "Audiophile & Studio Fit",
    href: "/category/sennheiser-audiophile-pads",
  },
  {
    step: "04",
    title: "Prevent Hydrolysis & Triple Lifespan",
    body: "Skipping 70% isopropyl alcohol wipes, wiping skin sebum after workouts, hanging headsets on wide-arch cradles (never Omega stands), and storing with silica desiccant keeps cushions pristine for years.",
    ctaLabel: "Care & Durability Lab",
    href: "/category/care-cleaning-durability",
  },
];

/**
 * 4-Step Engineering Scroll Story (adapted from prunex1.com ScrollStory)
 */
export default function AcousticScrollStory() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" data-reveal>
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-sky-300">
            EarPadMatcher 4-Step Method
          </span>
          <h2 className="mt-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
            How to Refresh Any Pair of Headphones Like an Audio Tech
          </h2>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <div
            key={s.step}
            className="card-lift flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11141e] p-6"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-sky-500/20 font-mono text-sm font-bold text-violet-200 border border-violet-400/30">
                {s.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-white leading-snug">
                {s.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </div>
            <Link
              href={s.href}
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white"
            >
              {s.ctaLabel} →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

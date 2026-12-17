const STATS = [
  { value: "12", label: "Headphone Brands Mapped", sub: "Sony, Bose, Apple, Beats, JBL, Sennheiser, Gaming" },
  { value: "75+", label: "Chassis Models Verified", sub: "Exact millimeter & clip-ring specs" },
  { value: "5", label: "Mounting Mechanisms", sub: "Snap-in, Twist-lock, Magnetic, 3M VHB, Lip-groove" },
  { value: "100%", label: "Real Amazon Brands", sub: "Wicked Cushions, Dekoni, Soulwit, Brainwavz, Geekria" },
];

/**
 * Compatibility & Lab Counters (adapted from prunex1.com NutritionCounters)
 */
export default function CompatibilityCounters() {
  return (
    <section className="border-y border-white/10 bg-[#0d1018]/75 py-12" data-reveal>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((st) => (
          <div key={st.label} className="rounded-2xl border border-white/5 bg-[#11141e]/80 p-5 text-center">
            <p className="font-display text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-sky-300 sm:text-4xl">
              {st.value}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">{st.label}</p>
            <p className="mt-1 text-xs text-slate-400">{st.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

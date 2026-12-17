import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-mono text-sm font-bold uppercase tracking-widest text-violet-400">404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-white">
        Headphone Guide Not Found
      </h1>
      <p className="mt-3 text-sm text-slate-400">
        The replacement ear pad guide you requested could not be found. Use our interactive matcher on the home page to find exact-fit cushions for your model.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link
          href="/#matcher"
          className="rounded-xl bg-violet-500 px-5 py-3 text-xs font-bold text-white hover:bg-violet-400"
        >
          Open Ear Pad Matcher
        </Link>
        <Link
          href="/guides"
          className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold text-slate-200 hover:bg-white/10"
        >
          Browse All Guides
        </Link>
      </div>
    </div>
  );
}

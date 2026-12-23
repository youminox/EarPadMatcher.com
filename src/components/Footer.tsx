import Link from "next/link";
import { CLUSTERS, OWNER_EMAIL, OWNER_LOCATION, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080d] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="font-display text-lg font-bold text-white">
              EarPadMatcher<span className="text-violet-400">.com</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Independent US headphone replacement ear pad compatibility lab, acoustic comparison guides, and maintenance resource covering Sony, Bose, Apple, Beats, JBL, Sennheiser, Logitech, Razer, and HyperX.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases at no extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Brand &amp; Gear Hubs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="transition hover:text-violet-300">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Accessories &amp; Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="transition hover:text-violet-300">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Trust &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/carlos-eden-lingan-borja" className="transition hover:text-violet-300">
                  Website Ownership
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-violet-300">
                  About Us &amp; Testing Methodology
                </Link>
              </li>
              <li>
                <Link href="/guides" className="transition hover:text-violet-300">
                  Browse All Guides
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure" className="transition hover:text-violet-300">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-violet-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="transition hover:text-violet-300">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice" className="transition hover:text-violet-300">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-slate-300">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja"
                className="font-semibold text-violet-300 underline decoration-violet-400/50 underline-offset-4 transition hover:text-white"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
            <p>
              © {new Date().getFullYear()} {SITE_DOMAIN} ({OWNER_LOCATION}) · Contact:{" "}
              <a href={`mailto:${OWNER_EMAIL}`} className="text-slate-300 hover:text-violet-300">
                {OWNER_EMAIL}
              </a>
            </p>
          </div>
          <p>All brand names &amp; headphone trademarks belong to their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  OWNER_LOCATION,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja`;

export const metadata: Metadata = {
  title:
    "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher of EarPadMatcher.com",
  description:
    "Verified ownership and E-E-A-T editorial transparency profile for EarPadMatcher.com, owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan). Headphone compatibility mission, brand background, and direct contact.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL,
    siteName: SITE_DOMAIN,
    title:
      "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of EarPadMatcher.com",
    description:
      "Meet the founder, legal owner, and editorial director behind EarPadMatcher.com, our headphone ear pad compatibility lab, and independent acoustic replacement guides.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL}#profilepage`,
  url: CANONICAL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of EarPadMatcher.com",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#owner`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
    description:
      "Digital entrepreneur and publisher leading EarPadMatcher.com, an interactive headphone ear pad compatibility finder and acoustic review lab.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="studio-hero-bg pb-20 pt-8 sm:pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Carlos Eden Lingan Borja" },
          ]}
        />

        {/* Layout Variant 3: Asymmetric Studio Split Header */}
        <section className="mt-4 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-sky-400/15 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-200">
                EarPadMatcher.com · Verified Owner Dossier
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <div className="mt-2 text-base font-medium text-sky-300 sm:text-lg">
                Better known as Charlie Lingan — Founder &amp; Editorial Director
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                <strong className="text-white">earpadmatcher.com</strong> is
                founded, legally owned, and editorially directed by{" "}
                <strong className="text-white">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                . This official transparency profile documents who bears legal
                and editorial responsibility for our headphone compatibility
                database in strict accordance with{" "}
                <strong className="text-white">Google AdSense</strong>{" "}
                publisher policies, the{" "}
                <strong className="text-white">
                  Amazon Associates Operating Agreement
                </strong>
                , and Google&apos;s{" "}
                <strong className="text-white">E-E-A-T</strong> standards.
              </p>
            </div>
          </div>

          <aside className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
                Publisher Registry
              </span>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                    Legal Owner
                  </dt>
                  <dd className="mt-1 font-semibold text-white">
                    CARLOS EDEN LINGAN BORJA
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                    Public Identity
                  </dt>
                  <dd className="mt-1 font-semibold text-violet-300">
                    Charlie Lingan
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                    Jurisdiction
                  </dt>
                  <dd className="mt-1 font-medium text-slate-200">
                    {OWNER_LOCATION}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                    Official Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:info@charlielingan.com"
                      className="font-semibold text-sky-300 underline decoration-sky-400/50 underline-offset-4 transition hover:text-white"
                    >
                      info@charlielingan.com
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 pt-2 text-xs">
              <Link
                href="/about"
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-slate-200 transition hover:border-violet-400/50 hover:text-white"
              >
                Testing Lab
              </Link>
              <Link
                href="/affiliate-disclosure"
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-slate-200 transition hover:border-violet-400/50 hover:text-white"
              >
                Affiliate Policy
              </Link>
              <Link
                href="/legal-notice"
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-slate-200 transition hover:border-violet-400/50 hover:text-white"
              >
                Legal Notice
              </Link>
            </div>
          </aside>
        </section>

        {/* Middle Row: Niche Purpose (Left 7 cols) + Business Trajectory Credential Stack (Right 5 cols) */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <article className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7">
            <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-violet-300">
              Acoustic Lab Purpose
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Why EarPadMatcher.com Maps Exact Headphone Ear Pad Fit &amp;
              Acoustic Seal
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                Every year, listeners retire perfectly functional $200 to $550
                headphones from Sony, Bose, Apple, Beats, Sennheiser, JBL,
                Logitech, Razer, and HyperX simply because synthetic leather
                cushions flake, headband foam flattens, or an aftermarket pad
                arrives with the wrong clip ring and ruins active noise
                cancellation. Buying generic &ldquo;universal&rdquo; cushions by
                trial and error wastes money and alters bass response, clamp
                comfort, and microphone clearance.
              </p>
              <p>
                <strong>{SITE_DOMAIN}</strong> was created to remove mechanical
                guesswork from headphone maintenance. Our interactive
                compatibility finder and acoustic comparison guides document
                exact millimeter ear-cup openings, snap-in rings, magnetic
                frames, 3M VHB adhesive flanges, and material trade-offs across
                cooling gel, dense memory foam, genuine sheepskin, and velour—so
                commuters, studio engineers, and gamers restore their headsets
                cleanly on the first purchase.
              </p>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-violet-500/25 bg-[#0d1019] p-4">
                <div className="font-display text-sm font-bold text-violet-300">
                  Clip &amp; Flange Geometry
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Verifies Sony clip rings, Bose 10-tab skirts, Apple magnetic
                  frames, and lip-groove stretch mounts before you order.
                </p>
              </div>
              <div className="rounded-2xl border border-sky-400/25 bg-[#0d1019] p-4">
                <div className="font-display text-sm font-bold text-sky-300">
                  ANC &amp; Tonal Integrity
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Flags how cooling gel, fenestrated sheepskin, and velour
                  change sub-bass isolation and active noise cancellation.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-400/25 bg-[#0d1019] p-4">
                <div className="font-display text-sm font-bold text-amber-300">
                  Multi-Year Longevity
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Pairs durable cushions with zippered headband wraps, boom mic
                  cables, and hard EVA travel cases to cut e-waste.
                </p>
              </div>
            </div>
          </article>

          <article className="glass-panel flex flex-col justify-between rounded-3xl border-violet-500/25 p-7 sm:p-9 lg:col-span-5">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-amber-300">
                Business Trajectory
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Venture &amp; Brand Trajectory Behind EarPadMatcher.com
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Behind the precision compatibility matrices of{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong> stands{" "}
                <strong className="text-white">Charlie Lingan</strong>, a
                digital entrepreneur and builder of established commercial
                brands. His hands-on entrepreneurial record spans recognized
                business ventures including{" "}
                <strong className="text-violet-300">You Minox</strong>,{" "}
                <strong className="text-sky-300">Venzzio</strong>, and{" "}
                <strong className="text-amber-300">Proflimsa</strong>—applying
                disciplined product evaluation and long-term brand stewardship
                to consumer electronics publishing.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                <span className="font-display text-base font-bold text-white">
                  You Minox
                </span>
                <span className="rounded-full bg-violet-500/15 px-3 py-1 text-[11px] font-semibold text-violet-300">
                  Digital Media &amp; Ventures
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                <span className="font-display text-base font-bold text-white">
                  Venzzio
                </span>
                <span className="rounded-full bg-sky-500/15 px-3 py-1 text-[11px] font-semibold text-sky-300">
                  Established Brand Building
                </span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5">
                <span className="font-display text-base font-bold text-white">
                  Proflimsa
                </span>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
                  Operational Enterprise
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Governance Banner */}
        <section className="glass-panel mt-8 rounded-3xl p-7 sm:p-9">
          <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
            Compliance &amp; Disclosure Framework
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white">
            Legal Ownership &amp; Acoustic Editorial Governance at{" "}
            {SITE_DOMAIN}
          </h2>
          <div className="mt-4 grid gap-6 text-sm leading-relaxed text-slate-300 md:grid-cols-2 sm:text-base">
            <p>
              All headphone fit charts, millimeter pad measurements, and
              aftermarket comparisons on <strong>{SITE_DOMAIN}</strong> are
              published under the direct accountability of{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              , founder, legal owner, and editorial director. No cushion maker
              or headset accessory seller can purchase placement or override a
              compatibility warning.
            </p>
            <p>
              Monetization through advertising and qualifying Amazon product
              referrals is strictly separated from technical findings. Our
              disclosures uphold the{" "}
              <strong className="text-white">
                Amazon Associates Operating Agreement
              </strong>
              , <strong className="text-white">Google AdSense</strong>{" "}
              transparency policies, and Google&apos;s{" "}
              <strong className="text-white">E-E-A-T</strong> guidelines so
              audio shoppers always know who audits the data.
            </p>
          </div>
        </section>

        {/* Bottom Split: Official Contact + Single External Dofollow Link */}
        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="glass-panel rounded-3xl p-7 sm:p-8">
            <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-violet-300">
              Direct Editorial Desk
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Report Mounting Revisions, Fit Corrections &amp; Inquiries for{" "}
              {SITE_DOMAIN}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
              Spotted a new chassis revision on a Sony, Bose, Sennheiser, or
              gaming headset, want to suggest a millimeter fit update, or have a
              commercial or legal inquiry regarding{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong>? Contact our
              editorial and ownership desk directly:
            </p>
            <div className="mt-5 rounded-2xl border border-violet-400/25 bg-[#0b0e17] p-4">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Official Owner Contact Email
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-display text-lg font-bold text-violet-300 underline decoration-sky-400/60 underline-offset-4 transition hover:text-white"
              >
                info@charlielingan.com
              </a>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Include the exact headphone model code printed inside the headband
              for technical fit checks, or reference EarPadMatcher.com in your
              subject line for business and compliance correspondence.
            </p>
          </article>

          <article className="glass-panel flex flex-col justify-between rounded-3xl border-sky-400/25 p-7 sm:p-8">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-sky-300">
                Founder Ecosystem
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Beyond Headphone Ear Pads: Explore Charlie Lingan&apos;s Digital
                Projects
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Alongside developing acoustic compatibility matrices and
                replacement-part benchmarks at{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong>, Carlos
                Eden Lingan Borja builds specialized utility websites and
                consumer research guides across practical everyday categories.
                Readers, audio enthusiasts, and partner reviewers can{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-sky-300 underline decoration-violet-400 decoration-2 underline-offset-4 transition hover:text-white"
                >
                  learn more about Charlie Lingan
                </a>{" "}
                and his broader portfolio of independent web publications.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center rounded-full bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-500"
              >
                Open Ear Pad Fit Finder →
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                Browse All Acoustic Guides
              </Link>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}

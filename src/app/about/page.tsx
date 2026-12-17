import type { Metadata } from "next";
import Link from "next/link";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About EarPadMatcher.com & Our Testing Methodology",
  description:
    "How EarPadMatcher.com verifies headphone ear pad mounting clips, millimeter dimensions, foam density, ANC seal behavior, and Amazon replacement parts.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About & Methodology" }]} />
      <article className="rounded-3xl border border-white/10 bg-[#11141e] p-7 sm:p-10 article-prose">
        <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
          About {SITE_DOMAIN} &amp; How We Evaluate Headphone Parts
        </h1>
        <p className="mt-4">
          {SITE_DOMAIN} is an independent US-focused technical reference dedicated to helping headphone owners replace peeling ear pads, flaking headbands, broken detachable cords, and crushed travel cases without guesswork. Most high-end Sony, Bose, Apple, Beats, Sennheiser, JBL, Logitech, Razer, and HyperX headphones remain electrically sound for 6 to 10 years—their consumables simply wear out first.
        </p>

        <h2>How We Research &amp; Evaluate Replacement Parts</h2>
        <ul>
          <li>
            <strong>Mechanical Mounting Verification:</strong> Every model entry is checked for exact physical attachment geometry—whether it uses a 6-tab Sony snap ring, Bose 10-tab perimeter skirt with acoustic scrims, Apple magnetic polarity frame, Beats 3M VHB adhesive with alignment pins, twist-lock bayonet, or lip-groove stretch flange.
          </li>
          <li>
            <strong>Millimeter Dimensions &amp; Ear Clearance:</strong> We track outer cup dimensions, inner ear-opening height/width (targeting the 65mm benchmark for larger ears), and internal driver-to-ear depth to prevent outer-ear cartilage fatigue and ANC microphone nub contact.
          </li>
          <li>
            <strong>Acoustic &amp; ANC Seal Analysis:</strong> We evaluate how protein leather, genuine sheepskin, fenestrated leather, cooling gel sports fabric, and open-back velour shift sub-bass seal, midrange tonal balance, and active noise cancellation performance.
          </li>
          <li>
            <strong>Real Amazon Brands Only:</strong> We compare verifiable aftermarket leaders and OEM kits—including Wicked Cushions, Dekoni Audio, Soulwit, Brainwavz, Geekria, Misodiko, Defean, CentralSound, Yaxi, V-MODA, Antlion, NewFantasia, Ablet, and official manufacturer kits.
          </li>
        </ul>

        <h2>Editorial Independence &amp; Ownership</h2>
        <p>
          {SITE_DOMAIN} is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
          <strong>{OWNER_LOCATION}</strong>. We earn affiliate commissions through the Amazon Services LLC Associates Program when readers purchase qualifying replacement parts via our links, which never increases the price you pay and never dictates our compatibility warnings.
        </p>
        <p>
          Questions, model requests, or editorial corrections? Email{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a> or visit our{" "}
          <Link href="/legal-notice">Legal Notice &amp; Contact</Link> page.
        </p>
      </article>
    </div>
  );
}

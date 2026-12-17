import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing use of ${SITE_DOMAIN}, interactive compatibility tools, and replacement guides.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <article className="rounded-3xl border border-white/10 bg-[#11141e] p-7 sm:p-10 article-prose">
        <h1 className="font-display text-3xl font-extrabold text-white">Terms of Service</h1>
        <p className="mt-2 text-xs text-slate-400">Last updated: December 16, 2026</p>
        <p className="mt-4">
          By accessing or using <strong>{SITE_DOMAIN}</strong>, operated by <strong>{OWNER_NAME}</strong> ({OWNER_LOCATION}), you agree to the following Terms of Service.
        </p>

        <h2>1. Informational &amp; Compatibility Purpose</h2>
        <p>
          All headphone ear pad sizing charts, installation tutorials, cleaning instructions, AI chat responses, and product comparisons on {SITE_DOMAIN} are provided for informational purposes. Headphone manufacturers occasionally revise mounting clips or acoustic foam across production batches; always inspect your headset and verify the seller&apos;s model compatibility list on Amazon before ordering or disassembling hardware.
        </p>

        <h2>2. Hardware Repair Disclaimer</h2>
        <p>
          Replacing glued or clipped ear cushions, headbands, or hinges carries normal DIY mechanical risk. {SITE_DOMAIN} and {OWNER_NAME} are not liable for accidental cosmetic scratches, broken plastic tabs, moisture damage, or voided manufacturer warranties resulting from DIY repairs.
        </p>

        <h2>3. Intellectual Property &amp; Trademarks</h2>
        <p>
          Original text, comparison tables, tool code, and custom graphics on {SITE_DOMAIN} are the property of {OWNER_NAME}. Third-party trademarks—including Sony, Bose, Apple, AirPods Max, Beats, JBL, Sennheiser, Logitech, Razer, HyperX, Audio-Technica, SteelSeries, Beyerdynamic, Wicked Cushions, Dekoni Audio, Brainwavz, Soulwit, Geekria, and Amazon—belong exclusively to their respective owners and are used strictly for nominative compatibility identification.
        </p>

        <h2>4. Contact</h2>
        <p>
          Questions regarding these Terms may be directed to{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </article>
    </div>
  );
}

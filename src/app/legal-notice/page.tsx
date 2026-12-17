import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Official ownership, legal notice, and contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice & Contact" }]} />
      <article className="rounded-3xl border border-white/10 bg-[#11141e] p-7 sm:p-10 article-prose">
        <h1 className="font-display text-3xl font-extrabold text-white">Legal Notice &amp; Contact</h1>
        <p className="mt-4">
          In accordance with international digital transparency and consumer disclosure standards, the ownership and contact details for <strong>{SITE_DOMAIN}</strong> are stated below:
        </p>
        <ul>
          <li><strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
          <li><strong>Owner &amp; Operator:</strong> {OWNER_NAME}</li>
          <li><strong>Domicile:</strong> {OWNER_LOCATION}</li>
          <li>
            <strong>Official Contact Email:</strong>{" "}
            <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
          </li>
        </ul>
        <h2>Editorial Corrections &amp; Model Submissions</h2>
        <p>
          If you noticed a headphone mounting revision, millimeter specification update, or would like us to add a rare headphone model to the interactive EarPadMatcher database, email{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a> with the exact brand and model number printed inside the headband.
        </p>
      </article>
    </div>
  );
}

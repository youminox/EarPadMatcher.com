import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Services LLC Associates Program disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate Disclosure" }]} />
      <article className="rounded-3xl border border-white/10 bg-[#11141e] p-7 sm:p-10 article-prose">
        <h1 className="font-display text-3xl font-extrabold text-white">Amazon Affiliate Disclosure</h1>
        <p className="mt-4">
          <strong>{SITE_DOMAIN}</strong> is a participant in the Amazon Services LLC Associates Program and Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.es.
        </p>
        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
        </p>
        <h2>How Our Affiliate Links Work</h2>
        <ul>
          <li>All outbound product links to Amazon carry <code>rel=&quot;nofollow sponsored&quot;</code> and open in a new tab.</li>
          <li>Clicking an Amazon link and purchasing replacement ear pads, headbands, cables, or cases earns a small referral commission at <strong>zero additional cost</strong> to you.</li>
          <li>Product prices and availability on Amazon fluctuate frequently; the price displayed on Amazon at checkout always applies.</li>
          <li>Editorial recommendations are based on physical mounting compatibility, acoustic seal, material durability, and user feedback—not commission rates.</li>
        </ul>
        <h2>Site Ownership</h2>
        <p>
          {SITE_DOMAIN} is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
          <strong>{OWNER_LOCATION}</strong>. For disclosure inquiries, contact{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </article>
    </div>
  );
}

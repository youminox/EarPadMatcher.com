import type { Metadata } from "next";
import { OWNER_EMAIL, OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining data handling, cookies, Google AdSense, Amazon Associates, and AI chat telemetry on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <article className="rounded-3xl border border-white/10 bg-[#11141e] p-7 sm:p-10 article-prose">
        <h1 className="font-display text-3xl font-extrabold text-white">Privacy Policy</h1>
        <p className="mt-2 text-xs text-slate-400">Last updated: December 16, 2026</p>
        <p className="mt-4">
          {SITE_DOMAIN} is owned and operated by <strong>{OWNER_NAME}</strong>, domiciled in{" "}
          <strong>{OWNER_LOCATION}</strong> (email:{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>). This Privacy Policy explains how information is collected and used when you visit {SITE_DOMAIN}.
        </p>

        <h2>1. Information We Collect</h2>
        <ul>
          <li>
            <strong>Interactive AI Chat Assistant:</strong> When you voluntarily use the EarPadMatcher AI Fit Advisor chat widget, we store your anonymous browser visitor ID, conversation messages, page URL, and guide click events in our database so we can answer compatibility questions and improve guide accuracy. Do not submit sensitive personal, financial, or health data in chat.
          </li>
          <li>
            <strong>Region Detection for Amazon Links:</strong> We read your browser timezone and language locally in your browser to route Amazon links cleanly to Amazon.com (US) or Amazon.es (Spain). This check runs client-side and is not sold to third parties.
          </li>
          <li>
            <strong>Standard Server &amp; Performance Logs:</strong> Our hosting provider (Vercel) records standard request logs (IP address, browser user agent, requested URL) to maintain security and uptime.
          </li>
        </ul>

        <h2>2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. You may opt out of personalized advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info
          </a>
          .
        </p>

        <h2>3. Amazon Associates Program</h2>
        <p>
          When you click an Amazon affiliate link on {SITE_DOMAIN}, Amazon sets referral cookies in accordance with Amazon&apos;s own Privacy Notice to attribute qualifying purchases.
        </p>

        <h2>4. Your Privacy Rights &amp; Contact</h2>
        <p>
          You may request access to or deletion of any chat records associated with your visitor ID or direct email correspondence by contacting <strong>{OWNER_NAME}</strong> at{" "}
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.
        </p>
      </article>
    </div>
  );
}

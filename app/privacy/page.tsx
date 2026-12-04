import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Section from "@/components/Section";
import { WeirWatermark } from "@/components/WeirLattice";
import { CONTACT_EMAIL } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Notice",
  description:
    "How Wameir collects, uses, and protects the information you share.",
});

/*
 * INTERNAL: keep the "Contact form" paragraph and the service-provider list in
 * step with the live form (fields, Neon, Resend). Update the effective date
 * below whenever the notice changes. No lawyer review (decided 2026-12-04).
 */
const EFFECTIVE_DATE = "December 4, 2026";

const GOOGLE_PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";
const GA_OPT_OUT = "https://tools.google.com/dlpage/gaoptout";

function Email() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

export default function PrivacyPage() {
  return (
    <>
      <header className="page-header">
        <WeirWatermark className="page-header__watermark" />
        <div className="wrap">
          <span className="eyebrow eyebrow-gold-light">Privacy</span>
          <h1 className="font-display">Privacy Notice</h1>
          <p className="lede">Effective date: {EFFECTIVE_DATE}</p>
        </div>
      </header>

      <Section bg="paper">
        <div className="wrap">
          <div className="split__body legal">
            <p>
              Wameir is a company based in Greater Houston, Texas. This notice explains
              what information we collect through wameir.com and by email, how we use
              it, and the choices you have. This website is intended for people in the
              United States, primarily Texas.
            </p>

            <h2>Information you give us</h2>
            <p>
              <strong>Email.</strong> If you write to us, we receive your name, email
              address and whatever you include in your message. We use it to reply and
              to follow up about a possible conversation.
            </p>
            <p>
              <strong>Contact form.</strong> If you use the form on our website, we
              collect your name, email address, the type of enquiry you choose (business
              owner, board member, resident or other), your message, and, if you choose
              to give them, your company name and phone number. We use this only to
              respond to you.
            </p>

            <h2>Analytics</h2>
            <p>
              We use Cloudflare Web Analytics, which does not use cookies, and Google
              Analytics 4, which does. Google Analytics uses first-party cookies and
              similar technology to collect information such as the pages you visit, the
              links and buttons you click, your browser and device type, the site that
              referred you, and your approximate location. Google Analytics does not
              store your IP address. We use this information only in aggregate to
              understand how our website is used and to improve it. We have not enabled
              Google&apos;s advertising features, and we do not use Google Analytics
              data to show you ads.
            </p>
            <p>
              To learn how Google uses this information, see “How Google uses
              information from sites or apps that use our services” at{" "}
              <a href={GOOGLE_PARTNER_SITES}>{GOOGLE_PARTNER_SITES}</a>. You can opt out
              of Google Analytics by installing Google&apos;s opt-out browser add-on at{" "}
              <a href={GA_OPT_OUT}>{GA_OPT_OUT}</a>.
            </p>

            <h2>Cookies</h2>
            <p>
              Google Analytics sets cookies on your browser as described above.
              Cloudflare may set strictly necessary cookies to protect the site and our
              contact form from spam and abuse. We do not use advertising cookies. You
              can block or delete cookies in your browser settings; the website will
              still work.
            </p>

            <h2>Do Not Track</h2>
            <p>
              Some browsers send a “Do Not Track” signal. There is no common standard for
              how websites should respond to these signals, so our website does not
              currently change its behavior when it receives one.
            </p>
            <p>
              <strong>Third-party collection.</strong> Google Analytics collects
              information about your use of our website, and Google may combine it with
              information about your use of other websites, as described in
              Google&apos;s policies linked above. We do not allow other third parties
              to collect information about your online activities on our website for
              advertising.
            </p>

            <h2>Service providers</h2>
            <p>
              We use the following service providers to run our website and business.
              They process personal information on our behalf and only to provide their
              services to us:
            </p>
            <ul>
              <li>Microsoft (Microsoft 365): email and document storage</li>
              <li>
                Cloudflare: website hosting, security, spam protection and cookieless
                analytics
              </li>
              <li>Neon: database storage for contact-form submissions</li>
              <li>Resend: delivery of contact-form submissions to our team by email</li>
              <li>Google (Google Analytics): website analytics</li>
            </ul>
            <p>
              We do not sell your personal information or share it with anyone for their
              own marketing, and we do not use it for targeted advertising. We may
              disclose information if required by law, to protect our rights, or to a
              buyer or successor as part of a merger, acquisition or sale of assets.
            </p>

            <h2>How long we keep information</h2>
            <p>
              We keep contact-form enquiries and emails for up to 24 months after our
              last contact with you, and then delete them, unless the conversation
              becomes a business relationship or transaction, in which case we keep the
              records as long as needed for that relationship and our legal, tax and
              accounting obligations. Google Analytics data is kept for 2 months at the
              individual level and only in aggregate after that.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask us to tell you what personal information we hold about you, to
              correct it, or to delete it, by emailing <Email />. We will respond within
              45 days. If we need more time, we will tell you why within that period and
              may take up to 45 more days. We may need to confirm your identity before
              acting on a request. There is no charge.
            </p>

            <h2>Children</h2>
            <p>
              Our website is not directed to children under 13, and we do not knowingly
              collect personal information from them. If you believe a child has sent us
              information, contact us and we will delete it.
            </p>

            <h2>Changes to this notice</h2>
            <p>
              We may update this notice. When we do, we will post the new version on
              this page and change the effective date at the top. If we make a material
              change, we will also note it prominently on our website.
            </p>

            <h2>Contact us</h2>
            <p>
              Questions or requests about this notice or your personal information:
              email <Email />. Wameir, Greater Houston, Texas.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

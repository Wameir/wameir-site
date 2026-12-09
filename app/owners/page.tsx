import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import Section from "@/components/Section";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Picture from "@/components/Picture";
import ContactSection from "@/components/ContactSection";
import SellerProcess from "@/components/SellerProcess";
import { WeirWatermark } from "@/components/WeirLattice";
import {
  CONTACT_EMAIL,
  MAILING_ADDRESS,
  PHONE,
  callLabel,
  schedulingHref,
} from "@/lib/content";

/*
 * For Owners (replaces /selling, which now redirects here; letters print
 * wameir.com/owners and /letter tags those visits). The /selling content with
 * the December copy fixes applied: two paths, who you'll speak with, how we
 * acquire, the five-stage process, what stays the same, your role after closing.
 * The phone and mailing address join the direct-contact line once they exist in
 * lib/content.
 */
export const metadata: Metadata = pageMetadata({
  path: "/owners",
  title: "For Owners",
  description:
    "Confidential discussions with Wameir's principals about the future of your HOA management firm, on your timeline.",
});

export default function OwnersPage() {
  return (
    <>
      <header className="page-header">
        <WeirWatermark className="page-header__watermark" />
        <div className="wrap">
          <span className="eyebrow eyebrow-gold-light">For Owners</span>
          <h1 className="font-display">
            Your firm. <span className="accent-italic">Your timeline.</span>
          </h1>
          <p className="lede">
            A confidential discussion with the principals who will operate your firm
            directly. Whether a transaction is near-term or years away, we proceed at
            your pace.
          </p>
        </div>
      </header>

      {/* Two paths, side by side. The photos are the seller set used on Home. */}
      <Section bg="paper">
        <div className="wrap">
          <div className="points points--two">
            <article className="card card--media">
              <Picture
                base="/img/seller-legacy"
                widths={[800, 1200]}
                sizes="(max-width: 880px) 100vw, 50vw"
                alt="An older craftsman carving a wooden panel at his workbench"
                width={1200}
                height={800}
                className="card__media"
                imgClassName="card__media-img"
              />
              <div className="card__body">
                <h2>Ready to Retire or Step Back</h2>
                <p>
                  Define your objective: a clean exit, a structured handover, or a
                  continuing role. We will outline how we would get there.
                </p>
                <Button
                  href={schedulingHref()}
                  arrow
                  target="_blank"
                  rel="noopener noreferrer"
                  cta="book-call"
                  ctaLocation="owners-paths"
                >
                  {callLabel()}
                </Button>
              </div>
            </article>
            <article className="card card--media">
              <Picture
                base="/img/seller-local"
                widths={[800, 1200]}
                sizes="(max-width: 880px) 100vw, 50vw"
                alt="A couple laughing together outside their home"
                width={1200}
                height={800}
                className="card__media"
                imgClassName="card__media-img"
              />
              <div className="card__body">
                <h2>Exploring Options</h2>
                <p>
                  If a sale is years away, an initial conversation carries no
                  obligation. &ldquo;Not yet&rdquo; is an acceptable answer, and we will
                  stay in touch on your timeline.
                </p>
                <Button
                  href="#contact"
                  variant="line-ink"
                  arrow
                  cta="inquiry"
                  ctaLocation="owners-paths"
                >
                  Submit an Inquiry
                </Button>
              </div>
            </article>
          </div>
        </div>
      </Section>

      <Section bg="cream">
        <div className="wrap">
          <div className="split">
            <div className="split__label">
              <h2 className="kicker">Who you&apos;ll speak with</h2>
            </div>
            <div className="split__body">
              <p>
                You will deal directly with Wameir&apos;s principals. Mitch Maurer leads
                finance and acquisitions; Will Powell leads technology and operations.
                All discussions are confidential from the first call.
              </p>
              <p>
                Direct contact:{" "}
                {PHONE && (
                  <>
                    <a href={`tel:${PHONE.replace(/[^\d+]/g, "")}`}>{PHONE}</a> /{" "}
                  </>
                )}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                {MAILING_ADDRESS && <> / {MAILING_ADDRESS}</>}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section bg="paper">
        <div className="wrap">
          <div className="split">
            <div className="split__label">
              <span className="eyebrow" aria-hidden="true">
                How we acquire
              </span>
              <h2 className="kicker">We will operate what we acquire.</h2>
            </div>
            <div className="split__body">
              <p>
                We fund acquisitions using our own capital, trusted investment
                partners, and traditional bank financing. We will manage every firm we acquire directly. The systems
                that make your business work remain in place, supported by planned
                improvements to billing, portals, and reporting.
              </p>
              <p>
                Some founders and principals retire at closing; others prefer a
                transition period. Both are supported.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* The five stages (#how-it-works, which /selling#how-it-works lands on). */}
      <SellerProcess />

      <Section bg="paper">
        <div className="wrap">
          <div className="split">
            <div className="split__label">
              <h2 className="kicker">What stays the same</h2>
            </div>
            <div className="split__body">
              <p>
                Managers and staff remain in their roles, and your communities keep the
                people they know. The firm&apos;s name is agreed with you before
                closing. Our default is to retain it, as it carries your reputation.
                What changes is the support: tools that return time to your team,
                shared back-office services, and capital investment.
              </p>
              <h3 className="split__subhead">Your role after closing</h3>
              <p>
                Your role is your choice: a full handoff, a defined transition period,
                or a continuing advisory role. The deferred payment over one to two
                years keeps both parties invested in a successful handover.
              </p>
              <Link className="teaser__link" href="/faq">
                Questions owners ask <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <ContactSection
        source="/owners"
        audience="founder"
        eyebrow="Confidential Inquiry"
        intro="If a sale is on your horizon, even years out, now is the right time to talk. All information is held in confidence."
        heading={
          <>
            Discuss your firm&apos;s <span className="it">next chapter.</span>
          </>
        }
      />
    </>
  );
}

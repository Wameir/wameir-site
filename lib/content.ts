/*
 * Fixed copy strings (spec §7) — kept in one place so they stay verbatim across
 * every page and component. Do not paraphrase these.
 */

/** Early-stage disclaimer — verbatim (§7). The standing, site-wide line; it
 *  lives in the footer, so it runs on every page. */
export const DISCLAIMER =
  "Wameir is early-stage. The resident benefits described here are goals we're working toward, not services running today.";

export const CONTACT_EMAIL = "leadership@wameir.com";
export const LOCATION = "Greater Houston, Texas";

/*
 * Owner-supplied contact signals. Each is a PLACEHOLDER until filled in; empty
 * values degrade gracefully rather than publishing a guessed or dead link.
 */

// Founder scheduling link: the Microsoft Bookings page for the 20-minute call.
// If emptied, the call buttons fall back to an email with a call-request subject
// and read "Request a call".
export const SCHEDULING_URL: string = "https://bookings.cloud.microsoft/book/Booking@wameir.com/";

// Company LinkedIn page. Linked from the footer and the Organization sameAs.
export const LINKEDIN_URL: string = "https://www.linkedin.com/company/wameir/";

// TODO(owner): registered legal entity name (e.g. "Wameir … LLC"). While empty
// the copyright line reads "© 2026 Wameir."
export const LEGAL_ENTITY: string = "";

// TODO(owner): public phone number, display format (e.g. "(713) 555-0100").
// Hidden in the footer, the contact form and /owners while empty.
export const PHONE: string = "";

// Business mailing address, in parts for the Organization PostalAddress. Never
// a home address. MAILING_ADDRESS is built from these, so the one-line form on
// the page and the structured data can't drift apart.
export const POSTAL_ADDRESS = {
  streetAddress: "3050 Post Oak Blvd, Suite 510-W89",
  addressLocality: "Houston",
  addressRegion: "TX",
  postalCode: "77056",
  addressCountry: "US",
} as const;

// One line, shown in the footer and on /owners. Hidden in both while empty.
export const MAILING_ADDRESS: string = `${POSTAL_ADDRESS.streetAddress}, ${POSTAL_ADDRESS.addressLocality}, ${POSTAL_ADDRESS.addressRegion} ${POSTAL_ADDRESS.postalCode}`;

export const COPYRIGHT = `© 2026 ${LEGAL_ENTITY || "Wameir"}.`;

/*
 * The call button's link and its label come from the same constant, so the label
 * can't promise a calendar that isn't there. While SCHEDULING_URL is empty the
 * button opens an email and says so; paste a scheduler URL and both change.
 */
export function callLabel(): string {
  return SCHEDULING_URL ? "Schedule a 20-Minute Call" : "Request a call";
}

/** Where the founder call CTAs point: the scheduler, or a mailto fallback. */
export function schedulingHref(): string {
  return (
    SCHEDULING_URL ||
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Confidential call request")}`
  );
}

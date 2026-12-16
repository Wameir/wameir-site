import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MotionObserver from "@/components/MotionObserver";
import JsonLd from "@/components/JsonLd";
import { CONTACT_EMAIL, LINKEDIN_URL, POSTAL_ADDRESS } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import { TEAM } from "@/lib/team";
import { GoogleAnalytics } from "@next/third-parties/google";
import AnalyticsEvents from "@/components/AnalyticsEvents";
import "./globals.css";

// GA4 loads only in production builds with NEXT_PUBLIC_GA_ID set (inlined at
// build time), so `next dev` and builds without the ID send nothing.
const GA_ID =
  process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_GA_ID : undefined;

// Fonts self-hosted at build time via next/font (§3/§8 — no runtime CDN, automatic
// font-display: swap, no layout-shift). Exposed as CSS variables consumed in globals.css.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

/*
 * Organization structured data. Only facts already public on the site. The
 * legal entity and phone placeholders in lib/content stay out until they're
 * real. The mailing address and company LinkedIn page come from lib/content,
 * the same values the footer shows. No foundingDate while the entity is
 * undecided. Founders mirror the Person data on /team.
 */
const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/apple-touch-icon.png`,
    width: 180,
    height: 180,
  },
  description: SITE_DESCRIPTION,
  email: CONTACT_EMAIL,
  address: { "@type": "PostalAddress", ...POSTAL_ADDRESS },
  contactPoint: {
    "@type": "ContactPoint",
    email: CONTACT_EMAIL,
    contactType: "general inquiries",
    areaServed: "US",
  },
  areaServed: {
    "@type": "City",
    name: "Houston",
    containedInPlace: { "@type": "State", name: "Texas" },
  },
  founder: TEAM.filter((m) => m.kind === "Co-founder").map((m) => ({
    "@type": "Person",
    name: m.name,
    jobTitle: m.role,
    ...(m.linkedin ? { sameAs: [m.linkedin] } : {}),
  })),
  ...(LINKEDIN_URL ? { sameAs: [LINKEDIN_URL] } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL("https://wameir.com"),
  title: {
    default: "Wameir | Neighborly service. Forward-thinking.",
    template: "%s | Wameir",
  },
  description: SITE_DESCRIPTION,
  // Fallback for routes without their own metadata (404). Pages build theirs
  // with pageMetadata(), which sets canonical, openGraph and twitter together.
  // One description everywhere: the share card used to say something different.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Wameir | Neighborly service. Forward-thinking.",
    description: SITE_DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Wameir" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wameir | Neighborly service. Forward-thinking.",
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#142036",
  colorScheme: "light", // Light-lock (§9)
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <MotionObserver />
        <JsonLd data={ORGANIZATION} />
        {GA_ID && (
          <>
            <GoogleAnalytics gaId={GA_ID} />
            <AnalyticsEvents />
          </>
        )}
        {/*
          Cloudflare Web Analytics (§12) is on via the dashboard's automatic
          setup, which injects the beacon at the edge. Don't add it here too, or
          every visit counts twice.
        */}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GiftCardBanner from "@/components/GiftCardBanner";
import Attribution from "@/components/Attribution";
import { site, cities } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Mobile Cat Grooming in Kansas City`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.fullName, images: [{ url: "/media/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

/** Set NEXT_PUBLIC_GTM_ID in Vercel (production only) to turn on Google Tag Manager. */
const GTM = process.env.NEXT_PUBLIC_GTM_ID;

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.fullName,
  description: site.description,
  url: site.url,
  telephone: site.phoneHref.replace("tel:", ""),
  sameAs: Object.values(site.social),
  email: site.email,
  image: `${site.url}/media/og.jpg`,
  logo: `${site.url}/media/logo.png`,
  areaServed: cities.map((c) => ({ "@type": "City", name: `${c.name}, ${c.state}` })),
  openingHours: site.hoursSchema,
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.google.rating, reviewCount: site.google.reviewCount },
  priceRange: "$$",
  parentOrganization: { "@type": "Organization", name: site.parent.name, url: site.parent.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/poppins-700-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/inter-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="icon" href="/media/favicon-48.png" sizes="48x48" />
        <link rel="apple-touch-icon" href="/media/apple-touch-icon.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
        {GTM && (
          <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');` }} />
        )}
      </head>
      <body>
        {GTM && <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>}
        <Attribution />
        <GiftCardBanner />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

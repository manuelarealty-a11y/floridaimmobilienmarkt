import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsappButton } from "@/components/whatsapp-button";
import { CookieBanner } from "@/components/cookie-banner";
import { site } from "@/lib/site";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

const BASE_URL = "https://floridaimmobilienmarkt.de";
const TITLE = "Immobilienmarkt Southwest Florida | Marktberichte auf Deutsch";
const DESCRIPTION =
  "Monatliche Marktberichte, Preisanalysen und Regionsdaten für den Immobilienmarkt in Marco Island, Naples, Bonita Springs & Estero – von Maklerin Manuela Schinagl auf Deutsch.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: TITLE, template: "%s | Florida Immobilienmarkt" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: BASE_URL,
    siteName: "Florida Immobilienmarkt",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: site.heroImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [site.heroImage],
  },
  robots: { index: true, follow: true },
};

const heroImageObject = {
  "@type": "ImageObject",
  url: site.heroImage,
  contentUrl: site.heroImage,
  creator: { "@type": "Organization", name: "Manuela Realty International" },
  creditText: "Manuela Realty International",
  copyrightNotice: `© ${new Date().getFullYear()} Manuela Realty International`,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Manuela Realty International",
  founder: { "@type": "Person", name: "Manuela Schinagl" },
  url: BASE_URL,
  telephone: site.phone,
  email: site.email,
  image: heroImageObject,
  address: {
    "@type": "PostalAddress",
    streetAddress: "950 N. Collier Blvd, Suite 400",
    addressLocality: "Marco Island",
    addressRegion: "FL",
    postalCode: "34145",
    addressCountry: "US",
  },
  areaServed: ["Marco Island", "Naples", "Bonita Springs", "Estero"],
  availableLanguage: ["de", "en"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "49",
  },
  sameAs: [
    "https://floridaimmobilienkauf.de",
    "https://naplesrealestate.sale",
    site.rateMyAgent,
    site.instagram,
    site.linkedin,
    site.facebook,
  ],
  mainEntityOfPage: BASE_URL,
};

const imageJsonLd = heroImageObject;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        {/* Google Consent Mode v2 – muss vor jedem gtag/GA-Tag laufen.
            Standard = abgelehnt. Der Cookie-Banner aktualisiert dies über
            gtag('consent','update', ...), sobald der Besucher wählt, oder
            stellt eine gespeicherte frühere Wahl beim Laden wieder her.
            Speicher-Schlüssel ist v2: Der Banner-Text wurde geändert und
            erwähnt nun Google Analytics, daher werden unter dem alten
            Schlüssel gespeicherte Entscheidungen (die nur das Meta-Pixel
            erwähnten) nicht übernommen. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){ window.dataLayer.push(arguments); }
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 500
              });
              window.gtag = window.gtag || gtag;
              try {
                var stored = localStorage.getItem('fim-cookie-consent-v2');
                if (stored === 'all') {
                  gtag('consent', 'update', {
                    ad_storage: 'granted',
                    ad_user_data: 'granted',
                    ad_personalization: 'granted',
                    analytics_storage: 'granted'
                  });
                }
              } catch (e) {}
            `,
          }}
        />
        {/* Google Analytics 4 – Mess-ID G-H99MEYRF0N (Property "Florida Immobilienmarkt").
            Die Consent-Mode-v2-Standards oben gelten: Es wird nichts erfasst,
            bis der Besucher im Banner Analyse-Cookies akzeptiert. */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-H99MEYRF0N"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              gtag('js', new Date());
              gtag('config', 'G-H99MEYRF0N');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(imageJsonLd) }}
        />
      </head>
      <body className={`${serif.variable} ${sans.variable} bg-[#fbf8f3] font-sans text-stone-800 antialiased`}>
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
        <WhatsappButton />
        <CookieBanner />
      </body>
    </html>
  );
}

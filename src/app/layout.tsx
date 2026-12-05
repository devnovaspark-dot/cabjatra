import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsAppButton } from "@/components/common/FloatingWhatsAppButton";
import { COMPANY_CONFIG } from "@/data/company";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const displayFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["600", "700", "800", "900"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Odisha Tour Package by Cab | Cabjatra",
    template: "%s | Cabjatra",
  },
  description:
    "Explore Odisha with Cabjatra’s flexible cab tour packages. Discover temples, beaches, heritage sites, and scenic destinations with comfortable travel and local expertise.",
  keywords: [
    "Odisha Tour Package by Cab",
  ],
  authors: [{ name: "NovaSpark Digital Marketing Pvt. Ltd." }],
  creator: "NovaSpark Digital Marketing Pvt. Ltd.",
  publisher: "NovaSpark Digital Marketing Pvt. Ltd.",
  openGraph: {
    title: "Odisha Tour Package by Cab | Cabjatra",
    description:
      "Explore Odisha with Cabjatra’s flexible cab tour packages. Discover temples, beaches, heritage sites, and scenic destinations with comfortable travel and local expertise.",
    url: "https://cabjatra.vercel.app/",
    siteName: "Cabjatra",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "K84TGlDD2ZeD-zeijiWShrq5ozcgGRk8UtDVcXz6s1s",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: COMPANY_CONFIG.brandName,
    description: COMPANY_CONFIG.subTagline,
    url: "https://www.cabjatra.com",
    provider: {
      "@type": "LocalBusiness",
      name: COMPANY_CONFIG.brandName,
      url: "https://www.cabjatra.com",
      telephone: COMPANY_CONFIG.contact.phoneRaw,
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY_CONFIG.contact.registeredAddress,
        addressLocality: "Bhubaneswar",
        addressRegion: "Odisha",
        postalCode: "751024",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Odisha, India",
    },
    serviceType: [
      "Airport Transfers",
      "Outstation Cabs",
      "Hourly Rentals",
      "Odisha Tour Packages",
      "Local City Rides",
    ],
  };

  return (
    <html lang="en" className={`${sansFont.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PMJ5T2CZ"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.cabjatra.com/#organization",
                  name: "CABJATRA",
                  url: "https://www.cabjatra.com/",
                  description:
                    "CABJATRA provides pre-booked cab services, airport transfers, outstation taxi services and tour packages in Odisha, India.",
                  areaServed: {
                    "@type": "State",
                    name: "Odisha",
                  },
                  knowsAbout: [
                    "Cab booking",
                    "Taxi services",
                    "Airport transfers",
                    "Outstation cab services",
                    "Odisha tour packages",
                    "Local sightseeing",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.cabjatra.com/#website",
                  url: "https://www.cabjatra.com/",
                  name: "CABJATRA",
                  publisher: {
                    "@id": "https://www.cabjatra.com/#organization",
                  },
                  inLanguage: "en-IN",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Cab service in Bhubaneswar",
                  item: "https://www.cabjatra.com/cab-service-in-bhubaneswar",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Cab service in Puri",
                  item: "https://www.cabjatra.com/cab-service-in-puri",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Book online taxi in kataka",
                  item: "https://www.cabjatra.com/book-online-taxi-in-kataka",
                },
                {
                  "@type": "ListItem",
                  position: 4,
                  name: "Odisha Sightseeing Tour Packages",
                  item: "https://www.cabjatra.com/odisha-sightseeing-tour-packages",
                },
                {
                  "@type": "ListItem",
                  position: 5,
                  name: "Bhubaneswar Tour Packages",
                  item: "https://www.cabjatra.com/bhubaneswar-tour-packages",
                },
                {
                  "@type": "ListItem",
                  position: 6,
                  name: "Puri Tour Packages",
                  item: "https://www.cabjatra.com/puri-tour-packages",
                },
                {
                  "@type": "ListItem",
                  position: 7,
                  name: "Konark Tour Packages",
                  item: "https://www.cabjatra.com/konark-tour-packages",
                },
                {
                  "@type": "ListItem",
                  position: 8,
                  name: "Jagannath puri tour package",
                  item: "https://www.cabjatra.com/jagannath-puri-tour-package",
                },
                {
                  "@type": "ListItem",
                  position: 9,
                  name: "Book Tour",
                  item: "https://www.cabjatra.com/book-tour",
                },
                {
                  "@type": "ListItem",
                  position: 10,
                  name: "About",
                  item: "https://www.cabjatra.com/about",
                },
                {
                  "@type": "ListItem",
                  position: 11,
                  name: "How it works",
                  item: "https://www.cabjatra.com/how-it-works",
                },
                {
                  "@type": "ListItem",
                  position: 12,
                  name: "Contact",
                  item: "https://www.cabjatra.com/contact",
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "WebSite",
              name: "Cabjatra",
              url: "https://cabjatra.vercel.app/",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://cabjatra.vercel.app/_next/image?url=%2Fimages%2FCabjatra%402x.webp&w=384&q=75{search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        {/* Strip browser extension injected attributes (e.g. McAfee, Bitwarden, LastPass fdprocessedid) before React hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window !== 'undefined' && window.MutationObserver) {
                  var observer = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === 'attributes' && m.attributeName === 'fdprocessedid') {
                        m.target.removeAttribute('fdprocessedid');
                      }
                    }
                  });
                  observer.observe(document.documentElement, {
                    attributes: true,
                    subtree: true,
                    attributeFilter: ['fdprocessedid']
                  });
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-sand-50/50 text-navy-800 antialiased flex flex-col font-sans selection:bg-brand-200 selection:text-brand-950 max-w-full overflow-x-hidden"
        suppressHydrationWarning
      >
        <Navbar />
        <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}

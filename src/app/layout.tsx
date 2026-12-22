import type { Metadata, Viewport } from "next";
import { Cormorant, Jost } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import JsonLd from "@/components/ui/JsonLd";
import { SITE_URL, company } from "@/data/company";

const display = Cormorant({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${company.name} | Premium Real Estate in Bengaluru`, template: `%s | ${company.name}` },
  description: company.description,
  alternates: { canonical: "/" },
  openGraph: { siteName: company.name, locale: "en_IN", type: "website", images: ["/brand/og.png"] },
};
export const viewport: Viewport = { themeColor: "#171818", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Only verified fields are published in schema; placeholders are omitted.
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: company.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.png`,
    description: company.description,
    areaServed: { "@type": "City", name: "Bengaluru" },
    address: { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.locality, addressRegion: company.address.region, postalCode: company.address.postalCode, addressCountry: "IN" },
    ...(company.phone.isPlaceholder ? {} : { telephone: company.phone.tel }),
    ...(company.email.isPlaceholder ? {} : { email: company.email.value }),
  };
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('ndr-theme');if(t!=='dark'&&t!=='light')t='light';document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <JsonLd data={schema} />
      </body>
    </html>
  );
}

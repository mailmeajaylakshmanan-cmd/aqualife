import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScrollEffects from "@/components/ScrollEffects";
import WhatsAppButton from "@/components/WhatsAppButton";
import { COMPANY, MANAGING_DIRECTOR, OFFICES } from "@/data/company";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://aqualifepharma.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Aqualife Pharmaceuticals | Elixir of Life | Trusted Pharma Company in South India",
    template: "%s | Aqualife Pharmaceuticals",
  },
  description:
    "Aqualife Pharmaceuticals, Bangalore: a trusted South Indian pharmaceutical company since 2002, offering WHO-GMP quality medicines across cardiology, gastro, urology and nutrition.",
  icons: {
    icon: "/assets/img/favicon.png",
  },
  openGraph: {
    type: "website",
    title:
      "Aqualife Pharmaceuticals | Elixir of Life | Trusted Pharma Company in South India",
    description:
      "Aqualife Pharmaceuticals, Bangalore: a trusted South Indian pharmaceutical company since 2002, offering WHO-GMP quality medicines across cardiology, gastro, urology and nutrition.",
    images: ["/assets/img/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#3d92ab",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalOrganization", "Organization"],
  name: COMPANY.name,
  url: siteUrl,
  logo: `${siteUrl}/assets/img/logo.png`,
  description: COMPANY.shortDescription,
  foundingDate: String(COMPANY.foundedYear),
  email: COMPANY.email,
  founder: {
    "@type": "Person",
    name: MANAGING_DIRECTOR.name,
    jobTitle: MANAGING_DIRECTOR.title,
  },
  address: OFFICES.map((office) => ({
    "@type": "PostalAddress",
    name: office.tabLabel,
    streetAddress: office.streetAddress,
    addressLocality: office.city,
    addressRegion: office.state,
    postalCode: office.postalCode,
    addressCountry: "IN",
  })),
  contactPoint: {
    "@type": "ContactPoint",
    email: COMPANY.email,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen flex flex-col bg-[#f3f8fb] text-[#0f2239] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
        <ScrollEffects />
      </body>
    </html>
  );
}

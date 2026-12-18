import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProductsClient from "@/components/ProductsClient";
import { CATEGORIES, PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Aqualife Pharmaceuticals' 19 WHO-GMP quality formulations across 7 therapy areas: cardiovascular, urology, gastroenterology, respiratory, pain, anti-infectives and nutrition.",
  robots: {
    index: false,
    follow: true,
  },
};

function ProductsFallback() {
  return (
    <div className="products" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="h-56 rounded-2xl border border-[#d5e6ee] bg-white/70 animate-pulse"
        />
      ))}
    </div>
  );
}

export default function ProductsPage() {
  const categoryCount = Object.keys(CATEGORIES).length;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        eyebrow="HCP & Trade Catalogue"
        title="Comprehensive"
        emphasis="pharma range."
        caption={`Explore ${PRODUCTS.length} quality-assured formulations across ${categoryCount} therapeutic areas—crafted for registered doctors, chemists, and trade distributors across South India.`}
        highlights={[
          "19 WHO-GMP Formulations",
          "Tablets, Capsules & Gel",
          "Downloadable Catalogue PDF",
        ]}
        primaryCta={{
          label: "Enquire for Distribution",
          href: "/contact?enquiry=Stockist+%2F+Distributor",
        }}
        image="/assets/img/featured-formulations.jpg"
        imageAlt="Aqualife Pharmaceuticals tablet, capsule, and topical gel formulations"
        badgeTag="Portfolio"
        badgeTitle="19+ Brands"
        badgeSubtitle="Across 7 therapy areas"
      />

      <section className="section">
        <div className="container">
          <Suspense fallback={<ProductsFallback />}>
            <ProductsClient />
          </Suspense>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Looking to stock our range?</h2>
              <p>
                Connect with our Bangalore or Trivandrum trade desk for
                stockist onboarding, regional availability, and distributor
                terms across South India.
              </p>
            </div>
            <Link
              href="/contact?enquiry=Stockist+%2F+Distributor"
              className="btn btn--white"
            >
              Enquire now
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

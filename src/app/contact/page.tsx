import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Aqualife Pharmaceuticals in Bangalore or Trivandrum for B2B distributor, franchise, product enquiries, or quality and regulatory support.",
};

function ContactFallback() {
  return (
    <section className="section" aria-busy="true" aria-label="Loading contact form">
      <div className="container">
        <div className="contact-grid">
          <div className="grid gap-4">
            <div className="h-44 rounded-2xl border border-[#d5e6ee] bg-white/70 animate-pulse" />
            <div className="h-44 rounded-2xl border border-[#d5e6ee] bg-white/70 animate-pulse" />
          </div>
          <div className="h-[520px] rounded-[24px] border border-[#d5e6ee] bg-white/70 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="B2B & HCP Desk"
        title="Connect with"
        emphasis="Aqualife."
        caption="Stockists, distributors, franchise partners, pharmacists, and doctors across South India can reach our Bangalore Head Office or Trivandrum Regional Office for product availability and trade enquiries."
        highlights={[
          "Bangalore Head Office",
          "Trivandrum Regional Office",
          "1-Business-Day Response",
        ]}
        primaryCta={{ label: "View Product Range", href: "/products" }}
        image="/assets/img/hero-contact.jpg"
        imageAlt="Aqualife Pharmaceuticals Bangalore and Trivandrum B2B and healthcare professional support desk"
        badgeTag="South India Network"
        badgeTitle="120+ Pros"
        badgeSubtitle="Mon–Sat, 9:30 AM – 6:00 PM"
      />

      <Suspense fallback={<ContactFallback />}>
        <ContactClient />
      </Suspense>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import {
  ArrowRight,
  Check,
  FileCheck2,
  FileDown,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import {
  PARTNERS,
  QUALITY_POLICY,
  QUALITY_STEPS,
  WHO_GMP_POINTS,
} from "@/data/company";

export const metadata: Metadata = {
  title: "Quality & Compliance",
  description:
    "Aqualife Pharmaceuticals quality policy, WHO-GMP certified manufacturing partner alliances, 4-step quality assurance workflow, and downloadable company quality profile.",
};

const FACILITY_GALLERY = [
  {
    src: "/assets/img/featured-quality.jpg",
    alt: "WHO-GMP pharmaceutical quality control and analytical testing laboratory",
    tag: "Analytical Quality Control",
    title: "Batch Release & Testing Standards",
    caption:
      "Every formulation batch undergoes in-process checks and analytical verification at audited partner laboratories prior to market release.",
  },
  {
    src: "/assets/img/featured-formulations.jpg",
    alt: "Pharmaceutical tablet, capsule, and blister packaging formulations",
    tag: "Validated Formulations",
    title: "Consistent Dosage & Packaging Integrity",
    caption:
      "Tablets, capsules, and topical gels produced under documented WHO-GMP controls with moisture-protected blister and strip packaging.",
  },
  {
    src: "/assets/img/featured-distribution.jpg",
    alt: "Controlled pharmaceutical warehousing and regional supply chain logistics",
    tag: "Controlled Supply Chain",
    title: "Regional Warehousing & Dispatch",
    caption:
      "Temperature-conscious storage and coordinated distribution across 6 South Indian states supported by 120+ field professionals.",
  },
] as const;

export default function QualityPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Quality & Compliance" },
        ]}
        eyebrow="Quality & Compliance"
        title="WHO-GMP"
        emphasis="certified standards."
        caption="Every Aqualife formulation is produced exclusively through audited WHO-GMP certified manufacturing partners in India, backed by a documented 4-stage batch verification workflow from sourcing to dispatch."
        highlights={[
          "5 WHO-GMP Partner Facilities",
          "4-Stage Quality Workflow",
          "Documented Batch Release",
        ]}
        primaryCta={{
          label: "Download Quality Profile",
          href: "/assets/docs/aqualife-quality-profile.pdf",
        }}
        secondaryCta={{
          label: "Partner With Us",
          href: "/contact?enquiry=Manufacturing+partner",
        }}
        image="/assets/img/featured-quality.jpg"
        imageAlt="WHO-GMP pharmaceutical quality control laboratory and batch verification"
        badgeTag="Compliance"
        badgeTitle="WHO-GMP"
        badgeSubtitle="5 Certified Partners"
      />

      {/* Quality Policy & Downloadable Profile */}
      <section className="section">
        <div className="container">
          <div className="glass rounded-3xl p-5 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
              <div className="reveal">
                <span className="eyebrow">Quality Policy</span>
                <h2>Committed to WHO-GMP standards across every batch</h2>
                <p className="lead">{QUALITY_POLICY}</p>

                <ul className="checklist mb-6">
                  {WHO_GMP_POINTS.map((point) => (
                    <li key={point}>
                      <Check aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/assets/docs/aqualife-quality-profile.pdf"
                    download
                    className="btn btn--primary"
                  >
                    <FileDown aria-hidden="true" />
                    Download Company &amp; Quality Profile (PDF)
                  </a>
                  <Link href="/products" className="btn btn--outline">
                    Browse product portfolio
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="visual-panel reveal reveal-d1 min-h-[320px]">
                <img
                  src="/assets/img/featured-quality.jpg"
                  alt="WHO-GMP pharmaceutical quality assurance laboratory"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.34,
                    zIndex: 0,
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, rgba(33,94,113,0.38) 0%, rgba(33,94,113,0.92) 78%)",
                    zIndex: 0,
                  }}
                />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <span className="eyebrow">Manufacturing Standard</span>
                  <div className="year">WHO-GMP</div>
                  <p>
                    Verified manufacturing alliances with documented sourcing,
                    in-process controls, and batch release assurance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates & Manufacturing Partners */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Certificates &amp; Manufacturing Partners</span>
            <h2>Verified WHO-GMP manufacturing alliances</h2>
            <p className="lead">
              The five organisations below represent our verified WHO-GMP
              certified manufacturing partner alliances in India. All
              formulations are manufactured under each partner&apos;s active
              WHO-GMP compliance and batch quality documentation.
            </p>
          </div>

          <div className="grid grid--3">
            {PARTNERS.map((partner) => (
              <article key={partner.num} className="partner">
                <span className="partner__num" aria-hidden="true">
                  {partner.num}
                </span>
                <div className="partner__mono" aria-hidden="true">
                  {partner.mono}
                </div>
                <div>
                  <h3>{partner.name}</h3>
                  <p className="mt-2 text-sm text-[#465b70]">
                    Verified WHO-GMP certified Indian manufacturing partner
                    alliance.
                  </p>
                </div>
                <span className="tag mt-auto">
                  <ShieldCheck aria-hidden="true" />
                  {partner.certification}
                </span>
              </article>
            ))}

            <Link
              href="/contact?enquiry=Manufacturing+partner"
              className="partner"
            >
              <span className="partner__num" aria-hidden="true">
                06
              </span>
              <div className="partner__mono" aria-hidden="true">
                <Handshake className="h-7 w-7" />
              </div>
              <div>
                <h3>Interested in partnering?</h3>
                <p className="mt-2 text-sm text-[#465b70]">
                  We welcome discussions with WHO-GMP certified Indian
                  manufacturers aligned with our quality benchmarks.
                </p>
              </div>
              <span className="tag mt-auto">
                <FileCheck2 aria-hidden="true" />
                Enquire as manufacturing partner
                <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4-Step Quality Process */}
      <section className="section">
        <div className="container">
          <div className="section-head text-center reveal">
            <span className="eyebrow">Quality Workflow</span>
            <h2>Our 4-step quality process</h2>
            <p className="lead">
              From qualified raw-material sourcing to controlled regional
              dispatch, quality oversight is embedded at every stage.
            </p>
          </div>

          <div className="steps">
            {QUALITY_STEPS.map((step, index) => (
              <div
                key={step.num}
                className={`step reveal${index > 0 ? ` reveal-d${index}` : ""}`}
              >
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility & Quality Gallery */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Facility &amp; Quality Gallery</span>
            <h2>Standards across testing, formulation &amp; supply</h2>
            <p className="lead">
              A closer look at the quality control, formulation integrity, and
              distribution discipline supporting healthcare providers across South
              India.
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 no-scrollbar">
            {FACILITY_GALLERY.map((item, idx) => (
              <figure
                key={item.src}
                className={`m-0 shrink-0 w-[84vw] max-w-[330px] md:w-auto md:max-w-none snap-start flex flex-col overflow-hidden rounded-2xl border border-[#d5e6ee] bg-white shadow-sm reveal${
                  idx > 0 ? ` reveal-d${idx}` : ""
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eaf4f8]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <figcaption className="flex flex-1 flex-col p-6">
                  <span className="mb-2 text-xs font-bold uppercase tracking-wider text-[#3d92ab]">
                    {item.tag}
                  </span>
                  <h3 className="mb-2 text-lg font-bold text-[#0f2239]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-[#465b70]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Request our company profile</h2>
              <p>
                Connect with our Bangalore or Trivandrum team for stockist
                onboarding, WHO-GMP quality documentation queries, and trade
                distribution across South India.
              </p>
            </div>
            <Link
              href="/contact?enquiry=Stockist+%2F+Distributor"
              className="btn btn--white"
            >
              Request our company profile
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  FlaskConical,
  Handshake,
  Layers,
  ShieldCheck,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import HomeDirectoryPreview from "@/components/HomeDirectoryPreview";
import ProductCard from "@/components/ProductCard";
import QuickFinder from "@/components/QuickFinder";
import {
  COMPANY,
  COMPANY_COMMITMENTS,
  MANAGING_DIRECTOR,
  SOUTH_INDIAN_STATES,
} from "@/data/company";
import {
  CATEGORIES,
  FEATURED_PRODUCTS,
  PRODUCTS,
  getCategoryCounts,
  type CategoryKey,
} from "@/data/products";

function TherapyIcon({ category }: { category: CategoryKey }) {
  switch (category) {
    case "cardio":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
          <path d="M3.5 12h4l2-3 3 6 2-3h6" />
        </svg>
      );
    case "gastro":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 2v5a3 3 0 0 0 3 3h2a5 5 0 0 1 5 5v0a7 7 0 0 1-7 7H9a5 5 0 0 1-5-5v-1a3 3 0 0 1 6 0" />
        </svg>
      );
    case "uro":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2v6M8 8h8l-1 7a3 3 0 0 1-6 0z" />
          <path d="M12 18v4" />
        </svg>
      );
    case "nutri":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" />
          <path d="M2 21c0-3 1.9-5.4 5.1-6" />
        </svg>
      );
    case "pain":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
        </svg>
      );
    case "resp":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v9M12 9l-3 3M12 9l3 3" />
          <path d="M8.5 7C5 7 3 13 3 17c0 2 1 3 3 3s3.5-1 3.5-3v-7M15.5 7C19 7 21 13 21 17c0 2-1 3-3 3s-3.5-1-3.5-3v-7" />
        </svg>
      );
    case "infect":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5 19 19M5 19l2.5-2.5M16.5 7.5 19 5" />
        </svg>
      );
  }
}

const THERAPY_ORDER: CategoryKey[] = [
  "cardio",
  "gastro",
  "uro",
  "nutri",
  "pain",
  "resp",
  "infect",
];

const CLINICAL_PILLARS = [
  {
    image: "/assets/img/featured-quality.jpg",
    alt: "WHO-GMP Pharmaceutical Quality Control Cleanroom",
    tag: "WHO-GMP Standard",
    title: "Strict Quality Assurance",
    description:
      "Batch-by-batch quality testing across certified WHO-GMP partner facilities before release.",
    href: "/quality",
    cta: "Our quality standards",
  },
  {
    image: "/assets/img/featured-formulations.jpg",
    alt: "Modern Pharmaceutical Formulations and Blister Packs",
    tag: "19+ Formulations",
    title: "Targeted Formulations",
    description:
      "Quality-tested tablets, capsules, and topical gels across seven core therapeutic segments.",
    href: "/products",
    cta: "Browse portfolio",
  },
  {
    image: "/assets/img/featured-distribution.jpg",
    alt: "South India Pharmaceutical Logistics & Pharmacy Supply",
    tag: "6 States Covered",
    title: "South India Reach",
    description:
      "Over 120 field professionals ensuring dependable availability for doctors, stockists, and pharmacies.",
    href: "/about",
    cta: "About our reach",
  },
] as const;

const DOSAGE_SHOWCASE = [
  {
    title: "Tablets",
    subtitle: "Cardio, Gastro & Pain tablets",
    image: "/assets/img/pack-tablet.jpg",
    alt: "Aqualife pharmaceutical tablet blister and bottle packs",
    href: "/products?form=tablet",
    cta: "View Tablets",
    tag: "Oral Solid",
  },
  {
    title: "Capsules",
    subtitle: "Urology & Probiotic capsules",
    image: "/assets/img/pack-capsule.jpg",
    alt: "Aqualife targeted capsule formulations in blister packs",
    href: "/products?form=capsule",
    cta: "View Capsules",
    tag: "Targeted Release",
  },
  {
    title: "Topical Gels",
    subtitle: "Targeted musculoskeletal care",
    image: "/assets/img/pack-gel.jpg",
    alt: "Aqualife Forpain topical analgesic gel tube",
    href: "/products?form=gel",
    cta: "View Topical Gels",
    tag: "Fast Relief",
  },
  {
    title: "Nutraceuticals",
    subtitle: "Bone, iron & daily nutrition",
    image: "/assets/img/pack-nutri.jpg",
    alt: "Aqualife nutraceutical bone health and iron supplement packs",
    href: "/products?cat=nutri",
    cta: "View Nutraceuticals",
    tag: "Daily Wellness",
  },
] as const;

export default function HomePage() {
  const counts = getCategoryCounts();
  const yearsOfTrust = new Date().getFullYear() - COMPANY.foundedYear;

  return (
    <>
      {/* Hero Section */}
      <section className="hero pb-16 sm:pb-20">
        <div className="container !pb-7">
          <div>
            <span className="eyebrow">
              Since {COMPANY.foundedYear} &middot; {COMPANY.headquartersCity}
            </span>
            <h1>
              {COMPANY.heroHeadline}
              <br />
              <em>{COMPANY.heroEmphasis}</em>
            </h1>
            <p>
              Aqualife Pharmaceuticals is a Bangalore-based pharmaceutical company
              founded in 2002, partnering with WHO-GMP certified manufacturers
              to supply reliable cardiovascular, gastroenterology, urology,
              respiratory, pain, and nutritional formulations to doctors,
              hospitals, pharmacies, and distributors across South India.
            </p>
            <div className="hero__actions">
              <Link href="/products" className="btn btn--primary">
                View Products
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="/contact?enquiry=Stockist+%2F+Distributor"
                className="btn btn--ghost"
              >
                Become a Distributor
              </Link>
            </div>
            <div className="hero__badges">
              <span className="badge">
                <Check strokeWidth={2.75} aria-hidden="true" />
                WHO-GMP partners
              </span>
              <span className="badge">
                <Check strokeWidth={2.75} aria-hidden="true" />
                {COMPANY.fieldProfessionalsCount}+ field professionals
              </span>
              <span className="badge">
                <Check strokeWidth={2.75} aria-hidden="true" />
                {COMPANY.southIndianStatesCount} South Indian states
              </span>
            </div>
          </div>

          <div className="hero__visual">
            <div className="relative h-full w-full rounded-[28px] overflow-hidden border border-white/90 shadow-[0_24px_60px_-20px_rgba(15,34,57,0.2)] bg-[#eaf4f8]">
              <img
                src="/assets/img/hero-pharma.jpg"
                alt="Senior clinical physician reviewing Aqualife pharmaceutical formulations"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#eaf4f8]/65 via-transparent to-transparent"
              />
            </div>

            <div className="hero__card hero__card--a">
              <div className="ico">
                <ShieldCheck aria-hidden="true" />
              </div>
              <div>
                <strong>WHO-GMP</strong>
                <small>Certified manufacturing</small>
              </div>
            </div>

            <div className="hero__card hero__card--b">
              <div className="ico">
                <FlaskConical aria-hidden="true" />
              </div>
              <div>
                <strong>{PRODUCTS.length}+</strong>
                <small>Formulations</small>
              </div>
            </div>
          </div>
        </div>

        {/* Frosted-Glass Quick Finder anchored across lower hero */}
        <div className="container !py-0 relative z-10">
          <div>
            <QuickFinder />
          </div>
        </div>

        <svg
          className="hero__wave"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 40c240 30 480 30 720 10s480-40 720-10v30H0z"
            fill="#f3f8fb"
          />
        </svg>
      </section>

      {/* Trust Strip */}
      <div className="container relative z-10 -mt-9 sm:-mt-11">
        <div className="stats !mt-0 reveal">
          <div className="stat">
            <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl border border-[#cbe6ef] bg-[#e3f2f6] text-[#3d92ab]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <strong>
              <span>Est.</span> {COMPANY.foundedYear}
            </strong>
            <small>Founded in {COMPANY.headquartersCity}</small>
          </div>
          <div className="stat">
            <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl border border-[#cbe6ef] bg-[#e3f2f6] text-[#3d92ab]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <strong>
              <span data-count={THERAPY_ORDER.length}>{THERAPY_ORDER.length}</span>
            </strong>
            <small>Therapy Areas</small>
          </div>
          <div className="stat">
            <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl border border-[#cbe6ef] bg-[#e3f2f6] text-[#3d92ab]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <strong>
              <span data-count={yearsOfTrust}>{yearsOfTrust}</span>+
            </strong>
            <small>Years of Trust</small>
          </div>
          <div className="stat">
            <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl border border-[#cbe6ef] bg-[#e3f2f6] text-[#3d92ab]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <strong>
              <span data-count={COMPANY.fieldProfessionalsCount}>
                {COMPANY.fieldProfessionalsCount}
              </span>
              +
            </strong>
            <small>Field Network</small>
          </div>
        </div>
      </div>

      {/* Who We Are Split */}
      <section className="section">
        <div className="container split">
          <div className="visual-panel reveal">
            <img
              src="/assets/img/featured-quality.jpg"
              alt="WHO-GMP pharmaceutical quality laboratory"
              className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
            />
            <svg className="bg" aria-hidden="true">
              <defs>
                <pattern
                  id="hex-home"
                  width="56"
                  height="48"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M14 0h28l14 24-14 24H14L0 24z"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.2"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hex-home)" />
            </svg>
            <span className="eyebrow">Established</span>
            <div className="year">{COMPANY.foundedYear}</div>
            <p>
              Two decades of building trust with doctors, pharmacists, and trade
              partners across South India.
            </p>
          </div>

          <div className="reveal reveal-d1">
            <span className="eyebrow">Who we are</span>
            <h2>A name healthcare professionals rely on</h2>
            <p className="lead">{COMPANY.storySummary}</p>
            <ul className="checklist">
              {COMPANY_COMMITMENTS.map((item) => (
                <li key={item}>
                  <Check strokeWidth={2.75} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn--blue">
              Read our story
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Comprehensive Range (4-Card Dosage Showcase) */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head text-center reveal">
            <span className="eyebrow">Comprehensive Range</span>
            <h2>Precision dosage formats across every core therapy</h2>
            <p>
              Explore quality-tested tablets, targeted capsules, topical gels,
              and nutritional supplements formulated with WHO-GMP certified
              partners.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {DOSAGE_SHOWCASE.map((item, idx) => (
              <Link
                key={item.title}
                href={item.href}
                className={`group flex flex-col rounded-[16px] sm:rounded-[20px] border border-[#d5e6ee] bg-white overflow-hidden shadow-[0_12px_32px_-16px_rgba(15,34,57,0.14)] hover:-translate-y-1.5 hover:border-[#3d92ab] hover:shadow-[0_22px_40px_-16px_rgba(33,94,113,0.24)] transition-all duration-300 reveal reveal-d${idx % 4}`}
              >
                <div className="relative h-28 sm:h-44 w-full overflow-hidden bg-[#eaf4f8] border-b border-[#d5e6ee]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f2239]/35 via-transparent to-[#0f2239]/10"
                  />
                  <span className="absolute top-2 left-2 sm:top-3 sm:left-3 inline-flex items-center rounded-full border border-white/85 bg-white/90 backdrop-blur-md px-2 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.06em] text-[#215e71] shadow-sm">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                  <h3 className="text-[0.98rem] sm:text-[1.12rem] font-extrabold text-[#0f2239] mb-1 group-hover:text-[#2d7990] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#465b70] mb-3 sm:mb-4 leading-snug">
                    {item.subtitle}
                  </p>
                  <div className="mt-auto pt-2.5 sm:pt-3 border-t border-dashed border-[#d5e6ee] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#e3f2f6] border border-[#cbe6ef] px-2.5 py-1 sm:px-3 text-[11px] sm:text-xs font-bold text-[#215e71] transition-colors group-hover:bg-[#3d92ab] group-hover:border-[#3d92ab] group-hover:text-white">
                      {item.cta}
                      <ArrowRight
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Therapy Areas */}
      <section className="section">
        <div className="container">
          <div className="section-head text-center reveal">
            <span className="eyebrow">Therapy areas</span>
            <h2>A growing portfolio across key specialities</h2>
            <p>
              From cardiovascular care to nutrition, our portfolio supports
              registered medical practitioners, hospitals, and pharmacies across
              South India.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {THERAPY_ORDER.map((key, idx) => {
              const cat = CATEGORIES[key];
              const n = counts[key];
              const delayClass = `reveal-d${idx % 4}`;
              return (
                <Link
                  key={key}
                  href={`/products?cat=${key}`}
                  className={`therapy reveal ${delayClass}`}
                >
                  <div className="icon-box">
                    <TherapyIcon category={key} />
                  </div>
                  <h3>{cat.name}</h3>
                  <small>{cat.subtitle}</small>
                  <small>
                    {n} product{n === 1 ? "" : "s"}
                  </small>
                  <span className="arrow">
                    View products <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              );
            })}

            <Link
              href="/products"
              className="therapy reveal"
              style={{
                background:
                  "linear-gradient(135deg, #215e71 0%, #3d92ab 60%, #5ab1c9 100%)",
                borderColor: "transparent",
                color: "#fff",
              }}
            >
              <div
                className="icon-box"
                style={{
                  background: "rgba(255,255,255,0.18)",
                  color: "#fff",
                }}
              >
                <FlaskConical aria-hidden="true" />
              </div>
              <h3 style={{ color: "#fff" }}>Full product list</h3>
              <small style={{ color: "#e3f2f6" }}>
                Browse and search the complete Aqualife range
              </small>
              <span className="arrow" style={{ color: "#fff" }}>
                See all <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products & Clinical Pillars */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head reveal flex justify-between items-end !max-w-none gap-5 flex-wrap">
            <div className="max-w-[620px]">
              <span className="eyebrow">Featured products</span>
              <h2>Established brands in our portfolio</h2>
            </div>
            <Link href="/products" className="btn btn--outline">
              All products
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="products">
            {FEATURED_PRODUCTS.map((product, index) => (
              <ProductCard
                key={product.name}
                product={product}
                index={index}
              />
            ))}
          </div>

          <div className="mt-10 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0 no-scrollbar">
            {CLINICAL_PILLARS.map((pillar, idx) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className={`group shrink-0 w-[82vw] max-w-[320px] md:w-auto md:max-w-none snap-start rounded-[20px] bg-white border border-[#d5e6ee] overflow-hidden shadow-[0_12px_34px_-14px_rgba(15,34,57,0.12)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-16px_rgba(33,94,113,0.22)] transition-all duration-300 reveal reveal-d${idx}`}
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#eaf4f8]">
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/85 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#2d7990] border border-white">
                    {pillar.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0f2239] mb-1.5 group-hover:text-[#2d7990] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#465b70] mb-4">
                    {pillar.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3d92ab] group-hover:text-[#2d7990]">
                    {pillar.cta}
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Product Directory Preview */}
      <section className="section" id="product-directory">
        <div className="container">
          <div className="section-head reveal flex justify-between items-end !max-w-none gap-5 flex-wrap !mb-7">
            <div className="max-w-[660px]">
              <span className="eyebrow">Product Directory</span>
              <h2>{PRODUCTS.length} Formulations Across 4 Core Groups</h2>
              <p className="mb-0">
                Browse our 4 product groups below, and open the Products page
                for full composition, dosage form, pack presentation, and PDF
                catalogue.
              </p>
            </div>
            <Link href="/products" className="btn btn--outline">
              Open interactive catalogue
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <HomeDirectoryPreview />
        </div>
      </section>

      {/* Why Aqualife */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head text-center reveal !mb-8">
            <span className="eyebrow">Why Aqualife</span>
            <h2>Built for healthcare &amp; trade reliability</h2>
          </div>

          <div className="grid grid--4">
            <div className="card reveal">
              <div className="icon-box">
                <ShieldCheck aria-hidden="true" />
              </div>
              <h3>WHO-GMP quality</h3>
              <p>
                Every formulation is manufactured in WHO-GMP certified partner
                facilities under documented quality controls.
              </p>
            </div>

            <div className="card card--pink reveal reveal-d1">
              <div className="icon-box">
                <Wallet aria-hidden="true" />
              </div>
              <h3>Affordable therapies</h3>
              <p>
                Patient-centric formulations priced accessibly across core
                therapeutic segments.
              </p>
            </div>

            <div className="card reveal reveal-d2">
              <div className="icon-box">
                <Truck aria-hidden="true" />
              </div>
              <h3>Reliable South India supply</h3>
              <p>
                Over {COMPANY.fieldProfessionalsCount} field professionals
                ensuring dependable availability across{" "}
                {COMPANY.southIndianStatesCount} South Indian states.
              </p>
            </div>

            <div className="card card--pink reveal reveal-d3">
              <div className="icon-box">
                <Handshake aria-hidden="true" />
              </div>
              <h3>Strong manufacturer alliances</h3>
              <p>
                Long-standing partnerships with audited, reputed Indian
                pharmaceutical manufacturers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* South India Reach & MD Quote */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Our reach</span>
            <h2>Present across all of South India</h2>
            <p className="lead">{COMPANY.reachSummary}</p>
            <ul className="regions">
              {SOUTH_INDIAN_STATES.map((state) => (
                <li key={state}>{state}</li>
              ))}
            </ul>
          </div>

          <div className="quote reveal reveal-d1">
            <span className="mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
              </svg>
            </span>
            <blockquote>{MANAGING_DIRECTOR.quote}</blockquote>
            <div className="who">
              <div className="avatar">{MANAGING_DIRECTOR.initials}</div>
              <div>
                <strong>{MANAGING_DIRECTOR.name}</strong>
                <small>{MANAGING_DIRECTOR.title}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner CTA Band */}
      <section className="section section--soft !py-12 sm:!py-14">
        <div className="container">
          <div className="cta reveal">
            <div>
              <h2>{COMPANY.ctaTitle}</h2>
              <p>{COMPANY.ctaDescription}</p>
            </div>
            <Link
              href="/contact?enquiry=Stockist+%2F+Distributor"
              className="btn btn--white"
            >
              Become a Distributor
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

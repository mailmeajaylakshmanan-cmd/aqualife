import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  Eye,
  FlaskConical,
  Handshake,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
  Truck,
  Users,
} from "lucide-react";
import {
  COMPANY,
  COMPANY_VALUES,
  MANAGING_DIRECTOR,
  MILESTONES,
  OFFICES,
  SOUTH_INDIAN_STATES,
} from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aqualife Pharmaceuticals: established in Bangalore in 2002, led by Managing Director Mr. Anil Kesavan, with 120+ field professionals across South India.",
};

const VALUE_ICONS = [ShieldCheck, Compass, HeartHandshake] as const;

export default function AboutPage() {
  const headOffice = OFFICES[0];
  const regionalOffice = OFFICES[1];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About Aqualife · Est. 2002"
        title="Two decades of"
        emphasis="quality & trust."
        caption={`Founded in ${COMPANY.headquartersCity} in ${COMPANY.foundedYear} under Managing Director ${MANAGING_DIRECTOR.name}, Aqualife delivers safe, effective formulations backed by ${COMPANY.fieldProfessionalsCount}+ field professionals serving doctors and healthcare institutions across South India.`}
        highlights={[
          "Bangalore HQ & Trivandrum Office",
          "6 South Indian States",
          "Ethical B2B Healthcare Focus",
        ]}
        primaryCta={{ label: "Explore Our Products", href: "/products" }}
        secondaryCta={{ label: "Quality & Compliance", href: "/quality" }}
        image="/assets/img/hero-about.jpg"
        imageAlt="Aqualife Pharmaceuticals leadership, clinical heritage, and South India healthcare operations"
        badgeTag="Leadership"
        badgeTitle="Since 2002"
        badgeSubtitle="Trusted across South India"
      />

      {/* Story Split */}
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Our story</span>
            <h2>Built on quality, innovation and ethics</h2>
            <p className="lead">{COMPANY.storySummary}</p>
            <p className="mb-6">{COMPANY.storyExtended}</p>
            <Link href="/quality" className="btn btn--outline">
              Explore our quality standards
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col gap-4 reveal reveal-d1">
            <div className="relative h-56 w-full rounded-[22px] overflow-hidden border border-[#d5e6ee] bg-[#eaf4f8] shadow-[0_18px_42px_-18px_rgba(15,34,57,0.18)]">
              <img
                src="/assets/img/featured-quality.jpg"
                alt="WHO-GMP pharmaceutical quality laboratory and batch verification"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0f2239]/55 via-[#3d92ab]/15 to-transparent"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#215e71] border border-white shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#3d92ab]" aria-hidden="true" />
                  WHO-GMP Audited Standards
                </span>
                <span className="inline-flex items-center rounded-full bg-[#0f2239]/75 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/20">
                  Bangalore HQ
                </span>
              </div>
            </div>

            <div className="visual-panel !min-h-[210px] !p-7">
              <svg className="bg" aria-hidden="true">
                <defs>
                  <pattern
                    id="hex-about"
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
                <rect width="100%" height="100%" fill="url(#hex-about)" />
              </svg>
              <span className="eyebrow">
                Founded in {COMPANY.headquartersCity}
              </span>
              <div className="year">{COMPANY.foundedYear}</div>
              <p>From Bangalore to every South Indian state.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head text-center reveal">
            <span className="eyebrow">Purpose &amp; Principles</span>
            <h2>Mission, vision &amp; core values</h2>
          </div>

          <div className="grid grid--2 mb-8">
            <div className="card reveal" style={{ padding: 40 }}>
              <div className="icon-box">
                <Target aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: "1.45rem" }}>Our Mission</h3>
              <p style={{ fontSize: "1.02rem" }}>{COMPANY.mission}</p>
            </div>

            <div
              className="card card--pink reveal reveal-d1"
              style={{ padding: 40 }}
            >
              <div className="icon-box">
                <Eye aria-hidden="true" />
              </div>
              <h3 style={{ fontSize: "1.45rem" }}>Our Vision &amp; Focus</h3>
              <p style={{ fontSize: "1.02rem" }}>{COMPANY.whatWeDo}</p>
            </div>
          </div>

          <div className="grid grid--3">
            {COMPANY_VALUES.map((value, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={value.title}
                  className={`card reveal${idx > 0 ? ` reveal-d${idx}` : ""}`}
                >
                  <div className="icon-box">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Milestones Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-head text-center reveal">
            <span className="eyebrow">Our Journey</span>
            <h2>Key milestones since {COMPANY.foundedYear}</h2>
            <p className="lead">
              Steady growth anchored in WHO-GMP manufacturing standards and
              regional distribution reliability.
            </p>
          </div>

          <div className="grid grid--4">
            {MILESTONES.map((milestone, idx) => (
              <article
                key={milestone.year}
                className={`relative rounded-[18px] bg-white border border-[#d5e6ee] p-7 shadow-[0_12px_34px_-14px_rgba(15,34,57,0.1)] reveal${
                  idx > 0 ? ` reveal-d${idx % 4}` : ""
                }`}
              >
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#e3f2f6] text-[#2d7990] font-extrabold text-xs tracking-wider uppercase mb-4">
                  {milestone.year}
                </span>
                <h3 className="text-[1.1rem] mb-2">{milestone.title}</h3>
                <p className="text-[0.94rem] mb-0">{milestone.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section section--soft">
        <div className="container">
          <div className="quote reveal max-w-[900px] mx-auto">
            <span className="mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
              </svg>
            </span>
            <span className="eyebrow">Leadership &amp; Commitment</span>
            <blockquote>{MANAGING_DIRECTOR.visionQuote}</blockquote>
            <p className="mt-4 mb-0 text-[0.98rem] text-[#465b70]">
              &ldquo;{MANAGING_DIRECTOR.quote}&rdquo;
            </p>
            <div className="who">
              <div className="avatar">{MANAGING_DIRECTOR.initials}</div>
              <div>
                <strong>{MANAGING_DIRECTOR.name}</strong>
                <small>{MANAGING_DIRECTOR.fullTitle}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="section">
        <div className="container">
          <div className="section-head text-center reveal">
            <span className="eyebrow">Our strengths</span>
            <h2>What sets us apart</h2>
          </div>

          <div className="grid grid--4">
            <div className="card reveal">
              <div className="icon-box">
                <Users aria-hidden="true" />
              </div>
              <h3>Experienced team</h3>
              <p>
                Experienced, highly professional people at every level of the
                organisation.
              </p>
            </div>

            <div className="card card--pink reveal reveal-d1">
              <div className="icon-box">
                <ShieldCheck aria-hidden="true" />
              </div>
              <h3>WHO-GMP facilities</h3>
              <p>
                Manufacturing that complies with WHO-GMP standards for
                consistent quality.
              </p>
            </div>

            <div className="card reveal reveal-d2">
              <div className="icon-box">
                <FlaskConical aria-hidden="true" />
              </div>
              <h3>Rich portfolio</h3>
              <p>
                A continuously growing product range covering key therapy areas.
              </p>
            </div>

            <div className="card card--pink reveal reveal-d3">
              <div className="icon-box">
                <Handshake aria-hidden="true" />
              </div>
              <h3>Reputed partners</h3>
              <p>
                Strong alliances with certified, reputed manufacturing partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reach & Offices */}
      <section className="section section--soft">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Our reach</span>
            <h2>
              {COMPANY.fieldProfessionalsCount}+ professionals in the field
            </h2>
            <p className="lead">{COMPANY.reachExtended}</p>
            <ul className="regions">
              {SOUTH_INDIAN_STATES.map((state) => (
                <li key={state}>{state}</li>
              ))}
            </ul>

            <div className="relative mt-6 h-52 sm:h-56 w-full rounded-[22px] overflow-hidden border border-[#d5e6ee] bg-[#eaf4f8] shadow-[0_18px_42px_-18px_rgba(15,34,57,0.18)]">
              <img
                src="/assets/img/featured-distribution.jpg"
                alt="Aqualife South India pharmaceutical distribution and pharmacy supply network"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0f2239]/55 via-[#3d92ab]/15 to-transparent"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#215e71] border border-white shadow-sm">
                  <Truck className="h-3.5 w-3.5 text-[#3d92ab]" aria-hidden="true" />
                  South India Distribution Network
                </span>
                <span className="inline-flex items-center rounded-full bg-[#0f2239]/75 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/20">
                  {COMPANY.southIndianStatesCount} States Covered
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid--2 reveal reveal-d1">
            <div className="card">
              <div className="icon-box">
                <Building2 aria-hidden="true" />
              </div>
              <h3>{headOffice.label}</h3>
              <p>
                {headOffice.city}, {headOffice.state}
              </p>
            </div>

            <div className="card card--pink">
              <div className="icon-box">
                <MapPin aria-hidden="true" />
              </div>
              <h3>Regional Office</h3>
              <p>
                {regionalOffice.city}, {regionalOffice.state}
              </p>
            </div>

            <div className="card card--pink">
              <div className="icon-box">
                <Truck aria-hidden="true" />
              </div>
              <h3>Prompt supply</h3>
              <p>Reliable distribution network</p>
            </div>

            <div className="card">
              <div className="icon-box">
                <Award aria-hidden="true" />
              </div>
              <h3>Ethical practice</h3>
              <p>Trusted by professionals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner CTA Band */}
      <section className="section">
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

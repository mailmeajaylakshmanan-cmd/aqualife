import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Lock, Mail, ShieldCheck, UserCheck } from "lucide-react";
import { BUSINESS_HOURS, COMPANY, OFFICES } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Plain-language Privacy Policy for Aqualife Pharmaceuticals aligned with India's Digital Personal Data Protection Act, 2023 (DPDP Act).",
};

export default function PrivacyPage() {
  const headOffice = OFFICES[0];
  const regionalOffice = OFFICES[1];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Privacy Policy</li>
          </ol>
          <span className="eyebrow">DPDP Act, 2023 Compliance</span>
          <h1>Privacy Policy</h1>
          <p>
            How {COMPANY.name} collects, uses, stores, and protects business and
            professional contact information in alignment with India&apos;s
            Digital Personal Data Protection Act, 2023.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-[920px]">
          <div className="grid gap-6">
            <article className="bg-white border border-[#d5e6ee] rounded-[20px] p-7 sm:p-9 shadow-[0_12px_34px_-14px_rgba(15,34,57,0.08)]">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#e3f2f6] text-[#3d92ab] grid place-items-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="m-0 text-[1.35rem]">1. Who We Are</h2>
              </div>
              <p>
                {COMPANY.name} (&ldquo;Aqualife&rdquo;, &ldquo;we&rdquo;,
                &ldquo;us&rdquo;) acts as the Data Fiduciary for personal data
                submitted through this website. Established in{" "}
                {COMPANY.foundedYear} in Bangalore, we serve healthcare
                professionals, pharmacists, stockists, and manufacturing
                partners across South India.
              </p>
              <p className="mb-0 text-sm text-[#465b70]">
                <strong>Registered Head Office:</strong>{" "}
                {headOffice.addressLines.slice(1).join(", ")}
                <br />
                <strong>Kerala Regional Office:</strong>{" "}
                {regionalOffice.addressLines.slice(1).join(", ")}
              </p>
            </article>

            <article className="bg-white border border-[#d5e6ee] rounded-[20px] p-7 sm:p-9 shadow-[0_12px_34px_-14px_rgba(15,34,57,0.08)]">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#e3f2f6] text-[#3d92ab] grid place-items-center shrink-0">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="m-0 text-[1.35rem]">
                  2. Data Collected in B2B &amp; Professional Enquiries
                </h2>
              </div>
              <p>
                When you submit an enquiry through our Contact page or write to
                our official email address, we collect only the details you
                voluntarily provide:
              </p>
              <ul className="checklist mb-2">
                <li>
                  <Check aria-hidden="true" />
                  <span>Full Name and professional or trade role</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>Email address and optional phone number</span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>
                    Enquiry category (such as Stockist / Distributor, Franchise
                    Partner, Healthcare Professional, Pharmacist, Manufacturing
                    partner, or General Enquiry)
                  </span>
                </li>
                <li>
                  <Check aria-hidden="true" />
                  <span>
                    Message details, city/state, or product portfolio queries
                    you choose to share
                  </span>
                </li>
              </ul>
              <p className="mb-0">
                This website is intended for healthcare professionals and B2B
                trade partners. Please do not submit patient medical records,
                prescriptions, or sensitive personal health information through
                the contact form.
              </p>
            </article>

            <article className="bg-white border border-[#d5e6ee] rounded-[20px] p-7 sm:p-9 shadow-[0_12px_34px_-14px_rgba(15,34,57,0.08)]">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#e3f2f6] text-[#3d92ab] grid place-items-center shrink-0">
                  <Lock className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="m-0 text-[1.35rem]">
                  3. Purpose Limitation, Retention &amp; No Third-Party Sale
                </h2>
              </div>
              <p>
                <strong>Purpose limitation:</strong> Your details are used
                strictly to review and respond to your trade, medical
                information, or partnership enquiry, coordinate regional
                distribution, and maintain business communication requested by
                you.
              </p>
              <p>
                <strong>No third-party sale:</strong> {COMPANY.name} does{" "}
                <strong>not</strong> sell, rent, or trade your personal data
                to third-party marketers, data brokers, or unrelated entities.
                Information may be shared internally with our authorised regional
                field or quality teams solely to address your enquiry, or where
                disclosure is required under applicable Indian law.
              </p>
              <p className="mb-0">
                <strong>Retention:</strong> We retain enquiry records only for
                as long as needed to fulfil the purpose for which they were
                collected, follow up on active business correspondence, or meet
                statutory record-keeping obligations, after which they are
                securely deleted or anonymised.
              </p>
            </article>

            <article className="bg-white border border-[#d5e6ee] rounded-[20px] p-7 sm:p-9 shadow-[0_12px_34px_-14px_rgba(15,34,57,0.08)]">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#e3f2f6] text-[#3d92ab] grid place-items-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2 className="m-0 text-[1.35rem]">
                  4. Your Rights &amp; Contact for Data Requests
                </h2>
              </div>
              <p>
                Under India&apos;s Digital Personal Data Protection Act, 2023,
                you have the right to request access to a summary of the
                personal data you submitted, request correction or updating of
                inaccurate details, withdraw consent for future communication,
                or request erasure of your enquiry data (subject to legal
                retention requirements).
              </p>
              <p>
                To exercise any of these rights or raise a privacy grievance,
                please write to us at{" "}
                <a
                  href={`mailto:${COMPANY.email}?subject=DPDP%20Data%20Request`}
                  className="font-bold underline underline-offset-2"
                >
                  {COMPANY.email}
                </a>{" "}
                during business hours ({BUSINESS_HOURS}). We will acknowledge
                and address valid requests promptly.
              </p>
              <div className="mt-5">
                <Link href="/contact" className="btn btn--primary">
                  Go to Contact Page
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

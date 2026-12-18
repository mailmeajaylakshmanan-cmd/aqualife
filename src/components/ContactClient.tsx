"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  BUSINESS_HOURS,
  COMPANY,
  ENQUIRY_OPTIONS,
  NAMED_CONTACTS,
  OFFICES,
  type OfficeLocation,
} from "@/data/company";

type TextFieldName =
  | "name"
  | "company"
  | "phone"
  | "email"
  | "enquiry"
  | "message";
type FieldName = TextFieldName | "consent";

interface FormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  enquiry: string;
  message: string;
  consent: boolean;
  website: string;
}

type FormErrors = Partial<Record<FieldName, string>>;
type TouchedFields = Partial<Record<FieldName, boolean>>;

interface AlertState {
  type: "ok" | "err";
  message: string;
}

const ALL_FIELDS: FieldName[] = [
  "name",
  "company",
  "phone",
  "email",
  "enquiry",
  "message",
  "consent",
];

const INITIAL_VALUES: FormValues = {
  name: "",
  company: "",
  phone: "",
  email: "",
  enquiry: "",
  message: "",
  consent: false,
  website: "",
};

const PHONE_REGEX = /^[+\d][\d\s-]{7,14}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const WHATSAPP_DEFAULT_TEXT =
  "Hello Aqualife Pharmaceuticals, I would like to enquire about stockist / distribution or product availability.";

function resolveEnquiryParam(raw: string | null): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  return (ENQUIRY_OPTIONS as readonly string[]).includes(trimmed) ? trimmed : "";
}

function resolveProductMessage(raw: string | null): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  return trimmed ? `Product enquiry: ${trimmed}` : "";
}

function validateField(field: FieldName, values: FormValues): string {
  if (field === "consent") {
    return values.consent
      ? ""
      : "Please consent to our Privacy Policy so we can process your enquiry.";
  }

  const val = values[field].trim();
  switch (field) {
    case "name":
      if (val.length < 2) {
        return "Please enter your full name (at least 2 characters).";
      }
      return "";
    case "company":
      if (val.length > 160) {
        return "Company / firm name must be 160 characters or fewer.";
      }
      return "";
    case "phone":
      if (val.length > 0 && !PHONE_REGEX.test(val)) {
        return "Please enter a valid phone number.";
      }
      return "";
    case "email":
      if (!val || !EMAIL_REGEX.test(val)) {
        return "Please enter a valid email address.";
      }
      return "";
    case "enquiry":
      if (!val || !(ENQUIRY_OPTIONS as readonly string[]).includes(val)) {
        return "Please select an enquiry type.";
      }
      return "";
    case "message":
      if (val.length < 10) {
        return "Please enter a message (at least 10 characters).";
      }
      return "";
  }
}

function validateAll(values: FormValues): FormErrors {
  const nextErrors: FormErrors = {};
  for (const field of ALL_FIELDS) {
    const err = validateField(field, values);
    if (err) nextErrors[field] = err;
  }
  return nextErrors;
}

export default function ContactClient() {
  const searchParams = useSearchParams();
  const enquiryParam = resolveEnquiryParam(searchParams.get("enquiry"));
  const productParam = resolveProductMessage(searchParams.get("product"));

  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    enquiry: enquiryParam,
    message: productParam,
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<TouchedFields>({});
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState<AlertState | null>(null);
  const [activeOfficeId, setActiveOfficeId] = useState<OfficeLocation["id"]>(
    OFFICES[0].id
  );

  const hasEditedEnquiryRef = useRef(false);
  const hasEditedMessageRef = useRef(false);
  const formCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setValues((prev) => {
      let nextEnquiry = prev.enquiry;
      let nextMessage = prev.message;

      if (enquiryParam && !hasEditedEnquiryRef.current) {
        nextEnquiry = enquiryParam;
      }
      if (productParam && !hasEditedMessageRef.current) {
        nextMessage = productParam;
      }

      if (nextEnquiry === prev.enquiry && nextMessage === prev.message) {
        return prev;
      }
      return {
        ...prev,
        enquiry: nextEnquiry,
        message: nextMessage,
      };
    });
  }, [enquiryParam, productParam]);

  const activeOffice =
    OFFICES.find((office) => office.id === activeOfficeId) ?? OFFICES[0];

  const whatsappDigits = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
  ).replace(/\D/g, "");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === "enquiry") {
      hasEditedEnquiryRef.current = true;
    } else if (name === "message") {
      hasEditedMessageRef.current = true;
    }

    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (name !== "website") {
      const field = name as FieldName;
      if (touched[field]) {
        const msg = validateField(field, nextValues);
        setErrors((prev) => ({ ...prev, [field]: msg || undefined }));
      }
    }
  };

  const handleConsentChange = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    const nextValues = { ...values, consent: checked };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, consent: true }));
    const msg = validateField("consent", nextValues);
    setErrors((prev) => ({ ...prev, consent: msg || undefined }));
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const msg = validateField(field, values);
    setErrors((prev) => ({ ...prev, [field]: msg || undefined }));
  };

  const handleQuickTradeEnquiry = () => {
    setValues((prev) => ({
      ...prev,
      enquiry: prev.enquiry || "Stockist / Distributor",
    }));
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      document.getElementById("contact-name")?.focus();
    }, 300);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAlert(null);

    const allTouched: TouchedFields = {
      name: true,
      company: true,
      phone: true,
      email: true,
      enquiry: true,
      message: true,
      consent: true,
    };
    setTouched(allTouched);

    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const firstInvalid = ALL_FIELDS.find((field) => Boolean(nextErrors[field]));

    if (firstInvalid) {
      const el = document.getElementById(`contact-${firstInvalid}`);
      el?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          company: values.company,
          phone: values.phone,
          email: values.email,
          enquiry: values.enquiry,
          message: values.message,
          consent: values.consent,
          website: values.website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) {
          setErrors((prev) => ({ ...prev, ...data.errors }));
        }
        setAlert({
          type: "err",
          message:
            data.message ||
            "Unable to send your enquiry right now. Please try again.",
        });
        return;
      }

      setAlert({
        type: "ok",
        message:
          data.message ||
          `Thank you for contacting ${COMPANY.name}. ${COMPANY.responseSla}`,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
      hasEditedEnquiryRef.current = false;
      hasEditedMessageRef.current = false;
    } catch {
      setAlert({
        type: "err",
        message:
          "Network error while sending your enquiry. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const showError = (field: FieldName) =>
    Boolean(touched[field] && errors[field]);

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Left column: Office, Email & Named Desk cards */}
            <div className="reveal in">
              <div className="section-head" style={{ marginBottom: "28px" }}>
                <span className="eyebrow">Offices &amp; Direct Contact</span>
                <h2>Reach us directly</h2>
                <p>
                  Connect with our head office in Bangalore, our regional office
                  in Trivandrum, or reach a dedicated desk directly.
                </p>
              </div>

              {OFFICES.map((office) => (
                <div key={office.id} className="office">
                  <div className="icon-box">
                    <MapPin aria-hidden="true" />
                  </div>
                  <div>
                    <span className="label">{office.label}</span>
                    <h3>{office.tabLabel}</h3>
                    <address>
                      {office.addressLines.map((line, idx) => (
                        <span key={line}>
                          {line}
                          {idx < office.addressLines.length - 1 && <br />}
                        </span>
                      ))}
                    </address>
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      Open in Google Maps
                      <ExternalLink aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}

              <div className="office">
                <div className="icon-box">
                  <Mail aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="label">Email &amp; Business Hours</span>
                  <h3>{COMPANY.email}</h3>
                  <address>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0f2239]">
                      <Clock className="w-4 h-4 text-[#3d92ab]" aria-hidden="true" />
                      {BUSINESS_HOURS}
                    </span>
                    <br />
                    {COMPANY.responseSla}
                  </address>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a href={`mailto:${COMPANY.email}`} className="link mt-0">
                      Send an email
                      <ArrowRight aria-hidden="true" />
                    </a>
                    {whatsappDigits.length > 0 ? (
                      <a
                        href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                          WHATSAPP_DEFAULT_TEXT
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline px-4 py-2 text-[0.84rem]"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        WhatsApp / Trade Enquiry
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={handleQuickTradeEnquiry}
                        className="btn btn--outline px-4 py-2 text-[0.84rem]"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        WhatsApp / Trade Enquiry
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <span className="eyebrow">Named Contact Desks</span>
                {NAMED_CONTACTS.map((contact, idx) => {
                  const DeskIcon = idx === 0 ? Briefcase : ShieldCheck;
                  return (
                    <div key={contact.desk} className="office">
                      <div className="icon-box">
                        <DeskIcon aria-hidden="true" />
                      </div>
                      <div>
                        <span className="label">{contact.role}</span>
                        <h3>{contact.desk}</h3>
                        <p className="text-[0.92rem] text-[#465b70] mt-1.5 mb-0">
                          {contact.description}
                        </p>
                        <a
                          href={`mailto:${contact.email}?subject=${encodeURIComponent(
                            contact.desk
                          )}`}
                          className="link"
                        >
                          {contact.email}
                          <ArrowRight aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right column: Enquiry form */}
            <div
              id="enquiry-form"
              ref={formCardRef}
              className="form-card reveal in reveal-d1"
            >
              <span className="eyebrow">B2B &amp; Professional Enquiry</span>
              <h2>Send us a message</h2>
              <p style={{ marginBottom: "24px" }}>
                Share your distributor, franchise, clinic, or product portfolio
                enquiry and our team will respond within one business day.
              </p>

              <div
                className={`alert ${
                  alert?.type === "ok" ? "alert--ok" : "alert--err"
                }${alert ? " show" : ""}`}
                role="status"
                aria-live="polite"
              >
                {alert?.message}
              </div>

              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={values.website}
                  onChange={handleChange}
                  className="hp"
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                />

                <div className="form-row">
                  <div
                    className={`field${showError("name") ? " has-error" : ""}`}
                  >
                    <label htmlFor="contact-name">
                      Full Name{" "}
                      <span className="req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Dr. / Mr. / Ms. Your Name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur("name")}
                      aria-invalid={showError("name")}
                      aria-describedby={
                        showError("name") ? "contact-name-err" : undefined
                      }
                      required
                    />
                    <span id="contact-name-err" className="err">
                      {errors.name}
                    </span>
                  </div>

                  <div
                    className={`field${
                      showError("company") ? " has-error" : ""
                    }`}
                  >
                    <label htmlFor="contact-company">
                      Company / Clinic / Firm{" "}
                      <span className="font-normal text-[#6c8094]">
                        (recommended)
                      </span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Pharmacy, Clinic, or Distribution Firm"
                      value={values.company}
                      onChange={handleChange}
                      onBlur={() => handleBlur("company")}
                      aria-invalid={showError("company")}
                      aria-describedby={
                        showError("company") ? "contact-company-err" : undefined
                      }
                    />
                    <span id="contact-company-err" className="err">
                      {errors.company}
                    </span>
                  </div>
                </div>

                <div className="form-row">
                  <div
                    className={`field${showError("phone") ? " has-error" : ""}`}
                  >
                    <label htmlFor="contact-phone">Phone (optional)</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur("phone")}
                      aria-invalid={showError("phone")}
                      aria-describedby={
                        showError("phone") ? "contact-phone-err" : undefined
                      }
                    />
                    <span id="contact-phone-err" className="err">
                      {errors.phone}
                    </span>
                  </div>

                  <div
                    className={`field${showError("email") ? " has-error" : ""}`}
                  >
                    <label htmlFor="contact-email">
                      Email Address{" "}
                      <span className="req" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur("email")}
                      aria-invalid={showError("email")}
                      aria-describedby={
                        showError("email") ? "contact-email-err" : undefined
                      }
                      required
                    />
                    <span id="contact-email-err" className="err">
                      {errors.email}
                    </span>
                  </div>
                </div>

                <div
                  className={`field${showError("enquiry") ? " has-error" : ""}`}
                >
                  <label htmlFor="contact-enquiry">
                    Enquiry Type{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    id="contact-enquiry"
                    name="enquiry"
                    value={values.enquiry}
                    onChange={handleChange}
                    onBlur={() => handleBlur("enquiry")}
                    aria-invalid={showError("enquiry")}
                    aria-describedby={
                      showError("enquiry") ? "contact-enquiry-err" : undefined
                    }
                    required
                  >
                    <option value="">Select enquiry type…</option>
                    {ENQUIRY_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <span id="contact-enquiry-err" className="err">
                    {errors.enquiry}
                  </span>
                </div>

                <div
                  className={`field${showError("message") ? " has-error" : ""}`}
                >
                  <label htmlFor="contact-message">
                    Message{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your territory, city/state, or products of interest…"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur("message")}
                    aria-invalid={showError("message")}
                    aria-describedby={
                      showError("message") ? "contact-message-err" : undefined
                    }
                    required
                  />
                  <span id="contact-message-err" className="err">
                    {errors.message}
                  </span>
                </div>

                {/* DPDP Act Privacy Policy Consent */}
                <div className="mb-[18px]">
                  <div className="consent-row py-1" style={{ margin: 0 }}>
                    <input
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={handleConsentChange}
                      onBlur={() => handleBlur("consent")}
                      aria-invalid={showError("consent")}
                      aria-describedby={
                        showError("consent") ? "contact-consent-err" : undefined
                      }
                      required
                    />
                    <label htmlFor="contact-consent">
                      I consent to Aqualife Pharmaceuticals processing these
                      details to respond to my enquiry in accordance with the{" "}
                      <Link href="/privacy">Privacy Policy</Link>.{" "}
                      <span
                        className="text-[#3d92ab] font-bold"
                        aria-hidden="true"
                      >
                        *
                      </span>
                    </label>
                  </div>
                  {showError("consent") && (
                    <span
                      id="contact-consent-err"
                      role="alert"
                      className="block text-[#c93b4b] text-[0.8rem] font-semibold mt-1.5"
                    >
                      {errors.consent}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn--primary w-full sm:w-auto min-h-[48px]"
                  disabled={submitting}
                >
                  {submitting ? "Sending…" : "Send Enquiry"}
                  <Send aria-hidden="true" />
                </button>

                <p className="form-note">{COMPANY.responseSla}</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations Map */}
      <section className="section section--soft">
        <div className="container">
          <div className="section-head" style={{ marginBottom: "28px" }}>
            <span className="eyebrow">Our Locations</span>
            <h2>Find our offices</h2>
            <p>
              Switch between our Bangalore Head Office and Trivandrum Regional
              Office on the map below.
            </p>
          </div>

          <div
            className="map-tabs flex-wrap"
            role="tablist"
            aria-label="Office map locations"
          >
            {OFFICES.map((office) => {
              const isActive = office.id === activeOffice.id;
              return (
                <button
                  key={office.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`chip${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveOfficeId(office.id)}
                >
                  {office.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="rounded-[24px] overflow-hidden border border-[#d5e6ee] bg-white shadow-[0_12px_34px_-14px_rgba(15,34,57,0.14)]">
            <iframe
              key={activeOffice.id}
              src={activeOffice.embedUrl}
              title={`${activeOffice.tabLabel} location map`}
              className="map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import Link from "next/link";

const DEFAULT_MESSAGE =
  "Hello Aqualife Pharmaceuticals, I would like to enquire about stockist / distribution or product availability.";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digits = rawNumber.replace(/\D/g, "");
  const label = "WhatsApp / Trade Enquiry";

  if (digits.length > 0) {
    const href = `https://wa.me/${digits}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label={label}
        title={label}
      >
        <WhatsAppIcon />
        <span className="whatsapp-fab__label" aria-hidden="true">
          {label}
        </span>
      </a>
    );
  }

  return (
    <Link
      href="/contact?enquiry=Stockist+%2F+Distributor"
      className="whatsapp-fab"
      aria-label={label}
      title={label}
    >
      <WhatsAppIcon />
      <span className="whatsapp-fab__label" aria-hidden="true">
        {label}
      </span>
    </Link>
  );
}

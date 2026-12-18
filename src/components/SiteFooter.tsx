"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Clock, Info, Mail, MapPin } from "lucide-react";
import {
  BUSINESS_HOURS,
  COMPANY,
  DISCLAIMER,
  FOOTER_THERAPY_LINKS,
  NAV_LINKS,
  OFFICES,
} from "@/data/company";

export default function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="disclaimer">
        <div className="container">
          <Info aria-hidden="true" />
          <p>
            <strong>{DISCLAIMER.title}</strong> {DISCLAIMER.body}
          </p>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link href="/" className="footer-logo">
              <img
                src="/assets/img/logo.png"
                alt={COMPANY.name}
                width={140}
                height={70}
              />
            </Link>
            <p className="tagline">{COMPANY.tagline}</p>
            <p>{COMPANY.shortDescription}</p>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Therapy Areas</h4>
            <ul>
              {FOOTER_THERAPY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul className="footer-contact">
              {OFFICES.map((office) => (
                <li key={office.id}>
                  <MapPin aria-hidden="true" />
                  <span>{office.shortAddress}</span>
                </li>
              ))}
              <li>
                <Mail aria-hidden="true" />
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <span>{BUSINESS_HOURS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <span>
              &copy; {currentYear} {COMPANY.name}. All rights reserved.
            </span>
            <span className="flex flex-wrap items-center gap-4">
              <span>WHO-GMP certified manufacturing partners</span>
              <Link href="/privacy">Privacy Policy</Link>
            </span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`to-top${showTop ? " show" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp aria-hidden="true" />
      </button>
    </>
  );
}

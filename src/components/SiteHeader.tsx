"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { COMPANY, NAV_LINKS } from "@/data/company";

const WHATSAPP_DRAWER_TEXT =
  "Hello Aqualife Pharmaceuticals, I would like to enquire about stockist / distribution or product availability.";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const whatsappDigits = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
  ).replace(/\D/g, "");
  const whatsappHref =
    whatsappDigits.length > 0
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(WHATSAPP_DRAWER_TEXT)}`
      : null;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/quality") {
      return (
        pathname === "/quality" ||
        pathname.startsWith("/quality/") ||
        pathname === "/manufacturing" ||
        pathname.startsWith("/manufacturing/") ||
        pathname === "/partners" ||
        pathname.startsWith("/partners/")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-pill" aria-label="Main">
        <Link
          href="/"
          className="brand"
          aria-label={`${COMPANY.name} home`}
        >
          <img
            src="/assets/img/logo.png"
            alt={COMPANY.name}
            width={100}
            height={50}
            className="brand__logo"
          />
        </Link>

        <ul className="nav__links nav__desktop">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={active ? "active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="nav__desktop flex items-center">
          <Link href="/contact" className="btn btn--primary nav__cta">
            Enquire Now
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="nav__toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        className={`nav__backdrop${menuOpen ? " open" : ""}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <div
        id="nav-drawer"
        className={`nav__drawer${menuOpen ? " open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className="flex flex-col gap-1.5 list-none m-0 p-0">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  tabIndex={menuOpen ? undefined : -1}
                  className={`flex min-h-[48px] items-center justify-between px-4 py-3 rounded-xl font-semibold text-[0.95rem] transition-colors ${
                    active
                      ? "bg-[#e3f2f6] text-[#215e71] font-bold border border-[#cbe6ef]/80"
                      : "text-[#0f2239] hover:bg-[#e3f2f6] hover:text-[#2d7990]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#3d92ab]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 pt-3 border-t border-[#d5e6ee] flex flex-col gap-2.5">
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? undefined : -1}
            className="btn btn--primary w-full min-h-[48px] justify-center"
          >
            Enquire Now
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn--outline w-full min-h-[48px] justify-center"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp / Trade Enquiry
            </a>
          ) : (
            <Link
              href="/contact?enquiry=Stockist+%2F+Distributor"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? undefined : -1}
              className="btn btn--outline w-full min-h-[48px] justify-center"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp / Trade Enquiry
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export interface PageHeroProps {
  breadcrumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  emphasis: string;
  caption: string;
  highlights?: string[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image: string;
  imageAlt: string;
  badgeTitle: string;
  badgeSubtitle: string;
  badgeTag?: string;
}

export default function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  emphasis,
  caption,
  highlights,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  badgeTitle,
  badgeSubtitle,
  badgeTag,
}: PageHeroProps) {
  return (
    <section className="page-hero !pt-[92px] sm:!pt-[108px] !pb-10 sm:!pb-14">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-7 sm:gap-8 lg:gap-12 items-center">
          <div>
            <ol className="breadcrumb">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li
                    key={`${crumb.label}-${idx}`}
                    aria-current={isLast && !crumb.href ? "page" : undefined}
                  >
                    {crumb.href && !isLast ? (
                      <Link href={crumb.href}>{crumb.label}</Link>
                    ) : (
                      crumb.label
                    )}
                  </li>
                );
              })}
            </ol>

            <span className="eyebrow">{eyebrow}</span>

            <h1 className="text-[clamp(1.85rem,5vw,3.35rem)] leading-[1.12] mb-3">
              {title} <em>{emphasis}</em>
            </h1>

            <p className="page-hero__caption !text-[0.98rem] sm:!text-[1.06rem]">{caption}</p>

            {highlights && highlights.length > 0 && (
              <div className="flex flex-wrap gap-2.5 mt-5">
                {highlights.map((item) => (
                  <span key={item} className="badge">
                    <Check strokeWidth={2.75} aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            )}

            {(primaryCta || secondaryCta) && (
              <div className="flex flex-wrap items-center gap-3.5 mt-6">
                {primaryCta && (
                  <Link href={primaryCta.href} className="btn btn--primary">
                    {primaryCta.label}
                    <ArrowRight aria-hidden="true" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className="btn btn--ghost">
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="relative">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/11] lg:aspect-[5/4] max-h-[260px] sm:max-h-[360px] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/90 bg-[#eaf4f8] shadow-[0_24px_56px_-20px_rgba(15,34,57,0.22)]">
              <img
                src={image}
                alt={imageAlt}
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#eaf4f8]/80 via-[#eaf4f8]/15 to-transparent"
              />

              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-auto sm:max-w-[330px] rounded-xl sm:rounded-2xl border border-white/90 bg-white/88 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_14px_34px_-12px_rgba(15,34,57,0.24)]">
                {badgeTag && (
                  <span className="inline-flex items-center rounded-full bg-[#e3f2f6] border border-[#cbe6ef] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#215e71] mb-1">
                    {badgeTag}
                  </span>
                )}
                <strong className="block text-[14px] sm:text-[15px] font-extrabold text-[#0f2239] leading-snug">
                  {badgeTitle}
                </strong>
                <span className="block text-[11px] sm:text-xs font-medium text-[#465b70] mt-0.5 leading-relaxed">
                  {badgeSubtitle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

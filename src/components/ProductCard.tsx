"use client";

import type React from "react";
import { ArrowUpRight, Package } from "lucide-react";
import { CATEGORIES, PRODUCTS, type DosageForm, type Product } from "@/data/products";

function DosageFormIcon({ form }: { form: DosageForm }) {
  if (form === "capsule") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="8.5"
          width="18"
          height="7"
          rx="3.5"
          transform="rotate(-35 12 12)"
        />
        <path d="M9.2 8 14.8 16" />
      </svg>
    );
  }

  if (form === "gel") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 3h8v3H8zM7 6h10l-1 15H8z" />
        <path d="M10 11h4" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 12h12" />
    </svg>
  );
}

export default function ProductCard({
  product,
  index = 0,
  onViewDetails,
}: {
  product: Product;
  index?: number;
  onViewDetails?: (product: Product) => void;
}) {
  const category = CATEGORIES[product.cat];
  const catalogIndex = PRODUCTS.findIndex((item) => item.name === product.name);
  const productNumber = catalogIndex >= 0 ? catalogIndex + 1 : index + 1;

  return (
    <article
      className={`product group ${category.cls}`}
      style={{ "--d": `${(index % 4) * 60}ms` } as React.CSSProperties}
    >
      <div className="relative h-40 w-full overflow-hidden bg-[#eaf4f8] border-b border-[#d7e8f0]">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-40 w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f2239]/40 via-transparent to-[#0f2239]/10"
        />
        <span
          className="absolute top-3 left-3 inline-flex items-center rounded-full border border-white/85 bg-white/92 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] shadow-sm"
          style={{ color: "var(--c, var(--teal))" }}
        >
          {category.name}
        </span>
        <span
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/92 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold capitalize text-[#0f2239] shadow-sm"
          title={product.form}
        >
          <span
            className="inline-flex h-3.5 w-3.5 items-center justify-center [&>svg]:h-3.5 [&>svg]:w-3.5"
            style={{ color: "var(--c, var(--teal))" }}
          >
            <DosageFormIcon form={product.form} />
          </span>
          {product.form}
        </span>
        <span className="absolute bottom-2.5 left-3 inline-flex items-center rounded-full border border-white/20 bg-[#0f2239]/70 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white/95">
          Representative pack
        </span>
      </div>

      <div className="product__top">
        <div className="product__form" title={product.form}>
          <DosageFormIcon form={product.form} />
        </div>
        <div>
          <span className="product__cat">{category.name}</span>
          <h3 className="product__name">{product.name}</h3>
        </div>
      </div>

      <div className="product__body">
        <p className="product__comp">{product.desc}</p>
        <div className="product__meta flex-wrap gap-2">
          <span className="pack">
            <Package aria-hidden="true" />
            {product.pack}
          </span>
          {onViewDetails ? (
            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={() => onViewDetails(product)}
                className="inline-flex items-center gap-1 rounded-full border border-[#cbe6ef] bg-[#e3f2f6] px-3 py-1 text-xs font-bold text-[#215e71] transition-colors hover:border-[#3d92ab] hover:bg-[#3d92ab] hover:text-white cursor-pointer"
              >
                View details
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="product__no">
                #{String(productNumber).padStart(2, "0")}
              </span>
            </div>
          ) : (
            <span className="product__no">
              #{String(productNumber).padStart(2, "0")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

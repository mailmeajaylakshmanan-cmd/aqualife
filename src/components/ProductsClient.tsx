"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileDown,
  Info,
  LayoutGrid,
  Package,
  Pill,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Table2,
  X,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import {
  CATEGORIES,
  PRODUCTS,
  type CategoryKey,
  type DosageForm,
  type Product,
} from "@/data/products";

type CategoryFilter = CategoryKey | "all";
type FormFilter = DosageForm | "all";
type ViewMode = "cards" | "table";

const CATEGORY_ENTRIES = Object.entries(CATEGORIES) as [
  CategoryKey,
  (typeof CATEGORIES)[CategoryKey],
][];

const FORM_OPTIONS: { value: FormFilter; label: string }[] = [
  { value: "all", label: "All forms" },
  { value: "tablet", label: "Tablet" },
  { value: "capsule", label: "Capsule" },
  { value: "gel", label: "Gel" },
];

function isValidCategory(value: string | null): value is CategoryKey {
  return value !== null && value in CATEGORIES;
}

function isValidForm(value: string | null): value is DosageForm {
  return value === "tablet" || value === "capsule" || value === "gel";
}

function matchesSearch(product: Product, term: string): boolean {
  if (!term) return true;
  const q = term.toLowerCase();
  const catName = CATEGORIES[product.cat].name.toLowerCase();
  return (
    product.name.toLowerCase().includes(q) ||
    product.desc.toLowerCase().includes(q) ||
    product.pack.toLowerCase().includes(q) ||
    product.form.toLowerCase().includes(q) ||
    catName.includes(q)
  );
}

export default function ProductsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const rawCat = searchParams.get("cat");
  const rawForm = searchParams.get("form");
  const rawQ = searchParams.get("q") ?? "";

  const activeCat: CategoryFilter = isValidCategory(rawCat) ? rawCat : "all";
  const activeForm: FormFilter = isValidForm(rawForm) ? rawForm : "all";

  const [searchInput, setSearchInput] = useState(rawQ);
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [selected, setSelected] = useState<Product | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const lastSyncedQRef = useRef(rawQ);
  const debounceRef = useRef<number | null>(null);

  // Sync local search input when URL ?q= changes externally (e.g., nav/back/forward)
  useEffect(() => {
    if (rawQ !== lastSyncedQRef.current) {
      lastSyncedQRef.current = rawQ;
      setSearchInput(rawQ);
    }
  }, [rawQ]);

  const syncUrl = useCallback(
    (nextCat: CategoryFilter, nextForm: FormFilter, nextQ: string) => {
      const params = new URLSearchParams();
      if (nextCat !== "all") params.set("cat", nextCat);
      if (nextForm !== "all") params.set("form", nextForm);
      const trimmed = nextQ.trim();
      if (trimmed) params.set("q", trimmed);

      lastSyncedQRef.current = trimmed;
      const queryString = params.toString();
      router.replace(queryString ? `/products?${queryString}` : "/products", {
        scroll: false,
      });
    },
    [router]
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current !== null) {
        window.clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const openModal = useCallback((product: Product) => {
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setSelected(product);
  }, []);

  const closeModal = useCallback(() => {
    setSelected(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected, closeModal]);

  const handleCategoryChange = (cat: CategoryFilter) => {
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    syncUrl(cat, activeForm, searchInput);
  };

  const handleFormChange = (form: FormFilter) => {
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    syncUrl(activeCat, form, searchInput);
  };

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
    }
    debounceRef.current = window.setTimeout(() => {
      debounceRef.current = null;
      syncUrl(activeCat, activeForm, value);
    }, 120);
  };

  const handleReset = () => {
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    setSearchInput("");
    syncUrl("all", "all", "");
  };

  const trimmedQuery = searchInput.trim();

  // Live category counts reflecting active dosage form and search query
  const liveCategoryCounts = useMemo(() => {
    const counts: Record<CategoryKey, number> = {
      cardio: 0,
      uro: 0,
      pain: 0,
      infect: 0,
      resp: 0,
      gastro: 0,
      nutri: 0,
    };
    let total = 0;

    for (const product of PRODUCTS) {
      if (activeForm !== "all" && product.form !== activeForm) continue;
      if (!matchesSearch(product, trimmedQuery)) continue;
      counts[product.cat] += 1;
      total += 1;
    }

    return { total, byCat: counts };
  }, [activeForm, trimmedQuery]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeCat !== "all" && product.cat !== activeCat) return false;
      if (activeForm !== "all" && product.form !== activeForm) return false;
      return matchesSearch(product, trimmedQuery);
    });
  }, [activeCat, activeForm, trimmedQuery]);

  const activeFilterCount =
    (activeCat !== "all" ? 1 : 0) + (activeForm !== "all" ? 1 : 0);
  const hasActiveFilters =
    activeFilterCount > 0 || trimmedQuery.length > 0;

  // Ensure cards rendered after filter changes or view toggles animate cleanly
  // and never remain stuck at opacity: 0.
  useEffect(() => {
    if (viewMode !== "cards" || !gridRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cards = Array.from(
      gridRef.current.querySelectorAll<HTMLElement>(".product")
    );
    if (cards.length === 0) return;

    const timers: number[] = [];

    const revealCard = (el: HTMLElement) => {
      if (!el.classList.contains("flip")) {
        el.classList.add("flip");
      }
      if (prefersReducedMotion) {
        el.classList.add("in", "flip-done");
        return;
      }
      if (!el.classList.contains("in")) {
        el.classList.add("in");
        const delay = parseInt(el.style.getPropertyValue("--d"), 10) || 0;
        const timerId = window.setTimeout(() => {
          el.classList.add("flip-done");
        }, 500 + delay);
        timers.push(timerId);
      }
    };

    let observer: IntersectionObserver | null = null;

    const rafId = window.requestAnimationFrame(() => {
      cards.forEach((el, idx) => {
        if (!el.classList.contains("flip")) {
          el.classList.add("flip");
          el.style.setProperty("--d", `${(idx % 4) * 60}ms`);
        }

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
          revealCard(el);
          return;
        }

        const rect = el.getBoundingClientRect();
        const inViewport = rect.top <= window.innerHeight + 180;
        if (inViewport) {
          revealCard(el);
        }
      });

      if (!prefersReducedMotion && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                revealCard(entry.target as HTMLElement);
                observer?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: "160px 0px 160px 0px" }
        );
        cards.forEach((el) => {
          if (!el.classList.contains("in")) {
            observer?.observe(el);
          }
        });
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [filteredProducts, viewMode]);

  const selectedCatalogNo = selected
    ? String(PRODUCTS.indexOf(selected) + 1).padStart(2, "0")
    : "";
  const selectedCategory = selected ? CATEGORIES[selected.cat] : null;

  return (
    <div>
      {/* Sleek Frosted Clinical Banner + Download Catalogue CTA */}
      <div className="mb-7 flex flex-col sm:flex-row items-stretch overflow-hidden rounded-[22px] border border-white/95 bg-gradient-to-r from-[#eaf4f8]/95 via-white/90 to-[#e3f2f6]/90 backdrop-blur-xl shadow-[0_14px_36px_-16px_rgba(15,34,57,0.14)]">
        <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 grid h-9 w-9 flex-none place-items-center rounded-xl bg-[#e3f2f6] text-[#2d7990] border border-[#cbe6ef]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="inline-flex items-center rounded-full bg-[#e3f2f6] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#215e71] mb-1.5">
                WHO-GMP Certified Portfolio &middot; {PRODUCTS.length} Formulations
              </span>
              <p className="m-0 text-sm font-medium leading-relaxed text-[#0f2239]">
                <strong className="font-bold">
                  For healthcare professionals. Consult a doctor before use.
                </strong>{" "}
                <span className="text-[#465b70]">
                  Complete formulation composition, dosage form, and pack
                  presentation for registered medical practitioners,
                  pharmacists, and trade partners.
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/assets/docs/aqualife-product-catalogue.pdf"
              download
              className="btn btn--primary w-full sm:w-auto !px-4 sm:!px-[26px] !text-[0.85rem] sm:!text-[0.94rem]"
            >
              <FileDown aria-hidden="true" />
              Download Product Catalogue (PDF)
            </a>
          </div>
        </div>

        <div className="relative hidden md:block w-72 lg:w-80 shrink-0 overflow-hidden bg-[#eaf4f8]">
          <img
            src="/assets/img/featured-formulations.jpg"
            alt="Aqualife pharmaceutical formulations and blister packs"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#eaf4f8] via-[#eaf4f8]/25 to-transparent"
          />
          <span className="absolute bottom-3 right-3 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#215e71] border border-white shadow-sm">
            {CATEGORY_ENTRIES.length} Therapy Areas
          </span>
        </div>
      </div>

      {/* Mobile search + compact Filters toggle pill + view toggle */}
      <div className="sm:hidden space-y-3 mb-5">
        <div className="search w-full">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search brand or molecule…"
            aria-label="Search brand or molecule"
          />
        </div>

        <div className="flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            aria-controls="mobile-filter-panel"
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
              mobileFiltersOpen || activeFilterCount > 0
                ? "border-[#3d92ab] bg-[#e3f2f6] text-[#215e71]"
                : "border-[#d5e6ee] bg-white text-[#0f2239]"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 text-[#3d92ab]" aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#3d92ab] px-1.5 text-[11px] font-extrabold text-white">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                mobileFiltersOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={viewMode === "cards" ? "is-active" : undefined}
              aria-pressed={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
            >
              <span className="inline-flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                Cards
              </span>
            </button>
            <button
              type="button"
              className={viewMode === "table" ? "is-active" : undefined}
              aria-pressed={viewMode === "table"}
              onClick={() => setViewMode("table")}
            >
              <span className="inline-flex items-center gap-1.5">
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                Table
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Category chips + search bar (collapsible on mobile, always visible on sm+) */}
      <div
        id="mobile-filter-panel"
        className={`${
          mobileFiltersOpen ? "block" : "hidden"
        } sm:block mb-5 sm:mb-0 rounded-2xl border border-[#d5e6ee] bg-white/90 p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0`}
      >
        <div className="product-toolbar !mb-4 sm:!mb-[30px]">
          <div className="w-full sm:w-auto">
            <span className="sm:hidden block text-[11px] font-bold uppercase tracking-wider text-[#6c8094] mb-2">
              Therapy Area
            </span>
            <div
              className="filters"
              role="group"
              aria-label="Filter by therapy area"
            >
              <button
                type="button"
                className={`chip${activeCat === "all" ? " is-active" : ""}`}
                aria-pressed={activeCat === "all"}
                onClick={() => handleCategoryChange("all")}
              >
                All
                <span className="count">{liveCategoryCounts.total}</span>
              </button>

              {CATEGORY_ENTRIES.map(([key, info]) => (
                <button
                  key={key}
                  type="button"
                  className={`chip${activeCat === key ? " is-active" : ""}`}
                  aria-pressed={activeCat === key}
                  onClick={() => handleCategoryChange(key)}
                >
                  {info.name}
                  <span className="count">{liveCategoryCounts.byCat[key]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="search hidden sm:block">
            <Search aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search brand or molecule…"
              aria-label="Search brand or molecule"
            />
          </div>
        </div>

        {/* Dosage form pills (mobile inside panel, desktop in toolbar row) */}
        <div className="sm:hidden pt-3 border-t border-dashed border-[#d5e6ee]">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6c8094] mb-2">
            Dosage Form
          </span>
          <div
            className="filters"
            role="group"
            aria-label="Filter by dosage form"
          >
            {FORM_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`chip${activeForm === option.value ? " is-active" : ""}`}
                aria-pressed={activeForm === option.value}
                onClick={() => handleFormChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dosage form pills (desktop), live result count & Cards/Table toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-7">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="filters hidden sm:flex"
            role="group"
            aria-label="Filter by dosage form"
          >
            {FORM_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`chip${activeForm === option.value ? " is-active" : ""}`}
                aria-pressed={activeForm === option.value}
                onClick={() => handleFormChange(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>

          <span
            className="text-sm font-semibold text-[#6c8094]"
            aria-live="polite"
          >
            Showing {filteredProducts.length} of {PRODUCTS.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2d7990] hover:text-[#215e71] cursor-pointer bg-transparent border-0 p-1"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>

        <div className="view-toggle hidden sm:inline-flex" role="group" aria-label="View mode">
          <button
            type="button"
            className={viewMode === "cards" ? "is-active" : undefined}
            aria-pressed={viewMode === "cards"}
            onClick={() => setViewMode("cards")}
          >
            <span className="inline-flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              Cards
            </span>
          </button>
          <button
            type="button"
            className={viewMode === "table" ? "is-active" : undefined}
            aria-pressed={viewMode === "table"}
            onClick={() => setViewMode("table")}
          >
            <span className="inline-flex items-center gap-1.5">
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              Table
            </span>
          </button>
        </div>
      </div>

      {/* Results: Cards grid or Table */}
      {filteredProducts.length === 0 ? (
        <div className="products">
          <div className="empty">
            <h3 className="mb-2">No products found</h3>
            <p className="mb-6">
              Try clearing a filter or searching by another brand or molecule
              name.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn btn--outline"
            >
              Reset all filters
            </button>
          </div>
        </div>
      ) : viewMode === "cards" ? (
        <div ref={gridRef} className="products" data-no-root-flip="1">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.name}
              product={product}
              index={index}
              onViewDetails={openModal}
            />
          ))}
        </div>
      ) : (
        <>
          <p className="sm:hidden text-xs font-semibold text-[#6c8094] mb-2">
            Swipe horizontally to view all columns &rarr;
          </p>
          <div className="table-wrap">
          <table className="ptable">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Brand</th>
                <th scope="col">Composition</th>
                <th scope="col">Therapy Area</th>
                <th scope="col">Form</th>
                <th scope="col">Pack</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const catalogNo = String(
                  PRODUCTS.indexOf(product) + 1
                ).padStart(2, "0");
                const category = CATEGORIES[product.cat];
                return (
                  <tr key={product.name}>
                    <td>{catalogNo}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-10 h-10 flex-none rounded-lg object-cover border border-[#d5e6ee] bg-[#eaf4f8]"
                          loading="lazy"
                        />
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td>{product.desc}</td>
                    <td>
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${category.cls}`}
                        style={{
                          backgroundColor: "var(--c-bg)",
                          color: "var(--c)",
                        }}
                      >
                        {category.name}
                      </span>
                    </td>
                    <td className="capitalize">{product.form}</td>
                    <td className="whitespace-nowrap">{product.pack}</td>
                    <td className="whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openModal(product)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#cbe6ef] bg-[#e3f2f6] px-3 py-1 text-xs font-bold text-[#215e71] transition-colors hover:border-[#3d92ab] hover:bg-[#3d92ab] hover:text-white cursor-pointer"
                      >
                        View details
                        <ArrowUpRight
                          className="w-3.5 h-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        </>
      )}

      {/* Product Details Modal (Bottom sheet on mobile, centered dialog on tablet/desktop) */}
      {selected && selectedCategory && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0" aria-hidden="true">
              <span className="h-1.5 w-10 rounded-full bg-[#cbdbe5]" />
            </div>

            {/* Sticky Modal Header */}
            <div className="shrink-0 flex items-start justify-between gap-4 border-b border-dashed border-[#d5e6ee] bg-white px-5 pt-2 pb-3.5 sm:px-8 sm:pt-7 sm:pb-4">
              <div>
                <div className="mb-1.5 sm:mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider ${selectedCategory.cls}`}
                    style={{
                      backgroundColor: "var(--c-bg)",
                      color: "var(--c)",
                    }}
                  >
                    {selectedCategory.name}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-[#6c8094]">
                    Catalogue #{selectedCatalogNo}
                  </span>
                </div>
                <h2
                  id="product-modal-title"
                  className="m-0 text-xl sm:text-2xl font-extrabold text-[#0f2239]"
                >
                  {selected.name}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close product details"
                className="grid h-10 w-10 flex-none place-items-center rounded-full border border-[#d5e6ee] bg-[#f3f8fb] text-[#465b70] transition-colors hover:border-[#3d92ab] hover:bg-[#e3f2f6] hover:text-[#0f2239] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-8 sm:py-5 space-y-4 sm:space-y-5">
              <div className="relative h-40 sm:h-48 w-full rounded-2xl overflow-hidden border border-[#d5e6ee] bg-[#eaf4f8]">
                <img
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f2239]/35 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full border border-white/25 bg-[#0f2239]/75 backdrop-blur-md px-3 py-1 text-[11px] font-semibold tracking-wide text-white/95">
                  Representative pack visual
                </span>
              </div>

              <div>
                <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#6c8094]">
                  Generic Composition &amp; Strength
                </h3>
                <p className="m-0 text-[0.96rem] sm:text-base font-semibold leading-relaxed text-[#0f2239]">
                  {selected.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#d5e6ee] bg-[#f3f8fb] p-3 sm:p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#6c8094]">
                    <Pill className="h-3.5 w-3.5 text-[#3d92ab]" aria-hidden="true" />
                    Dosage Form
                  </div>
                  <div className="text-sm font-bold capitalize text-[#0f2239]">
                    {selected.form}
                  </div>
                </div>

                <div className="rounded-xl border border-[#d5e6ee] bg-[#f3f8fb] p-3 sm:p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#6c8094]">
                    <Package
                      className="h-3.5 w-3.5 text-[#3d92ab]"
                      aria-hidden="true"
                    />
                    Pack Presentation
                  </div>
                  <div className="text-sm font-bold text-[#0f2239]">
                    {selected.pack}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#d5e6ee] bg-[#eaf4f8] p-3.5 sm:p-4 text-xs leading-relaxed text-[#465b70]">
                <Info
                  className="mt-0.5 h-4 w-4 flex-none text-[#2d7990]"
                  aria-hidden="true"
                />
                <p className="m-0 text-xs text-[#465b70]">
                  For registered medical practitioners, pharmacists and trade
                  partners. Prescription medicines must be used only under
                  qualified medical supervision.
                </p>
              </div>
            </div>

            {/* Sticky Bottom CTA Bar */}
            <div className="shrink-0 flex items-center justify-end gap-2 sm:gap-3 border-t border-[#d5e6ee] bg-white/95 backdrop-blur-md px-4 py-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-5">
              <button
                type="button"
                onClick={closeModal}
                className="btn btn--ghost !px-3.5 !py-2.5 !text-[0.85rem] sm:!px-6 sm:!py-3 sm:!text-[0.94rem]"
              >
                Close
              </button>
              <Link
                href={`/contact?enquiry=Stockist+%2F+Distributor&product=${encodeURIComponent(selected.name)}`}
                className="btn btn--primary flex-1 sm:flex-none justify-center whitespace-nowrap !px-4 !py-2.5 !text-[0.85rem] sm:!px-6 sm:!py-3 sm:!text-[0.94rem]"
              >
                Enquire for Distribution
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

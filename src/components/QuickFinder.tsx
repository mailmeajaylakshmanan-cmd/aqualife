"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Pill, Search, Stethoscope } from "lucide-react";
import { CATEGORIES, type CategoryKey, type DosageForm } from "@/data/products";

const DOSAGE_OPTIONS: { value: "" | DosageForm; label: string }[] = [
  { value: "", label: "All Dosage Forms" },
  { value: "tablet", label: "Tablets" },
  { value: "capsule", label: "Capsules" },
  { value: "gel", label: "Topical Gel" },
];

export default function QuickFinder() {
  const router = useRouter();
  const [cat, setCat] = useState<"" | CategoryKey>("");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<"" | DosageForm>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (cat) params.set("cat", cat);
    if (query.trim()) params.set("q", query.trim());
    if (form) params.set("form", form);
    const qs = params.toString();
    router.push(`/products${qs ? `?${qs}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Quick product and therapy finder"
      className="relative z-10 rounded-[24px] bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_22px_54px_-16px_rgba(15,34,57,0.16)] p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.35fr_0.95fr_auto] gap-3.5 items-end">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qf-cat"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#465b70] pl-1"
          >
            <Stethoscope className="w-3.5 h-3.5 text-[#3d92ab]" aria-hidden="true" />
            Therapy Area
          </label>
          <select
            id="qf-cat"
            value={cat}
            onChange={(e) => setCat(e.target.value as "" | CategoryKey)}
            className="w-full h-12 rounded-2xl border border-[#d5e6ee] bg-[#f3f8fb]/90 px-3.5 text-sm font-semibold text-[#0f2239] focus:outline-none focus:border-[#3d92ab] focus:bg-white focus:ring-4 focus:ring-[#e3f2f6] transition-all"
          >
            <option value="">All Therapy Areas</option>
            {Object.entries(CATEGORIES).map(([key, info]) => (
              <option key={key} value={key}>
                {info.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qf-query"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#465b70] pl-1"
          >
            <Search className="w-3.5 h-3.5 text-[#3d92ab]" aria-hidden="true" />
            Brand or Molecule
          </label>
          <input
            id="qf-query"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Cilly-T, Atorvastatin, Rabeprazole…"
            className="w-full h-12 rounded-2xl border border-[#d5e6ee] bg-[#f3f8fb]/90 px-3.5 text-sm font-medium text-[#0f2239] placeholder:text-[#6c8094] focus:outline-none focus:border-[#3d92ab] focus:bg-white focus:ring-4 focus:ring-[#e3f2f6] transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="qf-form"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#465b70] pl-1"
          >
            <Pill className="w-3.5 h-3.5 text-[#3d92ab]" aria-hidden="true" />
            Dosage Form
          </label>
          <select
            id="qf-form"
            value={form}
            onChange={(e) => setForm(e.target.value as "" | DosageForm)}
            className="w-full h-12 rounded-2xl border border-[#d5e6ee] bg-[#f3f8fb]/90 px-3.5 text-sm font-semibold text-[#0f2239] focus:outline-none focus:border-[#3d92ab] focus:bg-white focus:ring-4 focus:ring-[#e3f2f6] transition-all"
          >
            {DOSAGE_OPTIONS.map((opt) => (
              <option key={opt.value || "all"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="btn btn--primary h-12 px-6 whitespace-nowrap w-full lg:w-auto"
        >
          Explore Products
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

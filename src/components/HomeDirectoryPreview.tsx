import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, type CategoryKey } from "@/data/products";

interface DirectoryGroup {
  id: string;
  title: string;
  subtitle: string;
  categories: readonly CategoryKey[];
  image: string;
  imageAlt: string;
  href: string;
}

const DIRECTORY_GROUPS: readonly DirectoryGroup[] = [
  {
    id: "cardio",
    title: "Cardiovascular",
    subtitle: "Statins, ARBs & calcium channel blockers",
    categories: ["cardio"],
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife Cardiovascular tablet formulations pack visual",
    href: "/products?cat=cardio",
  },
  {
    id: "gastro-nutri",
    title: "Gastroenterology & Nutrition",
    subtitle: "Acid control, probiotics & daily supplements",
    categories: ["gastro", "nutri"],
    image: "/assets/img/pack-nutri.jpg",
    imageAlt:
      "Aqualife Gastroenterology and Nutrition formulations pack visual",
    href: "/products?cat=gastro",
  },
  {
    id: "uro-infect",
    title: "Urology & Anti-infectives",
    subtitle: "Prostate care & targeted UTI therapy",
    categories: ["uro", "infect"],
    image: "/assets/img/pack-capsule.jpg",
    imageAlt:
      "Aqualife Urology and Anti-infectives capsule formulations pack visual",
    href: "/products?cat=uro",
  },
  {
    id: "pain-resp",
    title: "Pain & Respiratory Care",
    subtitle: "Topical analgesic, steroid & allergy relief",
    categories: ["pain", "resp"],
    image: "/assets/img/pack-gel.jpg",
    imageAlt:
      "Aqualife Pain and Respiratory Care formulations pack visual",
    href: "/products?cat=pain",
  },
];

export default function HomeDirectoryPreview() {
  const groups = DIRECTORY_GROUPS.map((group) => {
    const items = PRODUCTS.filter((product) =>
      group.categories.includes(product.cat)
    );
    return { ...group, items };
  });

  return (
    <div>
      {/* 4 Clean Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {groups.map((group) => (
          <Link
            key={group.id}
            href={group.href}
            className="group rounded-[22px] border border-[#d5e6ee] bg-white overflow-hidden shadow-[0_14px_34px_-16px_rgba(15,34,57,0.12)] hover:-translate-y-1.5 hover:border-[#3d92ab] hover:shadow-[0_22px_44px_-16px_rgba(45,121,144,0.24)] transition-all duration-300 flex flex-col"
          >
            {/* Top Soft Ice-Blue Studio Image */}
            <div className="relative h-40 w-full overflow-hidden bg-[#eaf4f8]">
              <img
                src={group.image}
                alt={group.imageAlt}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/85 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#215e71] border border-white/90 shadow-sm">
                {group.items.length} Products
              </span>
            </div>

            {/* Card Body: Heading, 1-line Subtitle, Clean Brand Pills */}
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="m-0 text-[1.08rem] font-extrabold tracking-tight text-[#0f2239] group-hover:text-[#2d7990] transition-colors">
                {group.title}
              </h3>
              <p className="mt-1 mb-4 text-xs leading-relaxed text-[#465b70]">
                {group.subtitle}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((product) => (
                  <span
                    key={product.name}
                    className="inline-flex items-center rounded-full border border-[#cbe6ef] bg-[#f4fafc] px-2.5 py-1 text-[11px] font-bold text-[#215e71] group-hover:border-[#9cd1e1] group-hover:bg-[#e8f5f9] transition-colors"
                  >
                    {product.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer */}
            <div className="mt-auto px-5 py-3.5 border-t border-[#e5f0f5] bg-[#f8fbfd] flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f2f6] px-3 py-1 text-xs font-bold text-[#215e71] group-hover:bg-[#2d7990] group-hover:text-white transition-colors">
                View full details
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-6 rounded-[20px] border border-[#d5e6ee] bg-white/95 px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 shadow-[0_10px_28px_-18px_rgba(15,34,57,0.12)]">
        <p className="m-0 text-sm font-medium text-[#465b70]">
          View all {PRODUCTS.length} formulations, compositions, and pack
          details on the Products page.
        </p>
        <Link href="/products" className="btn btn--primary w-full sm:w-auto justify-center">
          Open Full Product Catalogue
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

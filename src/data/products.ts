export type CategoryKey =
  | "cardio"
  | "uro"
  | "pain"
  | "infect"
  | "resp"
  | "gastro"
  | "nutri";

export type DosageForm = "tablet" | "capsule" | "gel";

export interface CategoryInfo {
  name: string;
  cls: string;
  subtitle: string;
}

export interface Product {
  name: string;
  desc: string;
  pack: string;
  cat: CategoryKey;
  form: DosageForm;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: Record<CategoryKey, CategoryInfo> = {
  cardio: {
    name: "Cardiovascular",
    cls: "cat-cardio",
    subtitle: "Statins, ARBs & calcium channel blockers",
  },
  uro: {
    name: "Urology",
    cls: "cat-uro",
    subtitle: "Tamsulosin & dutasteride therapy",
  },
  pain: {
    name: "Pain & Inflammation",
    cls: "cat-pain",
    subtitle: "Topical analgesic & corticosteroid",
  },
  infect: {
    name: "Anti-infectives",
    cls: "cat-infect",
    subtitle: "Urinary tract anti-infective",
  },
  resp: {
    name: "Respiratory & Allergy",
    cls: "cat-resp",
    subtitle: "Montelukast + levocetirizine",
  },
  gastro: {
    name: "Gastroenterology",
    cls: "cat-gastro",
    subtitle: "Acid control, prokinetics & probiotics",
  },
  nutri: {
    name: "Nutrition & Supplements",
    cls: "cat-nutri",
    subtitle: "Bone health, iron & multivitamins",
  },
};

export const PRODUCTS: Product[] = [
  {
    name: "ADEFLA",
    desc: "Deflazacort 6 mg Tablets",
    pack: "Strip of 10's",
    cat: "pain",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife ADEFLA (Deflazacort 6 mg Tablets) representative tablet pack visual",
  },
  {
    name: "AQUALIP",
    desc: "Atorvastatin 10 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife AQUALIP (Atorvastatin 10 mg) representative tablet pack visual",
  },
  {
    name: "AQUALIP 20",
    desc: "Atorvastatin 20 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife AQUALIP 20 (Atorvastatin 20 mg) representative tablet pack visual",
  },
  {
    name: "AQUALIP-40",
    desc: "Atorvastatin 40 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife AQUALIP-40 (Atorvastatin 40 mg) representative tablet pack visual",
  },
  {
    name: "CILLY",
    desc: "Cilnidipine Tablets IP 10 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife CILLY (Cilnidipine Tablets IP 10 mg) representative tablet pack visual",
  },
  {
    name: "CILLY-T",
    desc: "Cilnidipine (10 mg) + Telmisartan (40 mg) Tablets",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife CILLY-T (Cilnidipine 10 mg + Telmisartan 40 mg Tablets) representative tablet pack visual",
  },
  {
    name: "FLOAID-TD",
    desc: "Tamsulosin Hydrochloride (0.4 mg) + Dutasteride (0.5 mg)",
    pack: "Strip of 10's",
    cat: "uro",
    form: "capsule",
    image: "/assets/img/pack-capsule.jpg",
    imageAlt: "Aqualife FLOAID-TD (Tamsulosin Hydrochloride 0.4 mg + Dutasteride 0.5 mg) representative capsule pack visual",
  },
  {
    name: "FLOAID-T",
    desc: "Tamsulosin Hydrochloride (0.4 mg)",
    pack: "Strip of 10's",
    cat: "uro",
    form: "capsule",
    image: "/assets/img/pack-capsule.jpg",
    imageAlt: "Aqualife FLOAID-T (Tamsulosin Hydrochloride 0.4 mg) representative capsule pack visual",
  },
  {
    name: "Forpain gel",
    desc: "Thiocolchicoside 0.125%, Diclofenac 1.16%, Methyl Salicylate 10%, Linseed Oil 3% and Menthol 5%",
    pack: "20 gm",
    cat: "pain",
    form: "gel",
    image: "/assets/img/pack-gel.jpg",
    imageAlt: "Aqualife Forpain gel (Thiocolchicoside, Diclofenac, Methyl Salicylate, Linseed Oil and Menthol) representative gel pack visual",
  },
  {
    name: "INUTI",
    desc: "Nitrofurantoin (SR) Tablets 100 mg",
    pack: "Strip of 10's",
    cat: "infect",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife INUTI (Nitrofurantoin SR Tablets 100 mg) representative tablet pack visual",
  },
  {
    name: "MONTIXEL",
    desc: "Montelukast Sodium 10 mg + Levocetirizine 5 mg Tablets",
    pack: "Strip of 10's",
    cat: "resp",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife MONTIXEL (Montelukast Sodium 10 mg + Levocetirizine 5 mg Tablets) representative tablet pack visual",
  },
  {
    name: "OPPI",
    desc: "Rabeprazole Sodium Tablets - 20 mg",
    pack: "Strip of 10's",
    cat: "gastro",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife OPPI (Rabeprazole Sodium Tablets - 20 mg) representative tablet pack visual",
  },
  {
    name: "OPPI - RD",
    desc: "Rabeprazole Sodium (20 mg) + Domperidone 30 mg Capsules",
    pack: "Strip of 10's",
    cat: "gastro",
    form: "capsule",
    image: "/assets/img/pack-capsule.jpg",
    imageAlt: "Aqualife OPPI - RD (Rabeprazole Sodium 20 mg + Domperidone 30 mg Capsules) representative capsule pack visual",
  },
  {
    name: "OSTEOSUPP PLUS",
    desc: "Calcium Citrate Malate (1350 mg) + Vitamin D3 (1000 IU) + Magnesium (100 mg) + Zinc (7.5 mg) + Methylcobalamin (750 mcg)",
    pack: "Strip of 10's",
    cat: "nutri",
    form: "tablet",
    image: "/assets/img/pack-nutri.jpg",
    imageAlt: "Aqualife OSTEOSUPP PLUS (Calcium Citrate Malate, Vitamin D3, Magnesium, Zinc & Methylcobalamin) representative tablet pack visual",
  },
  {
    name: "PROBOTIX",
    desc: "Probiotic 2 Billion",
    pack: "Strip of 10's",
    cat: "gastro",
    form: "capsule",
    image: "/assets/img/pack-capsule.jpg",
    imageAlt: "Aqualife PROBOTIX (Probiotic 2 Billion) representative capsule pack visual",
  },
  {
    name: "REDBANK",
    desc: "Ferrous Bisglycinate 300 mg eq. to Elemental Iron 60 mg + Zinc Bisglycinate eq. to Elemental Zinc 15 mg + Folic Acid 1 mg + Vitamin B12 5 mcg",
    pack: "Strip of 10's",
    cat: "nutri",
    form: "tablet",
    image: "/assets/img/pack-nutri.jpg",
    imageAlt: "Aqualife REDBANK (Ferrous Bisglycinate, Zinc, Folic Acid & Vitamin B12) representative tablet pack visual",
  },
  {
    name: "Tilly-20",
    desc: "Telmisartan 20 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife Tilly-20 (Telmisartan 20 mg) representative tablet pack visual",
  },
  {
    name: "Tilly-40",
    desc: "Telmisartan 40 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "tablet",
    image: "/assets/img/pack-tablet.jpg",
    imageAlt: "Aqualife Tilly-40 (Telmisartan 40 mg) representative tablet pack visual",
  },
  {
    name: "VINTAGE",
    desc: "Multivitamin Multimineral with Glutamic Acid Tablets",
    pack: "Strip of 10's",
    cat: "nutri",
    form: "tablet",
    image: "/assets/img/pack-nutri.jpg",
    imageAlt: "Aqualife VINTAGE (Multivitamin Multimineral with Glutamic Acid Tablets) representative tablet pack visual",
  },
];

export const FEATURED_NAMES = [
  "CILLY-T",
  "FLOAID-TD",
  "MONTIXEL",
  "OPPI - RD",
  "OSTEOSUPP PLUS",
  "REDBANK",
] as const;

export const FEATURED_PRODUCTS: Product[] = FEATURED_NAMES.map((name) => {
  const found = PRODUCTS.find((p) => p.name === name);
  if (!found) {
    throw new Error(`Featured product not found: ${name}`);
  }
  return found;
});

export function getCategoryCounts(): Record<CategoryKey, number> {
  const counts: Record<CategoryKey, number> = {
    cardio: 0,
    uro: 0,
    pain: 0,
    infect: 0,
    resp: 0,
    gastro: 0,
    nutri: 0,
  };
  for (const product of PRODUCTS) {
    counts[product.cat] += 1;
  }
  return counts;
}

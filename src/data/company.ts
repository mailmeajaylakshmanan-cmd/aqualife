export interface OfficeLocation {
  id: "bangalore" | "trivandrum";
  label: string;
  tabLabel: string;
  city: string;
  state: string;
  streetAddress: string;
  postalCode: string;
  shortAddress: string;
  addressLines: string[];
  mapQuery: string;
  mapsUrl: string;
  embedUrl: string;
}

export interface ManufacturingPartner {
  num: string;
  mono: string;
  name: string;
  certification: string;
}

export interface QualityStep {
  num: string;
  title: string;
  description: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface CompanyValue {
  title: string;
  description: string;
}

export interface NamedContact {
  desk: string;
  role: string;
  email: string;
  description: string;
}

export const COMPANY = {
  name: "Aqualife Pharmaceuticals",
  tagline: "Elixir of life",
  foundedYear: 2002,
  headquartersCity: "Bangalore",
  email: "aqualifepharma@gmail.com",
  fieldProfessionalsCount: 120,
  southIndianStatesCount: 6,
  shortDescription:
    "A trusted South Indian pharmaceutical company since 2002, delivering high-quality, affordable medicines.",
  heroHeadline: "Quality medicines.",
  heroEmphasis: "Elixir of life.",
  heroDescription:
    "Aqualife Pharmaceuticals is a highly reputed South Indian pharmaceutical company trusted by healthcare professionals for safe, effective and affordable medicines.",
  storySummary:
    "Aqualife Pharmaceuticals began operations in Bangalore in 2002. Our commitment to quality, innovation and ethical practice has earned us a strong reputation among healthcare professionals and institutions across the region.",
  storyExtended:
    "We develop and deliver high-quality pharmaceutical products that meet strict standards of safety and efficacy. Over the years, dedication to excellence and patient-centric solutions has built us a loyal customer base and a strong market presence.",
  mission:
    "To deliver high-quality, affordable pharmaceutical products that improve human health and uphold the highest standards of care and safety for the communities we serve.",
  whatWeDo:
    "We specialise in developing and delivering pharmaceutical products that are safe and effective, with patient-centric solutions and dependable service.",
  reachSummary:
    "More than 120 field professionals make our medicines widely accessible and bring prompt service to healthcare providers and patients.",
  reachExtended:
    "Our field force of more than 120 professionals gives us a strong presence in every South Indian state. That means wide accessibility and prompt service for healthcare providers and patients.",
  ctaTitle: "Partner with Aqualife",
  ctaDescription:
    "Doctors, pharmacists, stockists and distributors across South India: let’s talk about our portfolio.",
  responseSla: "We usually reply within one business day.",
} as const;

export const BUSINESS_HOURS = "Mon – Sat, 9:30 AM – 6:00 PM IST";

export const MANAGING_DIRECTOR = {
  name: "Mr. Anil Kesavan",
  initials: "AK",
  title: "Managing Director",
  fullTitle: "Managing Director, Aqualife Pharmaceuticals",
  quote:
    "Our commitment is simple: to enhance human health through innovation, quality and trust.",
  visionQuote:
    "Guided by the vision of our Managing Director, Aqualife remains committed to enhancing human health through innovation, quality and trust.",
} as const;

export const SOUTH_INDIAN_STATES = [
  "Karnataka",
  "Kerala",
  "Tamil Nadu",
  "Andhra Pradesh",
  "Telangana",
  "Puducherry",
] as const;

export const OFFICES: OfficeLocation[] = [
  {
    id: "bangalore",
    label: "Head Office",
    tabLabel: "Bangalore Head Office",
    city: "Bangalore",
    state: "Karnataka",
    streetAddress:
      "#838/378/1B (Old #177/1), First Floor, Behind Mantri Elite, Dollars Colony, Off Bannerghatta Road",
    postalCode: "560076",
    shortAddress: "Off Bannerghatta Road, Bangalore – 560076",
    addressLines: [
      "Aqualife Pharmaceuticals",
      "#838/378/1B (Old #177/1), First Floor",
      "Behind Mantri Elite, Dollars Colony",
      "Off Bannerghatta Road, Bangalore – 560076",
    ],
    mapQuery: "Mantri Elite, Dollars Colony, Bannerghatta Road, Bangalore 560076",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Mantri+Elite,+Dollars+Colony,+Bannerghatta+Road,+Bangalore+560076",
    embedUrl:
      "https://maps.google.com/maps?q=Mantri%20Elite%2C%20Dollars%20Colony%2C%20Bannerghatta%20Road%2C%20Bangalore%20560076&z=15&output=embed",
  },
  {
    id: "trivandrum",
    label: "Kerala Regional Office",
    tabLabel: "Trivandrum Regional Office",
    city: "Trivandrum",
    state: "Kerala",
    streetAddress: "Padmalayam Complex, T.C. 7/512-5, Kanjirampara",
    postalCode: "695030",
    shortAddress: "Kanjirampara, Trivandrum – 695030",
    addressLines: [
      "Aqualife Pharmaceuticals",
      "Padmalayam Complex",
      "T.C. 7/512-5, Kanjirampara",
      "Trivandrum – 695 030",
    ],
    mapQuery: "Kanjirampara, Trivandrum, Kerala 695030",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kanjirampara,+Trivandrum,+Kerala+695030",
    embedUrl:
      "https://maps.google.com/maps?q=Kanjirampara%2C%20Trivandrum%2C%20Kerala%20695030&z=15&output=embed",
  },
];

export const PARTNERS: ManufacturingPartner[] = [
  {
    num: "01",
    mono: "LH",
    name: "Lifevision Healthcare",
    certification: "WHO-GMP Certified",
  },
  {
    num: "02",
    mono: "PB",
    name: "Phoenix Biologicals Pvt. Ltd.",
    certification: "WHO-GMP Certified",
  },
  {
    num: "03",
    mono: "AB",
    name: "Associated Biotech",
    certification: "WHO-GMP Certified",
  },
  {
    num: "04",
    mono: "SL",
    name: "Sangrose Laboratories",
    certification: "WHO-GMP Certified",
  },
  {
    num: "05",
    mono: "VP",
    name: "Vertex Pharma",
    certification: "WHO-GMP Certified",
  },
];

export const QUALITY_POLICY =
  "Aqualife Pharmaceuticals is committed to delivering safe, effective, and affordable formulations by partnering exclusively with WHO-GMP certified Indian manufacturers, enforcing documented batch release verification, and maintaining ethical standards across every South Indian market we serve.";

export const QUALITY_STEPS: QualityStep[] = [
  {
    num: "01",
    title: "Sourcing",
    description:
      "Active pharmaceutical ingredients and excipients are sourced through qualified, documented vendor controls.",
  },
  {
    num: "02",
    title: "Manufacturing partner",
    description:
      "Every formulation is produced exclusively at audited WHO-GMP certified partner facilities.",
  },
  {
    num: "03",
    title: "Testing",
    description:
      "Batches undergo in-process quality checks and analytical testing before final release.",
  },
  {
    num: "04",
    title: "Dispatch",
    description:
      "Controlled storage and prompt distribution through our 120+ field professionals across South India.",
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: "2002",
    title: "Founded in Bangalore",
    description:
      "Established under the leadership of Managing Director Mr. Anil Kesavan with a focus on quality, ethical marketing, and accessible medicines.",
  },
  {
    year: "WHO-GMP",
    title: "Certified Manufacturing Alliances",
    description:
      "Built long-term manufacturing partnerships with 5 WHO-GMP certified Indian facilities to ensure consistent batch quality.",
  },
  {
    year: "South India",
    title: "6-State Regional Network",
    description:
      "Expanded coverage across Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana, and Puducherry, supported by our Trivandrum Regional Office.",
  },
  {
    year: "Today",
    title: "120+ Field Professionals & 19 Formulations",
    description:
      "Serving clinicians, pharmacists, and trade partners across 7 key therapy areas with prompt regional supply.",
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    title: "Uncompromising Quality",
    description:
      "Every product is manufactured at WHO-GMP certified partner plants with documented quality checks from sourcing to release.",
  },
  {
    title: "Ethical Practice",
    description:
      "Transparent, scientifically grounded engagement with doctors, pharmacists, stockists, and institutional buyers.",
  },
  {
    title: "Patient-Centric Access",
    description:
      "Formulations designed to remain effective, dependable, and affordable for communities across South India.",
  },
];

export const NAMED_CONTACTS: NamedContact[] = [
  {
    desk: "Sales & Distribution Desk",
    role: "Stockist, Franchise & Trade Enquiries",
    email: "aqualifepharma@gmail.com",
    description:
      "For stockist onboarding, regional distribution, product availability, and institutional supply across South India.",
  },
  {
    desk: "Quality & Compliance Desk",
    role: "Quality Assurance, Pharmacovigilance & DPDP Requests",
    email: "aqualifepharma@gmail.com",
    description:
      "For WHO-GMP documentation queries, batch quality feedback, product information, or personal data requests.",
  },
];

export const WHO_GMP_POINTS = [
  "Controlled, documented manufacturing processes",
  "Qualified facilities and trained personnel",
  "Consistent product quality, batch after batch",
] as const;

export const COMPANY_COMMITMENTS = [
  "High-quality products that meet strict standards of safety and efficacy",
  "Patient-centric solutions at affordable prices",
  "Prompt service through a strong South Indian network",
] as const;

export const ENQUIRY_OPTIONS = [
  "Stockist / Distributor",
  "Franchise Partner",
  "Doctor / Healthcare professional",
  "Pharmacist / Chemist",
  "Manufacturing partner",
  "General Enquiry",
] as const;

export const DISCLAIMER = {
  title: "For healthcare professionals.",
  body: "Product information on this website is provided for registered medical practitioners, pharmacists and trade partners. Prescription medicines must be used only under the advice and supervision of a qualified doctor.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_THERAPY_LINKS = [
  { href: "/products?cat=cardio", label: "Cardiovascular" },
  { href: "/products?cat=gastro", label: "Gastroenterology" },
  { href: "/products?cat=uro", label: "Urology" },
  { href: "/products?cat=nutri", label: "Nutrition" },
  { href: "/products?cat=pain", label: "Pain & Inflammation" },
] as const;

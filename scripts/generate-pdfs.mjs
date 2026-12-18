import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(ROOT_DIR, "public", "assets", "docs");
const LOGO_PATH = path.join(ROOT_DIR, "public", "assets", "img", "logo.png");

// Brand palette (matches Aqualife clinical ice-blue & medical teal theme)
const COLORS = {
  navy: rgb(15 / 255, 34 / 255, 57 / 255), // #0f2239
  teal: rgb(61 / 255, 146 / 255, 171 / 255), // #3d92ab
  tealDark: rgb(45 / 255, 121 / 255, 144 / 255), // #2d7990
  ice: rgb(243 / 255, 248 / 255, 251 / 255), // #f3f8fb
  iceTint: rgb(234 / 255, 244 / 255, 248 / 255), // #eaf4f8
  slate: rgb(74 / 255, 93 / 255, 115 / 255), // #4a5d73
  muted: rgb(107 / 255, 124 / 255, 143 / 255), // #6b7c8f
  border: rgb(210 / 255, 226 / 255, 236 / 255), // #d2e2ec
  rowAlt: rgb(248 / 255, 251 / 255, 253 / 255),
  white: rgb(1, 1, 1),
  noticeBg: rgb(240 / 255, 247 / 255, 251 / 255),
};

const PAGE_WIDTH = 595.28; // A4
const PAGE_HEIGHT = 841.89; // A4
const MARGIN_X = 42;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const TOP_Y = PAGE_HEIGHT - 54;
const BOTTOM_MARGIN = 52;

// Verified Aqualife company data (sourced from src/data/company.ts)
const COMPANY_DATA = {
  name: "Aqualife Pharmaceuticals",
  tagline: "Elixir of life",
  foundedYear: 2002,
  email: "aqualifepharma@gmail.com",
  businessHours: "Mon - Sat, 9:30 AM - 6:00 PM IST",
  fieldProfessionals: "120+",
  statesCount: 6,
  managingDirector: {
    name: "Mr. Anil Kesavan",
    title: "Managing Director, Aqualife Pharmaceuticals",
    quote:
      "Our commitment is simple: to enhance human health through innovation, quality and trust.",
  },
  storySummary:
    "Aqualife Pharmaceuticals began operations in Bangalore in 2002. Our commitment to quality, innovation and ethical practice has earned us a strong reputation among healthcare professionals and institutions across the region.",
  mission:
    "To deliver high-quality, affordable pharmaceutical products that improve human health and uphold the highest standards of care and safety for the communities we serve.",
  qualityPolicy:
    "Aqualife Pharmaceuticals is committed to delivering safe, effective and affordable pharmaceutical formulations manufactured exclusively through WHO-GMP certified facilities. Every product follows controlled, documented manufacturing processes, qualified facility standards, trained personnel oversight and batch-level quality assurance controls prior to market release.",
  whoGmpPoints: [
    "Controlled, documented manufacturing processes",
    "Qualified facilities and trained personnel",
    "Consistent product quality, batch after batch",
  ],
  states: [
    { name: "Karnataka", note: "Head Office - Bangalore" },
    { name: "Kerala", note: "Regional Office - Trivandrum" },
    { name: "Tamil Nadu", note: "Dedicated Field Network" },
    { name: "Andhra Pradesh", note: "Dedicated Field Network" },
    { name: "Telangana", note: "Dedicated Field Network" },
    { name: "Puducherry", note: "Regional Coverage" },
  ],
  offices: [
    {
      label: "Head Office (Bangalore)",
      lines: [
        "Aqualife Pharmaceuticals",
        "#838/378/1B (Old #177/1), First Floor",
        "Behind Mantri Elite, Dollars Colony",
        "Off Bannerghatta Road, Bangalore - 560076",
        "Karnataka, India",
      ],
    },
    {
      label: "Kerala Regional Office (Trivandrum)",
      lines: [
        "Aqualife Pharmaceuticals",
        "Padmalayam Complex",
        "T.C. 7/512-5, Kanjirampara",
        "Trivandrum - 695 030",
        "Kerala, India",
      ],
    },
  ],
  qualitySteps: [
    {
      num: "01",
      title: "Sourcing",
      description:
        "Active pharmaceutical ingredients (APIs), excipients and packaging components are sourced through vetted vendors aligned with pharmacopoeial standards.",
    },
    {
      num: "02",
      title: "Manufacturing Partner",
      description:
        "Formulations are produced exclusively by WHO-GMP certified partner facilities under standardised, documented batch manufacturing protocols.",
    },
    {
      num: "03",
      title: "Quality Testing",
      description:
        "In-process controls and finished-product GMP quality testing verify identity, strength, uniformity and stability before batch release.",
    },
    {
      num: "04",
      title: "Dispatch",
      description:
        "Released batches are held under controlled storage and distributed promptly across 6 South Indian states via 120+ field professionals.",
    },
  ],
  partners: [
    {
      num: "01",
      name: "Lifevision Healthcare",
      certification: "WHO-GMP Certified",
      scope: "Formulation manufacturing under documented WHO-GMP quality systems",
    },
    {
      num: "02",
      name: "Phoenix Biologicals Pvt. Ltd.",
      certification: "WHO-GMP Certified",
      scope: "Standardised pharmaceutical formulation production and batch QC",
    },
    {
      num: "03",
      name: "Associated Biotech",
      certification: "WHO-GMP Certified",
      scope: "Controlled solid dosage manufacturing under GMP compliance",
    },
    {
      num: "04",
      name: "Sangrose Laboratories",
      certification: "WHO-GMP Certified",
      scope: "Finished pharmaceutical formulation manufacturing and release testing",
    },
    {
      num: "05",
      name: "Vertex Pharma",
      certification: "WHO-GMP Certified",
      scope: "GMP-compliant formulation manufacturing supporting portfolio supply",
    },
  ],
};

// Verified Aqualife therapeutic categories & all 19 products (sourced from src/data/products.ts)
const CATEGORIES = [
  {
    key: "cardio",
    name: "Cardiovascular",
    subtitle: "Statins, ARBs & calcium channel blockers",
  },
  {
    key: "gastro",
    name: "Gastroenterology",
    subtitle: "Acid control, prokinetics & probiotics",
  },
  {
    key: "nutri",
    name: "Nutrition & Supplements",
    subtitle: "Bone health, iron & multivitamins",
  },
  {
    key: "uro",
    name: "Urology",
    subtitle: "Tamsulosin & dutasteride therapy",
  },
  {
    key: "pain",
    name: "Pain & Inflammation",
    subtitle: "Topical analgesic & corticosteroid",
  },
  {
    key: "infect",
    name: "Anti-infectives",
    subtitle: "Urinary tract anti-infective",
  },
  {
    key: "resp",
    name: "Respiratory & Allergy",
    subtitle: "Montelukast + levocetirizine",
  },
];

const PRODUCTS = [
  {
    name: "ADEFLA",
    desc: "Deflazacort 6 mg Tablets",
    pack: "Strip of 10's",
    cat: "pain",
    form: "Tablet",
  },
  {
    name: "AQUALIP",
    desc: "Atorvastatin 10 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "AQUALIP 20",
    desc: "Atorvastatin 20 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "AQUALIP-40",
    desc: "Atorvastatin 40 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "CILLY",
    desc: "Cilnidipine Tablets IP 10 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "CILLY-T",
    desc: "Cilnidipine (10 mg) + Telmisartan (40 mg) Tablets",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "FLOAID-TD",
    desc: "Tamsulosin Hydrochloride (0.4 mg) + Dutasteride (0.5 mg)",
    pack: "Strip of 10's",
    cat: "uro",
    form: "Capsule",
  },
  {
    name: "FLOAID-T",
    desc: "Tamsulosin Hydrochloride (0.4 mg)",
    pack: "Strip of 10's",
    cat: "uro",
    form: "Capsule",
  },
  {
    name: "Forpain gel",
    desc: "Thiocolchicoside 0.125%, Diclofenac 1.16%, Methyl Salicylate 10%, Linseed Oil 3% and Menthol 5%",
    pack: "20 gm",
    cat: "pain",
    form: "Gel",
  },
  {
    name: "INUTI",
    desc: "Nitrofurantoin (SR) Tablets 100 mg",
    pack: "Strip of 10's",
    cat: "infect",
    form: "Tablet",
  },
  {
    name: "MONTIXEL",
    desc: "Montelukast Sodium 10 mg + Levocetirizine 5 mg Tablets",
    pack: "Strip of 10's",
    cat: "resp",
    form: "Tablet",
  },
  {
    name: "OPPI",
    desc: "Rabeprazole Sodium Tablets - 20 mg",
    pack: "Strip of 10's",
    cat: "gastro",
    form: "Tablet",
  },
  {
    name: "OPPI - RD",
    desc: "Rabeprazole Sodium (20 mg) + Domperidone 30 mg Capsules",
    pack: "Strip of 10's",
    cat: "gastro",
    form: "Capsule",
  },
  {
    name: "OSTEOSUPP PLUS",
    desc: "Calcium Citrate Malate (1350 mg) + Vitamin D3 (1000 IU) + Magnesium (100 mg) + Zinc (7.5 mg) + Methylcobalamin (750 mcg)",
    pack: "Strip of 10's",
    cat: "nutri",
    form: "Tablet",
  },
  {
    name: "PROBOTIX",
    desc: "Probiotic 2 Billion",
    pack: "Strip of 10's",
    cat: "gastro",
    form: "Capsule",
  },
  {
    name: "REDBANK",
    desc: "Ferrous Bisglycinate 300 mg eq. to Elemental Iron 60 mg + Zinc Bisglycinate eq. to Elemental Zinc 15 mg + Folic Acid 1 mg + Vitamin B12 5 mcg",
    pack: "Strip of 10's",
    cat: "nutri",
    form: "Tablet",
  },
  {
    name: "Tilly-20",
    desc: "Telmisartan 20 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "Tilly-40",
    desc: "Telmisartan 40 mg",
    pack: "Strip of 10's",
    cat: "cardio",
    form: "Tablet",
  },
  {
    name: "VINTAGE",
    desc: "Multivitamin Multimineral with Glutamic Acid Tablets",
    pack: "Strip of 10's",
    cat: "nutri",
    form: "Tablet",
  },
];

function sanitizeWinAnsi(text) {
  return String(text)
    .replace(/\u2192/g, "->")
    .replace(/\u2013|\u2014/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"');
}

function wrapText(text, font, fontSize, maxWidth) {
  const clean = sanitizeWinAnsi(text).trim();
  if (!clean) return [""];
  const words = clean.split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      // If a single token is wider than maxWidth, break it cleanly
      if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
        let part = "";
        for (const ch of word) {
          const nextPart = part + ch;
          if (font.widthOfTextAtSize(nextPart, fontSize) <= maxWidth) {
            part = nextPart;
          } else {
            if (part) lines.push(part);
            part = ch;
          }
        }
        current = part;
      } else {
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

class PdfBuilder {
  constructor(pdfDoc, fonts, logoImage, docTitle) {
    this.pdfDoc = pdfDoc;
    this.regular = fonts.regular;
    this.bold = fonts.bold;
    this.logoImage = logoImage;
    this.docTitle = sanitizeWinAnsi(docTitle);
    this.page = null;
    this.y = TOP_Y;
    this.addPage(true);
  }

  addPage(isFirstPage = false) {
    this.page = this.pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    if (isFirstPage) {
      this.y = PAGE_HEIGHT - 28;
    } else {
      this.drawRunningHeader();
      this.y = TOP_Y - 12;
    }
    return this.page;
  }

  ensureSpace(requiredHeight) {
    if (this.y - requiredHeight < BOTTOM_MARGIN) {
      this.addPage(false);
      return true;
    }
    return false;
  }

  drawRunningHeader() {
    const p = this.page;
    p.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - 6,
      width: PAGE_WIDTH,
      height: 6,
      color: COLORS.navy,
    });
    p.drawText(sanitizeWinAnsi(COMPANY_DATA.name.toUpperCase()), {
      x: MARGIN_X,
      y: PAGE_HEIGHT - 28,
      size: 8.5,
      font: this.bold,
      color: COLORS.navy,
    });
    const rightWidth = this.regular.widthOfTextAtSize(this.docTitle, 8.5);
    p.drawText(this.docTitle, {
      x: PAGE_WIDTH - MARGIN_X - rightWidth,
      y: PAGE_HEIGHT - 28,
      size: 8.5,
      font: this.regular,
      color: COLORS.tealDark,
    });
    p.drawLine({
      start: { x: MARGIN_X, y: PAGE_HEIGHT - 36 },
      end: { x: PAGE_WIDTH - MARGIN_X, y: PAGE_HEIGHT - 36 },
      thickness: 0.75,
      color: COLORS.border,
    });
  }

  drawHeroBanner({ badge, title, subtitle }) {
    const p = this.page;
    const bannerTop = PAGE_HEIGHT - 22;
    const bannerHeight = 94;
    const bannerY = bannerTop - bannerHeight;

    // Top navy accent strip across entire page width
    p.drawRectangle({
      x: 0,
      y: PAGE_HEIGHT - 8,
      width: PAGE_WIDTH,
      height: 8,
      color: COLORS.navy,
    });

    // Crisp ice-blue hero card with teal bottom border
    p.drawRectangle({
      x: MARGIN_X,
      y: bannerY,
      width: CONTENT_WIDTH,
      height: bannerHeight,
      color: COLORS.ice,
      borderColor: COLORS.border,
      borderWidth: 1,
    });
    p.drawRectangle({
      x: MARGIN_X,
      y: bannerY,
      width: CONTENT_WIDTH,
      height: 3.5,
      color: COLORS.teal,
    });

    // Logo card on the right or left — put clean white pill left with logo
    let textStartX = MARGIN_X + 16;
    if (this.logoImage) {
      const logoBoxW = 104;
      const logoBoxH = 52;
      const logoBoxX = PAGE_WIDTH - MARGIN_X - logoBoxW - 14;
      const logoBoxY = bannerY + (bannerHeight - logoBoxH) / 2;
      p.drawRectangle({
        x: logoBoxX,
        y: logoBoxY,
        width: logoBoxW,
        height: logoBoxH,
        color: COLORS.white,
        borderColor: COLORS.border,
        borderWidth: 0.75,
      });
      const dims = this.logoImage.scaleToFit(logoBoxW - 12, logoBoxH - 10);
      p.drawImage(this.logoImage, {
        x: logoBoxX + (logoBoxW - dims.width) / 2,
        y: logoBoxY + (logoBoxH - dims.height) / 2,
        width: dims.width,
        height: dims.height,
      });
    }

    // Pill badge
    const badgeText = sanitizeWinAnsi(badge.toUpperCase());
    const badgeW = this.bold.widthOfTextAtSize(badgeText, 7.5) + 14;
    p.drawRectangle({
      x: textStartX,
      y: bannerTop - 25,
      width: badgeW,
      height: 15,
      color: COLORS.teal,
    });
    p.drawText(badgeText, {
      x: textStartX + 7,
      y: bannerTop - 20.5,
      size: 7.5,
      font: this.bold,
      color: COLORS.white,
    });

    // Main title
    p.drawText(sanitizeWinAnsi(title), {
      x: textStartX,
      y: bannerTop - 48,
      size: 18.5,
      font: this.bold,
      color: COLORS.navy,
    });

    // Subtitle
    const maxSubW = this.logoImage ? CONTENT_WIDTH - 148 : CONTENT_WIDTH - 32;
    const subLines = wrapText(subtitle, this.regular, 9.2, maxSubW);
    let subY = bannerTop - 64;
    for (const line of subLines.slice(0, 2)) {
      p.drawText(line, {
        x: textStartX,
        y: subY,
        size: 9.2,
        font: this.regular,
        color: COLORS.slate,
      });
      subY -= 12;
    }

    this.y = bannerY - 11;
  }

  drawSectionTitle(title, subtitle = "") {
    this.ensureSpace(subtitle ? 40 : 28);
    const p = this.page;
    p.drawRectangle({
      x: MARGIN_X,
      y: this.y - 14,
      width: 4,
      height: 14,
      color: COLORS.teal,
    });
    p.drawText(sanitizeWinAnsi(title), {
      x: MARGIN_X + 10,
      y: this.y - 11.5,
      size: 12.5,
      font: this.bold,
      color: COLORS.navy,
    });
    this.y -= 18;
    if (subtitle) {
      p.drawText(sanitizeWinAnsi(subtitle), {
        x: MARGIN_X + 10,
        y: this.y - 6,
        size: 8.8,
        font: this.regular,
        color: COLORS.muted,
      });
      this.y -= 14;
    }
    this.y -= 4;
  }

  drawCalloutBox(title, body, { bgColor = COLORS.noticeBg, accentColor = COLORS.tealDark } = {}) {
    const paddingX = 12;
    const paddingY = 9;
    const bodyLines = wrapText(body, this.regular, 8.5, CONTENT_WIDTH - paddingX * 2 - 4);
    const boxHeight = paddingY * 2 + 13 + bodyLines.length * 11.5;
    this.ensureSpace(boxHeight + 8);

    const p = this.page;
    const boxY = this.y - boxHeight;
    p.drawRectangle({
      x: MARGIN_X,
      y: boxY,
      width: CONTENT_WIDTH,
      height: boxHeight,
      color: bgColor,
      borderColor: COLORS.border,
      borderWidth: 0.75,
    });
    p.drawRectangle({
      x: MARGIN_X,
      y: boxY,
      width: 3.5,
      height: boxHeight,
      color: accentColor,
    });

    p.drawText(sanitizeWinAnsi(title), {
      x: MARGIN_X + paddingX + 2,
      y: this.y - paddingY - 8,
      size: 9,
      font: this.bold,
      color: COLORS.navy,
    });

    let lineY = this.y - paddingY - 22;
    for (const line of bodyLines) {
      p.drawText(line, {
        x: MARGIN_X + paddingX + 2,
        y: lineY,
        size: 8.5,
        font: this.regular,
        color: COLORS.slate,
      });
      lineY -= 11.5;
    }

    this.y = boxY - 12;
  }

  drawTwoColumnOffices() {
    const gap = 12;
    const colW = (CONTENT_WIDTH - gap) / 2;
    const boxH = 86;
    this.ensureSpace(boxH + 10);

    const p = this.page;
    const boxY = this.y - boxH;

    COMPANY_DATA.offices.forEach((office, idx) => {
      const x = MARGIN_X + idx * (colW + gap);
      p.drawRectangle({
        x,
        y: boxY,
        width: colW,
        height: boxH,
        color: COLORS.white,
        borderColor: COLORS.border,
        borderWidth: 0.75,
      });
      p.drawRectangle({
        x,
        y: boxY + boxH - 19,
        width: colW,
        height: 19,
        color: COLORS.iceTint,
      });
      p.drawText(sanitizeWinAnsi(office.label), {
        x: x + 10,
        y: boxY + boxH - 13,
        size: 8.6,
        font: this.bold,
        color: COLORS.navy,
      });

      let lineY = boxY + boxH - 31;
      for (const line of office.lines) {
        p.drawText(sanitizeWinAnsi(line), {
          x: x + 10,
          y: lineY,
          size: 8,
          font: this.regular,
          color: COLORS.slate,
        });
        lineY -= 10.8;
      }
    });

    this.y = boxY - 6;

    // Compact contact strip beneath offices
    const stripH = 20;
    this.ensureSpace(stripH + 8);
    const stripY = this.y - stripH;
    this.page.drawRectangle({
      x: MARGIN_X,
      y: stripY,
      width: CONTENT_WIDTH,
      height: stripH,
      color: COLORS.navy,
    });
    const contactText = sanitizeWinAnsi(
      `Trade & Clinical Desk: ${COMPANY_DATA.email}   |   Business Hours: ${COMPANY_DATA.businessHours}   |   Est. ${COMPANY_DATA.foundedYear}`
    );
    this.page.drawText(contactText, {
      x: MARGIN_X + 12,
      y: stripY + 6.5,
      size: 8.1,
      font: this.bold,
      color: COLORS.white,
    });
    this.y = stripY - 12;
  }

  finalizeFooters() {
    const pages = this.pdfDoc.getPages();
    const total = pages.length;
    pages.forEach((p, idx) => {
      p.drawLine({
        start: { x: MARGIN_X, y: 38 },
        end: { x: PAGE_WIDTH - MARGIN_X, y: 38 },
        thickness: 0.6,
        color: COLORS.border,
      });
      p.drawText(
        sanitizeWinAnsi(
          "Aqualife Pharmaceuticals  |  For Healthcare Professionals & Trade Partners  |  aqualifepharma@gmail.com"
        ),
        {
          x: MARGIN_X,
          y: 25,
          size: 7.5,
          font: this.regular,
          color: COLORS.muted,
        }
      );
      const pageLabel = `Page ${idx + 1} of ${total}`;
      const labelW = this.bold.widthOfTextAtSize(pageLabel, 7.5);
      p.drawText(pageLabel, {
        x: PAGE_WIDTH - MARGIN_X - labelW,
        y: 25,
        size: 7.5,
        font: this.bold,
        color: COLORS.navy,
      });
    });
  }
}

async function loadLogo(pdfDoc) {
  try {
    const bytes = await fs.readFile(LOGO_PATH);
    return await pdfDoc.embedPng(bytes);
  } catch {
    return null;
  }
}

async function generateProductCatalogue() {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Aqualife Pharmaceuticals - Product Catalogue");
  pdfDoc.setAuthor("Aqualife Pharmaceuticals");
  pdfDoc.setSubject("Pharmaceutical Product Catalogue for Healthcare Professionals & Trade Partners");

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const logo = await loadLogo(pdfDoc);

  const builder = new PdfBuilder(
    pdfDoc,
    { regular, bold },
    logo,
    "Product Catalogue | 19 Formulations"
  );

  builder.drawHeroBanner({
    badge: "Clinical Product Catalogue",
    title: "Aqualife Pharmaceuticals",
    subtitle:
      "Elixir of life  |  Established 2002 in Bangalore  |  19 Formulations Across 7 Therapeutic Areas",
  });

  builder.drawCalloutBox(
    "Compliance Notice: For Healthcare Professionals & Trade Partners",
    "Product information in this catalogue is provided solely for registered medical practitioners, pharmacists, stockists and trade partners. Prescription medicines must be dispensed and used only under the advice and supervision of a qualified medical practitioner. All formulations are sourced through WHO-GMP certified manufacturing partners."
  );

  builder.drawSectionTitle("Corporate Offices & Trade Contact");
  builder.drawTwoColumnOffices();

  // Summary of 7 therapy areas
  builder.drawSectionTitle(
    "Therapeutic Portfolio Overview (7 Therapy Areas, 19 Products)",
    "Complete range grouped across 7 core clinical categories"
  );

  const summaryCols = [
    { label: "Therapy Area", x: MARGIN_X, w: 150 },
    { label: "Clinical Scope", x: MARGIN_X + 150, w: 280 },
    { label: "Formulations", x: MARGIN_X + 430, w: CONTENT_WIDTH - 430 },
  ];

  // Draw summary table header
  const drawSummaryHeader = () => {
    const p = builder.page;
    const h = 20;
    const y = builder.y - h;
    p.drawRectangle({
      x: MARGIN_X,
      y,
      width: CONTENT_WIDTH,
      height: h,
      color: COLORS.navy,
    });
    for (const col of summaryCols) {
      p.drawText(col.label, {
        x: col.x + 8,
        y: y + 6.5,
        size: 8.2,
        font: bold,
        color: COLORS.white,
      });
    }
    builder.y = y;
  };

  builder.ensureSpace(19 + CATEGORIES.length * 17.5 + 10);
  drawSummaryHeader();

  CATEGORIES.forEach((cat, idx) => {
    const count = PRODUCTS.filter((p) => p.cat === cat.key).length;
    const rowH = 17.5;
    if (builder.ensureSpace(rowH)) {
      drawSummaryHeader();
    }
    const y = builder.y - rowH;
    const p = builder.page;
    p.drawRectangle({
      x: MARGIN_X,
      y,
      width: CONTENT_WIDTH,
      height: rowH,
      color: idx % 2 === 0 ? COLORS.white : COLORS.rowAlt,
      borderColor: COLORS.border,
      borderWidth: 0.5,
    });
    p.drawText(sanitizeWinAnsi(cat.name), {
      x: summaryCols[0].x + 8,
      y: y + 6,
      size: 8.3,
      font: bold,
      color: COLORS.navy,
    });
    p.drawText(sanitizeWinAnsi(cat.subtitle), {
      x: summaryCols[1].x + 8,
      y: y + 6,
      size: 8.2,
      font: regular,
      color: COLORS.slate,
    });
    p.drawText(`${count} ${count === 1 ? "formulation" : "formulations"}`, {
      x: summaryCols[2].x + 8,
      y: y + 6,
      size: 8.2,
      font: bold,
      color: COLORS.tealDark,
    });
    builder.y = y;
  });

  builder.y -= 12;

  // Complete product listing grouped by therapy area
  builder.drawSectionTitle(
    "Complete Product Directory (19 Formulations)",
    "Listed alphabetically by brand within each therapeutic category"
  );

  const prodCols = [
    { label: "Brand Name", x: MARGIN_X, w: 112 },
    { label: "Generic Composition & Strength", x: MARGIN_X + 112, w: 256 },
    { label: "Dosage Form", x: MARGIN_X + 368, w: 68 },
    { label: "Pack Size", x: MARGIN_X + 436, w: CONTENT_WIDTH - 436 },
  ];

  const drawProductTableHeader = () => {
    const p = builder.page;
    const h = 17.5;
    const y = builder.y - h;
    p.drawRectangle({
      x: MARGIN_X,
      y,
      width: CONTENT_WIDTH,
      height: h,
      color: COLORS.navy,
    });
    for (const col of prodCols) {
      p.drawText(col.label, {
        x: col.x + 7,
        y: y + 5.5,
        size: 8,
        font: bold,
        color: COLORS.white,
      });
    }
    builder.y = y;
  };

  for (const cat of CATEGORIES) {
    const items = PRODUCTS.filter((p) => p.cat === cat.key);
    const firstDescLines = wrapText(items[0].desc, regular, 8.1, prodCols[1].w - 14);
    const firstRowH = Math.max(18, firstDescLines.length * 10 + 7);

    // Keep category banner + table header + at least first row together
    builder.ensureSpace(22 + 17.5 + firstRowH + 5);

    // Category sub-header bar
    const catBarH = 20;
    const catY = builder.y - catBarH;
    builder.page.drawRectangle({
      x: MARGIN_X,
      y: catY,
      width: CONTENT_WIDTH,
      height: catBarH,
      color: COLORS.iceTint,
      borderColor: COLORS.teal,
      borderWidth: 0.75,
    });
    builder.page.drawRectangle({
      x: MARGIN_X,
      y: catY,
      width: 4,
      height: catBarH,
      color: COLORS.teal,
    });
    builder.page.drawText(
      sanitizeWinAnsi(`${cat.name}  -  ${cat.subtitle}`),
      {
        x: MARGIN_X + 11,
        y: catY + 6.5,
        size: 8.8,
        font: bold,
        color: COLORS.navy,
      }
    );
    const countTxt = `${items.length} ${items.length === 1 ? "Product" : "Products"}`;
    const countW = bold.widthOfTextAtSize(countTxt, 8);
    builder.page.drawText(countTxt, {
      x: PAGE_WIDTH - MARGIN_X - countW - 9,
      y: catY + 6.5,
      size: 8,
      font: bold,
      color: COLORS.tealDark,
    });
    builder.y = catY;

    drawProductTableHeader();

    items.forEach((item, idx) => {
      const descLines = wrapText(item.desc, regular, 8.1, prodCols[1].w - 14);
      const rowH = Math.max(18, descLines.length * 10 + 7);

      if (builder.ensureSpace(rowH)) {
        // Redraw mini continuation header on new page
        const contH = 16;
        const contY = builder.y - contH;
        builder.page.drawRectangle({
          x: MARGIN_X,
          y: contY,
          width: CONTENT_WIDTH,
          height: contH,
          color: COLORS.iceTint,
        });
        builder.page.drawText(sanitizeWinAnsi(`${cat.name} (continued)`), {
          x: MARGIN_X + 8,
          y: contY + 5,
          size: 8.1,
          font: bold,
          color: COLORS.navy,
        });
        builder.y = contY;
        drawProductTableHeader();
      }

      const rowY = builder.y - rowH;
      const p = builder.page;
      p.drawRectangle({
        x: MARGIN_X,
        y: rowY,
        width: CONTENT_WIDTH,
        height: rowH,
        color: idx % 2 === 0 ? COLORS.white : COLORS.rowAlt,
        borderColor: COLORS.border,
        borderWidth: 0.5,
      });

      const topTextY = builder.y - 11.5;
      p.drawText(sanitizeWinAnsi(item.name), {
        x: prodCols[0].x + 7,
        y: topTextY,
        size: 8.3,
        font: bold,
        color: COLORS.navy,
      });

      let dY = topTextY;
      for (const line of descLines) {
        p.drawText(line, {
          x: prodCols[1].x + 7,
          y: dY,
          size: 8.1,
          font: regular,
          color: COLORS.slate,
        });
        dY -= 10;
      }

      p.drawText(sanitizeWinAnsi(item.form), {
        x: prodCols[2].x + 7,
        y: topTextY,
        size: 8.1,
        font: regular,
        color: COLORS.slate,
      });

      p.drawText(sanitizeWinAnsi(item.pack), {
        x: prodCols[3].x + 7,
        y: topTextY,
        size: 8.1,
        font: bold,
        color: COLORS.tealDark,
      });

      builder.y = rowY;
    });

    builder.y -= 7;
  }

  builder.drawCalloutBox(
    "Stockist, Franchise & Institutional Enquiries",
    `Supported by ${COMPANY_DATA.fieldProfessionals} field professionals across ${COMPANY_DATA.statesCount} South Indian states (Karnataka, Kerala, Tamil Nadu, Andhra Pradesh, Telangana and Puducherry). For trade pricing, institutional supply or medical information enquiries, email ${COMPANY_DATA.email} (${COMPANY_DATA.businessHours}).`,
    { bgColor: COLORS.ice, accentColor: COLORS.navy }
  );

  builder.finalizeFooters();
  const pdfBytes = await pdfDoc.save();
  const outPath = path.join(OUTPUT_DIR, "aqualife-product-catalogue.pdf");
  await fs.writeFile(outPath, pdfBytes);
  return { outPath, size: pdfBytes.length };
}

async function generateQualityProfile() {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Aqualife Pharmaceuticals - Company & Quality Profile");
  pdfDoc.setAuthor("Aqualife Pharmaceuticals");
  pdfDoc.setSubject("Company Overview, Quality Policy, WHO-GMP Partners & South India Network");

  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const logo = await loadLogo(pdfDoc);

  const builder = new PdfBuilder(
    pdfDoc,
    { regular, bold },
    logo,
    "Company & Quality Profile"
  );

  builder.drawHeroBanner({
    badge: "Company & Quality Profile",
    title: "Aqualife Pharmaceuticals",
    subtitle:
      "Elixir of life  |  Founded 2002  |  WHO-GMP Manufacturing Governance & South India Network",
  });

  // 4 Key Stats Row
  const statGap = 8;
  const statW = (CONTENT_WIDTH - statGap * 3) / 4;
  const statH = 48;
  builder.ensureSpace(statH + 14);
  const statY = builder.y - statH;
  const stats = [
    { value: "2002", label: "Founded in Bangalore" },
    { value: "5 Partners", label: "WHO-GMP Certified" },
    { value: "19 Products", label: "7 Therapy Areas" },
    { value: "6 States | 120+", label: "South India Field Force" },
  ];
  stats.forEach((st, idx) => {
    const x = MARGIN_X + idx * (statW + statGap);
    builder.page.drawRectangle({
      x,
      y: statY,
      width: statW,
      height: statH,
      color: COLORS.white,
      borderColor: COLORS.border,
      borderWidth: 0.75,
    });
    builder.page.drawRectangle({
      x,
      y: statY + statH - 3,
      width: statW,
      height: 3,
      color: COLORS.teal,
    });
    builder.page.drawText(sanitizeWinAnsi(st.value), {
      x: x + 10,
      y: statY + 23,
      size: 12.5,
      font: bold,
      color: COLORS.navy,
    });
    builder.page.drawText(sanitizeWinAnsi(st.label), {
      x: x + 10,
      y: statY + 9,
      size: 8,
      font: regular,
      color: COLORS.muted,
    });
  });
  builder.y = statY - 16;

  // Company Overview & Leadership
  builder.drawSectionTitle("Company Overview & Leadership");
  const overviewLines = wrapText(COMPANY_DATA.storySummary, regular, 9, CONTENT_WIDTH);
  const missionLines = wrapText(`Mission: ${COMPANY_DATA.mission}`, regular, 9, CONTENT_WIDTH);
  builder.ensureSpace((overviewLines.length + missionLines.length) * 12.5 + 56);

  for (const line of overviewLines) {
    builder.page.drawText(line, {
      x: MARGIN_X,
      y: builder.y - 8,
      size: 9,
      font: regular,
      color: COLORS.slate,
    });
    builder.y -= 12.5;
  }
  builder.y -= 4;
  for (const line of missionLines) {
    builder.page.drawText(line, {
      x: MARGIN_X,
      y: builder.y - 8,
      size: 9,
      font: regular,
      color: COLORS.slate,
    });
    builder.y -= 12.5;
  }
  builder.y -= 6;

  builder.drawCalloutBox(
    `${COMPANY_DATA.managingDirector.name} - ${COMPANY_DATA.managingDirector.title}`,
    `"${COMPANY_DATA.managingDirector.quote}"`,
    { bgColor: COLORS.iceTint, accentColor: COLORS.navy }
  );

  // Quality Policy
  builder.drawSectionTitle("Quality Policy");
  builder.drawCalloutBox(
    "Commitment to WHO-GMP Standards",
    `${COMPANY_DATA.qualityPolicy} Core Pillars: (1) ${COMPANY_DATA.whoGmpPoints[0]}; (2) ${COMPANY_DATA.whoGmpPoints[1]}; (3) ${COMPANY_DATA.whoGmpPoints[2]}.`
  );

  // 4-Step Quality Process
  builder.drawSectionTitle(
    "4-Step Quality Assurance Process",
    "Sourcing -> Manufacturing Partner -> Quality Testing -> Dispatch"
  );

  const stepGap = 10;
  const stepW = (CONTENT_WIDTH - stepGap) / 2;
  for (let i = 0; i < COMPANY_DATA.qualitySteps.length; i += 2) {
    const pair = COMPANY_DATA.qualitySteps.slice(i, i + 2);
    const maxDescLines = Math.max(
      ...pair.map((s) => wrapText(s.description, regular, 8.2, stepW - 22).length)
    );
    const cardH = 34 + maxDescLines * 11;
    builder.ensureSpace(cardH + 10);
    const cardY = builder.y - cardH;

    pair.forEach((step, idx) => {
      const x = MARGIN_X + idx * (stepW + stepGap);
      builder.page.drawRectangle({
        x,
        y: cardY,
        width: stepW,
        height: cardH,
        color: COLORS.white,
        borderColor: COLORS.border,
        borderWidth: 0.75,
      });
      builder.page.drawRectangle({
        x,
        y: cardY + cardH - 22,
        width: stepW,
        height: 22,
        color: COLORS.iceTint,
      });
      builder.page.drawText(sanitizeWinAnsi(`${step.num}  |  ${step.title}`), {
        x: x + 10,
        y: cardY + cardH - 14.5,
        size: 9,
        font: bold,
        color: COLORS.navy,
      });
      const lines = wrapText(step.description, regular, 8.2, stepW - 20);
      let lY = cardY + cardH - 35;
      for (const line of lines) {
        builder.page.drawText(line, {
          x: x + 10,
          y: lY,
          size: 8.2,
          font: regular,
          color: COLORS.slate,
        });
        lY -= 11;
      }
    });

    builder.y = cardY - 10;
  }

  builder.y -= 4;

  // 5 WHO-GMP Certified Manufacturing Partners
  builder.drawSectionTitle(
    "WHO-GMP Certified Manufacturing Partners (5 Partners)",
    "All formulations are manufactured through qualified WHO-GMP certified partner facilities"
  );

  const partnerCols = [
    { label: "#", x: MARGIN_X, w: 30 },
    { label: "Manufacturing Partner", x: MARGIN_X + 30, w: 165 },
    { label: "Certification", x: MARGIN_X + 195, w: 105 },
    { label: "Quality Scope", x: MARGIN_X + 300, w: CONTENT_WIDTH - 300 },
  ];

  const drawPartnerHeader = () => {
    const h = 19;
    const y = builder.y - h;
    builder.page.drawRectangle({
      x: MARGIN_X,
      y,
      width: CONTENT_WIDTH,
      height: h,
      color: COLORS.navy,
    });
    for (const col of partnerCols) {
      builder.page.drawText(col.label, {
        x: col.x + 7,
        y: y + 6,
        size: 8,
        font: bold,
        color: COLORS.white,
      });
    }
    builder.y = y;
  };

  builder.ensureSpace(19 + 30);
  drawPartnerHeader();

  COMPANY_DATA.partners.forEach((partner, idx) => {
    const scopeLines = wrapText(partner.scope, regular, 8.1, partnerCols[3].w - 14);
    const rowH = Math.max(22, scopeLines.length * 10.5 + 10);
    if (builder.ensureSpace(rowH)) {
      drawPartnerHeader();
    }
    const rowY = builder.y - rowH;
    builder.page.drawRectangle({
      x: MARGIN_X,
      y: rowY,
      width: CONTENT_WIDTH,
      height: rowH,
      color: idx % 2 === 0 ? COLORS.white : COLORS.rowAlt,
      borderColor: COLORS.border,
      borderWidth: 0.5,
    });

    const topTextY = builder.y - 13;
    builder.page.drawText(partner.num, {
      x: partnerCols[0].x + 7,
      y: topTextY,
      size: 8.3,
      font: bold,
      color: COLORS.tealDark,
    });
    builder.page.drawText(sanitizeWinAnsi(partner.name), {
      x: partnerCols[1].x + 7,
      y: topTextY,
      size: 8.4,
      font: bold,
      color: COLORS.navy,
    });
    builder.page.drawText(sanitizeWinAnsi(partner.certification), {
      x: partnerCols[2].x + 7,
      y: topTextY,
      size: 8.1,
      font: bold,
      color: COLORS.tealDark,
    });
    let sY = topTextY;
    for (const line of scopeLines) {
      builder.page.drawText(line, {
        x: partnerCols[3].x + 7,
        y: sY,
        size: 8.1,
        font: regular,
        color: COLORS.slate,
      });
      sY -= 10.5;
    }
    builder.y = rowY;
  });

  builder.y -= 8;
  const partnerNote =
    "Documentation Note: Batch Certificates of Analysis (CoA) and partner qualification records are furnished to authorised institutional buyers and regulatory enquiries upon formal request.";
  const noteLines = wrapText(partnerNote, regular, 7.9, CONTENT_WIDTH);
  builder.ensureSpace(noteLines.length * 10.5 + 8);
  for (const line of noteLines) {
    builder.page.drawText(line, {
      x: MARGIN_X,
      y: builder.y - 8,
      size: 7.9,
      font: regular,
      color: COLORS.muted,
    });
    builder.y -= 10.5;
  }
  builder.y -= 10;

  // South India Distribution Network (6 States)
  builder.drawSectionTitle(
    "South India Distribution Network (6 States, 120+ Field Professionals)",
    "Prompt service and wide accessibility for healthcare providers, hospitals, pharmacies and stockists"
  );

  const stateGap = 8;
  const stateCols = 3;
  const stateW = (CONTENT_WIDTH - stateGap * (stateCols - 1)) / stateCols;
  const stateH = 38;
  for (let i = 0; i < COMPANY_DATA.states.length; i += stateCols) {
    const row = COMPANY_DATA.states.slice(i, i + stateCols);
    builder.ensureSpace(stateH + 8);
    const y = builder.y - stateH;
    row.forEach((st, idx) => {
      const x = MARGIN_X + idx * (stateW + stateGap);
      builder.page.drawRectangle({
        x,
        y,
        width: stateW,
        height: stateH,
        color: COLORS.ice,
        borderColor: COLORS.border,
        borderWidth: 0.75,
      });
      builder.page.drawRectangle({
        x,
        y,
        width: 3.5,
        height: stateH,
        color: COLORS.teal,
      });
      builder.page.drawText(sanitizeWinAnsi(st.name), {
        x: x + 10,
        y: y + 21,
        size: 9.2,
        font: bold,
        color: COLORS.navy,
      });
      builder.page.drawText(sanitizeWinAnsi(st.note), {
        x: x + 10,
        y: y + 8,
        size: 7.9,
        font: regular,
        color: COLORS.slate,
      });
    });
    builder.y = y - 8;
  }

  builder.y -= 6;

  // Corporate Offices & Contact Details
  builder.drawSectionTitle("Corporate Offices & Contact Details");
  builder.drawTwoColumnOffices();

  builder.drawCalloutBox(
    "For Healthcare Professionals & Trade Partners",
    `This quality profile is intended for healthcare professionals, institutional procurement teams, stockists and trade partners. Prescription medicines are supplied solely through licensed pharmaceutical trade channels and must be used under the supervision of a qualified doctor.`
  );

  builder.finalizeFooters();
  const pdfBytes = await pdfDoc.save();
  const outPath = path.join(OUTPUT_DIR, "aqualife-quality-profile.pdf");
  await fs.writeFile(outPath, pdfBytes);
  return { outPath, size: pdfBytes.length };
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  const catalogue = await generateProductCatalogue();
  const profile = await generateQualityProfile();
  console.log(`Generated ${catalogue.outPath} (${catalogue.size} bytes)`);
  console.log(`Generated ${profile.outPath} (${profile.size} bytes)`);
}

main().catch((err) => {
  console.error("Failed to generate Aqualife PDFs:", err);
  process.exit(1);
});

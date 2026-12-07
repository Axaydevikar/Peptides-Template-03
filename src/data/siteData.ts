import { assets } from "../assets";

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type TrustChip = {
  label: string;
  icon: string;
};

export type CategoryItem = {
  id: string;
  title: string;
  count: string;
  image: string;
  bgVariant: "a" | "b";
};

export type ProductItem = {
  id: string;
  name: string;
  detail: string;
  price: number;
  priceFormatted: string;
  image: string;
  category: string;
  lotCode: string;
  purity: string;
  shadowStrong?: boolean;
};

export type QualityStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

export type CoaMetric = {
  label: string;
  value: string;
  method: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type BundleTier = {
  discount: string;
  requirement: string;
};

export type FaqItem = {
  number: string;
  question: string;
  answer: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: "shop", label: "Shop", href: "#products" },
  { id: "coa", label: "COA Library", href: "#coa" },
  { id: "bundles", label: "Bundles", href: "#bundles" },
  { id: "rewards", label: "Rewards", href: "#stats" },
  { id: "about", label: "About", href: "#quality" },
  { id: "contact", label: "Contact", href: "#footer" },
];

export const TRUST_CHIPS: TrustChip[] = [
  { label: "HPLC purity", icon: assets.icons.flask },
  { label: "MS identity", icon: assets.icons.shield },
  { label: "USP <85> endotoxin", icon: assets.icons.drop },
  { label: "Published COAs", icon: assets.icons.doc },
  { label: "Canada Post Xpresspost", icon: assets.icons.truck },
  { label: "Ships from Ontario", icon: assets.icons.pin },
  { label: "99%+ purity", icon: assets.icons.shield },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: "metabolic",
    title: "Metabolic Research",
    count: "14 products",
    image: assets.vials.reta50,
    bgVariant: "a",
  },
  {
    id: "cellular",
    title: "Cellular Research",
    count: "9 products",
    image: assets.vials.ss31,
    bgVariant: "b",
  },
  {
    id: "secretagogue",
    title: "Secretagogue Research",
    count: "8 products",
    image: assets.vials.cjc,
    bgVariant: "a",
  },
  {
    id: "neuro",
    title: "Neuro Research",
    count: "8 products",
    image: assets.vials.semsel,
    bgVariant: "b",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "cjc-ipamorelin",
    name: "CJC-1295 + Ipamorelin",
    detail: "5mg / 5mg blend",
    price: 75,
    priceFormatted: "$75.00",
    image: assets.vials.cjc,
    category: "secretagogue",
    lotCode: "LOT-CJC-08",
    purity: "99.41%",
  },
  {
    id: "glp-1-s",
    name: "GLP-1 (S)",
    detail: "10mg · $8.00/mg",
    price: 80,
    priceFormatted: "$80.00",
    image: assets.vials.glp1,
    category: "metabolic",
    lotCode: "LOT-GLP1-14",
    purity: "99.58%",
  },
  {
    id: "ss-31",
    name: "SS-31",
    detail: "10mg · $7.00/mg",
    price: 70,
    priceFormatted: "$70.00",
    image: assets.vials.ss31,
    category: "cellular",
    lotCode: "LOT-SS31-05",
    purity: "99.37%",
  },
  {
    id: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    detail: "5mg · $12.00/mg",
    price: 59.99,
    priceFormatted: "$59.99",
    image: assets.vials.ta1,
    category: "cellular",
    lotCode: "LOT-TA1-04",
    purity: "99.29%",
  },
  {
    id: "cagrilintide",
    name: "Cagrilintide",
    detail: "10mg · $9.50/mg",
    price: 95,
    priceFormatted: "$95.00",
    image: assets.vials.cagri,
    category: "metabolic",
    lotCode: "LOT-CAGR-03",
    purity: "99.51%",
  },
  {
    id: "semax-selank",
    name: "Semax / Selank",
    detail: "10mg / 10mg blend",
    price: 80,
    priceFormatted: "$80.00",
    image: assets.vials.semsel,
    category: "neuro",
    lotCode: "LOT-SMSL-06",
    purity: "99.46%",
    shadowStrong: true,
  },
];

export const QUALITY_PRIMARY_STEPS: QualityStep[] = [
  {
    number: "01",
    title: "Sourced from vetted manufacturers",
    description:
      "Synthesis partners are chosen for consistency, and every production run gets its own lot number.",
    icon: assets.icons.flaskPurple,
  },
  {
    number: "02",
    title: "Tested by an independent lab",
    description:
      "HPLC purity and mass spec identity on every lot, plus endotoxin and heavy-metal screens.",
    icon: assets.icons.searchPurple,
  },
  {
    number: "03",
    title: "Certificate published",
    description:
      "Results go into the public COA library before the product is listed. Untested products are not sold.",
    icon: assets.icons.docPurple,
  },
];

export const QUALITY_SECONDARY_STEPS: QualityStep[] = [
  {
    number: "04",
    title: "Labelled and logged",
    description:
      "The lot number is printed on every vial, so each one traces back to its report.",
    icon: assets.icons.barcode,
  },
  {
    number: "05",
    title: "Dispatched the same day",
    description:
      "Paid before 2 PM EST? It is packed in plain packaging in Ontario and ships by Xpresspost.",
    icon: assets.icons.truckWhite,
  },
];

export const COA_METRICS: CoaMetric[] = [
  { label: "Purity", value: "99.63%", method: "HPLC-UV" },
  { label: "Identity", value: "Confirmed", method: "Mass spec" },
  { label: "Endotoxin", value: "Pass", method: "USP <85>" },
  { label: "Heavy metals", value: "Pass", method: "USP <233>" },
];

export const STATS: StatItem[] = [
  { value: "52", label: "Compounds and lab supplies in stock" },
  { value: "100%", label: "Lab-tested before listing" },
  { value: "2 PM", label: "EST same-day dispatch cut-off" },
  { value: "5.0★", label: "Retatrutide rating, verified reviews" },
];

export const BUNDLE_TIERS: BundleTier[] = [
  { discount: "5%", requirement: "3+ vials" },
  { discount: "10%", requirement: "5+ vials" },
  { discount: "20%", requirement: "10+ vials" },
];

export const FAQS: FaqItem[] = [
  {
    number: "1",
    question: "Do you provide COAs?",
    answer:
      "Yes. Every product page carries a Product Quality Summary, and batch Certificates of Analysis are published in the COA Library.",
  },
  {
    number: "2",
    question: "What is the return policy?",
    answer:
      "Due to the nature of the products, all sales are final and returns are not accepted. If you have a quality concern, email support@yourbrand.com and we will make it right.",
  },
  {
    number: "3",
    question: "Where do you ship?",
    answer:
      "Canada only, by Canada Post Xpresspost, to ensure safe, discreet delivery. PO Boxes and FlexDelivery addresses are accepted. We do not ship outside Canada.",
  },
  {
    number: "4",
    question: "When will I get my order?",
    answer:
      "Most orders ship the same business day when paid before 2 PM EST. GTA: 1–2 business days. Major urban centres: 2–3. Rural and remote: 3–5. Delays are possible.",
  },
  {
    number: "5",
    question: "How do you verify product quality?",
    answer:
      "Every product is lab-tested before it is listed. Untested products are not sold: No Tested = Not Listed.",
  },
  {
    number: "6",
    question: "What form will my product arrive in?",
    answer:
      "Lyophilized (freeze-dried) powder, unless noted otherwise on the product page.",
  },
];

export const PAYMENT_METHODS = [
  "Visa",
  "Mastercard",
  "Interac e-Transfer",
  "Crypto",
];

export const FOOTER_COLUMNS = [
  {
    heading: "Shop",
    links: [
      { label: "All products", href: "#products" },
      { label: "Bundles", href: "#bundles" },
      { label: "Laboratory supplies", href: "#products" },
      { label: "COA library", href: "#coa" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Shipping", href: "#faq" },
      { label: "Track order", href: "#faq" },
      { label: "Contact", href: "#footer" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#quality" },
      { label: "Quality", href: "#quality" },
      { label: "Rewards", href: "#stats" },
      { label: "Terms", href: "#footer" },
    ],
  },
];

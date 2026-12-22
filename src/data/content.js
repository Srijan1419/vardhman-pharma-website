// Design concept with SAMPLE data. Nothing below is a real licence, tax number, contact detail
// or business figure. Company names are plain text only and imply no affiliation.

export const business = {
  name: "Vardhman Pharma",
  legalName: "Vardhman Pharma",
  tagline: "Bcoz Every Dose Matters...",
  strapline: "Deals in fast moving ethical items",
  proprietor: { value: "Sample Owner", isSample: true },
  establishedYear: "2025",
  establishedMonth: "February",
  city: "Jabalpur, Madhya Pradesh",
};

// Sample list of pharmaceutical company names, shown as plain text. No affiliation is implied.
export const brands = [
  "Abbott", "Ajanta", "Alembic", "Alkem", "Apex", "Aristo", "Bayer",
  "Blue Cross", "Boehringer", "Cadilla", "Centaur",
  "Cipla", "Corona", "Dr. Reddy's", "East India", "Eli Lilly", "Emcure",
  "Eris", "FDC", "Franco", "Geno", "Glaxo",
  "Glenmark", "Hetero", "Himalaya", "IPCA", "Indico", "Intas",
  "JB Chemical", "Jagsonpal", "Janssen", "Lupin", "La Renon",
  "Macleods", "Mankind", "Medley", "Meyer", "Merck", "Micro", "MSD",
  "MSN", "Novartis", "Novo Nordisk", "Pfizer",
  "P&G", "Ranbaxy", "Sanofi", "Sun Pharma", "Torrent", "Troikaa",
  "USV", "Zuventus", "Zydus",
].map((name, i) => ({ id: i, name }));

const companyCount = String(brands.length);

export const stats = [
  { label: "Established", value: "20XX", sub: "sample figure" },
  { label: "Active retailers", value: "00+", sub: "sample figure", live: true },
  { label: "Retailer network", value: "000+", sub: "sample figure" },
  { label: "Companies listed", value: companyCount, sub: "sample list" },
  { label: "SKUs in stock", value: "0,000+", sub: "sample figure" },
];

export const stockCategories = [
  {
    num: `${companyCount} companies`,
    title: "Multi-brand sourcing",
    body: "Not tied to a single manufacturer — stock is sourced from stockists across different cities and states, so retailers can source a wide brand spread through one account.",
    icon: "layers",
  },
  {
    num: "Sample range",
    title: "Broad availability",
    body: "From fast-moving essentials to slower items other distributors don't bother carrying — depth of stock is a large part of why retailers stay.",
    icon: "package",
  },
  {
    num: "District-wide",
    title: "Reliable delivery",
    body: "Orders are checked, packed, and dispatched to reach retailers across Jabalpur and the surrounding district on a predictable schedule.",
    icon: "truck",
  },
];

export const credentials = [
  { label: "Drug Licence No. (20B / 21B)", value: "SAMPLE-0000-0000", isSample: true },
  { label: "GSTIN", value: "00AAAAA0000A0Z0", isSample: true },
  { label: "Registered address", value: "Sample Street, Sample Complex, Sample City", isSample: true },
];

export const contact = {
  phone: { value: "0000-000000", isSample: true },
  whatsapp: { value: "+00 00000 00000", isSample: true },
  email: { value: "sample@example.com", isSample: true },
  addressLine: { value: "Sample Street, Sample Complex", isSample: true },
  city: "Jabalpur, Madhya Pradesh",
  pin: { value: "000000", isSample: true },
};

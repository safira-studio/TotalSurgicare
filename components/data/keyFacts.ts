// Team-confirmed facts (website change document, updated 22 Nov 2026), keyed by
// base treatment slug. Add nothing here that the team has not confirmed.
// Piles, fissure and fistula have a fixed package price that is still to come:
// add `price` when the team shares it.

export interface KeyFacts {
  /** Procedure name used in headings and search titles. */
  name: string;
  /** Shorter name for the <title>, which must stay under 60 characters. */
  titleName?: string;
  price?: string;
  stay?: string;
  /** Recovery line on the treatment cards. */
  recovery?: string;
}

const PILES_STAY =
  "Laser treatment · cash: in and out in about 4 hours · cashless: 1-day stay";
const GALL_STAY = "Keyhole surgery through 3 small cuts · 1-night stay";
const HERNIA_STAY = "Back to work in about a week";

export const keyFacts: Record<string, KeyFacts> = {
  "stapler-circumcision": {
    name: "Stapler & Laser Circumcision",
    titleName: "Circumcision",
    price: "₹19,999",
    stay: "Surgery takes 10–15 minutes · home the same day (cash) / 1-day stay (cashless) · recovery in about 1 week",
    recovery: "About 1 week",
  },
  "piles-treatment": { name: "Piles Treatment", stay: PILES_STAY },
  "fissure-treatment": { name: "Fissure Treatment", stay: PILES_STAY },
  "fistula-treatment": { name: "Fistula Treatment", stay: PILES_STAY },
  "gallstone-surgery": {
    name: "Gallstone Surgery",
    price: "₹65,555",
    stay: GALL_STAY,
  },
  "gall-bladder-surgery": {
    name: "Gall Bladder Surgery",
    price: "₹65,555",
    stay: GALL_STAY,
  },
  "varicose-veins": {
    name: "Varicose Veins Treatment",
    price: "₹65,555",
    stay: "Laser treatment · cash: same-day discharge · cashless: 1-day stay",
  },
  "hernia-surgery": {
    name: "Hernia Surgery",
    stay: HERNIA_STAY,
    recovery: HERNIA_STAY,
  },
  "inguinal-hernia-surgery": {
    name: "Inguinal Hernia Surgery",
    stay: HERNIA_STAY,
    recovery: HERNIA_STAY,
  },
  "umbilical-hernia-surgery": {
    name: "Umbilical Hernia Surgery",
    stay: HERNIA_STAY,
    recovery: HERNIA_STAY,
  },
  "kidney-stone-treatment-rirspcnlursl": {
    name: "Kidney Stone Treatment",
    stay: "RIRS: stone removed with no cut",
  },
  lipoma: {
    name: "Lipoma Removal",
    stay: "A single lipoma is usually removed in under an hour; multiple take longer",
  },
  "sebaceous-cyst": { name: "Sebaceous Cyst Removal" },
  "enlarged-prostate-surgery": { name: "Prostate Surgery", price: "₹65,555" },
  gynecomastia: { name: "Gynecomastia Surgery" },
};

export const NO_PRICE_LINE =
  "Price depends on your case. Ask on the free doctor call";

export const priceLine = ({ price }: KeyFacts) =>
  price ? `Package from ${price}*` : NO_PRICE_LINE;

export const PRICE_NOTE = "*Private room extra; same price in Pune & Mumbai";

export const CASHLESS_ANSWER =
  "We help arrange cashless mediclaim at our partner hospitals, subject to your policy and hospital eligibility. Share your policy details on the call and we'll check.";

export const EMI_LINE = "EMI available at selected hospitals";

/** "<procedure> in <where> | Total Surgicare", dropping the brand if too long. */
export const seoTitle = (name: string, where: string) => {
  const title = `${name} in ${where}`;
  const branded = `${title} | Total Surgicare`;

  return branded.length < 60 ? branded : title;
};

export const keyFactFaqs = (facts: KeyFacts) => [
  {
    question: `What does ${facts.name.toLowerCase()} cost?`,
    answer: facts.price
      ? `Packages start from ${facts.price}. A private room is extra, and the price is the same in Pune and Mumbai. Cashless prices follow your policy.`
      : `${NO_PRICE_LINE}.`,
  },
  ...(facts.stay
    ? [
        {
          question: "How long is the stay or recovery?",
          answer: `${facts.stay}.`,
        },
      ]
    : []),
  { question: "Do you help with cashless mediclaim?", answer: CASHLESS_ANSWER },
  { question: "Is EMI available?", answer: `${EMI_LINE} in Pune and Mumbai.` },
  {
    question: "How soon will you call me back?",
    answer: "Within 2 hours. We make calls until 8 pm.",
  },
  { question: "Do you arrange pick and drop?", answer: "Yes." },
];

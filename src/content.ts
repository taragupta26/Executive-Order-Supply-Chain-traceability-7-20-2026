// All page copy lives here so it can be revised without touching markup.

export const calendlyUrl = "https://calendly.com/taragupta-mapcollective/30min";

export const sources = {
  executiveOrder: {
    label: "White House Executive Order, July 20, 2026",
    title:
      "Securing America's Defense Supply Chains and Ensuring Domestic Acquisition of Critical Materials",
    url: "https://www.whitehouse.gov/presidential-actions/2026/07/securing-americas-defense-supply-chains-and-ensuring-domestic-acquisition-of-critical-materials/",
  },
};

export const nav = [
  { label: "The Executive Order", href: "#policy" },
  { label: "Key deadlines", href: "#deadlines" },
  { label: "Checklist", href: "#checklist" },
  { label: "Book a readiness review", href: "#contact", primary: true },
];

export const hero = {
  eyebrow: "A Map Collective compliance workspace",
  headline: "Defense supply-chain compliance, mapped to evidence.",
  sub: "Prepare for indentured BOM traceability, supplier vetting, and mitigation plans in one operational workspace.",
  ctaPrimary: "Book a readiness review",
  ctaSecondary: "See the readiness checklist",
  trustNote: "Built for contractor-side evidence organization. Not legal advice or government certification.",
};

export const policyOverview = [
  {
    number: "01",
    title: "Critical supply chains must be mapped",
    body: "Contractors may be required to trace components, materials, software, and equipment back to raw-material origins.",
  },
  {
    number: "02",
    title: "Supplier risk must be documented",
    body: "Vetting needs to cover financial distress, foreign ownership/control/influence, and manufacturing/supply risk.",
  },
  {
    number: "03",
    title: "Mitigations need timelines and closure evidence",
    body: "Significant risks may require notice, corrective action plans, active tracking, and closeout reports.",
  },
];

export const keyDeadlines = [
  {
    date: "July 20, 2026",
    title: "Executive order signed",
    body: "Sets new supply-chain mapping, supplier-risk documentation, and mitigation-evidence expectations for defense contractors.",
  },
  {
    date: "January 1, 2027",
    title: "Waivers narrow for covered materials",
    body: "Waivers become harder to obtain unless backed by a formal mitigation plan with exhaustive sourcing evidence.",
  },
];

export const readinessChecklist = [
  "Do we know which programs, contracts, or bids may support national security acquisitions?",
  "Can we produce an indentured BOM for relevant deliverables?",
  "Can we trace covered materials to domestic or allied sources?",
  "Do we have evidence of exhaustive efforts when compliant covered material was unavailable?",
  "Have we documented alternative-source qualification efforts?",
  "Are supplier vetting results captured by risk category?",
  "Do significant risks have corrective-action plans, owners, deadlines, and closeout evidence?",
];

export const disclaimer =
  "This platform supports evidence organization, supplier-risk workflows, and contractor readiness. It does not provide legal advice, determine eligibility, or certify compliance, and is not endorsed by the White House or any federal agency. Contractors should consult qualified counsel for legal determinations.";

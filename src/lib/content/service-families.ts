import type { CanonicalServiceSlug } from "@/lib/services";
import { isOttawaRevenueSlug } from "@/lib/services";

export type FamilyFaq = { question: string; answer: string };

export type ServiceFamilyContent = {
  headline: string;
  directAnswer: string;
  scope: string;
  process: string;
  faqs: FamilyFaq[];
  ottawaHref: boolean;
};

const SHARED_FAQ: FamilyFaq[] = [
  {
    question: "Do you give free estimates?",
    answer: "No. Apollo does not offer free estimates or free quotes. Request service and we will review the job.",
  },
  {
    question: "Are you available 24/7?",
    answer:
      "We do not advertise 24-hour emergency service. Hours are Monday–Sunday, 7:00 AM–8:00 PM. Urgent service is available — contact Apollo for urgent chimney or fireplace work.",
  },
];

function base(slug: CanonicalServiceSlug, copy: Omit<ServiceFamilyContent, "ottawaHref" | "faqs"> & { faqs?: FamilyFaq[] }): ServiceFamilyContent {
  return {
    ...copy,
    faqs: [...(copy.faqs || []), ...SHARED_FAQ],
    ottawaHref: isOttawaRevenueSlug(slug),
  };
}

const CONTENT: Record<CanonicalServiceSlug, ServiceFamilyContent> = {
  "gas-fireplace-repair": base("gas-fireplace-repair", {
    headline: "Gas fireplace repair for Ottawa-area homes",
    directAnswer:
      "Apollo diagnoses gas fireplaces that will not ignite, shut down, or run poorly. We inspect the appliance, explain findings, and repair what the system needs.",
    scope:
      "Pilot and ignition, thermocouple and valve issues, burners, glass and gaskets, blowers, remotes, and related venting concerns. We do not publish a blanket “all models” claim.",
    process:
      "Request service, describe the symptoms, and we inspect on site. You get a clear account of what was found and what work is recommended.",
    faqs: [
      {
        question: "Can you tell me the part over the phone?",
        answer:
          "Sometimes a symptom points to a likely area. Complex repairs are confirmed after inspection, not guessed by phone.",
      },
    ],
  }),
  "chimney-repair": base("chimney-repair", {
    headline: "Chimney repair, masonry, and rebuilds",
    directAnswer:
      "Apollo repairs chimneys: masonry, crowns, caps, flashing, liners, waterproofing, and rebuilds when the structure requires it.",
    scope:
      "Spalled brick, failed crowns, damaged caps, flashing at the roof, liner issues, and masonry rebuild within chimney scope. Roofing beyond chimney flashing is not a published service.",
    process:
      "We inspect the chimney, document the condition, and complete the agreed masonry or component repair.",
  }),
  "chimney-cleaning": base("chimney-cleaning", {
    headline: "Chimney cleaning and sweeping",
    directAnswer:
      "Apollo cleans and sweeps chimneys to clear the flue path and inspect what the sweep reveals.",
    scope:
      "Sweeping and visual review of the flue path. Cleaning photos are not yet in the public proof library; this page uses presentation imagery only in the hero.",
    process:
      "We access the flue, sweep, and report what we see. Related repair is quoted only after inspection.",
  }),
  "wett-inspection": base("wett-inspection", {
    headline: "WETT inspections, Levels 1, 2, and 3",
    directAnswer:
      "Apollo provides WETT-certified inspection capability for real estate, insurance, and solid-fuel system documentation.",
    scope:
      "Level 1 visual, Level 2 technical, and Level 3 invasive inspections as the file requires. We do not invent inspector names or extra credentials.",
    process:
      "Book the inspection type you need. You receive a written record of what was inspected and what was found.",
  }),
  "chimney-leak-repair": base("chimney-leak-repair", {
    headline: "Chimney leak repair",
    directAnswer:
      "Apollo finds chimney water entry at crowns, caps, flashing, and masonry, then repairs the path that is actually leaking.",
    scope:
      "Crown sealing and rebuild, caps, flashing, and masonry water paths. The crown before/after pair is the primary transformation proof.",
    process:
      "We inspect wet-weather clues, identify likely entry, and complete the crown, cap, or flashing repair indicated.",
  }),
  "wood-burning-fireplace-repair": base("wood-burning-fireplace-repair", {
    headline: "Wood-burning fireplace repair",
    directAnswer:
      "Apollo repairs wood-burning fireplaces: firebox, smoke chamber, damper, and draft issues.",
    scope:
      "Cracked firebrick, damper problems, smoke spillage, and related chimney connections. No wood-burning field photos are published yet.",
    process:
      "On-site inspection of the firebox and venting path, then agreed repair work.",
  }),
  "electric-fireplace-repair": base("electric-fireplace-repair", {
    headline: "Electric fireplace repair",
    directAnswer:
      "Apollo repairs electric fireplaces: heaters, blowers, flame effects, controls, and related electrical faults in the unit.",
    scope:
      "No-heat, fan failure, flame-effect issues, and control or remote problems. This is an approved service, not a major SEO landing.",
    process:
      "Describe the symptom, we inspect the unit, and repair or replace the failed component as indicated.",
  }),
};

export function getServiceFamilyContent(slug: CanonicalServiceSlug) {
  return CONTENT[slug];
}

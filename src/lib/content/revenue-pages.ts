import type { OttawaRevenueSlug } from "@/lib/services";

export type RevenueFaq = { question: string; answer: string };

export type RevenuePageContent = {
  slug: OttawaRevenueSlug;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  directAnswer: string;
  symptoms: string[];
  scope: string;
  process: string;
  localContext: string;
  faqs: RevenueFaq[];
  related: OttawaRevenueSlug[];
};

export const ottawaRevenuePages: Record<OttawaRevenueSlug, RevenuePageContent> = {
  "gas-fireplace-repair": {
    slug: "gas-fireplace-repair",
    metaTitle: "Gas Fireplace Repair in Ottawa | Apollo",
    metaDescription:
      "Ottawa gas fireplace repair for ignition, shutdown, burner, blower, and control problems. Licensed and insured.",
    headline: "Gas fireplace repair in Ottawa",
    directAnswer:
      "If an Ottawa gas fireplace will not light, keeps shutting off, or heats poorly, Apollo inspects the appliance and repairs the failed parts.",
    symptoms: [
      "Pilot will not stay lit",
      "Igniter clicks with no flame",
      "Uneven or weak flame",
      "Blower or remote failure",
    ],
    scope:
      "Ignition, thermocouple/thermopile, valves, burners, glass/gaskets, blowers, and controls. Educational diagrams may appear; field proof uses real gas-service photography when published.",
    process: "Request service with the symptom, we inspect on site, then complete the agreed repair.",
    localContext:
      "Ottawa winters put heavy seasonal demand on gas fireplaces. Book during published hours; urgent service is available without a 24/7 claim.",
    faqs: [
      {
        question: "Do you service every brand?",
        answer: "We do not publish an all-models claim. Describe the unit and symptoms when you request service.",
      },
    ],
    related: ["chimney-repair", "chimney-cleaning", "chimney-leak-repair"],
  },
  "chimney-repair": {
    slug: "chimney-repair",
    metaTitle: "Chimney Repair in Ottawa | Apollo",
    metaDescription: "Ottawa chimney repair for masonry, crowns, caps, flashing, liners, and rebuilds.",
    headline: "Chimney repair in Ottawa",
    directAnswer:
      "Apollo repairs Ottawa chimneys when masonry, crowns, caps, flashing, or liners have failed.",
    symptoms: ["Missing or spalled brick", "Damaged crown or cap", "Failed flashing", "Unstable masonry"],
    scope:
      "Masonry, crown, cap, flashing, liner, waterproofing, and rebuild within chimney scope. Damage photos belong on this page as evidence, not as heroes.",
    process: "Inspect, document, repair the agreed chimney components.",
    localContext:
      "Ottawa freeze-thaw cycles stress masonry. That is climate context, not a building-code claim.",
    faqs: [
      {
        question: "Do you rebuild chimneys?",
        answer: "Yes, chimney rebuild is within chimney repair scope when the structure requires it.",
      },
    ],
    related: ["chimney-leak-repair", "chimney-cleaning", "wett-inspection"],
  },
  "chimney-cleaning": {
    slug: "chimney-cleaning",
    metaTitle: "Chimney Cleaning in Ottawa | Apollo",
    metaDescription: "Ottawa chimney cleaning and sweeping with inspection of the flue path.",
    headline: "Chimney cleaning in Ottawa",
    directAnswer: "Apollo sweeps Ottawa chimneys and reports what the cleaning reveals.",
    symptoms: ["Smoke in the room", "Visible creosote", "Poor draft", "Overdue seasonal sweep"],
    scope: "Sweeping and flue-path inspection. No cleaning field photos are in the public library yet.",
    process: "Access, sweep, report, and discuss any repair that inspection shows.",
    localContext: "Seasonal wood burning in Ottawa makes timely sweeping a practical homeowner task.",
    faqs: [
      {
        question: "Is cleaning the same as a WETT inspection?",
        answer: "No. Cleaning clears the flue. A WETT inspection is a documented inspection of the solid-fuel system.",
      },
    ],
    related: ["wett-inspection", "chimney-repair", "chimney-leak-repair"],
  },
  "wett-inspection": {
    slug: "wett-inspection",
    metaTitle: "WETT Inspection in Ottawa | Apollo",
    metaDescription: "Ottawa WETT inspections, Levels 1, 2, and 3, with WETT-certified inspection capability.",
    headline: "WETT inspection in Ottawa",
    directAnswer:
      "Apollo performs WETT inspections in Ottawa for real estate, insurance, and solid-fuel documentation.",
    symptoms: ["Sale or insurance request", "Need a written report", "Clearance questions", "Level 2 or 3 requested"],
    scope: "Levels 1, 2, and 3 as required. No inspection field photos are published yet.",
    process: "Book the level you need. We inspect and provide a written record of findings.",
    localContext: "Ottawa home sales and insurance files often request WETT documentation for wood-burning systems.",
    faqs: [
      {
        question: "Which level do I need?",
        answer:
          "Level 1 is typically visual. Level 2 is technical. Level 3 is invasive. Your realtor, insurer, or Apollo can help match the request to the level.",
      },
    ],
    related: ["chimney-cleaning", "chimney-repair", "gas-fireplace-repair"],
  },
  "chimney-leak-repair": {
    slug: "chimney-leak-repair",
    metaTitle: "Chimney Leak Repair in Ottawa | Apollo",
    metaDescription: "Ottawa chimney leak repair for crowns, caps, flashing, and masonry water entry.",
    headline: "Chimney leak repair in Ottawa",
    directAnswer:
      "Apollo repairs Ottawa chimney leaks by finding the water path — often crown, cap, or flashing — and fixing that path.",
    symptoms: ["Ceiling stains near the chimney", "Wet masonry after rain", "Rusted damper or cap", "Interior leaks at the chase"],
    scope:
      "Crown, cap, flashing, and masonry leak paths. The crown before/after pair is the primary proof on this page.",
    process: "Inspect entry clues, complete the indicated crown or flashing repair, confirm the path is addressed.",
    localContext: "Rain and freeze-thaw in Ottawa make crown and flashing failures a common leak source.",
    faqs: [
      {
        question: "Is every leak a roofing job?",
        answer:
          "Not necessarily. Chimney flashing is in scope. General roofing, shingles, and gutters are not published Apollo services.",
      },
    ],
    related: ["chimney-repair", "chimney-cleaning", "wett-inspection"],
  },
};

export function getRevenuePage(location: string, slug: string) {
  if (location !== "ottawa") {
    return undefined;
  }

  return ottawaRevenuePages[slug as OttawaRevenueSlug];
}

export function getOttawaRevenuePageList() {
  return Object.values(ottawaRevenuePages);
}

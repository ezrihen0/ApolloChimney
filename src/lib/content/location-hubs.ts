import { cities, getRequestServiceHref, type CitySlug } from "@/lib/cities";
import { FEATURED_SERVICE_SLUGS, getServiceHref, publicServices } from "@/lib/services";

export type LocationHubCopy = {
  slug: CitySlug;
  noPhysicalOffice: true;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  homeownerContext: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  intro: readonly string[];
  neighbourhoods: readonly string[];
  localNotes: readonly { title: string; body: string }[];
  problems: readonly { title: string; body: string }[];
  faqs: readonly { question: string; answer: string }[];
  requestHref: string;
};

/** @deprecated Use LocationHubCopy */
export type LocationHubContent = LocationHubCopy;

const copy: Record<CitySlug, Omit<LocationHubCopy, "slug" | "noPhysicalOffice" | "requestHref" | "neighbourhoods">> = {
  ottawa: {
    metaTitle: "Chimney, Fireplace & WETT Service in Ottawa",
    metaDescription:
      "Apollo Chimney & Fireplace serves Ottawa from 1338 Wellington St. W. Gas fireplace repair, chimney work, cleaning, and WETT inspections.",
    headline: "Ottawa chimney and fireplace service",
    homeownerContext:
      "Ottawa is Apollo’s primary service hub. Work is dispatched from the Wellington Street West address. Nearby hubs are service areas, not extra offices.",
    eyebrow: "Ottawa",
    heroTitle: "Chimney and fireplace service for Ottawa homes",
    heroDescription:
      "Ottawa is Apollo’s primary service hub. We diagnose gas fireplaces, repair masonry and flashing, sweep flues, and complete WETT inspections.",
    intro: [
      "Ottawa’s freeze-thaw cycle is hard on crowns, caps, and brick. Cold winters also concentrate demand on gas fireplaces that sat unused through the shoulder seasons.",
      "Work is scheduled from our Wellington West business address. We do not run a walk-in showroom, and we do not operate extra offices around the city.",
    ],
    localNotes: [
      {
        title: "Older masonry and mixed housing stock",
        body: "The Glebe, Westboro, Hintonburg, and Centretown often combine original chimneys with later gas inserts. The repair path depends on the system in the stack.",
      },
      {
        title: "Winter use, spring leaks",
        body: "Stains and rusted dampers often show after thaw, even when the leak started at the crown or flashing months earlier.",
      },
    ],
    problems: [
      { title: "Gas fireplace will not stay lit", body: "Pilot, ignition, and flame-sensing faults are confirmed on the appliance." },
      { title: "Water around the fireplace", body: "Rain and melt find open crowns, failed flashing, and spalled brick." },
      { title: "A WETT report for a sale or insurer", body: "Levels 1 through 3 — matched to the access the file requires." },
    ],
    faqs: [
      {
        question: "Does Apollo have an Ottawa shop I can visit?",
        answer:
          "The business address is 1338 Wellington St. W Unit 10. Service is by appointment. This is not a drop-in retail showroom.",
      },
      {
        question: "Do you only work inside the Greenbelt?",
        answer: "Ottawa is the primary hub. Surrounding Ontario communities are covered from the same dispatch.",
      },
    ],
  },
  kanata: {
    metaTitle: "Fireplace & Chimney Service in Kanata",
    metaDescription:
      "Apollo serves Kanata as an Ottawa-area hub — not a separate office. Gas fireplace repair, chimney work, and WETT inspections.",
    headline: "Kanata service hub",
    homeownerContext:
      "Kanata is a service-area hub. Apollo does not operate a separate Kanata office. Request service with Kanata selected and we dispatch from Ottawa.",
    eyebrow: "Kanata",
    heroTitle: "Kanata fireplace and chimney work, dispatched from Ottawa",
    heroDescription:
      "Kanata is a service-area hub. Apollo does not operate a Kanata office. Gas fireplaces are common in later housing; masonry chimneys still appear on earlier streets.",
    intro: [
      "Most Kanata calls are gas fireplace ignition, blower, or control issues, with a smaller share of masonry, flashing, and WETT work.",
      "You book the same Ottawa number. A technician is sent to the house — there is no Kanata storefront.",
    ],
    localNotes: [
      {
        title: "Suburban gas appliances",
        body: "Kanata Lakes, Bridlewood, Katimavik, and Morgan's Grant include a high share of factory-built gas fireplaces.",
      },
      {
        title: "Same winter climate as Ottawa",
        body: "Freeze-thaw still attacks any masonry chimney on the property.",
      },
    ],
    problems: [
      { title: "Clicking with no flame", body: "Ignition modules, gas valves, and dirty burners produce this pattern." },
      { title: "Remote or blower failure", body: "The fire can look fine while the fan or handset has failed." },
    ],
    faqs: [
      { question: "Is there an Apollo office in Kanata?", answer: "No. Kanata is served from Ottawa." },
      { question: "Can I request service for a Kanata address online?", answer: "Yes. Use Request Service and choose Kanata." },
    ],
  },
  barrhaven: {
    metaTitle: "Fireplace & Chimney Service in Barrhaven",
    metaDescription:
      "Apollo serves Barrhaven from Ottawa — no separate Barrhaven office. Gas fireplace repair, chimney cleaning, and WETT inspections.",
    headline: "Barrhaven service hub",
    homeownerContext:
      "Barrhaven homeowners are served as part of Apollo’s Ottawa-area coverage. There is no Barrhaven storefront.",
    eyebrow: "Barrhaven",
    heroTitle: "Barrhaven chimney and gas fireplace service",
    heroDescription:
      "Barrhaven is covered as an Ottawa-area hub. Family homes here often run gas fireplaces hard in winter.",
    intro: [
      "Barrhaven, Stonebridge, and Chapman Mills share Ottawa’s heating season. Crews travel from the Ottawa dispatch address.",
      "Newer houses still need correct venting and appliance service. Older chimneys need masonry and leak diagnosis when water shows up.",
    ],
    localNotes: [
      {
        title: "Seasonal load on gas units",
        body: "A fireplace unused until the first cold week often fails on ignition or a dirty flame sensor.",
      },
      {
        title: "Cleaning is not optional forever",
        body: "Where wood is in use, creosote and restricted draft are still reasons to sweep.",
      },
    ],
    problems: [
      { title: "Smoke in the room", body: "On wood systems this is draft, damper, or restriction. On gas, it can be venting or shutdown." },
      { title: "Home sale paperwork", body: "WETT documentation is booked to the level the file actually requires." },
    ],
    faqs: [
      { question: "Do you have a Barrhaven shop?", answer: "No. Barrhaven is a service hub, not a second office." },
      { question: "How do I tag a Barrhaven request?", answer: "Open Request Service with Barrhaven selected." },
    ],
  },
  orleans: {
    metaTitle: "Fireplace & Chimney Service in Orleans",
    metaDescription:
      "Apollo serves Orleans as an Ottawa-area hub with no separate office. Chimney repair, gas fireplace service, cleaning, and WETT inspections.",
    headline: "Orleans service hub",
    homeownerContext:
      "Orleans is a service-area hub. Book through the request-service form with Orleans selected.",
    eyebrow: "Orleans",
    heroTitle: "Orleans fireplace, chimney, and WETT service",
    heroDescription:
      "Orleans sits on the east side of the Ottawa metro. Apollo covers it from the Wellington West address — there is no Orleans office.",
    intro: [
      "Fallingbrook, Chatelaine Village, and surrounding Orleans streets see the same freeze-thaw and winter appliance load as the rest of the city.",
      "Brick chimneys and gas inserts both show up. The visit is scoped to the system in the house.",
    ],
    localNotes: [
      {
        title: "East-end masonry and flashing",
        body: "Wind-driven rain and melt at the roof-to-chimney joint are a frequent leak path.",
      },
      {
        title: "Insurance and resale files",
        body: "WETT inspections are available at Levels 1–3 when a buyer, seller, or insurer needs a written report.",
      },
    ],
    problems: [
      { title: "Wet masonry after rain", body: "Open joints, a failed crown, or flashing gaps let water into the stack." },
      { title: "Uneven gas flame", body: "Burner media, gas pressure, and orifice condition are checked before replacement talk." },
    ],
    faqs: [
      { question: "Is Orleans its own Apollo branch?", answer: "No. Orleans is served from Ottawa." },
      {
        question: "Which services do you run in Orleans?",
        answer:
          "The same published services: gas fireplace repair, chimney repair and leaks, cleaning, WETT, wood-burning repair, and electric fireplace repair.",
      },
    ],
  },
  stittsville: {
    metaTitle: "Fireplace & Chimney Service in Stittsville",
    metaDescription:
      "Apollo serves Stittsville from Ottawa with no local office. Gas fireplace repair, chimney masonry, cleaning, and WETT inspections.",
    headline: "Stittsville service hub",
    homeownerContext:
      "Stittsville is covered from Apollo’s Ottawa operation. No separate office is claimed.",
    eyebrow: "Stittsville",
    heroTitle: "Stittsville chimney and fireplace service",
    heroDescription:
      "Stittsville mixes village-era chimneys with newer gas fireplaces. Apollo covers both from Ottawa dispatch.",
    intro: [
      "Jackson Trails and the older village core need different inspections. One house may only need a gas diagnostic; the next may need crown and flashing work.",
      "Booking uses the Ottawa number and the same request form, with Stittsville selected as the hub.",
    ],
    localNotes: [
      {
        title: "Two housing eras, one dispatch",
        body: "We do not assume every Stittsville fireplace is gas, and we do not assume every chimney is original masonry.",
      },
      {
        title: "Freeze-thaw on exposed stacks",
        body: "Open lots and two-storey chimneys take weather on more faces.",
      },
    ],
    problems: [
      { title: "Cap or crown damage", body: "A missing cap or open crown is a water and animal-entry problem as much as a smoke problem." },
      { title: "Damper or smoke-chamber faults", body: "Stuck dampers belong on a wood-burning repair visit, not a gas parts run." },
    ],
    faqs: [
      { question: "Do you keep staff in Stittsville?", answer: "No separate office or storefront." },
      { question: "Can WETT be done in Stittsville?", answer: "Yes. WETT-certified inspections at Levels 1–3 are available across the published hubs." },
    ],
  },
  manotick: {
    metaTitle: "Fireplace & Chimney Service in Manotick",
    metaDescription:
      "Apollo serves Manotick from Ottawa — no Manotick office. Masonry chimneys, gas fireplaces, cleaning, and WETT inspections.",
    headline: "Manotick service hub",
    homeownerContext:
      "Manotick is a service-area hub. Request service with Manotick selected so the office has the right community on the lead.",
    eyebrow: "Manotick",
    heroTitle: "Manotick chimney and fireplace service",
    heroDescription:
      "Manotick and Rideau Forest include larger lots and a higher share of masonry chimneys. Apollo serves the area from Ottawa.",
    intro: [
      "Taller stacks, more weather exposure, and a mix of wood and gas appliances are typical here.",
      "Requests should select Manotick so the address is routed with the correct hub label.",
    ],
    localNotes: [
      {
        title: "Masonry-first properties",
        body: "Crowns, liners, and flashing fail in the same ways they do in the city, but the chimney is often more exposed.",
      },
      {
        title: "Wood-burning still in regular use",
        body: "Where wood is the heating habit, cleaning and firebox condition matter as much as gas-fireplace work.",
      },
    ],
    problems: [
      { title: "Poor draft or smoke spillage", body: "On wood systems this can be cap, flue, smoke chamber, or damper related." },
      { title: "Interior staining near the chimney", body: "Treat it as water entry until the crown, cap, and flashing are checked." },
    ],
    faqs: [
      { question: "Is there an Apollo office in Manotick?", answer: "No. Manotick is served from the Ottawa business address." },
      { question: "Do you work in Rideau Forest?", answer: "Yes. Rideau Forest is part of the Manotick hub coverage." },
    ],
  },
};

export const locationHubs: LocationHubCopy[] = cities.map((city) => ({
  slug: city.slug,
  noPhysicalOffice: true,
  neighbourhoods: city.serviceAreas,
  requestHref: getRequestServiceHref({ city: city.slug, cta: "location-hub" }),
  ...copy[city.slug],
}));

export const locationHubContent = Object.fromEntries(locationHubs.map((hub) => [hub.slug, hub])) as Record<
  CitySlug,
  LocationHubCopy
>;

export function getLocationHub(slug: string) {
  return locationHubs.find((hub) => hub.slug === slug);
}

export function getLocationHubContent(slug: string) {
  return getLocationHub(slug);
}

export function hubServiceLinks(city: CitySlug) {
  return publicServices
    .filter(
      (service) =>
        (FEATURED_SERVICE_SLUGS as readonly string[]).includes(service.slug) || service.slug === "chimney-leak-repair",
    )
    .map((service) => ({
      slug: service.slug,
      href: getServiceHref(service.slug, city),
      title: service.title,
      tagline: service.tagline,
      service,
    }));
}

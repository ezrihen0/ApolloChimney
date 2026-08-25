export type ImageRole = "ATTRACT" | "EXPLAIN" | "PROVE" | "CONVERT";

export type ImageSource = "ai-generated" | "apollo-field" | "brand";

export type ImageAsset = {
  id: string;
  role: ImageRole;
  source: ImageSource;
  src: string;
  srcSet?: string;
  alt: string;
  caption?: string;
  objectFit: "cover" | "contain";
  objectPosition?: string;
  width: number;
  height: number;
};

export type ImageRecord = ImageAsset;

export type BeforeAfterPair = {
  id: string;
  title: string;
  caption: string;
  href?: string;
  before: ImageAsset;
  after: ImageAsset;
};

function ai(
  id: string,
  alt: string,
  caption: string,
  options?: { role?: ImageRole; objectFit?: "cover" | "contain"; width?: number; height?: number },
): ImageAsset {
  return {
    id,
    role: options?.role ?? (id.includes("diagram") ? "EXPLAIN" : "ATTRACT"),
    source: "ai-generated",
    src: `/images/ai/${id}-1280.webp`,
    srcSet: `/images/ai/${id}-640.webp 640w, /images/ai/${id}-960.webp 960w, /images/ai/${id}-1280.webp 1280w`,
    alt,
    caption,
    objectFit: options?.objectFit ?? "cover",
    width: options?.width ?? 1280,
    height: options?.height ?? 800,
  };
}

function field(
  id: string,
  src: string,
  alt: string,
  caption: string,
  options?: { objectFit?: "cover" | "contain"; width?: number; height?: number },
): ImageAsset {
  return {
    id,
    role: "PROVE",
    source: "apollo-field",
    src,
    alt,
    caption,
    objectFit: options?.objectFit ?? "contain",
    width: options?.width ?? 1280,
    height: options?.height ?? 960,
  };
}

export const APOLLO_LOGO: ImageAsset = {
  id: "apollo-logo",
  role: "ATTRACT",
  source: "brand",
  src: "/images/brand/apollo-logo.png",
  srcSet:
    "/images/brand/apollo-logo-128.webp 128w, /images/brand/apollo-logo-256.webp 256w, /images/brand/apollo-logo-512.webp 512w",
  alt: "Apollo Chimney & Fireplace",
  objectFit: "contain",
  width: 506,
  height: 512,
};

export const APOLLO_HERO: ImageAsset = {
  id: "apollo-hero",
  role: "ATTRACT",
  source: "brand",
  src: "/images/brand/apollo-hero-1920.webp",
  srcSet:
    "/images/brand/apollo-hero-640.webp 640w, /images/brand/apollo-hero-960.webp 960w, /images/brand/apollo-hero-1280.webp 1280w, /images/brand/apollo-hero-1920.webp 1672w",
  alt: "Outdoor stone fireplace with a live fire at night",
  caption: "Apollo Chimney & Fireplace.",
  objectFit: "cover",
  objectPosition: "center 42%",
  width: 1672,
  height: 941,
};

export const AI_IMAGES = {
  heroHomepage: ai(
    "ai-hero-homepage-winter-fireplace",
    "Presentation image of a contemporary fireplace in a winter living room",
    "Presentation imagery — not Apollo field photography.",
  ),
  heroCleaning: ai(
    "ai-hero-chimney-cleaning",
    "Atmospheric presentation of a residential chimney exterior",
    "Illustration / presentation — not a documented Apollo job.",
  ),
  heroWett: ai(
    "ai-hero-wett-educational",
    "Educational presentation of a wood-burning fireplace hearth",
    "Illustration / presentation — not inspection evidence.",
  ),
  heroWood: ai(
    "ai-hero-wood-burning-atmosphere",
    "Atmospheric wood-burning fireplace interior",
    "Presentation imagery — not Apollo field photography.",
  ),
  heroElectric: ai(
    "ai-hero-electric-fireplace",
    "Atmospheric electric fireplace in millwork",
    "Presentation imagery — not Apollo field photography.",
  ),
  diagramAnatomy: ai(
    "ai-diagram-chimney-anatomy",
    "Diagram of chimney parts including crown, cap, flue, smoke chamber, and firebox",
    "Educational diagram.",
    { role: "EXPLAIN", objectFit: "contain", width: 1280, height: 960 },
  ),
  diagramLeak: ai(
    "ai-diagram-chimney-leak-paths",
    "Diagram of common chimney water-entry paths",
    "Educational diagram of typical leak paths.",
    { role: "EXPLAIN", objectFit: "contain", width: 1280, height: 960 },
  ),
  diagramGas: ai(
    "ai-diagram-gas-fireplace-components",
    "Diagram of gas fireplace components including burner, valve, and glass front",
    "Educational diagram.",
    { role: "EXPLAIN", objectFit: "contain", width: 1280, height: 960 },
  ),
} as const;

const FIELD_IMAGES = {
  "crown-repair-before": field(
    "crown-repair-before",
    "/images/real/pairs/crown-repair-pair/before.webp",
    "Chimney crown before repair",
    "Documented Apollo crown condition before repair.",
    { width: 860, height: 645 },
  ),
  "crown-repair-after": field(
    "crown-repair-after",
    "/images/real/pairs/crown-repair-pair/after.webp",
    "Chimney crown after repair",
    "Documented Apollo crown after repair.",
    { width: 860, height: 645 },
  ),
  "gas-fireplace": field(
    "gas-fireplace",
    "/images/real/gas-fireplace-960.webp",
    "Gas fireplace firebox and burner assembly during service",
    "Gas fireplace diagnostic work: burner, controls, and visible firebox condition.",
  ),
  "broken-chimney": field(
    "broken-chimney",
    "/images/real/broken-chimney-960.webp",
    "Damaged chimney masonry with failed brick and open joints",
    "Failed chimney masonry photographed before repair.",
  ),
  "chimney-exterior-complete": field(
    "chimney-exterior-complete",
    "/images/real/chimney-exterior-complete-960.webp",
    "Completed chimney exterior after masonry repair",
    "Completed chimney exterior after masonry repair.",
  ),
  "liner-crown-complete": field(
    "liner-crown-complete",
    "/images/real/liner-crown-complete-960.webp",
    "Completed chimney liner and crown work photographed from the roof",
    "Completed liner and crown work.",
  ),
  "masonry-parging-progress": field(
    "masonry-parging-progress",
    "/images/real/masonry-parging-progress-960.webp",
    "Chimney parging in progress on an exterior masonry stack",
    "Masonry parging in progress.",
  ),
  "gas-fireplace-job": field(
    "gas-fireplace-job",
    "/images/real/gas-fireplace.webp",
    "Gas fireplace service photograph",
    "Documented Apollo gas fireplace work. Publishes when the field crop is available.",
  ),
  "masonry-chimney-job": field(
    "masonry-chimney-job",
    "/images/real/masonry-chimney.webp",
    "Masonry chimney repair photograph",
    "Documented Apollo masonry work. Publishes when the field crop is available.",
  ),
} as const;

export type ImageId = string;

const IMAGE_BY_ID: Record<string, ImageAsset> = {};

function register(asset: ImageAsset, aliases: string[] = []) {
  IMAGE_BY_ID[asset.id] = asset;
  for (const alias of aliases) {
    IMAGE_BY_ID[alias] = asset;
  }
}

register(APOLLO_HERO, ["apollo-hero", "hero-ottawa-chimney"]);
register(AI_IMAGES.heroHomepage, ["heroHomepage"]);
register(AI_IMAGES.heroCleaning, ["heroCleaning"]);
register(AI_IMAGES.heroWett, ["heroWett"]);
register(AI_IMAGES.heroWood, ["heroWood"]);
register(AI_IMAGES.heroElectric, ["heroElectric"]);
register(AI_IMAGES.diagramAnatomy, ["diagramAnatomy"]);
register(AI_IMAGES.diagramLeak, ["diagramLeak"]);
register(AI_IMAGES.diagramGas, ["diagramGas"]);
register(FIELD_IMAGES["crown-repair-before"]);
register(FIELD_IMAGES["crown-repair-after"]);
register(FIELD_IMAGES["gas-fireplace"], ["gas-fireplace"]);
register(FIELD_IMAGES["broken-chimney"], ["broken-chimney"]);
register(FIELD_IMAGES["chimney-exterior-complete"], ["chimney-exterior-complete"]);
register(FIELD_IMAGES["liner-crown-complete"], ["liner-crown-complete"]);
register(FIELD_IMAGES["masonry-parging-progress"], ["masonry-parging-progress"]);
register(FIELD_IMAGES["gas-fireplace-job"]);
register(FIELD_IMAGES["masonry-chimney-job"]);

export function getImage(id: string): ImageAsset {
  const asset = IMAGE_BY_ID[id];
  if (!asset) {
    throw new Error(`Unknown image id: ${id}`);
  }
  return asset;
}

export function assertPresentation(image: ImageAsset, allowedRoles: readonly ImageRole[] = ["ATTRACT", "EXPLAIN", "CONVERT"]): ImageAsset {
  if (!allowedRoles.includes(image.role)) {
    throw new Error(`Image ${image.id} role ${image.role} is not allowed in this slot`);
  }

  const proofOnly = allowedRoles.length === 1 && allowedRoles[0] === "PROVE";
  if (proofOnly && image.source === "ai-generated") {
    throw new Error(`AI image ${image.id} cannot appear in a proof slot`);
  }

  return image;
}

export function assertRealOnly(image: ImageAsset): ImageAsset {
  if (image.source !== "apollo-field" || image.role !== "PROVE") {
    throw new Error(`Proof slot cannot use ${image.source} image ${image.id}`);
  }
  return image;
}

export const crownRepairPair: BeforeAfterPair = {
  id: "crown-repair-pair",
  title: "Crown repair",
  caption: "Crown repair before and after. Documented Apollo field work publishes here when crops are available.",
  href: "/ottawa/chimney-leak-repair",
  before: FIELD_IMAGES["crown-repair-before"],
  after: FIELD_IMAGES["crown-repair-after"],
};

export const CROWN_PAIR = crownRepairPair;

export const homepageJobCards = [
  {
    imageId: "broken-chimney",
    title: "Chimney repair",
    caption: "Failed masonry documented before rebuild or repair.",
    href: "/ottawa/chimney-repair",
  },
  {
    imageId: "gas-fireplace",
    title: "Gas fireplace",
    caption: "Appliance diagnosis at the burner and control assembly.",
    href: "/ottawa/gas-fireplace-repair",
  },
  {
    imageId: "masonry-parging-progress",
    title: "Masonry",
    caption: "Parging and exterior masonry work in progress.",
    href: "/ottawa/chimney-repair",
  },
] as const;

export type PageVisualMap = {
  hero?: ImageId;
  explain?: readonly ImageId[];
  prove?: readonly ImageId[];
  convert?: ImageId;
};

export const pageVisuals: Record<string, PageVisualMap> = {
  home: {
    hero: "apollo-hero",
    prove: ["broken-chimney", "gas-fireplace", "masonry-parging-progress"],
  },
  "gas-fireplace-repair": {
    hero: "heroHomepage",
    explain: ["diagramGas"],
    prove: ["gas-fireplace"],
  },
  "chimney-repair": {
    hero: "heroCleaning",
    explain: ["diagramAnatomy"],
    prove: ["broken-chimney", "chimney-exterior-complete", "liner-crown-complete"],
  },
  "chimney-cleaning": {
    hero: "heroCleaning",
    explain: ["diagramAnatomy"],
    prove: ["liner-crown-complete"],
  },
  "wett-inspection": {
    hero: "heroWett",
    explain: ["diagramAnatomy"],
  },
  "chimney-leak-repair": {
    hero: "heroCleaning",
    explain: ["diagramLeak"],
    prove: ["crown-repair-before", "crown-repair-after", "liner-crown-complete"],
  },
  "wood-burning-fireplace-repair": {
    hero: "heroWood",
    explain: ["diagramAnatomy"],
    prove: ["broken-chimney"],
  },
  "electric-fireplace-repair": {
    hero: "heroElectric",
  },
};

export function visualsForService(slug: string): PageVisualMap {
  return pageVisuals[slug] ?? {};
}

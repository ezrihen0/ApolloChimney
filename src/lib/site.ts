export const siteConfig = {
  name: "Apollo Chimney & Fireplace",
  shortName: "Apollo",
  legalName: "Apollo Chimney & Fireplace",
  description:
    "Licensed and insured chimney, fireplace, and WETT inspection service for Ottawa and surrounding Ontario communities.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://fireplacerepairottawa.ca",
  logo: "/images/brand/apollo-logo.png",
  phoneDisplay: process.env.NEXT_PUBLIC_APOLLO_PHONE?.trim() || "613.519.1344",
  phoneHref: process.env.NEXT_PUBLIC_APOLLO_PHONE_HREF?.trim() || "tel:+16135191344",
  email: process.env.NEXT_PUBLIC_APOLLO_EMAIL?.trim() || "contact@fireplacerepairottawa.ca",
  address: {
    street: "1338 Wellington St. W Unit 10",
    locality: "Ottawa",
    region: "ON",
    postalCode: "K1Y 3B7",
    country: "CA",
  },
  geo: {
    latitude: 45.3994,
    longitude: -75.7353,
  },
  hoursLabel: "Monday–Sunday",
  hoursDetail: "7:00 AM–8:00 PM",
  openingHours: "Mo-Su 07:00-20:00",
  serviceRadius: "Serving Ottawa and surrounding Ontario communities.",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=1338%20Wellington%20St.%20W%20Unit%2010%20Ottawa%20ON&t=m&z=14&output=embed&iwloc=near",
  trustClaims: {
    licensedInsured: true,
    wettCertified: true,
    warrantyWorkmanship: true,
    urgentService: true,
    freeEstimates: false,
    emergency24Hour: false,
  },
} as const;

export function businessContactBlock() {
  return {
    name: siteConfig.name,
    phoneDisplay: siteConfig.phoneDisplay,
    phoneHref: siteConfig.phoneHref,
    email: siteConfig.email,
    addressLine: `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`,
    hours: `${siteConfig.hoursLabel}, ${siteConfig.hoursDetail}`,
  };
}

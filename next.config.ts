import type { NextConfig } from "next";

const isVercelDeployment = Boolean(process.env.VERCEL);
const deploymentId =
  process.env.VERCEL_DEPLOYMENT_ID?.trim() ||
  process.env.DEPLOYMENT_VERSION?.trim() ||
  undefined;

const legacyRedirects = [
  { source: "/about/", destination: "/about" },
  { source: "/contact/", destination: "/contact" },
  { source: "/gas-fireplace-repairs", destination: "/ottawa/gas-fireplace-repair" },
  { source: "/gas-fireplace-repairs/", destination: "/ottawa/gas-fireplace-repair" },
  { source: "/wood-burning-fireplace-repairs", destination: "/services/wood-burning-fireplace-repair" },
  { source: "/wood-burning-fireplace-repairs/", destination: "/services/wood-burning-fireplace-repair" },
  { source: "/venting-chimney-repairs", destination: "/ottawa/chimney-repair" },
  { source: "/venting-chimney-repairs/", destination: "/ottawa/chimney-repair" },
  { source: "/wett-inspection", destination: "/ottawa/wett-inspection" },
  { source: "/wett-inspection/", destination: "/ottawa/wett-inspection" },
  { source: "/electric-fireplace-repairs", destination: "/services/electric-fireplace-repair" },
  { source: "/electric-fireplace-repairs/", destination: "/services/electric-fireplace-repair" },
] as const;

const nextConfig: NextConfig = {
  output: isVercelDeployment ? undefined : "standalone",
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  deploymentId,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "blob.vercel-storage.com" },
    ],
  },
  async redirects() {
    return legacyRedirects.map((rule) => ({
      source: rule.source,
      destination: rule.destination,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/portal",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/portal/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/request-service",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/thank-you",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Accel-Buffering", value: "no" },
        ],
      },
    ];
  },
};

export default nextConfig;

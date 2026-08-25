import Link from "next/link";

import type { ImageAsset } from "@/lib/images";
import { assertRealOnly } from "@/lib/images";
import { ResponsiveImage } from "@/components/media/responsive-image";

type JobCardProps = {
  asset: ImageAsset;
  title: string;
  caption: string;
  href: string;
};

export function JobCard({ asset, title, caption, href }: JobCardProps) {
  const proven = assertRealOnly(asset);

  return (
    <Link href={href} className="job-card">
      <ResponsiveImage asset={proven} allowedRoles={["PROVE"]} sizes="(min-width: 1024px) 30vw, 100vw" />
      <h3>{title}</h3>
      <p>{caption}</p>
      <span className="service-card-link">View related service</span>
    </Link>
  );
}

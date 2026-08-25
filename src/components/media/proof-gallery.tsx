"use client";

import { useState } from "react";

import type { ImageAsset } from "@/lib/images";
import { assertRealOnly } from "@/lib/images";
import { ImageLightbox } from "@/components/media/image-lightbox";
import { ResponsiveImage } from "@/components/media/responsive-image";

type ProofGalleryProps = {
  assets: readonly ImageAsset[];
  className?: string;
};

export function ProofGallery({ assets, className = "" }: ProofGalleryProps) {
  const proven = assets.map((asset) => assertRealOnly(asset));
  const [active, setActive] = useState<ImageAsset | null>(null);

  if (proven.length === 0) {
    return null;
  }

  return (
    <>
      <div className={`proof-grid ${className}`.trim()}>
        {proven.map((asset) => (
          <button
            key={asset.id}
            type="button"
            onClick={() => setActive(asset)}
            className="job-card"
            style={{ textAlign: "left", border: 0, background: "transparent", padding: 0, cursor: "zoom-in" }}
          >
            <ResponsiveImage asset={asset} allowedRoles={["PROVE"]} showCaption sizes="(min-width: 1024px) 30vw, 100vw" />
          </button>
        ))}
      </div>
      {active ? <ImageLightbox asset={active} onClose={() => setActive(null)} /> : null}
    </>
  );
}

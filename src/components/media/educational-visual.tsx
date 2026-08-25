"use client";

import { useState } from "react";

import type { ImageAsset } from "@/lib/images";
import { ImageLightbox } from "@/components/media/image-lightbox";
import { ResponsiveImage } from "@/components/media/responsive-image";

type EducationalVisualProps = {
  asset: ImageAsset;
  className?: string;
};

export function EducationalVisual({ asset, className = "" }: EducationalVisualProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{ display: "block", width: "100%", padding: 0, border: 0, background: "transparent", cursor: "zoom-in", textAlign: "left" }}
      >
        <ResponsiveImage asset={asset} allowedRoles={["EXPLAIN"]} showCaption sizes="(min-width: 960px) 40vw, 100vw" />
      </button>
      {open ? <ImageLightbox asset={asset} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}

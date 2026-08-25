"use client";

import { useEffect } from "react";

import type { ImageAsset } from "@/lib/images";

type ImageLightboxProps = {
  asset: ImageAsset;
  onClose: () => void;
};

export function ImageLightbox({ asset, onClose }: ImageLightboxProps) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={asset.alt} onClick={onClose}>
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close image">
        ×
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.src}
        alt={asset.alt}
        onClick={(event) => event.stopPropagation()}
        style={{ objectFit: "contain" }}
      />
      {asset.caption ? (
        <p className="image-caption" style={{ color: "var(--cream)", textAlign: "center", marginTop: "0.85rem" }}>
          {asset.caption}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect, useState, type ImgHTMLAttributes } from "react";

import type { ImageAsset, ImageRole } from "@/lib/images";
import { assertPresentation } from "@/lib/images";

type ResponsiveImageProps = {
  asset?: ImageAsset;
  image?: ImageAsset;
  allowedRoles?: readonly ImageRole[];
  sizes?: string;
  className?: string;
  imgClassName?: string;
  showCaption?: boolean;
  onOpen?: () => void;
  priority?: boolean;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "srcSet" | "width" | "height">;

export function ResponsiveImage({
  asset,
  image,
  allowedRoles,
  sizes = "(min-width: 960px) 50vw, 100vw",
  className = "",
  imgClassName = "",
  showCaption = false,
  onOpen,
  priority = false,
  ...imgProps
}: ResponsiveImageProps) {
  const record = asset ?? image;
  if (!record) {
    throw new Error("ResponsiveImage requires an asset.");
  }

  const safe = allowedRoles ? assertPresentation(record, allowedRoles) : record;
  if (!allowedRoles && safe.role === "PROVE") {
    assertPresentation(safe, ["PROVE"]);
  }

  const [failed, setFailed] = useState(false);
  const fitClass = safe.objectFit === "contain" ? "fit-contain" : "fit-cover";

  return (
    <figure className={`responsive-image-wrap ${fitClass} ${failed ? "is-missing" : ""} ${className}`.trim()}>
      {failed ? (
        <div className="atmospheric-fallback" role="img" aria-label={safe.alt} />
      ) : (
        // Native img so missing public files still render and can fall back.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={safe.src}
          srcSet={safe.srcSet}
          sizes={sizes}
          alt={safe.alt}
          width={safe.width}
          height={safe.height}
          className={`responsive-image ${imgClassName}`.trim()}
          style={{ objectPosition: safe.objectPosition }}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          onClick={onOpen}
          {...imgProps}
        />
      )}
      {showCaption && safe.caption ? <figcaption className="image-caption">{safe.caption}</figcaption> : null}
    </figure>
  );
}

export function useImageExists(src: string) {
  const [exists, setExists] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    const probe = new window.Image();
    probe.onload = () => {
      if (!cancelled) setExists(true);
    };
    probe.onerror = () => {
      if (!cancelled) setExists(false);
    };
    probe.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return exists;
}

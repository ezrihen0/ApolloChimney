"use client";

import { useId, useState } from "react";

import { crownRepairPair, type BeforeAfterPair } from "@/lib/images";
import { assertRealOnly } from "@/lib/images";

type BeforeAfterSliderProps = {
  pair?: BeforeAfterPair;
  className?: string;
};

export function BeforeAfterSlider({ pair = crownRepairPair, className = "" }: BeforeAfterSliderProps) {
  const before = assertRealOnly(pair.before);
  const after = assertRealOnly(pair.after);
  const [position, setPosition] = useState(52);
  const [failed, setFailed] = useState(false);
  const id = useId();

  if (failed) {
    return (
      <div className={`before-after is-missing ${className}`.trim()} role="img" aria-label={pair.caption}>
        <p className="image-caption" style={{ padding: "1.25rem", color: "var(--cream)" }}>
          {pair.caption}
        </p>
      </div>
    );
  }

  return (
    <div className={`before-after ${className}`.trim()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={before.src} alt={before.alt} width={before.width} height={before.height} onError={() => setFailed(true)} />
      <div className="before-after-after" style={{ width: `${position}%` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={after.src}
          alt={after.alt}
          width={after.width}
          height={after.height}
          style={{ width: `${(100 / position) * 100}%`, maxWidth: "none", height: "100%", objectFit: "contain" }}
          onError={() => setFailed(true)}
        />
      </div>
      <span className="before-after-label" style={{ left: "0.75rem" }}>
        Before
      </span>
      <span className="before-after-label" style={{ right: "0.75rem" }}>
        After
      </span>
      <div className="before-after-handle" style={{ left: `${position}%` }} />
      <input
        id={id}
        className="before-after-slider"
        type="range"
        min={2}
        max={98}
        value={position}
        aria-label={`Compare ${pair.title} before and after`}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
    </div>
  );
}

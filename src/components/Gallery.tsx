"use client";

import { useEffect, useState } from "react";
import Photo from "./Photo";
import { asset } from "@/lib/format";

export default function Gallery({ images }: { images: string[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const real = images.filter(Boolean);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i! + 1) % real.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i! - 1 + real.length) % real.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, real.length]);

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button
            key={i}
            className="gallery-item"
            onClick={() => src && setIdx(real.indexOf(src))}
            aria-label={`Ảnh ${i + 1}`}
          >
            <Photo src={src} alt={`Ảnh cưới ${i + 1}`} />
          </button>
        ))}
      </div>

      {idx !== null && real[idx] && (
        <div className="lightbox" onClick={() => setIdx(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(real[idx])} alt="" onClick={(e) => e.stopPropagation()} />
          {real.length > 1 && (
            <>
              <button
                className="lb-nav lb-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setIdx((idx - 1 + real.length) % real.length);
                }}
              >
                ‹
              </button>
              <button
                className="lb-nav lb-next"
                onClick={(e) => {
                  e.stopPropagation();
                  setIdx((idx + 1) % real.length);
                }}
              >
                ›
              </button>
            </>
          )}
          <button className="lb-close" onClick={() => setIdx(null)}>
            ×
          </button>
        </div>
      )}
    </>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { _id: string; url: string; caption?: string };

export default function RollingGallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // CSS animates the track; manual controls switch to a single photo.
  if (!photos.length) return null;
  return (
    <div className="mx-auto mt-12 max-w-5xl" aria-label="Event photo gallery">
      {paused ? (
        <div className="relative mx-auto aspect-[16/7] max-w-3xl overflow-hidden rounded-2xl bg-neutral-900">
          <Image src={photos[index].url} alt={photos[index].caption || "Event photo"} fill sizes="80vw" className="object-cover grayscale" />
        </div>
      ) : (
        <div className="gallery-window overflow-hidden rounded-2xl">
          <div className="gallery-track flex w-max gap-3">
            {[...photos, ...photos].map((photo, i) => (
              <div key={i} className="relative h-44 w-64 shrink-0 overflow-hidden rounded-xl bg-neutral-900 sm:h-52 sm:w-80" aria-hidden={i >= photos.length}>
                <Image src={photo.url} alt={photo.caption || "Event photo"} fill sizes="320px" className="object-cover grayscale" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="mt-4 flex justify-center gap-4 text-sm text-white">
        <button type="button" onClick={() => { setIndex((index + photos.length - 1) % photos.length); setPaused(true); }}>Previous</button>
        <button type="button" onClick={() => setPaused(!paused)}>{paused ? "Play gallery" : "Pause gallery"}</button>
        <button type="button" onClick={() => { setIndex((index + 1) % photos.length); setPaused(true); }}>Next</button>
      </div>
    </div>
  );
}

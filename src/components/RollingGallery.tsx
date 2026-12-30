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
        <div className="relative mx-auto aspect-[16/7] max-w-3xl overflow-hidden rounded-2xl bg-[#f0effa]">
          <Image src={photos[index].url} alt={photos[index].caption || "Event photo"} fill sizes="80vw" className="object-cover" />
        </div>
      ) : (
        <div className="gallery-window overflow-hidden rounded-2xl">
          <div className="gallery-track flex w-max gap-3">
            {[...photos, ...photos].map((photo, i) => (
              <div key={i} className="relative h-44 w-64 shrink-0 overflow-hidden rounded-xl bg-[#f0effa] sm:h-52 sm:w-80" aria-hidden={i >= photos.length}>
                <Image src={photo.url} alt={photo.caption || "Event photo"} fill sizes="320px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="mt-4 flex justify-center gap-3" aria-label="Gallery controls">
        <button type="button" aria-label="Previous photo" title="Previous photo" className="gallery-control"
          onClick={() => { setIndex((index + photos.length - 1) % photos.length); setPaused(true); }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button type="button" aria-label={paused ? "Play gallery" : "Pause gallery"} title={paused ? "Play gallery" : "Pause gallery"}
          className="gallery-control" onClick={() => setPaused(!paused)}>
          {paused ? (
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m8 5 11 7-11 7z"/></svg>
          ) : (
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M9 5v14M15 5v14"/></svg>
          )}
        </button>
        <button type="button" aria-label="Next photo" title="Next photo" className="gallery-control"
          onClick={() => { setIndex((index + 1) % photos.length); setPaused(true); }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  );
}

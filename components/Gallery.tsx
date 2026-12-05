"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const localImages = [
  { src: "/images/decoration5.jpg", alt: "Gold and navy head table with throne and white floral garland" },
  { src: "/images/decoration2.jpg", alt: "Burgundy and blush balloon garland over a dessert table" },
  { src: "/images/decoration10.jpg", alt: "Black and gold table setting with crystal centerpiece" },
  { src: "/images/decoration4.jpg", alt: "Blush ruffled head table with rose gold drapery and throne" },
  { src: "/images/decoration15.jpg", alt: "Black and gold sequin stage with red ceiling drapery" },
  { src: "/images/decoration12.jpg", alt: "Ivory reception with gold sashes and tall floral centerpieces" },
  { src: "/images/decoration7.jpg", alt: "Quinceañera head table with gold drapery and butterflies" },
  { src: "/images/decoration9.jpg", alt: "Ballroom with black linens, gold sashes and draped ceiling" },
  { src: "/images/decoration6.jpg", alt: "Purple and white balloon arch over a garden backdrop" },
  { src: "/images/decoration3.jpg", alt: "Gold sequin backdrop with custom foam name letters" },
  { src: "/images/decoration11.jpg", alt: "Black and pink head table with satin drapery" },
  { src: "/images/decoration1.jpg", alt: "Reception hall with purple uplighting and set tables" },
  { src: "/images/decoration13.jpg", alt: "Reception tables with red roses and ivory draped ceiling" },
  { src: "/images/decoration14.jpg", alt: "Black tables with red sashes beneath string lights" },
  { src: "/images/decoration8.jpg", alt: "Rainbow balloon arch for a class of 2023 graduation" },
];

interface Props {
  supabaseImages?: { src: string; alt: string }[];
}

export default function Gallery({ supabaseImages }: Props) {
  const images = supabaseImages && supabaseImages.length > 0 ? supabaseImages : localImages;
  const [active, setActive] = useState<number | null>(null);
  const count = images.length;

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(() => setActive((i) => (i === null ? null : (i - 1 + count) % count)), [count]);
  const next = useCallback(() => setActive((i) => (i === null ? null : (i + 1) % count)), [count]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, prev, next]);

  return (
    <section className="section" id="portfolio">
      <div className="wrap">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow eyebrow--center">Portfolio</span>
          <h2 className="h2">
            Real rooms, <em>real celebrations.</em>
          </h2>
          <p className="lead">
            A few of the halls, backyards and ballrooms our team has transformed. Every photo
            here is an event we designed and installed.
          </p>
        </Reveal>

        <div className="gallery">
          {images.map((img, i) => (
            <button
              key={img.src + i}
              className="gallery__item"
              onClick={() => setActive(i)}
              aria-label={`Open photo: ${img.alt || `event ${i + 1}`}`}
            >
              <Image
                src={img.src}
                alt={img.alt || `Event designed by Piccolinas Party`}
                width={900}
                height={700}
                sizes="(max-width: 720px) 46vw, 30vw"
                style={{ width: "100%", height: "auto" }}
              />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button className="lightbox__btn lightbox__btn--close" onClick={close} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <button
            className="lightbox__btn lightbox__btn--prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
          >
            ←
          </button>
          <div className="lightbox__img" onClick={(e) => e.stopPropagation()}>
            <Image src={images[active].src} alt={images[active].alt} fill sizes="100vw" />
          </div>
          <button
            className="lightbox__btn lightbox__btn--next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
          >
            →
          </button>
          <div className="lightbox__count">
            {active + 1} / {count}
          </div>
        </div>
      )}
    </section>
  );
}

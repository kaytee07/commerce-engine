import type { CSSProperties } from "react";
import Image from "next/image";

const slides = [
  { src: "/brand/cap-khaki.jpg", alt: "Khaki cap with navy embroidery" },
  { src: "/brand/cap-black.jpg", alt: "Black embroidered cap" },
  { src: "/brand/cap-stone.jpg", alt: "Stone embroidered cap" },
  { src: "/brand/cap-three-stripe.jpg", alt: "Black cap with white stripes" },
  { src: "/brand/caps-assorted.png", alt: "Assorted caps in neutral colors" },
  { src: "/brand/caps-stacked.png", alt: "Stack of caps in four colors" },
] as const;

export function BrandCarousel({
  className = "",
  priority = false,
  startIndex = 0,
}: {
  className?: string;
  priority?: boolean;
  startIndex?: number;
}) {
  const normalizedStart = ((startIndex % slides.length) + slides.length) % slides.length;

  return (
    <div
      className={`brand-carousel ${className}`.trim()}
      role="img"
      aria-label="A rotating selection of caps from P10 Caps"
    >
      {slides.map((slide, index) => (
        <div
          className="brand-carousel-slide"
          style={{
            "--slide-index":
              (index - normalizedStart + slides.length) % slides.length,
          } as CSSProperties}
          key={slide.src}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={priority && index === 0}
            sizes="(max-width: 720px) 100vw, 60vw"
          />
        </div>
      ))}
      <span className="brand-carousel-label" aria-hidden="true">
        The P10 Caps edit
      </span>
      <span className="brand-carousel-progress" aria-hidden="true" />
    </div>
  );
}

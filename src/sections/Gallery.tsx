import { useCallback, useEffect, useRef, useState } from "react";

type Photo = {
  src: string;
  alt: string;
  span?: string;
  badge?: string;
};

const photos: Photo[] = [
  {
    src: "/bmwingarage.webp",
    alt: "BMW finished and ready inside our garage bay.",
    span: "lg:row-span-2 lg:col-span-2",
    badge: "After",
  },
  {
    src: "/workerscleaningcar.webp",
    alt: "Our team hand-washing a customer's car.",
    badge: "In progress",
  },
  {
    src: "/bmw.webp",
    alt: "Mirror-finish hand wash on a BMW.",
    badge: "After",
  },
  {
    src: "/insidecar.webp",
    alt: "Interior detail. Dashboard and console.",
    badge: "After",
  },
  {
    src: "/insidecar2.webp",
    alt: "Interior detail. Seats and trim.",
  },
  {
    src: "/insidecar3.webp",
    alt: "Interior detail. Deep clean finish.",
    badge: "After",
  },
];

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () =>
      setOpenIndex((i) => (i === null ? null : (i + 1) % photos.length)),
    [],
  );
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? null : (i - 1 + photos.length) % photos.length,
      ),
    [],
  );

  // Keyboard nav + body-scroll lock while open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close, next, prev]);

  // Preload adjacent images
  useEffect(() => {
    if (openIndex === null) return;
    const ahead = (openIndex + 1) % photos.length;
    const behind = (openIndex - 1 + photos.length) % photos.length;
    [ahead, behind].forEach((i) => {
      const img = new Image();
      img.src = photos[i].src;
    });
  }, [openIndex]);

  // Touch-swipe for mobile
  const touchStartX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      if (dx < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.22em]">
              Our work
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
              The proof is
              <br />
              <span className="text-ink/60">in the shine.</span>
            </h2>
          </div>
          <a
            href="https://www.google.com/search?q=the+district+hand+car+wash"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-brand-600 hover:text-brand-700 min-h-[44px]"
          >
            See Google Reviews
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M11 3a1 1 0 100 2h2.586l-7.293 7.293a1 1 0 001.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M4 5a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3a1 1 0 10-2 0v3H4V7h3a1 1 0 100-2H4z" />
            </svg>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3">
          {photos.map((p, i) => (
            <figure
              key={p.src}
              className={`group relative overflow-hidden rounded-2xl bg-ink/5 ${
                p.span ?? ""
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`Open photo: ${p.alt}`}
                className="absolute inset-0 cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {p.badge && (
                  <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-ink text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm">
                    {p.badge}
                  </span>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M15 3h6v6h-2V6.41l-5.29 5.3-1.42-1.42L17.59 5H15V3zM9 21H3v-6h2v2.59l5.29-5.3 1.42 1.42L6.41 19H9v2z" />
                  </svg>
                </span>
                <figcaption className="pointer-events-none absolute bottom-3 left-3 right-14 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.alt}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 backdrop-blur-sm"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Close */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label="Close photo viewer"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 text-cream border border-white/15 z-10"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>

          {/* Counter */}
          <span className="absolute top-6 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-cream/85 text-xs font-semibold tracking-wider">
            {openIndex + 1} / {photos.length}
          </span>

          {/* Prev */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-white/10 hover:bg-white/20 text-cream border border-white/15"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
              <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-full bg-white/10 hover:bg-white/20 text-cream border border-white/15"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
              <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </button>

          {/* Image */}
          <figure
            className="relative max-w-[92vw] max-h-[82vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={photos[openIndex].src}
              alt={photos[openIndex].alt}
              className="max-w-[92vw] max-h-[78vh] w-auto h-auto object-contain rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
            />
            <figcaption className="mt-4 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-cream text-sm text-center max-w-[92vw]">
              {photos[openIndex].alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

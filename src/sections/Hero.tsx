import { useCallback, useEffect, useRef, useState } from "react";
import { brand } from "../brand";

function CountUp({
  target,
  suffix = "",
  duration = 1600,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  const start = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target);
      return;
    }

    if (target === 0) {
      setValue(0);
      return;
    }

    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) start();
      },
      { threshold: 0.2 },
    );
    io.observe(ref.current);

    // 2s fallback in case the observer never fires
    const fallback = window.setTimeout(start, 2000);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, [start]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 sm:pt-48 pb-24 sm:pb-32 bg-ink text-cream"
    >
      {/* video backdrop with static-image fallback */}
      <video
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/bmwingarage.webp"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* soft gradient overlay for legibility */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,31,36,0.35) 0%, rgba(14,31,36,0.55) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 text-center">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium uppercase tracking-[0.18em] text-cream/85">
          <span className="h-1.5 w-1.5 rounded-full bg-cream/70" />
          Hand-washed in the Medical Center
        </span>

        <h1 className="mt-7 text-5xl sm:text-7xl md:text-8xl font-bold leading-[0.95]">
          The two-bucket
          <br />
          <span className="text-cream/85">hand wash.</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base uppercase tracking-[0.22em] text-cream/70 font-semibold">
          For Houston cars.
        </p>

        <p className="mt-7 mx-auto max-w-xl text-base sm:text-lg text-cream/75 leading-relaxed">
          {brand.description}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream hover:bg-white text-ink font-semibold transition-colors"
          >
            See pricing
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M11.293 4.293a1 1 0 011.414 0l4.999 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 010-1.414z" />
            </svg>
          </a>
          <a
            href={brand.phoneHref}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/20 backdrop-blur-sm transition-colors"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.21 2.2z" />
            </svg>
            Call {brand.phone}
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-3 gap-4 sm:gap-10 max-w-2xl mx-auto">
          {[
            { target: 30, suffix: " min", v: "Express finish" },
            { target: 100, suffix: "%", v: "Hand finished" },
            { target: 0, suffix: "", v: "Automated brushes" },
          ].map((s) => (
            <div key={s.v} className="text-center">
              <dt className="text-2xl sm:text-4xl font-display font-bold text-white">
                <CountUp target={s.target} suffix={s.suffix} />
              </dt>
              <dd className="mt-1 text-xs sm:text-sm uppercase tracking-widest text-cream/60">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

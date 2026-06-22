import { brand } from "../brand";

export function Owner() {
  return (
    <section id="story" className="relative py-24 sm:py-32 bg-cream overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-ink/[0.06] shadow-[0_30px_60px_-30px_rgba(10,15,31,0.45)]">
            <img
              src={brand.owner.photo}
              alt="The District team hand-washing a car"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
            />
            <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 text-ink text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-sm">
              Our story
            </span>
          </div>
          {/* decorative blob */}
          <div
            aria-hidden
            className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-brand-300/30 blur-2xl"
          />
        </div>

        <div className="lg:col-span-7">
          <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.22em]">
            Why we built this
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            Houston deserves
            <br />
            <span className="text-ink/60">a hand wash.</span>
          </h2>
          <p className="mt-6 text-lg text-ink/75 leading-relaxed">
            {brand.owner.blurb}
          </p>
          <p className="mt-4 text-base text-ink/60 leading-relaxed">
            That's it. No franchise rulebook, no upsell scripts, no automated brushes
            scratching clear coats. Just a small team that thinks a car drive home should
            feel like a victory lap.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-ink/[0.08] text-sm text-ink/75">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Two-bucket method
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-ink/[0.08] text-sm text-ink/75">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Hand-finished, every car
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-ink/[0.08] text-sm text-ink/75">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              Medical Center local
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

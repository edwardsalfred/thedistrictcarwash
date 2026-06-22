const steps = [
  {
    n: "01",
    title: "Pull in",
    time: "2 min",
    blurb: "Roll up, hop out. Tell our team what your car needs. No appointment required for express services.",
  },
  {
    n: "02",
    title: "Hand wash",
    time: "15 min",
    blurb: "Two-bucket method, soft mitts, gentle pressure. Wheels, tires, and trim get individual attention.",
  },
  {
    n: "03",
    title: "Detail and dry",
    time: "10 min",
    blurb: "Streak-free hand dry, tire shine, glass clean, interior wipe-down. Every surface gets touched.",
  },
  {
    n: "04",
    title: "Drive away",
    time: "3 min",
    blurb: "Final walkaround with you. If it isn't perfect, we make it perfect. That's the District guarantee.",
  },
];

export function Process() {
  return (
    <section className="relative py-24 sm:py-32 bg-ink text-cream overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(600px circle at 20% 0%, rgba(100,170,185,0.28), transparent 60%), radial-gradient(600px circle at 80% 100%, rgba(58,122,139,0.22), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-5">
            <span className="text-brand-300 text-xs font-bold uppercase tracking-[0.22em]">
              The process
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
              Four steps.
              <br />
              <span className="text-cream/50">Thirty minutes.</span>
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 text-cream/65 text-lg leading-relaxed">
            We've cut the fluff and kept the craft. Every wash is hand-finished by
            trained detailers. No automated brushes. No rushed corners.
          </p>
        </div>

        <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="relative rounded-3xl bg-white/[0.04] border border-white/10 p-7 hover:bg-white/[0.07] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-bold text-brand-300">
                  {s.n}
                </span>
                {i < steps.length - 1 && (
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="hidden lg:block h-5 w-5 text-cream/30"
                  >
                    <path d="M11.293 4.293a1 1 0 011.414 0l4.999 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 010-1.414z" />
                  </svg>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-300/80">
                  {s.time}
                </span>
              </div>
              <p className="mt-2 text-cream/65 text-sm leading-relaxed">{s.blurb}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

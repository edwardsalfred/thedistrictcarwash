const plans = [
  {
    name: "Express",
    price: "$19",
    sub: "/ wash",
    features: [
      "Exterior hand wash",
      "Wheels & tires cleaned",
      "Hand dry, streak-free",
      "Tire shine",
      "Air freshener",
    ],
    cta: "Most popular for a quick clean",
    highlight: false,
  },
  {
    name: "Signature",
    price: "$39",
    sub: "/ wash",
    features: [
      "Everything in Express",
      "Interior vacuum + wipe-down",
      "Window & dashboard clean",
      "Door jambs detailed",
      "Spray wax & sealant",
    ],
    cta: "Our most-loved package",
    highlight: true,
  },
  {
    name: "Premier Detail",
    price: "$129",
    sub: "+ from",
    features: [
      "Everything in Signature",
      "Clay-bar decontamination",
      "Leather conditioning",
      "Engine bay refresh",
      "6-month sealant",
    ],
    cta: "Showroom finish, every time",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.22em]">
            Packages
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            Honest pricing.
            <br />
            <span className="text-ink/60">Every level shines.</span>
          </h2>
          <p className="mt-5 text-ink/65 text-lg leading-relaxed">
            Pick what your ride needs today. No memberships required, no upsells
            at the window.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl p-8 transition-all ${
                p.highlight
                  ? "bg-ink text-cream shadow-[0_40px_80px_-30px_rgba(100,170,185,0.55)] -translate-y-2"
                  : "bg-white border border-ink/[0.06]"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-500 text-white text-[11px] font-bold uppercase tracking-wider">
                  Most popular
                </span>
              )}
              <h3
                className={`text-sm font-bold uppercase tracking-[0.18em] ${
                  p.highlight ? "text-brand-300" : "text-brand-600"
                }`}
              >
                {p.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold">{p.price}</span>
                <span
                  className={`text-sm ${
                    p.highlight ? "text-cream/60" : "text-ink/50"
                  }`}
                >
                  {p.sub}
                </span>
              </div>
              <p
                className={`mt-2 text-sm ${
                  p.highlight ? "text-cream/70" : "text-ink/60"
                }`}
              >
                {p.cta}
              </p>

              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                        p.highlight ? "text-brand-300" : "text-brand-500"
                      }`}
                    >
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 block text-center px-5 py-3 rounded-full font-semibold transition-colors ${
                  p.highlight
                    ? "bg-brand-500 hover:bg-brand-400 text-white"
                    : "bg-ink hover:bg-brand-700 text-cream"
                }`}
              >
                Book {p.name}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-ink/50">
          SUVs, trucks, and larger vehicles +$5–$15 depending on size. Cash and all
          major cards accepted.
        </p>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Express Hand Wash",
    blurb:
      "Two-bucket wash, low-pressure rinse, tire dressing, and a streak-free hand dry. In and out in 30 minutes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M12 2C8 7 6 10 6 13a6 6 0 0 0 12 0c0-3-2-6-6-11z" />
      </svg>
    ),
  },
  {
    title: "Full Interior Detail",
    blurb:
      "Deep vacuum, steam-clean upholstery, leather conditioning, dashboard rejuvenation, and odor neutralization.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M3 12h18v2H3v-2zm2-5h14a2 2 0 0 1 2 2v2H3V9a2 2 0 0 1 2-2zm0 9h14a2 2 0 0 1 2 2v2H3v-2a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    title: "Premium Ceramic Coat",
    blurb:
      "Pro-grade ceramic sealant that beads water, repels grime, and locks in a glass-deep shine for months.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
      </svg>
    ),
  },
  {
    title: "Clay + Polish",
    blurb:
      "Clay-bar decontamination and a single-stage polish that erases swirl marks and refreshes paint clarity.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm-1-5h2v2h-2v-2zm0-10h2v8h-2V7z" />
      </svg>
    ),
  },
  {
    title: "Headlight Restoration",
    blurb:
      "Bring foggy, oxidized lenses back to crystal clarity for a safer drive and a refreshed front-end look.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M12 4a8 8 0 0 1 8 8h-2a6 6 0 1 0-12 0H4a8 8 0 0 1 8-8zm0 18a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2z" />
      </svg>
    ),
  },
  {
    title: "Engine Bay Detail",
    blurb:
      "Safe degrease, soft-brush scrub, and dressing. Your engine looks as good as the rest of the ride.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
        <path d="M5 6h14l-1 4h2v8H4v-8h2L5 6zm3 10h2v-2H8v2zm6 0h2v-2h-2v2z" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.22em]">
            Our services
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            More than a wash.
            <br />
            <span className="text-ink/60">A finish you can feel.</span>
          </h2>
          <p className="mt-5 text-ink/65 text-lg leading-relaxed">
            From a quick exterior refresh to full ceramic protection, every package
            is hand-delivered by detailers who actually care.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative rounded-3xl bg-white p-7 border border-ink/[0.06] hover:border-brand-400 hover:shadow-[0_30px_60px_-25px_rgba(100,170,185,0.45)] transition-all duration-300"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-ink/65 leading-relaxed">{s.blurb}</p>
              <span className="mt-5 inline-flex items-center text-sm font-semibold text-brand-600 opacity-0 group-hover:opacity-100 translate-x-[-4px] group-hover:translate-x-0 transition-all">
                Learn more
                <svg
                  viewBox="0 0 20 20"
                  className="ml-1 h-4 w-4"
                  fill="currentColor"
                >
                  <path d="M11.293 4.293a1 1 0 011.414 0l4.999 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 010-1.414z" />
                </svg>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

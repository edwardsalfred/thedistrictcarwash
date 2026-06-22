const perks = [
  {
    title: "Free coffee",
    blurb: "Fresh pot all day. Nobody waits for their car holding a stale cup.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8zm14 1h2a2 2 0 0 1 0 4h-2V9zM7 2h2v3H7V2zm4 0h2v3h-2V2z" />
      </svg>
    ),
  },
  {
    title: "Cold bottled water",
    blurb: "Houston summer doesn't quit. Neither does the cooler.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M8 2h8v3l-1 2v12a3 3 0 0 1-3 3h-0a3 3 0 0 1-3-3V7L8 5V2zm2 7v9a1 1 0 0 0 2 0V9h-2z" />
      </svg>
    ),
  },
  {
    title: "Fast Wi-Fi",
    blurb: "Pick up the work email or stream the game. Either way, you're covered.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 18a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0-5c1.7 0 3.2.6 4.3 1.7l-1.4 1.4A4 4 0 0 0 12 15a4 4 0 0 0-2.9 1.1l-1.4-1.4A6 6 0 0 1 12 13zm0-5c3.3 0 6.3 1.3 8.5 3.5l-1.4 1.4A10 10 0 0 0 12 10a10 10 0 0 0-7.1 2.9L3.5 11.5A12 12 0 0 1 12 8zm0-5c5 0 9.5 2 12.7 5.3l-1.4 1.4A16 16 0 0 0 12 5 16 16 0 0 0 .7 9.7L-.7 8.3A18 18 0 0 1 12 3z" />
      </svg>
    ),
  },
  {
    title: "Watch the wash",
    blurb: "Glass between you and the bay. See every pass, every wipe, every detail.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 5C7 5 2.7 8.1 1 12c1.7 3.9 6 7 11 7s9.3-3.1 11-7c-1.7-3.9-6-7-11-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    ),
  },
];

export function WhileYouWait() {
  return (
    <section id="lounge" className="relative py-24 sm:py-32 bg-brand-50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.22em]">
            While you wait
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            A real chair.
            <br />
            <span className="text-ink/60">A real cup of coffee.</span>
          </h2>
          <p className="mt-5 text-ink/65 text-lg leading-relaxed">
            Sitting in a sticky vinyl chair watching the news on mute isn't a car-wash
            experience. We built a lounge so the wait feels like the wash: hand-finished.
          </p>
          <p className="mt-4 text-ink/55 text-base leading-relaxed">
            Pull up before a shift at TMC, between errands in the Med Center, or on the way
            home. Most washes are done before your first refill.
          </p>
        </div>

        <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {perks.map((p) => (
            <li
              key={p.title}
              className="group rounded-3xl bg-white p-6 border border-ink/[0.06] hover:border-brand-400 hover:shadow-[0_24px_48px_-20px_rgba(100,170,185,0.35)] transition-all"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                {p.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-1.5 text-sm text-ink/65 leading-relaxed">{p.blurb}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

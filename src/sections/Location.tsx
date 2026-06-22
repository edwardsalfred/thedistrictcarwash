import { brand } from "../brand";

export function Location() {
  return (
    <section id="location" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-brand-600 text-xs font-bold uppercase tracking-[0.22em]">
            Visit us
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
            Hand-washing
            <br />
            <span className="text-ink/60">the Medical Center.</span>
          </h2>
          <p className="mt-5 text-ink/65 text-lg leading-relaxed">
            We're set up to serve the Texas Medical Center and the neighborhoods around it.
            Easy in, easy out. Pull up any time during business hours. No appointment needed
            for express services.
          </p>

          <div className="mt-8 space-y-5">
            <Row
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                </svg>
              }
              title="Address"
              lines={[brand.address.line1, brand.address.line2]}
            />
            <Row
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 6v6l4 2 1-1.5-3.5-2V6H12z" />
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
                </svg>
              }
              title="Hours"
              lines={brand.hours.map((h) => `${h.day} · ${h.time}`)}
            />
            <Row
              icon={
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.21 2.2z" />
                </svg>
              }
              title="Phone"
              lines={[
                <a
                  key="ph"
                  href={brand.phoneHref}
                  className="inline-block py-2 text-ink hover:text-brand-600 min-h-[44px]"
                >
                  {brand.phone}
                </a>,
              ]}
            />
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              brand.address.mapsQuery,
            )}`}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink hover:bg-brand-700 text-cream font-semibold transition-colors"
          >
            Get directions
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
              <path d="M11.293 4.293a1 1 0 011.414 0l4.999 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 010-1.414z" />
            </svg>
          </a>
        </div>

        <div className="relative aspect-[5/4] rounded-3xl overflow-hidden border border-ink/[0.06] shadow-[0_30px_60px_-30px_rgba(10,15,31,0.4)]">
          <iframe
            title="The District Car Wash map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              brand.address.mapsQuery,
            )}&output=embed`}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Row({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode;
  title: string;
  lines: React.ReactNode[];
}) {
  return (
    <div className="flex gap-4">
      <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-ink/50">
          {title}
        </div>
        <div className="mt-1 space-y-0.5 text-ink/80">
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

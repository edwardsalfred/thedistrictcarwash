import { useEffect, useState } from "react";
import { brand } from "../brand";
import { Logo } from "../components/Logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Gallery" },
  { href: "#story", label: "Story" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-cream/85 border-b border-ink/10 text-ink"
          : "bg-transparent text-cream"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-32 sm:h-40 flex items-center justify-between">
        <a href="#top" className="flex items-center py-1 -my-1 min-h-[44px]">
          <Logo
            className="h-28 sm:h-36"
            variant={scrolled ? "default" : "light"}
          />
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-ink/70 hover:text-brand-600"
                  : "text-cream/85 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href={brand.phoneHref}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              scrolled
                ? "bg-ink text-cream hover:bg-brand-600"
                : "bg-brand-400 text-ink hover:bg-brand-300"
            }`}
          >
            {brand.phone}
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className={`md:hidden grid place-items-center h-10 w-10 rounded-full border ${
            scrolled ? "border-ink/20" : "border-cream/40"
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-5 transition-transform ${
                scrolled ? "bg-ink" : "bg-cream"
              } ${open ? "translate-y-1 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 transition-opacity ${
                scrolled ? "bg-ink" : "bg-cream"
              } ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 transition-transform ${
                scrolled ? "bg-ink" : "bg-cream"
              } ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {/* mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-cream border-b border-ink/10`}
      >
        <div className="px-5 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-ink/80 font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href={brand.phoneHref}
            className="mt-2 px-4 py-3 rounded-full bg-ink text-cream text-center font-semibold"
          >
            Call {brand.phone}
          </a>
        </div>
      </div>
    </header>
  );
}

import { brand } from "../brand";
import { Logo } from "../components/Logo";

export function Footer() {
  return (
    <footer className="bg-ink-soft text-cream/70 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-2">
          <Logo className="h-36 sm:h-48" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            {brand.tagline}
          </p>
          <div className="mt-5 flex gap-3">
            <Social href={brand.social.facebook} label="Facebook">
              <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-3h2.4V9.4c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5V12h2.6l-.4 3h-2.2v7A10 10 0 0 0 22 12z" />
            </Social>
            <Social href={brand.social.instagram} label="Instagram">
              <path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.8.2 2.4.5.7.3 1.3.7 1.9 1.3.6.6 1 1.2 1.3 1.9.3.6.5 1.4.5 2.4.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.8-.5 2.4-.3.7-.7 1.3-1.3 1.9-.6.6-1.2 1-1.9 1.3-.6.3-1.4.5-2.4.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.8-.2-2.4-.5a5.2 5.2 0 0 1-1.9-1.3 5.2 5.2 0 0 1-1.3-1.9c-.3-.6-.5-1.4-.5-2.4C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.8.5-2.4.3-.7.7-1.3 1.3-1.9.6-.6 1.2-1 1.9-1.3.6-.3 1.4-.5 2.4-.5C9 2 9.3 2 12 2zm0 5.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.8-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0z" />
            </Social>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-[0.18em]">
            Visit
          </h4>
          <ul className="mt-4 space-y-1 text-sm">
            <li className="py-1">{brand.address.line1}</li>
            <li className="py-1">{brand.address.line2}</li>
            <li>
              <a
                href={brand.phoneHref}
                className="block py-2 hover:text-white min-h-[44px]"
              >
                {brand.phone}
              </a>
            </li>
            <li>
              <a
                href={brand.emailHref}
                className="block py-2 hover:text-white min-h-[44px]"
              >
                {brand.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-[0.18em]">
            Hours
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {brand.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3">
                <span>{h.day}</span>
                <span className="text-cream/50">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-cream/40">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span>
            Created by{" "}
            <a
              href="https://www.chatbotboy.ai/"
              target="_blank"
              rel="noopener"
              className="inline-block py-2 text-brand-300 hover:text-white font-semibold border-b border-brand-300/40 hover:border-white min-h-[44px]"
            >
              Chatbot Boy AI
            </a>
          </span>
          <span>Hand-washed in the Medical Center, Houston TX</span>
        </div>
      </div>
    </footer>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] border border-white/10 hover:bg-brand-500 hover:border-brand-500 transition-colors"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-cream">
        {children}
      </svg>
    </a>
  );
}

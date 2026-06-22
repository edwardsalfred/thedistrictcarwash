import { useState } from "react";
import { brand } from "../brand";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-ink text-cream overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(700px circle at 80% 20%, rgba(100,170,185,0.32), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <span className="text-brand-300 text-xs font-bold uppercase tracking-[0.22em]">
          Let's talk
        </span>
        <h2 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
          Book a wash or
          <br />
          <span className="text-cream/50">ask us anything.</span>
        </h2>
        <p className="mt-5 max-w-xl mx-auto text-cream/65 leading-relaxed">
          Drop us a note for fleet pricing, special detailing requests, or to
          schedule ahead. We'll get back to you the same day.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-12 mx-auto max-w-2xl text-left grid sm:grid-cols-2 gap-4"
        >
          <Field label="Name" name="name" required />
          <Field label="Phone" name="phone" type="tel" />
          <Field label="Email" name="email" type="email" required className="sm:col-span-2" />
          <Field
            label="What does your ride need?"
            name="message"
            as="textarea"
            required
            className="sm:col-span-2"
          />
          <button
            type="submit"
            disabled={sent}
            className="sm:col-span-2 mt-2 px-7 py-4 rounded-full bg-brand-500 hover:bg-brand-400 disabled:bg-brand-700 disabled:cursor-default text-white font-semibold transition-colors"
          >
            {sent ? "Thanks. We'll be in touch shortly." : "Send message"}
          </button>
        </form>

        <div className="mt-10 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center text-sm">
          <a
            href={brand.phoneHref}
            className="inline-flex items-center justify-center px-4 py-3 text-cream/80 hover:text-white min-h-[44px]"
          >
            📞 {brand.phone}
          </a>
          <span className="hidden sm:inline text-cream/30">·</span>
          <a
            href={brand.emailHref}
            className="inline-flex items-center justify-center px-4 py-3 text-cream/80 hover:text-white min-h-[44px]"
          >
            ✉ {brand.email}
          </a>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  as,
  required,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  as?: "textarea";
  required?: boolean;
  className?: string;
}) {
  const base =
    "w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-cream/40 focus:outline-none focus:border-brand-400 transition-colors";
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-cream/60">
        {label}
      </span>
      {as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          rows={4}
          className={`mt-2 ${base}`}
        />
      ) : (
        <input type={type} name={name} required={required} className={`mt-2 ${base}`} />
      )}
    </label>
  );
}

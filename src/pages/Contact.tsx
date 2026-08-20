import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUDGETS, CONTACT, SERVICES, SOCIALS } from "../data/content";
import {
  EASE,
  Eyebrow,
  IconArrow,
  IconAsterisk,
  Lines,
  Marquee,
  Reveal,
  ServiceGlyph,
} from "../components/ui";

type FormState = {
  name: string;
  company: string;
  email: string;
  service: string;
  budget: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  company: "",
  email: "",
  service: "",
  budget: "",
  message: "",
};

const OFFICES = [
  { city: "Rotterdam", tag: "HQ", lines: [CONTACT.address, CONTACT.phone] },
  { city: "London", tag: "Satellite", lines: ["8 Rivington Street, EC2A", "+44 20 7946 0331"] },
  { city: "Berlin", tag: "Studio", lines: ["Torstraße 140, 10119", "+49 30 555 0119"] },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const set = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Partial<Record<keyof FormState, string>> => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) e.name = "Tell us who to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email doesn't look right.";
    if (!form.service) e.service = "Pick a discipline — or 'not sure yet'.";
    if (form.message.trim().length < 10) e.message = "Give us at least a sentence to work with.";
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 1400);
  };

  const reset = () => {
    setForm(INITIAL);
    setErrors({});
    setStatus("idle");
  };

  const inputCls =
    "w-full border border-paper/15 bg-ink px-4 py-3.5 text-paper placeholder:text-paper/25 transition-colors duration-300 focus:border-signal";

  return (
    <>
      <section className="grid-lines-dark relative overflow-hidden bg-ink pb-28 pt-40 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <Eyebrow dark index="05">
            Contact
          </Eyebrow>
          <Lines
            as="h1"
            text="Say hello. Get loud."
            className="max-w-5xl font-display text-[clamp(2.8rem,7.5vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-tight"
          />
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/65">
              A paragraph about the problem is all we need to start. You'll hear
              back from a strategist — not a salesperson — within one business
              day.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-y border-paper/10 py-3">
          <Marquee duration={20} className="marquee-mask">
            {["Hello", "Hola", "Bonjour", "Hallo", "Ciao", "Hej", "Olá", "Merhaba"].map((w) => (
              <span key={w} className="flex items-center">
                <span className="px-8 font-mono text-xs uppercase tracking-[0.35em] text-paper/40">
                  {w}
                </span>
                <IconAsterisk className="h-3 w-3 text-signal/70" />
              </span>
            ))}
          </Marquee>
        </div>

        <div className="mx-auto mt-16 grid w-full max-w-[1400px] gap-14 px-6 lg:grid-cols-12 md:px-10">
          {/* left column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div>
                {[
                  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
                  { label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
                  { label: "Studio", value: CONTACT.address },
                  { label: "Hours", value: CONTACT.hours },
                ].map((row) => {
                  const inner = (
                    <>
                      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/40">
                        {row.label}
                      </span>
                      <span className="flex items-center gap-3 text-lg font-medium transition-colors duration-300 group-hover:text-signal">
                        {row.value}
                        {row.href && (
                          <IconArrow className="h-4 w-4 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                        )}
                      </span>
                    </>
                  );
                  const cls =
                    "group flex items-center justify-between gap-6 border-t border-paper/15 py-5 last:border-b";
                  return row.href ? (
                    <a key={row.label} href={row.href} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div key={row.label} className={cls}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/40">
                  Elsewhere
                </p>
                <div className="flex flex-wrap gap-x-7 gap-y-3">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-paper/60 transition-colors hover:text-signal"
                    >
                      {s.label}
                      <IconArrow className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-14 grid gap-6">
                {OFFICES.map((o) => (
                  <div
                    key={o.city}
                    className="group border border-paper/15 p-6 transition-colors duration-300 hover:border-signal/60"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                        {o.city}
                      </h3>
                      <span className="bg-signal px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                        {o.tag}
                      </span>
                    </div>
                    {o.lines.map((l) => (
                      <p key={l} className="mt-2 text-sm text-paper/55">
                        {l}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="border border-paper/10 bg-coal p-8 md:p-12">
                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="flex min-h-[480px] flex-col items-center justify-center text-center"
                    >
                      <IconAsterisk className="animate-spin-slower h-16 w-16 text-signal" />
                      <h2 className="mt-8 font-display text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
                        Message received.
                      </h2>
                      <p className="mt-4 max-w-sm leading-relaxed text-paper/60">
                        Thanks, {form.name.split(" ")[0] || "friend"} — a
                        strategist is already reading it. Expect a reply within
                        one business day.
                      </p>
                      <button
                        onClick={reset}
                        className="mt-10 border border-paper/25 px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
                      >
                        Send another
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={onSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.4 }}
                      className="grid gap-7 sm:grid-cols-2"
                    >
                      <div>
                        <label htmlFor="name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
                          Name *
                        </label>
                        <input
                          id="name"
                          value={form.name}
                          onChange={(e) => set("name")(e.target.value)}
                          placeholder="Ada Lovelace"
                          className={inputCls}
                        />
                        {errors.name && (
                          <p className="mt-2 font-mono text-[11px] text-signal">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="company" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
                          Company
                        </label>
                        <input
                          id="company"
                          value={form.company}
                          onChange={(e) => set("company")(e.target.value)}
                          placeholder="Analytical Engines BV"
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => set("email")(e.target.value)}
                          placeholder="ada@engines.io"
                          className={inputCls}
                        />
                        {errors.email && (
                          <p className="mt-2 font-mono text-[11px] text-signal">{errors.email}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
                          What do you need? *
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {[...SERVICES.map((s) => ({ slug: s.slug, label: s.title })), { slug: "not-sure", label: "Not sure yet" }].map((s) => (
                            <button
                              key={s.slug}
                              type="button"
                              onClick={() => set("service")(s.slug)}
                              aria-pressed={form.service === s.slug}
                              className={`flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-300 ${
                                form.service === s.slug
                                  ? "bg-signal text-ink"
                                  : "border border-paper/20 text-paper/60 hover:border-paper/60 hover:text-paper"
                              }`}
                            >
                              {s.slug !== "not-sure" && <ServiceGlyph slug={s.slug} className="h-3.5 w-3.5" />}
                              {s.label}
                            </button>
                          ))}
                        </div>
                        {errors.service && (
                          <p className="mt-2 font-mono text-[11px] text-signal">{errors.service}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
                          Monthly budget
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {BUDGETS.map((b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => set("budget")(b)}
                              aria-pressed={form.budget === b}
                              className={`px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-300 ${
                                form.budget === b
                                  ? "bg-paper text-ink"
                                  : "border border-paper/20 text-paper/60 hover:border-paper/60 hover:text-paper"
                              }`}
                            >
                              {b}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="message" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
                          The problem *
                        </label>
                        <textarea
                          id="message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => set("message")(e.target.value)}
                          placeholder="We're spending €40K/month on paid and the CAC keeps climbing…"
                          className={`${inputCls} resize-none`}
                        />
                        {errors.message && (
                          <p className="mt-2 font-mono text-[11px] text-signal">{errors.message}</p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="group flex w-full items-center justify-center gap-3 bg-signal py-5 font-mono text-xs font-bold uppercase tracking-[0.25em] text-ink transition-colors duration-300 hover:bg-paper disabled:cursor-wait disabled:opacity-70"
                        >
                          {status === "sending" ? (
                            <>
                              <span className="pulse-dot h-2 w-2 rounded-full bg-ink" />
                              Sending…
                            </>
                          ) : (
                            <>
                              Turn up the volume
                              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </>
                          )}
                        </button>
                        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-paper/35">
                          No newsletters. No spam. Just a reply.
                        </p>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

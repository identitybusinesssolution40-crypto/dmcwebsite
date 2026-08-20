import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ENGAGEMENTS, FAQS, SERVICES } from "../data/content";
import {
  ButtonLink,
  EASE,
  Eyebrow,
  IconArrow,
  IconAsterisk,
  IconCheck,
  IconPlus,
  Lines,
  Reveal,
  SectionHead,
} from "../components/ui";

export default function Services() {
  const [openEngagement, setOpenEngagement] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* header */}
      <section className="grid-lines-dark relative overflow-hidden bg-ink pb-24 pt-40 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <Eyebrow dark index="02">
            Services
          </Eyebrow>
          <Lines
            as="h1"
            text="Full-funnel. Full-force."
            className="max-w-5xl font-display text-[clamp(2.8rem,7.5vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-tight"
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <Reveal delay={0.2} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-paper/65">
                Four disciplines that share one brain. Hire us for a single
                lane or let us run the whole engine — either way, every channel
                reports to the same strategy.
              </p>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={0.2 + i * 0.06}>
                  <a
                    href={`#/services/${s.slug}`}
                    className="group flex items-center justify-between border-t border-paper/15 py-4 last:border-b transition-colors duration-300 hover:border-signal"
                  >
                    <span className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-paper/60 transition-colors group-hover:text-paper">
                      <span className="text-signal">{s.num}</span>
                      {s.title} — {s.short}
                    </span>
                    <IconArrow className="h-4 w-4 text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* service blocks */}
      {SERVICES.map((s, i) => (
        <section key={s.slug} className={`${i % 2 === 1 ? "bg-bone" : "bg-paper"} py-24`}>
          <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 md:px-10">
            <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <a href={`#/services/${s.slug}`} className="group relative block overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute left-5 top-5 font-display text-7xl font-extrabold tracking-tight text-outline text-paper mix-blend-difference md:text-8xl">
                  {s.num}
                </span>
                <span className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-signal text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <IconArrow className="h-5 w-5" />
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : ""}>
              <Eyebrow index={s.num}>{s.short}</Eyebrow>
              <Lines
                text={s.title}
                className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl"
              />
              <p className="mt-5 text-lg font-medium text-ink/80">{s.tagline}</p>
              <p className="mt-5 max-w-xl leading-relaxed text-ink/60">{s.intro}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {s.deliverables.slice(0, 4).map((d) => (
                  <span
                    key={d.title}
                    className="border border-ink/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60"
                  >
                    {d.title}
                  </span>
                ))}
              </div>
              <div className="mt-10">
                <ButtonLink to={`/services/${s.slug}`} variant="dark">
                  Explore {s.title}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* engagements */}
      <section className="bg-ink py-28 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <SectionHead dark index="02" eyebrow="Ways to engage" title="Pick your volume." />
          <div>
            {ENGAGEMENTS.map((e, i) => (
              <div key={e.name} className="border-t border-paper/15 last:border-b">
                <button
                  onClick={() => setOpenEngagement(openEngagement === i ? -1 : i)}
                  className="group grid w-full grid-cols-12 items-center gap-4 py-8 text-left"
                  aria-expanded={openEngagement === i}
                >
                  <span className="col-span-6 font-display text-2xl font-extrabold uppercase tracking-tight transition-colors duration-300 group-hover:text-signal md:col-span-4 md:text-4xl">
                    {e.name}
                  </span>
                  <span className="col-span-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50 md:col-span-4">
                    {e.best}
                  </span>
                  <span className="hidden font-mono text-sm text-signal md:col-span-3 md:block">
                    {e.from}
                  </span>
                  <span className="col-span-12 flex justify-end md:col-span-1">
                    <IconPlus
                      className={`h-6 w-6 text-signal transition-transform duration-500 ${
                        openEngagement === i ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {openEngagement === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-4 pb-10 sm:grid-cols-2 lg:grid-cols-4">
                        {e.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-3 border-l border-signal/60 pl-4 text-sm leading-relaxed text-paper/70">
                            <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="bg-paper py-28">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Eyebrow index="03">FAQ</Eyebrow>
                <Lines
                  text="Asked. Answered."
                  className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
                />
                <Reveal delay={0.15}>
                  <p className="mt-6 max-w-xs leading-relaxed text-ink/60">
                    The questions every prospect asks on the first call — so we
                    answered them before the call.
                  </p>
                </Reveal>
              </div>
            </div>
            <div className="lg:col-span-8">
              {FAQS.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.04}>
                  <div className="border-t border-ink/15 last:border-b">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                      aria-expanded={openFaq === i}
                    >
                      <span className="font-display text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-signal md:text-2xl">
                        {f.q}
                      </span>
                      <IconPlus
                        className={`h-5 w-5 shrink-0 text-signal transition-transform duration-500 ${
                          openFaq === i ? "rotate-45" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-7 leading-relaxed text-ink/60">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="relative overflow-hidden bg-signal py-28 text-ink">
        <IconAsterisk className="animate-spin-slower pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-ink/[0.08]" />
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-7">
            <Lines
              text="Ready when you are."
              className="font-display text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="max-w-md text-lg font-medium leading-relaxed text-ink/75">
              Start with a discovery sprint. If we're not the right squad, the
              roadmap is yours to keep — no hard feelings, only hard data.
            </p>
            <div className="mt-8">
              <ButtonLink to="/contact" variant="dark">
                Start a project
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  AGENCY_STATS,
  CLIENTS,
  PROCESS,
  SERVICES,
  TESTIMONIALS,
  WORKS,
} from "../data/content";
import {
  ButtonLink,
  Counter,
  EASE,
  Eyebrow,
  IconArrow,
  IconAsterisk,
  Lines,
  Marquee,
  Reveal,
  Scramble,
  SectionHead,
  ServiceGlyph,
} from "../components/ui";

/* --------------------------------- hero --------------------------------- */

function HeroLine({
  children,
  delay,
}: {
  children: ReactNode;
  delay: number;
}) {
  const reduced = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        className="block will-change-transform"
        initial={reduced ? false : { y: "112%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const yStar = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section
      ref={ref}
      className="grid-lines-dark relative flex min-h-screen flex-col overflow-hidden bg-ink text-paper"
    >
      <motion.div
        style={reduced ? undefined : { y: yStar }}
        className="pointer-events-none absolute -right-24 top-24 hidden lg:block"
        aria-hidden="true"
      >
        <IconAsterisk className="animate-spin-slower h-[420px] w-[420px] text-paper/[0.07]" />
      </motion.div>

      <motion.div
        style={reduced ? undefined : { y: yContent, opacity }}
        className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-6 pb-14 pt-36 md:px-10"
      >
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/55"
        >
          <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />
          Digital growth studio — Rotterdam, est. 2016
        </motion.p>

        <h1 className="font-display text-[clamp(3.1rem,10.5vw,10.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
          <HeroLine delay={0.35}>We make</HeroLine>
          <HeroLine delay={0.45}>
            <span className="text-outline">brands</span>
          </HeroLine>
          <HeroLine delay={0.55}>
            <Scramble text="impossible" className="text-signal" delay={900} />
          </HeroLine>
          <HeroLine delay={0.65}>
            <span className="inline-flex items-center gap-[0.18em]">
              to ignore
              <IconAsterisk className="animate-spin-slower inline-block h-[0.55em] w-[0.55em] text-signal" />
            </span>
          </HeroLine>
        </h1>

        <div className="mt-14 grid items-end gap-10 md:grid-cols-12">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1, ease: EASE }}
            className="md:col-span-4"
          >
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
              <span className="pulse-dot h-2 w-2 rounded-full bg-signal" />2
              project slots open for Q3
            </p>
            <div className="mt-8 hidden items-center gap-4 md:flex">
              <span className="relative block h-16 w-px overflow-hidden bg-paper/20">
                <motion.span
                  className="absolute left-0 top-0 block h-6 w-px bg-signal"
                  animate={reduced ? undefined : { y: [-24, 64] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">
                Scroll
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
            className="md:col-span-5 md:col-start-8"
          >
            <p className="text-lg leading-relaxed text-paper/65">
              Outloud is a full-funnel digital marketing agency. Strategy,
              development, SEO, paid media and film — built under one roof and
              measured in one currency: revenue.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink to="/portfolio" variant="signal">
                See the proof
              </ButtonLink>
              <ButtonLink to="/contact" variant="ghostLight">
                Start a project
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="border-t border-paper/10">
        <Marquee duration={22} className="py-4">
          {SERVICES.map((s) => (
            <span key={s.slug} className="flex items-center">
              <span className="px-6 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
                {s.title}
              </span>
              <IconAsterisk className="h-3 w-3 text-signal" />
            </span>
          ))}
          <span className="flex items-center">
            <span className="px-6 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
              Growth, compounded
            </span>
            <IconAsterisk className="h-3 w-3 text-signal" />
          </span>
        </Marquee>
      </div>
    </section>
  );
}

/* ----------------------------- client strip ----------------------------- */

function ClientStrip() {
  return (
    <div className="border-b border-ink/10 bg-paper py-7">
      <Marquee duration={34} className="marquee-mask">
        {CLIENTS.map((c) => (
          <span key={c} className="flex items-center">
            <span className="px-8 font-display text-xl font-bold uppercase tracking-tight text-ink/35">
              {c}
            </span>
            <IconAsterisk className="h-3.5 w-3.5 text-signal/70" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ------------------------------ stats band ------------------------------ */

function StatsBand() {
  return (
    <section className="border-b border-paper/10 bg-ink py-20 text-paper">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {AGENCY_STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={`p-6 md:p-10 ${i > 0 ? "border-l border-paper/10" : ""} ${
                i === 2 ? "border-l-0 lg:border-l" : ""
              } ${i >= 2 ? "border-t border-paper/10 lg:border-t-0" : ""}`}
            >
              <Counter
                to={s.value}
                prefix={s.prefix}
                suffix={s.suffix}
                className="font-display text-5xl font-extrabold tracking-tight md:text-6xl"
              />
              <p className="mt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-paper/50">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- services index rows -------------------------- */

function ServicesIndex() {
  return (
    <section className="bg-paper py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <SectionHead
          index="01"
          eyebrow="What we do"
          title="Four disciplines. One loud machine."
          right={
            <ButtonLink to="/services" variant="ghostDark">
              All services
            </ButtonLink>
          }
        />
        <div>
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.05}>
              <a
                href={`#/services/${s.slug}`}
                className="group relative block border-t border-ink/15 last:border-b"
              >
                <div className="grid grid-cols-12 items-center gap-4 px-2 py-8 transition-colors duration-500 group-hover:bg-ink md:gap-6 md:px-6 md:py-10">
                  <span className="col-span-2 font-mono text-xs text-signal md:col-span-1">
                    {s.num}
                  </span>
                  <span className="col-span-7 flex items-center gap-4 font-display text-2xl font-extrabold uppercase tracking-tight text-ink transition-all duration-500 group-hover:translate-x-3 group-hover:text-paper sm:text-3xl md:col-span-5 md:text-5xl">
                    <ServiceGlyph
                      slug={s.slug}
                      className="hidden h-7 w-7 text-signal md:block"
                    />
                    {s.title}
                  </span>
                  <span className="hidden text-sm leading-relaxed text-ink/55 transition-colors duration-500 group-hover:text-paper/60 md:col-span-4 md:block">
                    {s.tagline}
                  </span>
                  <span className="col-span-3 flex justify-end md:col-span-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                      <IconArrow className="h-4 w-4" />
                    </span>
                  </span>
                </div>
                <span className="pointer-events-none absolute right-44 top-1/2 z-10 hidden w-64 -translate-y-1/2 rotate-3 scale-90 overflow-hidden opacity-0 shadow-2xl transition-all duration-500 group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100 xl:block">
                  <img
                    src={s.image}
                    alt={s.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ work teaser ----------------------------- */

function WorkCard({ work, big = false }: { work: (typeof WORKS)[number]; big?: boolean }) {
  return (
    <Reveal className={big ? "md:col-span-2" : ""}>
      <a href="#/portfolio" className="group block">
        <div
          className={`relative overflow-hidden bg-coal ${
            big ? "aspect-[16/9]" : "aspect-[4/3]"
          }`}
        >
          <img
            src={work.image}
            alt={`${work.client} — ${work.title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/60">
                {work.client} — {work.year}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-paper md:text-4xl">
                {work.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-4">
                {work.metrics.map((m) => (
                  <span key={m.label} className="flex items-baseline gap-2">
                    <span className="font-display text-xl font-extrabold text-signal md:text-2xl">
                      {m.value}
                      {m.suffix}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/50">
                      {m.label}
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <span className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
              <IconArrow className="h-4 w-4" />
            </span>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

function WorkTeaser() {
  return (
    <section className="bg-coal py-28 text-paper">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <SectionHead
          dark
          index="02"
          eyebrow="Selected work"
          title="Proof, not promises."
          right={
            <ButtonLink to="/portfolio" variant="ghostLight">
              All projects
            </ButtonLink>
          }
        />
        <div className="grid gap-8 md:grid-cols-2">
          <WorkCard work={WORKS[0]} big />
          <WorkCard work={WORKS[1]} />
          <WorkCard work={WORKS[2]} />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- process ------------------------------- */

function Process() {
  return (
    <section className="bg-paper py-28">
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-6 lg:grid-cols-12 md:px-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow index="03">How we work</Eyebrow>
            <Lines
              text="No mystery. Just method."
              className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm leading-relaxed text-ink/60">
                The same four moves on every engagement — tuned to your market,
                your margins and your appetite for speed.
              </p>
              <div className="mt-8">
                <ButtonLink to="/about" variant="ghostDark">
                  Meet the team
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-8">
          {PROCESS.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.06}>
              <div className="group grid grid-cols-12 gap-4 border-t border-ink/15 py-10 last:border-b md:gap-8">
                <span className="col-span-3 font-display text-5xl font-extrabold tracking-tight text-outline transition-colors duration-500 group-hover:text-signal md:col-span-2 md:text-6xl">
                  {p.num}
                </span>
                <div className="col-span-9 md:col-span-10">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-ink/60">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ testimonials ---------------------------- */

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 6500);
    return () => clearTimeout(t);
  }, [idx, reduced]);

  const t = TESTIMONIALS[idx];

  return (
    <section className="grid-lines-dark relative overflow-hidden bg-ink py-28 text-paper">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <Eyebrow dark index="04">
          Client words
        </Eyebrow>
        <div className="min-h-[240px] md:min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={idx}
              initial={reduced ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -24 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <blockquote className="max-w-5xl font-display text-2xl font-bold leading-snug tracking-tight md:text-4xl">
                <span className="text-signal">“</span>
                {t.quote}
                <span className="text-signal">”</span>
              </blockquote>
              <figcaption className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/55">
                {t.name} — {t.role}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex items-center gap-6">
          <div className="flex gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => setIdx((idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="flex h-12 w-12 items-center justify-center border border-paper/25 transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            >
              <IconArrow className="h-4 w-4 -rotate-90" />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => setIdx((idx + 1) % TESTIMONIALS.length)}
              className="flex h-12 w-12 items-center justify-center border border-paper/25 transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            >
              <IconArrow className="h-4 w-4 rotate-90" />
            </button>
          </div>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-[3px] transition-all duration-400 ${
                  i === idx ? "w-12 bg-signal" : "w-6 bg-paper/20 hover:bg-paper/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- page --------------------------------- */

export default function Home() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <StatsBand />
      <ServicesIndex />
      <WorkTeaser />
      <Process />
      <Testimonials />
      <section className="relative overflow-hidden bg-signal py-28 text-ink">
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[16vw] font-extrabold uppercase leading-none text-ink/[0.07]"
          aria-hidden="true"
        >
          Say hello — say hello — say hello
        </div>
        <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-7">
            <Lines
              text="Let's make some noise."
              className="font-display text-[clamp(2.6rem,6.5vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-tight"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="max-w-md text-lg font-medium leading-relaxed text-ink/75">
              Tell us where growth is stuck. We'll bring the audit, the plan and
              the squad to execute it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink to="/contact" variant="dark">
                Start a project
              </ButtonLink>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
                Replies within 24h
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

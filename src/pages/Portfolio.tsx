import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WORKS, WORK_FILTERS } from "../data/content";
import {
  ButtonLink,
  EASE,
  Eyebrow,
  IconArrow,
  Lines,
  Reveal,
} from "../components/ui";

function categoryLabel(slug: string) {
  return WORK_FILTERS.find((f) => f.value === slug)?.label ?? slug;
}

export default function Portfolio() {
  const [filter, setFilter] = useState("all");
  const visible = WORKS.filter((w) => filter === "all" || w.category === filter);

  return (
    <>
      {/* header */}
      <section className="grid-lines-dark bg-ink pb-16 pt-40 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <Eyebrow dark index="04">
            Portfolio
          </Eyebrow>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <Lines
              as="h1"
              text="Selected work, 2019 — 2026."
              className="font-display text-[clamp(2.6rem,7vw,6.5rem)] font-extrabold uppercase leading-[0.9] tracking-tight lg:col-span-9"
            />
            <Reveal delay={0.25} className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase leading-loose tracking-[0.2em] text-paper/50">
                {visible.length} of {WORKS.length} case studies
                <br />4 disciplines / 6 industries
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap gap-3">
              {WORK_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  aria-pressed={filter === f.value}
                  className={`px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    filter === f.value
                      ? "bg-signal text-ink"
                      : "border border-paper/25 text-paper/60 hover:border-paper/70 hover:text-paper"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* grid */}
      <section className="bg-paper py-20">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <motion.div layout className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((w) => (
                <motion.article
                  layout
                  key={w.id}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className={w.featured && filter === "all" ? "md:col-span-2" : ""}
                >
                  <a href="#/contact" className="group block" aria-label={`${w.client} — start a similar project`}>
                    <div
                      className={`relative overflow-hidden bg-coal ${
                        w.featured && filter === "all" ? "aspect-[16/8]" : "aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={w.image}
                        alt={`${w.client} — ${w.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                      <div className="absolute left-5 top-5 flex gap-2">
                        <span className="bg-ink/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/85 backdrop-blur-sm">
                          {categoryLabel(w.category)}
                        </span>
                        <span className="bg-signal px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                          {w.year}
                        </span>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex translate-y-4 items-center gap-3 bg-signal px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          Start something similar
                          <IconArrow className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start justify-between gap-6 border-b border-ink/15 py-6">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50">
                          {w.client}
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight md:text-3xl">
                          {w.title}
                        </h2>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">{w.summary}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {w.services.map((s) => (
                            <span
                              key={s}
                              className="border border-ink/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink/55"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-3 pt-7">
                        {w.metrics.map((m) => (
                          <div key={m.label} className="text-right">
                            <p className="font-display text-2xl font-extrabold tracking-tight text-signal">
                              {m.value}
                              {m.suffix}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </a>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal className="mt-20 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50">
              Your project could be next on this wall
            </p>
            <div className="mt-6 flex justify-center">
              <ButtonLink to="/contact" variant="dark">
                Claim the spot
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

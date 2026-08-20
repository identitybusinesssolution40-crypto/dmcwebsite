import type { ComponentType } from "react";
import { motion } from "framer-motion";
import {
  AWARDS,
  TEAM,
  TIMELINE,
  VALUES,
} from "../data/content";
import {
  ButtonLink,
  Eyebrow,
  IconArrow,
  IconAsterisk,
  IconCode,
  IconMegaphone,
  IconSearch,
  Lines,
  Reveal,
  SectionHead,
} from "../components/ui";

const VALUE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  asterisk: IconAsterisk,
  code: IconCode,
  search: IconSearch,
  megaphone: IconMegaphone,
};

export default function About() {
  return (
    <>
      {/* header */}
      <section className="grid-lines-dark relative overflow-hidden bg-ink pb-24 pt-40 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <Eyebrow dark index="01">
            About us
          </Eyebrow>
          <Lines
            as="h1"
            text="We're the team behind the noise."
            className="max-w-6xl font-display text-[clamp(2.8rem,7.5vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-tight"
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <Reveal delay={0.2} className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-paper/65">
                Outloud started in 2016 with a simple grievance: agencies that
                sell attention but can't build the machine to capture it. Ten
                years later we're 28 strategists, engineers, media buyers and
                filmmakers who plan, build and scale growth as one discipline.
              </p>
            </Reveal>
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
                {[
                  { v: "2016", l: "Founded" },
                  { v: "28", l: "Specialists" },
                  { v: "38", l: "Markets served" },
                  { v: "92%", l: "Client retention" },
                ].map((s, i) => (
                  <Reveal key={s.l} delay={0.25 + i * 0.07}>
                    <div className="border-t border-paper/15 pt-4">
                      <p className="font-display text-3xl font-extrabold tracking-tight text-signal">
                        {s.v}
                      </p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                        {s.l}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* manifesto */}
      <section className="bg-paper py-28">
        <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow index="02">The manifesto</Eyebrow>
              <Lines
                text="What we believe."
                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
              />
              <IconAsterisk className="animate-spin-slower mt-10 h-12 w-12 text-signal" />
            </div>
          </div>
          <div className="space-y-12 lg:col-span-8">
            <Reveal>
              <p className="max-w-3xl text-xl font-medium leading-relaxed text-ink/80 md:text-2xl">
                Attention is cheap. <span className="bg-ink px-2 text-paper">Remembered attention</span>{" "}
                is expensive — and it's the only kind worth buying. We optimise
                for the second kind, ruthlessly.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-3xl text-xl font-medium leading-relaxed text-ink/80 md:text-2xl">
                A strategy deck doesn't ship. Code ships. Campaigns ship. Films
                ship. So we put{" "}
                <span className="bg-signal px-2 text-ink">builders in the room</span>{" "}
                from the first workshop — not after the handoff.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="max-w-3xl text-xl font-medium leading-relaxed text-ink/80 md:text-2xl">
                And when the numbers arrive, we read them out loud — the wins{" "}
                <span className="underline decoration-signal decoration-4 underline-offset-4">
                  and the misses
                </span>{" "}
                — because compounding only works when it's honest.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="bg-bone py-28">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <SectionHead index="03" eyebrow="The road so far" title="Ten years of turning it up." />
          <div>
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05}>
                <div className="group grid grid-cols-12 items-baseline gap-4 border-t border-ink/15 py-8 last:border-b">
                  <span className="col-span-4 font-display text-4xl font-extrabold tracking-tight text-outline transition-colors duration-500 group-hover:text-signal md:col-span-2 md:text-5xl">
                    {t.year}
                  </span>
                  <h3 className="col-span-8 font-display text-xl font-bold uppercase tracking-tight md:col-span-4">
                    {t.title}
                  </h3>
                  <p className="col-span-12 text-sm leading-relaxed text-ink/60 md:col-span-6 md:mt-0">
                    {t.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* values */}
      <section className="bg-paper py-28">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <SectionHead index="04" eyebrow="Values" title="How we stay sharp." />
          <div className="grid gap-6 lg:grid-cols-12 lg:pb-10">
            {VALUES.map((v, i) => {
              const Glyph = VALUE_ICONS[v.icon] ?? IconAsterisk;
              return (
                <Reveal key={v.title} delay={i * 0.08} className={`${v.span} ${i % 2 === 1 ? "lg:translate-y-10" : ""}`}>
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.35 }}
                    className="group h-full border border-ink/15 bg-paper p-8 transition-colors duration-500 hover:bg-ink md:p-10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center border border-ink/20 text-ink transition-colors duration-500 group-hover:border-signal group-hover:text-signal">
                      <Glyph className="h-6 w-6" />
                    </span>
                    <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-500 group-hover:text-paper">
                      {v.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-ink/60 transition-colors duration-500 group-hover:text-paper/60">
                      {v.desc}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="bg-coal py-28 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <SectionHead
            dark
            index="05"
            eyebrow="The squad"
            title="Small team. Big volume."
            right={
              <p className="max-w-xs text-sm leading-relaxed text-paper/55">
                No account layers, no juniors hidden behind seniors. The people
                below are the people on your calls.
              </p>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <div className="group flex aspect-[4/5] flex-col justify-between border border-paper/15 p-8 transition-colors duration-500 hover:border-signal/60 hover:bg-ink">
                  <div>
                    <p className="font-display text-7xl font-extrabold tracking-tight text-outline transition-colors duration-500 group-hover:text-signal">
                      {m.initials}
                    </p>
                    <p className="mt-6 max-w-[16rem] translate-y-2 font-mono text-[11px] leading-relaxed text-paper/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-paper/50">
                      “{m.fact}”
                    </p>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight">{m.name}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50">
                        {m.role}
                      </p>
                    </div>
                    <IconArrow className="h-5 w-5 text-signal opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* awards */}
      <section className="bg-paper py-28">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <SectionHead index="06" eyebrow="Recognition" title="The shelf is getting heavy." />
          <div>
            {AWARDS.map((a, i) => (
              <Reveal key={`${a.award}-${a.project}`} delay={i * 0.04}>
                <div className="group grid grid-cols-12 items-center gap-4 border-t border-ink/15 px-2 py-5 transition-colors duration-300 last:border-b hover:bg-ink md:px-6">
                  <span className="col-span-2 font-mono text-xs text-signal">{a.year}</span>
                  <span className="col-span-7 font-semibold transition-colors duration-300 group-hover:text-paper md:col-span-6">
                    {a.award}
                  </span>
                  <span className="col-span-3 text-right font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50 transition-colors duration-300 group-hover:text-paper/50 md:col-span-4">
                    {a.project}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="border-t border-paper/10 bg-ink py-24 text-paper">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-7">
            <Lines
              text="Want this team on your side?"
              className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
            />
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
            <ButtonLink to="/services" variant="signal">
              Explore services
            </ButtonLink>
            <ButtonLink to="/contact" variant="ghostLight">
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

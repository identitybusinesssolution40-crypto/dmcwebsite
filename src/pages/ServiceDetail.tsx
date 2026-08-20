import { Link, Navigate, useParams } from "react-router-dom";
import { SERVICES, getService } from "../data/content";
import {
  ButtonLink,
  Counter,
  Eyebrow,
  IconArrow,
  IconAsterisk,
  Lines,
  Reveal,
  SectionHead,
} from "../components/ui";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/services" replace />;

  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* header */}
      <section className="grid-lines-dark relative overflow-hidden bg-ink pb-0 pt-40 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/50">
              <Link to="/services" className="transition-colors hover:text-signal">
                Services
              </Link>
              <span className="text-signal">/</span>
              <span className="text-signal">{service.num}</span>
              <span>{service.short}</span>
            </p>
          </Reveal>
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Lines
                as="h1"
                text={service.title}
                className="font-display text-[clamp(3rem,8.5vw,8rem)] font-extrabold uppercase leading-[0.88] tracking-tight"
              />
              <Reveal delay={0.25}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/65 md:text-xl">
                  {service.tagline}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="lg:col-span-5">
              <div className="group relative overflow-hidden border border-paper/15">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="aspect-[4/3] w-full rotate-0 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute bottom-4 left-4 flex items-center gap-2 bg-ink/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80 backdrop-blur-sm">
                  <IconAsterisk className="h-3 w-3 text-signal" />
                  {service.short}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-3 divide-x divide-paper/10 border-y border-paper/15">
            {service.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="py-8">
                <div className="px-4 md:px-8">
                  <Counter
                    to={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.value % 1 !== 0 ? 1 : 0}
                    className="font-display text-3xl font-extrabold tracking-tight text-signal md:text-5xl"
                  />
                  <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-paper/50 md:text-[11px]">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* intro + deliverables */}
      <section className="bg-paper py-28">
        <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow index={service.num}>What you get</Eyebrow>
              <Lines
                text="The toolkit."
                className="font-display text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
              />
              <Reveal delay={0.15}>
                <p className="mt-6 max-w-md leading-relaxed text-ink/60">{service.intro}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <ButtonLink to="/contact" variant="dark">
                    Start a project
                  </ButtonLink>
                  <ButtonLink to="/portfolio" variant="ghostDark">
                    See results
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            {service.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05}>
                <div className="group border-t border-ink/15 py-8 transition-all duration-300 last:border-b hover:pl-5">
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight md:text-2xl">
                      {d.title}
                    </h3>
                  </div>
                  <p className="mt-3 pl-[2.35rem] leading-relaxed text-ink/60">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* process */}
      <section className="grid-lines-dark bg-ink py-28 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <SectionHead dark index="02" eyebrow="How it runs" title="Four moves. No drama." />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="group border-l border-paper/15 pl-6 transition-colors duration-500 hover:border-signal">
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/55">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* case study */}
      <section className="bg-bone py-28">
        <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-6">
            <Eyebrow index="03">Case in point</Eyebrow>
            <Lines
              text={service.caseStudy.client}
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight"
            />
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink/50">
              {service.caseStudy.sector}
            </p>
            <Reveal delay={0.15}>
              <blockquote className="mt-8 max-w-xl">
                <p className="font-display text-xl font-bold leading-relaxed text-ink/85 md:text-2xl">
                  <span className="text-signal">“</span>
                  {service.caseStudy.quote}
                  <span className="text-signal">”</span>
                </p>
                <footer className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">
                  {service.caseStudy.author}
                </footer>
              </blockquote>
            </Reveal>
          </div>
          <div className="flex items-center lg:col-span-6">
            <div className="grid w-full grid-cols-3 divide-x divide-ink/10 border-y border-ink/15">
              {service.caseStudy.results.map((r, i) => (
                <Reveal key={r.label} delay={i * 0.08} className="py-10">
                  <div className="px-4 md:px-8">
                    <Counter
                      to={r.value}
                      prefix={r.prefix}
                      suffix={r.suffix}
                      decimals={r.value % 1 !== 0 ? 1 : 0}
                      className="font-display text-3xl font-extrabold tracking-tight md:text-5xl"
                    />
                    <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] text-ink/50">
                      {r.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* other services */}
      <section className="bg-coal py-24 text-paper">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
          <Eyebrow dark index="04">
            Keep exploring
          </Eyebrow>
          <div className="mt-6">
            {others.map((o) => (
              <Reveal key={o.slug}>
                <Link
                  to={`/services/${o.slug}`}
                  className="group flex items-center justify-between border-t border-paper/15 px-2 py-8 transition-colors duration-300 last:border-b hover:bg-ink md:px-6"
                >
                  <span className="flex items-center gap-6">
                    <span className="font-mono text-xs text-signal">{o.num}</span>
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight transition-colors duration-300 group-hover:text-signal md:text-4xl">
                      {o.title}
                    </span>
                    <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40 lg:block">
                      {o.short}
                    </span>
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/20 transition-all duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-ink">
                    <IconArrow className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="bg-signal py-24 text-ink">
        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-6 lg:grid-cols-12 md:px-10">
          <div className="lg:col-span-7">
            <Lines
              text={`Ready to get loud with ${service.title.toLowerCase()}?`}
              className="font-display text-[clamp(2.2rem,5.5vw,5rem)] font-extrabold uppercase leading-[0.92] tracking-tight"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5 lg:justify-self-end">
            <ButtonLink to="/contact" variant="dark">
              Start a project
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

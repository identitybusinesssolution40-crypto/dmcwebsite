import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  animate as fmAnimate,
} from "framer-motion";
import { Link } from "react-router-dom";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ----------------------------- icons ----------------------------- */

type IconProps = { className?: string };

export function IconArrow({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function IconAsterisk({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M12 2.5v19" />
      <path d="M3.77 7.25l16.46 9.5" />
      <path d="M20.23 7.25 3.77 16.75" />
    </svg>
  );
}

export function IconPlus({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconClose({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconCode({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 6.5 2.5 12 8 17.5" />
      <path d="M16 6.5 21.5 12 16 17.5" />
      <path d="M13.5 4 10.5 20" />
    </svg>
  );
}

export function IconSearch({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.6 15.6 21 21" />
      <path d="M7.5 10.5h6M10.5 7.5v6" />
    </svg>
  );
}

export function IconMegaphone({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 10v4h3.5L14 19V5l-7.5 5H3Z" />
      <path d="M17.5 9a4.2 4.2 0 0 1 0 6" />
      <path d="M20 6.8a8 8 0 0 1 0 10.4" />
    </svg>
  );
}

export function IconFilm({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M7 4.5v15M17 4.5v15M2.5 9h4.5M2.5 15h4.5M17 9h4.5M17 15h4.5" />
    </svg>
  );
}

export function IconCheck({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4.5 12.5 10 18 19.5 6.5" />
    </svg>
  );
}

export function ServiceGlyph({ slug, className }: { slug: string; className?: string }) {
  if (slug === "development") return <IconCode className={className} />;
  if (slug === "seo") return <IconSearch className={className} />;
  if (slug === "video-creatives") return <IconFilm className={className} />;
  return <IconMegaphone className={className} />;
}

/* --------------------------- motion utils --------------------------- */

export function Reveal({
  children,
  delay = 0,
  y = 36,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Lines({
  text,
  className = "",
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top">
          <motion.span
            className="inline-block will-change-transform"
            initial={reduced ? false : { y: "118%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, delay: delay + i * 0.06, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/#%&$@";

export function Scramble({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const [out, setOut] = useState(text.replace(/[^ ]/g, "\u00A0"));

  useEffect(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    let frame = 0;
    let raf = 0;
    const totalFrames = 44;
    const startAt = performance.now() + delay;
    const tick = (now: number) => {
      if (now >= startAt) {
        frame += 1;
        const progress = Math.min(frame / totalFrames, 1);
        const reveal = Math.floor(progress * text.length);
        let s = "";
        for (let i = 0; i < text.length; i += 1) {
          const c = text[i];
          if (c === " ") {
            s += " ";
            continue;
          }
          s += i < reveal ? c : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
        setOut(s);
        if (progress >= 1) {
          setOut(text);
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, delay, reduced]);

  return (
    <span className={className} aria-label={text}>
      {out}
    </span>
  );
}

export function Counter({
  to,
  prefix = "",
  suffix = "",
  duration = 1.8,
  decimals = 0,
  className = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setVal(to);
      return;
    }
    const controls = fmAnimate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduced]);

  const display =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString("en-US");

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function Marquee({
  children,
  duration = 30,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="flex w-max items-center"
        animate={reduced ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export function Magnetic({
  children,
  strength = 14,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 190, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 190, damping: 15, mass: 0.4 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(
      typeof window !== "undefined" &&
        window.matchMedia("(pointer: fine)").matches &&
        !reduced
    );
  }, [reduced]);

  if (!enabled) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const px = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const py = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        x.set(px * strength);
        y.set(py * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ----------------------------- elements ----------------------------- */

const BUTTON_VARIANTS = {
  dark: "bg-ink text-paper hover:bg-signal hover:text-ink",
  light: "bg-paper text-ink hover:bg-signal hover:text-ink",
  signal: "bg-signal text-ink hover:bg-ink hover:text-paper",
  ghostDark: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  ghostLight: "border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink",
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export function ButtonLink({
  to,
  children,
  variant = "dark",
  className = "",
  external = false,
}: {
  to: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
}) {
  const cls = `group inline-flex items-center gap-3 px-7 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${BUTTON_VARIANTS[variant]} ${className}`;
  const arrow = (
    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
  );
  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={cls}>
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <Magnetic>
      <Link to={to} className={cls}>
        {children}
        {arrow}
      </Link>
    </Magnetic>
  );
}

export function Eyebrow({
  children,
  index,
  dark = false,
}: {
  children: ReactNode;
  index?: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] ${
        dark ? "text-paper/60" : "text-ink/55"
      }`}
    >
      <IconAsterisk className="h-3.5 w-3.5 shrink-0 text-signal" />
      {index ? <span className="text-signal">{index}</span> : null}
      <span>{children}</span>
    </p>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  dark = false,
  right,
  className = "",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  dark?: boolean;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end ${className}`}>
      <div className="md:col-span-8">
        <Eyebrow index={index} dark={dark}>
          {eyebrow}
        </Eyebrow>
        <Lines
          text={title}
          className={`font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight ${
            dark ? "text-paper" : "text-ink"
          }`}
        />
      </div>
      {right ? <div className="md:col-span-4 md:justify-self-end">{right}</div> : null}
    </div>
  );
}

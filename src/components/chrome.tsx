import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { NAV_LINKS, SERVICES, SOCIALS, CONTACT } from "../data/content";
import { EASE, IconArrow, IconAsterisk, IconClose, Marquee } from "./ui";

/* --------------------------- scroll progress --------------------------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-signal"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

/* ------------------------------- noise ------------------------------- */

export function Noise() {
  return <div className="noise" aria-hidden="true" />;
}

/* ------------------------------- cursor ------------------------------- */

export function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 170, damping: 18, mass: 0.55 });
  const ringY = useSpring(dotY, { stiffness: 170, damping: 18, mass: 0.55 });

  useEffect(() => {
    const fine =
      typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine && !reduced);
    if (!fine || reduced) return;
    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const isInteractive = !!t?.closest?.("a, button, [data-hover]");
      setHovering((prev) => (prev === isInteractive ? prev : isInteractive));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [dotX, dotY, reduced]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[96] hidden lg:block"
        style={{ x: dotX, y: dotY }}
        aria-hidden="true"
      >
        <div className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-signal" />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[95] hidden lg:block"
        style={{ x: ringX, y: ringY }}
        aria-hidden="true"
      >
        <motion.div
          className="-ml-5 -mt-5 h-10 w-10 rounded-full border border-paper/60 mix-blend-difference"
          animate={{ scale: hovering ? 1.8 : 1 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </motion.div>
    </>
  );
}

/* ------------------------------- navbar ------------------------------- */

const menuVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={reduced ? false : { y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled
            ? "border-b border-paper/10 bg-ink/90 py-3 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 md:px-10">
          <Link
            to="/"
            className="group relative z-50 flex items-center gap-2.5 font-display text-xl font-extrabold uppercase tracking-tight text-paper"
          >
            <IconAsterisk className="h-5 w-5 text-signal transition-transform duration-700 group-hover:rotate-[180deg]" />
            Outloud
            <sup className="font-mono text-[9px] text-paper/60">®</sup>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} className="relative">
                {({ isActive }) => (
                  <span
                    className={`relative font-mono text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isActive ? "text-paper" : "text-paper/55 hover:text-paper"
                    }`}
                  >
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-2 left-0 h-[2px] w-full bg-signal"
                        transition={{ duration: 0.4, ease: EASE }}
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="border border-paper/25 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-paper transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
            >
              Start a project
            </Link>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center border border-paper/25 text-paper lg:hidden"
          >
            {open ? (
              <IconClose className="h-5 w-5" />
            ) : (
              <span className="flex flex-col gap-1.5">
                <span className="block h-[2px] w-5 bg-current" />
                <span className="block h-[2px] w-5 bg-current" />
              </span>
            )}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 text-paper"
          >
            <motion.nav variants={menuVariants} initial="hidden" animate="show">
              {NAV_LINKS.map((l, i) => (
                <motion.div key={l.to} variants={itemVariants} className="border-b border-paper/10">
                  <Link
                    to={l.to}
                    className="group flex items-center justify-between py-5"
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-display text-4xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-signal sm:text-5xl">
                      {l.label}
                    </span>
                    <span className="flex items-center gap-4 font-mono text-[11px] text-paper/50">
                      0{i + 1}
                      <IconArrow className="h-5 w-5 text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/50"
            >
              <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-signal">
                {CONTACT.email}
              </a>
              {SOCIALS.slice(0, 3).map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-signal">
                  {s.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------- footer ------------------------------- */

export function Footer() {
  const reduced = useReducedMotion();
  return (
    <footer className="relative overflow-hidden border-t border-paper/10 bg-ink pt-20 text-paper">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-14 pb-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
              <IconAsterisk className="h-3.5 w-3.5 text-signal" />
              New business
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight md:text-5xl">
              Got a brand
              <br />
              worth the noise?
            </h2>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group mt-8 inline-flex items-center gap-3 font-mono text-sm text-paper/70 transition-colors hover:text-signal"
            >
              {CONTACT.email}
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/40">Sitemap</p>
              <ul className="space-y-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="group inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-signal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/40">Services</p>
              <ul className="space-y-3">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="text-sm text-paper/70 transition-colors hover:text-signal">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-paper/40">Connect</p>
              <ul className="space-y-3">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-signal">
                      {s.label}
                      <IconArrow className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Marquee duration={36} className="border-t border-paper/10 py-4 opacity-80">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-display text-[13vw] font-extrabold uppercase leading-none tracking-tight text-outline text-paper/20">
              Outloud®
            </span>
            <IconAsterisk className="h-[6vw] w-[6vw] text-signal/70" />
          </span>
        ))}
      </Marquee>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/40 md:flex-row md:px-10">
          <span>© 2026 Outloud Digital B.V. — All rights reserved</span>
          <span className="flex items-center gap-2">
            Made loud in Rotterdam
            <IconAsterisk className="h-3 w-3 text-signal" />
          </span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
            className="group flex items-center gap-2 transition-colors hover:text-signal"
          >
            Back to top
            <IconArrow className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------- scroll reset ---------------------------- */

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

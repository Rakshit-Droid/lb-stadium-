"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, List, X } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Events", href: "/events", code: "01" },
  { label: "Venue Tour", href: "/venue", code: "02" },
  { label: "Sports & Coaching", href: "/sports", code: "03" },
  { label: "Tickets", href: "/tickets", code: "04" },
  { label: "Hospitality", href: "/hospitality", code: "05" },
  { label: "Gallery", href: "/gallery", code: "06" },
  { label: "About", href: "/about", code: "07" },
  { label: "Contact", href: "/contact", code: "08" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div
          className={cn(
            "mx-auto mt-4 md:mt-6 px-3 md:px-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-auto",
            "max-w-[1400px]"
          )}
        >
          <div
            className={cn(
              "flex items-center justify-between gap-4 border-2 border-ink transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              scrolled
                ? "bg-bone/85 backdrop-blur-xl px-3 py-2 md:px-4 md:py-2.5"
                : "bg-bone px-4 py-3 md:px-5 md:py-3"
            )}
          >
            <Link href="/" className="group flex items-center gap-2.5">
              <div className="relative h-8 w-8 md:h-9 md:w-9 border-2 border-ink bg-acid flex items-center justify-center font-display font-black text-ink text-sm md:text-base leading-none">
                LB
              </div>
              <div className="hidden md:flex flex-col leading-none">
                <span className="font-display font-black tracking-tight text-[15px] uppercase">
                  LB Stadium
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash mt-0.5">
                  Indoor Arena · Est. 2014
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative px-3 py-2 text-[13px] font-medium uppercase tracking-wider transition-colors duration-300"
                >
                  <span className="relative z-10 group-hover:text-bone transition-colors duration-300">
                    {link.label}
                  </span>
                  <span className="absolute inset-0 bg-ink scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/tickets"
                className="hidden md:inline-flex group items-center gap-2 bg-ink text-bone pl-4 pr-1 py-1 hover:bg-blood transition-colors duration-500"
              >
                <span className="font-display font-bold text-xs uppercase tracking-widest">
                  Buy Tickets
                </span>
                <span className="w-7 h-7 bg-acid border-2 border-ink flex items-center justify-center group-hover:rotate-45 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <ArrowUpRight size={14} weight="bold" className="text-ink" />
                </span>
              </Link>

              <button
                aria-label="Menu"
                onClick={() => setOpen(true)}
                className="group relative h-10 w-10 md:h-11 md:w-11 border-2 border-ink bg-bone hover:bg-ink transition-colors duration-300 flex items-center justify-center"
              >
                <List size={18} weight="bold" className="text-ink group-hover:text-bone transition-colors duration-300" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <FullScreenMenu onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function FullScreenMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-ink text-bone overflow-hidden"
    >
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1] }}
        className="absolute inset-0 bg-ink"
      />

      <div className="relative h-full flex flex-col">
        <div className="px-4 md:px-8 py-4 md:py-6 flex items-center justify-between border-b border-bone/20">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
            <div className="h-9 w-9 border-2 border-bone bg-acid flex items-center justify-center font-display font-black text-ink text-base leading-none">
              LB
            </div>
            <span className="font-display font-black tracking-tight uppercase">
              LB Stadium
            </span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close"
            className="group h-11 w-11 border-2 border-bone hover:bg-acid hover:border-acid transition-colors duration-300 flex items-center justify-center"
          >
            <X size={18} weight="bold" className="text-bone group-hover:text-ink transition-colors duration-300 group-hover:rotate-90 transition-transform duration-500" />
          </button>
        </div>

        <div className="flex-1 grid lg:grid-cols-[1.5fr_1fr] overflow-hidden">
          <nav className="flex flex-col justify-center px-4 md:px-12 lg:px-20 py-8 md:py-12 overflow-y-auto">
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                transition={{ delay: 0.2 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-baseline gap-3 md:gap-6 py-2 md:py-3 border-b border-bone/15 hover:border-acid transition-colors duration-300"
                >
                  <span className="font-mono text-[10px] md:text-xs text-fog group-hover:text-acid transition-colors duration-300">
                    {link.code}
                  </span>
                  <span className="font-display font-black uppercase text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] group-hover:text-acid transition-colors duration-300">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    size={28}
                    weight="bold"
                    className="ml-auto text-fog group-hover:text-acid transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2"
                  />
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.aside
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 60, opacity: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col justify-between border-l border-bone/15 p-12"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-4">
                Now Playing
              </p>
              <p className="font-display font-bold text-2xl uppercase leading-tight mb-1">
                Metro Cup · Quarterfinals
              </p>
              <p className="font-mono text-xs text-fog">
                Court 02 · Tip-off 19:30 · 2,847 attending
              </p>
              <div className="mt-6 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blood animate-[pulse-dot_1.6s_ease-in-out_infinite]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-blood">
                  Live now
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-2">Reach</p>
                <a href="mailto:hello@lbstadium.in" className="block font-mono text-sm text-bone hover:text-acid transition-colors">
                  hello@lbstadium.in
                </a>
                <a href="tel:+918047128471" className="block font-mono text-sm text-bone hover:text-acid transition-colors">
                  +91 80 47128 471
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-2">Find Us</p>
                <p className="font-mono text-sm text-bone leading-relaxed">
                  47 Indira Industrial Layout<br />
                  Koramangala, Bengaluru 560095
                </p>
              </div>

              <div className="pt-6 border-t border-bone/15 grid grid-cols-2 gap-4">
                {[
                  { v: "12,400", l: "Capacity" },
                  { v: "247", l: "Events / yr" },
                  { v: "11", l: "Sports" },
                  { v: "4.9", l: "Athlete rating" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-display font-black text-3xl leading-none">{s.v}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </motion.div>
  );
}

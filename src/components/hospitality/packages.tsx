"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

const PACKAGES = [
  {
    name: "Match-Night Single",
    desc: "One fixture. Your suite. Walk-in dinner.",
    price: "From ₹84,000",
    items: ["Suite hire single fixture", "Catering menu A or B", "Open bar 4 hours", "12 reserved seats", "Suite host"],
  },
  {
    name: "Quarterly Pass",
    desc: "Six fixtures across the quarter.",
    price: "From ₹4,40,000",
    items: ["6 fixtures of your choice", "Branded suite door signage", "Pre-game tour for guests", "Catering A every fixture", "Auto-rollover unused dates"],
    popular: true,
  },
  {
    name: "Season Suite",
    desc: "Annual lease. Use anytime, sub-let inside the network.",
    price: "From ₹14,80,000",
    items: ["Suite reserved entire calendar year", "60+ fixtures + concert nights", "Sub-let through LB partner network", "Dedicated client lead", "Quarterly menu collaborations"],
  },
];

export function HospitalityPackages() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Three booking shapes"
            number="02"
            title={
              <>
                One night,<br />
                one quarter,<br />
                <span className="text-stroke">one year.</span>
              </>
            }
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-3 gap-3 md:gap-4">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative border-2 border-ink p-6 md:p-8 transition-colors duration-500 ${
                pkg.popular
                  ? "bg-blood text-bone lg:-translate-y-4"
                  : "bg-bone text-ink hover:bg-paper"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-6 bg-acid border-2 border-ink px-2 py-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink">
                    ✦ 64% pick this
                  </p>
                </div>
              )}

              <p className={`font-mono text-[10px] uppercase tracking-[0.2em] mb-3 ${pkg.popular ? "text-acid" : "text-ash"}`}>
                Plan 0{i + 1}
              </p>
              <h3 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter leading-none">
                {pkg.name}
              </h3>
              <p className={`mt-3 font-sans text-sm ${pkg.popular ? "text-bone/85" : "text-ash"}`}>
                {pkg.desc}
              </p>

              <div className="mt-6 pb-6 border-b-2 border-current/20">
                <p className="font-display font-black text-3xl md:text-4xl tabular-nums leading-none tracking-tighter">
                  {pkg.price}
                </p>
              </div>

              <ul className="mt-6 space-y-3 mb-8">
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      size={16}
                      weight={pkg.popular ? "fill" : "bold"}
                      className={`mt-0.5 shrink-0 ${pkg.popular ? "text-acid" : "text-ink"}`}
                    />
                    <span className="font-sans text-sm leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`group/cta w-full inline-flex items-center justify-between gap-2 px-4 py-3 transition-colors duration-500 active:scale-[0.98] ${
                  pkg.popular
                    ? "bg-acid text-ink hover:bg-bone"
                    : "bg-ink text-bone hover:bg-blood"
                }`}
              >
                <span className="font-display font-bold text-sm uppercase tracking-widest">
                  Talk to hospitality
                </span>
                <ArrowUpRight size={16} weight="bold" className="group-hover/cta:rotate-45 transition-transform duration-500" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

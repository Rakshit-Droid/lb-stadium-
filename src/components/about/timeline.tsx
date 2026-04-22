"use client";

import { motion } from "framer-motion";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

const TIMELINE = [
  { year: "2014", title: "Doors open", body: "One basketball court. Four employees. ₹6.4L monthly lease.", flag: "Founded" },
  { year: "2015", title: "Coaching academy v1", body: "First eight cohorts launched across basketball + boxing.", flag: "Education" },
  { year: "2017", title: "Capacity expansion", body: "Bowl built out — 4 → 4,200 seats. Suite level scoped.", flag: "Build" },
  { year: "2018", title: "Badminton + futsal added", body: "Two more courts, sprung floor, BWF certification.", flag: "Sports" },
  { year: "2019", title: "Junior pathway formalised", body: "Trial month becomes free for first-timers — still our policy.", flag: "Education" },
  { year: "2021", title: "Suite level + 12,400 seats", body: "Twelve hospitality boxes built. Bowl capacity hits its current cap.", flag: "Build" },
  { year: "2023", title: "Eleven sports daily", body: "Squash, cricket nets, table tennis, volleyball arrive in one summer.", flag: "Sports" },
  { year: "2024", title: "Royal Enfield · 1st brand night", body: "Court 01 turned into a runway. Forty-six brand hires followed.", flag: "Hire" },
  { year: "2026", title: "Pro pathway sponsorship", body: "Six athletes funded into national squads. Sand court scheduled Q3.", flag: "Athletes" },
];

const FLAG_COLORS: Record<string, string> = {
  Founded: "bg-blood text-bone",
  Education: "bg-acid text-ink",
  Build: "bg-ink text-bone",
  Sports: "bg-acid text-ink",
  Hire: "bg-blood text-bone",
  Athletes: "bg-ink text-bone",
};

export function AboutTimeline() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-ink text-bone overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">[02]</span>
              <span className="h-px w-6 bg-bone" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Twelve years on the floor</span>
            </div>
            <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
              From <span className="text-acid italic font-medium">one court</span><br />
              to a calendar that is always full.
            </h2>
          </div>
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-px bg-bone/15" />

          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`relative grid md:grid-cols-2 gap-4 md:gap-12 pb-10 ${
                i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                <span className={`absolute left-0 md:left-auto ${i % 2 === 0 ? "md:right-1/2 md:-mr-3" : "md:left-1/2 md:-ml-3"} top-1 w-9 h-9 bg-blood border-2 border-bone flex items-center justify-center font-display font-black text-[10px] uppercase tracking-widest text-bone z-10`}>
                  {t.year.slice(2)}
                </span>
                <p className={`inline-block px-2 py-0.5 mb-2 font-mono text-[9px] uppercase tracking-[0.2em] ${FLAG_COLORS[t.flag]}`}>
                  {t.flag}
                </p>
                <p className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter leading-none">
                  {t.year}
                </p>
                <h3 className="mt-2 font-display font-bold text-xl md:text-2xl uppercase tracking-tight leading-tight">
                  {t.title}
                </h3>
                <p className="mt-3 font-sans text-sm md:text-base text-fog leading-relaxed max-w-md md:ml-auto">
                  {t.body}
                </p>
              </div>
              <div className="hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

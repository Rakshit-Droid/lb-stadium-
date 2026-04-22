"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileArrowDown } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

const PRESS = [
  { outlet: "The Hindu", date: "Mar 2025", title: "How a 12,400-seat Bengaluru indoor arena turned into the city's busiest weeknight venue", url: "#" },
  { outlet: "Mint Lounge", date: "Aug 2024", title: "Inside LB Stadium's coaching ladder: cohorts capped at twelve, trial sessions free for life", url: "#" },
  { outlet: "FactorDaily", date: "Jan 2026", title: "Run a 247-event calendar like a SaaS company — the LB ops playbook", url: "#" },
  { outlet: "Architectural Digest IN", date: "Sep 2024", title: "Inside the suite level — twelve glass-fronted boxes built atop a working bowl", url: "#" },
  { outlet: "Forbes India 30u30", date: "Feb 2024", title: "Lakshmi & Bharath Iyer · siblings, sportsbuilders, semi-finalists", url: "#" },
];

export function AboutPress() {
  return (
    <section id="press" className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-paper border-t-2 border-ink">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-14">
            <SectionHeading
              eyebrow="Press · 5 of 47 picked"
              number="04"
              title={
                <>
                  We've been<br />
                  <span className="italic font-medium text-blood">written about.</span>
                </>
              }
            />
            <a
              href="#"
              className="group inline-flex items-center gap-3 self-start lg:self-end bg-ink text-bone px-4 py-2 hover:bg-blood transition-colors duration-500"
            >
              <FileArrowDown size={14} weight="bold" />
              <span className="font-display font-bold text-xs uppercase tracking-widest">
                Press kit · 14mb zip
              </span>
            </a>
          </div>
        </ScrollReveal>

        <div className="border-t-2 border-ink">
          {PRESS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={p.url}
                className="group grid grid-cols-12 gap-4 items-center py-5 md:py-6 border-b-2 border-ink relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <div className="col-span-3 md:col-span-2 relative">
                  <p className="font-display font-black text-xl md:text-2xl uppercase tracking-tight group-hover:text-acid transition-colors duration-500">
                    {p.outlet}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-500 mt-1">
                    {p.date}
                  </p>
                </div>
                <div className="col-span-7 md:col-span-9 relative">
                  <h3 className="font-display font-bold text-base md:text-xl uppercase leading-tight tracking-tight group-hover:text-bone transition-colors duration-500">
                    {p.title}
                  </h3>
                </div>
                <div className="col-span-2 md:col-span-1 flex justify-end relative">
                  <span className="h-10 w-10 border-2 border-ink group-hover:border-acid group-hover:bg-acid flex items-center justify-center transition-all duration-500">
                    <ArrowUpRight size={14} weight="bold" className="text-ink group-hover:rotate-45 transition-transform duration-500" />
                  </span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

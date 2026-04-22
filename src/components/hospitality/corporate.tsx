"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const CASES = [
  {
    brand: "Royal Enfield",
    project: "Continental GT 650 Launch",
    year: "Aug 2024",
    note: "Full venue, 600 dealers + press, runway built across Court 01.",
    img: "lbs-case-bullet",
  },
  {
    brand: "Microsoft India",
    project: "Annual All-Hands",
    year: "Mar 2025",
    note: "Bowl seating + suite catering + breakouts in concourse mile.",
    img: "lbs-case-microsoft",
  },
  {
    brand: "Adidas Originals",
    project: "D.O.N. Issue #6 Drop",
    year: "Sep 2025",
    note: "Court 02 turned into a basketball-court-shaped retail floor.",
    img: "lbs-case-adidas",
  },
  {
    brand: "Lollapalooza Bengaluru",
    project: "Indoor Stage 03",
    year: "Jan 2026",
    note: "Bowl-only seated set, full L-Acoustics rig, 6,200 attended.",
    img: "lbs-case-lolla",
  },
];

export function HospitalityCorporate() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-ink text-bone overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">[03]</span>
                <span className="h-px w-6 bg-bone" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Recent corporate hires</span>
              </div>
              <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
                Forty-six brands<br />
                ran their <span className="text-acid italic font-medium">night here</span> last year.
              </h2>
            </div>
            <p className="font-sans text-base text-fog max-w-md leading-relaxed">
              Four examples below. We can quote anything from a 60-person closed
              dinner to a 12,400-capacity arena takeover with full production rig.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
          {CASES.map((c, i) => (
            <motion.div
              key={c.project}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border-2 border-bone overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <Image
                  src={img(c.img, 1200, 750)}
                  alt={`${c.brand} — ${c.project}`}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover saturate-[0.55] contrast-110 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between text-bone">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                    Hire 0{i + 1} · {c.year}
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">{c.brand}</span>
                </div>
                <div className="absolute bottom-4 inset-x-4 text-bone">
                  <h3 className="font-display font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                    {c.project}
                  </h3>
                  <p className="mt-2 font-sans text-sm text-fog leading-relaxed max-w-md">
                    {c.note}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

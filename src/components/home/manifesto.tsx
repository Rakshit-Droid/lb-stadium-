"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal, Eyebrow } from "@/components/primitives";
import { img } from "@/lib/utils";

const STATS = [
  { v: "12,400", l: "Capped capacity", sub: "Full-arena configuration" },
  { v: "0.4s", l: "Floor reset time", sub: "Modular sport-tile system" },
  { v: "247", l: "Annual events", sub: "Tournaments + leagues + hire" },
  { v: "3.8M", l: "Footfall '24—'25", sub: "Up 47.2% YoY" },
];

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={ref} className="relative px-4 md:px-8 lg:px-12 py-24 md:py-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12">
        <motion.div style={{ y }} className="lg:col-span-5 relative">
          <div className="relative aspect-[3/4] border-2 border-ink overflow-hidden">
            <Image
              src={img("lbs-manifesto-floor", 800, 1100)}
              alt="The empty arena floor at LB Stadium between events"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover saturate-[0.5] contrast-110"
            />
            <div className="absolute inset-0 bg-ink/20" />
            <div className="absolute bottom-4 left-4 right-4 text-bone">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-1">
                ✦ Court 01 · 04:47 IST · Reset crew
              </p>
              <p className="font-display font-bold text-lg uppercase leading-tight">
                Between two fixtures the floor changes sport in 24 minutes.
              </p>
            </div>
          </div>
          <div className="absolute -top-3 -left-3 bg-acid border-2 border-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
            ↓ Manifesto
          </div>
        </motion.div>

        <div className="lg:col-span-7 lg:pt-12">
          <ScrollReveal>
            <Eyebrow number="03">Why LB exists</Eyebrow>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mt-8 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
              We built the loudest{" "}
              <span className="text-stroke">indoor floor</span>{" "}
              in the country because the city ran out of <span className="italic font-medium text-blood">somewhere to actually play.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-2xl text-base leading-relaxed text-ink/80">
              <p>
                LB Stadium opened in May 2014 with a single basketball court and a
                family loan of <span className="font-mono">₹4.7Cr</span>. Today eleven sports
                cycle through the same building — courts collapse into futsal pitches,
                badminton bays fold up for boxing nights, the whole arena turns into a
                concert floor on the weekends nobody is competing.
              </p>
              <p>
                We don't have a season. The lights are on every day from 05:30 to
                23:00. The point of the place is that someone is always playing,
                someone is always coaching, and the floor is always paid for.
                Tournaments, training, hire — the business model is the calendar.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 border-t-2 border-ink pt-8">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.l}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="font-display font-black text-3xl md:text-5xl tabular-nums leading-none">
                    {s.v}
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                    {s.l}
                  </p>
                  <p className="mt-1 font-sans text-xs text-ash">{s.sub}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

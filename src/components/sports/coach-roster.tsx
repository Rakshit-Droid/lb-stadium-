"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const COACHES = [
  { name: "Aakash Menon", sport: "Basketball · Pro Pathway", years: 14, rating: 4.92, img: "lbs-coach-aakash" },
  { name: "Smriti Kaul", sport: "Badminton · Junior Performance", years: 11, rating: 4.95, img: "lbs-coach-smriti" },
  { name: "Diego Marreiros", sport: "Futsal · Open League", years: 9, rating: 4.84, img: "lbs-coach-diego" },
  { name: "Faraan Iqbal", sport: "Boxing · Fighter Camp", years: 16, rating: 4.97, img: "lbs-coach-faraan" },
  { name: "Yusuf Bin Kareem", sport: "Volleyball · Recreational", years: 12, rating: 4.87, img: "lbs-coach-yusuf" },
  { name: "Lin Wei-Ting", sport: "Table Tennis · Performance", years: 18, rating: 4.91, img: "lbs-coach-lin" },
  { name: "Ananya Banerjee", sport: "Squash · Junior Pathway", years: 8, rating: 4.89, img: "lbs-coach-ananya" },
  { name: "Vinod Yadav", sport: "Cricket Nets · Batting", years: 22, rating: 4.86, img: "lbs-coach-vinod" },
];

export function CoachRoster() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-paper border-y-2 border-ink">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Coach roster · 8 of 68"
            number="03"
            title={
              <>
                Eight head coaches.<br />
                <span className="text-stroke">Sixty more</span> behind them.
              </>
            }
            caption="Every head coach was a working athlete first. Their assistants are mostly current state and university competitors who train alongside the cohorts."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {COACHES.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border-2 border-ink overflow-hidden bg-bone hover:bg-ink hover:text-bone transition-colors duration-700"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={img(c.img, 600, 800)}
                  alt={c.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover saturate-[0.6] contrast-110 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-bone border-2 border-ink px-2 py-1">
                  <Star size={11} weight="fill" className="text-blood" />
                  <span className="font-mono text-[10px] tabular-nums text-ink">{c.rating.toFixed(2)}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-bone">
                  <p className="font-display font-black text-2xl uppercase leading-none tracking-tight">
                    {c.name}
                  </p>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors">
                    {c.sport}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-blood group-hover:text-acid transition-colors">
                    {c.years} yrs experience
                  </p>
                </div>
                <span className="h-9 w-9 border-2 border-ink group-hover:border-acid group-hover:bg-acid flex items-center justify-center transition-all duration-500">
                  <ArrowUpRight size={12} weight="bold" className="group-hover:rotate-45 transition-transform duration-500 text-ink" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

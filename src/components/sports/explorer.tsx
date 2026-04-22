"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Star, Users, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { SPORTS_LIST } from "@/lib/sports-data";
import { img, cn } from "@/lib/utils";

export function SportsExplorer() {
  const [active, setActive] = useState(SPORTS_LIST[0].slug);
  const sport = SPORTS_LIST.find((s) => s.slug === active)!;

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Pick a sport"
            number="01"
            title={
              <>
                Eight floors.<br />
                <span className="text-stroke">Pick yours.</span>
              </>
            }
            caption="Tap any sport. The card on the right swaps to show coach, programs, pricing, and the facilities you'll be playing on."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-12 gap-3 md:gap-4">
          {/* Sport selector */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2">
            {SPORTS_LIST.map((s) => (
              <button
                key={s.slug}
                onClick={() => setActive(s.slug)}
                className={cn(
                  "group relative text-left p-4 md:p-5 border-2 transition-all duration-500",
                  active === s.slug
                    ? "bg-ink text-bone border-ink"
                    : "bg-bone text-ink border-ink/15 hover:border-ink"
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <p
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.2em]",
                      active === s.slug ? "text-acid" : "text-ash"
                    )}
                  >
                    [{s.code}]
                  </p>
                  <span
                    className={cn(
                      "h-7 w-7 border-2 flex items-center justify-center transition-all duration-500",
                      active === s.slug
                        ? "border-acid bg-acid text-ink rotate-45"
                        : "border-ink/20 group-hover:border-ink"
                    )}
                  >
                    <ArrowUpRight size={11} weight="bold" />
                  </span>
                </div>
                <p className="font-display font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                  {s.name}
                </p>
                <p
                  className={cn(
                    "mt-2 font-mono text-[10px] uppercase tracking-[0.18em]",
                    active === s.slug ? "text-fog" : "text-ash"
                  )}
                >
                  {s.courts} · {s.weeklySessions}/wk
                </p>
              </button>
            ))}
          </div>

          {/* Sport detail */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={sport.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="border-2 border-ink overflow-hidden"
              >
                <div className="relative aspect-[16/9] md:aspect-[16/8] overflow-hidden bg-ink">
                  <Image
                    src={img(sport.img, 1600, 800)}
                    alt={sport.name}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover saturate-[0.6] contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-ink/10" />
                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                    <span className={cn(
                      "border-2 border-ink px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink",
                      sport.accent === "acid" ? "bg-acid" : "bg-blood text-bone"
                    )}>
                      {sport.code} · {sport.name}
                    </span>
                    <div className="flex items-center gap-1 bg-ink/60 backdrop-blur-md border border-bone/20 px-2 py-1">
                      <Star size={11} weight="fill" className="text-acid" />
                      <span className="font-mono text-[10px] tabular-nums text-bone">
                        {sport.headCoach.rating.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-3 inset-x-3 text-bone">
                    <h3 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter leading-none">
                      {sport.name}
                    </h3>
                    <p className="mt-2 font-display font-medium text-base md:text-lg italic text-fog">
                      {sport.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="p-5 md:p-7 bg-bone">
                  <p className="font-sans text-base text-ink/85 leading-relaxed max-w-3xl">
                    {sport.longDesc}
                  </p>

                  {/* Programs */}
                  <div className="mt-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-4">
                      Programs available
                    </p>
                    <div className="border-t-2 border-ink">
                      {sport.programs.map((p, i) => (
                        <div
                          key={p.tier}
                          className="grid grid-cols-12 gap-3 py-4 border-b-2 border-ink items-center"
                        >
                          <div className="col-span-12 md:col-span-5">
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
                              0{i + 1} · Tier
                            </p>
                            <p className="mt-1 font-display font-bold text-lg uppercase leading-tight">
                              {p.tier}
                            </p>
                          </div>
                          <div className="col-span-4 md:col-span-3 font-mono text-xs text-ink/70">
                            {p.ages}
                          </div>
                          <div className="col-span-4 md:col-span-2 font-display font-bold text-lg">
                            {p.price}
                          </div>
                          <div className="col-span-4 md:col-span-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ash text-right">
                            {p.size}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Coach + facilities */}
                  <div className="mt-7 grid md:grid-cols-2 gap-6">
                    <div className="bg-ink text-bone p-5 border-2 border-ink">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-2">
                        Head coach
                      </p>
                      <p className="font-display font-black text-xl uppercase">
                        {sport.headCoach.name}
                      </p>
                      <p className="mt-2 font-sans text-sm text-fog leading-relaxed">
                        {sport.headCoach.bio}
                      </p>
                      <div className="mt-4 pt-4 border-t border-bone/15 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-acid">
                          <Star size={12} weight="fill" />
                          <span className="font-mono text-xs tabular-nums">
                            {sport.headCoach.rating.toFixed(2)} avg
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-fog">
                          <Users size={12} weight="bold" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                            {sport.weeklySessions} sessions / week
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-2 border-ink p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-3">
                        Facilities
                      </p>
                      <ul className="space-y-2.5">
                        {sport.facilities.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <CheckCircle size={14} weight="bold" className="text-blood mt-0.5 shrink-0" />
                            <span className="font-sans text-sm">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

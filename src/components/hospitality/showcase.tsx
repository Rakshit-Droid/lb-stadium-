"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { img, cn } from "@/lib/utils";

const SUITES = [
  {
    id: "skybox",
    name: "Skybox",
    seats: "8 seated · 12 standing",
    desc: "The intimate end. Two glass-front boxes at the south end, sat directly above tunnel one. You see every team entrance from the lounge sofa.",
    img: "lbs-suite-skybox",
    inclusions: [
      "Pre-game à la carte by chef Anjali Karthik",
      "Self-pour beer + premium spirits bar",
      "In-suite live broadcast on 65″ OLED",
      "Reserved valet drop at gate K",
      "Personal suite host whole night",
    ],
    rate: "₹84,000",
  },
  {
    id: "presidents-box",
    name: "President's Box",
    seats: "16 seated · 20 standing",
    desc: "Centre-court vantage with a private balcony. Five of these on the east side of the bowl, sized for a board, a sponsor, or a wedding party.",
    img: "lbs-suite-prez",
    inclusions: [
      "Five-course set menu + dessert station",
      "Sommelier-led wine pairing",
      "Private balcony + two-row seating",
      "Discreet rear access from concourse",
      "Branded suite signage available",
    ],
    rate: "₹1,40,000",
  },
  {
    id: "owners-suite",
    name: "Owner's Suite",
    seats: "24 seated · 36 standing",
    desc: "The whole top deck on the west side. Used for the bigger product launches, brand activations, and the rare time the Board takes the entire row.",
    img: "lbs-suite-owners",
    inclusions: [
      "Full kitchen + pass-through serving station",
      "Two private bathrooms",
      "Private cloakroom + dedicated lift",
      "AV: 4K projector + LED ribbon control",
      "Bespoke catering + bar from ₹3,200/head",
    ],
    rate: "₹2,80,000",
  },
];

export function SuiteShowcase() {
  const [active, setActive] = useState(0);
  const suite = SUITES[active];

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-paper border-y-2 border-ink">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Three suite tiers"
            number="01"
            title={
              <>
                Eight, sixteen,<br />
                <span className="italic font-medium text-blood">or twenty-four.</span>
              </>
            }
            caption="Pick by party size. Every box has its own bar, AV, host, and reserved valet drop. Catering scales with your headcount."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-[1fr_1.6fr] gap-3 md:gap-4">
          {/* Tier list */}
          <div className="flex flex-col gap-2">
            {SUITES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative text-left p-5 md:p-6 border-2 transition-all duration-500",
                  active === i
                    ? "bg-ink text-bone border-ink"
                    : "bg-bone text-ink border-ink/15 hover:border-ink"
                )}
              >
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <p
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.2em]",
                      active === i ? "text-acid" : "text-ash"
                    )}
                  >
                    Tier 0{i + 1}
                  </p>
                  <p
                    className={cn(
                      "font-display font-black text-lg tabular-nums",
                      active === i ? "text-acid" : "text-blood"
                    )}
                  >
                    {s.rate}<span className={cn("text-xs ml-0.5 font-mono", active === i ? "text-fog" : "text-ash")}>/night</span>
                  </p>
                </div>
                <p className="font-display font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                  {s.name}
                </p>
                <p
                  className={cn(
                    "mt-2 font-mono text-[10px] uppercase tracking-[0.18em]",
                    active === i ? "text-fog" : "text-ash"
                  )}
                >
                  {s.seats}
                </p>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={suite.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-2 border-ink overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <Image
                  src={img(suite.img, 1400, 880)}
                  alt={`${suite.name} interior`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover saturate-[0.65] contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-ink/10" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                  <span className="bg-acid border-2 border-ink px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                    Tier 0{active + 1} · {suite.name}
                  </span>
                  <button className="group h-10 w-10 bg-bone border-2 border-ink hover:bg-acid transition-colors duration-300 flex items-center justify-center">
                    <ArrowUpRight size={14} weight="bold" className="text-ink group-hover:rotate-45 transition-transform duration-500" />
                  </button>
                </div>
                <div className="absolute bottom-3 inset-x-3 text-bone">
                  <h3 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter leading-none">
                    {suite.name}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                    {suite.seats}
                  </p>
                </div>
              </div>
              <div className="p-5 md:p-7 bg-bone">
                <p className="font-sans text-base md:text-lg text-ink/85 leading-relaxed max-w-3xl">
                  {suite.desc}
                </p>
                <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3 pt-5 border-t border-ink/15">
                  {suite.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <CheckCircle size={15} weight="fill" className="text-blood mt-0.5 shrink-0" />
                      <span className="font-sans text-sm">{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { ScrollReveal, SectionHeading, ButtonPrimary } from "@/components/primitives";
import { img } from "@/lib/utils";

const PACKAGES = [
  {
    name: "Court Hire",
    desc: "Single court, self-managed.",
    price: "₹4,800",
    unit: "/ hr",
    capacity: "Up to 200 spectators",
    items: ["1 court for 1—4 hours", "Locker room access", "Standard lighting + speakers", "Front-desk reception"],
    cta: "Reserve a court",
    popular: false,
  },
  {
    name: "Tournament Day",
    desc: "Half arena, two courts, full ops.",
    price: "₹84,000",
    unit: "/ day",
    capacity: "Up to 1,800 spectators",
    items: ["2 courts simultaneously", "Live scorekeeping + clocks", "PA system + commentator booth", "Medical team standby", "Concession partner setup"],
    cta: "Block a tournament",
    popular: true,
  },
  {
    name: "Full Venue Hire",
    desc: "All four courts, all 12,400 seats.",
    price: "₹4,80,000",
    unit: "/ day",
    capacity: "Up to 12,400 seated",
    items: ["Entire arena exclusive", "Production-grade rigging", "LED ribbon boards", "VIP suite handover", "200-vehicle valet", "Bespoke catering + bar"],
    cta: "Talk to events",
    popular: false,
  },
];

export function HireTheFloor() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-24 md:py-32 bg-bone overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Hire the floor"
            number="05"
            title={
              <>
                Block the building
                <br />
                <span className="text-stroke">for the weekend.</span>
              </>
            }
            caption="Three tiers from a casual court hire to a full arena takeover. Pricing below is base — every hire is quoted with zero hidden fees."
          />
        </ScrollReveal>

        <div className="mt-14 md:mt-20 grid lg:grid-cols-3 gap-3 md:gap-4">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative border-2 border-ink p-6 md:p-8 transition-colors duration-500 ${
                pkg.popular
                  ? "bg-ink text-bone lg:-translate-y-4"
                  : "bg-bone text-ink hover:bg-paper"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-6 bg-acid border-2 border-ink px-2 py-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink">
                    ✦ Most booked · 64%
                  </p>
                </div>
              )}

              <div className="flex items-start justify-between gap-4 mb-1">
                <h3 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter leading-none">
                  {pkg.name}
                </h3>
                <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${pkg.popular ? "text-fog" : "text-ash"}`}>
                  0{i + 1}
                </span>
              </div>
              <p className={`font-sans text-sm ${pkg.popular ? "text-fog" : "text-ash"} mb-6`}>
                {pkg.desc}
              </p>

              <div className="flex items-baseline gap-2 mb-2 pb-6 border-b-2 border-current/20">
                <p className="font-display font-black text-5xl md:text-6xl leading-none tracking-tighter">
                  {pkg.price}
                </p>
                <p className={`font-mono text-sm ${pkg.popular ? "text-fog" : "text-ash"}`}>
                  {pkg.unit}
                </p>
              </div>
              <p className={`font-mono text-[10px] uppercase tracking-[0.18em] mb-6 mt-4 ${pkg.popular ? "text-acid" : "text-blood"}`}>
                {pkg.capacity}
              </p>

              <ul className="space-y-3 mb-8">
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
                  {pkg.cta}
                </span>
                <ArrowUpRight size={16} weight="bold" className="group-hover/cta:rotate-45 transition-transform duration-500" />
              </button>
            </motion.div>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-16 grid md:grid-cols-[2fr_1fr] gap-6 items-center bg-blood text-bone border-2 border-ink p-6 md:p-10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-3">
                ↘ For corporate planners
              </p>
              <h3 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tighter leading-none">
                Run your offsite,<br />awards night, or product launch on the floor.
              </h3>
              <p className="mt-4 max-w-xl font-sans text-base text-bone/85 leading-relaxed">
                Forty-six brands ran activations here last year — Royal Enfield's Continental
                GT launch, the Adidas D.O.N. drop, Microsoft Hyderabad's all-hands.
              </p>
            </div>
            <div className="flex md:justify-end">
              <ButtonPrimary href="/hospitality" variant="acid">
                Get a venue quote
              </ButtonPrimary>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

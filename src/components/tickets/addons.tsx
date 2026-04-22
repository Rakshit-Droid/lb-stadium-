"use client";

import { motion } from "framer-motion";
import { ForkKnife, Car, Gift, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

const ADDONS = [
  {
    Icon: ForkKnife,
    name: "Floor F&B Package",
    price: "₹420 / head",
    desc: "Pre-game thali, two non-alc drinks, in-seat snack pickup at half-time.",
  },
  {
    Icon: Car,
    name: "Valet Parking",
    price: "₹180 / vehicle",
    desc: "Skip the queue at Gate 02. Your car is ready in the loop within 4 minutes of full-time.",
  },
  {
    Icon: Gift,
    name: "Merch + Match Bundle",
    price: "₹540",
    desc: "Add a fixture-night tee + signed program. Fulfilled at the gate, sized at booking.",
  },
];

export function TicketAddons() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-paper border-y-2 border-ink">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Make the night easier"
            number="04"
            title={
              <>
                Three add-ons<br />
                <span className="italic font-medium text-blood">worth the rupee.</span>
              </>
            }
            caption="Optional. Most people add at least one. Bundle with the ticket and the entire transaction lands in one wallet pass."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-3 md:gap-4">
          {ADDONS.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border-2 border-ink bg-bone p-6 md:p-8 hover:bg-ink hover:text-bone transition-colors duration-700"
            >
              <a.Icon size={28} weight="duotone" className="text-ink group-hover:text-acid transition-colors duration-700" />
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h3 className="font-display font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                  {a.name}
                </h3>
              </div>
              <p className="mt-3 font-display font-bold text-lg text-blood group-hover:text-acid transition-colors duration-700">
                {a.price}
              </p>
              <p className="mt-4 font-sans text-sm text-ink/75 group-hover:text-fog transition-colors duration-700 leading-relaxed">
                {a.desc}
              </p>
              <button className="mt-6 inline-flex items-center gap-2 group/cta border-b-2 border-current pb-1 font-display font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all duration-500">
                Add to basket
                <ArrowUpRight size={12} weight="bold" className="group-hover/cta:rotate-45 transition-transform duration-500" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

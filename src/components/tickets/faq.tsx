"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { cn } from "@/lib/utils";

const FAQ = [
  {
    q: "How fast do tickets land in my wallet?",
    a: "Apple Wallet and Google Wallet receive the pass within 30 seconds of payment. We also email a PDF as backup. Both formats scan at the gate.",
  },
  {
    q: "Can I transfer a ticket to a friend?",
    a: "Yes. Open the wallet pass, tap Transfer, send to any phone number. The original copy invalidates the moment they accept. Up to 8 transfers per fixture.",
  },
  {
    q: "What's the refund window?",
    a: "Full refund up to 48 hours before the published start time, processed back to original payment method within 7 working days. Inside 48 hours we offer a credit for any future fixture in the same financial year.",
  },
  {
    q: "Are there junior or student rates?",
    a: "Yes. Under-14s pay 50% on every fixture (one accompanying adult required). Students with valid ID get 20% off lower-bowl tiers — verify at the gate.",
  },
  {
    q: "What happens if a fixture is cancelled?",
    a: "Tickets auto-refund within 48 hours of cancellation announcement. If we reschedule, your ticket carries forward to the new date — opt out for refund any time before the new tip-off.",
  },
  {
    q: "Wheelchair seating?",
    a: "84 dedicated wheelchair pads across all tiers, paired with a companion seat. Book any tier — at checkout, tick 'Wheelchair access required' and our team will confirm the pad assignment within 30 minutes.",
  },
];

export function TicketFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Six things people always ask"
            number="05"
            title={
              <>
                Asked &<br />
                <span className="text-stroke">answered.</span>
              </>
            }
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 max-w-4xl border-t-2 border-ink">
          {FAQ.map((item, i) => (
            <div key={i} className="border-b-2 border-ink">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-6 py-5 md:py-6 text-left group"
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Q.{String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-bold text-xl md:text-2xl uppercase tracking-tight leading-tight group-hover:text-blood transition-colors">
                    {item.q}
                  </h3>
                </div>
                <span
                  className={cn(
                    "h-9 w-9 border-2 border-ink flex items-center justify-center shrink-0 transition-all duration-500",
                    open === i ? "bg-ink text-bone rotate-180" : "bg-bone text-ink group-hover:bg-acid"
                  )}
                >
                  {open === i ? <Minus size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 pl-14 md:pl-20 font-sans text-base text-ink/80 leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { CheckCircle, Lightning } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading, ButtonPrimary } from "@/components/primitives";

const STEPS = [
  {
    n: "01",
    title: "Pick your sport",
    body: "Tap the sport above. Fill the trial slot form. Your first session is free, the next thirty days are unlimited.",
  },
  {
    n: "02",
    title: "Show up with shoes",
    body: "We provide rackets, paddles, gloves, and balls for trial sessions. Just bring non-marking soles and a water bottle.",
  },
  {
    n: "03",
    title: "Decide if you stay",
    body: "After your trial month, pick a cohort. Most cohorts have a 6-person waitlist so book early.",
  },
];

const PROMISE = [
  "Cohorts capped at twelve",
  "Free first session, no card required",
  "Trial month is unlimited sessions",
  "All equipment provided for trials",
  "Flexible cancellation up to 24h before",
  "Sponsored slots reviewed quarterly",
];

export function CoachingTrials() {
  return (
    <section id="trial" className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-acid text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 items-end mb-12 md:mb-16">
            <SectionHeading
              eyebrow="Free trial · 30 days"
              number="02"
              title={
                <>
                  First session
                  <br />
                  <span className="italic font-medium">is on us.</span>
                </>
              }
              caption="Eight sports. One signup. Your first month is unlimited and unbilled. We don't take card details until you tell us you're staying."
            />
            <ButtonPrimary href="/contact" variant="ink">
              Claim trial slot
            </ButtonPrimary>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-3 md:gap-4 mb-16">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative bg-bone border-2 border-ink p-6 md:p-8"
            >
              <div className="absolute -top-3 -left-3 bg-ink text-acid border-2 border-ink px-3 py-1 font-display font-black text-sm">
                STEP {s.n}
              </div>
              <h3 className="mt-3 font-display font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                {s.title}
              </h3>
              <p className="mt-4 font-sans text-base text-ink/80 leading-relaxed">
                {s.body}
              </p>
            </motion.div>
          ))}
        </div>

        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-2 md:gap-4 bg-ink text-bone border-2 border-ink p-6 md:p-10">
            <div>
              <Lightning size={28} weight="fill" className="text-acid" />
              <h3 className="mt-4 font-display font-black text-3xl md:text-4xl uppercase tracking-tighter leading-none">
                Six things we promise.
              </h3>
              <p className="mt-4 font-sans text-base text-fog leading-relaxed max-w-md">
                Built into the contract. If we break any of these in your first
                month, full refund — no questions, no clipboard.
              </p>
            </div>
            <ul className="space-y-3 md:pl-8 md:border-l md:border-bone/15">
              {PROMISE.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <CheckCircle size={18} weight="fill" className="text-acid mt-0.5 shrink-0" />
                  <span className="font-display font-bold text-base md:text-lg uppercase tracking-tight leading-tight">
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

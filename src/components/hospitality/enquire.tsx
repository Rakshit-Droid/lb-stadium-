"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

export function HospitalityEnquire() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-acid text-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Get a venue quote"
            number="04"
            title={
              <>
                Tell us the night.
                <br />
                <span className="italic font-medium">We'll quote inside 4 working hours.</span>
              </>
            }
            caption="Fill the form. Anjali (head of hospitality) takes every enquiry personally before passing it to ops. No bot, no funnel."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-[1fr_1.3fr] gap-3 md:gap-4">
          <div className="border-2 border-ink bg-ink text-bone p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-4">
              Anjali Karthik · Head of Hospitality
            </p>
            <p className="font-display font-bold text-xl md:text-2xl uppercase tracking-tight leading-snug">
              "Sixty per cent of our annual hires come from quotes turned around inside one working day. The rest take more time because the brand wants something we've never done."
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-bone/15">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Reach Anjali</p>
                <a href="mailto:anjali@lbstadium.in" className="block mt-1 font-mono text-sm hover:text-acid transition-colors">
                  anjali@lbstadium.in
                </a>
                <a href="tel:+918047128471" className="block font-mono text-sm hover:text-acid transition-colors">
                  +91 80 47128 471
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Reply window</p>
                <p className="mt-1 font-display font-bold text-2xl tabular-nums">≤ 4h</p>
                <p className="font-mono text-[10px] text-fog">Working hours IST</p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="border-2 border-ink bg-bone p-6 md:p-8"
          >
            {!submitted ? (
              <>
                <div className="grid md:grid-cols-2 gap-6">
                  <Field label="01 · Your name" name="name" placeholder="e.g. Rohan Sequeira" />
                  <Field label="02 · Brand / Org" name="org" placeholder="e.g. Royal Enfield" />
                  <Field label="03 · Email" name="email" type="email" placeholder="rohan@brand.com" />
                  <Field label="04 · Phone" name="phone" type="tel" placeholder="+91 90847 12871" />
                  <Field label="05 · Date / window" name="date" placeholder="Aug 14—16, 2026" />
                  <Field label="06 · Headcount" name="hc" placeholder="≈600 + 40 crew" />
                </div>
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-3">
                    07 · Brief
                  </p>
                  <textarea
                    rows={4}
                    placeholder="What's the night? Awards, launch, sport, concert? Anything we should know early."
                    className="w-full bg-paper border border-ink/30 px-4 py-3 font-sans text-sm placeholder:text-ash outline-none focus:bg-acid focus:border-ink transition-colors duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-6 w-full inline-flex items-center justify-between gap-2 bg-ink text-bone px-5 py-3 hover:bg-blood transition-colors duration-500 active:scale-[0.98]"
                >
                  <span className="font-display font-bold text-sm uppercase tracking-widest">
                    Send brief to Anjali
                  </span>
                  <ArrowUpRight size={18} weight="bold" className="group-hover:rotate-45 transition-transform duration-500" />
                </button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <CheckCircle size={48} weight="duotone" className="text-blood mb-4" />
                <h3 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter leading-none">
                  Brief received.
                </h3>
                <p className="mt-3 font-sans text-base text-ink/80 max-w-md leading-relaxed">
                  Anjali has it on her desk. She'll come back with a quote, three
                  date options, and a calendar invite for a venue walk inside
                  four working hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-display font-bold text-xs uppercase tracking-widest"
                >
                  Submit another brief
                </button>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-2">
        {label}
      </p>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="input-brutal placeholder:text-ash"
      />
    </div>
  );
}

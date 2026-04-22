"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { cn } from "@/lib/utils";

const TOPICS = [
  { id: "coaching", label: "Coaching / Trial" },
  { id: "tickets", label: "Tickets / Refunds" },
  { id: "hire", label: "Venue Hire" },
  { id: "press", label: "Press" },
  { id: "career", label: "Careers" },
  { id: "other", label: "Something else" },
];

export function ContactForm() {
  const [topic, setTopic] = useState("coaching");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-paper border-y-2 border-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Send a note · step 01"
            number="01"
            title={
              <>
                Tell us why<br />
                <span className="italic font-medium text-blood">you're writing.</span>
              </>
            }
            caption="We route the form below to the specific desk you pick. No generic inbox. Replies come from the human who owns that topic."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-[1.4fr_1fr] gap-3 md:gap-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="border-2 border-ink bg-bone p-6 md:p-10"
          >
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-4">
                    01 · Topic — pick the desk
                  </p>
                  <div className="flex flex-wrap gap-2 mb-10">
                    {TOPICS.map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        onClick={() => setTopic(t.id)}
                        className={cn(
                          "px-3 py-1.5 border text-xs font-mono uppercase tracking-wider transition-colors duration-300 active:scale-95",
                          topic === t.id
                            ? "bg-ink text-bone border-ink"
                            : "border-ink/20 hover:border-ink"
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Field label="02 · Your name" placeholder="e.g. Aisha Pillai-Nair" />
                    <Field label="03 · Email" placeholder="aisha@domain.in" type="email" />
                    <Field label="04 · Phone (optional)" placeholder="+91 90847 12871" type="tel" />
                    <Field label="05 · Reference fixture (optional)" placeholder="Metro Cup QF 27 Apr" />
                  </div>

                  <div className="mt-8">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-3">
                      06 · What's up?
                    </p>
                    <textarea
                      rows={5}
                      placeholder="Type here. Be specific — vague questions cost both of us a day."
                      className="w-full bg-paper border border-ink/30 px-4 py-3 font-sans text-sm placeholder:text-ash outline-none focus:bg-acid focus:border-ink transition-colors duration-300"
                    />
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4 pt-6 border-t-2 border-ink">
                    <label className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ash">
                      <input type="checkbox" className="accent-blood" defaultChecked />
                      Keep me on the Sunday letter
                    </label>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 bg-ink text-bone px-5 py-3 hover:bg-blood transition-colors duration-500 active:scale-[0.98]"
                    >
                      <span className="font-display font-bold text-sm uppercase tracking-widest">
                        Send to {TOPICS.find((t) => t.id === topic)?.label}
                      </span>
                      <ArrowUpRight size={16} weight="bold" className="group-hover:rotate-45 transition-transform duration-500" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center text-center py-12"
                >
                  <CheckCircle size={48} weight="duotone" className="text-blood mb-4" />
                  <h3 className="font-display font-black text-3xl md:text-4xl uppercase tracking-tighter leading-none">
                    Message sent.
                  </h3>
                  <p className="mt-3 font-sans text-base text-ink/80 max-w-md leading-relaxed">
                    It's on the <span className="font-display font-bold uppercase">{TOPICS.find(t => t.id === topic)?.label}</span> desk. Reply inside one working day,
                    often much sooner. If it's urgent, call the main line — we
                    staff it during operating hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-display font-bold text-xs uppercase tracking-widest"
                  >
                    Send another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          <div className="border-2 border-ink bg-ink text-bone p-6 md:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-4">
                Or call the front desk
              </p>
              <p className="font-display font-black text-4xl md:text-5xl uppercase tracking-tighter leading-[0.95]">
                +91 80<br />
                47128 471
              </p>
              <p className="mt-3 font-mono text-xs text-fog">
                Daily 09:00—22:00 IST · Kriti picks up
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-2">
                  General inbox
                </p>
                <a href="mailto:hello@lbstadium.in" className="font-display font-bold text-lg hover:text-acid transition-colors">
                  hello@lbstadium.in
                </a>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-2">
                  Walk-ins
                </p>
                <p className="font-sans text-sm text-bone/85 leading-relaxed">
                  47 Indira Industrial Layout<br />
                  Koramangala, Bengaluru 560095
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-2">
                  Operating hours
                </p>
                <p className="font-sans text-sm text-bone/85">
                  Arena · <span className="font-display font-bold">05:30—23:00</span> daily
                </p>
                <p className="font-sans text-sm text-bone/85">
                  Offices · <span className="font-display font-bold">09:00—18:00</span> Mon—Sat
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-2">
        {label}
      </p>
      <input
        type={type}
        placeholder={placeholder}
        className="input-brutal placeholder:text-ash"
      />
    </div>
  );
}

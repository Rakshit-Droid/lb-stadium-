"use client";

import { motion } from "framer-motion";
import { EnvelopeSimple, Phone } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

const DESKS = [
  { label: "Coaching & Trials", person: "Aakash Menon", email: "aakash@lbstadium.in", phone: "+91 80 47128 472" },
  { label: "Tickets & Refunds", person: "Priyanka D'Souza", email: "tickets@lbstadium.in", phone: "+91 80 47128 473" },
  { label: "Venue Hire / Hospitality", person: "Anjali Karthik", email: "anjali@lbstadium.in", phone: "+91 80 47128 474" },
  { label: "Press & Brand", person: "Vidur Kale", email: "vidur@lbstadium.in", phone: "+91 80 47128 475" },
  { label: "Careers", person: "Lakshmi Iyer", email: "careers@lbstadium.in", phone: "—" },
  { label: "Legal / Compliance", person: "Nikhil Rao (ext.)", email: "legal@lbstadium.in", phone: "—" },
];

export function ContactDirectory() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Desk directory"
            number="02"
            title={
              <>
                Six desks.<br />
                <span className="text-stroke">Direct lines.</span>
              </>
            }
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 border-t-2 border-ink">
          {DESKS.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-12 gap-4 items-center py-5 md:py-6 border-b-2 border-ink hover:bg-paper transition-colors duration-500"
            >
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-1">
                  Desk 0{i + 1}
                </p>
                <h3 className="font-display font-bold text-xl md:text-2xl uppercase tracking-tight leading-tight">
                  {d.label}
                </h3>
              </div>
              <div className="col-span-6 md:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash">Owner</p>
                <p className="font-display font-bold text-base mt-1">{d.person}</p>
              </div>
              <div className="col-span-6 md:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash mb-1 flex items-center gap-1.5">
                  <EnvelopeSimple size={10} weight="bold" />
                  Email
                </p>
                <a href={`mailto:${d.email}`} className="font-mono text-xs hover:text-blood transition-colors">
                  {d.email}
                </a>
              </div>
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash mb-1 flex items-center gap-1.5">
                  <Phone size={10} weight="bold" />
                  Direct line
                </p>
                <p className="font-mono text-xs">{d.phone}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

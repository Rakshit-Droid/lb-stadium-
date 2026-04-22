"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LinkedinLogo, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const LEADERS = [
  {
    name: "Lakshmi Iyer",
    role: "Co-Founder & CEO",
    bio: "Former architect at Studio Lotus. Holds the construction-side of LB top to bottom.",
    img: "lbs-lead-lakshmi",
    email: "lakshmi@lbstadium.in",
    linkedin: "#",
  },
  {
    name: "Bharath Iyer",
    role: "Co-Founder & COO",
    bio: "Ran ops for two Tata Sports League franchises. Manages the calendar, the floor crew, the late-night decisions.",
    img: "lbs-lead-bharath",
    email: "bharath@lbstadium.in",
    linkedin: "#",
  },
  {
    name: "Anjali Karthik",
    role: "Head of Hospitality",
    bio: "Ex-Taj banquets. Built the catering arm from a single suite host into a 24-strong team.",
    img: "lbs-lead-anjali",
    email: "anjali@lbstadium.in",
    linkedin: "#",
  },
  {
    name: "Aakash Menon",
    role: "Head of Coaching",
    bio: "Karnataka State captain '08—'12. Joined LB to set up the basketball academy in 2015.",
    img: "lbs-lead-aakash",
    email: "aakash@lbstadium.in",
    linkedin: "#",
  },
  {
    name: "Vidur Kale",
    role: "Head of Brand & Creative",
    bio: "Photographs nearly every fixture. Eleven thousand frames in the LB archive are his.",
    img: "lbs-lead-vidur",
    email: "vidur@lbstadium.in",
    linkedin: "#",
  },
  {
    name: "Priyanka D'Souza",
    role: "Head of Tech & Ticketing",
    bio: "Built our wallet-pass system + the booking flow. Engineering team of seven.",
    img: "lbs-lead-priyanka",
    email: "priyanka@lbstadium.in",
    linkedin: "#",
  },
];

export function AboutLeadership() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="The six who run it"
            number="03"
            title={
              <>
                Leadership
                <br />
                <span className="text-stroke">on the floor.</span>
              </>
            }
            caption="Six of us hold this place. Every one of us is in the building at least four nights a week. Email reaches every desk in under a day."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {LEADERS.map((l, i) => (
            <motion.article
              key={l.name}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative border-2 border-ink overflow-hidden bg-bone hover:bg-paper transition-colors duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                <Image
                  src={img(l.img, 600, 750)}
                  alt={l.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover saturate-[0.6] contrast-110 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-bone">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-1">
                    [0{i + 1}]
                  </p>
                  <h3 className="font-display font-black text-2xl md:text-3xl uppercase tracking-tighter leading-none">
                    {l.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                    {l.role}
                  </p>
                </div>
              </div>
              <div className="p-5">
                <p className="font-sans text-sm text-ink/85 leading-relaxed">
                  {l.bio}
                </p>
                <div className="mt-4 pt-4 border-t border-ink/15 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${l.email}`}
                    className="group/link flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink hover:text-blood transition-colors"
                  >
                    <EnvelopeSimple size={11} weight="bold" />
                    {l.email}
                  </a>
                  <a
                    href={l.linkedin}
                    aria-label="LinkedIn"
                    className="h-8 w-8 border border-ink/20 hover:bg-ink hover:text-bone transition-colors flex items-center justify-center"
                  >
                    <LinkedinLogo size={12} weight="bold" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

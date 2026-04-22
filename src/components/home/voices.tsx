"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quotes } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const VOICES = [
  {
    quote:
      "We've run the South India Pro Boxing Card here for three years. Nobody else in Bengaluru can flip a hardwood basketball floor into an Olympic ring in under thirty minutes. The crowd doesn't even see the seam.",
    name: "Faraan Iqbal",
    role: "Promoter · South India Pro Boxing",
    img: "lbs-voice-faraan",
  },
  {
    quote:
      "My daughter started junior badminton here at eight. She's eleven now and ranked No.4 in Karnataka U-13. The coaching cohorts cap at twelve which is the only reason this works.",
    name: "Aisha Pillai-Nair",
    role: "Parent · Junior Badminton Pathway",
    img: "lbs-voice-aisha",
  },
  {
    quote:
      "Booked the full venue for our 600-person product launch. The events team turned the basketball court into a runway in eight hours and the audio rig sounded like an arena tour. Reliable beyond what I'd expect from a sports venue.",
    name: "Rohan Sequeira",
    role: "Brand Director · Royal Enfield",
    img: "lbs-voice-rohan",
  },
];

export function Voices() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-24 md:py-32 bg-paper border-y-2 border-ink overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="The room talks"
            number="06"
            title={
              <>
                Athletes, parents,<br />
                promoters &mdash; <span className="italic text-blood font-medium">on the record.</span>
              </>
            }
          />
        </ScrollReveal>

        <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-3 md:gap-4">
          {VOICES.map((v, i) => (
            <motion.figure
              key={v.name}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-bone border-2 border-ink p-6 md:p-8 hover:bg-acid transition-colors duration-700"
            >
              <Quotes
                size={36}
                weight="fill"
                className="text-blood mb-5 group-hover:text-ink transition-colors duration-700"
              />
              <blockquote className="font-display font-medium text-lg md:text-xl leading-snug tracking-tight text-balance">
                &ldquo;{v.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 pt-5 border-t border-ink/15 group-hover:border-ink/30 transition-colors duration-700 flex items-center gap-3">
                <div className="relative h-12 w-12 border-2 border-ink overflow-hidden bg-paper">
                  <Image
                    src={img(v.img, 200, 200)}
                    alt={v.name}
                    fill
                    sizes="48px"
                    className="object-cover saturate-[0.7] contrast-110"
                  />
                </div>
                <div>
                  <p className="font-display font-black text-sm uppercase tracking-tight">
                    {v.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-ink/70 transition-colors duration-700 mt-0.5">
                    {v.role}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

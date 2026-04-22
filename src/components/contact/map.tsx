"use client";

import { motion } from "framer-motion";
import { MapPin, Train, Car, Bus } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

export function ContactMap() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-ink text-bone overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="mb-12 md:mb-16">
            <div className="inline-flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">[03]</span>
              <span className="h-px w-6 bg-bone" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]">How to actually get here</span>
            </div>
            <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
              Forty-seven<br />
              <span className="text-acid italic font-medium">Indira Industrial Layout</span>,<br />
              Bengaluru — 560095.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-3 md:gap-4">
          <ScrollReveal>
            <div className="relative aspect-[16/10] border-2 border-bone overflow-hidden bg-paper">
              {/* Stylised map graphic */}
              <svg viewBox="0 0 100 60" className="absolute inset-0 w-full h-full">
                <defs>
                  <pattern id="grid-map" width="3" height="3" patternUnits="userSpaceOnUse">
                    <path d="M 3 0 L 0 0 0 3" fill="none" stroke="rgba(10,10,10,0.06)" strokeWidth="0.2" />
                  </pattern>
                </defs>
                <rect width="100" height="60" fill="url(#grid-map)" />

                {/* Roads */}
                <path d="M0,30 L100,28" stroke="#0a0a0a" strokeWidth="0.6" />
                <path d="M0,40 L100,42" stroke="#0a0a0a" strokeWidth="0.4" />
                <path d="M30,0 L32,60" stroke="#0a0a0a" strokeWidth="0.5" />
                <path d="M68,0 L66,60" stroke="#0a0a0a" strokeWidth="0.5" />
                <path d="M50,28 L50,42" stroke="#d4ff00" strokeWidth="0.8" />

                {/* Blocks */}
                <rect x="35" y="32" width="28" height="6" fill="#ebe7dd" stroke="#0a0a0a" strokeWidth="0.3" />
                <text x="49" y="36" textAnchor="middle" fontSize="1.6" fontFamily="JetBrains Mono" fontWeight="700" fill="#0a0a0a">
                  LB STADIUM
                </text>

                {/* Pin */}
                <g transform="translate(49, 35)">
                  <circle r="2.5" fill="#ff3b1f" stroke="#0a0a0a" strokeWidth="0.4" />
                  <circle r="0.8" fill="#0a0a0a" />
                </g>

                {/* Labels */}
                <text x="3" y="32" fontSize="1.4" fontFamily="JetBrains Mono" fill="#0a0a0a" opacity="0.7">100ft Rd</text>
                <text x="3" y="44" fontSize="1.4" fontFamily="JetBrains Mono" fill="#0a0a0a" opacity="0.7">Hosur Rd</text>
                <text x="32" y="58" fontSize="1.4" fontFamily="JetBrains Mono" fill="#0a0a0a" opacity="0.7">↓ Sarjapur</text>
                <text x="65" y="58" fontSize="1.4" fontFamily="JetBrains Mono" fill="#0a0a0a" opacity="0.7">↓ HSR</text>
                <text x="40" y="6" fontSize="1.6" fontFamily="JetBrains Mono" fontWeight="700" fill="#0a0a0a" opacity="0.8">↑ KORAMANGALA</text>
              </svg>

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div className="bg-ink text-bone px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <MapPin weight="fill" size={11} className="text-acid" />
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                      You are here
                    </p>
                  </div>
                  <p className="mt-0.5 font-display font-bold text-sm uppercase">
                    12.978° N · 77.638° E
                  </p>
                </div>
                <a
                  href="https://www.google.com/maps?q=12.978,77.638"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-acid text-ink border-2 border-ink px-3 py-2 font-display font-bold text-xs uppercase tracking-widest hover:bg-bone transition-colors duration-300"
                >
                  Open in Maps →
                </a>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-2">
            {[
              {
                Icon: Train,
                title: "Metro · Purple Line",
                detail: "Forum Mall stop · 480m walk · 6 min",
              },
              {
                Icon: Bus,
                title: "Bus · BMTC 201, 367, 504",
                detail: "Sony Signal stop · across the road",
              },
              {
                Icon: Car,
                title: "Drive",
                detail: "200 spots underground · valet at gate 02 · ₹180",
              },
              {
                Icon: MapPin,
                title: "Bicycle / Walk",
                detail: "Yulu zone gate 03 · 14 racks at gate 01",
              },
            ].map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative border-2 border-bone p-4 md:p-5 hover:bg-bone hover:text-ink transition-colors duration-500"
              >
                <div className="flex items-start gap-4">
                  <m.Icon size={24} weight="duotone" className="text-acid group-hover:text-blood transition-colors duration-500 mt-1 shrink-0" />
                  <div>
                    <p className="font-display font-black text-lg md:text-xl uppercase tracking-tighter leading-none">
                      {m.title}
                    </p>
                    <p className="mt-2 font-mono text-xs text-fog group-hover:text-ash transition-colors duration-500">
                      {m.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { cn } from "@/lib/utils";

const ZONES = [
  {
    id: "court-01",
    label: "Court 01",
    detail: "Hardwood · 28 × 15m · Marquee fixtures",
    polygon: "20,28 50,28 50,52 20,52",
    color: "fill-acid",
  },
  {
    id: "court-02",
    label: "Court 02",
    detail: "Hardwood · 28 × 15m · Futsal-convertible",
    polygon: "52,28 80,28 80,52 52,52",
    color: "fill-blood",
  },
  {
    id: "court-03",
    label: "Badminton Bays",
    detail: "Bays 03–06 · BWF spec · Sprung floor",
    polygon: "20,54 50,54 50,72 20,72",
    color: "fill-acid",
  },
  {
    id: "ring",
    label: "Combat Bay",
    detail: "Olympic ring + MMA cage",
    polygon: "52,54 80,54 80,72 52,72",
    color: "fill-blood",
  },
  {
    id: "concourse",
    label: "Concourse Mile",
    detail: "F&B · merch · 14 vendor pads",
    polygon: "12,18 88,18 88,26 12,26",
    color: "fill-ink/20",
  },
  {
    id: "suites",
    label: "Hospitality Suites",
    detail: "12 boxes · 8 to 24 seats each",
    polygon: "12,74 88,74 88,82 12,82",
    color: "fill-ink/20",
  },
  {
    id: "loading",
    label: "Loading & Production",
    detail: "Bays 01–04 · 14m clearance",
    polygon: "82,28 96,28 96,72 82,72",
    color: "fill-paper",
  },
  {
    id: "cricket",
    label: "Cricket Net Bays",
    detail: "Bays N1–N6 · indoor turf",
    polygon: "4,28 18,28 18,72 4,72",
    color: "fill-paper",
  },
];

export function VenueFloorPlan() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Floor plan"
            number="02"
            title={
              <>
                The whole arena,<br />
                <span className="text-stroke">flat on a page.</span>
              </>
            }
            caption="Hover any zone to see what runs there. The floor reconfigures four times a day — what's painted as Court 01 tonight could be a futsal pitch by morning."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-[1.7fr_1fr] gap-4">
          {/* Floor plan SVG */}
          <div className="relative border-2 border-ink bg-paper p-4 md:p-6">
            <div className="grid-bg-dense absolute inset-0 opacity-30 pointer-events-none" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
              className="w-full aspect-[4/3] relative"
            >
              {/* Outer boundary */}
              <rect x="2" y="14" width="96" height="74" fill="none" stroke="currentColor" strokeWidth="0.6" />

              {/* Center circle */}
              <circle cx="50" cy="50" r="3" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.4" />
              <circle cx="50" cy="50" r="0.5" fill="currentColor" opacity="0.6" />

              {/* Compass */}
              <g transform="translate(8, 8)">
                <text x="0" y="0" fontFamily="JetBrains Mono" fontSize="2.2" fill="currentColor" opacity="0.6">
                  N ↑
                </text>
              </g>

              {/* Scale */}
              <g transform="translate(75, 92)">
                <line x1="0" y1="0" x2="20" y2="0" stroke="currentColor" strokeWidth="0.4" />
                <line x1="0" y1="-1" x2="0" y2="1" stroke="currentColor" strokeWidth="0.4" />
                <line x1="20" y1="-1" x2="20" y2="1" stroke="currentColor" strokeWidth="0.4" />
                <text x="22" y="1" fontFamily="JetBrains Mono" fontSize="2" fill="currentColor" opacity="0.6">
                  20m
                </text>
              </g>

              {/* Zones */}
              {ZONES.map((z) => (
                <g
                  key={z.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setActive(z.id)}
                  onMouseLeave={() => setActive(null)}
                  onClick={() => setActive(active === z.id ? null : z.id)}
                >
                  <polygon
                    points={z.polygon}
                    className={cn(
                      "transition-all duration-500 stroke-ink",
                      active === z.id ? "fill-ink" : z.color
                    )}
                    strokeWidth="0.4"
                    opacity={active && active !== z.id ? 0.4 : 1}
                  />
                  {/* Label */}
                  <text
                    x={parseFloat(z.polygon.split(" ")[0].split(",")[0]) + 1.5}
                    y={parseFloat(z.polygon.split(" ")[0].split(",")[1]) + 4}
                    fontFamily="JetBrains Mono"
                    fontSize="1.6"
                    className={cn(
                      "uppercase tracking-widest pointer-events-none transition-colors duration-300",
                      active === z.id ? "fill-acid" : "fill-ink"
                    )}
                    fontWeight="700"
                  >
                    {z.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="mt-4 flex items-center justify-between gap-3 pt-4 border-t border-ink/15">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                Plan rev 04 · 03 Apr 2026
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                Click any zone for spec
              </p>
            </div>
          </div>

          {/* Zone detail */}
          <div className="border-2 border-ink bg-ink text-bone p-6 md:p-8 flex flex-col">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-3">
              {active ? "Zone selected" : "↑ Hover a zone"}
            </p>
            <motion.div
              key={active ?? "default"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex-1"
            >
              {active ? (
                <>
                  <h3 className="font-display font-black text-3xl md:text-4xl uppercase leading-tight tracking-tighter">
                    {ZONES.find((z) => z.id === active)?.label}
                  </h3>
                  <p className="mt-3 font-sans text-sm text-fog leading-relaxed">
                    {ZONES.find((z) => z.id === active)?.detail}
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-display font-black text-3xl md:text-4xl uppercase leading-tight tracking-tighter">
                    The whole layout in 8 zones.
                  </h3>
                  <p className="mt-3 font-sans text-sm text-fog leading-relaxed">
                    Two main courts, badminton bays, a combat bay, two utility
                    edges, and the concourse mile that runs the perimeter. Hover
                    any of them for the live spec.
                  </p>
                </>
              )}
            </motion.div>

            <ul className="mt-8 grid grid-cols-2 gap-3 pt-6 border-t border-bone/15 text-bone/80">
              {[
                ["Floor area", "84,200 sqft"],
                ["Max ceiling", "23.5m"],
                ["Power redundancy", "N+2"],
                ["Loading bays", "4"],
                ["Hospitality boxes", "12"],
                ["Total seats", "12,400"],
              ].map(([l, v]) => (
                <li key={l}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">{l}</p>
                  <p className="mt-0.5 font-display font-bold text-lg">{v}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

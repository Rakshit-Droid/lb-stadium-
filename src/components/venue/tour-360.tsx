"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowsOut, CaretLeft, CaretRight, Cube, Play } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img, cn } from "@/lib/utils";

const VANTAGES = [
  {
    id: "courtside",
    label: "Courtside",
    sub: "Row 1 · 4m from baseline",
    img: "lbs-360-courtside",
    coords: "12.978 N · 77.638 E",
  },
  {
    id: "lower-bowl",
    label: "Lower Bowl",
    sub: "Sec 112 · Row 14",
    img: "lbs-360-lower",
    coords: "Sec 112",
  },
  {
    id: "upper-bowl",
    label: "Upper Bowl",
    sub: "Sec 308 · Row 28",
    img: "lbs-360-upper",
    coords: "Sec 308",
  },
  {
    id: "suites",
    label: "Suite Level",
    sub: "Glass front · Suite K",
    img: "lbs-360-suite",
    coords: "Suite K",
  },
  {
    id: "concourse",
    label: "Concourse",
    sub: "Gate 03 · F&B mile",
    img: "lbs-360-concourse",
    coords: "Gate 03",
  },
  {
    id: "loading",
    label: "Loading Dock",
    sub: "Bay 02 · 14m clearance",
    img: "lbs-360-loading",
    coords: "Bay 02",
  },
];

export function VenueTour360() {
  const [active, setActive] = useState(0);
  const [dragX, setDragX] = useState(0);
  const startX = useRef<number | null>(null);

  const next = () => setActive((p) => (p + 1) % VANTAGES.length);
  const prev = () => setActive((p) => (p - 1 + VANTAGES.length) % VANTAGES.length);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-paper border-y-2 border-ink">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <SectionHeading
            eyebrow="360° walk-through"
            number="01"
            title={
              <>
                Six vantages.<br />
                <span className="italic font-medium text-blood">Drag to look around.</span>
              </>
            }
            caption="Each frame is a stitched 360 we re-shoot every quarter. Drag the image left and right to pan the room. Tap any chip to jump."
          />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-[2fr_1fr] gap-4">
          {/* Viewer */}
          <div className="relative">
            <div
              className="relative aspect-[16/10] border-2 border-ink overflow-hidden bg-ink select-none cursor-grab active:cursor-grabbing"
              onMouseDown={(e) => (startX.current = e.clientX)}
              onMouseMove={(e) => {
                if (startX.current === null) return;
                setDragX(((e.clientX - startX.current) / window.innerWidth) * 100);
              }}
              onMouseUp={() => {
                startX.current = null;
                if (dragX > 30) prev();
                else if (dragX < -30) next();
                setDragX(0);
              }}
              onMouseLeave={() => {
                if (startX.current !== null) {
                  startX.current = null;
                  setDragX(0);
                }
              }}
              onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
              onTouchMove={(e) => {
                if (startX.current === null) return;
                setDragX(((e.touches[0].clientX - startX.current) / window.innerWidth) * 100);
              }}
              onTouchEnd={() => {
                startX.current = null;
                if (dragX > 30) prev();
                else if (dragX < -30) next();
                setDragX(0);
              }}
            >
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={VANTAGES[active].id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1, x: dragX }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={img(VANTAGES[active].img, 1600, 1000)}
                    alt={`360° view from ${VANTAGES[active].label}`}
                    fill
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className="object-cover saturate-[0.7] contrast-110"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Drag hint */}
              <div className="absolute inset-0 flex items-center justify-between px-4 md:px-8 pointer-events-none">
                <CaretLeft size={32} weight="bold" className="text-bone/40" />
                <div className="bg-ink/70 backdrop-blur-md border border-bone/30 px-3 py-1.5 flex items-center gap-2 pointer-events-auto">
                  <Cube size={14} weight="bold" className="text-acid" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone">
                    360° · drag to pan
                  </span>
                </div>
                <CaretRight size={32} weight="bold" className="text-bone/40" />
              </div>

              {/* Bottom HUD */}
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-bone">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                    Vantage 0{active + 1} / 06
                  </p>
                  <p className="mt-1 font-display font-black text-2xl md:text-3xl uppercase leading-none tracking-tight">
                    {VANTAGES[active].label}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                    {VANTAGES[active].sub} · {VANTAGES[active].coords}
                  </p>
                </div>
                <button className="hidden md:flex h-12 w-12 bg-acid border-2 border-ink items-center justify-center hover:bg-bone transition-colors duration-300">
                  <ArrowsOut size={16} weight="bold" className="text-ink" />
                </button>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-3 mt-3">
              <button
                onClick={prev}
                className="group h-11 w-11 border-2 border-ink hover:bg-ink hover:text-bone transition-colors duration-300 flex items-center justify-center"
                aria-label="Previous vantage"
              >
                <CaretLeft size={16} weight="bold" />
              </button>
              <div className="flex-1 grid grid-cols-6 gap-1">
                {VANTAGES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={cn(
                      "h-1 transition-colors duration-300",
                      i === active ? "bg-blood" : "bg-ink/15 hover:bg-ink/40"
                    )}
                    aria-label={`Jump to vantage ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="group h-11 w-11 border-2 border-ink hover:bg-ink hover:text-bone transition-colors duration-300 flex items-center justify-center"
                aria-label="Next vantage"
              >
                <CaretRight size={16} weight="bold" />
              </button>
            </div>
          </div>

          {/* Vantage list */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {VANTAGES.map((v, i) => (
              <button
                key={v.id}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative text-left p-4 border-2 transition-all duration-300",
                  i === active
                    ? "bg-ink text-bone border-ink"
                    : "bg-bone text-ink border-ink/15 hover:border-ink"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <p
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-[0.2em]",
                      i === active ? "text-acid" : "text-ash"
                    )}
                  >
                    Vantage 0{i + 1}
                  </p>
                  {i === active && (
                    <span className="flex items-center gap-1 text-acid">
                      <Play weight="fill" size={9} />
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
                        Live
                      </span>
                    </span>
                  )}
                </div>
                <p className="font-display font-black text-lg md:text-xl uppercase leading-none tracking-tight">
                  {v.label}
                </p>
                <p
                  className={cn(
                    "mt-1 font-mono text-[10px] uppercase tracking-[0.18em]",
                    i === active ? "text-fog" : "text-ash"
                  )}
                >
                  {v.sub}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

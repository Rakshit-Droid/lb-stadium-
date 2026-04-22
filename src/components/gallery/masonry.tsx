"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MagnifyingGlassPlus } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img, cn } from "@/lib/utils";

const TAGS = ["All", "Action", "Coaching", "Behind the scenes", "Brand nights", "The room"];

const FRAMES = [
  { id: 1, h: "tall", tag: "Action", title: "Q4 buzzer · Metro Final" },
  { id: 2, h: "wide", tag: "Coaching", title: "Junior badminton 06:00" },
  { id: 3, h: "square", tag: "Action", title: "Bay 02 robot drill" },
  { id: 4, h: "tall", tag: "Brand nights", title: "Adidas D.O.N. drop" },
  { id: 5, h: "square", tag: "The room", title: "Empty bowl · 04:47" },
  { id: 6, h: "wide", tag: "Behind the scenes", title: "Floor reset crew" },
  { id: 7, h: "tall", tag: "Action", title: "Vipers entrance tunnel" },
  { id: 8, h: "square", tag: "Brand nights", title: "Royal Enfield runway" },
  { id: 9, h: "wide", tag: "Coaching", title: "Coach Faraan · pad work" },
  { id: 10, h: "tall", tag: "The room", title: "Concourse mile · half-time" },
  { id: 11, h: "square", tag: "Behind the scenes", title: "Production rig haul" },
  { id: 12, h: "wide", tag: "Action", title: "Karnataka State Squash · ladder match" },
  { id: 13, h: "tall", tag: "Coaching", title: "Volleyball school squad" },
  { id: 14, h: "square", tag: "The room", title: "Loading bay 02 · 14m clearance" },
  { id: 15, h: "wide", tag: "Brand nights", title: "Lollapalooza Indoor Stage 03" },
  { id: 16, h: "tall", tag: "Action", title: "Cricket nets · ProBatter live" },
  { id: 17, h: "square", tag: "Behind the scenes", title: "Suite host pre-shift" },
  { id: 18, h: "wide", tag: "The room", title: "Reset paint · Court 02 → futsal" },
];

const heightClass: Record<string, string> = {
  tall: "row-span-2 aspect-[3/4]",
  wide: "row-span-1 aspect-[16/10]",
  square: "row-span-1 aspect-square",
};

export function GalleryMasonry() {
  const [tag, setTag] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = tag === "All" ? FRAMES : FRAMES.filter((f) => f.tag === tag);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 md:mb-14">
            <SectionHeading
              eyebrow="Photo archive · 18 of 84"
              number="02"
              title={
                <>
                  Filter by mood.<br />
                  <span className="text-stroke">Tap to enlarge.</span>
                </>
              }
            />
          </div>
        </ScrollReveal>

        <div className="flex flex-wrap gap-2 mb-8">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={cn(
                "px-3 py-1.5 border text-xs font-mono uppercase tracking-wider transition-colors duration-300 active:scale-95",
                tag === t
                  ? "bg-ink text-bone border-ink"
                  : "border-ink/20 text-ink hover:border-ink hover:bg-paper"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3"
        >
          <AnimatePresence>
            {filtered.map((f) => (
              <motion.button
                key={f.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setLightbox(f.id)}
                className={cn(
                  "group relative border-2 border-ink overflow-hidden bg-ink",
                  heightClass[f.h]
                )}
              >
                <Image
                  src={img(`lbs-gallery-${f.id}`, 800, 1100)}
                  alt={f.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover saturate-[0.6] contrast-110 transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/10 transition-colors duration-500" />
                <div className="absolute top-2 right-2 h-8 w-8 bg-bone border border-ink opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-90 transition-all duration-500 flex items-center justify-center">
                  <MagnifyingGlassPlus size={12} weight="bold" className="text-ink" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-ink to-transparent translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-acid">
                    {f.tag}
                  </p>
                  <p className="mt-0.5 font-display font-bold text-sm uppercase leading-tight text-bone">
                    {f.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(null);
              }}
              className="absolute top-4 right-4 md:top-8 md:right-8 h-12 w-12 border-2 border-bone text-bone hover:bg-acid hover:text-ink hover:border-acid transition-colors duration-300 flex items-center justify-center z-10"
              aria-label="Close lightbox"
            >
              <X size={18} weight="bold" />
            </button>
            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-full aspect-[3/4] md:aspect-[16/10] border-2 border-bone"
            >
              <Image
                src={img(`lbs-gallery-${lightbox}`, 1800, 1200)}
                alt={FRAMES.find((f) => f.id === lightbox)?.title || ""}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 text-bone">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                  Frame {String(lightbox).padStart(2, "0")} · {FRAMES.find((f) => f.id === lightbox)?.tag}
                </p>
                <h3 className="mt-1 font-display font-black text-2xl md:text-4xl uppercase tracking-tighter leading-none">
                  {FRAMES.find((f) => f.id === lightbox)?.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

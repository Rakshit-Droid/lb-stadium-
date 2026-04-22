"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const HERO_FRAMES = [
  { id: "f1", title: "Metro Cup Final · 17 May 2025", img: "lbs-frame-final", caption: "Buzzer-beater from the half-court line. Vipers held it 84—82." },
  { id: "f2", title: "First sold-out · 12 Jul 2014", img: "lbs-frame-1stsoldout", caption: "Three months after opening. Boxing card. We hadn't even painted the loading bay yet." },
  { id: "f3", title: "Junior badminton · 06 Mar 2026", img: "lbs-frame-jrbad", caption: "The 06:00 cohort. Sprung floor still cold. They love it." },
  { id: "f4", title: "Royal Enfield launch · 14 Aug 2024", img: "lbs-frame-bullet", caption: "Court 01 reborn as a 60m runway in eight hours flat." },
  { id: "f5", title: "Coach Faraan · pad work · 22 Jan 2026", img: "lbs-frame-coach", caption: "Sixteen years a working pro. Forty-seven fighters out of this gym." },
  { id: "f6", title: "Concourse mile · half-time · 02 May 2025", img: "lbs-frame-concourse", caption: "The fourteen-vendor mile that wraps the bowl." },
];

export function GalleryHorizontal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-58%"]);

  return (
    <section ref={ref} className="relative py-20 md:py-28 overflow-hidden bg-paper border-y-2 border-ink">
      <div className="px-4 md:px-8 lg:px-12 max-w-[1400px] mx-auto mb-12">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Featured frames · 6 of 84"
            number="01"
            title={
              <>
                The six<br />
                <span className="italic font-medium text-blood">most-printed.</span>
              </>
            }
            caption="The frames the press team requests on loop. Scroll to pan the row — every image opens to the full uncropped version."
          />
        </ScrollReveal>
      </div>

      <motion.div style={{ x }} className="flex gap-3 md:gap-4 will-change-transform">
        {HERO_FRAMES.map((f) => (
          <div
            key={f.id}
            className="shrink-0 w-[80vw] md:w-[60vw] lg:w-[45vw] aspect-[16/10] border-2 border-ink overflow-hidden bg-ink relative group"
          >
            <Image
              src={img(f.img, 1600, 1000)}
              alt={f.title}
              fill
              sizes="(min-width: 1024px) 45vw, 80vw"
              className="object-cover saturate-[0.6] contrast-110 transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
            <div className="absolute top-3 left-3 right-3 flex items-start justify-between text-bone">
              <span className="bg-acid border-2 border-ink px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
                {f.id.toUpperCase()} / Featured
              </span>
            </div>
            <div className="absolute bottom-4 inset-x-4 text-bone">
              <h3 className="font-display font-black text-2xl md:text-3xl uppercase leading-tight tracking-tighter">
                {f.title}
              </h3>
              <p className="mt-2 max-w-md font-sans text-sm text-fog leading-relaxed">
                {f.caption}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      <div className="px-4 md:px-8 lg:px-12 max-w-[1400px] mx-auto mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
        <span className="h-px flex-1 bg-ink/15" />
        <span>Scroll page to pan row →</span>
        <span className="h-px flex-1 bg-ink/15" />
      </div>
    </section>
  );
}

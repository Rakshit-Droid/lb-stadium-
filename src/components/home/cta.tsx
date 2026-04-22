"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ButtonPrimary } from "@/components/primitives";
import { img } from "@/lib/utils";

export function CTAClose() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section
      ref={ref}
      className="relative h-[100dvh] min-h-[640px] flex items-end px-4 md:px-8 lg:px-12 py-12 md:py-16 overflow-hidden bg-ink text-bone"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={img("lbs-cta-floor", 1800, 1200)}
          alt="LB Stadium overview from the upper bowl"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover saturate-[0.5] contrast-110"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid mb-4 md:mb-6">
              [09] · The doors are open
            </p>
            <h2 className="font-display font-black uppercase tracking-tighter leading-[0.83] text-balance">
              <span className="block text-[clamp(3rem,11vw,10rem)]">Pick your night.</span>
              <span className="block text-[clamp(3rem,11vw,10rem)]">
                <span className="text-stroke text-bone">Show up.</span>{" "}
                <span className="italic font-medium text-acid">Don't sit down.</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <ButtonPrimary href="/tickets" variant="acid" className="w-full justify-between">
              Buy tickets
            </ButtonPrimary>
            <ButtonPrimary href="/sports" variant="ghost" className="w-full justify-between border-bone text-bone hover:bg-bone hover:text-ink">
              Try free coaching
            </ButtonPrimary>
            <ButtonPrimary href="/hospitality" variant="ghost" className="w-full justify-between border-bone text-bone hover:bg-bone hover:text-ink">
              Hire the venue
            </ButtonPrimary>
          </div>
        </div>
      </div>
    </section>
  );
}

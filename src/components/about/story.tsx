"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal, Eyebrow } from "@/components/primitives";
import { img } from "@/lib/utils";

export function AboutStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={ref} className="relative px-4 md:px-8 lg:px-12 py-20 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 lg:pt-12">
          <ScrollReveal>
            <Eyebrow number="01">The honest history</Eyebrow>
          </ScrollReveal>
          <ScrollReveal delay={0.05}>
            <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
              Two siblings,<br />
              one rented warehouse,<br />
              <span className="italic font-medium text-blood">a single hardwood court.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="mt-10 space-y-6 max-w-2xl text-base leading-relaxed text-ink/80">
              <p>
                We are <span className="font-display font-bold">Lakshmi and Bharath Iyer</span> — siblings, neither of us professional athletes,
                both stubborn about the fact that Bengaluru kept building shopping
                arcades on plots we wished were courts. So in 2013 we leased a 14,000
                sqft warehouse in what is now the Indira Industrial Layout for{" "}
                <span className="font-mono">₹6.4 lakh / month</span>, took a family loan of <span className="font-mono">₹4.7 Cr</span>, and
                opened LB Stadium on the back of <em className="not-italic font-display font-bold">one</em> hardwood basketball court.
              </p>
              <p>
                For four months it lost money. The first sold-out night was a boxing
                card on 12 July 2014 — Faraan Iqbal's first promotion, who today runs
                our combat coaching arm. The crowd left through the same door they
                came in because we had not yet painted the loading bay.
              </p>
              <p>
                Twelve years later there are <span className="font-display font-bold">eleven sports cycling daily</span>, a 12,400-seat
                bowl, twelve hospitality boxes, sixty-eight coaches, and a calendar
                that is somehow always overbooked. We still think of ourselves as
                running a single court that just happens to reconfigure four times a
                day.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3 md:gap-4">
          <motion.div style={{ y: y1 }} className="relative aspect-[3/4] border-2 border-ink overflow-hidden">
            <Image
              src={img("lbs-about-1", 600, 800)}
              alt="LB Stadium opening day, May 2014"
              fill
              sizes="25vw"
              className="object-cover saturate-[0.55] contrast-110"
            />
            <div className="absolute inset-0 bg-ink/15" />
            <div className="absolute bottom-3 left-3 right-3 text-bone">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                ✦ Opening day
              </p>
              <p className="mt-1 font-display font-bold text-base uppercase">
                10 May 2014
              </p>
            </div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="relative aspect-[3/4] border-2 border-ink overflow-hidden lg:mt-12">
            <Image
              src={img("lbs-about-2", 600, 800)}
              alt="LB Stadium today"
              fill
              sizes="25vw"
              className="object-cover saturate-[0.6] contrast-110"
            />
            <div className="absolute inset-0 bg-ink/15" />
            <div className="absolute bottom-3 left-3 right-3 text-bone">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                ※ Today
              </p>
              <p className="mt-1 font-display font-bold text-base uppercase">
                Same court · 12,400 seats
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

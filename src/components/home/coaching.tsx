"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Trophy, Users, Star } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading, ButtonPrimary } from "@/components/primitives";
import { img } from "@/lib/utils";

const PROGRAMS = [
  {
    code: "JR",
    title: "Junior Pathway · 6—14 yrs",
    spots: "Twice weekly · 12 in cohort",
    fee: "₹2,840/mo",
    duration: "16 week intake",
    coach: "Coach Smriti Kaul",
    img: "lbs-coach-junior",
    enrolled: 247,
    rating: 4.9,
  },
  {
    code: "ATH",
    title: "Athlete Conditioning",
    spots: "Strength + sport science",
    fee: "₹6,200/mo",
    duration: "Open enrolment",
    coach: "Coach Faraan Iqbal",
    img: "lbs-coach-athlete",
    enrolled: 84,
    rating: 4.9,
  },
  {
    code: "PRO",
    title: "Pro / Semi-Pro Pathway",
    spots: "By selection · 6 athletes",
    fee: "Sponsored",
    duration: "12 month residency",
    coach: "Coach Aakash Menon",
    img: "lbs-coach-pro",
    enrolled: 24,
    rating: 5.0,
  },
];

export function Coaching() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-24 md:py-32 bg-ink text-bone overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 md:mb-20">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">[04]</span>
                <span className="h-px w-6 bg-bone" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone">
                  Coaching academy
                </span>
              </div>
              <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
                Get coached by people who{" "}
                <span className="text-acid italic font-medium">made a living</span>{" "}
                doing this.
              </h2>
              <p className="mt-6 max-w-2xl text-base md:text-lg text-fog leading-relaxed">
                Sixty-eight coaches across eleven sports. Every program runs in
                cohorts under twelve. Trial sessions are free for first-timers and
                unlimited for the first thirty days.
              </p>
            </div>
            <ButtonPrimary href="/sports" variant="acid">
              Book a free trial
            </ButtonPrimary>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-3 md:gap-4">
          {PROGRAMS.map((p, i) => (
            <motion.div
              key={p.code}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href="/sports"
                className="group relative block border-2 border-bone overflow-hidden bg-ink hover:bg-bone hover:text-ink transition-colors duration-700"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={img(p.img, 800, 600)}
                    alt={p.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover saturate-[0.6] contrast-110 transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent group-hover:from-bone group-hover:via-bone/30 transition-all duration-700" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-acid border-2 border-ink px-2 py-1 font-display font-black text-xs uppercase tracking-wider text-ink">
                      {p.code}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-bone/10 backdrop-blur-md border border-bone/20 px-2 py-1 group-hover:bg-ink/10 group-hover:border-ink/20 transition-colors duration-700">
                    <Star size={11} weight="fill" className="text-acid" />
                    <span className="font-mono text-[10px] tabular-nums text-bone group-hover:text-ink transition-colors duration-700">
                      {p.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <div className="p-5 md:p-6">
                  <h3 className="font-display font-black text-2xl md:text-3xl uppercase leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm text-fog group-hover:text-ash leading-relaxed transition-colors duration-700">
                    {p.spots}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 pt-5 border-t border-bone/15 group-hover:border-ink/15 transition-colors duration-700">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog group-hover:text-ash">
                        Fee
                      </p>
                      <p className="mt-1 font-display font-bold text-base">{p.fee}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog group-hover:text-ash">
                        Cycle
                      </p>
                      <p className="mt-1 font-display font-bold text-base">{p.duration}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-fog group-hover:text-ash transition-colors duration-700">
                      <Users size={11} weight="bold" />
                      {p.enrolled} enrolled
                    </div>
                    <span className="h-9 w-9 border-2 border-bone group-hover:border-ink group-hover:bg-acid flex items-center justify-center transition-all duration-500">
                      <ArrowUpRight size={14} weight="bold" className="text-bone group-hover:text-ink group-hover:rotate-45 transition-all duration-500" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 grid md:grid-cols-3 gap-6 pt-10 border-t border-bone/15">
            {[
              { Icon: Trophy, v: "147", l: "Athletes placed in state teams '23—'25" },
              { Icon: Users, v: "1,840+", l: "Active program enrolments today" },
              { Icon: Star, v: "4.92", l: "Average coach rating across academy" },
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-4">
                <s.Icon size={28} weight="duotone" className="text-acid mt-1" />
                <div>
                  <p className="font-display font-black text-3xl md:text-4xl leading-none">
                    {s.v}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fog max-w-[14rem]">
                    {s.l}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

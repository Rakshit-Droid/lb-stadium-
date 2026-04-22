"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const SPORTS = [
  {
    code: "01",
    name: "Basketball",
    courts: "4 FIBA-spec courts",
    sessions: "147 / week",
    coach: "Coach Aakash Menon",
    desc: "From under-12 fundamentals to NBL-grade scrimmages. Hardwood floors, 24-second shot clocks on every court.",
    img: "lbs-basketball",
    accent: "text-acid",
    span: "lg:col-span-7 lg:row-span-2",
    aspect: "aspect-[16/11]",
    big: true,
  },
  {
    code: "02",
    name: "Futsal",
    courts: "2 indoor pitches",
    sessions: "98 / week",
    coach: "Coach Diego Marreiros",
    desc: "Brazilian-style 5-a-side coaching. Sealed surface that doesn't burn knees.",
    img: "lbs-futsal",
    accent: "text-blood",
    span: "lg:col-span-5 lg:row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    code: "03",
    name: "Badminton",
    courts: "8 BWF courts",
    sessions: "211 / week",
    coach: "Coach Smriti Kaul",
    desc: "Sprung wooden flooring under PU. The fastest indoor pace in the city.",
    img: "lbs-badminton",
    accent: "text-bone bg-ink",
    span: "lg:col-span-5 lg:row-span-1",
    aspect: "aspect-[16/9]",
  },
  {
    code: "04",
    name: "Volleyball",
    courts: "2 international",
    sessions: "62 / week",
    coach: "Coach Yusuf Bin Kareem",
    desc: "Net height regulation 2.43m. Beach-style sand court arriving 2026.",
    img: "lbs-volleyball",
    accent: "text-acid",
    span: "lg:col-span-4",
    aspect: "aspect-square",
  },
  {
    code: "05",
    name: "Table Tennis",
    courts: "12 tables",
    sessions: "184 / week",
    coach: "Coach Lin Wei-Ting",
    desc: "ITTF-approved Stiga Premium tables. Robot training stations on bay 09.",
    img: "lbs-tt",
    accent: "text-blood",
    span: "lg:col-span-4",
    aspect: "aspect-square",
  },
  {
    code: "06",
    name: "Boxing & Combat",
    courts: "Olympic ring + cage",
    sessions: "74 / week",
    coach: "Coach Faraan Iqbal",
    desc: "Padded ring, MMA cage, hanging bag bay with twelve stations.",
    img: "lbs-boxing",
    accent: "text-acid",
    span: "lg:col-span-4",
    aspect: "aspect-square",
  },
];

export function SportsGrid() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-20">
            <SectionHeading
              eyebrow="Floor map"
              number="02"
              title={
                <>
                  Eleven sports.<br />
                  <span className="text-stroke">One arena.</span>
                </>
              }
              caption="The floor reconfigures four times a day. Pick a discipline, see the next open coaching slot, or block the entire venue for a weekend tournament."
            />
            <Link
              href="/sports"
              className="group inline-flex items-center gap-3 self-start lg:self-end font-mono text-xs uppercase tracking-[0.18em] border-b border-ink pb-1 hover:gap-5 transition-all duration-500"
            >
              All eleven sports
              <ArrowUpRight size={14} weight="bold" className="group-hover:rotate-45 transition-transform duration-500" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 md:gap-4">
          {SPORTS.map((s, i) => (
            <SportCard key={s.code} sport={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SportCard({
  sport,
  index,
}: {
  sport: (typeof SPORTS)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={sport.span}
    >
      <Link
        href="/sports"
        className="group relative block h-full border-2 border-ink overflow-hidden bg-ink"
      >
        <div className={`relative ${sport.aspect} overflow-hidden`}>
          <Image
            src={img(sport.img, 1000, 700)}
            alt={`${sport.name} at LB Stadium`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover saturate-[0.6] contrast-110 transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="absolute inset-0 bg-acid/0 group-hover:bg-acid/15 transition-colors duration-500 mix-blend-multiply" />

          <div className="absolute top-3 left-3 right-3 flex items-start justify-between text-bone">
            <div>
              <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${sport.accent.includes('bg-') ? 'px-1.5 py-0.5' : ''} ${sport.accent}`}>
                [{sport.code}] · {sport.courts}
              </p>
            </div>
            <span className="h-9 w-9 border border-bone/30 group-hover:border-acid group-hover:bg-acid flex items-center justify-center transition-colors duration-500">
              <ArrowUpRight size={14} weight="bold" className="text-bone group-hover:text-ink transition-colors duration-500 group-hover:rotate-45 transition-transform" />
            </span>
          </div>

          <div className="absolute bottom-0 inset-x-0 p-4 md:p-5 text-bone">
            <h3 className={`font-display font-black uppercase tracking-tighter leading-none ${sport.big ? 'text-5xl md:text-7xl' : 'text-3xl md:text-4xl'}`}>
              {sport.name}
            </h3>
            {sport.big && (
              <p className="mt-3 max-w-md text-sm text-fog leading-relaxed">
                {sport.desc}
              </p>
            )}
          </div>
        </div>
        <div className="px-4 md:px-5 py-3 bg-ink text-bone flex items-center justify-between border-t border-bone/10">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
            {sport.coach}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
            {sport.sessions}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

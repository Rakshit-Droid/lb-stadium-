"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Ticket } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { img } from "@/lib/utils";

const EVENTS = [
  {
    date: "27",
    month: "Apr",
    day: "Sat",
    time: "19:30 IST",
    title: "Metro Cup Semifinal · Vipers vs Steel Wolves",
    sport: "Basketball",
    court: "Court 01",
    price: "₹240—1,840",
    sold: 87,
    img: "lbs-evt-basket",
    tag: "Marquee",
  },
  {
    date: "29",
    month: "Apr",
    day: "Mon",
    time: "18:00 IST",
    title: "Karnataka State Badminton League · Round of 16",
    sport: "Badminton",
    court: "Courts 03–06",
    price: "₹160—620",
    sold: 64,
    img: "lbs-evt-bad",
    tag: "League",
  },
  {
    date: "02",
    month: "May",
    day: "Thu",
    time: "20:15 IST",
    title: "Friday Night Futsal · Open Championship Final",
    sport: "Futsal",
    court: "Court 02",
    price: "₹320—980",
    sold: 41,
    img: "lbs-evt-futsal",
    tag: "Final",
  },
  {
    date: "04",
    month: "May",
    day: "Sun",
    time: "10:00 IST",
    title: "South India Pro Boxing Card · 7 bouts",
    sport: "Boxing",
    court: "Olympic Ring",
    price: "₹520—2,400",
    sold: 73,
    img: "lbs-evt-box",
    tag: "Premium",
  },
  {
    date: "11",
    month: "May",
    day: "Sun",
    time: "16:00 IST",
    title: "Junior Volleyball Inter-School · Day Pass",
    sport: "Volleyball",
    court: "Court 04",
    price: "₹120—340",
    sold: 22,
    img: "lbs-evt-vol",
    tag: "Open",
  },
];

export function UpcomingEvents() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-24 md:py-32 bg-paper border-y-2 border-ink">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-20">
            <SectionHeading
              eyebrow="Schedule · Apr → May 2026"
              number="01"
              title={
                <>
                  What's
                  <br />
                  <span className="italic font-medium text-blood">on the floor</span>
                  <br />this week.
                </>
              }
              caption="Five featured fixtures this fortnight. Full calendar runs 247 events deep — filter by sport, time of day, or open coaching trial slots."
            />
            <Link
              href="/events"
              className="group inline-flex items-center gap-3 self-start lg:self-end font-mono text-xs uppercase tracking-[0.18em] border-b border-ink pb-1 hover:gap-5 transition-all duration-500"
            >
              Full calendar · 247 fixtures
              <ArrowUpRight size={14} weight="bold" className="group-hover:rotate-45 transition-transform duration-500" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="border-t-2 border-ink">
          {EVENTS.map((evt, i) => (
            <EventRow key={i} evt={evt} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EventRow({ evt, index }: { evt: (typeof EVENTS)[number]; index: number }) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href="/tickets"
        className="group relative grid grid-cols-12 gap-3 md:gap-6 items-center py-5 md:py-6 border-b-2 border-ink overflow-hidden"
      >
        {/* Hover slide-in fill */}
        <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] -z-0" />

        <div className="col-span-3 md:col-span-2 flex items-baseline gap-2 md:gap-3 relative">
          <span className="font-display font-black text-4xl md:text-6xl leading-none tabular-nums group-hover:text-acid transition-colors duration-500">
            {evt.date}
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-sm md:text-base uppercase group-hover:text-bone transition-colors duration-500">
              {evt.month}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-500 mt-1">
              {evt.day}
            </span>
          </div>
        </div>

        <div className="col-span-9 md:col-span-6 relative">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-acid border border-ink text-[9px] font-display font-bold uppercase tracking-widest text-ink">
              {evt.tag}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-500">
              {evt.sport} · {evt.court}
            </span>
          </div>
          <h3 className="font-display font-bold text-lg md:text-2xl uppercase leading-tight tracking-tight group-hover:text-bone transition-colors duration-500 max-w-2xl">
            {evt.title}
          </h3>
        </div>

        <div className="hidden md:block col-span-2 relative">
          <div className="flex items-center gap-1.5 font-mono text-xs text-ash group-hover:text-fog transition-colors duration-500">
            <Clock size={12} weight="bold" />
            {evt.time}
          </div>
          <div className="mt-2 flex items-center gap-1.5 font-mono text-xs text-ink group-hover:text-acid transition-colors duration-500">
            <Ticket size={12} weight="bold" />
            {evt.price}
          </div>
        </div>

        <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-3 relative">
          <div className="hidden md:block w-20">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] mb-1 group-hover:text-fog text-ash transition-colors duration-500">
              <span>{evt.sold}%</span>
              <span>SOLD</span>
            </div>
            <div className="h-1 bg-ink/10 group-hover:bg-bone/20 transition-colors duration-500">
              <div className="h-full bg-blood group-hover:bg-acid transition-colors duration-500" style={{ width: `${evt.sold}%` }} />
            </div>
          </div>
          <span className="h-10 w-10 md:h-12 md:w-12 border-2 border-ink group-hover:border-acid group-hover:bg-acid flex items-center justify-center transition-all duration-500">
            <ArrowUpRight size={14} weight="bold" className="text-ink group-hover:rotate-45 transition-transform duration-500" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

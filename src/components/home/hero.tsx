"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Play, Lightning, MapPin } from "@phosphor-icons/react/dist/ssr";
import { ButtonPrimary } from "@/components/primitives";
import { img } from "@/lib/utils";

const NEXT_EVENT = new Date();
NEXT_EVENT.setDate(NEXT_EVENT.getDate() + 2);
NEXT_EVENT.setHours(19, 30, 0, 0);

export function HomeHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const blurOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] pt-24 md:pt-28 pb-12 px-4 md:px-8 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Top status bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-[1400px] mx-auto"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b-2 border-ink">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 rounded-full bg-blood animate-ping opacity-60" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-blood" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
              Live now · Court 02 · Metro Cup QF — Vipers vs Steel Wolves · 47—42 Q3
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ash">
            <span className="hidden md:inline">12.978° N · 77.638° E</span>
            <span className="hidden md:inline">·</span>
            <ClockTime />
          </div>
        </div>
      </motion.div>

      <div className="relative max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left: Massive type */}
        <motion.div
          style={{ y: titleY }}
          className="lg:col-span-8 lg:pt-4"
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 mb-6 md:mb-8 border border-ink px-3 py-1.5">
              <Lightning size={12} weight="fill" className="text-blood" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                Booking window 27 Apr — 14 Aug · 247 slots open
              </span>
            </div>
          </motion.div>

          <h1 className="font-display font-black uppercase tracking-tighter leading-[0.83] text-balance">
            <SplitWord delay={0.4}>
              <span className="block text-[clamp(3.5rem,12vw,11rem)]">
                Indoor.
              </span>
            </SplitWord>
            <SplitWord delay={0.55}>
              <span className="block text-[clamp(3.5rem,12vw,11rem)]">
                Relentless.
              </span>
            </SplitWord>
            <SplitWord delay={0.7}>
              <span className="block text-[clamp(3.5rem,12vw,11rem)]">
                <span className="text-stroke inline-block">Yours</span>
                <span className="inline-block ml-3 md:ml-6 italic font-medium text-blood">
                  for the night.
                </span>
              </span>
            </SplitWord>
          </h1>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 md:mt-14 grid md:grid-cols-[1fr_auto] gap-8 items-end max-w-3xl"
          >
            <p className="text-base md:text-lg text-ink leading-relaxed text-pretty">
              <span className="font-display font-black uppercase tracking-tight">LB Stadium</span> is a 12,400-seat indoor arena in Bengaluru running tournaments,
              elite coaching, and full-venue hire across <em className="not-italic font-display font-bold">basketball, futsal, badminton,
              volleyball, table tennis</em> and seven more disciplines. Built so the
              floor is never empty.
            </p>

            <div className="flex flex-wrap gap-3">
              <ButtonPrimary href="/tickets" variant="ink">
                Buy Tickets
              </ButtonPrimary>
              <ButtonPrimary href="/venue" variant="ghost">
                Hire the floor
              </ButtonPrimary>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Video reel + countdown */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <motion.div
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[3/4] border-2 border-ink overflow-hidden bg-ink"
          >
            <Image
              src={img("lbstadium-hero-floor", 800, 1100)}
              alt="LB Stadium main court during a sold-out evening fixture"
              fill
              priority
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover saturate-[0.7] contrast-110"
            />
            <motion.div
              style={{ opacity: blurOpacity }}
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"
            />
            <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
              <div className="bg-acid border-2 border-ink px-2 py-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink">
                  Reel 24/04
                </p>
              </div>
              <button className="group h-12 w-12 bg-bone border-2 border-ink hover:bg-acid transition-colors duration-300 flex items-center justify-center">
                <Play weight="fill" size={16} className="text-ink translate-x-[1px]" />
              </button>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-4 text-bone">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                Walk-through · 02:14
              </p>
              <p className="mt-1 font-display font-bold text-lg uppercase leading-tight">
                Inside the loudest 12,400 seats in South India.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="border-2 border-ink p-4 bg-ink text-bone"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                ★ Next tip-off
              </p>
              <span className="font-mono text-[10px] text-fog">#MC2026</span>
            </div>
            <p className="font-display font-black text-2xl leading-none uppercase tracking-tight">
              Metro Cup<br />Semifinal · Court 01
            </p>
            <Countdown to={NEXT_EVENT} />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-4 md:left-8 lg:left-12 flex items-center gap-3"
      >
        <div className="w-10 h-10 border-2 border-ink rounded-full flex items-center justify-center animate-bounce">
          <ArrowDown size={14} weight="bold" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
          Scroll · 9 sections below
        </span>
      </motion.div>

      <div className="absolute bottom-6 right-4 md:right-8 lg:right-12 hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
        <MapPin size={12} weight="bold" />
        Koramangala · Bengaluru
      </div>
    </section>
  );
}

function SplitWord({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span
      initial={{ y: "100%", opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block overflow-hidden"
      style={{ display: "block" }}
    >
      {children}
    </motion.span>
  );
}

function ClockTime() {
  const [time, setTime] = useState<string>("--:--:--");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Kolkata",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="font-mono">{time} IST</span>;
}

function Countdown({ to }: { to: Date }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, to.getTime() - Date.now());
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);

  return (
    <div className="mt-5 grid grid-cols-4 gap-1">
      {[
        { v: t.d, l: "Days" },
        { v: t.h, l: "Hrs" },
        { v: t.m, l: "Min" },
        { v: t.s, l: "Sec" },
      ].map((u) => (
        <div key={u.l} className="border border-bone/20 py-2 text-center">
          <p className="font-display font-black text-2xl tabular-nums leading-none">
            {String(u.v).padStart(2, "0")}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-fog mt-1">
            {u.l}
          </p>
        </div>
      ))}
    </div>
  );
}

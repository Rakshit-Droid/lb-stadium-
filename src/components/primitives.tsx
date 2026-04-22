"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  number,
}: {
  children: ReactNode;
  className?: string;
  number?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      {number && (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
          [{number}]
        </span>
      )}
      <span className="h-px w-6 bg-ink" />
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink">
        {children}
      </span>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  number,
  title,
  caption,
  align = "left",
}: {
  eyebrow?: string;
  number?: string;
  title: ReactNode;
  caption?: ReactNode;
  align?: "left" | "right";
}) {
  return (
    <div className={cn("max-w-4xl", align === "right" && "ml-auto text-right")}>
      {eyebrow && <Eyebrow number={number}>{eyebrow}</Eyebrow>}
      <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-balance">
        {title}
      </h2>
      {caption && (
        <p className="mt-6 max-w-2xl text-base md:text-lg text-ash leading-relaxed text-pretty">
          {caption}
        </p>
      )}
    </div>
  );
}

export function ButtonPrimary({
  href,
  children,
  variant = "ink",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "ink" | "acid" | "ghost";
  className?: string;
}) {
  const styles =
    variant === "ink"
      ? "bg-ink text-bone hover:bg-blood"
      : variant === "acid"
      ? "bg-acid text-ink hover:bg-ink hover:text-acid"
      : "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-bone";

  const iconStyles =
    variant === "ink"
      ? "bg-acid border-ink text-ink"
      : variant === "acid"
      ? "bg-ink border-ink text-acid"
      : "bg-ink border-ink text-bone";

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 pl-5 pr-1 py-1.5 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98]",
        styles,
        className
      )}
    >
      <span className="font-display font-bold text-xs md:text-sm uppercase tracking-widest">
        {children}
      </span>
      <span
        className={cn(
          "w-8 h-8 border-2 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          iconStyles
        )}
      >
        <ArrowUpRight size={14} weight="bold" />
      </span>
    </Link>
  );
}

export function ScrollReveal({
  children,
  delay = 0,
  className,
  y = 40,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ y, opacity: 0, filter: "blur(8px)" }}
      animate={inView ? { y: 0, opacity: 1, filter: "blur(0px)" } : {}}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Marquee({
  items,
  reverse = false,
  speed = "normal",
  variant = "ink",
}: {
  items: string[];
  reverse?: boolean;
  speed?: "normal" | "slow";
  variant?: "ink" | "acid" | "blood" | "bone";
}) {
  const variantStyles = {
    ink: "bg-ink text-bone",
    acid: "bg-acid text-ink",
    blood: "bg-blood text-bone",
    bone: "bg-bone text-ink border-y-2 border-ink",
  };
  const animClass = reverse
    ? speed === "slow"
      ? "animate-[marquee-reverse_80s_linear_infinite]"
      : "animate-[marquee-reverse_40s_linear_infinite]"
    : speed === "slow"
    ? "animate-[marquee_80s_linear_infinite]"
    : "animate-[marquee_40s_linear_infinite]";

  const dup = [...items, ...items, ...items, ...items];

  return (
    <div className={cn("overflow-hidden py-4 md:py-5", variantStyles[variant])}>
      <div className={cn("flex whitespace-nowrap will-change-transform", animClass)}>
        {dup.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 font-display font-black text-2xl md:text-4xl uppercase tracking-tight"
          >
            {item}
            <span className="text-acid">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function PageHero({
  number,
  eyebrow,
  title,
  caption,
  meta,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  caption?: ReactNode;
  meta?: { label: string; value: string }[];
}) {
  return (
    <section className="relative pt-32 md:pt-40 pb-12 md:pb-20 px-4 md:px-8 lg:px-12 border-b-2 border-ink overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end">
          <div>
            <Eyebrow number={number}>{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.85] text-5xl sm:text-6xl md:text-7xl lg:text-[8.5rem] text-balance">
              {title}
            </h1>
            {caption && (
              <p className="mt-8 max-w-2xl text-base md:text-lg text-ash leading-relaxed text-pretty">
                {caption}
              </p>
            )}
          </div>
          {meta && (
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 lg:gap-x-10 border-l-0 lg:border-l-2 border-ink lg:pl-8 pt-6 lg:pt-0">
              {meta.map((m) => (
                <div key={m.label}>
                  <p className="font-display font-black text-3xl md:text-4xl leading-none">
                    {m.value}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash mt-2">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

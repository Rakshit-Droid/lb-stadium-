"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle,
  Calendar,
  MapPin,
  Wallet,
  Trash,
} from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";
import { cn } from "@/lib/utils";

const FIXTURES = [
  {
    id: "mc-qf",
    label: "Metro Cup QF · Vipers vs Steel Wolves",
    date: "Sat 27 Apr · 19:30",
    sport: "Basketball",
  },
  {
    id: "futsal-final",
    label: "Friday Night Futsal · Final",
    date: "Thu 02 May · 20:15",
    sport: "Futsal",
  },
  {
    id: "boxing-card",
    label: "South India Pro Boxing · 7 bouts",
    date: "Sun 04 May · 10:00",
    sport: "Boxing",
  },
  {
    id: "mc-final",
    label: "Metro Cup Final · Live broadcast",
    date: "Sat 17 May · 20:00",
    sport: "Basketball",
  },
];

type Tier = "floor" | "court" | "lower" | "upper";

const TIERS: Record<Tier, { label: string; price: number; color: string; available: number }> = {
  floor: { label: "Floor / VIP", price: 4800, color: "fill-blood", available: 14 },
  court: { label: "Courtside", price: 2400, color: "fill-acid", available: 142 },
  lower: { label: "Lower Bowl", price: 980, color: "fill-ink", available: 1842 },
  upper: { label: "Upper Bowl", price: 480, color: "fill-fog", available: 2730 },
};

type Section = {
  id: string;
  tier: Tier;
  d: string;
  cx: number;
  cy: number;
};

const SECTIONS: Section[] = [
  // Floor (a tight ring around court)
  { id: "F1", tier: "floor", d: "M40,46 L60,46 L60,52 L40,52 Z", cx: 50, cy: 49 },

  // Courtside
  { id: "C1", tier: "court", d: "M28,44 L40,44 L40,54 L28,54 Z", cx: 34, cy: 49 },
  { id: "C2", tier: "court", d: "M60,44 L72,44 L72,54 L60,54 Z", cx: 66, cy: 49 },
  { id: "C3", tier: "court", d: "M40,38 L60,38 L60,44 L40,44 Z", cx: 50, cy: 41 },
  { id: "C4", tier: "court", d: "M40,54 L60,54 L60,60 L40,60 Z", cx: 50, cy: 57 },

  // Lower bowl
  { id: "L1", tier: "lower", d: "M14,38 L28,38 L28,60 L14,60 Z", cx: 21, cy: 49 },
  { id: "L2", tier: "lower", d: "M72,38 L86,38 L86,60 L72,60 Z", cx: 79, cy: 49 },
  { id: "L3", tier: "lower", d: "M28,28 L72,28 L72,38 L28,38 Z", cx: 50, cy: 33 },
  { id: "L4", tier: "lower", d: "M28,60 L72,60 L72,70 L28,70 Z", cx: 50, cy: 65 },
  { id: "L5", tier: "lower", d: "M14,28 L28,28 L28,38 L14,38 Z", cx: 21, cy: 33 },
  { id: "L6", tier: "lower", d: "M72,28 L86,28 L86,38 L72,38 Z", cx: 79, cy: 33 },
  { id: "L7", tier: "lower", d: "M14,60 L28,60 L28,70 L14,70 Z", cx: 21, cy: 65 },
  { id: "L8", tier: "lower", d: "M72,60 L86,60 L86,70 L72,70 Z", cx: 79, cy: 65 },

  // Upper bowl
  { id: "U1", tier: "upper", d: "M4,18 L96,18 L96,28 L4,28 Z", cx: 50, cy: 23 },
  { id: "U2", tier: "upper", d: "M4,70 L96,70 L96,80 L4,80 Z", cx: 50, cy: 75 },
  { id: "U3", tier: "upper", d: "M4,28 L14,28 L14,70 L4,70 Z", cx: 9, cy: 49 },
  { id: "U4", tier: "upper", d: "M86,28 L96,28 L96,70 L86,70 Z", cx: 91, cy: 49 },
];

type Selection = { sectionId: string; tier: Tier; qty: number };

export function TicketBooking() {
  const [fixture, setFixture] = useState(FIXTURES[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const [selections, setSelections] = useState<Selection[]>([]);

  const totalSeats = selections.reduce((s, x) => s + x.qty, 0);
  const totalPrice = selections.reduce((s, x) => s + x.qty * TIERS[x.tier].price, 0);

  const fixtureData = FIXTURES.find((f) => f.id === fixture)!;

  function addSeat(sec: Section) {
    setSelections((prev) => {
      const existing = prev.find((s) => s.sectionId === sec.id);
      if (existing) {
        return prev.map((s) =>
          s.sectionId === sec.id ? { ...s, qty: Math.min(s.qty + 1, 8) } : s
        );
      }
      return [...prev, { sectionId: sec.id, tier: sec.tier, qty: 1 }];
    });
  }

  function removeSeat(secId: string) {
    setSelections((prev) =>
      prev
        .map((s) => (s.sectionId === secId ? { ...s, qty: s.qty - 1 } : s))
        .filter((s) => s.qty > 0)
    );
  }

  function clearSection(secId: string) {
    setSelections((prev) => prev.filter((s) => s.sectionId !== secId));
  }

  const isSelected = (id: string) => selections.some((s) => s.sectionId === id);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-16 md:py-20 bg-bone">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="mb-8 md:mb-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-3">
              [01] · Pick a fixture
            </p>
            <div className="flex flex-wrap gap-2">
              {FIXTURES.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setFixture(f.id);
                    setSelections([]);
                  }}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-3 border-2 transition-all duration-300",
                    fixture === f.id
                      ? "bg-ink text-bone border-ink"
                      : "bg-bone text-ink border-ink/15 hover:border-ink"
                  )}
                >
                  <Calendar
                    size={14}
                    weight="bold"
                    className={fixture === f.id ? "text-acid" : "text-ash"}
                  />
                  <div className="text-left">
                    <p className="font-display font-bold text-sm uppercase leading-tight tracking-tight">
                      {f.label}
                    </p>
                    <p
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-[0.18em] mt-0.5",
                        fixture === f.id ? "text-fog" : "text-ash"
                      )}
                    >
                      {f.date} · {f.sport}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-3 md:gap-4">
          {/* Seat map */}
          <div className="border-2 border-ink bg-paper p-4 md:p-6 relative">
            <div className="grid-bg-dense absolute inset-0 opacity-30 pointer-events-none" />
            <div className="relative flex items-center justify-between mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                  [02] · Seat map · {fixtureData.label}
                </p>
                <p className="mt-1 font-display font-bold text-base uppercase">
                  Click any section to add a seat
                </p>
              </div>
              {hovered && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="hidden md:block bg-ink text-bone px-3 py-2"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                    Section {hovered}
                  </p>
                  <p className="font-display font-bold text-base">
                    ₹{TIERS[SECTIONS.find((s) => s.id === hovered)!.tier].price.toLocaleString("en-IN")}
                  </p>
                </motion.div>
              )}
            </div>

            <svg
              viewBox="0 0 100 90"
              preserveAspectRatio="xMidYMid meet"
              className="w-full aspect-[10/9] relative"
            >
              {/* Court */}
              <rect x="40" y="46" width="20" height="6" fill="#0a0a0a" stroke="#0a0a0a" strokeWidth="0.4" />
              <line x1="50" y1="46" x2="50" y2="52" stroke="#d4ff00" strokeWidth="0.2" />
              <circle cx="50" cy="49" r="1.4" fill="none" stroke="#d4ff00" strokeWidth="0.2" />
              <text x="50" y="50.3" textAnchor="middle" fontSize="1.5" fontFamily="JetBrains Mono" fill="#d4ff00" fontWeight="700">COURT 01</text>

              {/* Sections */}
              {SECTIONS.map((sec) => {
                const tier = TIERS[sec.tier];
                const selected = isSelected(sec.id);
                return (
                  <g
                    key={sec.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHovered(sec.id)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => addSeat(sec)}
                  >
                    <path
                      d={sec.d}
                      className={cn(
                        "transition-all duration-300 stroke-ink",
                        selected ? "fill-ink" : tier.color,
                        hovered === sec.id && !selected && "opacity-70"
                      )}
                      strokeWidth="0.4"
                    />
                    <text
                      x={sec.cx}
                      y={sec.cy + 1}
                      textAnchor="middle"
                      fontSize={sec.tier === "upper" ? "2" : "2.4"}
                      fontFamily="JetBrains Mono"
                      fontWeight="700"
                      className={cn(
                        "pointer-events-none transition-colors duration-300 uppercase",
                        selected
                          ? "fill-acid"
                          : sec.tier === "lower" || sec.tier === "floor"
                          ? "fill-bone"
                          : "fill-ink"
                      )}
                    >
                      {sec.id}
                    </text>
                  </g>
                );
              })}

              {/* Stage label */}
              <text x="50" y="86" textAnchor="middle" fontSize="2" fontFamily="JetBrains Mono" fill="#0a0a0a" opacity="0.5" fontWeight="700">
                ↑ ENTRANCE GATES 01–04 ↑
              </text>
            </svg>

            {/* Legend */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-ink/15">
              {(Object.entries(TIERS) as [Tier, (typeof TIERS)[Tier]][]).map(([k, t]) => (
                <div key={k} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-4 w-4 border border-ink",
                      k === "floor" && "bg-blood",
                      k === "court" && "bg-acid",
                      k === "lower" && "bg-ink",
                      k === "upper" && "bg-fog"
                    )}
                  />
                  <div className="leading-tight">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                      {t.label}
                    </p>
                    <p className="font-mono text-[10px] text-ash">
                      ₹{t.price.toLocaleString("en-IN")} · {t.available} left
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart */}
          <div className="border-2 border-ink bg-ink text-bone flex flex-col">
            <div className="p-5 md:p-6 border-b border-bone/15 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid">
                  [03] · Your basket
                </p>
                <p className="mt-1 font-display font-black text-2xl uppercase tracking-tighter leading-none">
                  {totalSeats} seat{totalSeats !== 1 && "s"}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">Total</p>
                <p className="mt-1 font-display font-black text-2xl tabular-nums leading-none">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="flex-1 max-h-[420px] overflow-y-auto">
              <AnimatePresence>
                {selections.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 text-center"
                  >
                    <MapPin size={36} weight="duotone" className="mx-auto text-fog mb-3" />
                    <p className="font-display font-bold text-lg uppercase tracking-tight text-bone">
                      Tap a section on the map.
                    </p>
                    <p className="mt-2 font-mono text-xs text-fog leading-relaxed max-w-xs mx-auto">
                      Each click adds one seat. Up to 8 seats per booking, 6+ gets 15% off automatically.
                    </p>
                  </motion.div>
                ) : (
                  selections.map((sel) => (
                    <motion.div
                      key={sel.sectionId}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center justify-between gap-3 px-5 md:px-6 py-3.5 border-b border-bone/10"
                    >
                      <div>
                        <p className="font-display font-bold text-base uppercase">
                          Sec {sel.sectionId} · {TIERS[sel.tier].label}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog mt-0.5">
                          ₹{TIERS[sel.tier].price.toLocaleString("en-IN")} × {sel.qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => removeSeat(sel.sectionId)}
                          className="h-7 w-7 border border-bone/30 hover:bg-blood hover:border-blood font-mono text-sm transition-colors"
                          aria-label="Remove one"
                        >
                          −
                        </button>
                        <span className="font-display font-bold w-6 text-center tabular-nums">
                          {sel.qty}
                        </span>
                        <button
                          onClick={() =>
                            addSeat(SECTIONS.find((s) => s.id === sel.sectionId)!)
                          }
                          className="h-7 w-7 border border-bone/30 hover:bg-acid hover:border-acid hover:text-ink font-mono text-sm transition-colors"
                          aria-label="Add one"
                        >
                          +
                        </button>
                        <button
                          onClick={() => clearSection(sel.sectionId)}
                          className="ml-1 h-7 w-7 hover:bg-blood/30 flex items-center justify-center transition-colors"
                          aria-label="Clear section"
                        >
                          <Trash size={12} weight="bold" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {selections.length > 0 && (
              <div className="p-5 md:p-6 border-t border-bone/15">
                <div className="space-y-1.5 mb-5 font-mono text-xs text-fog">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums">₹{totalPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Convenience fee</span>
                    <span className="tabular-nums">₹{Math.round(totalPrice * 0.025).toLocaleString("en-IN")}</span>
                  </div>
                  {totalSeats >= 6 && (
                    <div className="flex justify-between text-acid">
                      <span>Group of 6+ (−15%)</span>
                      <span className="tabular-nums">−₹{Math.round(totalPrice * 0.15).toLocaleString("en-IN")}</span>
                    </div>
                  )}
                </div>
                <button className="group w-full inline-flex items-center justify-between gap-2 bg-acid text-ink px-4 py-3 hover:bg-bone transition-colors duration-500 active:scale-[0.98]">
                  <span className="font-display font-black text-sm uppercase tracking-widest">
                    Checkout · Wallet delivery
                  </span>
                  <Wallet size={18} weight="bold" />
                </button>
                <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
                  <CheckCircle size={11} weight="fill" className="text-acid" />
                  Tickets land in wallet ≤30s · transferable · refundable to 48h
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

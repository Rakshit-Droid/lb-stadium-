"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Ticket,
  CalendarBlank,
  Funnel,
  GridFour,
  Rows,
} from "@phosphor-icons/react/dist/ssr";
import { EVENTS, SPORT_FILTERS, CAT_FILTERS, type StadiumEvent } from "@/lib/events-data";
import { img, cn } from "@/lib/utils";

type ViewMode = "grid" | "list";

export function EventsExplorer() {
  const [sport, setSport] = useState("All sports");
  const [cat, setCat] = useState<"all" | StadiumEvent["category"]>("all");
  const [view, setView] = useState<ViewMode>("list");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      const sportMatch = sport === "All sports" || e.sport === sport;
      const catMatch = cat === "all" || e.category === cat;
      const searchMatch =
        !search ||
        e.title.toLowerCase().includes(search.toLowerCase()) ||
        e.sport.toLowerCase().includes(search.toLowerCase());
      return sportMatch && catMatch && searchMatch;
    });
  }, [sport, cat, search]);

  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-16 md:py-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Filter bar */}
        <div className="border-2 border-ink bg-bone divide-y-2 divide-ink">
          <div className="grid lg:grid-cols-[auto_1fr_auto] gap-4 p-4 md:p-6 items-center">
            <div className="flex items-center gap-3">
              <Funnel size={16} weight="bold" />
              <p className="font-display font-bold uppercase text-sm tracking-wider">
                Filter
              </p>
              <span className="font-mono text-xs text-ash">
                · {filtered.length} match{filtered.length !== 1 && "es"}
              </span>
            </div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or sport"
              className="bg-paper border border-ink/30 px-4 py-2 font-mono text-sm placeholder:text-ash outline-none focus:bg-acid focus:border-ink transition-colors duration-300"
            />
            <div className="flex items-center gap-1 border border-ink p-1 self-start lg:self-auto">
              <button
                onClick={() => setView("list")}
                className={cn(
                  "h-8 w-8 flex items-center justify-center transition-colors",
                  view === "list" ? "bg-ink text-bone" : "text-ink hover:bg-paper"
                )}
                aria-label="List view"
              >
                <Rows size={14} weight="bold" />
              </button>
              <button
                onClick={() => setView("grid")}
                className={cn(
                  "h-8 w-8 flex items-center justify-center transition-colors",
                  view === "grid" ? "bg-ink text-bone" : "text-ink hover:bg-paper"
                )}
                aria-label="Grid view"
              >
                <GridFour size={14} weight="bold" />
              </button>
            </div>
          </div>

          <div className="p-4 md:p-6 grid lg:grid-cols-2 gap-6">
            <FilterRow
              label="Sport"
              options={SPORT_FILTERS}
              value={sport}
              onChange={setSport}
            />
            <FilterRow
              label="Category"
              options={CAT_FILTERS.map((c) => c.label)}
              value={CAT_FILTERS.find((c) => c.id === cat)!.label}
              onChange={(label) => {
                const found = CAT_FILTERS.find((c) => c.label === label);
                if (found) setCat(found.id as typeof cat);
              }}
            />
          </div>
        </div>

        {/* Results */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <EmptyState
                key="empty"
                onReset={() => {
                  setSport("All sports");
                  setCat("all");
                  setSearch("");
                }}
              />
            ) : view === "list" ? (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="border-t-2 border-ink"
              >
                {filtered.map((evt, i) => (
                  <ListRow key={evt.id} evt={evt} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"
              >
                {filtered.map((evt, i) => (
                  <GridCard key={evt.id} evt={evt} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-3">
        {label}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cn(
              "px-3 py-1.5 border text-xs font-mono uppercase tracking-wider transition-colors duration-300 active:scale-95",
              value === opt
                ? "bg-ink text-bone border-ink"
                : "border-ink/20 text-ink hover:border-ink hover:bg-paper"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function ListRow({ evt, index }: { evt: StadiumEvent; index: number }) {
  const pct = Math.round((evt.sold / evt.capacity) * 100);
  return (
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href="/tickets"
        className="group relative grid grid-cols-12 gap-3 md:gap-6 items-center py-5 md:py-6 border-b-2 border-ink overflow-hidden"
      >
        <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] -z-0" />

        <div className="col-span-3 md:col-span-2 flex items-baseline gap-2 md:gap-3 relative">
          <span className="font-display font-black text-4xl md:text-6xl leading-none tabular-nums group-hover:text-acid transition-colors duration-500">
            {evt.dateNum}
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
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            {evt.tag && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-acid border border-ink text-[9px] font-display font-bold uppercase tracking-widest text-ink">
                {evt.tag}
              </span>
            )}
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-500">
              {evt.sport} · {evt.court} · {evt.time} IST
            </span>
          </div>
          <h3 className="font-display font-bold text-lg md:text-2xl uppercase leading-tight tracking-tight group-hover:text-bone transition-colors duration-500 max-w-2xl">
            {evt.title}
          </h3>
        </div>

        <div className="hidden md:block col-span-2 relative">
          <div className="flex items-center gap-1.5 font-mono text-xs text-ash group-hover:text-fog transition-colors duration-500">
            <Clock size={12} weight="bold" />
            {evt.durationMin} min
          </div>
          <div className="mt-2 flex items-center gap-1.5 font-mono text-xs text-ink group-hover:text-acid transition-colors duration-500">
            <Ticket size={12} weight="bold" />
            {evt.priceFrom === 0 ? "Invite-only" : `₹${evt.priceFrom}—${evt.priceTo}`}
          </div>
        </div>

        <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-3 relative">
          <div className="hidden md:block w-20">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] mb-1 group-hover:text-fog text-ash transition-colors duration-500">
              <span>{pct}%</span>
              <span>SOLD</span>
            </div>
            <div className="h-1 bg-ink/10 group-hover:bg-bone/20 transition-colors duration-500">
              <div className="h-full bg-blood group-hover:bg-acid transition-colors duration-500" style={{ width: `${pct}%` }} />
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

function GridCard({ evt, index }: { evt: StadiumEvent; index: number }) {
  const pct = Math.round((evt.sold / evt.capacity) * 100);
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href="/tickets"
        className="group block border-2 border-ink overflow-hidden bg-bone hover:bg-ink hover:text-bone transition-colors duration-700"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-ink">
          <Image
            src={img(evt.img, 800, 600)}
            alt={evt.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover saturate-[0.6] contrast-110 transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between text-bone">
            {evt.tag && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-acid border-2 border-ink text-[10px] font-display font-bold uppercase tracking-widest text-ink">
                {evt.tag}
              </span>
            )}
            <div className="flex items-baseline gap-1.5 bg-ink/70 backdrop-blur-md px-2 py-1">
              <span className="font-display font-black text-2xl leading-none tabular-nums">{evt.dateNum}</span>
              <span className="font-display font-bold text-[10px] uppercase">{evt.month}</span>
            </div>
          </div>
        </div>

        <div className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-700 mb-2">
            {evt.sport} · {evt.court}
          </p>
          <h3 className="font-display font-bold text-xl uppercase leading-tight tracking-tight">
            {evt.title}
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-current/15">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-700">
                Time
              </p>
              <p className="mt-1 font-display font-bold text-sm">
                {evt.time} · {evt.day}
              </p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ash group-hover:text-fog transition-colors duration-700">
                Tickets
              </p>
              <p className="mt-1 font-display font-bold text-sm">
                {evt.priceFrom === 0 ? "Invite" : `₹${evt.priceFrom}+`}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] mb-1 text-ash group-hover:text-fog transition-colors duration-700">
              <span>{pct}% sold</span>
              <span>{evt.capacity.toLocaleString("en-IN")} cap</span>
            </div>
            <div className="h-1 bg-current/10">
              <div className="h-full bg-blood group-hover:bg-acid transition-colors duration-700" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="border-2 border-dashed border-ink p-16 text-center"
    >
      <CalendarBlank size={48} weight="duotone" className="mx-auto text-ash mb-4" />
      <h3 className="font-display font-black text-3xl uppercase tracking-tight mb-3">
        Floor's empty for this filter.
      </h3>
      <p className="font-sans text-base text-ash max-w-md mx-auto leading-relaxed">
        Either we don't run that combination this fortnight, or it's already
        sold out. Reset filters or check back Sunday at 18:00 when next week's
        slate drops.
      </p>
      <button
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 bg-ink text-bone px-5 py-2 font-display font-bold text-xs uppercase tracking-widest hover:bg-blood transition-colors duration-300"
      >
        Reset filters
      </button>
    </motion.div>
  );
}

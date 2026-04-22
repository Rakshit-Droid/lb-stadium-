"use client";

import { ScrollReveal, SectionHeading, ButtonPrimary } from "@/components/primitives";

const DAY = [
  { time: "05:30", event: "Doors open · Coaching cohorts arrive", what: "Junior badminton + senior basketball" },
  { time: "07:00", event: "Sunrise drop-in · Squash bays + cricket nets", what: "Open to all members" },
  { time: "10:00", event: "Floor reset · Court 02 → futsal pitch", what: "24-min turnover by ground crew" },
  { time: "11:30", event: "School groups in · Tour + try-it sessions", what: "Avg cohort 60 students" },
  { time: "14:00", event: "Coaching block 02", what: "Volleyball / table tennis / TT robots" },
  { time: "16:00", event: "Athlete conditioning · Pro pathway only", what: "S&C bay + recovery suite" },
  { time: "18:00", event: "League nights begin", what: "Karnataka State leagues, draws posted" },
  { time: "19:30", event: "Marquee fixture tip-off / opening bell", what: "Bowl seating + suites live" },
  { time: "22:30", event: "Doors close · Reset crew on the floor", what: "Tomorrow's config painted overnight" },
];

export function VenueTimeline() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-ink text-bone overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">[04]</span>
                <span className="h-px w-6 bg-bone" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">A typical day</span>
              </div>
              <h2 className="mt-6 font-display font-black uppercase tracking-tighter leading-[0.88] text-4xl md:text-5xl lg:text-6xl text-balance">
                17.5 hours<br />of <span className="text-acid italic font-medium">someone playing.</span>
              </h2>
            </div>
            <ButtonPrimary href="/contact" variant="acid">
              Book a private tour
            </ButtonPrimary>
          </div>
        </ScrollReveal>

        <div className="border-t border-bone/15">
          {DAY.map((slot, i) => (
            <ScrollReveal key={slot.time} delay={i * 0.04}>
              <div className="grid grid-cols-12 gap-4 py-5 md:py-6 border-b border-bone/15 group hover:bg-bone/5 transition-colors duration-500 px-2 -mx-2">
                <div className="col-span-3 md:col-span-2 font-display font-black text-2xl md:text-3xl tabular-nums leading-none group-hover:text-acid transition-colors duration-500">
                  {slot.time}
                </div>
                <div className="col-span-9 md:col-span-7">
                  <p className="font-display font-bold text-base md:text-xl uppercase leading-tight tracking-tight">
                    {slot.event}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-3 font-mono text-xs text-fog md:text-right">
                  {slot.what}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import {
  Lightning,
  SpeakerHigh,
  Wheelchair,
  WifiHigh,
  Truck,
  Wrench,
  ShieldCheck,
  Drop,
} from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal, SectionHeading } from "@/components/primitives";

const SPECS = [
  {
    Icon: Lightning,
    label: "Power",
    items: [
      ["Mains feed", "11kV redundant N+2"],
      ["Backup", "2 × 1MVA diesel gensets"],
      ["Stage tap-in", "400A 3-phase × 6 drops"],
    ],
  },
  {
    Icon: SpeakerHigh,
    label: "Audio",
    items: [
      ["Mains rig", "L-Acoustics K2 line-array"],
      ["Subs", "8 × KS28 cardioid stack"],
      ["Coverage", "≥99dB SPL · 50–18,000 Hz"],
    ],
  },
  {
    Icon: Wheelchair,
    label: "Accessibility",
    items: [
      ["Wheelchair pads", "84 across all tiers"],
      ["Companion seats", "1:1 paired"],
      ["Step-free", "Every gate · two lifts"],
    ],
  },
  {
    Icon: WifiHigh,
    label: "Connectivity",
    items: [
      ["Public WiFi", "10Gbps shared backbone"],
      ["Production VLAN", "10Gbps fiber, low-latency"],
      ["5G boosters", "Jio + Airtel + Vi DAS"],
    ],
  },
  {
    Icon: Truck,
    label: "Loading",
    items: [
      ["Bays", "4 dock doors · 14m clearance"],
      ["Floor load", "1,200 kg/m²"],
      ["Crew lift", "2,500kg goods elevator"],
    ],
  },
  {
    Icon: Wrench,
    label: "Rigging",
    items: [
      ["Truss capacity", "10 tonnes distributed"],
      ["Hoist points", "180 grid points · 1m grid"],
      ["Motors on hand", "32 × 1T CM Lodestar"],
    ],
  },
  {
    Icon: ShieldCheck,
    label: "Safety",
    items: [
      ["Egress doors", "16 paths · evac in 6 min"],
      ["Sprinklers", "Wet system, smoke vents"],
      ["Medical bay", "On-site, 2 paramedics live"],
    ],
  },
  {
    Icon: Drop,
    label: "Climate",
    items: [
      ["HVAC", "1,400 TR roof-mounted"],
      ["Floor temp", "Held 21–23°C year-round"],
      ["Humidity", "55% ±5 for hardwood"],
    ],
  },
];

export function VenueSpecs() {
  return (
    <section className="relative px-4 md:px-8 lg:px-12 py-20 md:py-28 bg-bone border-t-2 border-ink">
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
            <SectionHeading
              eyebrow="Production specs"
              number="03"
              title={
                <>
                  Eight categories.<br />
                  <span className="italic font-medium text-blood">Sent to every producer.</span>
                </>
              }
            />
            <a
              href="#"
              className="group inline-flex items-center gap-3 self-start lg:self-end font-mono text-xs uppercase tracking-[0.18em] border-b border-ink pb-1 hover:gap-5 transition-all duration-500"
            >
              Download spec sheet · 2.4mb PDF →
            </a>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {SPECS.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.05}>
              <div className="group relative h-full border-2 border-ink bg-bone p-5 md:p-6 hover:bg-ink hover:text-bone transition-colors duration-500">
                <s.Icon
                  size={26}
                  weight="duotone"
                  className="text-ink group-hover:text-acid transition-colors duration-500"
                />
                <h3 className="mt-5 font-display font-black text-2xl uppercase tracking-tighter leading-none">
                  {s.label}
                </h3>
                <dl className="mt-5 space-y-3 pt-4 border-t border-current/15">
                  {s.items.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-ash group-hover:text-fog transition-colors duration-500">
                        {k}
                      </dt>
                      <dd className="mt-0.5 font-display font-bold text-sm">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

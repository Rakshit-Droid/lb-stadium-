import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { SuiteShowcase } from "@/components/hospitality/showcase";
import { HospitalityPackages } from "@/components/hospitality/packages";
import { HospitalityCorporate } from "@/components/hospitality/corporate";
import { HospitalityEnquire } from "@/components/hospitality/enquire";

export const metadata: Metadata = {
  title: "Suites & Hospitality · LB Stadium",
  description:
    "Twelve hospitality boxes. Three suite tiers. Full venue hire for product launches, awards nights, and corporate offsites.",
};

export default function HospitalityPage() {
  return (
    <>
      <PageHero
        number="05"
        eyebrow="Hospitality · 12 boxes · 3 tiers"
        title={
          <>
            Watch the night
            <br />
            <span className="text-stroke">from above.</span>
          </>
        }
        caption="Twelve glass-fronted boxes on the suite level. Pre-game catering, in-suite bar, climate control, and a reserved gate so your party never queues."
        meta={[
          { label: "Total boxes", value: "12" },
          { label: "Suite seats range", value: "8—24" },
          { label: "Booked '24—'25", value: "84%" },
          { label: "Corporate clients", value: "46" },
        ]}
      />
      <Marquee
        items={[
          "Bespoke catering by chef Anjali Karthik",
          "Reserved entry at gate K · zero queues",
          "Personal suite host every night",
          "Secure changing room for VIPs",
          "Convertible to private dinner setting",
        ]}
        variant="ink"
      />
      <SuiteShowcase />
      <HospitalityPackages />
      <HospitalityCorporate />
      <HospitalityEnquire />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { VenueTour360 } from "@/components/venue/tour-360";
import { VenueFloorPlan } from "@/components/venue/floor-plan";
import { VenueSpecs } from "@/components/venue/specs";
import { VenueTimeline } from "@/components/venue/timeline";

export const metadata: Metadata = {
  title: "Venue Tour · LB Stadium",
  description:
    "Walk the building. 12,400 seats, eleven sport configurations, four hospitality suites, ten production-grade rigging tonnes. Floor plan and 360 view.",
};

export default function VenuePage() {
  return (
    <>
      <PageHero
        number="02"
        eyebrow="Venue tour · 6 vantage points"
        title={
          <>
            Walk the
            <br />
            <span className="text-stroke">building.</span>
          </>
        }
        caption="Six 360° vantages, the live floor plan, and the spec sheet that gets sent to every event producer. No need to pretend you don't measure rigging tonnage."
        meta={[
          { label: "Bowl capacity", value: "12,400" },
          { label: "Built area", value: "84,200 sqft" },
          { label: "Power redundancy", value: "N+2" },
          { label: "Loading bays", value: "4" },
        ]}
      />
      <Marquee
        items={[
          "FIBA spec courts",
          "BWF certified badminton",
          "Olympic size ring",
          "Loading dock 14m clearance",
          "Suite-to-floor in 90 seconds",
          "Power N+2 redundant",
        ]}
        variant="ink"
      />
      <VenueTour360 />
      <VenueFloorPlan />
      <VenueSpecs />
      <VenueTimeline />
    </>
  );
}

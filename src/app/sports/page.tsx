import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { SportsExplorer } from "@/components/sports/explorer";
import { CoachingTrials } from "@/components/sports/coaching-trials";
import { CoachRoster } from "@/components/sports/coach-roster";

export const metadata: Metadata = {
  title: "Sports & Coaching · LB Stadium",
  description:
    "Eight sports with full coaching pathways — basketball, futsal, badminton, volleyball, table tennis, boxing, squash, cricket. Trial sessions are free.",
};

export default function SportsPage() {
  return (
    <>
      <PageHero
        number="03"
        eyebrow="Sports & coaching · 8 disciplines"
        title={
          <>
            Eight sports.<br />
            <span className="text-stroke">Sixty-eight coaches.</span>
          </>
        }
        caption="Every sport runs a junior pathway, an adult cohort, and a performance squad. Trial sessions are free for first-timers and unlimited for the first thirty days."
        meta={[
          { label: "Disciplines", value: "8" },
          { label: "Active coaches", value: "68" },
          { label: "Cohort size cap", value: "≤12" },
          { label: "Weekly sessions", value: "1,074" },
        ]}
      />
      <Marquee
        items={[
          "Trial sessions free for first-timers",
          "Cohorts capped at twelve",
          "147 athletes placed in state teams",
          "Pro pathway by selection only",
          "Sponsored slots open quarterly",
        ]}
        variant="ink"
      />
      <SportsExplorer />
      <CoachingTrials />
      <CoachRoster />
    </>
  );
}

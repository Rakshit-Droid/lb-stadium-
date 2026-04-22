import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { AboutStory } from "@/components/about/story";
import { AboutTimeline } from "@/components/about/timeline";
import { AboutLeadership } from "@/components/about/leadership";
import { AboutPress } from "@/components/about/press";

export const metadata: Metadata = {
  title: "About · LB Stadium",
  description:
    "How a single basketball court built on a ₹4.7Cr family loan became a 12,400-seat indoor arena hosting 247 events a year.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        number="07"
        eyebrow="About · Built May 2014"
        title={
          <>
            We started with
            <br />
            <span className="text-stroke">one court.</span>
          </>
        }
        caption="LB Stadium opened May 2014 with a single basketball court, a family loan, and a stubborn belief that Bengaluru did not need another mall, it needed a place to play."
        meta={[
          { label: "Founded", value: "May 2014" },
          { label: "Team today", value: "184" },
          { label: "Annual footfall", value: "3.8M" },
          { label: "Coaches on roster", value: "68" },
        ]}
      />
      <Marquee
        items={[
          "Founded May 2014 · single court",
          "Capacity expanded 2018 · 4 → 12,400 seats",
          "Coaching academy launched 2019",
          "Suite level added 2021",
          "Eleven sports cycling daily since 2023",
        ]}
        variant="ink"
      />
      <AboutStory />
      <AboutTimeline />
      <AboutLeadership />
      <AboutPress />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { EventsExplorer } from "@/components/events/explorer";
import { EVENTS } from "@/lib/events-data";

export const metadata: Metadata = {
  title: "Events Schedule · LB Stadium",
  description:
    "247 fixtures across 11 sports. Filter the LB Stadium calendar by sport, category, or date — basketball, futsal, badminton, boxing, esports, concerts.",
};

export default function EventsPage() {
  const totalSold = EVENTS.reduce((s, e) => s + e.sold, 0);
  const totalCapacity = EVENTS.reduce((s, e) => s + e.capacity, 0);

  return (
    <>
      <PageHero
        number="01"
        eyebrow="Events · 16 of 247 listed"
        title={
          <>
            The schedule
            <br />
            <span className="text-stroke">never sits still.</span>
          </>
        }
        caption="Sixteen weeks of fixtures plotted below. Filter, scan, book. Anything marked Free Trial is open to non-members and you walk in with shoes only."
        meta={[
          { label: "Live fixtures", value: "16" },
          { label: "Annual fixtures", value: "247" },
          { label: "Tickets sold this fortnight", value: totalSold.toLocaleString("en-IN") },
          { label: "Capacity served", value: totalCapacity.toLocaleString("en-IN") },
        ]}
      />
      <Marquee
        items={[
          "Tickets release 10 days in advance",
          "Members get 48-hour early access",
          "Junior pricing 50% off all leagues",
          "Free trial coaching · all eleven sports",
          "Schedule cycles every Sunday 18:00 IST",
        ]}
        variant="acid"
      />
      <EventsExplorer />
    </>
  );
}

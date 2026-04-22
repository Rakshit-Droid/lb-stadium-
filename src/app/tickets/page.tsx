import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { TicketBooking } from "@/components/tickets/booking";
import { TicketAddons } from "@/components/tickets/addons";
import { TicketFAQ } from "@/components/tickets/faq";

export const metadata: Metadata = {
  title: "Buy Tickets · LB Stadium",
  description:
    "Pick a fixture, pick a seat, pay. Live seat map, four pricing tiers, group rates, and tickets delivered straight to wallet.",
};

export default function TicketsPage() {
  return (
    <>
      <PageHero
        number="04"
        eyebrow="Tickets · 4 fixtures live"
        title={
          <>
            Pick a seat.
            <br />
            <span className="text-stroke">Pay.</span> Done.
          </>
        }
        caption="Live seat map below. Floor, courtside, lower bowl, upper bowl. Tickets land in your Apple/Google Wallet within 30 seconds and you can transfer them with one tap."
        meta={[
          { label: "Live fixtures", value: "4" },
          { label: "Seats remaining", value: "4,728" },
          { label: "Wallet delivery", value: "≤30s" },
          { label: "Refund window", value: "48h" },
        ]}
      />
      <Marquee
        items={[
          "Apple + Google Wallet delivery",
          "One-tap transfer to friends",
          "Full refund up to 48h before tip-off",
          "Group of 6+ gets 15% off",
          "Junior pricing for U-14 every fixture",
        ]}
        variant="acid"
      />
      <TicketBooking />
      <TicketAddons />
      <TicketFAQ />
    </>
  );
}

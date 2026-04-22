import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { ContactForm } from "@/components/contact/form";
import { ContactDirectory } from "@/components/contact/directory";
import { ContactMap } from "@/components/contact/map";

export const metadata: Metadata = {
  title: "Contact · LB Stadium",
  description:
    "Find us. Reach the right desk first time — coaching, hospitality, brand hire, press. Address, phone, email, hours.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        number="08"
        eyebrow="Contact · 6 desks · 1 building"
        title={
          <>
            Pick the desk.
            <br />
            <span className="text-stroke">We answer.</span>
          </>
        }
        caption="Six teams, six emails, one phone tree. Every desk is staffed during operating hours and replies inside one working day. Walk-ins welcome from 09:00."
        meta={[
          { label: "Reply window", value: "≤ 1 day" },
          { label: "Walk-ins from", value: "09:00 IST" },
          { label: "Phones held by", value: "Real humans" },
          { label: "Languages spoken", value: "EN · KN · HI" },
        ]}
      />
      <Marquee
        items={[
          "Walk-in welcome 09:00—22:00 daily",
          "+91 80 47128 471 · main desk",
          "hello@lbstadium.in catches anything missed",
          "Press kit lives on the About page",
        ]}
        variant="ink"
      />
      <ContactForm />
      <ContactDirectory />
      <ContactMap />
    </>
  );
}

import { HomeHero } from "@/components/home/hero";
import { UpcomingEvents } from "@/components/home/upcoming";
import { SportsGrid } from "@/components/home/sports-grid";
import { Manifesto } from "@/components/home/manifesto";
import { Coaching } from "@/components/home/coaching";
import { HireTheFloor } from "@/components/home/hire-the-floor";
import { Voices } from "@/components/home/voices";
import { CTAClose } from "@/components/home/cta";
import { Marquee } from "@/components/primitives";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Marquee
        items={[
          "Tickets dropping for Metro Cup Final",
          "Junior badminton intake closes 14 May",
          "Royal Enfield Continental GT 650 launch",
          "Floor capacity 12,400",
          "Eleven sports rotating daily",
          "Coaching cohorts capped at 12",
        ]}
        variant="ink"
      />
      <UpcomingEvents />
      <SportsGrid />
      <Manifesto />
      <Marquee
        items={[
          "Open 05:30—23:00 every day",
          "Court reset in 24 minutes flat",
          "247 events booked into 2026",
          "Trial coaching is free for first-timers",
          "We don't have a season",
        ]}
        variant="acid"
        reverse
      />
      <Coaching />
      <HireTheFloor />
      <Voices />
      <CTAClose />
    </>
  );
}

import type { Metadata } from "next";
import { PageHero, Marquee } from "@/components/primitives";
import { GalleryMasonry } from "@/components/gallery/masonry";
import { GalleryHorizontal } from "@/components/gallery/horizontal";

export const metadata: Metadata = {
  title: "Gallery · LB Stadium",
  description:
    "Twelve years of sold-out nights, sweat-on-hardwood mornings, and the building before the first ball was bounced. Photo archive.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        number="06"
        eyebrow="Gallery · 84 frames live · 11,400 in archive"
        title={
          <>
            Twelve years
            <br />
            <span className="text-stroke">in frames.</span>
          </>
        }
        caption="The building before the first ball bounced. The first sold-out fixture. A junior cohort that's now playing for the state. Eighty-four frames below, eleven thousand more in the archive."
        meta={[
          { label: "Live frames", value: "84" },
          { label: "Photographers", value: "23" },
          { label: "Archive depth", value: "11,400" },
          { label: "Oldest frame", value: "May 2014" },
        ]}
      />
      <Marquee
        items={[
          "Lead photographer · Vidur Kale",
          "All photography licensed CC-BY",
          "Press kit available on request",
          "Archive opens for educators yearly",
        ]}
        variant="acid"
      />
      <GalleryHorizontal />
      <GalleryMasonry />
    </>
  );
}

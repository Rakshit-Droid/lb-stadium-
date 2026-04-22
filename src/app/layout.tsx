import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { LenisProvider } from "@/components/lenis-provider";

export const metadata: Metadata = {
  title: "LB STADIUM — Indoor Arena, Coaching & Event Venue",
  description:
    "LB Stadium is a multi-discipline indoor arena hosting tournaments, professional coaching programs, and bookable venue hire across basketball, futsal, badminton, volleyball and more.",
  metadataBase: new URL("https://lb-stadium.example"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-bone text-ink">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,100..900;1,100..900&family=Archivo+Black&family=JetBrains+Mono:wght@100..800&family=Plus+Jakarta+Sans:wght@200..800&display=swap"
        />
      </head>
      <body className="min-h-[100dvh] antialiased selection:bg-acid">
        <LenisProvider />
        <div className="noise-overlay" aria-hidden />
        <Nav />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

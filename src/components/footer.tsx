import Link from "next/link";
import { ArrowUpRight, InstagramLogo, YoutubeLogo, XLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";

export function Footer() {
  return (
    <footer className="relative bg-ink text-bone border-t-2 border-ink overflow-hidden">
      <div className="px-4 md:px-8 lg:px-12 pt-20 pb-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Massive Wordmark */}
          <div className="relative pb-12 mb-12 border-b border-bone/15">
            <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-6">
                  ※ Step Inside
                </p>
                <h2 className="font-display font-black uppercase tracking-tighter leading-[0.85] text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-balance">
                  The arena<br />
                  <span className="text-acid">never sleeps.</span>
                </h2>
              </div>
              <div className="space-y-6 lg:pt-12">
                <p className="font-sans text-base text-fog max-w-md leading-relaxed">
                  Drop your email. We send one Sunday letter — fixtures locked
                  in, trial coaching slots, and unannounced ticket drops 48
                  hours before public release.
                </p>
                <form className="flex border-2 border-bone">
                  <input
                    type="email"
                    placeholder="you@somewhere.in"
                    className="flex-1 bg-transparent text-bone font-mono text-sm px-4 py-3 placeholder:text-fog outline-none"
                  />
                  <button className="group bg-acid text-ink px-5 font-display font-black text-xs uppercase tracking-widest hover:bg-bone transition-colors duration-300 flex items-center gap-2">
                    Subscribe
                    <ArrowUpRight size={14} weight="bold" className="group-hover:rotate-45 transition-transform duration-300" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Columns */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
                <div className="h-9 w-9 border-2 border-bone bg-acid flex items-center justify-center font-display font-black text-ink leading-none">
                  LB
                </div>
                <span className="font-display font-black tracking-tight uppercase">LB Stadium</span>
              </Link>
              <p className="font-sans text-sm text-fog leading-relaxed max-w-xs">
                A 12,400-seat indoor arena in Bengaluru built for tournaments,
                coaching academies, and venue hire across eleven sports.
              </p>
              <div className="flex gap-2 mt-6">
                {[
                  { Icon: InstagramLogo, label: "Instagram" },
                  { Icon: YoutubeLogo, label: "YouTube" },
                  { Icon: XLogo, label: "X" },
                  { Icon: LinkedinLogo, label: "LinkedIn" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="group h-10 w-10 border border-bone/30 hover:border-acid hover:bg-acid flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon size={16} weight="bold" className="text-bone group-hover:text-ink transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {[
              {
                title: "Visit",
                links: [
                  { label: "Events Calendar", href: "/events" },
                  { label: "Venue Tour", href: "/venue" },
                  { label: "Tickets", href: "/tickets" },
                  { label: "Hospitality", href: "/hospitality" },
                ],
              },
              {
                title: "Train",
                links: [
                  { label: "Sports & Coaching", href: "/sports" },
                  { label: "Trial sessions", href: "/sports#trial" },
                  { label: "Junior academy", href: "/sports#junior" },
                  { label: "Pro athlete pathway", href: "/sports#pro" },
                ],
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "/about" },
                  { label: "Gallery", href: "/gallery" },
                  { label: "Contact", href: "/contact" },
                  { label: "Press kit", href: "/about#press" },
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog mb-4">
                  {col.title}
                </p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 font-sans text-sm text-bone hover:text-acid transition-colors duration-300"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={11} weight="bold" className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom strip */}
          <div className="grid md:grid-cols-3 gap-4 pt-6 border-t border-bone/15">
            <p className="font-mono text-[11px] text-fog">
              © 2014—2026 LB Stadium Pvt. Ltd. CIN U74999KA2014PTC074821
            </p>
            <div className="flex md:justify-center gap-4">
              <Link href="#" className="font-mono text-[11px] text-fog hover:text-acid transition-colors">Privacy</Link>
              <Link href="#" className="font-mono text-[11px] text-fog hover:text-acid transition-colors">Terms</Link>
              <Link href="#" className="font-mono text-[11px] text-fog hover:text-acid transition-colors">Refunds</Link>
              <Link href="#" className="font-mono text-[11px] text-fog hover:text-acid transition-colors">Code of Conduct</Link>
            </div>
            <p className="font-mono text-[11px] text-fog md:text-right">
              Built in Bengaluru · v3.4.2
            </p>
          </div>
        </div>
      </div>

      {/* Tape strip */}
      <div className="h-3 tape" aria-hidden />
    </footer>
  );
}

import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#0C0B09] text-[#C9C1B2]"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-serif text-2xl font-semibold text-white">
                Grand Central
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
                Kano
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9C9385]">
              {HOTEL_INFO.tagline} Direct reservations, corporate stays, and
              event bookings in Nassarawa, Kano.
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Grand+Central+Hotel+Kano+1+Bompai+Road"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A] transition hover:text-[#E5C483]"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="#rooms" className="transition hover:text-[#E5C483]">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link
                  href="#amenities"
                  className="transition hover:text-[#E5C483]"
                >
                  Experiences
                </Link>
              </li>
              <li>
                <Link
                  href="#events"
                  className="transition hover:text-[#E5C483]"
                >
                  Banquets & RFP
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
              Reservations Desk
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#A89F91]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <a
                  href={`tel:${HOTEL_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                  className="transition hover:text-white"
                >
                  {HOTEL_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                <span>
                  Check-in {HOTEL_INFO.checkIn} · Check-out{" "}
                  {HOTEL_INFO.checkOut}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#787064] sm:flex-row">
          <p>© {new Date().getFullYear()} {HOTEL_INFO.name}. All rights reserved.</p>
          <p>Concept Preview · Placeholder imagery shown prior to launch</p>
        </div>
      </div>
    </footer>
  );
}

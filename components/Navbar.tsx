"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Suites", href: "#rooms" },
    { label: "Experiences", href: "#amenities" },
    { label: "Banquets", href: "#events" },
    { label: "Location", href: "#contact" },
  ];

  const waUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Grand Central Hotel Kano, I would like to reserve a room."
  )}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#12100E]/90 text-[#F7F4EE] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="group flex items-baseline gap-2.5">
          <span className="font-serif text-2xl font-semibold tracking-wide text-[#F7F4EE]">
            Grand Central
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D4AF6A]">
            Kano
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#D6D0C4] transition hover:text-[#E5C483]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-[#D4AF6A]/60 bg-[#D4AF6A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#12100E] transition hover:bg-[#E5C483]"
          >
            Book Stay
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded p-2 text-[#E5C483] hover:bg-white/10 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#12100E] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-xs font-medium uppercase tracking-[0.2em] text-[#E6E0D4]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 rounded-sm bg-[#D4AF6A] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#12100E]"
            >
              Book Stay on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

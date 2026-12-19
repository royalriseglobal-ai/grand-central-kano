"use client";

import { useState } from "react";
import { ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import { HOTEL_INFO, ROOM_TIERS } from "@/lib/hotel-data";
import Image from "next/image";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=85";

export default function HeroSection() {
  const [checkIn, setCheckIn] = useState("2026-12-26");
  const [nights, setNights] = useState("2");
  const [roomId, setRoomId] = useState(ROOM_TIERS[1]?.id ?? "superior-deluxe");

  const selectedRoom =
    ROOM_TIERS.find((r) => r.id === roomId)?.name ?? "Superior Deluxe";

  const bookingHref = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${HOTEL_INFO.name}, I'd like to check availability for ${selectedRoom} starting ${checkIn} (${nights} night(s)).`
  )}`;

  return (
    <section className="relative min-h-[86vh] overflow-hidden bg-[#12100E] text-[#F7F4EE]">
      {/* Background Photography + Editorial Scrim */}
      <Image
  src={HERO_IMAGE}
  alt="Grand Central Hotel Kano luxury exterior and pool"
  fill
  priority
  sizes="100vw"
  className="object-cover object-center opacity-55"
/>
      <div className="absolute inset-0 bg-gradient-to-r from-[#12100E]/95 via-[#12100E]/75 to-[#12100E]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-transparent to-[#12100E]/45" />

      <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-between px-6 py-14 lg:px-10 lg:py-20">
        <div className="max-w-2xl pt-4">
          <div className="inline-flex items-center gap-2 border-l-2 border-[#D4AF6A] pl-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5C483]">
            <Sparkles className="h-3.5 w-3.5" />
            1 Bompai Road · Nassarawa, Kano
          </div>

          <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Where Kano meets{" "}
            <span className="italic text-[#E5C483]">quiet prestige.</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#DDD6C7] sm:text-base">
            {HOTEL_INFO.tagline} Positioned {HOTEL_INFO.airportNote.toLowerCase()},
            pairing 200+ rooms and suites with private banquets, poolside dining,
            and direct concierge service.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#C9C1B2]">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D4AF6A]" />
              Best-rate direct desk
            </span>
            <span>3,100+ Google guest reviews</span>
            <span>Check-in {HOTEL_INFO.checkIn}</span>
          </div>
        </div>

        {/* Floating Reservation Strip */}
        <div className="mt-12 rounded-sm border border-[#D4AF6A]/30 bg-[#191613]/92 p-4 shadow-2xl backdrop-blur-md sm:p-5">
          <div className="grid gap-4 md:grid-cols-4 md:items-end">
            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                Check-in Date
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                Suite Category
              </label>
              <select
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
              >
                {ROOM_TIERS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                Duration
              </label>
              <select
                value={nights}
                onChange={(e) => setNights(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
              >
                <option value="1">1 Night</option>
                <option value="2">2 Nights</option>
                <option value="3">3 Nights</option>
                <option value="5">5 Nights</option>
                <option value="7">1 Week+</option>
              </select>
            </div>

            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#12100E] transition hover:bg-[#E5C483]"
            >
              Check Availability
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

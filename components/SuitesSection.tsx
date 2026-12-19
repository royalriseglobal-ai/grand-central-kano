"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BedDouble, Users, Check } from "lucide-react";
import { ROOM_TIERS, RoomTier } from "@/lib/hotel-data";
import BookingModal from "./BookingModal";

const ROOM_IMAGES: Record<string, string> = {
  standard:
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
  "superior-deluxe":
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85",
  "executive-suite":
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85",
};

export default function SuitesSection() {
  const [selectedRoom, setSelectedRoom] = useState<RoomTier | null>(null);

  return (
    <section
      id="rooms"
      className="border-t border-[#E6DFD3] bg-[#F7F4EE] py-24 text-[#171513]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7B3B]">
              Accommodations
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#12100E] sm:text-5xl">
              Rooms & Suites tailored for{" "}
              <span className="italic text-[#8C6A2E]">rest and business.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C5449]">
            Direct reservations come with priority desk check-in and flexible
            early-arrival requests. Indicative rates shown per night.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {ROOM_TIERS.map((room) => (
            <article
              key={room.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#E2DACB] bg-white transition duration-300 hover:border-[#C69C53]/60 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden bg-[#191613]">
                <Image
                  src={ROOM_IMAGES[room.id] ?? ROOM_IMAGES.standard}
                  alt={room.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute right-4 top-4 rounded-sm bg-[#12100E]/85 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#E5C483] backdrop-blur-sm">
                  From ₦{room.pricePerNight.toLocaleString()}
                  <span className="font-normal text-[#D6D0C4]"> / night</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7D7263]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#B38B45]" />
                    {room.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-[#B38B45]" />
                    {room.bedType}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#12100E]">
                  {room.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5449]">
                  {room.tagline}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#EFEAE0] pt-5">
                  {room.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs text-[#3D3730]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#B38B45]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#12100E] px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EE] transition hover:bg-[#8C6A2E]"
                >
                  Estimate & Reserve
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <BookingModal room={selectedRoom} onClose={() => setSelectedRoom(null)} />
    </section>
  );
}

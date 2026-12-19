"use client";

import { useState, useEffect } from "react";
import { X, Check, Copy, ArrowUpRight, Plane } from "lucide-react";
import { HOTEL_INFO, RoomTier } from "@/lib/hotel-data";

type BookingModalProps = {
  room: RoomTier | null;
  onClose: () => void;
};

export default function BookingModal({ room, onClose }: BookingModalProps) {
  const [checkIn, setCheckIn] = useState("2026-12-26");
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(1);
  const [airportPickup, setAirportPickup] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (room) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [room, onClose]);

  if (!room) return null;

  const roomTotal = room.pricePerNight * nights;
  const summaryText = [
    `Hello ${HOTEL_INFO.name},`,
    `I'd like to request a reservation:`,
    `• Suite: ${room.name}`,
    `• Check-in: ${checkIn}`,
    `• Duration: ${nights} night(s)`,
    `• Guests: ${guests}`,
    `• Airport Pickup: ${airportPickup ? "Yes (MAKIA transfer requested)" : "No"}`,
    `• Estimated Room Total: ₦${roomTotal.toLocaleString()} (indicative)`,
  ].join("\n");

  const waUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    summaryText
  )}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0B09]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-sm border border-[#D4AF6A]/35 bg-[#161411] p-6 text-[#F7F4EE] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-sm p-1.5 text-[#A89F91] transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
          Direct Desk Estimate
        </p>
        <h3 className="mt-2 font-serif text-3xl font-medium text-white">
          {room.name}
        </h3>
        <p className="mt-1 text-xs text-[#A89F91]">
          ₦{room.pricePerNight.toLocaleString()} / night · {room.bedType}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
              Check-in Date
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0F0D0B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
              Nights
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={nights}
              onChange={(e) =>
                setNights(Math.max(1, Number(e.target.value) || 1))
              }
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0F0D0B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0F0D0B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests</option>
              <option value={3}>3 Guests</option>
            </select>
          </div>
        </div>

        {/* Airport Pickup Toggle */}
        <label className="mt-5 flex cursor-pointer items-center justify-between rounded-sm border border-white/10 bg-[#0F0D0B] px-4 py-3 transition hover:border-[#D4AF6A]/40">
          <span className="flex items-center gap-2.5 text-xs text-[#DDD6C7]">
            <Plane className="h-4 w-4 text-[#D4AF6A]" />
            Request Airport Pickup (MAKIA)
          </span>
          <input
            type="checkbox"
            checked={airportPickup}
            onChange={(e) => setAirportPickup(e.target.checked)}
            className="h-4 w-4 accent-[#D4AF6A]"
          />
        </label>

        {/* Live Estimate Box */}
        <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-5">
          <span className="text-xs uppercase tracking-[0.18em] text-[#A89F91]">
            Indicative Total
          </span>
          <span className="font-serif text-3xl font-semibold text-[#E5C483]">
            ₦{roomTotal.toLocaleString()}
          </span>
        </div>
        <p className="mt-1 text-right text-[11px] text-[#7D7569]">
          Confirmed directly with reservations desk before payment.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F4EE] transition hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#D4AF6A]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Summary
              </>
            )}
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#12100E] transition hover:bg-[#E5C483]"
          >
            Send on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

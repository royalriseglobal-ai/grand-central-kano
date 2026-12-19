"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { AMENITIES, HOTEL_INFO } from "@/lib/hotel-data";

export default function BanquetSection() {
  const [orgName, setOrgName] = useState("");
  const [eventType, setEventType] = useState("Corporate Conference");
  const [guests, setGuests] = useState("100 – 250 Guests");
  const [eventDate, setEventDate] = useState("2027-01-15");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello ${HOTEL_INFO.name} Events Desk,`,
      `I'd like to request a banquet/event quote:`,
      `• Organization / Host: ${orgName || "Not specified"}`,
      `• Event Type: ${eventType}`,
      `• Estimated Guests: ${guests}`,
      `• Preferred Date: ${eventDate}`,
      notes ? `• Details: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* Experiences / Amenities Strip */}
      <section
        id="amenities"
        className="border-t border-[#E6DFD3] bg-[#EFEAE0] py-20 text-[#171513]"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7B3B]">
            Experiences
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#12100E] sm:text-4xl">
            Every detail built around your stay.
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AMENITIES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-sm border border-[#DDD5C5] bg-[#F7F4EE] p-6"
              >
                <span className="font-serif text-2xl font-medium text-[#B38B45]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-[#12100E]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5449]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banquet & Corporate Events RFP Section */}
      <section id="events" className="bg-[#12100E] py-24 text-[#F7F4EE]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4AF6A]">
              Banquets & Conferences
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
              Host Kano’s defining{" "}
              <span className="italic text-[#E5C483]">gatherings.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#C9C1B2]">
              From corporate AGMs and government summits to weddings and private
              dinners, our Bompai Road halls scale to your guest list with
              dedicated AV support, catering, and on-site accommodation.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-[#DDD6C7]">
              {[
                "Customizable seating & stage layouts",
                "In-house continental & Northern Nigerian catering",
                "Block room booking discounts for attendees",
                "Direct WhatsApp quote turnaround",
              ].map((line) => (
                <li key={line} className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF6A]" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border border-[#D4AF6A]/25 bg-[#191613] p-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-medium text-white">
                Request Event Proposal (RFP)
              </h3>
              <p className="mt-1 text-xs text-[#A89F91]">
                Fill in your event details to generate an instant quote request
                for our events desk.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                    Organization or Host Name
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. Northern Tech Forum / Al-Amin Family"
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3.5 py-2.5 text-sm text-white placeholder-[#6B6358] outline-none focus:border-[#D4AF6A]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                    Event Type
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
                  >
                    <option>Corporate Conference</option>
                    <option>Wedding Reception</option>
                    <option>Government / NGO Workshop</option>
                    <option>Private Gala Dinner</option>
                    <option>Product Launch</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                    Estimated Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
                  >
                    <option>Under 50 Guests</option>
                    <option>50 – 100 Guests</option>
                    <option>100 – 250 Guests</option>
                    <option>250 – 500 Guests</option>
                    <option>500+ Guests</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#D4AF6A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8B99B]">
                    Special Requirements (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Catering preferences, projector/AV setup, or guest room blocks..."
                    className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#12100E] px-3.5 py-2.5 text-sm text-white placeholder-[#6B6358] outline-none focus:border-[#D4AF6A]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF6A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#12100E] transition hover:bg-[#E5C483]"
              >
                Send Quote Request via WhatsApp
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { UtensilsCrossed, Clock, ArrowUpRight } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const DINING_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85";

const HIGHLIGHTS = [
  { name: "Northern Nigerian Classics", note: "Suya platters, tuwo, pepper soup & grilled specialties." },
  { name: "Continental Kitchen", note: "Breakfast buffets, pasta, steaks & light corporate lunches." },
  { name: "Poolside Lounge & Bar", note: "Chilled beverages, mocktails & evening terrace seating." },
];

export default function DiningSection() {
  const tableUrl = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${HOTEL_INFO.name}, I would like to reserve a table or request the dining menu.`
  )}`;

  return (
    <section className="border-t border-[#E6DFD3] bg-[#F7F4EE] py-24 text-[#171513]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-10">
        <div className="relative h-[420px] overflow-hidden rounded-sm bg-[#191613] shadow-lg lg:col-span-6">
          <Image
            src={DINING_IMAGE}
            alt="Grand Central Hotel Kano dining lounge"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-sm bg-[#12100E]/85 px-3.5 py-2 text-xs text-[#E5C483] backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5" />
            Open Daily · 24/7 Room Service
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7B3B]">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            Dining & Lounge
          </p>
          <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#12100E] sm:text-5xl">
            From morning buffet to{" "}
            <span className="italic text-[#8C6A2E]">poolside evenings.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5C5449]">
            Whether you’re hosting a working lunch in Nassarawa or unwinding
            after a flight, our kitchen pairs local Kano favorites with
            continental staples.
          </p>

          <div className="mt-8 divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
            {HIGHLIGHTS.map((item) => (
              <div key={item.name} className="py-4">
                <h3 className="text-sm font-semibold text-[#12100E]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-[#5C5449]">{item.note}</p>
              </div>
            ))}
          </div>

          <a
            href={tableUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#12100E] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EE] transition hover:bg-[#8C6A2E]"
          >
            Reserve a Table
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

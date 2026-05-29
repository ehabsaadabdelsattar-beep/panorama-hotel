import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Bed, Users, Maximize, Waves } from "lucide-react";
import hero from "@/assets/room-seaview.jpg";
import seaview from "@/assets/room-seaview.jpg";
import honeymoon from "@/assets/room-honeymoon.jpg";
import family from "@/assets/room-family.jpg";
import pool from "@/assets/pool.jpg";
import { roomBookingMessage, whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/rooms")({
  component: RoomsPage,
  head: () => ({
    meta: [
      { title: "Rooms & Suites — Panorama Hotels" },
      {
        name: "description",
        content:
          "Sea view rooms, honeymoon suites and family residences at Panorama Hotels Sharm El Sheikh.",
      },
      { property: "og:title", content: "Rooms & Suites — Panorama Hotels" },
      { property: "og:description", content: "Sanctuaries above the Red Sea." },
      { property: "og:image", content: hero },
      { property: "twitter:image", content: hero },
    ],
  }),
});

const rooms = [
  {
    id: "deluxe-sea-view",
    img: seaview,
    name: "Deluxe Sea View",
    size: "42 m²",
    guests: "2 Guests",
    bed: "King",
    price: 180,
    desc: "Floor-to-ceiling windows frame an uninterrupted view of the Red Sea. A serene retreat with marble bath and private balcony.",
    amenities: [
      "Sea View",
      "Balcony",
      "King Bed",
      "Marble Bath",
      "Mini Bar",
      "Smart TV",
    ],
  },
  {
    id: "honeymoon-suite",
    img: honeymoon,
    name: "Honeymoon Suite",
    size: "65 m²",
    guests: "2 Guests",
    bed: "King",
    price: 320,
    desc: "A romantic sanctuary with a private plunge pool, candlelit terrace and unobstructed sunset views.",
    amenities: [
      "Private Pool",
      "Sunset Terrace",
      "Rose Turndown",
      "Champagne",
      "Spa Bath",
      "Butler",
    ],
  },
  {
    id: "family-suite",
    img: family,
    name: "Family Suite",
    size: "72 m²",
    guests: "4 Guests",
    bed: "1 King + 2 Twin",
    price: 280,
    desc: "Two interconnected bedrooms and a spacious lounge with sea view balcony — perfect for families.",
    amenities: [
      "Two Bedrooms",
      "Sea View",
      "Kids Amenities",
      "Sofa Bed",
      "Mini Bar",
      "Smart TV",
    ],
  },
  {
    id: "pool-view-deluxe",
    img: pool,
    name: "Pool View Deluxe",
    size: "38 m²",
    guests: "2 Guests",
    bed: "King",
    price: 150,
    desc: "Step from your private terrace into a turquoise garden of pools and palms.",
    amenities: [
      "Pool View",
      "Terrace",
      "King Bed",
      "Rain Shower",
      "Mini Bar",
      "Free WiFi",
    ],
  },
];

function RoomsPage() {
  return (
    <>
      <PageHero
        image={hero}
        eyebrow="Rooms & Suites"
        title="Sanctuaries Above the Sea"
        subtitle="Each room is a quiet retreat, designed for those who notice the details."
      />
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-10">
          {rooms.map((r, i) => (
            <article
              key={r.name}
              className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="overflow-hidden rounded-3xl shadow-luxe">
                <img
                  src={r.img}
                  alt={r.name}
                  loading="lazy"
                  className="h-[460px] w-full object-cover"
                />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-gold">
                  From ${r.price} / night
                </p>
                <h2 className="mt-3 font-display text-4xl md:text-5xl">
                  {r.name}
                </h2>
                <div className="mt-4 gold-divider" />
                <p className="mt-6 text-muted-foreground">{r.desc}</p>

                <div className="mt-6 flex flex-wrap gap-5 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <Maximize className="size-4 text-gold" /> {r.size}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="size-4 text-gold" /> {r.guests}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Bed className="size-4 text-gold" /> {r.bed}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Waves className="size-4 text-gold" /> Sea Nearby
                  </span>
                </div>

                <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  {r.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-2">
                      · {a}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/booking"
                    search={{ type: "room", unit: r.id }}
                    className="inline-flex items-center justify-center rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] shadow-soft transition hover:opacity-90"
                  >
                    احجز الآن
                  </Link>
                  <a
                    href={whatsappLink(roomBookingMessage(r.name))}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-input px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] transition hover:bg-secondary"
                  >
                    واتساب سريع
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

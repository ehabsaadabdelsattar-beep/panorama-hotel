import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { whatsappLink } from "@/lib/whatsapp";
import romantic from "@/assets/romantic.jpg";
import family from "@/assets/room-family.jpg";
import pool from "@/assets/pool.jpg";
import beach from "@/assets/beach.jpg";

export const Route = createFileRoute("/offers")({
  component: OffersPage,
  head: () => ({
    meta: [
      { title: "Special Offers — Panorama Hotels" },
      {
        name: "description",
        content:
          "Honeymoon, family, summer and all-inclusive packages at Panorama Hotels Sharm El Sheikh.",
      },
      { property: "og:title", content: "Special Offers — Panorama Hotels" },
      { property: "og:description", content: "Limited time luxury escapes." },
      { property: "og:image", content: romantic },
      { property: "twitter:image", content: romantic },
    ],
  }),
});

const offers = [
  {
    img: romantic,
    title: "Honeymoon Escape",
    discount: 25,
    includes: [
      "5 nights stay",
      "Private dinner",
      "Couples spa",
      "Sunset cruise",
    ],
    days: 7,
  },
  {
    img: beach,
    title: "Summer Getaway",
    discount: 30,
    includes: [
      "All-inclusive",
      "Aqua park access",
      "Free transfer",
      "Late checkout",
    ],
    days: 14,
  },
  {
    img: family,
    title: "Family Package",
    discount: 20,
    includes: [
      "Kids stay free",
      "Family suite",
      "Daily activities",
      "Beach cabana",
    ],
    days: 10,
  },
  {
    img: pool,
    title: "All Inclusive Plus",
    discount: 35,
    includes: ["All meals", "Premium drinks", "Spa credit", "Excursion"],
    days: 5,
  },
];

function Countdown({ days }: { days: number }) {
  const [t, setT] = useState({ d: days, h: 12, m: 0, s: 0 });
  useEffect(() => {
    const i = setInterval(() => {
      setT((p) => {
        let { d, h, m, s } = p;
        s -= 1;
        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          h = 23;
          d -= 1;
        }
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(i);
  }, []);
  const cell = (v: number, l: string) => (
    <div className="flex flex-col items-center rounded-lg bg-[oklch(0.18_0.04_240)] px-3 py-2 text-white">
      <span className="font-display text-lg">{String(v).padStart(2, "0")}</span>
      <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
        {l}
      </span>
    </div>
  );
  return (
    <div className="flex gap-2">
      {cell(t.d, "D")}
      {cell(t.h, "H")}
      {cell(t.m, "M")}
      {cell(t.s, "S")}
    </div>
  );
}

function OffersPage() {
  return (
    <>
      <PageHero
        image={romantic}
        eyebrow="Special Offers"
        title="Limited-Time Escapes"
        subtitle="Curated packages with exclusive rates, available for a short window."
      />
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            {offers.map((o) => (
              <article
                key={o.title}
                className="overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-luxe"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={o.img}
                    alt={o.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-gradient-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[oklch(0.18_0.04_240)]">
                    −{o.discount}%
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-3xl">{o.title}</h3>
                  <div className="mt-3 gold-divider" />
                  <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                    {o.includes.map((i) => (
                      <li key={i}>· {i}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <Countdown days={o.days} />
                    <a
                      href={whatsappLink(
                        `Hello Panorama Resort,\n\nI'd like to book the "${o.title}" package.\n\nPlease send me details.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[oklch(0.18_0.04_240)] px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-gradient-gold hover:text-[oklch(0.18_0.04_240)]"
                    >
                      Claim Offer
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

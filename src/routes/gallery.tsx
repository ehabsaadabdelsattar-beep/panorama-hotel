import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { X } from "lucide-react";
import beach from "@/assets/beach.jpg";
import pool from "@/assets/pool.jpg";
import dining from "@/assets/dining.jpg";
import spa from "@/assets/spa.jpg";
import aquapark from "@/assets/aquapark.jpg";
import romantic from "@/assets/romantic.jpg";
import seaview from "@/assets/room-seaview.jpg";
import honeymoon from "@/assets/room-honeymoon.jpg";
import family from "@/assets/room-family.jpg";
import diving from "@/assets/diving.jpg";
import hero from "@/assets/hero-resort.jpg";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — Panorama Hotels" },
      {
        name: "description",
        content: "Cinematic moments from Panorama Hotels Sharm El Sheikh.",
      },
      { property: "og:title", content: "Gallery — Panorama Hotels" },
      { property: "og:description", content: "Moments from the resort." },
      { property: "og:image", content: hero },
      { property: "twitter:image", content: hero },
    ],
  }),
});

const items = [
  { src: hero, cat: "Resort", span: "row-span-2" },
  { src: beach, cat: "Beach" },
  { src: pool, cat: "Pools" },
  { src: dining, cat: "Restaurants", span: "row-span-2" },
  { src: spa, cat: "Spa" },
  { src: aquapark, cat: "Events" },
  { src: romantic, cat: "Night" },
  { src: seaview, cat: "Rooms" },
  { src: honeymoon, cat: "Rooms" },
  { src: family, cat: "Rooms" },
  { src: diving, cat: "Experiences" },
];

function GalleryPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      <PageHero
        image={hero}
        eyebrow="Gallery"
        title="Through Our Lens"
        subtitle="A visual story of the resort, the sea, and the moments in between."
      />
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4">
            {items.map((it, i) => (
              <button
                key={i}
                onClick={() => setOpen(it.src)}
                className={`group relative overflow-hidden rounded-2xl ${it.span ?? ""}`}
              >
                <img
                  src={it.src}
                  alt={it.cat}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/40" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-foreground opacity-0 transition group-hover:opacity-100">
                  {it.cat}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6 animate-fade-up"
        >
          <button
            className="absolute right-6 top-6 text-white"
            aria-label="Close"
          >
            <X />
          </button>
          <img
            src={open}
            alt=""
            className="max-h-[90vh] max-w-[95vw] rounded-2xl object-contain"
          />
        </div>
      )}
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import dining from "@/assets/dining.jpg";
import pool from "@/assets/pool.jpg";
import beach from "@/assets/beach.jpg";
import romantic from "@/assets/romantic.jpg";

export const Route = createFileRoute("/dining")({
  component: DiningPage,
  head: () => ({
    meta: [
      { title: "Dining — Panorama Hotels Sharm El Sheikh" },
      {
        name: "description",
        content:
          "Fine dining, beach lounges and pool bars at Panorama Hotels. A taste of the Red Sea.",
      },
      { property: "og:title", content: "Dining — Panorama Hotels" },
      { property: "og:description", content: "A taste of the Red Sea." },
      { property: "og:image", content: dining },
      { property: "twitter:image", content: dining },
    ],
  }),
});

const venues = [
  {
    img: dining,
    name: "Panorama Grill",
    tag: "Fine Dining",
    desc: "Mediterranean and Red Sea cuisine served under the stars on our seafront terrace.",
  },
  {
    img: pool,
    name: "Azure Pool Bar",
    tag: "Pool Side",
    desc: "Refreshing cocktails, light bites and turquoise views all day long.",
  },
  {
    img: beach,
    name: "Coral Beach Lounge",
    tag: "Beach Dining",
    desc: "Toes in the sand, fresh seafood, and the rhythm of the waves.",
  },
  {
    img: romantic,
    name: "Sunset Rooftop",
    tag: "Romantic Dinner",
    desc: "A private candlelit dinner above the sea for two.",
  },
];

function DiningPage() {
  return (
    <>
      <PageHero
        image={dining}
        eyebrow="Dining"
        title="A Taste of the Red Sea"
        subtitle="Where every meal is a moment, and every flavor a destination."
      />
      <section className="bg-[oklch(0.14_0.03_240)] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-2">
            {venues.map((v) => (
              <article key={v.name} className="group">
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src={v.img}
                    alt={v.name}
                    loading="lazy"
                    className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-[11px] uppercase tracking-[0.35em] text-gold">
                    {v.tag}
                  </p>
                  <h3 className="mt-2 font-display text-3xl">{v.name}</h3>
                  <p className="mt-3 max-w-md text-sm text-white/70">
                    {v.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

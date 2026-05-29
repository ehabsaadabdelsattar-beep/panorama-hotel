import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import aquapark from "@/assets/aquapark.jpg";
import diving from "@/assets/diving.jpg";
import romantic from "@/assets/romantic.jpg";
import beach from "@/assets/beach.jpg";
import pool from "@/assets/pool.jpg";
import spa from "@/assets/spa.jpg";

export const Route = createFileRoute("/experiences")({
  component: ExperiencesPage,
  head: () => ({
    meta: [
      { title: "Experiences — Panorama Hotels" },
      {
        name: "description",
        content:
          "Aqua park, diving, yacht tours, desert safari, live shows and more at Panorama Hotels Sharm El Sheikh.",
      },
      { property: "og:title", content: "Experiences — Panorama Hotels" },
      {
        property: "og:description",
        content: "Adventure, entertainment and quiet moments.",
      },
      { property: "og:image", content: aquapark },
      { property: "twitter:image", content: aquapark },
    ],
  }),
});

const items = [
  {
    img: aquapark,
    title: "Aqua Park",
    text: "Twisting slides, lazy rivers and family pools.",
  },
  {
    img: diving,
    title: "Diving Trips",
    text: "World-class reefs of the Red Sea.",
  },
  {
    img: beach,
    title: "Desert Safari",
    text: "Sand dunes, bedouin tea and starlit skies.",
  },
  {
    img: romantic,
    title: "Yacht Tours",
    text: "Private cruises along the coast.",
  },
  {
    img: pool,
    title: "Live Shows",
    text: "Evening entertainment in our amphitheater.",
  },
  {
    img: spa,
    title: "Kids Club",
    text: "Daily activities for our youngest guests.",
  },
];

function ExperiencesPage() {
  return (
    <>
      <PageHero
        image={aquapark}
        eyebrow="Experiences"
        title="A World of Discovery"
        subtitle="From the depths of the Red Sea to the silence of the desert."
      />
      <section className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <article
                key={it.title}
                className="group relative h-[420px] overflow-hidden rounded-3xl shadow-soft"
              >
                <img
                  src={it.img}
                  alt={it.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <h3 className="font-display text-2xl">{it.title}</h3>
                  <p className="mt-2 text-sm text-white/80">{it.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

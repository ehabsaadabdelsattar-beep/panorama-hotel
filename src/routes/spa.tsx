import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SectionTitle } from "@/components/site/SectionTitle";
import { Flower2, Flame, Droplets, Sparkles, Leaf, Heart } from "lucide-react";
import spa from "@/assets/spa.jpg";

export const Route = createFileRoute("/spa")({
  component: SpaPage,
  head: () => ({
    meta: [
      { title: "Spa & Wellness — Panorama Hotels" },
      {
        name: "description",
        content:
          "Massage, sauna, hammam and serene wellness rituals at Panorama Spa, Sharm El Sheikh.",
      },
      { property: "og:title", content: "Spa & Wellness — Panorama Hotels" },
      { property: "og:description", content: "A calm sanctuary by the sea." },
      { property: "og:image", content: spa },
      { property: "twitter:image", content: spa },
    ],
  }),
});

const treatments = [
  {
    icon: Flower2,
    title: "Signature Massage",
    desc: "A 90-minute escape into deep stillness.",
  },
  {
    icon: Flame,
    title: "Sauna & Hammam",
    desc: "Heat rituals inspired by ancient traditions.",
  },
  {
    icon: Droplets,
    title: "Steam Room",
    desc: "Aromatic eucalyptus steam for full renewal.",
  },
  {
    icon: Sparkles,
    title: "Beauty Treatments",
    desc: "Facials and care from natural ingredients.",
  },
  {
    icon: Leaf,
    title: "Relaxation Lounges",
    desc: "Quiet sanctuaries with tea and silence.",
  },
  {
    icon: Heart,
    title: "Couples Retreat",
    desc: "Private suite rituals designed for two.",
  },
];

function SpaPage() {
  return (
    <>
      <PageHero
        image={spa}
        eyebrow="Spa & Wellness"
        title="Stillness, by the Sea"
        subtitle="A sanctuary where time slows and the senses awaken."
      />
      <section className="bg-sand py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <SectionTitle eyebrow="Rituals" title="A menu of quiet luxuries" />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {treatments.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-3xl bg-card/70 p-8 backdrop-blur transition hover:shadow-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-gold text-[oklch(0.18_0.04_240)]">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

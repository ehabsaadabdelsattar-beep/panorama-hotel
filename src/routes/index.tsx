import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Waves,
  Umbrella,
  Sparkles,
  Users,
  Plane,
  Wind,
  BedDouble,
  Wifi,
  ArrowRight,
  Star,
  MessageCircle,
  Mail,
} from "lucide-react";
import hero from "@/assets/hero-resort.jpg";
import beach from "@/assets/beach.jpg";
import pool from "@/assets/pool.jpg";
import dining from "@/assets/dining.jpg";
import spa from "@/assets/spa.jpg";
import aquapark from "@/assets/aquapark.jpg";
import romantic from "@/assets/romantic.jpg";
import diving from "@/assets/diving.jpg";
import seaview from "@/assets/room-seaview.jpg";
import honeymoon from "@/assets/room-honeymoon.jpg";
import family from "@/assets/room-family.jpg";
import { SectionTitle } from "@/components/site/SectionTitle";
import {
  defaultBookingMessage,
  roomBookingMessage,
  whatsappLink,
  CONTACT_EMAIL,
} from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      {
        title: "Panorama Hotels — Luxury Beachfront Resort in Sharm El Sheikh",
      },
      {
        name: "description",
        content:
          "Experience luxury on the Red Sea. Beachfront escapes, fine dining, spa, aqua park and unforgettable moments at Panorama Hotels.",
      },
      { property: "og:title", content: "Panorama Hotels — Sharm El Sheikh" },
      {
        property: "og:description",
        content: "Cinematic luxury on the Red Sea. Book your escape today.",
      },
      { property: "og:image", content: hero },
      { property: "twitter:image", content: hero },
    ],
  }),
});

const amenities = [
  { icon: Umbrella, label: "Private Beach" },
  { icon: Waves, label: "Aqua Park" },
  { icon: Sparkles, label: "Spa & Wellness" },
  { icon: Users, label: "Family Friendly" },
  { icon: Plane, label: "Airport Transfer" },
  { icon: BedDouble, label: "Sea View Rooms" },
  { icon: Wind, label: "All Inclusive" },
  { icon: Wifi, label: "Free WiFi" },
];

const experiences = [
  {
    img: romantic,
    title: "Romantic Escape",
    text: "Sunsets, candlelit dinners and curated moments for two.",
  },
  {
    img: family,
    title: "Family Vacation",
    text: "Aqua park thrills, kids clubs and spacious family suites.",
  },
  {
    img: diving,
    title: "Adventure & Diving",
    text: "World-class reefs minutes from your private beach.",
  },
  {
    img: spa,
    title: "Wellness & Relaxation",
    text: "Spa rituals, sauna and quiet sanctuaries by the sea.",
  },
];

const HERO_ROOM_TO_UNIT: Record<string, string> = {
  "Deluxe Sea View": "deluxe-sea-view",
  "Honeymoon Suite": "honeymoon-suite",
  "Family Suite": "family-suite",
  "Pool View": "pool-view-deluxe",
};

const rooms = [
  {
    img: seaview,
    name: "Deluxe Sea View",
    size: "42 m²",
    guests: "2 Guests",
    price: 180,
  },
  {
    img: honeymoon,
    name: "Honeymoon Suite",
    size: "65 m²",
    guests: "2 Guests",
    price: 320,
  },
  {
    img: family,
    name: "Family Suite",
    size: "72 m²",
    guests: "4 Guests",
    price: 280,
  },
];

const dineSpots = [
  { img: dining, title: "Panorama Grill", tag: "Fine Dining" },
  { img: pool, title: "Azure Pool Bar", tag: "Pool Side" },
  { img: beach, title: "Coral Beach Lounge", tag: "Beach Dining" },
];

const reviews = [
  {
    name: "Sophia R.",
    from: "Google",
    text: "An absolute paradise. The service, food and views were unmatched. We will be back every year.",
  },
  {
    name: "Mohamed A.",
    from: "TripAdvisor",
    text: "From the moment we arrived, every detail felt curated. The honeymoon suite was a dream.",
  },
  {
    name: "Elena V.",
    from: "Google",
    text: "Kids loved the aqua park, we loved the spa and the beach. Panorama is the perfect family resort.",
  },
];

function Home() {
  return (
    <>
      <Hero />
      <Why />
      <Experiences />
      <Rooms />
      <Dining />
      <Reviews />
      <Gallery />
      <CTA />
    </>
  );
}

function Hero() {
  const [form, setForm] = useState({
    checkin: "",
    checkout: "",
    guests: "2",
    room: "Deluxe Sea View",
  });
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src={hero}
        alt="Panorama Hotels Sharm El Sheikh"
        className="absolute inset-0 h-full w-full object-cover animate-zoom-slow"
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-40 text-center text-white">
        <p className="mb-5 text-[11px] uppercase tracking-[0.5em] text-gold animate-fade-up">
          Panorama Hotels · Sharm El Sheikh
        </p>
        <h1 className="font-display text-5xl leading-[1.05] text-balance md:text-6xl lg:text-7xl animate-fade-up">
          Experience Luxury in the
          <br />
          Heart of Sharm El Sheikh
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-white/85 md:text-lg animate-fade-up">
          Beachfront escapes, premium comfort, and unforgettable Red Sea
          experiences.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] shadow-luxe transition hover:opacity-90"
          >
            <MessageCircle className="size-4" /> احجز الآن
          </Link>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white backdrop-blur transition hover:bg-white/10"
          >
            Explore Rooms <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      {/* Booking card */}
      <div className="absolute inset-x-4 bottom-6 z-10 md:inset-x-auto md:left-1/2 md:bottom-10 md:-translate-x-1/2 md:w-[min(960px,90vw)]">
        <div className="glass rounded-2xl p-4 text-white shadow-luxe md:p-5">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <Field
              label="Check-in"
              type="date"
              value={form.checkin}
              onChange={(v) => setForm({ ...form, checkin: v })}
            />
            <Field
              label="Check-out"
              type="date"
              value={form.checkout}
              onChange={(v) => setForm({ ...form, checkout: v })}
            />
            <Field
              label="Guests"
              value={form.guests}
              onChange={(v) => setForm({ ...form, guests: v })}
              options={["1", "2", "3", "4", "5", "6"]}
            />
            <Field
              label="Room Type"
              value={form.room}
              onChange={(v) => setForm({ ...form, room: v })}
              options={[
                "Deluxe Sea View",
                "Honeymoon Suite",
                "Family Suite",
                "Pool View",
              ]}
            />
            <Link
              to="/booking"
              search={{
                type: "room",
                unit: HERO_ROOM_TO_UNIT[form.room] ?? "deluxe-sea-view",
              }}
              className="col-span-2 inline-flex items-center justify-center rounded-xl bg-gradient-gold px-5 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90 md:col-span-1"
            >
              تحقق من التوفر
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  options?: string[];
}) {
  return (
    <label className="block text-left">
      <span className="block text-[10px] uppercase tracking-[0.25em] text-white/70">
        {label}
      </span>
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full bg-transparent text-sm font-medium text-white focus:outline-none"
        >
          {options.map((o) => (
            <option key={o} value={o} className="text-foreground">
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full bg-transparent text-sm font-medium text-white placeholder:text-white/50 focus:outline-none [color-scheme:dark]"
        />
      )}
    </label>
  );
}

function Why() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Why Panorama"
          title="An invitation to the extraordinary"
          description="Every detail crafted for an effortless, unforgettable Red Sea escape."
        />
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {amenities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group rounded-2xl border border-border bg-card p-8 text-center transition hover:-translate-y-1 hover:shadow-luxe"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold text-[oklch(0.18_0.04_240)] transition group-hover:scale-110">
                <Icon className="size-6" />
              </div>
              <p className="mt-5 text-sm font-medium tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experiences() {
  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="The Resort Experience"
          title="Four ways to fall in love with the Red Sea"
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {experiences.map((e) => (
            <article
              key={e.title}
              className="group relative h-[420px] overflow-hidden rounded-3xl shadow-soft"
            >
              <img
                src={e.img}
                alt={e.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.04_240)/0.9] via-[oklch(0.1_0.04_240)/0.3] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <h3 className="font-display text-3xl">{e.title}</h3>
                <p className="mt-2 max-w-md text-sm text-white/80">{e.text}</p>
                <Link
                  to="/experiences"
                  className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold"
                >
                  Discover <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rooms() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Rooms & Suites"
          title="Sanctuaries above the sea"
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {rooms.map((r) => (
            <article
              key={r.name}
              className="group overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-luxe"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={r.img}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl">{r.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {r.size} · {r.guests}
                </p>
                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <span className="text-xs text-muted-foreground">From</span>
                    <p className="font-display text-3xl text-[oklch(0.28_0.06_240)]">
                      ${r.price}
                      <span className="text-sm text-muted-foreground">
                        {" "}
                        /night
                      </span>
                    </p>
                  </div>
                  <Link
                    to="/booking"
                    search={{ type: "room", unit: HERO_ROOM_TO_UNIT[r.name] }}
                    className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.18_0.04_240)] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-gradient-gold hover:text-[oklch(0.18_0.04_240)]"
                  >
                    احجز
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground hover:text-gold"
          >
            View All Rooms <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Dining() {
  return (
    <section className="bg-[oklch(0.14_0.03_240)] py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Dining"
          title="A taste of the Red Sea"
          description="From sunlit beachside lounges to candlelit fine dining, every meal is a moment."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {dineSpots.map((d) => (
            <article
              key={d.title}
              className="group relative h-[460px] overflow-hidden rounded-3xl"
            >
              <img
                src={d.img}
                alt={d.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
                  {d.tag}
                </p>
                <h3 className="mt-2 font-display text-2xl">{d.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="Guest Stories"
          title="Loved by travelers worldwide"
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-3xl bg-card p-8 shadow-soft"
            >
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-lg leading-relaxed">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {r.name} · {r.from}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = [beach, pool, dining, spa, aquapark, romantic];
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionTitle
          eyebrow="@panoramahotels"
          title="Moments from the resort"
        />
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {imgs.map((src, i) => (
            <Link
              to="/gallery"
              key={i}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={beach}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-[oklch(0.18_0.04_240)/0.7]"
        style={{ backgroundColor: "oklch(0.18 0.04 240 / 0.75)" }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center text-white md:py-36">
        <p className="text-[11px] uppercase tracking-[0.4em] text-gold">
          Ready when you are
        </p>
        <h2 className="mt-4 font-display text-4xl text-balance md:text-6xl">
          Book Your Red Sea Escape Today
        </h2>
        <div className="mx-auto mt-6 gold-divider" />
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink(defaultBookingMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)]"
          >
            <MessageCircle className="size-4" /> WhatsApp Booking
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-white/10"
          >
            <Mail className="size-4" /> Send Email Inquiry
          </a>
        </div>
      </div>
    </section>
  );
}

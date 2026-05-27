import { I as jsxRuntimeExports, Q as reactExports } from "./server-CgKU1aiQ.js";
import { e as createLucideIcon, h as hero, b as MessageCircle, w as whatsappLink, f as defaultBookingMessage, L as Link, r as romantic, k as spa, s as seaview, i as roomBookingMessage, g as dining, p as pool, d as beach, c as aquapark, C as CONTACT_EMAIL, M as Mail } from "./router-B4dKUorL.js";
import { d as diving } from "./diving-383IzOTO.js";
import { h as honeymoon } from "./room-honeymoon--KcfzjUx.js";
import { f as family } from "./room-family-A6ypH9qP.js";
import { S as SectionTitle, a as Sparkles } from "./SectionTitle-BvLgGBzg.js";
import { W as Waves, U as Users } from "./waves-DI9vc5tr.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$6 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$6);
const __iconNode$5 = [
  ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", key: "1k78r4" }],
  ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "fb3tl2" }],
  ["path", { d: "M12 4v6", key: "1dcgq2" }],
  ["path", { d: "M2 18h20", key: "ajqnye" }]
];
const BedDouble = createLucideIcon("bed-double", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
      key: "1v9wt8"
    }
  ]
];
const Plane = createLucideIcon("plane", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$3);
const __iconNode$2 = [
  ["path", { d: "M12 13v7a2 2 0 0 0 4 0", key: "rpgb42" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  [
    "path",
    {
      d: "M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z",
      key: "124nyo"
    }
  ]
];
const Umbrella = createLucideIcon("umbrella", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
];
const Wifi = createLucideIcon("wifi", __iconNode$1);
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
const amenities = [{
  icon: Umbrella,
  label: "Private Beach"
}, {
  icon: Waves,
  label: "Aqua Park"
}, {
  icon: Sparkles,
  label: "Spa & Wellness"
}, {
  icon: Users,
  label: "Family Friendly"
}, {
  icon: Plane,
  label: "Airport Transfer"
}, {
  icon: BedDouble,
  label: "Sea View Rooms"
}, {
  icon: Wind,
  label: "All Inclusive"
}, {
  icon: Wifi,
  label: "Free WiFi"
}];
const experiences = [{
  img: romantic,
  title: "Romantic Escape",
  text: "Sunsets, candlelit dinners and curated moments for two."
}, {
  img: family,
  title: "Family Vacation",
  text: "Aqua park thrills, kids clubs and spacious family suites."
}, {
  img: diving,
  title: "Adventure & Diving",
  text: "World-class reefs minutes from your private beach."
}, {
  img: spa,
  title: "Wellness & Relaxation",
  text: "Spa rituals, sauna and quiet sanctuaries by the sea."
}];
const rooms = [{
  img: seaview,
  name: "Deluxe Sea View",
  size: "42 m²",
  guests: "2 Guests",
  price: 180
}, {
  img: honeymoon,
  name: "Honeymoon Suite",
  size: "65 m²",
  guests: "2 Guests",
  price: 320
}, {
  img: family,
  name: "Family Suite",
  size: "72 m²",
  guests: "4 Guests",
  price: 280
}];
const dineSpots = [{
  img: dining,
  title: "Panorama Grill",
  tag: "Fine Dining"
}, {
  img: pool,
  title: "Azure Pool Bar",
  tag: "Pool Side"
}, {
  img: beach,
  title: "Coral Beach Lounge",
  tag: "Beach Dining"
}];
const reviews = [{
  name: "Sophia R.",
  from: "Google",
  text: "An absolute paradise. The service, food and views were unmatched. We will be back every year."
}, {
  name: "Mohamed A.",
  from: "TripAdvisor",
  text: "From the moment we arrived, every detail felt curated. The honeymoon suite was a dream."
}, {
  name: "Elena V.",
  from: "Google",
  text: "Kids loved the aqua park, we loved the spa and the beach. Panorama is the perfect family resort."
}];
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Why, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Experiences, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Rooms, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dining, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Reviews, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Gallery, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CTA, {})
  ] });
}
function Hero() {
  const [form, setForm] = reactExports.useState({
    checkin: "",
    checkout: "",
    guests: "2",
    room: "Deluxe Sea View"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex min-h-screen items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hero, alt: "Panorama Hotels Sharm El Sheikh", className: "absolute inset-0 h-full w-full object-cover animate-zoom-slow" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-hero-overlay" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto w-full max-w-6xl px-6 pt-32 pb-40 text-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-5 text-[11px] uppercase tracking-[0.5em] text-gold animate-fade-up", children: "Panorama Hotels · Sharm El Sheikh" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl leading-[1.05] text-balance md:text-6xl lg:text-7xl animate-fade-up", children: [
        "Experience Luxury in the",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        "Heart of Sharm El Sheikh"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-2xl text-base text-white/85 md:text-lg animate-fade-up", children: "Beachfront escapes, premium comfort, and unforgettable Red Sea experiences." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap items-center justify-center gap-4 animate-fade-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappLink(defaultBookingMessage), target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] shadow-luxe transition hover:opacity-90", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-4" }),
          " Book on WhatsApp"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/rooms", className: "inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white backdrop-blur transition hover:bg-white/10", children: [
          "Explore Rooms ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-4 bottom-6 z-10 md:inset-x-auto md:left-1/2 md:bottom-10 md:-translate-x-1/2 md:w-[min(960px,90vw)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-4 text-white shadow-luxe md:p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Check-in", type: "date", value: form.checkin, onChange: (v) => setForm({
        ...form,
        checkin: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Check-out", type: "date", value: form.checkout, onChange: (v) => setForm({
        ...form,
        checkout: v
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Guests", value: form.guests, onChange: (v) => setForm({
        ...form,
        guests: v
      }), options: ["1", "2", "3", "4", "5", "6"] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Room Type", value: form.room, onChange: (v) => setForm({
        ...form,
        room: v
      }), options: ["Deluxe Sea View", "Honeymoon Suite", "Family Suite", "Pool View"] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(`Hello Panorama Resort,

I would like to check availability.

Check-in: ${form.checkin}
Check-out: ${form.checkout}
Guests: ${form.guests}
Room Type: ${form.room}

Please send me the best offer.`), target: "_blank", rel: "noreferrer", className: "col-span-2 inline-flex items-center justify-center rounded-xl bg-gradient-gold px-5 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90 md:col-span-1", children: "Check Availability" })
    ] }) }) })
  ] });
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  options
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block text-left", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] uppercase tracking-[0.25em] text-white/70", children: label }),
    options ? /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value, onChange: (e) => onChange(e.target.value), className: "mt-1 w-full bg-transparent text-sm font-medium text-white focus:outline-none", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, className: "text-foreground", children: o }, o)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, onChange: (e) => onChange(e.target.value), className: "mt-1 w-full bg-transparent text-sm font-medium text-white placeholder:text-white/50 focus:outline-none [color-scheme:dark]" })
  ] });
}
function Why() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "Why Panorama", title: "An invitation to the extraordinary", description: "Every detail crafted for an effortless, unforgettable Red Sea escape." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid grid-cols-2 gap-4 md:grid-cols-4", children: amenities.map(({
      icon: Icon,
      label
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group rounded-2xl border border-border bg-card p-8 text-center transition hover:-translate-y-1 hover:shadow-luxe", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold text-[oklch(0.18_0.04_240)] transition group-hover:scale-110", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-6" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-sm font-medium tracking-wide", children: label })
    ] }, label)) })
  ] }) });
}
function Experiences() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "The Resort Experience", title: "Four ways to fall in love with the Red Sea" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-6 md:grid-cols-2", children: experiences.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group relative h-[420px] overflow-hidden rounded-3xl shadow-soft", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: e.img, alt: e.title, loading: "lazy", className: "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.04_240)/0.9] via-[oklch(0.1_0.04_240)/0.3] to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-8 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl", children: e.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 max-w-md text-sm text-white/80", children: e.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/experiences", className: "mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold", children: [
          "Discover ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
        ] })
      ] })
    ] }, e.title)) })
  ] }) });
}
function Rooms() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "Rooms & Suites", title: "Sanctuaries above the sea" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-8 md:grid-cols-3", children: rooms.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-luxe", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-72 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: r.img, alt: r.name, loading: "lazy", className: "h-full w-full object-cover transition duration-700 group-hover:scale-110" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl", children: r.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground", children: [
          r.size,
          " · ",
          r.guests
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-end justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "From" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-3xl text-[oklch(0.28_0.06_240)]", children: [
              "$",
              r.price,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: " /night" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(roomBookingMessage(r.name)), target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 rounded-full bg-[oklch(0.18_0.04_240)] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-gradient-gold hover:text-[oklch(0.18_0.04_240)]", children: "Book" })
        ] })
      ] })
    ] }, r.name)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/rooms", className: "inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground hover:text-gold", children: [
      "View All Rooms ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
    ] }) })
  ] }) });
}
function Dining() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[oklch(0.14_0.03_240)] py-24 text-white md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "Dining", title: "A taste of the Red Sea", description: "From sunlit beachside lounges to candlelit fine dining, every meal is a moment." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-6 md:grid-cols-3", children: dineSpots.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group relative h-[460px] overflow-hidden rounded-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: d.img, alt: d.title, loading: "lazy", className: "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.3em] text-gold", children: d.tag }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-2xl", children: d.title })
      ] })
    ] }, d.title)) })
  ] }) });
}
function Reviews() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "Guest Stories", title: "Loved by travelers worldwide" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-6 md:grid-cols-3", children: reviews.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "rounded-3xl bg-card p-8 shadow-soft", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 text-gold", children: Array.from({
        length: 5
      }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "size-4 fill-current" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "mt-5 font-display text-lg leading-relaxed", children: [
        "“",
        r.text,
        "”"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground", children: [
        r.name,
        " · ",
        r.from
      ] })
    ] }, r.name)) })
  ] }) });
}
function Gallery() {
  const imgs = [beach, pool, dining, spa, aquapark, romantic];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24 md:py-32", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { eyebrow: "@panoramahotels", title: "Moments from the resort" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6", children: imgs.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/gallery", className: "group relative aspect-square overflow-hidden rounded-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", loading: "lazy", className: "h-full w-full object-cover transition duration-700 group-hover:scale-110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 transition group-hover:bg-black/30" })
    ] }, i)) })
  ] }) });
}
function CTA() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: beach, alt: "", className: "absolute inset-0 h-full w-full object-cover" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[oklch(0.18_0.04_240)/0.7]", style: {
      backgroundColor: "oklch(0.18 0.04 240 / 0.75)"
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-4xl px-6 py-28 text-center text-white md:py-36", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.4em] text-gold", children: "Ready when you are" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-display text-4xl text-balance md:text-6xl", children: "Book Your Red Sea Escape Today" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-6 gold-divider" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap items-center justify-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappLink(defaultBookingMessage), target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-4" }),
          " WhatsApp Booking"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${CONTACT_EMAIL}`, className: "inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-white/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "size-4" }),
          " Send Email Inquiry"
        ] })
      ] })
    ] })
  ] });
}
export {
  Home as component
};

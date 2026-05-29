import { J as jsxRuntimeExports } from "./server-2wN04Kzo.js";
import { g as createLucideIcon, s as seaview, p as pool, L as Link, w as whatsappLink, k as roomBookingMessage } from "./router-Bgcc6Sin.js";
import { P as PageHero } from "./PageHero-CRgyoYH9.js";
import { h as honeymoon } from "./room-honeymoon--KcfzjUx.js";
import { f as family } from "./room-family-A6ypH9qP.js";
import { U as Users } from "./users-B_WkbaMe.js";
import { W as Waves } from "./waves-CTSkk3Cn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$1 = [
  ["path", { d: "M2 4v16", key: "vw9hq8" }],
  ["path", { d: "M2 8h18a2 2 0 0 1 2 2v10", key: "1dgv2r" }],
  ["path", { d: "M2 17h20", key: "18nfp3" }],
  ["path", { d: "M6 8v9", key: "1yriud" }]
];
const Bed = createLucideIcon("bed", __iconNode$1);
const __iconNode = [
  ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
  ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
  ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
  ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
];
const Maximize = createLucideIcon("maximize", __iconNode);
const rooms = [{
  id: "deluxe-sea-view",
  img: seaview,
  name: "Deluxe Sea View",
  size: "42 m²",
  guests: "2 Guests",
  bed: "King",
  price: 180,
  desc: "Floor-to-ceiling windows frame an uninterrupted view of the Red Sea. A serene retreat with marble bath and private balcony.",
  amenities: ["Sea View", "Balcony", "King Bed", "Marble Bath", "Mini Bar", "Smart TV"]
}, {
  id: "honeymoon-suite",
  img: honeymoon,
  name: "Honeymoon Suite",
  size: "65 m²",
  guests: "2 Guests",
  bed: "King",
  price: 320,
  desc: "A romantic sanctuary with a private plunge pool, candlelit terrace and unobstructed sunset views.",
  amenities: ["Private Pool", "Sunset Terrace", "Rose Turndown", "Champagne", "Spa Bath", "Butler"]
}, {
  id: "family-suite",
  img: family,
  name: "Family Suite",
  size: "72 m²",
  guests: "4 Guests",
  bed: "1 King + 2 Twin",
  price: 280,
  desc: "Two interconnected bedrooms and a spacious lounge with sea view balcony — perfect for families.",
  amenities: ["Two Bedrooms", "Sea View", "Kids Amenities", "Sofa Bed", "Mini Bar", "Smart TV"]
}, {
  id: "pool-view-deluxe",
  img: pool,
  name: "Pool View Deluxe",
  size: "38 m²",
  guests: "2 Guests",
  bed: "King",
  price: 150,
  desc: "Step from your private terrace into a turquoise garden of pools and palms.",
  amenities: ["Pool View", "Terrace", "King Bed", "Rain Shower", "Mini Bar", "Free WiFi"]
}];
function RoomsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: seaview, eyebrow: "Rooms & Suites", title: "Sanctuaries Above the Sea", subtitle: "Each room is a quiet retreat, designed for those who notice the details." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl space-y-20 px-6 lg:px-10", children: rooms.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: `grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl shadow-luxe", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: r.img, alt: r.name, loading: "lazy", className: "h-[460px] w-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] uppercase tracking-[0.35em] text-gold", children: [
          "From $",
          r.price,
          " / night"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 font-display text-4xl md:text-5xl", children: r.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 gold-divider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-muted-foreground", children: r.desc }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap gap-5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize, { className: "size-4 text-gold" }),
            " ",
            r.size
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "size-4 text-gold" }),
            " ",
            r.guests
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bed, { className: "size-4 text-gold" }),
            " ",
            r.bed
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Waves, { className: "size-4 text-gold" }),
            " Sea Nearby"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 grid grid-cols-2 gap-2 text-sm text-muted-foreground", children: r.amenities.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
          "· ",
          a
        ] }, a)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", search: {
            type: "room",
            unit: r.id
          }, className: "inline-flex items-center justify-center rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] shadow-soft transition hover:opacity-90", children: "احجز الآن" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(roomBookingMessage(r.name)), target: "_blank", rel: "noreferrer", className: "inline-flex items-center justify-center rounded-full border border-input px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] transition hover:bg-secondary", children: "واتساب سريع" })
        ] })
      ] })
    ] }, r.name)) }) })
  ] });
}
export {
  RoomsPage as component
};

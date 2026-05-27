import { Q as reactExports, I as jsxRuntimeExports } from "./server-CgKU1aiQ.js";
import { P as PageHero } from "./PageHero-DjXl51jt.js";
import { e as createLucideIcon, p as pool, b as MessageCircle, w as whatsappLink, C as CONTACT_EMAIL, M as Mail, s as seaview } from "./router-B4dKUorL.js";
import { h as honeymoon } from "./room-honeymoon--KcfzjUx.js";
import { f as family } from "./room-family-A6ypH9qP.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$3 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$3);
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
];
const Ban = createLucideIcon("ban", __iconNode$2);
const __iconNode$1 = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode$1);
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
const trust = [{
  icon: BadgeCheck,
  label: "Best Price Guarantee"
}, {
  icon: Ban,
  label: "Free Cancellation"
}, {
  icon: Headphones,
  label: "Instant Support"
}, {
  icon: ShieldCheck,
  label: "Secure Booking"
}];
function BookingPage() {
  const [f, setF] = reactExports.useState({
    checkin: "",
    checkout: "",
    guests: "2",
    room: "Deluxe Sea View",
    name: "",
    phone: ""
  });
  const msg = `Hello Panorama Resort,

I would like to book a stay.

Name: ${f.name}
Phone: ${f.phone}
Check-in: ${f.checkin}
Check-out: ${f.checkout}
Guests: ${f.guests}
Room Type: ${f.room}

Please send me the best offer.`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: pool, eyebrow: "Reservation", title: "Book Your Escape", subtitle: "A simple, elegant way to plan your Red Sea stay." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_1fr] lg:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-card p-8 shadow-luxe md:p-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Reservation details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 gold-divider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid gap-4 md:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Full Name", value: f.name, onChange: (v) => setF({
            ...f,
            name: v
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phone", value: f.phone, onChange: (v) => setF({
            ...f,
            phone: v
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Check-in", type: "date", value: f.checkin, onChange: (v) => setF({
            ...f,
            checkin: v
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Check-out", type: "date", value: f.checkout, onChange: (v) => setF({
            ...f,
            checkout: v
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Guests", value: f.guests, onChange: (v) => setF({
            ...f,
            guests: v
          }), options: ["1", "2", "3", "4", "5", "6"] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Room Type", value: f.room, onChange: (v) => setF({
            ...f,
            room: v
          }), options: ["Deluxe Sea View", "Honeymoon Suite", "Family Suite", "Pool View Deluxe"] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappLink(msg), target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-4" }),
            " Book via WhatsApp"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${CONTACT_EMAIL}?subject=Reservation Inquiry&body=${encodeURIComponent(msg)}`, className: "inline-flex items-center gap-2 rounded-full border border-input bg-background px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-foreground transition hover:bg-secondary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "size-4" }),
            " Send Inquiry"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(msg), target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 rounded-full bg-[oklch(0.18_0.04_240)] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-[oklch(0.24_0.05_240)]", children: "Continue Online Booking" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid grid-cols-2 gap-4 md:grid-cols-4", children: trust.map(({
          icon: Icon,
          label
        }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 rounded-2xl bg-secondary/50 p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] uppercase tracking-[0.18em] text-muted-foreground", children: label })
        ] }, label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "space-y-4", children: [seaview, honeymoon, family].map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl shadow-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", loading: "lazy", className: "h-52 w-full object-cover" }) }, i)) })
    ] }) })
  ] });
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  options
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: label }),
    options ? /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value, onChange: (e) => onChange(e.target.value), className: "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none", children: options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type, value, onChange: (e) => onChange(e.target.value), className: "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
export {
  BookingPage as component
};

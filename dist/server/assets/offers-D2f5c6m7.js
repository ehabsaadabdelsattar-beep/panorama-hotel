import { I as jsxRuntimeExports, Q as reactExports } from "./server-CgKU1aiQ.js";
import { P as PageHero } from "./PageHero-DjXl51jt.js";
import { r as romantic, d as beach, p as pool, w as whatsappLink } from "./router-B4dKUorL.js";
import { f as family } from "./room-family-A6ypH9qP.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const offers = [{
  img: romantic,
  title: "Honeymoon Escape",
  discount: 25,
  includes: ["5 nights stay", "Private dinner", "Couples spa", "Sunset cruise"],
  days: 7
}, {
  img: beach,
  title: "Summer Getaway",
  discount: 30,
  includes: ["All-inclusive", "Aqua park access", "Free transfer", "Late checkout"],
  days: 14
}, {
  img: family,
  title: "Family Package",
  discount: 20,
  includes: ["Kids stay free", "Family suite", "Daily activities", "Beach cabana"],
  days: 10
}, {
  img: pool,
  title: "All Inclusive Plus",
  discount: 35,
  includes: ["All meals", "Premium drinks", "Spa credit", "Excursion"],
  days: 5
}];
function Countdown({
  days
}) {
  const [t, setT] = reactExports.useState({
    d: days,
    h: 12,
    m: 0,
    s: 0
  });
  reactExports.useEffect(() => {
    const i = setInterval(() => {
      setT((p) => {
        let {
          d,
          h,
          m,
          s
        } = p;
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
        return {
          d,
          h,
          m,
          s
        };
      });
    }, 1e3);
    return () => clearInterval(i);
  }, []);
  const cell = (v, l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center rounded-lg bg-[oklch(0.18_0.04_240)] px-3 py-2 text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg", children: String(v).padStart(2, "0") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] uppercase tracking-[0.2em] text-white/60", children: l })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
    cell(t.d, "D"),
    cell(t.h, "H"),
    cell(t.m, "M"),
    cell(t.s, "S")
  ] });
}
function OffersPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: romantic, eyebrow: "Special Offers", title: "Limited-Time Escapes", subtitle: "Curated packages with exclusive rates, available for a short window." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8 md:grid-cols-2", children: offers.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "overflow-hidden rounded-3xl bg-card shadow-soft transition hover:shadow-luxe", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-72 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: o.img, alt: o.title, loading: "lazy", className: "h-full w-full object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute right-4 top-4 rounded-full bg-gradient-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[oklch(0.18_0.04_240)]", children: [
          "−",
          o.discount,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-3xl", children: o.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 gold-divider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 grid grid-cols-2 gap-2 text-sm text-muted-foreground", children: o.includes.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          "· ",
          i
        ] }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Countdown, { days: o.days }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: whatsappLink(`Hello Panorama Resort,

I'd like to book the "${o.title}" package.

Please send me details.`), target: "_blank", rel: "noreferrer", className: "inline-flex items-center justify-center rounded-full bg-[oklch(0.18_0.04_240)] px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-gradient-gold hover:text-[oklch(0.18_0.04_240)]", children: "Claim Offer" })
        ] })
      ] })
    ] }, o.title)) }) }) })
  ] });
}
export {
  OffersPage as component
};

import { S as reactExports, J as jsxRuntimeExports } from "./server-2wN04Kzo.js";
import { P as PageHero } from "./PageHero-CRgyoYH9.js";
import { j as hero, e as beach, p as pool, i as dining, m as spa, d as aquapark, r as romantic, s as seaview, X } from "./router-Bgcc6Sin.js";
import { h as honeymoon } from "./room-honeymoon--KcfzjUx.js";
import { f as family } from "./room-family-A6ypH9qP.js";
import { d as diving } from "./diving-383IzOTO.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const items = [{
  src: hero,
  cat: "Resort",
  span: "row-span-2"
}, {
  src: beach,
  cat: "Beach"
}, {
  src: pool,
  cat: "Pools"
}, {
  src: dining,
  cat: "Restaurants",
  span: "row-span-2"
}, {
  src: spa,
  cat: "Spa"
}, {
  src: aquapark,
  cat: "Events"
}, {
  src: romantic,
  cat: "Night"
}, {
  src: seaview,
  cat: "Rooms"
}, {
  src: honeymoon,
  cat: "Rooms"
}, {
  src: family,
  cat: "Rooms"
}, {
  src: diving,
  cat: "Experiences"
}];
function GalleryPage() {
  const [open, setOpen] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: hero, eyebrow: "Gallery", title: "Through Our Lens", subtitle: "A visual story of the resort, the sea, and the moments in between." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4", children: items.map((it, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(it.src), className: `group relative overflow-hidden rounded-2xl ${it.span ?? ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.src, alt: it.cat, loading: "lazy", className: "h-full w-full object-cover transition duration-700 group-hover:scale-110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 transition group-hover:bg-black/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-foreground opacity-0 transition group-hover:opacity-100", children: it.cat })
    ] }, i)) }) }) }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: () => setOpen(null), className: "fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6 animate-fade-up", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "absolute right-6 top-6 text-white", "aria-label": "Close", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: open, alt: "", className: "max-h-[90vh] max-w-[95vw] rounded-2xl object-contain" })
    ] })
  ] });
}
export {
  GalleryPage as component
};

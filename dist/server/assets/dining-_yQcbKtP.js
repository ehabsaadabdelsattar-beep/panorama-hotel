import { I as jsxRuntimeExports } from "./server-CgKU1aiQ.js";
import { P as PageHero } from "./PageHero-DjXl51jt.js";
import { g as dining, p as pool, d as beach, r as romantic } from "./router-B4dKUorL.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const venues = [{
  img: dining,
  name: "Panorama Grill",
  tag: "Fine Dining",
  desc: "Mediterranean and Red Sea cuisine served under the stars on our seafront terrace."
}, {
  img: pool,
  name: "Azure Pool Bar",
  tag: "Pool Side",
  desc: "Refreshing cocktails, light bites and turquoise views all day long."
}, {
  img: beach,
  name: "Coral Beach Lounge",
  tag: "Beach Dining",
  desc: "Toes in the sand, fresh seafood, and the rhythm of the waves."
}, {
  img: romantic,
  name: "Sunset Rooftop",
  tag: "Romantic Dinner",
  desc: "A private candlelit dinner above the sea for two."
}];
function DiningPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: dining, eyebrow: "Dining", title: "A Taste of the Red Sea", subtitle: "Where every meal is a moment, and every flavor a destination." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[oklch(0.14_0.03_240)] py-24 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-10 md:grid-cols-2", children: venues.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-3xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: v.img, alt: v.name, loading: "lazy", className: "h-[420px] w-full object-cover transition duration-700 group-hover:scale-105" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] uppercase tracking-[0.35em] text-gold", children: v.tag }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 font-display text-3xl", children: v.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 max-w-md text-sm text-white/70", children: v.desc })
      ] })
    ] }, v.name)) }) }) })
  ] });
}
export {
  DiningPage as component
};

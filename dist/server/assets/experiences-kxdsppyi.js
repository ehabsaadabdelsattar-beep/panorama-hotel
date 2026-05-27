import { I as jsxRuntimeExports } from "./server-CgKU1aiQ.js";
import { P as PageHero } from "./PageHero-DjXl51jt.js";
import { c as aquapark, d as beach, r as romantic, p as pool, k as spa } from "./router-B4dKUorL.js";
import { d as diving } from "./diving-383IzOTO.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const items = [{
  img: aquapark,
  title: "Aqua Park",
  text: "Twisting slides, lazy rivers and family pools."
}, {
  img: diving,
  title: "Diving Trips",
  text: "World-class reefs of the Red Sea."
}, {
  img: beach,
  title: "Desert Safari",
  text: "Sand dunes, bedouin tea and starlit skies."
}, {
  img: romantic,
  title: "Yacht Tours",
  text: "Private cruises along the coast."
}, {
  img: pool,
  title: "Live Shows",
  text: "Evening entertainment in our amphitheater."
}, {
  img: spa,
  title: "Kids Club",
  text: "Daily activities for our youngest guests."
}];
function ExperiencesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: aquapark, eyebrow: "Experiences", title: "A World of Discovery", subtitle: "From the depths of the Red Sea to the silence of the desert." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-6 lg:px-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-2 lg:grid-cols-3", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "group relative h-[420px] overflow-hidden rounded-3xl shadow-soft", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: it.img, alt: it.title, loading: "lazy", className: "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 bottom-0 p-7 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl", children: it.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-white/80", children: it.text })
      ] })
    ] }, it.title)) }) }) })
  ] });
}
export {
  ExperiencesPage as component
};

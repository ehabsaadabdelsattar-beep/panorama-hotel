import { J as jsxRuntimeExports } from "./server-2wN04Kzo.js";
function PageHero({ image, eyebrow, title, subtitle }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative flex h-[70vh] min-h-[480px] items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: image,
        alt: "",
        className: "absolute inset-0 h-full w-full object-cover animate-zoom-slow"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-hero-overlay" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto max-w-3xl px-6 text-center text-white animate-fade-up", children: [
      eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-4 text-xs uppercase tracking-[0.4em] text-gold", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl leading-tight text-balance md:text-6xl lg:text-7xl", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto mt-6 max-w-xl text-base text-white/80 md:text-lg", children: subtitle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-8 gold-divider" })
    ] })
  ] });
}
export {
  PageHero as P
};

import { g as createLucideIcon } from "./router-Bgcc6Sin.js";
import { J as jsxRuntimeExports } from "./server-2wN04Kzo.js";
const __iconNode = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`,
      children: [
        eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[11px] uppercase tracking-[0.4em] text-gold", children: eyebrow }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-balance md:text-5xl", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `mt-5 gold-divider ${align === "center" ? "mx-auto" : ""}`
          }
        ),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-base leading-relaxed text-muted-foreground", children: description })
      ]
    }
  );
}
export {
  SectionTitle as S,
  Sparkles as a
};

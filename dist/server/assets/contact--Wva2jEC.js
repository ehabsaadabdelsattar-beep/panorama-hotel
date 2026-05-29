import { S as reactExports, J as jsxRuntimeExports } from "./server-2wN04Kzo.js";
import { P as PageHero } from "./PageHero-CRgyoYH9.js";
import { e as beach, a as MapPin, c as WHATSAPP_NUMBER, P as Phone, C as CONTACT_EMAIL, M as Mail, b as MessageCircle, w as whatsappLink } from "./router-Bgcc6Sin.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function ContactPage() {
  const [sent, setSent] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { image: beach, eyebrow: "Contact", title: "Let's Plan Your Escape", subtitle: "Our concierge is available around the clock." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 lg:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Reach us directly" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 gold-divider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 space-y-5 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { icon: MapPin, title: "Address", value: "Naama Bay, Sharm El Sheikh, South Sinai, Egypt" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { icon: Phone, title: "Phone", value: `+${WHATSAPP_NUMBER}`, href: `tel:+${WHATSAPP_NUMBER}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { icon: Mail, title: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Item, { icon: MessageCircle, title: "WhatsApp", value: "Chat with concierge", href: whatsappLink("Hello Panorama Resort, I have a question."), external: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 overflow-hidden rounded-3xl shadow-soft", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Panorama Hotels map", src: "https://www.google.com/maps?q=Naama+Bay+Sharm+El+Sheikh&output=embed", className: "h-72 w-full border-0", loading: "lazy" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        setSent(true);
      }, className: "rounded-3xl bg-card p-8 shadow-luxe", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: "Send us a message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 gold-divider" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Full Name", name: "name", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Email", name: "email", type: "email", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { label: "Phone", name: "phone", type: "tel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { label: "Message", name: "message", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "mt-2 inline-flex items-center justify-center rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90", children: "Send Inquiry" }),
          sent && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gold", children: "Thank you — our concierge will reply shortly." })
        ] })
      ] })
    ] }) })
  ] });
}
function Item({
  icon: Icon,
  title,
  value,
  href,
  external
}) {
  const body = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-gold text-[oklch(0.18_0.04_240)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-4" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-foreground", children: value })
    ] })
  ] });
  return href ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, target: external ? "_blank" : void 0, rel: "noreferrer", className: "block transition hover:text-gold", children: body }) : body;
}
function Input({
  label,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...props, className: "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
function Textarea({
  label,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-[10px] uppercase tracking-[0.25em] text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, ...props, className: "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none" })
  ] });
}
export {
  ContactPage as component
};

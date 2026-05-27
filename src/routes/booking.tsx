import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { ShieldCheck, BadgeCheck, Headphones, Ban, Mail, MessageCircle } from "lucide-react";
import hero from "@/assets/pool.jpg";
import seaview from "@/assets/room-seaview.jpg";
import honeymoon from "@/assets/room-honeymoon.jpg";
import family from "@/assets/room-family.jpg";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/booking")({
  component: BookingPage,
  head: () => ({
    meta: [
      { title: "Book Your Stay — Panorama Hotels" },
      { name: "description", content: "Reserve your luxury escape at Panorama Hotels via WhatsApp, email, or our online inquiry." },
      { property: "og:title", content: "Book Your Stay — Panorama Hotels" },
      { property: "og:description", content: "Effortless booking, best-rate guarantee." },
      { property: "og:image", content: hero },
      { property: "twitter:image", content: hero },
    ],
  }),
});

const trust = [
  { icon: BadgeCheck, label: "Best Price Guarantee" },
  { icon: Ban, label: "Free Cancellation" },
  { icon: Headphones, label: "Instant Support" },
  { icon: ShieldCheck, label: "Secure Booking" },
];

function BookingPage() {
  const [f, setF] = useState({ checkin: "", checkout: "", guests: "2", room: "Deluxe Sea View", name: "", phone: "" });
  const msg = `Hello Panorama Resort,\n\nI would like to book a stay.\n\nName: ${f.name}\nPhone: ${f.phone}\nCheck-in: ${f.checkin}\nCheck-out: ${f.checkout}\nGuests: ${f.guests}\nRoom Type: ${f.room}\n\nPlease send me the best offer.`;

  return (
    <>
      <PageHero image={hero} eyebrow="Reservation" title="Book Your Escape" subtitle="A simple, elegant way to plan your Red Sea stay." />
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_1fr] lg:px-10">
          <div className="rounded-3xl bg-card p-8 shadow-luxe md:p-10">
            <h2 className="font-display text-3xl">Reservation details</h2>
            <div className="mt-4 gold-divider" />

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Field label="Full Name" value={f.name} onChange={(v) => setF({ ...f, name: v })} />
              <Field label="Phone" value={f.phone} onChange={(v) => setF({ ...f, phone: v })} />
              <Field label="Check-in" type="date" value={f.checkin} onChange={(v) => setF({ ...f, checkin: v })} />
              <Field label="Check-out" type="date" value={f.checkout} onChange={(v) => setF({ ...f, checkout: v })} />
              <Field label="Guests" value={f.guests} onChange={(v) => setF({ ...f, guests: v })} options={["1","2","3","4","5","6"]} />
              <Field label="Room Type" value={f.room} onChange={(v) => setF({ ...f, room: v })} options={["Deluxe Sea View","Honeymoon Suite","Family Suite","Pool View Deluxe"]} />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(msg)}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90"
              >
                <MessageCircle className="size-4" /> Book via WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Reservation Inquiry&body=${encodeURIComponent(msg)}`}
                className="inline-flex items-center gap-2 rounded-full border border-input bg-background px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-foreground transition hover:bg-secondary"
              >
                <Mail className="size-4" /> Send Inquiry
              </a>
              <a
                href={whatsappLink(msg)}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.18_0.04_240)] px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-white transition hover:bg-[oklch(0.24_0.05_240)]"
              >
                Continue Online Booking
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {trust.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 rounded-2xl bg-secondary/50 p-4 text-center">
                  <Icon className="size-5 text-gold" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            {[seaview, honeymoon, family].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-3xl shadow-soft">
                <img src={src} alt="" loading="lazy" className="h-52 w-full object-cover" />
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label, value, onChange, type = "text", options,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; options?: string[] }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
      {options ? (
        <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none">
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none" />
      )}
    </label>
  );
}

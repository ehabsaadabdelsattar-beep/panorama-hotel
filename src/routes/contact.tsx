import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import beach from "@/assets/beach.jpg";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact — Panorama Hotels Sharm El Sheikh" },
      {
        name: "description",
        content:
          "Get in touch with Panorama Hotels for reservations, inquiries, and concierge service.",
      },
      { property: "og:title", content: "Contact — Panorama Hotels" },
      { property: "og:description", content: "Reach our concierge anytime." },
      { property: "og:image", content: beach },
      { property: "twitter:image", content: beach },
    ],
  }),
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        image={beach}
        eyebrow="Contact"
        title="Let's Plan Your Escape"
        subtitle="Our concierge is available around the clock."
      />
      <section className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 lg:px-10">
          <div>
            <h2 className="font-display text-3xl">Reach us directly</h2>
            <div className="mt-4 gold-divider" />
            <div className="mt-8 space-y-5 text-sm">
              <Item
                icon={MapPin}
                title="Address"
                value="Naama Bay, Sharm El Sheikh, South Sinai, Egypt"
              />
              <Item
                icon={Phone}
                title="Phone"
                value={`+${WHATSAPP_NUMBER}`}
                href={`tel:+${WHATSAPP_NUMBER}`}
              />
              <Item
                icon={Mail}
                title="Email"
                value={CONTACT_EMAIL}
                href={`mailto:${CONTACT_EMAIL}`}
              />
              <Item
                icon={MessageCircle}
                title="WhatsApp"
                value="Chat with concierge"
                href={whatsappLink("Hello Panorama Resort, I have a question.")}
                external
              />
            </div>

            <div className="mt-10 overflow-hidden rounded-3xl shadow-soft">
              <iframe
                title="Panorama Hotels map"
                src="https://www.google.com/maps?q=Naama+Bay+Sharm+El+Sheikh&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl bg-card p-8 shadow-luxe"
          >
            <h2 className="font-display text-3xl">Send us a message</h2>
            <div className="mt-4 gold-divider" />

            <div className="mt-6 grid gap-4">
              <Input label="Full Name" name="name" required />
              <Input label="Email" name="email" type="email" required />
              <Input label="Phone" name="phone" type="tel" />
              <Textarea label="Message" name="message" required />
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.18_0.04_240)] transition hover:opacity-90"
              >
                Send Inquiry
              </button>
              {sent && (
                <p className="text-sm text-gold">
                  Thank you — our concierge will reply shortly.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function Item({
  icon: Icon,
  title,
  value,
  href,
  external,
}: {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const body = (
    <div className="flex items-start gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-gold text-[oklch(0.18_0.04_240)]">
        <Icon className="size-4" />
      </span>
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {title}
        </p>
        <p className="mt-1 text-foreground">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel="noreferrer"
      className="block transition hover:text-gold"
    >
      {body}
    </a>
  ) : (
    body
  );
}

function Input({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </span>
      <input
        {...props}
        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
      />
    </label>
  );
}
function Textarea({
  label,
  ...props
}: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </span>
      <textarea
        rows={4}
        {...props}
        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
      />
    </label>
  );
}

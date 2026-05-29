import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/hero-resort.jpg";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-[oklch(0.18_0.04_240)] text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <img
              src={logo}
              alt="Panorama Hotels"
              className="h-12 w-auto invert brightness-0 [filter:invert(1)]"
            />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              Beachfront luxury in the heart of Sharm El Sheikh. An immersive
              Red Sea escape crafted for the discerning traveler.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-white">Explore</h4>
            <div className="gold-divider mt-3" />
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["/rooms", "Rooms & Suites"],
                ["/dining", "Dining"],
                ["/spa", "Spa & Wellness"],
                ["/experiences", "Experiences"],
                ["/offers", "Offers"],
                ["/gallery", "Gallery"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="transition hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white">Contact</h4>
            <div className="gold-divider mt-3" />
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 text-gold" />
                <span>Naama Bay, Sharm El Sheikh, Egypt</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 text-gold" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-gold">
                  +{WHATSAPP_NUMBER}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 text-gold" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white">Newsletter</h4>
            <div className="gold-divider mt-3" />
            <p className="mt-5 text-sm text-white/60">
              Receive exclusive offers and stories from the Red Sea.
            </p>
            <form className="mt-4 flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-l-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm placeholder:text-white/40 focus:border-gold focus:outline-none"
              />
              <button className="rounded-r-full bg-gradient-gold px-5 text-xs font-medium uppercase tracking-[0.18em] text-[oklch(0.18_0.04_240)]">
                Join
              </button>
            </form>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-white/60 hover:text-gold"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-white/60 hover:text-gold"
              >
                <Facebook className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Panorama Hotels. All rights reserved.
          </p>
          <p>Designed for the Red Sea.</p>
        </div>
      </div>
    </footer>
  );
}

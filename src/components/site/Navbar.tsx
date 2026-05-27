import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/hero-resort.jpg";
const mark = "/favicon.ico";

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms" },
  { to: "/dining", label: "Dining" },
  { to: "/spa", label: "Spa" },
  { to: "/experiences", label: "Experiences" },
  { to: "/offers", label: "Offers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent"
          : "glass-light shadow-soft"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={transparent ? logo : logo}
            alt="Panorama Hotels"
            className={`h-10 w-auto transition ${transparent ? "invert brightness-0 contrast-100 [filter:invert(1)]" : ""}`}
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-[13px] uppercase tracking-[0.18em] transition-colors hover:text-gold ${
                transparent ? "text-white/90" : "text-foreground"
              }`}
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/booking"
            className="inline-flex items-center justify-center rounded-full bg-gradient-gold px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.2em] text-[oklch(0.18_0.04_240)] shadow-soft transition hover:opacity-90"
          >
            Book Now
          </Link>
        </div>

        <button
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
          className={`lg:hidden ${transparent ? "text-white" : "text-foreground"}`}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/30 bg-background lg:hidden">
          <nav className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-3 text-sm uppercase tracking-[0.18em] text-foreground"
                activeProps={{ className: "text-gold" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/booking"
              className="mt-3 inline-flex items-center justify-center rounded-full bg-gradient-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[oklch(0.18_0.04_240)]"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
      {/* keep mark reachable for footer/favicon usage */}
      <img src={mark} alt="" hidden aria-hidden />
    </header>
  );
}

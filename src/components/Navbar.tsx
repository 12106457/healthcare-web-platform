import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { CLINIC, TEAL, DARK_TEAL, GOLD } from "@/lib/data";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <>
      {/* Emergency ticker */}
      <div className="text-white text-xs py-2 text-center font-semibold" style={{ background: "#E53E3E" }}>
        {CLINIC.headerEmergencyTicker} — Call: {CLINIC.phoneDisplay}
      </div>

      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.97)" : "white",
          backdropFilter: "blur(12px)",
          boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.10)" : "0 1px 4px rgba(0,0,0,0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 select-none">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
              style={{ background: TEAL }}
            >🦷</div>
            <div>
              <div className="font-bold text-sm leading-tight" style={{ fontFamily: "Georgia,serif", color: DARK_TEAL }}>
                {CLINIC.shortName}
              </div>
              <div className="text-xs" style={{ color: GOLD }}>⭐ {CLINIC.rating} · {CLINIC.reviews} Reviews</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-5">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium transition-colors relative"
                style={{ color: location === l.href ? TEAL : "#4A5568" }}
              >
                {l.label}
                {location === l.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded" style={{ background: TEAL }} />
                )}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href={`tel:${CLINIC.phone}`}
              className="flex items-center gap-1 px-3 py-2 rounded-full text-sm font-semibold border-2 transition-opacity hover:opacity-80"
              style={{ borderColor: GOLD, color: GOLD }}
            >
              📞 {CLINIC.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-full text-sm font-bold text-white shadow-md transition-transform hover:scale-105"
              style={{ background: TEAL }}
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 space-y-1.5">
              <span className={`block h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-gray-700 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block px-4 py-3 rounded-xl font-medium text-sm"
                  style={{
                    background: location === l.href ? `rgba(11,110,138,0.08)` : "transparent",
                    color: location === l.href ? TEAL : "#374151",
                  }}
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm border-2"
                  style={{ borderColor: GOLD, color: GOLD }}
                >
                  📞 Call: {CLINIC.phoneDisplay}
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center py-3 rounded-xl font-bold text-sm text-white"
                  style={{ background: TEAL }}
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

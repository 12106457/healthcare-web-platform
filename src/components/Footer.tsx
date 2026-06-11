import { Link } from "wouter";
import { CLINIC, DARK_TEAL, GOLD, CORAL, SERVICES, footerQuickLinks } from "@/lib/data";

export function Footer() {
  return (
    <>
      {/* Emergency strip */}
      <div className="py-4 px-6 text-center text-white font-bold text-sm" style={{ background: CORAL }}>
        {CLINIC.FooterEmergencyTicker} — <a href={`tel:${CLINIC.phone}`} className="underline">{CLINIC.phoneDisplay}</a>
      </div>

      <footer className="text-white py-14 px-6" style={{ background: DARK_TEAL }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-lg font-bold" style={{ background: GOLD }}>🦷</div>
              <span className="font-bold text-lg" style={{ fontFamily: "Georgia,serif" }}>{CLINIC.shortName}</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70 mb-5">
              {CLINIC.footerDescription}
            </p>
            <div className="flex gap-3">
              {CLINIC.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
                  style={{ background: "rgba(255,255,255,0.10)" }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="font-bold text-sm mb-4" style={{ color: GOLD }}>Quick Links</div>
            {footerQuickLinks.map((l) => (
              <Link key={l.href} href={l.href} className="block text-sm opacity-70 mb-2 hover:opacity-100 transition-opacity cursor-pointer">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <div className="font-bold text-sm mb-4" style={{ color: GOLD }}>Services</div>
            {SERVICES.map((s) => (
              <Link key={s.id} href={`/services`} className="block text-sm opacity-70 mb-2 hover:opacity-100 transition-opacity cursor-pointer">
                {s.title}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div className="font-bold text-sm mb-4" style={{ color: GOLD }}>Contact Us</div>
            <div className="space-y-3">
              <div className="text-sm opacity-70 leading-relaxed">
                📍 {CLINIC.addressShort}
              </div>
              <div className="text-sm opacity-70">
                📞 <a href={`tel:${CLINIC.phone}`} className="hover:opacity-100 transition-opacity">{CLINIC.phoneDisplay}</a>
              </div>
              <div className="text-sm opacity-70">🕐 {CLINIC.hours}</div>
              <a
                href={`https://wa.me/91${CLINIC.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full text-white text-sm font-bold"
                style={{ background: "#25D366" }}
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 text-center text-xs opacity-40" style={{ borderColor: "rgba(255,255,255,0.10)" }}>
            {CLINIC.copyright}
        </div>
      </footer>
    </>
  );
}

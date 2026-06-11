import { useState } from "react";
import { Link } from "wouter";
import { SERVICES, TEAL, DARK_TEAL, GOLD, IVORY, SLATE } from "@/lib/data";

export default function Services() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: GOLD }}>What We Offer</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 20 }}>
            Comprehensive Dental Care<br />Under One Roof
          </h1>
          <p className="text-lg opacity-85 max-w-2xl mx-auto">
            From routine checkups to advanced smile makeovers — every treatment at Srivani Oro is delivered with the same commitment: painless, precise, and patient-first.
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-6xl mx-auto space-y-10">
          {SERVICES.map((s, i) => (
            <div key={s.id} className="rounded-3xl overflow-hidden shadow-lg" style={{ background: "white" }}>
              <div
                className="cursor-pointer select-none"
                onClick={() => setActive(active === s.id ? null : s.id)}
              >
                <div className="flex items-center gap-5 p-6 sm:p-8">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{ background: `rgba(11,110,138,0.09)` }}>
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="font-bold text-lg" style={{ color: "#1A202C" }}>{s.title}</h2>
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: `rgba(11,110,138,0.09)`, color: TEAL }}>
                        {s.price}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: `rgba(232,168,56,0.12)`, color: "#b7861b" }}>
                        ⏱ {s.duration}
                      </span>
                    </div>
                    <p className="text-sm mt-1 leading-relaxed" style={{ color: SLATE }}>{s.short}</p>
                  </div>
                  <div className="text-2xl transition-transform duration-300" style={{ color: TEAL, transform: active === s.id ? "rotate(45deg)" : "none" }}>+</div>
                </div>
              </div>

              {active === s.id && (
                <div className="border-t px-6 sm:px-8 py-6" style={{ borderColor: "#EEF2F7" }}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-base mb-3" style={{ color: "#1A202C" }}>About This Treatment</h3>
                      <p className="text-sm leading-relaxed" style={{ color: SLATE }}>{s.description}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-base mb-3" style={{ color: "#1A202C" }}>Treatment Process</h3>
                      <div className="space-y-3">
                        {s.process.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5" style={{ background: TEAL }}>{idx + 1}</div>
                            <div className="text-sm leading-relaxed pt-1" style={{ color: SLATE }}>{step}</div>
                          </div>
                        ))}
                      </div>
                      <Link href="/contact"
                        className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full font-bold text-sm text-white transition-transform hover:scale-105"
                        style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
                        Book This Treatment →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Feature banner */}
      <section className="py-16 px-4 text-white" style={{ background: `linear-gradient(135deg,${DARK_TEAL},${TEAL})` }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-4xl mb-4">🦷</div>
          <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.5rem,2.5vw,2rem)", fontWeight: 800, marginBottom: 12 }}>
            Pain-Free Root Canal in Rajamahendravaram
          </h2>
          <p className="text-base opacity-85 mb-8">
            Done in 1–2 visits with zero pain. Our root canal specialists have helped hundreds of patients avoid extractions and keep their natural teeth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact"
              className="px-8 py-4 rounded-full font-bold border-2 border-white text-white inline-block transition-transform hover:scale-105">
              Book Root Canal Consultation
            </Link>
            <a href="tel:09866878904"
              className="px-8 py-4 rounded-full font-bold border-2 inline-block transition-transform hover:scale-105"
              style={{ borderColor: GOLD, color: GOLD }}>
              📞 Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

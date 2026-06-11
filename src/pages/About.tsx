import { Link } from "wouter";
import { CLINIC, TEAL, DARK_TEAL, GOLD, IVORY, SLATE, ABOUT } from "@/lib/data";

export default function About() {
  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: GOLD }}>{ABOUT.hero.badge}</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 20 }}>
           {ABOUT.hero.title.split("\n").map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </h1>
          <p className="text-lg opacity-85 leading-relaxed max-w-2xl mx-auto">
            {ABOUT.hero.description}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div className="rounded-3xl flex items-center justify-center shadow-xl" style={{ background: `linear-gradient(160deg,#EEF8FB,white)`, height: 400, border: `3px solid rgba(11,110,138,0.10)` }}>
            <div className="text-center px-8">
              <div className="text-8xl mb-4">{ABOUT.story.cardIcon}</div>
              <div className="font-bold text-2xl" style={{ fontFamily: "Georgia,serif", color: DARK_TEAL }}>{ABOUT.story.cardTitle}</div>
              <div className="text-sm mt-2" style={{ color: SLATE }}>{ABOUT.story.cardLocation}</div>
              <div className="mt-4 flex justify-center gap-1">
                {"⭐⭐⭐⭐⭐".split("").map((s, i) => <span key={i} className="text-xl">{s}</span>)}
              </div>
              <div className="font-bold mt-1" style={{ color: GOLD }}>{CLINIC.rating}· {CLINIC.reviews} Reviews</div>
            </div>
          </div>
          <div>
            <div className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: GOLD }}>{ABOUT.story.badge}</div>
            <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.5rem,2.5vw,2.2rem)", color: "#1A202C", fontWeight: 800, marginBottom: 20 }}>
              {ABOUT.story.title}
            </h2>
            <div className="space-y-5 text-sm leading-relaxed" style={{ color: SLATE }}>
              {ABOUT.story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: GOLD }}>{ABOUT.values.badge}</div>
            <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.5rem,2.5vw,2.2rem)", color: "#1A202C", fontWeight: 800 }}>{ABOUT.values.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {ABOUT.values.items.map((v, i) => (
              <div key={i} className="rounded-2xl p-6 text-center" style={{ background: IVORY }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4" style={{ background: `rgba(11,110,138,0.08)` }}>{v.icon}</div>
                <div className="font-bold text-base mb-2" style={{ color: "#1A202C" }}>{v.title}</div>
                <div className="text-sm leading-relaxed" style={{ color: SLATE }}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <div className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: GOLD }}>{ABOUT.milestones.badge}</div>
            <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.5rem,2.5vw,2.2rem)", color: "#1A202C", fontWeight: 800 }}>{ABOUT.milestones.title}</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ background: `rgba(11,110,138,0.15)` }} />
            {ABOUT.milestones.items.map((m, i) => (
              <div key={i} className="relative pl-14 pb-10">
                <div className="absolute left-4 top-1 w-5 h-5 rounded-full border-4 border-white" style={{ background: TEAL }} />
                <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: GOLD }}>{m.year}</div>
                <div className="font-bold text-base mb-1" style={{ color: "#1A202C" }}>{m.title}</div>
                <div className="text-sm leading-relaxed" style={{ color: SLATE }}>{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 text-white" style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
         {ABOUT.stats.map((s, i) => (
            <div key={i}>
              <div className="font-bold" style={{ fontFamily: "Georgia,serif", fontSize: 36 }}>{s.val}</div>
              <div className="text-sm opacity-80 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center" style={{ background: IVORY }}>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.4rem,2.5vw,2rem)", color: "#1A202C", fontWeight: 800, marginBottom: 16 }}>
          {ABOUT.cta.title}
        </h2>
        <p className="text-sm mb-8" style={{ color: SLATE }}>{ABOUT.cta.description}</p>
        <Link href="/contact"
          className="px-8 py-4 rounded-full font-bold text-white shadow-lg inline-block transition-transform hover:scale-105"
          style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
          Book Free Consultation →
        </Link>
      </section>
    </div>
  );
}

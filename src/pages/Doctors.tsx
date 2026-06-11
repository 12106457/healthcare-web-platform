import { Link } from "wouter";
import { DOCTORS, TEAL, DARK_TEAL, GOLD, IVORY, SLATE } from "@/lib/data";

export default function Doctors() {
  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: GOLD }}>Meet the Team</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 20 }}>
            Specialists Who Genuinely Care
          </h1>
          <p className="text-lg opacity-85 max-w-2xl mx-auto">
            Our team of experienced dental professionals brings together specialist expertise in every area of dentistry — all united by a commitment to pain-free, patient-first care.
          </p>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-5xl mx-auto space-y-12">
          {DOCTORS.map((d, i) => (
            <div key={d.id} className="rounded-3xl overflow-hidden shadow-lg" style={{ background: "white" }}>
              <div className={`grid md:grid-cols-5 gap-0 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                {/* Photo panel */}
                <div className="md:col-span-2 flex items-center justify-center p-10"
                  style={{ background: `linear-gradient(135deg,${TEAL}15,${GOLD}10)`, minHeight: 280 }}>
                  <div className="text-center">
                    <div className="text-8xl mb-4">{d.icon}</div>
                    <div className="font-bold text-lg" style={{ fontFamily: "Georgia,serif", color: DARK_TEAL }}>{d.name}</div>
                    <div className="text-sm mt-1 font-medium" style={{ color: TEAL }}>{d.title}</div>
                    <div className="mt-3 flex items-center justify-center gap-2">
                      <span className="text-xs px-3 py-1.5 rounded-full font-bold text-white" style={{ background: GOLD }}>
                        {d.experience} Experience
                      </span>
                    </div>
                  </div>
                </div>
                {/* Info panel */}
                <div className="md:col-span-3 p-8">
                  <div className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: GOLD }}>{d.specialty}</div>
                  <h2 className="font-bold text-2xl mb-1" style={{ fontFamily: "Georgia,serif", color: "#1A202C" }}>{d.name}</h2>
                  <div className="text-sm mb-4" style={{ color: SLATE }}>{d.title}</div>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: SLATE }}>{d.bio}</p>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#1A202C" }}>Areas of Expertise</div>
                    <div className="flex flex-wrap gap-2">
                      {d.expertise.map(e => (
                        <span key={e} className="text-xs px-3 py-1.5 rounded-full font-semibold"
                          style={{ background: `rgba(11,110,138,0.08)`, color: TEAL }}>{e}</span>
                      ))}
                    </div>
                  </div>
                  <Link href="/contact"
                    className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full font-bold text-sm text-white transition-transform hover:scale-105"
                    style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
                    Book with {d.name.split(" ")[1]} →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team values */}
      <section className="py-16 px-4" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.5rem,2.5vw,2rem)", color: "#1A202C", fontWeight: 800 }}>Our Team Commitment</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: "🎓", title: "Continuously Learning", desc: "All our doctors attend advanced training programmes and dental conferences to stay at the forefront of modern dentistry." },
              { icon: "🤝", title: "Team-Based Care", desc: "Complex cases are discussed as a team to ensure each patient receives the best possible treatment plan." },
              { icon: "💬", title: "Clear Communication", desc: "We take time to explain every diagnosis and treatment option in plain language — no jargon, no surprises." },
              { icon: "❤️", title: "Genuine Empathy", desc: "Our team genuinely cares about patient wellbeing — before, during, and after every appointment." },
            ].map((v, i) => (
              <div key={i} className="rounded-2xl p-6" style={{ background: IVORY }}>
                <div className="text-3xl mb-3">{v.icon}</div>
                <div className="font-bold text-sm mb-2" style={{ color: "#1A202C" }}>{v.title}</div>
                <div className="text-xs leading-relaxed" style={{ color: SLATE }}>{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { TEAL, DARK_TEAL, GOLD, IVORY, SLATE } from "@/lib/data";

const GALLERY_ITEMS = [
  { id: 1, cat: "Clinic", emoji: "🏥", label: "Modern Reception", desc: "Welcoming, clean reception area designed to put patients at ease" },
  { id: 2, cat: "Clinic", emoji: "🛋️", label: "Waiting Lounge", desc: "Comfortable seating with a calm, relaxing atmosphere" },
  { id: 3, cat: "Clinic", emoji: "🔬", label: "Treatment Room", desc: "State-of-the-art treatment room with the latest dental equipment" },
  { id: 4, cat: "Clinic", emoji: "🧪", label: "Sterilisation Unit", desc: "Hospital-grade autoclave sterilisation suite" },
  { id: 5, cat: "Results", emoji: "😁", label: "Smile Restoration", desc: "Complete smile restoration — crooked to perfectly aligned" },
  { id: 6, cat: "Results", emoji: "✨", label: "Teeth Whitening", desc: "Professional whitening: from stained to radiant white" },
  { id: 7, cat: "Results", emoji: "👑", label: "Crown Replacement", desc: "Damaged crown replaced with natural-looking ceramic" },
  { id: 8, cat: "Results", emoji: "🦷", label: "Implant Placement", desc: "Dental implant — indistinguishable from a natural tooth" },
  { id: 9, cat: "Team", emoji: "👩‍⚕️", label: "Dr. Srivani Reddy", desc: "Chief Dental Surgeon & Root Canal Specialist" },
  { id: 10, cat: "Team", emoji: "👨‍⚕️", label: "Dr. Ramesh Kumar", desc: "Oral Surgery & Preventive Care Specialist" },
  { id: 11, cat: "Team", emoji: "👩‍⚕️", label: "Dr. Priya Lakshmi", desc: "Prosthodontist — Crowns, Bridges & Implants" },
  { id: 12, cat: "Team", emoji: "🤝", label: "Support Team", desc: "Our warm and professional front-desk and nursing team" },
];

const CATS = ["All", "Clinic", "Results", "Team"];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const items = cat === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter(g => g.cat === cat);

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: GOLD }}>Our Gallery</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 20 }}>
            See Srivani Oro Up Close
          </h1>
          <p className="text-lg opacity-85 max-w-2xl mx-auto">
            Take a tour of our clinic, meet our team, and see the real results we achieve for our patients every single day.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-10 px-4" style={{ background: IVORY }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: cat === c ? TEAL : "white",
                  color: cat === c ? "white" : "#4A5568",
                  boxShadow: cat === c ? `0 4px 14px rgba(11,110,138,0.30)` : "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                {c}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {items.map((item, i) => (
              <div
                key={item.id}
                onClick={() => setLightbox(item)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{
                  background: i % 3 === 0 ? `linear-gradient(135deg,${TEAL}20,${TEAL}08)` : i % 3 === 1 ? `linear-gradient(135deg,${GOLD}20,${GOLD}08)` : "linear-gradient(135deg,#EEF8FB,#F9F5EF)",
                  aspectRatio: i % 5 === 0 ? "1/1.4" : "1/1",
                }}>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <div className="text-5xl mb-2">{item.emoji}</div>
                  <div className="font-bold text-xs text-center" style={{ color: DARK_TEAL }}>{item.label}</div>
                  <div className="text-xs text-center mt-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: SLATE }}>{item.desc}</div>
                </div>
                <div className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full font-semibold opacity-70"
                  style={{ background: "white", color: TEAL }}>{item.cat}</div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "rgba(11,110,138,0.08)" }}>
                  <span className="text-2xl">🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
          onClick={() => setLightbox(null)}>
          <div className="rounded-3xl overflow-hidden max-w-md w-full shadow-2xl" style={{ background: "white" }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-center p-12" style={{ background: `linear-gradient(135deg,${TEAL}15,${GOLD}10)`, minHeight: 240 }}>
              <div className="text-9xl">{lightbox.emoji}</div>
            </div>
            <div className="p-6">
              <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: GOLD }}>{lightbox.cat}</div>
              <div className="font-bold text-lg mb-2" style={{ fontFamily: "Georgia,serif", color: "#1A202C" }}>{lightbox.label}</div>
              <div className="text-sm leading-relaxed" style={{ color: SLATE }}>{lightbox.desc}</div>
              <button onClick={() => setLightbox(null)} className="mt-5 w-full py-3 rounded-xl font-bold text-sm text-white" style={{ background: TEAL }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { CLINIC, REVIEWS, TEAL, DARK_TEAL, GOLD, IVORY, SLATE } from "@/lib/data";

const CATS = ["All", "Root Canal", "Children's", "Cosmetic", "General", "Emergency"];

export default function Testimonials() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? REVIEWS : REVIEWS.filter(r => r.service === cat);

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 16 }}>
            {CLINIC.reviews} Reasons to Smile
          </h1>
          <p className="text-lg opacity-85 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our patients say about their experience at Srivani Oro.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4" style={{ background: "white" }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { val: `${CLINIC.rating}★`, label: "Average Rating" },
            { val: `${CLINIC.reviews}+`, label: "Total Reviews" },
            { val: "98%", label: "5-Star Reviews" },
            { val: "100%", label: "Recommend Us" },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl p-5" style={{ background: IVORY }}>
              <div className="font-bold text-2xl" style={{ fontFamily: "Georgia,serif", color: TEAL }}>{s.val}</div>
              <div className="text-xs mt-1" style={{ color: SLATE }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="py-16 px-4" style={{ background: IVORY }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: cat === c ? TEAL : "white",
                  color: cat === c ? "white" : "#4A5568",
                  boxShadow: cat === c ? `0 4px 14px rgba(11,110,138,0.25)` : "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 text-sm" style={{ color: SLATE }}>
              No reviews for this category yet — check back soon!
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((r, i) => (
                <div key={i} className="rounded-2xl p-6 shadow-sm" style={{ background: "white" }}>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                      style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>{r.init}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm" style={{ color: "#1A202C" }}>{r.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: "#4285F4" }}>Google</span>
                      </div>
                      <div className="text-yellow-400 text-sm mt-0.5">★★★★★</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: SLATE }}>"{r.text}"</p>
                  <div className="mt-3">
                    <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: `rgba(11,110,138,0.08)`, color: TEAL }}>{r.service}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Leave a review CTA */}
      <section className="py-16 px-4 text-white text-center" style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.4rem,2.5vw,2rem)", fontWeight: 800, marginBottom: 12 }}>
          Had a Great Experience?
        </h2>
        <p className="text-base opacity-85 mb-8 max-w-md mx-auto">
          Your review helps other families in Rajamahendravaram find trustworthy dental care. Share your story!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://g.page/r/review" target="_blank" rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-bold border-2 border-white text-white inline-block transition-transform hover:scale-105">
            ⭐ Leave a Google Review
          </a>
          <Link href="/contact"
            className="px-8 py-4 rounded-full font-bold inline-block transition-transform hover:scale-105"
            style={{ background: GOLD, color: "white" }}>
            Book Your Visit →
          </Link>
        </div>
      </section>
    </div>
  );
}

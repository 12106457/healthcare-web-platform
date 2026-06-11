import { useState } from "react";
import { Link } from "wouter";
import {TEAL, DARK_TEAL, GOLD, IVORY, SLATE, FAQ_CATEGORIES } from "@/lib/data";

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b cursor-pointer" style={{ borderColor: "#e2e8f0" }} onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between py-5 gap-3">
        <span className="font-semibold text-sm leading-snug" style={{ color: "#2D3748" }}>{q}</span>
        <span className="text-2xl flex-shrink-0 transition-transform duration-300"
          style={{ color: TEAL, transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </div>
      {open && (
        <div className="pb-5 text-sm leading-relaxed" style={{ color: SLATE }}>{a}</div>
      )}
    </div>
  );
}


export default function FAQ() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: GOLD }}>Got Questions?</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 20 }}>
            Frequently Asked Questions
          </h1>
          <p className="text-lg opacity-85 max-w-2xl mx-auto">
            We know dental visits raise questions. Here are honest answers to the things our patients ask most.
          </p>
        </div>
      </section>

      {/* FAQ with tabs */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-5xl mx-auto">
          {/* Tab bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            {FAQ_CATEGORIES.map((c, i) => (
              <button key={i} onClick={() => setActiveTab(i)}
                className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                style={{
                  background: activeTab === i ? TEAL : "white",
                  color: activeTab === i ? "white" : "#4A5568",
                  boxShadow: activeTab === i ? `0 4px 14px rgba(11,110,138,0.25)` : "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <div className="rounded-2xl p-6 sm:p-8" style={{ background: "white", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
                {FAQ_CATEGORIES[activeTab].items.map((f, i) => (
                  <FAQItem key={i} q={f.q} a={f.a} />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="rounded-2xl p-6 text-white" style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
                <div className="text-2xl mb-3">💬</div>
                <div className="font-bold text-base mb-2">Still have questions?</div>
                <div className="text-sm opacity-85 mb-4">Our team is happy to answer anything before your visit.</div>
                <a href="tel:09866878904"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm border-2 border-white text-white">
                  📞 Call Us Now
                </a>
              </div>
              <div className="rounded-2xl p-6" style={{ background: "white" }}>
                <div className="text-2xl mb-3">📅</div>
                <div className="font-bold text-sm mb-1" style={{ color: "#1A202C" }}>Ready to book?</div>
                <div className="text-xs mb-4" style={{ color: SLATE }}>Same-day appointments often available.</div>
                <Link href="/contact"
                  className="flex items-center justify-center w-full py-3 rounded-xl font-bold text-sm text-white"
                  style={{ background: TEAL }}>
                  Book Appointment →
                </Link>
              </div>
              <div className="rounded-2xl p-5" style={{ background: `rgba(232,168,56,0.10)`, border: `1.5px solid ${GOLD}30` }}>
                <div className="font-bold text-sm mb-1" style={{ color: "#1A202C" }}>🕐 Clinic Hours</div>
                <div className="text-sm" style={{ color: SLATE }}>Monday – Saturday<br />9:00 AM – 8:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { CLINIC, SERVICES, TEAL, DARK_TEAL, GOLD, IVORY, SLATE, CORAL } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "", time: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* Hero */}
      <section className="py-20 px-4 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)` }}>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: GOLD }}>Get in Touch</div>
          <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, marginBottom: 20 }}>
            Book Your Appointment
          </h1>
          <p className="text-lg opacity-85 max-w-2xl mx-auto">
            Same-day appointments often available. Reach us by phone, WhatsApp, or the form below — whichever is easiest for you.
          </p>
        </div>
      </section>

      {/* Quick contact strip */}
      <div className="px-4 py-6" style={{ background: DARK_TEAL }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href={`tel:${CLINIC.phone}`} className="flex items-center gap-3 bg-white/10 rounded-2xl px-5 py-4 text-white transition-opacity hover:opacity-80">
            <span className="text-2xl">📞</span>
            <div><div className="text-xs opacity-70">Call Us</div><div className="font-bold text-sm">{CLINIC.phoneDisplay}</div></div>
          </a>
          <a href={`https://wa.me/91${CLINIC.phone}`} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl px-5 py-4 text-white transition-opacity hover:opacity-80"
            style={{ background: "#25D366" }}>
            <span className="text-2xl">💬</span>
            <div><div className="text-xs opacity-80">WhatsApp</div><div className="font-bold text-sm">Message Us Instantly</div></div>
          </a>
          <div className="flex items-center gap-3 bg-white/10 rounded-2xl px-5 py-4 text-white">
            <span className="text-2xl">🕐</span>
            <div><div className="text-xs opacity-70">Hours</div><div className="font-bold text-sm">Mon–Sat: 9AM–8PM</div></div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

          {/* Booking form */}
          <div className="rounded-3xl p-8 shadow-xl" style={{ background: "white" }}>
            <h2 className="font-bold text-xl mb-1" style={{ fontFamily: "Georgia,serif", color: "#1A202C" }}>Book an Appointment</h2>
            <p className="text-sm mb-6" style={{ color: SLATE }}>Fill in your details and we'll confirm your slot within 2 hours.</p>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✅</div>
                <div className="font-bold text-lg mb-2" style={{ color: DARK_TEAL }}>Appointment Request Sent!</div>
                <div className="text-sm" style={{ color: SLATE }}>We'll confirm your appointment by calling <strong>{form.phone}</strong> within 2 hours.</div>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", service: "", time: "", message: "" }); }}
                  className="mt-6 px-6 py-3 rounded-xl font-bold text-sm text-white" style={{ background: TEAL }}>
                  Book Another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#374151" }}>Full Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Priya Reddy"
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none border-2 transition-colors focus:border-teal-500"
                      style={{ borderColor: "#E2E8F0" }} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1" style={{ color: "#374151" }}>Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 09876543210"
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none border-2 transition-colors"
                      style={{ borderColor: "#E2E8F0" }} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "#374151" }}>Service Required</label>
                  <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none border-2" style={{ borderColor: "#E2E8F0" }}>
                    <option value="">Select a service</option>
                    {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                    <option>General Checkup</option>
                    <option>Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "#374151" }}>Preferred Time</label>
                  <select value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none border-2" style={{ borderColor: "#E2E8F0" }}>
                    <option value="">Select a time</option>
                    <option>Morning (9:00 AM – 12:00 PM)</option>
                    <option>Afternoon (12:00 PM – 4:00 PM)</option>
                    <option>Evening (4:00 PM – 8:00 PM)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: "#374151" }}>Additional Notes</label>
                  <textarea rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Any symptoms or specific concerns..."
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none border-2 resize-none" style={{ borderColor: "#E2E8F0" }} />
                </div>
                <button type="submit"
                  className="w-full py-4 rounded-xl font-bold text-base text-white transition-transform hover:scale-105 shadow-lg"
                  style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
                  Confirm Appointment ✓
                </button>
                <p className="text-xs text-center" style={{ color: "#9CA3AF" }}>
                  We'll call you within 2 hours to confirm. No spam, ever.
                </p>
              </form>
            )}
          </div>

          {/* Contact info + map */}
          <div className="space-y-6">
            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden shadow-lg flex flex-col items-center justify-center"
              style={{ background: `linear-gradient(160deg,#EEF8FB,#d4eef5)`, height: 260, border: `2px solid rgba(11,110,138,0.12)` }}>
              <div className="text-6xl mb-3">📍</div>
              <div className="font-bold text-base" style={{ color: DARK_TEAL, fontFamily: "Georgia,serif" }}>Our Location</div>
              <div className="text-sm mt-2 text-center px-6 leading-relaxed" style={{ color: SLATE }}>
               {CLINIC.address}
              </div>
              <a href={CLINIC.mapUrl} target="_blank" rel="noopener noreferrer"
                className="mt-4 px-5 py-2.5 rounded-full text-sm font-bold text-white transition-transform hover:scale-105"
                style={{ background: TEAL }}>
                📍 Open in Google Maps
              </a>
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: "📞", label: "Phone", val: CLINIC.phoneDisplay, link: `tel:${CLINIC.phone}` },
                { icon: "💬", label: "WhatsApp", val: "Chat Instantly", link: `https://wa.me/91${CLINIC.phone}` },
                { icon: "🕐", label: "Mon – Sat", val: "9:00 AM – 8:00 PM" },
                { icon: "📍", label: "Address", val: "Danavai Peta, Rajamahendravaram" },
              ].map((c, i) => (
                <div key={i} className="rounded-2xl p-4 flex items-start gap-3" style={{ background: "white" }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: `rgba(11,110,138,0.08)` }}>{c.icon}</div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide" style={{ color: "#9CA3AF" }}>{c.label}</div>
                    {c.link ? (
                      <a href={c.link} className="font-semibold text-sm mt-0.5 block hover:opacity-70 transition-opacity" style={{ color: TEAL }}>{c.val}</a>
                    ) : (
                      <div className="font-semibold text-sm mt-0.5" style={{ color: "#1A202C" }}>{c.val}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency */}
            <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: `${CORAL}15`, border: `2px solid ${CORAL}30` }}>
              <span className="text-3xl">🚨</span>
              <div>
                <div className="font-bold text-sm" style={{ color: CORAL }}>Dental Emergency?</div>
                <div className="text-xs mt-1" style={{ color: SLATE }}>Call us immediately — we'll see you as soon as possible.</div>
                <a href={`tel:${CLINIC.phone}`} className="mt-2 inline-block text-sm font-bold" style={{ color: CORAL }}>{CLINIC.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps embed hint */}
      <section className="py-8 px-4" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-lg" style={{ height: 300, background: `linear-gradient(135deg,#EEF8FB,#d4eef5)`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
            <div className="text-5xl mb-4">🗺️</div>
            <div className="font-bold text-lg" style={{ fontFamily: "Georgia,serif", color: DARK_TEAL }}>Find Us on Google Maps</div>
            <div className="text-sm mt-2 text-center" style={{ color: SLATE }}>{CLINIC.address}</div>
            <a href={CLINIC.mapUrl} target="_blank" rel="noopener noreferrer"
              className="mt-5 px-7 py-3 rounded-full text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
              style={{ background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})` }}>
              📍 Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import {
  CLINIC,
  SERVICES,
  REVIEWS,
  TEAL,
  DARK_TEAL,
  GOLD,
  IVORY,
  CORAL,
  SLATE,
  HERO,
  HERO_FEATURES,
  STATS,
  WHY_CHOOSE_US,
  before_and_after_teeth,
  FAQ_CATEGORIES,
} from "@/lib/data";

function useCountUp(target: number, duration = 1800, trigger = true) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function BeforeAfterSlider({
  label,
  before,
  after,
  defaultPct = 50,
}: {
  label: string;
  before: string;
  after: string;
  defaultPct?: number;
}) {
  const [pct, setPct] = useState(defaultPct);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();

    setPct(
      Math.max(
        5,
        Math.min(95, ((clientX - rect.left) / rect.width) * 100)
      )
    );
  };

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden shadow-xl"
      style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
    >
      <div
        ref={trackRef}
        className="relative aspect-[4/3] cursor-ew-resize select-none"
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        {/* Before */}
        <img
          src={before}
          alt={`${label} Before`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* After */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - pct}% 0 0)`,
          }}
        >
          <img
            src={after}
            alt={`${label} After`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Divider */}
        <div
          className="absolute top-0 bottom-0 z-20"
          style={{
            left: `${pct}%`,
            transform: "translateX(-50%)",
          }}
        >
          <div className="w-1 h-full bg-white shadow-lg" />
        </div>

        {/* Handle */}
        <div
          className="absolute z-30"
          style={{
            left: `${pct}%`,
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <div
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xl border-4"
            style={{
              borderColor: TEAL,
              color: TEAL,
            }}
          >
            ⟷
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 z-30">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            BEFORE
          </span>
        </div>

        <div className="absolute top-4 right-4 z-30">
          <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            AFTER
          </span>
        </div>
      </div>

      <div className="p-4 text-center">
        <h3
          className="font-bold text-lg"
          style={{ color: DARK_TEAL }}
        >
          {label}
        </h3>
      </div>
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b cursor-pointer"
      style={{ borderColor: "#e2e8f0" }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between py-4 gap-3">
        <span className="font-semibold text-sm" style={{ color: "#2D3748" }}>
          {q}
        </span>
        <span
          className="text-xl flex-shrink-0 transition-transform duration-300"
          style={{ color: TEAL, transform: open ? "rotate(45deg)" : "none" }}
        >
          +
        </span>
      </div>
      {open && (
        <div className="pb-4 text-sm leading-relaxed" style={{ color: SLATE }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { ref: statsRef, inView: statsInView } = useInView();
  const { ref: servicesRef, inView: servicesInView } = useInView();
  const { ref: reviewsRef, inView: reviewsInView } = useInView();
  const { ref: heroRef, inView: heroInView } = useInView(0.05);
  const [reviewIdx, setReviewIdx] = useState(0);

  const patients = useCountUp(STATS.patients, 1600, statsInView);
  const years = useCountUp(STATS.years, 1200, statsInView);
  const treatments = useCountUp(STATS.treatments, 2000, statsInView);

  useEffect(() => {
    const t = setInterval(
      () => setReviewIdx((i) => (i + 1) % REVIEWS.length),
      4000,
    );
    return () => clearInterval(t);
  }, []);

  const fadeUp = (delay = 0, inView = true): React.CSSProperties => ({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  return (
    <div style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg,${IVORY} 0%,#EEF8FB 100%)`,
          minHeight: "90vh",
        }}
      >
        <div
          className="absolute rounded-full opacity-10"
          style={{
            width: 600,
            height: 600,
            background: TEAL,
            top: -200,
            right: -120,
          }}
        />
        <div
          className="absolute rounded-full opacity-5"
          style={{
            width: 400,
            height: 400,
            background: GOLD,
            bottom: -80,
            left: -100,
          }}
        />
        <div
          ref={heroRef}
          className="max-w-7xl mx-auto px-4 sm:px-8 py-16 grid md:grid-cols-2 gap-12 items-center"
          style={{ minHeight: "88vh" }}
        >
          <div>
            <div style={fadeUp(0, heroInView)}>
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
                style={{ background: `rgba(11,110,138,0.10)`, color: TEAL }}
              >
                ⭐⭐⭐⭐⭐ 4.9 · {CLINIC.reviews} Google Reviews
              </span>
            </div>
            <h1
              style={{
                ...fadeUp(0.1, heroInView),
                fontFamily: "Georgia,serif",
                fontSize: "clamp(2rem,4.5vw,3.4rem)",
                lineHeight: 1.15,
                fontWeight: 800,
                color: "#1A202C",
                marginBottom: 16,
              }}
            >
              {HERO.title}
              <br />
              <span style={{ color: TEAL }}>{HERO.location}</span>
            </h1>
            <p
              style={{
                ...fadeUp(0.2, heroInView),
                color: SLATE,
                fontSize: 18,
                lineHeight: 1.7,
                marginBottom: 32,
                maxWidth: 490,
              }}
            >
              {HERO.description}
            </p>
            <div
              style={fadeUp(0.3, heroInView)}
              className="flex flex-wrap gap-3 mb-8"
            >
              <Link
                href="/contact"
                className="px-7 py-4 rounded-full text-white font-bold text-base shadow-xl transition-transform hover:scale-105"
                style={{
                  background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})`,
                }}
              >
                Book Free Consultation →
              </Link>
              <a
                href={`tel:${CLINIC.phone}`}
                className="px-7 py-4 rounded-full font-bold text-base border-2 flex items-center gap-2 transition-transform hover:scale-105"
                style={{ borderColor: GOLD, color: GOLD }}
              >
                📞 Call Now
              </a>
            </div>
            <div
              style={fadeUp(0.4, heroInView)}
              className="flex flex-wrap gap-2"
            >
              {HERO_FEATURES.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: "white",
                    color: "#2D3748",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div style={{ ...fadeUp(0.15, heroInView), position: "relative" }}>
            <div
              className="relative mx-auto"
              style={{ width: 340, maxWidth: "100%" }}
            >
              <div
                className="rounded-3xl overflow-hidden shadow-2xl flex flex-col items-center justify-center"
                style={{
                  background: `linear-gradient(160deg,${TEAL} 0%,${DARK_TEAL} 100%)`,
                  height: 380,
                }}
              >
                <div className="text-8xl">👨‍⚕️</div>
                <div className="text-white text-center mt-4 px-6">
                  <div
                    className="font-bold text-xl"
                    style={{ fontFamily: "Georgia,serif" }}
                  >
                    Expert Dental Care
                  </div>
                  <div className="text-sm opacity-80 mt-1">
                    Rajamahendravaram's Most Trusted
                  </div>
                </div>
              </div>
              <div
                className="absolute flex items-center gap-2 px-3 py-2 rounded-xl shadow-xl"
                style={{
                  background: "white",
                  top: 20,
                  right: -20,
                  transform: "rotate(3deg)",
                }}
              >
                <span className="text-xl">⭐</span>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: DARK_TEAL }}
                  >
                    4.9 Rating
                  </div>
                  <div className="text-xs text-gray-500">
                    {CLINIC.reviews} Reviews
                  </div>
                </div>
              </div>
              <div
                className="absolute flex items-center gap-2 px-3 py-2 rounded-xl shadow-xl"
                style={{
                  background: "white",
                  bottom: 60,
                  left: -24,
                  transform: "rotate(-2deg)",
                }}
              >
                <span className="text-xl">🦷</span>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: DARK_TEAL }}
                  >
                    Root Canal
                  </div>
                  <div className="text-xs text-gray-500">Specialists</div>
                </div>
              </div>
              <div
                className="absolute flex items-center gap-2 px-3 py-2 rounded-xl shadow-xl"
                style={{
                  background: GOLD,
                  bottom: -10,
                  right: -10,
                  transform: "rotate(1deg)",
                }}
              >
                <span className="text-base">🧒</span>
                <div className="font-bold text-sm text-white">
                  Child Friendly
                </div>
              </div>
            </div>
          </div>
        </div>
        <svg
          viewBox="0 0 1440 60"
          className="w-full"
          style={{ display: "block", marginTop: -2 }}
        >
          <path fill={TEAL} d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
        </svg>
      </section>

      {/* ── STATS BAR ── */}
      <div
        ref={statsRef}
        className="py-8 text-white"
        style={{ background: TEAL }}
      >
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { val: `${patients}+`, label: "Happy Patients" },
            { val: `${CLINIC.rating}★`, label: "Google Rating" },
            { val: `${years}+`, label: "Years Experience" },
            {
              val: `${Math.floor(treatments / 1000)}K+`,
              label: "Treatments Done",
            },
          ].map((s, i) => (
            <div key={i}>
              <div
                className="font-bold"
                style={{ fontFamily: "Georgia,serif", fontSize: 34 }}
              >
                {s.val}
              </div>
              <div className="text-sm opacity-80 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <svg
        viewBox="0 0 1440 40"
        className="w-full"
        style={{ display: "block", background: IVORY, marginTop: -1 }}
      >
        <path fill={TEAL} d="M0,0 L1440,0 L1440,20 C1080,40 360,0 0,20 Z" />
      </svg>

      {/* ── SERVICES ── */}
      <section
        ref={servicesRef}
        className="py-20 px-4"
        style={{ background: IVORY }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12" style={fadeUp(0, servicesInView)}>
            <div
              className="text-sm font-bold uppercase tracking-widest mb-3"
              style={{ color: GOLD }}
            >
              Our Specialties
            </div>
            <h2
              style={{
                fontFamily: "Georgia,serif",
                fontSize: "clamp(1.6rem,3vw,2.4rem)",
                color: "#1A202C",
                fontWeight: 800,
              }}
            >
              Comprehensive Dental Care Under One Roof
            </h2>
            <p
              className="mt-3 text-base"
              style={{ color: "#718096", maxWidth: 480, margin: "12px auto 0" }}
            >
              From routine cleanings to advanced root canals — we do it all,
              gently.
            </p>
          </div>
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {SERVICES.slice(0, 6).map((s, i) => (
                <Link href="/services" key={s.id}>
                  <div
                    className="group rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 h-full"
                    style={{
                      ...fadeUp(0.1 + i * 0.07, servicesInView),
                      background: "white",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110"
                      style={{ background: "rgba(11,110,138,0.08)" }}
                    >
                      {s.icon}
                    </div>
                    <h3
                      className="font-bold text-base mb-2"
                      style={{ color: "#1A202C" }}
                    >
                      {s.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#718096" }}
                    >
                      {s.short}
                    </p>
                    <div
                      className="mt-4 text-sm font-semibold"
                      style={{ color: TEAL }}
                    >
                      Learn More →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            {SERVICES.length > 6 && (
              <div className="w-full flex justify-center md:justify-end mt-8">
                <Link href="/services">
                  <button
                    className="px-6 py-2 rounded-xl font-semibold border-2 transition-all hover:scale-105"
                    style={{
                      borderColor: TEAL,
                      color: TEAL,
                      backgroundColor: "transparent",
                    }}
                  >
                    See More →
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full font-bold text-white shadow-lg inline-block transition-transform hover:scale-105"
              style={{
                background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})`,
              }}
            >
              🦷 Book Free Consultation →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 px-4" style={{ background: "white" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden shadow-xl"
              style={{
                background: `linear-gradient(160deg,#EEF8FB,${IVORY})`,
                height: 380,
                border: `3px solid rgba(11,110,138,0.12)`,
              }}
            >
              {WHY_CHOOSE_US.imageSection.image ? (
                <div className="relative w-full h-full">
                  <img
                    src={WHY_CHOOSE_US.imageSection.image}
                    alt={WHY_CHOOSE_US.imageSection.title}
                    className="w-full h-full object-cover"
                  />

                  {/* <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-8">
                    <h3
                      className="font-bold text-2xl text-white"
                      style={{ fontFamily: "Georgia,serif" }}
                    >
                      {WHY_CHOOSE_US.imageSection.title}
                    </h3>

                    <div className="text-sm text-white/90 mt-2">
                      {WHY_CHOOSE_US.imageSection.description
                        .split("\n")
                        .map((line, index) => (
                          <div key={index}>{line}</div>
                        ))}
                    </div>
                  </div> */}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center px-8">
                  <div className="text-8xl">
                    {WHY_CHOOSE_US.imageSection.icon}
                  </div>

                  <div
                    className="font-bold text-xl mt-4"
                    style={{
                      fontFamily: "Georgia,serif",
                      color: DARK_TEAL,
                    }}
                  >
                    {WHY_CHOOSE_US.imageSection.title}
                  </div>

                  <div className="text-sm mt-2" style={{ color: SLATE }}>
                    {WHY_CHOOSE_US.imageSection.description
                      .split("\n")
                      .map((line, index) => (
                        <div key={index}>{line}</div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className="absolute bottom-6 left-4 right-4 py-3 px-4 rounded-xl text-center text-white text-sm font-bold shadow-xl"
              style={{
                background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})`,
              }}
            >
              {WHY_CHOOSE_US.imageSection.ratingText}
            </div>
          </div>

          {/* Right Side */}
          <div>
            <div
              className="text-sm font-bold uppercase tracking-widest mb-3"
              style={{ color: GOLD }}
            >
              {WHY_CHOOSE_US.badge}
            </div>

            <h2
              style={{
                fontFamily: "Georgia,serif",
                fontSize: "clamp(1.5rem,2.5vw,2.2rem)",
                color: "#1A202C",
                fontWeight: 800,
                marginBottom: 32,
              }}
            >
              {WHY_CHOOSE_US.title}
            </h2>

            {WHY_CHOOSE_US.features.map((p, i) => (
              <div key={i} className="flex gap-4 mb-5">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{
                    background: "rgba(11,110,138,0.08)",
                  }}
                >
                  {p.icon}
                </div>

                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: "#1A202C" }}
                  >
                    {p.title}
                  </div>

                  <div
                    className="text-sm mt-1 leading-relaxed"
                    style={{ color: SLATE }}
                  >
                    {p.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ── */}
      <section
        className="py-20 px-4 text-white"
        style={{ background: `linear-gradient(135deg,${DARK_TEAL},${TEAL})` }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="text-sm font-bold uppercase tracking-widest mb-3"
              style={{ color: GOLD }}
            >
              Visual Proof
            </div>
            <h2
              style={{
                fontFamily: "Georgia,serif",
                fontSize: "clamp(1.6rem,3vw,2.4rem)",
                fontWeight: 800,
              }}
            >
              Real Results from Real Patients
            </h2>
            <p className="mt-3 text-sm opacity-80">
              Drag the slider to reveal the transformation ↔
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {before_and_after_teeth.map((item, index) => (
            <BeforeAfterSlider
              key={index}
              label={item.title}
              before={item.before}
              after={item.after}
            />
          ))}
        </div>
          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full font-bold border-2 inline-block transition-transform hover:scale-105"
              style={{ borderColor: GOLD, color: GOLD }}
            >
              Ready for Your Transformation? Book Now →
            </Link>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section
        ref={reviewsRef}
        className="py-20 px-4"
        style={{ background: "white" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12" style={fadeUp(0, reviewsInView)}>
            <div className="text-3xl mb-3">⭐⭐⭐⭐⭐</div>
            <h2
              style={{
                fontFamily: "Georgia,serif",
                fontSize: "clamp(1.5rem,2.5vw,2.2rem)",
                color: "#1A202C",
                fontWeight: 800,
              }}
            >
              What Our Patients Are Saying
            </h2>
            <div className="mt-2 text-sm" style={{ color: "#718096" }}>
              4.9 Stars — {CLINIC.reviews} Verified Google Reviews
            </div>
          </div>
          {/* Featured */}
          <div
            className="relative mb-8 rounded-2xl p-8 shadow-xl"
            style={{ background: IVORY }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})`,
                }}
              >
                {REVIEWS[reviewIdx].init}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="font-bold text-sm"
                    style={{ color: "#1A202C" }}
                  >
                    {REVIEWS[reviewIdx].name}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full text-white"
                    style={{ background: "#4285F4" }}
                  >
                    Google
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: `rgba(11,110,138,0.10)`, color: TEAL }}
                  >
                    {REVIEWS[reviewIdx].service}
                  </span>
                </div>
                <div className="text-yellow-400 text-sm mb-2">★★★★★</div>
                <p className="text-sm leading-relaxed" style={{ color: SLATE }}>
                  "{REVIEWS[reviewIdx].text}"
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {REVIEWS.slice(0, 3).map((r, i) => (
              <div
                key={i}
                className="rounded-xl p-5 shadow"
                style={{
                  ...fadeUp(0.1 + i * 0.1, reviewsInView),
                  background: IVORY,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{
                      background: `linear-gradient(135deg,${TEAL},${DARK_TEAL})`,
                    }}
                  >
                    {r.init}
                  </div>
                  <div>
                    <div
                      className="font-semibold text-xs"
                      style={{ color: "#1A202C" }}
                    >
                      {r.name}
                    </div>
                    <div className="text-yellow-400 text-xs">★★★★★</div>
                  </div>
                  <span
                    className="ml-auto text-xs px-2 py-0.5 rounded-full text-white"
                    style={{ background: "#4285F4" }}
                  >
                    G
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: SLATE }}>
                  "{r.text.slice(0, 110)}…"
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/testimonials"
              className="text-sm font-semibold"
              style={{ color: TEAL }}
            >
              See All {CLINIC.reviews} Reviews →
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-20 px-4 text-white text-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg,${TEAL} 0%,${DARK_TEAL} 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <div
            className="text-sm font-bold uppercase tracking-widest mb-4"
            style={{ color: GOLD }}
          >
            Book Today
          </div>
          <h2
            style={{
              fontFamily: "Georgia,serif",
              fontSize: "clamp(1.8rem,3.5vw,2.8rem)",
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            Your Healthiest Smile Starts Today
          </h2>
          <p className="text-base opacity-85 mb-10">
            Same-day appointments available. Pain-free treatment guaranteed.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full font-bold text-base border-2 border-white text-white inline-block transition-transform hover:scale-105"
              style={{}}
            >
              📅 Book Appointment
            </Link>
            <a
              href={`tel:${CLINIC.phone}`}
              className="px-8 py-4 rounded-full font-bold text-base border-2 flex items-center gap-2 transition-transform hover:scale-105"
              style={{ borderColor: GOLD, color: GOLD }}
            >
              📞 Call: {CLINIC.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/91${CLINIC.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full font-bold text-sm text-white transition-transform hover:scale-105"
              style={{ background: "#25D366" }}
            >
              💬 WhatsApp Us
            </a>
          </div>
          {/* Mini form */}
          <div
            className="rounded-2xl p-6 max-w-xl mx-auto"
            style={{
              background: "rgba(255,255,255,0.10)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.20)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                placeholder="Your Name"
                className="rounded-xl px-4 py-3 text-sm w-full outline-none bg-white/10 border border-white/20 text-white placeholder-white/60"
              />
              <input
                placeholder="Phone Number"
                className="rounded-xl px-4 py-3 text-sm w-full outline-none bg-white/10 border border-white/20 text-white placeholder-white/60"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <select className="rounded-xl px-4 py-3 text-sm w-full outline-none bg-white/10 border border-white/20 text-white">
                <option disabled className="text-black">Select Service</option>
                {SERVICES.map((s) => (
                  <option key={s.id} className="text-black">{s.title}</option>
                ))}
              </select>
              <select className="rounded-xl px-4 py-3 text-sm w-full outline-none bg-white/10 border border-white/20 text-white">
                <option className="text-black">Preferred Time</option>
                <option className="text-black">Morning (9–12)</option>
                <option className="text-black">Afternoon (12–4)</option>
                <option className="text-black">Evening (4–8)</option>
              </select>
            </div>
            <button
              className="w-full py-3 rounded-xl font-bold text-sm transition-transform hover:scale-105"
              style={{ background: GOLD, color: "white" }}
            >
              Confirm Appointment ✓
            </button>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-4" style={{ background: IVORY }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="text-sm font-bold uppercase tracking-widest mb-3"
              style={{ color: GOLD }}
            >
              FAQ
            </div>
            <h2
              style={{
                fontFamily: "Georgia,serif",
                fontSize: "clamp(1.5rem,2.5vw,2.2rem)",
                color: "#1A202C",
                fontWeight: 800,
              }}
            >
              Common Questions Answered
            </h2>
          </div>
          <div
            className="rounded-2xl p-6"
            style={{
              background: "white",
              boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            }}
          >
            {FAQ_CATEGORIES.flatMap(cat => cat.items)
            .slice(0, 5)
            .map((f, i) => (
              <FAQItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/faq"
              className="text-sm font-semibold"
              style={{ color: TEAL }}
            >
              See All Questions →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

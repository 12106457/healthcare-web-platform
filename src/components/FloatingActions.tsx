import { Link } from "wouter";
import { CLINIC, TEAL, GOLD } from "@/lib/data";

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-5 flex flex-col gap-3 z-50">
      <a
        href={`https://wa.me/91${CLINIC.phone}`}
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp"
        className="w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-transform hover:scale-110 active:scale-95"
        style={{ background: "#25D366" }}
      >
        💬
      </a>
      <Link
        href="/contact"
        title="Book Appointment"
        className="w-14 h-14 rounded-full shadow-2xl text-white flex items-center justify-center text-2xl transition-transform hover:scale-110 active:scale-95"
        style={{ background: TEAL }}
      >
        📅
      </Link>
      <a
        href={`tel:${CLINIC.phone}`}
        title="Call Now"
        className="w-14 h-14 rounded-full shadow-2xl text-white flex items-center justify-center text-2xl transition-transform hover:scale-110 active:scale-95"
        style={{ background: GOLD }}
      >
        📞
      </a>
    </div>
  );
}

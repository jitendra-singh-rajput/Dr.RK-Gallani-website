import { Phone, MessageSquare, Calendar } from "lucide-react";

interface FloatingCTAProps {
  onBookClick: () => void;
}

export default function FloatingCTA({ onBookClick }: FloatingCTAProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 pointer-events-none">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917314911280?text=Hello%20Dr.%20Gallani%20Clinic,%20I%20would%20like%20to%20schedule%20a%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 pointer-events-auto group relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          WhatsApp Support
        </span>
      </a>

      {/* Phone Call Button */}
      <a
        href="tel:+917314911280"
        className="w-12 h-12 rounded-full bg-teal-700 hover:bg-teal-600 text-white shadow-lg flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 pointer-events-auto group relative animate-pulse hover:animate-none"
        aria-label="Call Gallani Clinic"
      >
        <Phone className="w-5 h-5" />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          Call Clinic (+91 731 491 1280)
        </span>
      </a>

      {/* Booking Calendar Shortcut */}
      <button
        onClick={onBookClick}
        className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95 pointer-events-auto group relative"
        aria-label="Book Slot"
      >
        <Calendar className="w-5 h-5" />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          Schedule Appointment
        </span>
      </button>
    </div>
  );
}

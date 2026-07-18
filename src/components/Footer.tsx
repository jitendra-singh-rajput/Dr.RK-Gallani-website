import { Award, ShieldCheck, Mail, Phone, MapPin, Heart, Clock } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  currentPage: string;
}

export default function Footer({ setCurrentPage, currentPage }: FooterProps) {
  const handleLinkClick = (id: string, view: string = "home") => {
    setCurrentPage(view);
    setTimeout(() => {
      if (view === "home") {
        const element = document.getElementById(id);
        if (element) {
          const navbarHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - navbarHeight,
            behavior: "smooth",
          });
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <footer className="bg-slate-900 text-slate-400 font-sans pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Doctor Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleLinkClick("hero", "home")}>
              <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-600/10">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-lg font-bold font-display text-white tracking-tight leading-none">
                  Dr. R.K. Gallani
                </span>
                <span className="block text-xs text-teal-400 font-medium tracking-wide uppercase mt-0.5">
                  Gallani Clinic
                </span>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              Led by Dr. Raj Kumar Gallani (MBBS, 1995), a senior physician with 31+ years of experience in General and Family Medicine. Trusted by thousands of families in Indore.
            </p>

            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>Reg MP-536 • M.P. Medical Council</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Home Dashboard", id: "hero" },
                { name: "About Doctor Bio", id: "about" },
                { name: "Clinical Services", id: "services" },
                { name: "Google Reputation", id: "testimonials" },
                { name: "Interactive Tour", id: "gallery" },
                { name: "Book Slot Now", id: "appointment" },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-teal-400 transition-colors cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Timing Hours */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider">
              Consultation Timings
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-teal-400 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block text-xs uppercase tracking-wider">Monday – Saturday</span>
                  <span className="block text-slate-300 mt-1">10:00 AM – 02:30 PM</span>
                  <span className="block text-teal-400 mt-0.5">06:00 PM – 09:30 PM</span>
                </div>
              </div>
              <div className="flex items-start space-x-2.5 pt-2 border-t border-slate-800/60">
                <Clock className="w-4 h-4 text-rose-500 mt-0.5" />
                <div>
                  <span className="font-semibold text-rose-500 block text-xs uppercase tracking-wider">Sunday</span>
                  <span className="block text-slate-500 mt-1">Clinic Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div className="space-y-6">
            <h4 className="text-white font-bold font-display text-sm uppercase tracking-wider">
              Clinic Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-300 text-xs">
                  30-A, Sarvodaya Nagar, Loha Mandi Road, Sapna Sangeeta Road, Near New Ganesh Bakery, Snehnagar, Indore, MP 452001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <a href="tel:+917314911280" className="hover:text-teal-400 transition-colors font-mono">
                  +91 731 491 1280
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <a href="mailto:contact@gallaniclinic.com" className="hover:text-teal-400 transition-colors">
                  contact@gallaniclinic.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Footer */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          
          <div className="space-y-1.5 text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()} Gallani Clinic. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-500">
              MP Medical Council Registration Number: MP-536 (Dr. Raj Kumar Gallani)
            </p>
          </div>

          {/* Privacy & Legal links */}
          <div className="flex space-x-6">
            <button
              onClick={() => handleLinkClick("", "privacy")}
              className={`hover:text-teal-400 transition-colors cursor-pointer ${
                currentPage === "privacy" ? "text-teal-400 font-bold" : ""
              }`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleLinkClick("", "terms")}
              className={`hover:text-teal-400 transition-colors cursor-pointer ${
                currentPage === "terms" ? "text-teal-400 font-bold" : ""
              }`}
            >
              Terms of Use
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}

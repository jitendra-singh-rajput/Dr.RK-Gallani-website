import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  activeSection: string;
}

export default function Navbar({ currentPage, setCurrentPage, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", id: "hero", view: "home" },
    { name: "About Doctor", id: "about", view: "home" },
    { name: "Services", id: "services", view: "home" },
    { name: "Why Choose Us", id: "why-choose-us", view: "home" },
    { name: "Testimonials", id: "testimonials", view: "home" },
    { name: "Clinic", id: "clinic-info", view: "home" },
    { name: "Contact", id: "contact", view: "home" },
  ];

  const handleLinkClick = (link: { name: string; id: string; view: string }) => {
    setIsOpen(false);
    if (link.view === "home") {
      setCurrentPage("home");
      setTimeout(() => {
        const element = document.getElementById(link.id);
        if (element) {
          const navbarHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: elementPosition - navbarHeight,
            behavior: "smooth",
          });
        }
      }, 100);
    } else {
      setCurrentPage(link.view);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBookClick = () => {
    setIsOpen(false);
    setCurrentPage("home");
    setTimeout(() => {
      const element = document.getElementById("appointment");
      if (element) {
        const navbarHeight = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - navbarHeight,
          behavior: "smooth",
        });
      }
    }, 100);
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div
            onClick={() => handleLinkClick({ name: "Home", id: "hero", view: "home" })}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white shadow-md shadow-teal-700/20 group-hover:bg-teal-600 transition-colors">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-lg font-bold font-display text-slate-900 tracking-tight leading-none">
                Dr. R.K. Gallani
              </span>
              <span className="block text-xs text-teal-600 font-medium tracking-wide uppercase mt-0.5">
                Gallani Clinic Indore
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isCurrentSection =
                currentPage === "home" && activeSection === link.id;
              return (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isCurrentSection
                      ? "text-teal-700 bg-teal-50"
                      : "text-slate-600 hover:text-teal-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call & Booking CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+917314911280"
              className="flex items-center space-x-2 text-slate-700 hover:text-teal-700 text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-teal-600 animate-pulse" />
              <span>+91 731 491 1280</span>
            </a>
            <button
              onClick={handleBookClick}
              className="px-5 py-2.5 bg-teal-700 text-white font-medium text-sm rounded-xl shadow-md shadow-teal-700/10 hover:bg-teal-600 hover:shadow-teal-600/20 active:scale-98 transition-all cursor-pointer flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              href="tel:+917314911280"
              className="p-2 bg-teal-50 text-teal-700 rounded-lg"
              aria-label="Call Doctor"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-teal-700 hover:bg-slate-50 transition-colors"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isCurrentSection =
                  currentPage === "home" && activeSection === link.id;
                return (
                  <button
                    key={link.name}
                    onClick={() => handleLinkClick(link)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isCurrentSection
                        ? "text-teal-700 bg-teal-50"
                        : "text-slate-600 hover:text-teal-600 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <a
                  href="tel:+917314911280"
                  className="flex items-center justify-center space-x-2 w-full py-3 border border-slate-200 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  <span>Call +91 731 491 1280</span>
                </a>
                <button
                  onClick={handleBookClick}
                  className="w-full py-3 bg-teal-700 text-white font-medium rounded-xl shadow-md text-center hover:bg-teal-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

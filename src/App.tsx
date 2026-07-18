import { useState, useEffect } from "react";
import SEOHead from "./components/SEOHead";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import AppointmentForm from "./components/AppointmentForm";
import ClinicInfo from "./components/ClinicInfo";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import CookieConsent from "./components/CookieConsent";
import PrivacyPolicy from "./components/PrivacyPolicy";
import Terms from "./components/Terms";
import NotFound from "./components/NotFound";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [activeSection, setActiveSection] = useState<string>("hero");

  // Standard SEO canonical URL based on user environment
  const canonicalUrl = "https://drrkgallaniclinic.com";

  // Dynamic Scroll Section Tracker for Home page navigation indicator
  useEffect(() => {
    if (currentPage !== "home") return;

    const handleScroll = () => {
      const sections = [
        "hero",
        "about",
        "services",
        "why-choose-us",
        "testimonials",
        "clinic-info",
        "contact",
      ];
      
      const scrollPosition = window.scrollY + 200; // Offset for navbar height and breathing room

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  // Navigate back to home dashboard scroll-to-top handler
  const handleBackToHome = () => {
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Scroll to appointment element handler
  const handleBookAppointmentScroll = () => {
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

  const handleCallClinic = () => {
    window.location.href = "tel:+917314911280";
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between font-sans selection:bg-teal-700/10 selection:text-teal-900">
      
      {/* Dynamic SEO Optimization */}
      {currentPage === "home" && (
        <SEOHead
          title="Best General & Family Physician in Indore"
          description="Consult Dr. Raj Kumar Gallani, a highly trusted general physician with 31+ years of experience. Gallani Clinic Indore is situated near Sapna Sangeeta, Indore. Specializing in primary family medicine, diabetes, BP management, fever, and respiratory support."
          canonicalUrl={canonicalUrl}
          keywords="General Physician in Indore, Best Physician in Indore, Family Doctor in Indore, Dr Raj Kumar Gallani, Gallani Clinic, General Physician near Sapna Sangeeta, Doctor in Snehnagar Indore, Family Physician Indore, Snehnagar Clinic"
        />
      )}

      {currentPage === "privacy" && (
        <SEOHead
          title="Privacy Policy & Medical Consent"
          description="Review Gallani Clinic's strict patient confidentiality standards, data processing, and clinical HIPAA compliance guarantees."
          canonicalUrl={`${canonicalUrl}/privacy`}
          pageType="website"
        />
      )}

      {currentPage === "terms" && (
        <SEOHead
          title="Terms of Service & Clinical Disclaimers"
          description="Read the official consulting terms, emergency trauma guidelines, and patient standards of conduct for Gallani Clinic Indore."
          canonicalUrl={`${canonicalUrl}/terms`}
          pageType="website"
        />
      )}

      {currentPage === "404" && (
        <SEOHead
          title="404 Page Not Found"
          description="The requested clinic link could not be located on the server. Please return to the Home page."
          canonicalUrl={`${canonicalUrl}/404`}
          pageType="website"
        />
      )}

      {/* Persistent Sticky Header */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        activeSection={activeSection}
      />

      {/* Main Dynamic View Layout */}
      <main className="grow">
        {currentPage === "home" && (
          <>
            <Hero
              onBookAppointment={handleBookAppointmentScroll}
              onCallNow={handleCallClinic}
            />
            <About />
            <Services />
            <WhyChooseUs />
            <Testimonials />
            <Gallery />
            <AppointmentForm />
            <ClinicInfo />
            <Contact />
          </>
        )}

        {currentPage === "privacy" && <PrivacyPolicy onBackToHome={handleBackToHome} />}
        {currentPage === "terms" && <Terms onBackToHome={handleBackToHome} />}
        {currentPage === "404" && <NotFound onBackToHome={handleBackToHome} />}
      </main>

      {/* Floating Call, WhatsApp & Booking CTAs */}
      <FloatingCTA onBookClick={handleBookAppointmentScroll} />

      {/* Minimal Privacy Consent */}
      <CookieConsent />

      {/* Global Comprehensive Footer */}
      <Footer setCurrentPage={setCurrentPage} currentPage={currentPage} />
    </div>
  );
}

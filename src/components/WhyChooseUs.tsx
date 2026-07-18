import { 
  Award, HeartHandshake, CreditCard, Smile, 
  Zap, HeartPulse, Building, CheckCircle 
} from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Experienced Doctor",
      desc: "Under the leadership of Dr. Raj Kumar Gallani with 31+ years of expert clinical practice since 1995.",
      icon: Award,
    },
    {
      title: "Personalized Care",
      desc: "Detailed personal diagnostics where the patient is heard, respected, and thoroughly examined.",
      icon: HeartHandshake,
    },
    {
      title: "Affordable Consultation",
      desc: "Ethical medical guidelines with absolutely reasonable consultation fees, enabling quality care for everyone.",
      icon: CreditCard,
    },
    {
      title: "Patient Friendly Environment",
      desc: "Warm and courteous clinical interaction which reduces patient stress and boosts psychological healing.",
      icon: Smile,
    },
    {
      title: "Quick, Accurate Diagnosis",
      desc: "Methodical, evidence-backed evaluation preventing unnecessary chemical tests or diagnostic delays.",
      icon: Zap,
    },
    {
      title: "Long-term Family Care",
      desc: "Continuous care looking after the chronic metabolic needs of multiple generations of Indore families.",
      icon: HeartPulse,
    },
    {
      title: "Modern Sanitary Clinic",
      desc: "Hygienically clean waiting lobbies, sanitized consulting rooms, and safe modern disposal practices.",
      icon: Building,
    },
    {
      title: "Trusted Local Reputation",
      desc: "A stellar community track record verified with 4.9 stars and 371+ organic Google patient reviews.",
      icon: CheckCircle,
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Why Choose Gallani Clinic?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Guiding Generations to Health, Happiness, & Vitality
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-sans mt-4 text-sm">
            We deliver ethical, premium primary health care centered completely around patient well-being.
          </p>
        </div>

        {/* 8 Bento-style Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 hover:bg-white hover:border-teal-100 hover:shadow-lg transition-all group duration-300"
            >
              <div className="p-3 bg-teal-50 text-teal-700 rounded-xl w-12 h-12 flex items-center justify-center group-hover:bg-teal-700 group-hover:text-white transition-colors duration-300">
                <feat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold font-display text-slate-900 mt-6 group-hover:text-teal-800 transition-colors">
                {feat.title}
              </h3>
              <p className="text-slate-500 font-sans text-xs sm:text-sm mt-3 leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Highlight Stats Block */}
        <div className="mt-16 bg-gradient-to-r from-teal-800 to-teal-700 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-teal-600/30 to-transparent -z-10 rounded-full" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">
                Direct Appointment Booking
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display leading-tight">
                Get Personalized Consultation with Our Senior Family Physician Today
              </h3>
              <p className="text-teal-100 font-sans text-sm sm:text-base leading-relaxed max-w-2xl">
                Skip long waiting lines by planning your visit in advance. Book a secure, convenient appointment slot now, or call the clinic directly.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 justify-end">
              <button
                onClick={() => {
                  const element = document.getElementById("appointment");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="px-6 py-3.5 bg-white text-teal-950 font-bold rounded-xl text-center shadow-lg hover:bg-slate-50 transition-colors cursor-pointer text-sm"
              >
                Schedule Appointment
              </button>
              <a
                href="tel:+917314911280"
                className="px-6 py-3.5 bg-teal-600 border border-teal-500 text-white font-bold rounded-xl text-center hover:bg-teal-500 transition-colors cursor-pointer text-sm"
              >
                Call Clinic: +91 731 491 1280
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

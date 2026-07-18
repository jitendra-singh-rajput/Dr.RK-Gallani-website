import { Calendar, Phone, Award, Star, Users, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onBookAppointment: () => void;
  onCallNow: () => void;
}

export default function Hero({ onBookAppointment, onCallNow }: HeroProps) {
  const stats = [
    {
      value: "31+",
      label: "Years of Experience",
      icon: Award,
      color: "text-teal-600 bg-teal-50",
    },
    {
      value: "371+",
      label: "Google Reviews",
      icon: Star,
      color: "text-amber-500 bg-amber-50",
    },
    {
      value: "4.9★",
      label: "Google Rating",
      icon: Star,
      color: "text-yellow-500 bg-yellow-50",
    },
    {
      value: "10K+",
      label: "Happy Patients",
      icon: Users,
      color: "text-blue-600 bg-blue-50",
    },
  ];

  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-[#F8FAFC]">
      {/* Background Decorative Patterns */}
      <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-radial from-teal-500/5 to-transparent -z-10 rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-radial from-blue-500/5 to-transparent -z-10 rounded-tr-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Reputation Badge with pulsing indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-teal-50 border border-teal-100 px-3 py-1.5 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span className="text-[11px] font-bold text-[#0F766E] uppercase tracking-widest font-sans">
                Trusted Family Physician in Indore
              </span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-slate-900 tracking-tight leading-tight"
              >
                Trusted Family Physician in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 to-teal-500">
                  Indore
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-slate-600 max-w-xl font-sans font-light leading-relaxed"
              >
                Providing compassionate, patient-first primary healthcare with 31+ years of clinical excellence. Led by Dr. Raj Kumar Gallani.
              </motion.p>
            </div>

            {/* Bullet Highlights */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {[
                "Personalized Family Medicine",
                "Chronic Illness Management",
                "Full Routine Checkups",
                "Senior Citizen Patient First Care",
              ].map((highlight) => (
                <div key={highlight} className="flex items-center space-x-2 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <span className="text-sm font-medium font-sans">{highlight}</span>
                </div>
              ))}
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onBookAppointment}
                className="px-8 py-4 bg-teal-700 hover:bg-teal-600 text-white font-semibold rounded-2xl shadow-lg shadow-teal-700/20 hover:shadow-teal-700/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center flex items-center justify-center space-x-2 cursor-pointer group"
              >
                <Calendar className="w-5 h-5 transition-transform group-hover:scale-110" />
                <span>Book Appointment</span>
              </button>
              <button
                onClick={onCallNow}
                className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold rounded-2xl shadow-sm transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Phone className="w-5 h-5 text-teal-600" />
                <span>Call Clinic Now</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Doctor & Clinic Visual Banner */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
            >
              {/* Doctor image generated with 3:4 aspect ratio */}
              <img
                src="/src/assets/images/dr_rk_gallani_1784362546725.jpg"
                alt="Dr. Raj Kumar Gallani - Senior General Physician"
                className="w-full h-auto object-cover object-top max-h-[550px]"
                referrerPolicy="no-referrer"
              />
              
              {/* Visual Decorative Blur Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              {/* Floating Name Overlay on Image */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs font-semibold text-teal-300 uppercase tracking-widest font-display">
                  Senior Physician
                </p>
                <h3 className="text-2xl font-bold font-display mt-1 leading-tight">
                  Dr. Raj Kumar Gallani
                </h3>
                <p className="text-sm font-sans text-slate-200 mt-1">
                  MBBS (1995) • Reg MP-536 • 31+ Years Experience
                </p>
              </div>
            </motion.div>

            {/* Experience Floating Badge */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -top-4 -right-4 bg-teal-800 text-white p-4 sm:p-5 rounded-2xl shadow-lg border-2 border-white flex flex-col items-center justify-center text-center w-24 h-24 sm:w-28 sm:h-28"
            >
              <span className="text-2xl sm:text-3xl font-extrabold font-display block leading-none">31+</span>
              <span className="text-[10px] sm:text-xs font-medium uppercase tracking-wider mt-1 block leading-tight">Years Exp.</span>
            </motion.div>
          </div>
        </div>

        {/* Dynamic Highlight Counters Section */}
        <div className="mt-16 md:mt-24 pt-12 border-t border-slate-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * idx + 0.3 }}
                className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#0F766E] font-display">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold font-sans mt-1">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

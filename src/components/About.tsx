import { Award, BookOpen, ShieldCheck, HeartPulse, History } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const credentials = [
    {
      title: "Educational Credentials",
      value: "MBBS (Graduated in 1995)",
      detail: "Completed medical schooling with rigorous training in clinical diagnostics and patient care.",
      icon: BookOpen,
      color: "border-teal-100 bg-teal-50/50 text-teal-700",
    },
    {
      title: "Council Registration",
      value: "Reg No. MP-536",
      detail: "Registered medical practitioner with the Madhya Pradesh Medical Council, conforming to standard ethical clinical practices.",
      icon: ShieldCheck,
      color: "border-teal-100 bg-teal-50/50 text-teal-700",
    },
    {
      title: "Clinical Experience",
      value: "31+ Years Active Service",
      detail: "Over three decades of diagnosing, treating, and guiding multi-generational families in Indore.",
      icon: History,
      color: "border-teal-100 bg-teal-50/50 text-teal-700",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Meet Your Doctor
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            An Unwavering Commitment to Your Family's Wellness
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Professional Doctor Image (We can use a beautiful layout of the generated image or clinical scene) */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Outer Decorative Glow */}
              <div className="absolute inset-0 bg-teal-500/10 rounded-3xl transform rotate-3 scale-102 -z-10" />
              <div className="absolute inset-0 bg-blue-500/5 rounded-3xl transform -rotate-3 scale-102 -z-10" />

              {/* Clinic Hero Interior view generated earlier */}
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-white">
                <img
                  src="/src/assets/images/clinic_hero_1784362530566.jpg"
                  alt="Gallani Clinic Consultation Room"
                  className="w-full h-auto object-cover max-h-[350px] md:max-h-[400px]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Doctor Note badge */}
                <div className="p-6 bg-slate-900 text-white rounded-b-3xl">
                  <div className="flex items-start space-x-3">
                    <HeartPulse className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                    <div>
                      <blockquote className="italic text-sm text-slate-300 font-sans leading-relaxed">
                        "Healthcare is not just about treating sickness. It is about fostering lifelong partnerships with patients to build healthier communities."
                      </blockquote>
                      <cite className="block text-xs font-semibold tracking-wider uppercase text-teal-400 mt-2 not-italic">
                        — Dr. Raj Kumar Gallani
                      </cite>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Detailed Narrative Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-600 font-sans leading-relaxed">
              <h3 className="text-2xl font-bold font-display text-slate-950">
                Dr. Raj Kumar Gallani (Dr. R.K. Gallani)
              </h3>
              <p className="font-medium text-slate-800 text-base">
                An esteemed General and Family Physician in Indore, serving Snehnagar, Sapna Sangeeta, Sarvodaya Nagar, and neighboring districts.
              </p>
              <p>
                Having obtained his MBBS degree in 1995, Dr. Gallani has dedicated over three decades to providing high-quality primary clinical services. Known for his methodical diagnostic skill and reassuring, patient-centric communication style, he is a primary pillar of community wellness in Indore.
              </p>
              <p>
                At Gallani Clinic, we combine historic medical wisdom with modern diagnostics to ensure patients receive accurate treatment protocols for complex, chronic, and infectious diseases.
              </p>
            </div>

            {/* Verification & Credentials Grid */}
            <div className="grid grid-cols-1 gap-4 pt-4">
              {credentials.map((cred) => (
                <div
                  key={cred.title}
                  className="p-5 rounded-2xl border border-slate-100 shadow-xs hover:border-teal-100 hover:shadow-md transition-all flex items-start space-x-4"
                >
                  <div className="p-3 bg-teal-50 rounded-xl text-teal-700 flex-shrink-0">
                    <cred.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                      {cred.title}
                    </h4>
                    <p className="text-lg font-bold font-display text-slate-900 mt-1">
                      {cred.value}
                    </p>
                    <p className="text-sm text-slate-500 mt-1 font-sans">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import { ShieldCheck, ArrowLeft, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

interface TermsProps {
  onBackToHome: () => void;
}

export default function Terms({ onBackToHome }: TermsProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="py-24 bg-slate-50 min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <button
          onClick={onBackToHome}
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-teal-700 hover:text-teal-600 mb-8 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home Dashboard</span>
        </button>

        {/* Content Card */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-100 shadow-xl space-y-8 font-sans text-slate-600 text-sm leading-relaxed">
          
          <div className="border-b border-slate-100 pb-6 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest block">
                Clinical Agreement
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                Terms of Use & Clinical Disclaimer
              </h1>
              <span className="text-xs text-slate-400 block mt-1">
                Effective Date: July 18, 2026
              </span>
            </div>
            <div className="p-3 bg-teal-50 text-teal-700 rounded-2xl hidden sm:flex">
              <AlertCircle className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>1. Disclaimer on Emergencies</span>
            </h2>
            <p className="font-semibold text-slate-800">
              Gallani Clinic is a primary clinical medicine facility. We DO NOT operate a 24/7 intensive care unit (ICU) or ambulance trauma service.
            </p>
            <p>
              In case of severe acute chest pain, major loss of blood, unconsciousness, severe strokes, or high-velocity physical trauma, do not wait for an online slot. Immediately transport the patient to the nearest multi-specialty trauma hospital in Indore.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>2. Online Consultation Scheduling Terms</span>
            </h2>
            <p>
              Submitting an online appointment form holds a virtual slot at our clinic in Sarvodaya Nagar. While we strive to honor scheduled slots, clinical scenarios involving critical or elderly patients may occasionally cause minor delays. We appreciate your patience.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>3. Ethical Medical Conduct</span>
            </h2>
            <p>
              Dr. Raj Kumar Gallani operates under ethical clinical directives set by the Madhya Pradesh Medical Council. We hold absolute zero-tolerance policy against abusive, disrespectful, or violent behavior inside our clinic premises or digital channels.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>4. Changes to Clinical Hours</span>
            </h2>
            <p>
              Clinic timings (Monday-Saturday: 10AM-2:30PM, 6PM-9:30PM) are subject to modification during national holidays or unexpected clinical schedules of Dr. Gallani. Best efforts will be made to update scheduled patients over phone call or WhatsApp.
            </p>
          </div>

          {/* Licensing and contact details */}
          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-teal-600 flex-shrink-0" />
              <span>M.P. Medical Council Registration MP-536</span>
            </div>
            <span>Contact: contact@gallaniclinic.com</span>
          </div>

        </div>

      </div>
    </motion.section>
  );
}

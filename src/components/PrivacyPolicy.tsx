import { ShieldCheck, ArrowLeft, Landmark } from "lucide-react";
import { motion } from "motion/react";

interface PrivacyPolicyProps {
  onBackToHome: () => void;
}

export default function PrivacyPolicy({ onBackToHome }: PrivacyPolicyProps) {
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
                Compliance & Security
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
                Privacy Policy
              </h1>
              <span className="text-xs text-slate-400 block mt-1">
                Effective Date: July 18, 2026
              </span>
            </div>
            <div className="p-3 bg-teal-50 text-teal-700 rounded-2xl hidden sm:flex">
              <ShieldCheck className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>1. Information Collection Guidelines</span>
            </h2>
            <p>
              At Gallani Clinic, we prioritize patient confidentiality. We collect standard personal information (such as Patient Name, Phone Number, Age, Gender, and described Clinical Symptoms) exclusively to coordinate physical or virtual consultation slot planning.
            </p>
            <p>
              All online appointment submission data are stored securely inside your local web browser cache (`localStorage`) and are never sent to third-party commercial marketing networks.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>2. Security & HIPAA Alignment</span>
            </h2>
            <p>
              Although we operate as a community primary clinic in Indore, we observe international privacy guidelines. No medical diagnostic details or clinical histories are publicly indexed or exposed online. Only Dr. Raj Kumar Gallani and authorized clinical coordinators can view scheduled records when you present them.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>3. Data Retention & Erasure</span>
            </h2>
            <p>
              Patients retain absolute power to delete their local booking tracker history instantly. Click the "Delete" trash icon inside the Active Bookings Tracker at the bottom of the scheduling section to permanently erase booking history from your local device.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-900 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-teal-700 rounded-full" />
              <span>4. Regulatory Disclosures</span>
            </h2>
            <p>
              We reserve the right to share patient details with official healthcare departments only when legally compelled under regulatory frameworks established by the Madhya Pradesh Medical Council or government health services in cases of public safety, epidemics, or legal disputes.
            </p>
          </div>

          {/* Licensing and contact details */}
          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <Landmark className="w-5 h-5 text-teal-600 flex-shrink-0" />
              <span>Registered under M.P. Medical Council, Registration MP-536</span>
            </div>
            <span>Contact: contact@gallaniclinic.com</span>
          </div>

        </div>

      </div>
    </motion.section>
  );
}

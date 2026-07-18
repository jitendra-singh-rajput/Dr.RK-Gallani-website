import { AlertCircle, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface NotFoundProps {
  onBackToHome: () => void;
}

export default function NotFound({ onBackToHome }: NotFoundProps) {
  return (
    <section className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl text-center space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold font-display text-slate-900 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-slate-500 font-sans text-sm leading-relaxed">
            The medical clinic route or resource you are seeking does not exist or has been relocated. Let's get you back on track.
          </p>
        </div>

        <button
          onClick={onBackToHome}
          className="w-full py-3.5 bg-teal-700 hover:bg-teal-600 text-white font-bold rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home Dashboard</span>
        </button>
      </motion.div>
    </section>
  );
}

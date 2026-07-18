import { useState, useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("gallani_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setShow(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("gallani_cookie_consent", "true");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className="fixed bottom-6 left-6 z-40 max-w-sm bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex items-start space-x-4"
        >
          <div className="p-2.5 bg-teal-50 text-teal-700 rounded-xl flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Privacy & Cookie Consent
            </h4>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-sans">
              We use standard local cache to record your appointment schedules securely. By continuing to use Gallani Clinic, you consent to this private clinical experience.
            </p>
            <div className="flex items-center space-x-3 mt-4">
              <button
                onClick={handleAccept}
                className="px-4 py-1.5 bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
              >
                Accept Consent
              </button>
              <button
                onClick={() => setShow(false)}
                className="p-1 text-slate-400 hover:text-slate-600 text-xs font-medium cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

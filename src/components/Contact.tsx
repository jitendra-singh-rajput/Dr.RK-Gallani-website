import { Phone, MessageSquare, MapPin, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  const contactHubs = [
    {
      title: "Direct Phone Call",
      value: "+91 731 491 1280",
      description: "Quick, manual slot planning or general timing verification with our receptionist.",
      icon: Phone,
      actionLabel: "Call Clinic Now",
      actionHref: "tel:+917314911280",
      color: "bg-teal-50 text-teal-700 hover:bg-teal-100",
    },
    {
      title: "WhatsApp Chat Support",
      value: "Chat on WhatsApp",
      description: "Send symptoms or get automated timing replies directly on your mobile chat.",
      icon: MessageSquare,
      actionLabel: "Start WhatsApp Chat",
      actionHref: "https://wa.me/917314911280?text=Hello%20Dr.%20Gallani%20Clinic,%20I%2520would%2520like%2520to%2520schedule%2520a%2520consultation.",
      color: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
    },
    {
      title: "Clinic Support Email",
      value: "contact@gallaniclinic.com",
      description: "For corporate health checkups, feedback, or digital copy of historical receipts.",
      icon: Mail,
      actionLabel: "Send Email Inquiry",
      actionHref: "mailto:contact@gallaniclinic.com?subject=Clinic%20Inquiry",
      color: "bg-blue-50 text-blue-700 hover:bg-blue-100",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Direct Communication Channels
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-sans mt-4 text-sm">
            Contact us via phone call, WhatsApp support, or send a digital email enquiry. We respond promptly.
          </p>
        </div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactHubs.map((hub, idx) => (
            <motion.div
              key={hub.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-teal-100 transition-all flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className={`p-4 rounded-2xl w-14 h-14 flex items-center justify-center ${hub.color.split(" ")[0]} ${hub.color.split(" ")[1]}`}>
                  <hub.icon className="w-7 h-7" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-display text-slate-900">
                    {hub.title}
                  </h3>
                  <p className="text-lg font-bold text-teal-800 font-mono">
                    {hub.value}
                  </p>
                  <p className="text-slate-500 font-sans text-sm leading-relaxed">
                    {hub.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50">
                <a
                  href={hub.actionHref}
                  target={hub.actionHref.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-center transition-colors flex items-center justify-center space-x-2 ${hub.color}`}
                >
                  <span>{hub.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Security / Quality Check banner */}
        <div className="mt-16 bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-teal-50 text-teal-700 rounded-2xl">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-display">
                Genuine Medical Registration Guarantee
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Gallani Clinic Indore operates strictly under clinical compliance and standards established by the Madhya Pradesh Medical Council. Reg No: MP-536.
              </p>
            </div>
          </div>
          <div className="text-xs font-mono font-bold text-teal-700 bg-teal-50 px-4 py-2 rounded-lg">
            M.P. Medical Council Verified
          </div>
        </div>

      </div>
    </section>
  );
}

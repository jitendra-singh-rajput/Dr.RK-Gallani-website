import { useState } from "react";
import { 
  Stethoscope, Thermometer, Wind, Activity, ShieldAlert,
  Heart, Check, Sparkles, Filter 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ServiceItem } from "../types";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "General", "Respiratory", "Chronic", "Gastrointestinal", "Emergency"];

  const services: ServiceItem[] = [
    {
      id: "general-consult",
      title: "General Consultation",
      description: "Thorough clinical examination, personalized diagnostics, and holistic recovery pathways for general ailments.",
      category: "General"
    },
    {
      id: "family-health",
      title: "Family Health Care",
      description: "Comprehensive medical health plans and continuous monitoring for families of all age groups.",
      category: "General"
    },
    {
      id: "fever-treatment",
      title: "Fever Treatment",
      description: "Fast, detailed evaluation of infectious, bacterial, or viral fevers with accurate supportive medications.",
      category: "Respiratory"
    },
    {
      id: "cold-cough",
      title: "Cold & Cough Recovery",
      description: "Expert chest assessment and personalized treatment protocols for seasonal respiratory distress.",
      category: "Respiratory"
    },
    {
      id: "throat-inf",
      title: "Throat Infection Therapy",
      description: "Rapid relief from pharyngitis, soreness, and related painful secondary swallowing infections.",
      category: "Respiratory"
    },
    {
      id: "tonsillitis",
      title: "Tonsillitis Management",
      description: "Non-surgical, clinically efficient management of inflamed tonsils and severe throat discomfort.",
      category: "Respiratory"
    },
    {
      id: "asthma-care",
      title: "Asthma Management",
      description: "Custom inhaler training, lung capacity assessments, and fast-acting flare-up prevention routines.",
      category: "Respiratory"
    },
    {
      id: "copd-support",
      title: "COPD Management",
      description: "Dedicated clinical respiratory therapy to support bronchial structures and optimize breathing capacity.",
      category: "Respiratory"
    },
    {
      id: "pneumonia-tx",
      title: "Pneumonia Relief",
      description: "Rigorous diagnosis and effective, evidence-based recovery charts for lung consolidation and infections.",
      category: "Respiratory"
    },
    {
      id: "diabetes-check",
      title: "Diabetes Care & Check-up",
      description: "Continuous blood sugar level audits, personalized insulin schedules, and critical diabetic lifestyle counseling.",
      category: "Chronic"
    },
    {
      id: "bp-mgmt",
      title: "Blood Pressure Management",
      description: "Rigorous diagnostic screening and target-oriented pharmacological treatment of hypertension to protect major organs.",
      category: "Chronic"
    },
    {
      id: "stomach-disorders",
      title: "Stomach Disorders Diagnostics",
      description: "Accurate clinical mapping for acute or recurring abdominal pain, nausea, and gut disturbances.",
      category: "Gastrointestinal"
    },
    {
      id: "ibs-care",
      title: "IBS (Irritable Bowel Syndrome) Care",
      description: "Tailored dietary plans, probiotics, and targeted spasmodic relief for chronic digestive issues.",
      category: "Gastrointestinal"
    },
    {
      id: "acidity-reflux",
      title: "Acidity & GERD Treatment",
      description: "Advanced solutions for acid reflux, chronic heartburn, and esophageal mucosal healing.",
      category: "Gastrointestinal"
    },
    {
      id: "gastric-problems",
      title: "Gastric Problems Therapy",
      description: "Comprehensive care for flatulence, chronic bloating, and non-ulcerative upper digestive issues.",
      category: "Gastrointestinal"
    },
    {
      id: "cuts-wounds",
      title: "Cuts & Minor Wound Dressing",
      description: "Aseptic wound cleansing, standard suturing/bandaging, and protective tetanus prophylaxis.",
      category: "Emergency"
    },
    {
      id: "routine-checks",
      title: "Routine Health Check-ups",
      description: "Proactive, customized biochemical and physical baseline check-ups to intercept silent conditions.",
      category: "General"
    },
    {
      id: "health-consult",
      title: "Preventive Health Consultation",
      description: "Dedicated science-backed physical fitness, nutrition, and metabolic guidance to optimize health parameters.",
      category: "General"
    }
  ];

  const filteredServices = selectedCategory === "All" 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "General": return Stethoscope;
      case "Respiratory": return Wind;
      case "Chronic": return Activity;
      case "Gastrointestinal": return ShieldAlert;
      case "Emergency": return Heart;
      default: return Sparkles;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Clinical Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Comprehensive Primary Healthcare Under One Roof
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-sans mt-4 text-sm max-w-xl mx-auto">
            Providing high-quality medical assessment, diagnosis, and treatment for acute, chronic, respiratory, and digestive health concerns.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat);
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-teal-700 text-white shadow-md shadow-teal-700/10"
                    : "bg-white text-slate-600 hover:text-teal-700 border border-slate-100 hover:border-teal-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Services Grid with Motion */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const ServiceIcon = getCategoryIcon(service.category);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={service.id}
                  className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-100 hover:shadow-lg hover:border-teal-100 transition-all group flex flex-col justify-between"
                >
                  <div>
                    {/* Icon and Category Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-teal-50 rounded-xl text-teal-700 group-hover:bg-teal-700 group-hover:text-white transition-colors duration-300">
                        <ServiceIcon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md">
                        {service.category}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-teal-800 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 font-sans text-sm mt-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Highlights marker */}
                  <div className="flex items-center space-x-1.5 mt-6 pt-4 border-t border-slate-50 text-teal-600 text-xs font-semibold">
                    <Check className="w-4 h-4 text-teal-600" />
                    <span>Evidence-based Care Protocols</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Preventative Warning Note */}
        <div className="mt-12 p-5 bg-teal-50/50 rounded-2xl border border-teal-50 text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-sans text-teal-900 leading-relaxed font-medium">
            💡 <strong>Patient Note:</strong> Early detection prevents complex health issues. We recommend routine primary check-ups twice a year for elderly members and diabetes/BP management patients.
          </p>
        </div>

      </div>
    </section>
  );
}

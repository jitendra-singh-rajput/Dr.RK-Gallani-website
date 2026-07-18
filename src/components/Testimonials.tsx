import { useState, useEffect } from "react";
import { Star, MessageSquare, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TestimonialItem } from "../types";

export default function Testimonials() {
  const reviews: TestimonialItem[] = [
    {
      id: "rev1",
      name: "Vijay Agrawal",
      rating: 5,
      date: "2 months ago",
      role: "Regular Family Patient",
      text: "Dr. Raj Kumar Gallani is the most compassionate and experienced physician in Snehnagar Indore. My family has been consulting him for over 15 years. His diagnosis is highly accurate and he doesn't prescribe unnecessary heavy tests. He is highly patient and humble.",
    },
    {
      id: "rev2",
      name: "Priyanka Sharma",
      rating: 5,
      date: "3 weeks ago",
      role: "Fever Consultation",
      text: "Consulted Dr. Gallani for viral fever treatment. He explained the symptoms beautifully and prescribed very mild, effective medications. I was fully active within 3 days. The clinic is sanitised and very clean. Highly recommend him!",
    },
    {
      id: "rev3",
      name: "Jitendra Singh Rajput",
      rating: 5,
      date: "1 month ago",
      role: "Diabetes Consultation",
      text: "Excellent experience. My father's blood sugar has been perfectly managed under Dr. R.K. Gallani's treatment. His lifestyle advice and prescription management is highly scientific. The best family doctor in Indore indeed.",
    },
    {
      id: "rev4",
      name: "Amit Solanki",
      rating: 5,
      date: "4 months ago",
      role: "General Checkup",
      text: "Very reliable and affordable family clinic near Sapna Sangeeta road. Dr. Gallani listens carefully and explains the root cause of stomach acidity and gastric problems so well. Exceptional service with genuine ethics.",
    },
    {
      id: "rev5",
      name: "Dr. K. L. Mehta",
      rating: 5,
      date: "6 months ago",
      role: "Hypertension Patient",
      text: "As a fellow medical professional, I can vouch for Dr. Raj Kumar Gallani's exceptional diagnostic accuracy. He stays updated with clinical studies and his bedside manner is extremely calming and empathetic.",
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Autoplay for Testimonial Carousel
  useEffect(() => {
    const interval = setInterval(nextReview, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-[#F8FAFC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid: Left Summary, Right Animated Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Google Rating Summary Card */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block">
              Patient Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
              Loved & Trusted by Our Community
            </h2>
            <p className="text-slate-500 font-sans text-sm leading-relaxed">
              Dr. Raj Kumar Gallani is highly recognized in Indore for providing ethical, clinical excellence. Here's a transparent view of our organic public rating.
            </p>

            {/* Google Reputation Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg relative overflow-hidden"
            >
              {/* Decorative Subtle Google Color Lines */}
              <div className="absolute top-0 left-0 w-full h-1.5 flex">
                <div className="w-1/4 bg-blue-500" />
                <div className="w-1/4 bg-red-500" />
                <div className="w-1/4 bg-yellow-500" />
                <div className="w-1/4 bg-green-500" />
              </div>

              <div className="flex items-center space-x-4 mt-2">
                <span className="text-5xl font-extrabold text-slate-900 font-display">
                  4.9
                </span>
                <div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-400 block mt-1 uppercase tracking-wider">
                    Google Rating Benchmark
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center text-sm">
                <div>
                  <span className="font-bold text-slate-800 block">371+ Verified</span>
                  <span className="text-slate-400 text-xs mt-0.5 block">Patient Reviews</span>
                </div>
                <div className="flex items-center space-x-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-full text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Organic</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Block: Testimonial Sliding Cards */}
          <div className="lg:col-span-8 relative">
            <div className="relative min-h-[350px] sm:min-h-[280px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl w-full"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center space-x-4">
                      {/* Avatar with initial */}
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 font-bold flex items-center justify-center font-display text-lg">
                        {reviews[activeIndex].name[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 font-display text-base">
                          {reviews[activeIndex].name}
                        </h4>
                        <span className="text-xs font-medium text-teal-600 tracking-wide uppercase mt-0.5 block">
                          {reviews[activeIndex].role}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-start sm:items-end">
                      <div className="flex text-amber-400">
                        {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-slate-400 mt-1 font-mono">
                        {reviews[activeIndex].date}
                      </span>
                    </div>
                  </div>

                  {/* Quote Body */}
                  <div className="relative">
                    <MessageSquare className="w-12 h-12 text-teal-500/5 absolute -top-4 -left-4 -z-0 transform -rotate-12" />
                    <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed relative z-10">
                      "{reviews[activeIndex].text}"
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Navigation Buttons */}
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={prevReview}
                className="p-3 bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-700 rounded-xl border border-slate-200 hover:border-teal-100 shadow-sm transition-all cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="p-3 bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-700 rounded-xl border border-slate-200 hover:border-teal-100 shadow-sm transition-all cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

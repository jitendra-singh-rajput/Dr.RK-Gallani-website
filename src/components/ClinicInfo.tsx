import { MapPin, Clock, CreditCard, ShieldAlert, Phone, Navigation } from "lucide-react";
import { motion } from "motion/react";

export default function ClinicInfo() {
  const address = "30-A, Sarvodaya Nagar, Loha Mandi Road, Sapna Sangeeta Road, Near New Ganesh Bakery, Opposite Sadhu Vaswani Garden, Snehnagar, Indore, Madhya Pradesh 452001";

  return (
    <section id="clinic-info" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Clinic Information
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Location, Timings, & Facility Details
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Timing, Payment & Emergency Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-teal-50 text-teal-700 rounded-xl flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Our Clinic Location
                  </h4>
                  <p className="text-sm text-slate-600 mt-2 font-sans leading-relaxed">
                    {address}
                  </p>
                  <a 
                    href="https://maps.google.com/?q=Gallani+Clinic+30-A+Sarvodaya+Nagar+Indore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-teal-700 hover:text-teal-600 mt-4 uppercase tracking-wider group"
                  >
                    <Navigation className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Timings Card */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-teal-50 text-teal-700 rounded-xl flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Consulting Hours
                  </h4>
                  <div className="mt-4 space-y-2 text-sm text-slate-600 font-sans">
                    <div className="flex justify-between items-center py-1.5 border-b border-slate-200/50">
                      <span className="font-semibold text-slate-800">Monday – Saturday</span>
                      <div className="text-right font-mono text-xs">
                        <span className="block font-semibold">10:00 AM – 02:30 PM</span>
                        <span className="block font-semibold text-teal-700 mt-0.5">06:00 PM – 09:30 PM</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center py-1.5">
                      <span className="font-semibold text-rose-600">Sunday</span>
                      <span className="font-bold text-xs uppercase text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md">
                        Closed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payments & Emergency Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Payment Methods */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex items-center space-x-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
                  <CreditCard className="w-4 h-4 text-teal-700" />
                  <span>Accepted Payments</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="bg-white text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-100">
                    💵 Cash
                  </span>
                  <span className="bg-white text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-100">
                    📱 UPI Transfer
                  </span>
                </div>
              </div>

              {/* Emergency Warning */}
              <div className="p-5 bg-rose-50 rounded-2xl border border-rose-100 space-y-3">
                <div className="flex items-center space-x-2 text-rose-900 font-bold text-xs uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>Emergency Note</span>
                </div>
                <p className="text-[11px] font-sans text-rose-700 leading-relaxed">
                  We are a primary general clinic. In case of severe chest pains, massive trauma, or sudden stroke emergencies, please visit the nearest 24/7 hospital ICU immediately.
                </p>
              </div>
            </div>

          </div>

          {/* Right: Google Maps Embed (Using Indore central/Sapna Sangeeta coordinates for absolute realism) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-xl aspect-video w-full h-[415px] bg-slate-100 relative">
              <iframe
                title="Gallani Clinic Indore Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.258752945281!2d75.869852!3d22.700147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQyJDAwLjUiTiA3NSI1MicyMS41IkU!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              
              {/* Fallback elegant label if map load takes time */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl text-xs font-bold text-slate-800 shadow-sm border border-slate-100 flex items-center space-x-2 pointer-events-none">
                <MapPin className="w-4 h-4 text-teal-600" />
                <span>Gallani Clinic near Sadhu Vaswani Garden, Indore</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

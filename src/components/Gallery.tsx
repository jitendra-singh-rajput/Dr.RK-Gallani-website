import { useState } from "react";
import { Maximize2, X, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filters = ["All", "Clinic", "Consultation", "Equipment"];

  const items: GalleryItem[] = [
    {
      id: "gal1",
      title: "Premium Consultation Room",
      imageUrl: "/src/assets/images/clinic_hero_1784362530566.jpg",
      category: "Consultation",
    },
    {
      id: "gal2",
      title: "Hygienic Waiting Lounge",
      imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
      category: "Clinic",
    },
    {
      id: "gal3",
      title: "Welcome Reception Desk",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
      category: "Clinic",
    },
    {
      id: "gal4",
      title: "Advanced Clinical Equipment",
      imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800",
      category: "Equipment",
    },
    {
      id: "gal5",
      title: "Sterile Examination Bed",
      imageUrl: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&q=80&w=800",
      category: "Consultation",
    },
    {
      id: "gal6",
      title: "Modern Sanitary Exterior",
      imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce2?auto=format&fit=crop&q=80&w=800",
      category: "Clinic",
    },
  ];

  const filteredItems = activeFilter === "All"
    ? items
    : items.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-bold text-teal-600 uppercase tracking-widest block mb-2">
            Clinic Tour
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Our Modern & Hygienic Infrastructure
          </h2>
          <div className="w-16 h-1 bg-teal-700 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-sans mt-4 text-sm max-w-xl mx-auto">
            Explore the clean, fully sanitized environments where we conduct primary diagnostics and coordinate patient-first treatments.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center space-x-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeFilter === filter
                  ? "bg-teal-700 text-white shadow-sm"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-teal-700"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden aspect-video shadow-xs border border-slate-100 bg-slate-100 cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] font-bold text-teal-300 uppercase tracking-widest block">
                    {item.category}
                  </span>
                  <h4 className="text-white font-bold font-display text-base mt-1 flex justify-between items-center w-full">
                    <span>{item.title}</span>
                    <Maximize2 className="w-4 h-4 text-white" />
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/95 backdrop-blur-xs z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="max-w-4xl w-full relative bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white cursor-pointer z-10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[80vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />

                <div className="p-6 bg-slate-950 text-white flex justify-between items-center border-t border-slate-900">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                      {selectedImage.category}
                    </span>
                    <h3 className="text-lg font-bold font-display mt-0.5">
                      {selectedImage.title}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-1 text-slate-400 text-xs">
                    <Info className="w-4 h-4 text-teal-400" />
                    <span>Gallani Clinic Tour Asset</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

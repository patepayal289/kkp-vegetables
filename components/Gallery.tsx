"use client";

import { useState } from "react";
import Image from "next/image";
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Produce", "Operations"];

const galleryItems = [
  {
    id: 1,
    title: "Vegetables Sorting",
    category: "Produce",
    desc: "Dew-fresh varieties meticulously washed, cleaned and stored in high-grade facilities.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
    size: "lg",
  },
  {
    id: 2,
    title: "Cold Warehouse Storage",
    category: "Operations",
    desc: "Modern temperature-regulated cold storage unit keeping nutritional values locked.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80",
    size: "md",
  },
  {
    id: 3,
    title: "Hygienic Packing Line",
    category: "Operations",
    desc: "Strict sanitization protocols observed by packing workers sorting orders into food-grade boxes.",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=700&q=80",
    size: "md",
  },
  {
    id: 4,
    title: "Lush Harvest Fields",
    category: "Produce",
    desc: "Vast organic farming partnership lands ensuring crop diversity all year round.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=700&q=80",
    size: "lg",
  },
  {
    id: 5,
    title: "Eco Logistics Van",
    category: "Operations",
    desc: "Our customized logistics fleet loading early morning orders for same-day delivery.",
    image: "https://images.unsplash.com/photo-1516576880881-148f7666ee9f?auto=format&fit=crop&w=700&q=80",
    size: "md",
  },
  {
    id: 6,
    title: "Dedicated Farm Workers",
    category: "Operations",
    desc: "Experienced agricultural workers checking and harvesting seasonal vegetables at peak maturity.",
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=700&q=80",
    size: "lg",
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#F9FBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-primary-green text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            Visual Showcase
          </span>
          <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green">
            KKP Facility & Farm Gallery
          </h2>
          <p className="font-poppins text-gray-500 font-light text-sm md:text-base leading-relaxed">
            Take a visual tour through our partnered organic crop fields, sanitized packing stations, temperature controlled warehouses, and active shipping trucks.
          </p>

          {/* Filters */}
          <div className="flex items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full font-poppins text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 ${
                  filter === cat
                    ? "bg-primary-green text-white shadow-md shadow-emerald-500/10"
                    : "bg-white text-gray-600 border border-gray-100 hover:bg-emerald-50 hover:text-primary-green"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-like Grid Layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="break-inside-avoid relative rounded-3xl overflow-hidden group shadow-md hover:shadow-2xl border border-gray-100 bg-white cursor-pointer"
              onClick={() => setLightboxIndex(index)}
            >
              <div className="relative w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-[1.04] transition-transform duration-500 rounded-3xl"
                />
                
                {/* Dark Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-3xl">
                  <div className="w-12 h-12 rounded-full bg-white/95 text-primary-green flex items-center justify-center scale-75 group-hover:scale-100 transition-all duration-300 shadow-md">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                {/* Category tag */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-montserrat font-bold text-primary-green uppercase tracking-wide border border-emerald-500/5">
                  {item.category}
                </div>
              </div>

              {/* Bottom text info card style */}
              <div className="p-5 border-t border-gray-50 bg-white">
                <h3 className="font-montserrat font-bold text-sm md:text-base text-gray-800">
                  {item.title}
                </h3>
                <p className="font-poppins text-xs text-gray-500 font-light mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal Carousel */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Image Frame */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative max-w-4xl max-h-[80vh] w-full h-full flex items-center justify-center"
              >
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                />
                
                {/* Description under lightbox */}
                <div className="absolute bottom-[-60px] left-0 right-0 text-center text-white px-4">
                  <h4 className="font-montserrat font-bold text-lg">
                    {filteredItems[lightboxIndex].title}
                  </h4>
                  <p className="font-poppins text-xs md:text-sm text-gray-300 font-light mt-1">
                    {filteredItems[lightboxIndex].desc}
                  </p>
                </div>
              </motion.div>

              {/* Next button */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

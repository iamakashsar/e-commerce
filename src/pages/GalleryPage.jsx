import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "../data/galleryData.js";
import { X } from "lucide-react";

const categories = ["all", "rings", "earrings", "necklaces", "bracelets"];

const GalleryPage = () => {
  const [filter, setFilter] = useState("all");
  const [modalImage, setModalImage] = useState(null);

  const filteredGallery = galleryItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Page Title */}
      <section className="text-center py-16 bg-amber-100 relative overflow-hidden">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 drop-shadow-sm">
          Our <span className="text-amber-600">Gallery</span>
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          Explore our handcrafted collection of fine jewelry
        </p>
        <div className="absolute inset-0 bg-[url('/gold-pattern.png')] opacity-10 pointer-events-none"></div>
      </section>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 py-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === cat
                ? "bg-amber-600 text-white shadow-lg"
                : "bg-white border border-amber-300 text-amber-600 hover:bg-amber-50"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 pb-20">
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filteredGallery.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-md bg-white"
                onClick={() => setModalImage(item.image)}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold tracking-wide">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {modalImage && (
          <motion.div
            key="modal"
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImage(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full rounded-2xl overflow-hidden"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 bg-white/90 rounded-full p-2 hover:bg-white transition"
                onClick={() => setModalImage(null)}
              >
                <X className="w-5 h-5 text-gray-800" />
              </button>
              <img
                src={modalImage}
                alt="Enlarged gallery item"
                className="w-full h-auto object-contain max-h-[80vh]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;

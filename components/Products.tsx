"use client";

import { useState } from "react";
import Image from "next/image";
import { Leaf, Info, MessageSquareCode, Check, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Root", "Leafy", "Vine & Pods"];

const products = [
  {
    id: "potato",
    name: "Potato (🥔)",
    category: "Root",
    desc: "Premium quality starch-rich potatoes, ideal for wholesale processing and kitchen staples.",
    availability: "Available",
    origin: "Local Farm Sourced",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
    minOrder: "100 kg",
  },
  {
    id: "tomato",
    name: "Tomato (🍅)",
    category: "Vine & Pods",
    desc: "Plump, red, and juicy vine-ripened tomatoes, strictly sorted for shelf-life and size consistency.",
    availability: "Available",
    origin: "Greenhouse Sourced",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
    minOrder: "50 kg",
  },
  {
    id: "carrot",
    name: "Carrot (🥕)",
    category: "Root",
    desc: "Sweet, crunchy orange carrots, cleaned, polished, and graded for high-quality retail packing.",
    availability: "Available",
    origin: "Hill Country Farm",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80",
    minOrder: "80 kg",
  },
  {
    id: "cucumber",
    name: "Cucumber (🥒)",
    category: "Vine & Pods",
    desc: "Crisp, water-rich green cucumbers, high freshness score and uniform length.",
    availability: "Available",
    origin: "Hydroponic Farm",
    image: "https://images.unsplash.com/photo-1449300079324-964320297ca3?auto=format&fit=crop&w=600&q=80",
    minOrder: "50 kg",
  },
  {
    id: "onion",
    name: "Onion (🧅)",
    category: "Root",
    desc: "Well-cured red and white onions with tight outer skins, offering prolonged storage capacity.",
    availability: "Available",
    origin: "Dryland Farm Sourced",
    image: "https://images.unsplash.com/photo-1508747703725-719ae257c26a?auto=format&fit=crop&w=600&q=80",
    minOrder: "150 kg",
  },
  {
    id: "cabbage",
    name: "Cabbage (🥬)",
    category: "Leafy",
    desc: "Dense, compact green cabbages, carefully harvested to retain protective outer leaves.",
    availability: "Available",
    origin: "Cool Valley Farm",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
    minOrder: "100 kg",
  },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", qty: "", note: "" });

  const filteredProducts = products.filter(
    (p) => activeTab === "All" || p.category === activeTab
  );

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API Enquiry
    setEnquirySuccess(true);
    setTimeout(() => {
      setEnquirySuccess(false);
      setSelectedProduct(null);
      setFormData({ name: "", email: "", qty: "", note: "" });
    }, 2500);
  };

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-primary-green text-xs font-semibold uppercase tracking-wider">
            <Leaf className="w-3.5 h-3.5" />
            Our Catalog
          </span>
          <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green">
            Premium Quality Fresh Produce
          </h2>
          <p className="font-poppins text-gray-500 font-light text-sm md:text-base leading-relaxed">
            Browse our core catalog of fresh farm vegetables. We offer strict quality control grading, fresh daily harvests, and reliable custom sorting packaging options.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2.5 rounded-full font-poppins text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                  activeTab === cat
                    ? "bg-primary-green text-white shadow-lg shadow-emerald-500/20"
                    : "bg-brand-gray text-gray-600 hover:bg-emerald-50 hover:text-primary-green"
                }`}
              >
                {cat} Vegetables
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="group flex flex-col rounded-3xl bg-brand-gray/50 border border-emerald-500/5 hover:border-primary-green/20 hover:bg-white hover:shadow-2xl hover:shadow-emerald-950/5 overflow-hidden transition-all duration-300"
              >
                {/* Product Image Container */}
                <div className="relative w-full h-64 overflow-hidden bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-primary-green font-montserrat text-[10px] font-bold uppercase tracking-wider border border-emerald-500/10 shadow-sm">
                    {product.category}
                  </div>
                  {/* Availability Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-emerald-500 text-white font-montserrat text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {product.availability}
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-montserrat font-bold text-lg md:text-xl text-gray-800">
                        {product.name}
                      </h3>
                      <span className="font-poppins text-xs font-semibold text-orange-accent bg-orange-50 px-2 py-0.5 rounded">
                        Min. {product.minOrder}
                      </span>
                    </div>
                    <p className="font-poppins text-xs md:text-sm text-gray-500 leading-relaxed font-light line-clamp-3">
                      {product.desc}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-gray-100/80">
                    <span className="text-[11px] font-poppins text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-primary-green" />
                      Origin: {product.origin}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center gap-1.5 text-xs font-poppins font-bold bg-primary-green hover:bg-dark-green text-white px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <MessageSquareCode className="w-4 h-4" />
                      Enquiry
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Overlay Section */}
        <AnimatePresence>
          {selectedProduct && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProduct(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 z-10 p-6 md:p-8"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-100 hover:bg-emerald-50 text-gray-500 hover:text-primary-green transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {enquirySuccess ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-emerald-50 text-primary-green rounded-full flex items-center justify-center mx-auto shadow-inner">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <h3 className="font-montserrat font-bold text-2xl text-dark-green">
                      Enquiry Sent!
                    </h3>
                    <p className="font-poppins text-sm text-gray-500 max-w-sm mx-auto">
                      Thank you for your interest in our <strong>{selectedProduct.name}</strong>. Our team will contact you with a customized wholesale quote shortly!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-5">
                    <div>
                      <span className="text-[10px] font-montserrat font-bold text-orange-accent uppercase tracking-widest">
                        Wholesale Price Quote Request
                      </span>
                      <h3 className="font-montserrat font-extrabold text-2xl text-dark-green mt-1">
                        Enquire for {selectedProduct.name}
                      </h3>
                      <p className="font-poppins text-xs text-gray-400 mt-1">
                        Fill in your details below to receive bulk pricing margins.
                      </p>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-emerald-50/50 border border-emerald-500/10 rounded-xl">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={selectedProduct.image}
                          alt={selectedProduct.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-montserrat font-bold text-sm text-gray-800">
                          {selectedProduct.name}
                        </div>
                        <div className="font-poppins text-xs text-gray-500">
                          Category: {selectedProduct.category} | Min. Order: {selectedProduct.minOrder}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-brand-gray border border-gray-200 focus:border-primary-green focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins"
                          placeholder="Your Name / Business Name"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-brand-gray border border-gray-200 focus:border-primary-green focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins"
                            placeholder="mail@business.com"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                            Estimated Qty (kg/ton) *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.qty}
                            onChange={(e) => setFormData({ ...formData, qty: e.target.value })}
                            className="w-full bg-brand-gray border border-gray-200 focus:border-primary-green focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins"
                            placeholder={`e.g., ${selectedProduct.minOrder}`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                          Additional Requirements (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={formData.note}
                          onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                          className="w-full bg-brand-gray border border-gray-200 focus:border-primary-green focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins"
                          placeholder="Special grading, sorting, packing bags, scheduling etc."
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-primary-green hover:bg-dark-green text-white font-poppins font-bold py-3.5 rounded-xl shadow-lg hover:shadow-emerald-500/10 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Send Price Enquiry
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

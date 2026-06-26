"use client";

import { motion } from "framer-motion";
import { Hotel, Utensils, ShoppingBag, Store, Award, ShieldCheck } from "lucide-react";

const partnerTypes = [
  {
    name: "Hotels & Resorts",
    desc: "Providing high-volume premium quality vegetables daily.",
    icon: Hotel,
    color: "bg-emerald-500/10 text-emerald-700",
  },
  {
    name: "Fine Dining & Restaurants",
    desc: "Meticulously sorted, chef-grade fresh ingredients.",
    icon: Utensils,
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    name: "Supermarket Chains",
    desc: "Barcoded, packaged retail-ready leafy and root veggies.",
    icon: ShoppingBag,
    color: "bg-blue-500/10 text-blue-700",
  },
  {
    name: "Local Grocery Stores",
    desc: "Reliable logistics ensuring fresh morning stock arrivals.",
    icon: Store,
    color: "bg-purple-500/10 text-purple-700",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Partners() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Header Description Left */}
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-primary-green text-xs font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Trusted Network
            </div>
            <h2 className="font-montserrat font-bold text-2xl md:text-3xl text-dark-green leading-tight">
              Supplying the Best in the Industry
            </h2>
            <p className="font-poppins text-sm md:text-base text-gray-600 font-light leading-relaxed">
              We take pride in our robust cold chain supply network, providing fresh, grade-A vegetables daily to fine dining hubs, global retail brands, and independent kitchens.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-2 text-emerald-800 text-sm font-semibold">
              <ShieldCheck className="w-5 h-5 text-primary-green" />
              <span>100% Food Safety Certified</span>
            </div>
          </div>

          {/* Grid of Partners Right */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {partnerTypes.map((type, idx) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="flex gap-4 p-5 rounded-2xl bg-[#F9FBF9] border border-emerald-500/5 hover:border-primary-green/20 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300"
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${type.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-montserrat font-bold text-sm md:text-base text-gray-800">
                      {type.name}
                    </h3>
                    <p className="font-poppins text-xs md:text-sm text-gray-500 mt-1 leading-relaxed">
                      {type.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

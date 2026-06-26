"use client";

import { motion } from "framer-motion";
import { Truck, Store, Hotel, Utensils, ShoppingBag, PackageOpen, ServerOff } from "lucide-react";

const services = [
  {
    title: "Wholesale Supply",
    desc: "Direct bulk sales at wholesale margins for distributors and high-volume local dealers.",
    icon: Truck,
    color: "from-emerald-500/10 to-teal-500/5 hover:border-emerald-500/35",
    iconColor: "text-emerald-600",
  },
  {
    title: "Retail Supply",
    desc: "Quality-packaged daily portions for retailers, local vegetable vendors, and neighborhood stalls.",
    icon: Store,
    color: "from-orange-500/10 to-amber-500/5 hover:border-orange-500/35",
    iconColor: "text-orange-600",
  },
  {
    title: "Hotel Supply",
    desc: "Scheduled morning deliveries of premium grade vegetables to luxury resorts and boutique hotels.",
    icon: Hotel,
    color: "from-blue-500/10 to-sky-500/5 hover:border-blue-500/35",
    iconColor: "text-blue-600",
  },
  {
    title: "Restaurant Supply",
    desc: "Cleaned, sorted, and customized pre-prep cutting sizes for cafes, dark kitchens, and fine dining.",
    icon: Utensils,
    color: "from-pink-500/10 to-rose-500/5 hover:border-pink-500/35",
    iconColor: "text-rose-600",
  },
  {
    title: "Supermarket Supply",
    desc: "Ready-to-shelve barcoded packaging, including washed leafy greens and mixed salad kits.",
    icon: ShoppingBag,
    color: "from-purple-500/10 to-indigo-500/5 hover:border-purple-500/35",
    iconColor: "text-purple-600",
  },
  {
    title: "Bulk Orders",
    desc: "One-off logistics planning for large events, wedding caterers, and corporate dining needs.",
    icon: PackageOpen,
    color: "from-amber-500/10 to-yellow-500/5 hover:border-amber-500/35",
    iconColor: "text-amber-700",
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-brand-gray/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-accent text-xs font-semibold uppercase tracking-wider">
            <PackageOpen className="w-3.5 h-3.5" />
            Our Supply Lines
          </span>
          <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green">
            Tailored Supply Services
          </h2>
          <p className="font-poppins text-gray-500 font-light text-sm md:text-base leading-relaxed">
            We understand that different culinary and commercial outlets require unique sorting, scaling, and delivery standards. Select your category below.
          </p>
        </div>

        {/* Services Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((svc, index) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`p-8 rounded-3xl bg-white border border-gray-100 bg-gradient-to-br ${svc.color} hover:shadow-2xl hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col justify-between`}
              >
                <div className="space-y-5">
                  <div className={`w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-md ${svc.iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-montserrat font-bold text-lg md:text-xl text-gray-800">
                      {svc.title}
                    </h3>
                    <p className="font-poppins text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 font-poppins font-bold text-xs text-primary-green hover:text-dark-green transition-colors"
                  >
                    Discuss Requirements &rarr;
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

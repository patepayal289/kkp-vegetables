"use client";

import { motion } from "framer-motion";
import { Sprout, BadgePercent, Truck, ShieldCheck, Headphones, Flame } from "lucide-react";

const reasons = [
  {
    title: "Fresh Daily Sourcing",
    desc: "Harvested at dawn, sorted under temperature controls, and loaded onto trucks by morning to preserve vitamins and moisture.",
    icon: Sprout,
    badge: "Organic Focus",
    color: "emerald",
  },
  {
    title: "Direct Farmer Pricing",
    desc: "By cutting out middle-tier brokers, we offer honest farm wholesale prices that keep your restaurant food costs highly optimized.",
    icon: BadgePercent,
    badge: "Best Rates",
    color: "orange",
  },
  {
    title: "Cold logistics Delivery",
    desc: "Our insulated vans maintain optimal humidity levels, ensuring leafy greens arrive crisp and root veggies stay firm.",
    icon: Truck,
    badge: "Same-Day Ready",
    color: "blue",
  },
  {
    title: "Triple Quality Graded",
    desc: "Every batch is inspected for weight, surface spots, and size variations. Only A-Grade vegetables reach your doorstep.",
    icon: ShieldCheck,
    badge: "100% Quality",
    color: "purple",
  },
  {
    title: "24/7 Dedicated Support",
    desc: "Have a last minute menu change? Our team responds within minutes to help you scale orders or issue swift replacements.",
    icon: Headphones,
    badge: "Client Care",
    color: "rose",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-orange-50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Heading */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-primary-green text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-primary-green" />
            Our Difference
          </span>
          <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green">
            Why Partner with KKP?
          </h2>
          <p className="font-poppins text-gray-500 font-light text-sm md:text-base leading-relaxed">
            We are more than just wholesale shippers. We act as your reliable backend pantry supply team, guaranteeing quality and consistency all year round.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Main big box (spans 2 rows on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 lg:col-span-1 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-xl border border-white/10"
          >
            <div className="space-y-6">
              <span className="text-xs font-montserrat font-bold text-orange-accent tracking-widest uppercase bg-white/10 px-3 py-1.5 rounded-full inline-block">
                Core Promise
              </span>
              <h3 className="font-montserrat font-extrabold text-2xl md:text-3xl leading-tight">
                Empowering Kitchens with Freshness, Speed, & Trust.
              </h3>
              <p className="font-poppins text-emerald-100 font-light text-sm leading-relaxed">
                Our farm supply system is designed to remove the uncertainty from purchasing bulk fresh vegetables. We coordinate harvesting schedules, cold logistics, and custom packing bags to bring you the highest quality produce, every single day.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                <Sprout className="w-6 h-6 text-primary-green" />
              </div>
              <div>
                <div className="font-montserrat font-bold text-sm text-white">
                  100% Organic & Clean
                </div>
                <div className="font-poppins text-xs text-emerald-200">
                  Washed & Packaged with Care
                </div>
              </div>
            </div>
          </motion.div>

          {/* Render regular items */}
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-brand-gray/50 border border-emerald-500/5 hover:border-primary-green/20 hover:bg-white rounded-3xl p-8 hover:shadow-2xl hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 text-primary-green flex items-center justify-center shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-montserrat font-bold text-orange-accent bg-orange-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="font-montserrat font-bold text-lg text-gray-800">
                    {item.title}
                  </h4>
                  <p className="font-poppins text-xs md:text-sm text-gray-500 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center gap-1.5 text-xs font-poppins font-semibold text-primary-green">
                  <span>Verified Standard</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

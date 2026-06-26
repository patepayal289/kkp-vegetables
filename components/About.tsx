"use client";

import Image from "next/image";
import { CheckCircle2, TrendingUp, Truck, ShieldCheck, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";

const strengths = [
  { text: "Farm Fresh Daily", desc: "Harvested and delivered within 24 hours.", icon: CheckCircle2 },
  { text: "Strict Quality Checks", desc: "Triple-graded sorting for size, ripeness, and defects.", icon: ShieldCheck },
  { text: "Wholesale & Retail pricing", desc: "Competitive direct-from-farm pricing structure.", icon: TrendingUp },
  { text: "Fast & Reliable Delivery", desc: "Dedicated logistics fleet for prompt service.", icon: Truck },
  { text: "Customer First Policy", desc: "Flexible ordering and 100% replacement guarantee.", icon: HeartHandshake },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F9FBF9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Image Grid Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Background design accents */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-emerald-500/10 rounded-3xl -z-10 blur-xl animate-pulse" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-orange-500/10 rounded-full -z-10 blur-2xl animate-pulse-slow" />
            
            {/* Main Image */}
            <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
              <Image
                src="/images/about_fresh.png"
                alt="A basket of freshly harvested colorful vegetables"
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Image Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 to-transparent pointer-events-none" />
            </div>

            {/* Float Badge Experience */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-emerald-500/10 shadow-lg flex items-center gap-4">
              <div className="text-3xl font-montserrat font-extrabold text-primary-green">
                10+
              </div>
              <div className="text-xs md:text-sm font-poppins font-semibold text-gray-700 leading-snug">
                Years of Dedicated Wholesale & Retail Vegetable Delivery Experience
              </div>
            </div>
          </motion.div>

          {/* Text Content Details Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs font-montserrat font-bold text-orange-accent tracking-widest uppercase">
                Who We Are
              </span>
              <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green leading-tight">
                KKP Vegetable Suppliers: Sourcing Health and Freshness
              </h2>
              <p className="font-poppins text-base text-gray-600 font-light leading-relaxed">
                We are a premier supplier of wholesale and retail fresh vegetables, bridge-linking local farming communities directly to hotels, gourmet restaurants, supermarkets, and local vendors. 
              </p>
              <p className="font-poppins text-base text-gray-600 font-light leading-relaxed">
                By maintaining a highly optimized logistics chain, we eliminate long storage delays, ensuring that the vegetables in your kitchen retain their maximum nutritional value, crunch, and authentic farm-fresh flavor.
              </p>
            </div>

            {/* Strengths List */}
            <div className="space-y-4 pt-2">
              {strengths.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-6 h-6 mt-1 rounded-full bg-emerald-50 text-primary-green flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-montserrat font-bold text-sm md:text-base text-gray-800">
                        {item.text}
                      </h4>
                      <p className="font-poppins text-xs md:text-sm text-gray-500 font-light mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

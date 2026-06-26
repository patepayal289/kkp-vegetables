"use client";

import Image from "next/image";
import { ArrowRight, PhoneCall, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-emerald-950">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_farm.png"
          alt="Lush green organic farm background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        {/* Advanced Multi-gradient Overlay for Rich Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/75 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F9FBF9] via-transparent to-black/30 z-10" />
      </div>

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 w-full pt-12 pb-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Grid */}
          <div className="lg:col-span-8 space-y-6 md:space-y-8 text-left">
            
            {/* Trusted Tagline badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-orange-accent font-poppins text-xs md:text-sm font-semibold tracking-wide"
            >
              <div className="flex text-orange-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-white border-l border-white/20 pl-2">
                Trusted by Hotels, Restaurants & Retailers
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <h1 className="font-montserrat font-extrabold text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
                🥬 Fresh Vegetables
                <span className="block mt-2 text-shimmer bg-gradient-to-r from-light-green via-green-400 to-[#81C784]">
                  Direct From Farm to You
                </span>
              </h1>
            </motion.div>

            {/* Subtext description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-poppins text-base sm:text-lg md:text-xl text-emerald-50 max-w-2xl font-light leading-relaxed"
            >
              KKP Vegetable Suppliers is your premier partner for wholesale and retail farm-fresh vegetables. We deliver high-quality, meticulously sorted greens directly from farms at competitive wholesale prices.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="#products"
                className="group flex items-center justify-center gap-2 bg-primary-green hover:bg-dark-green text-white font-poppins font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 scale-100 hover:scale-[1.03]"
              >
                View Fresh Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-poppins font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-lg backdrop-blur-sm transition-all duration-300 scale-100 hover:scale-[1.03]"
              >
                <PhoneCall className="w-5 h-5 text-orange-accent" />
                Contact Us Today
              </a>
            </motion.div>
          </div>

          {/* Logo / visual focus Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-4 hidden lg:flex justify-center"
          >
            <div className="relative w-80 h-80 rounded-full bg-white/10 backdrop-blur-md p-6 border-2 border-white/20 shadow-2xl animate-pulse-slow">
              <div className="relative w-full h-full bg-white rounded-full p-4 flex items-center justify-center shadow-inner">
                <Image
                  src="/logo.png"
                  alt="KKP Vegetables Signature Seal"
                  width={240}
                  height={240}
                  className="object-contain hover:rotate-6 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Curved section divider styling */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#F9FBF9] clip-path-wave" style={{ clipPath: "ellipse(70% 60% at 50% 100%)" }} />
    </section>
  );
}

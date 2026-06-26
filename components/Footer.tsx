"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900 pt-16 pb-8 relative z-10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-emerald-900">
          
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <div className="relative w-12 h-12 bg-white rounded-full p-1">
                <Image
                  src="/logo.png"
                  alt="KKP Vegetable Suppliers Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-montserrat font-bold text-base md:text-lg text-white leading-none tracking-wide">
                  KKP VEGETABLE
                </span>
                <span className="font-montserrat font-semibold text-[9px] text-orange-accent tracking-[0.15em] uppercase mt-0.5">
                  Suppliers
                </span>
              </div>
            </div>
            <p className="font-poppins text-xs md:text-sm text-emerald-200/80 font-light leading-relaxed max-w-sm">
              Sourcing premium grade, farm-fresh vegetables directly from growers to fuel hotels, supermarkets, restaurants, and retail vendors with speed, freshness, and trust.
            </p>
            
            {/* Social media inline SVGs (resolves lucide-react brand imports) */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary-green hover:text-white text-emerald-200 flex items-center justify-center transition-all duration-300"
                aria-label="Follow KKP Vegetables on Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary-green hover:text-white text-emerald-200 flex items-center justify-center transition-all duration-300"
                aria-label="Follow KKP Vegetables on Instagram"
              >
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary-green hover:text-white text-emerald-200 flex items-center justify-center transition-all duration-300"
                aria-label="Follow KKP Vegetables on LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary-green hover:text-white text-emerald-200 flex items-center justify-center transition-all duration-300"
                aria-label="Follow KKP Vegetables on Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-montserrat font-bold text-sm text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 font-poppins text-xs md:text-sm font-light">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home Section
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About KKP
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Vegetables Catalog
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Supply Channels
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Operations Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Supply Links Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-montserrat font-bold text-sm text-white uppercase tracking-wider">
              Our Services
            </h4>
            <ul className="space-y-2.5 font-poppins text-xs md:text-sm font-light">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Bulk Wholesale Procurement
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Hotel & Resort Kitchen Contracts
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Fine Dining Pre-Prep Sorters
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Supermarket Shelf Packaging
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Same-day Cold-chain Delivery
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar Copyrights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-poppins text-xs text-emerald-200/50 font-light text-center sm:text-left">
            Copyright &copy; 2026 KKP Vegetable Suppliers. All Rights Reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-poppins font-semibold text-xs text-orange-accent hover:text-white transition-colors border border-emerald-900 bg-emerald-950/50 px-4 py-2 rounded-xl"
            aria-label="Scroll to top of the page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}

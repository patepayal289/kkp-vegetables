"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Quote, MessageSquare, Star } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    name: "Rajesh Nair",
    role: "Executive Chef",
    business: "Grand Regency Hotel & Resort",
    text: "We have been sourcing our primary vegetable requirements from KKP for over 3 years. The daily freshness of their broccoli and leafy greens is unmatched. Their strict grading standards save our kitchen staff hours of manual sorting.",
    stars: 5,
    avatar: "RN",
  },
  {
    name: "Sarah D'Souza",
    role: "Owner & Founder",
    business: "The Green Garden Bistro",
    text: "Their direct farm wholesale prices are highly competitive and have significantly improved our profit margins. Plus, their insulated logistics vans deliver crisp, fresh vegetables early every morning.",
    stars: 5,
    avatar: "SD",
  },
  {
    name: "Amit Patel",
    role: "Purchase Director",
    business: "Freshway Supermarket Chain",
    text: "KKP supplies all our root veggies and packaged salads. Their ready-to-shelve packing is exceptionally clean, and the 24/7 support team is extremely helpful when we need to scale orders on short notice.",
    stars: 5,
    avatar: "AP",
  },
  {
    name: "Chef Marco Silva",
    role: "Head Chef",
    business: "Bella Italia Trattoria",
    text: "Custom sorting sizes and prompt service. KKP Vegetable Suppliers has streamlined our supply chain. The quality checks are apparent in every single delivery. Truly a professional team!",
    stars: 5,
    avatar: "MS",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-primary-green text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5 text-primary-green" />
            Client Reviews
          </span>
          <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green">
            Trusted by Culinary Leaders
          </h2>
          <p className="font-poppins text-gray-500 font-light text-sm md:text-base leading-relaxed">
            See how hotels, retail supermarkets, and fine dining kitchens have optimized their inventory freshness and food costs by partnering with us.
          </p>
        </div>

        {/* Testimonials Swiper Slider */}
        <div className="pb-12 max-w-5xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet !bg-emerald-600 !opacity-30",
              bulletActiveClass: "swiper-pagination-bullet-active !bg-emerald-600 !opacity-100",
            }}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            className="w-full pb-14"
          >
            {reviews.map((rev, index) => (
              <SwiperSlide key={index} className="h-auto">
                <div className="bg-brand-gray/50 rounded-3xl p-8 border border-emerald-500/5 h-full flex flex-col justify-between space-y-6 hover:border-primary-green/20 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300">
                  <div className="space-y-4">
                    {/* Stars & Quote */}
                    <div className="flex items-center justify-between">
                      <div className="flex text-orange-accent">
                        {[...Array(rev.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-primary-green/10" />
                    </div>
                    {/* Testimonial text */}
                    <p className="font-poppins text-sm text-gray-600 italic font-light leading-relaxed">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  {/* Profile details */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-primary-green/10 text-primary-green font-montserrat font-bold text-sm flex items-center justify-center shadow-inner">
                      {rev.avatar}
                    </div>
                    <div>
                      <h4 className="font-montserrat font-bold text-sm md:text-base text-gray-800 leading-none">
                        {rev.name}
                      </h4>
                      <p className="font-poppins text-[11px] md:text-xs text-gray-500 mt-1.5 font-light">
                        {rev.role} &bull; <strong className="text-primary-green font-semibold">{rev.business}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}

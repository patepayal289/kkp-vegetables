"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin, CheckCircle, Send, AlertTriangle, MessageSquareHeart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  message: string;
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    // EmailJS credentials from environment variables or custom fallbacks
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_kkp";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_kkp";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "user_placeholder";

    try {
      if (publicKey === "user_placeholder") {
        // If not configured, simulate successful API call for local testing
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Mock Contact Form Submission successful:", data);
        setSubmitStatus("success");
      } else {
        const templateParams = {
          from_name: data.name,
          from_email: data.email,
          phone: data.phone,
          business_type: data.businessType,
          message: data.message,
        };

        await emailjs.send(serviceId, templateId, templateParams, publicKey);
        setSubmitStatus("success");
      }
      reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#F9FBF9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-primary-green text-xs font-semibold uppercase tracking-wider">
            <MessageSquareHeart className="w-3.5 h-3.5" />
            Get In Touch
          </span>
          <h2 className="font-montserrat font-extrabold text-3xl md:text-4xl text-dark-green">
            Submit Your Inquiry Today
          </h2>
          <p className="font-poppins text-gray-500 font-light text-sm md:text-base leading-relaxed">
            Need a bulk quote or have custom packaging requirements? Fill in the form below, and our dispatch manager will call you back within 15 minutes.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Info Details & Map Left */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6 bg-white p-8 rounded-3xl border border-emerald-500/5 shadow-md">
              <h3 className="font-montserrat font-bold text-xl text-dark-green border-b border-gray-100 pb-3">
                Contact Information
              </h3>
              
              <div className="space-y-5">
                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-green flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-semibold text-sm text-gray-800">
                      Call / WhatsApp
                    </h4>
                    <p className="font-poppins text-xs md:text-sm text-gray-500 mt-1 font-light">
                      +91 98765 43210 / +91 91234 56789
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-green flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-semibold text-sm text-gray-800">
                      Email Address
                    </h4>
                    <p className="font-poppins text-xs md:text-sm text-gray-500 mt-1 font-light">
                      info@kkpvegetables.com / sales@kkpvegetables.com
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary-green flex items-center justify-center flex-shrink-0 shadow-inner">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-montserrat font-semibold text-sm text-gray-800">
                      Wholesale Warehouse Address
                    </h4>
                    <p className="font-poppins text-xs md:text-sm text-gray-500 mt-1 font-light leading-relaxed">
                      KKP Building, Wholesale Vegetable Market Road, APMC Yard, Block C, Bangalore, Karnataka, India - 560022
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed Container */}
            <div className="flex-grow min-h-[300px] relative rounded-3xl overflow-hidden border border-emerald-500/5 shadow-md bg-gray-100">
              <iframe
                title="KKP Vegetable Suppliers Wholesale Warehouse Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2715645398246!2d77.53503257579453!3d13.01833291384025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d8db1af465f%3A0xe2cb21422736e4f!2sYeshwanthpur%20APMC%20Market!5e0!3m2!1sen!2sin!4v1719398000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-none"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Inquiry Form Right */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl border border-emerald-500/5 shadow-md flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {submitStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-12 space-y-5"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-primary-green rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h3 className="font-montserrat font-bold text-2xl text-dark-green">
                    Thank You!
                  </h3>
                  <p className="font-poppins text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                    Your wholesale pricing request has been logged successfully. Our customer support manager will check agricultural pricing indices and call you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitStatus(null)}
                    className="mt-4 px-6 py-2.5 rounded-xl border border-primary-green text-primary-green font-poppins font-semibold text-xs hover:bg-primary-green hover:text-white transition-all duration-300"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <h3 className="font-montserrat font-extrabold text-2xl text-dark-green">
                      Send a Message
                    </h3>
                    <p className="font-poppins text-xs text-gray-400 mt-1">
                      Provide details about your operational vegetable requirements.
                    </p>
                  </div>

                  {submitStatus === "error" && (
                    <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-800 text-xs font-poppins flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      <span>Something went wrong sending your message. Please call us directly!</span>
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                        Full Name / Business Name *
                      </label>
                      <input
                        type="text"
                        {...register("name", { required: "Name is required", minLength: { value: 3, message: "Name must be at least 3 characters" } })}
                        className={`w-full bg-brand-gray border focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins ${
                          errors.name ? "border-rose-400 focus:border-rose-400" : "border-gray-200 focus:border-primary-green"
                        }`}
                        placeholder="e.g. Grand Palace Hotel / Amit Kumar"
                      />
                      {errors.name && (
                        <p className="text-rose-500 text-[10px] font-poppins font-semibold mt-1">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div>
                        <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          {...register("email", {
                            required: "Email is required",
                            pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" },
                          })}
                          className={`w-full bg-brand-gray border focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins ${
                            errors.email ? "border-rose-400 focus:border-rose-400" : "border-gray-200 focus:border-primary-green"
                          }`}
                          placeholder="purchase@grandpalace.com"
                        />
                        {errors.email && (
                          <p className="text-rose-500 text-[10px] font-poppins font-semibold mt-1">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          {...register("phone", { required: "Phone number is required", minLength: { value: 8, message: "Invalid phone number" } })}
                          className={`w-full bg-brand-gray border focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins ${
                            errors.phone ? "border-rose-400 focus:border-rose-400" : "border-gray-200 focus:border-primary-green"
                          }`}
                          placeholder="e.g. +91 98765 43210"
                        />
                        {errors.phone && (
                          <p className="text-rose-500 text-[10px] font-poppins font-semibold mt-1">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Business Type */}
                    <div>
                      <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                        Supply Category *
                      </label>
                      <select
                        {...register("businessType", { required: "Please select your supply type" })}
                        className="w-full bg-brand-gray border border-gray-200 focus:border-primary-green focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins text-gray-700"
                      >
                        <option value="Wholesale">Wholesale Distributor</option>
                        <option value="Hotel">Hotel / Resort Supply</option>
                        <option value="Restaurant">Restaurant / Cafe Supply</option>
                        <option value="Supermarket">Supermarket Chain</option>
                        <option value="Retail">Retail Store / Local vendor</option>
                        <option value="Other">Personal Bulk Order / Other</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-poppins font-semibold text-gray-600 mb-1">
                        Message / Requirements Description *
                      </label>
                      <textarea
                        rows={4}
                        {...register("message", {
                          required: "Message is required",
                          minLength: { value: 10, message: "Please describe your requirement in at least 10 characters" },
                        })}
                        className={`w-full bg-brand-gray border focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all font-poppins ${
                          errors.message ? "border-rose-400 focus:border-rose-400" : "border-gray-200 focus:border-primary-green"
                        }`}
                        placeholder="e.g. Looking to supply 200kg of carrots and potatoes weekly. Please share packaging formats and logistics routes."
                      />
                      {errors.message && (
                        <p className="text-rose-500 text-[10px] font-poppins font-semibold mt-1">
                          {errors.message.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 bg-primary-green hover:bg-dark-green disabled:bg-emerald-800 text-white font-poppins font-bold py-4 rounded-xl shadow-lg hover:shadow-emerald-500/10 transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Wholesale Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}

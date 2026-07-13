"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, Variants, AnimatePresence } from "framer-motion";
import HeroImg from "@/assets/contactus/HERO.webp";
import { ChevronDown, Lock, Mail, Phone, ExternalLink } from "lucide-react";
import FAQSection from "@/components/Services/FAQSection";
import Footer from "@/components/Footer";

const locations = [
  {
    id: "hp",
    name: "Himachal Pradesh",
    city: "Solan Office",
    address:
      "1st Floor, Sahni Complex Near Hari Mandir, Rajgarh Road, Kotlanala, Solan 173212",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.298516086884!2d77.10390287532386!3d30.906167474495574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f81fb09b6fa05%3A0xb7acff17eccdee00!2sSahni%20Eye%20Care!5e0!3m2!1sen!2sin!4v1714458467432!5m2!1sen!2sin",
  },
  {
    id: "pb",
    name: "Punjab",
    city: "Zirakpur Office",
    address:
      "Dovetail Solutions, Office No 203,Block A 2nd Floor AK Trade Centre Zirakpur Punjab (Chandigarh) 140603",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.880556209587!2d76.81929037537!3d30.64285357462791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feb38ee550551%3A0x518d26e8e1bebaaf!2sAK%20TRADE%20CENTRE!5e0!3m2!1sen!2sin!4v1746001906000!5m2!1sen!2sin",
  },
  {
    id: "hr",
    name: "Ambala",
    city: "Ambala Office",
    address:
      "Office No-3, 1st Floor, Building No - 91, Near Vishal Mega Mart, Prem Nagar, Ambala City -134003, Haryana",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.219832663953!2d76.78496667531398!3d30.367846874762883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fc91ed8252655%3A0x7423bb5c62a75dfb!2sVishal%20Mega%20Mart!5e0!3m2!1sen!2sin!4v1714458531189!5m2!1sen!2sin",
  },
  {
    id: "ggn",
    name: "Gurugram",
    city: "Gurugram Office",
    address:
      "7th Floor Welldone Tech Park, Unit No-701, Worxspace Coworking LLP, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.00494498357!2d77.03550647549298!3d28.418667175780287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d237ffd22d529%3A0x369479440227aa45!2sWorxspace%20Coworking!5e0!3m2!1sen!2sin!4v1746014742790!5m2!1sen!2sin",
  },
];

export default function ContactUsClient() {
  const [activeId, setActiveId] = useState("hp");
  const activeLocation =
    locations.find((l) => l.id === activeId) || locations[0];
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    projectType: "",
    details: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final check for 10 digits
    if (formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        phone: "",
        projectType: "",
        details: "",
      });
      setTimeout(() => setStatus("idle"), 5000);
    }, 800);
  };

  const CustomDropdown = ({ 
    label, 
    options, 
    value, 
    onChange, 
    placeholder 
  }: { 
    label: string; 
    options: { label: string; value: string }[]; 
    value: string; 
    onChange: (val: string) => void; 
    placeholder: string;
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectedOption = options.find(opt => opt.value === value);

    return (
      <div className="space-y-3 relative">
        <label className="font-lexend ml-1 block text-[14px] font-medium text-white/90">
          {label}
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="font-lexend w-full flex items-center justify-between rounded-xl border border-white/30 bg-[#021B2F]/10 px-6 py-4 text-white transition-all focus:border-blue-500/50 outline-none"
          >
            <span className={!value ? "text-white/30" : "text-white"}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={20} className="text-white/50" />
            </motion.div>
          </button>

          <AnimatePresence>
            {isOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsOpen(false)} 
                />
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-white/20 bg-[#021B2F] shadow-2xl backdrop-blur-xl"
                >
                  <div className="max-h-[250px] overflow-y-auto custom-scrollbar">
                    {options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          onChange(opt.value);
                          setIsOpen(false);
                        }}
                        className={`font-lexend w-full px-6 py-4 text-left text-white transition-colors hover:bg-white/10 ${
                          value === opt.value ? "bg-white/5" : ""
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-[1586px] w-full flex-col items-center justify-end px-6 pb-[20px]">
        {/* Right Middle-Bottom Glow */}
        <div className="pointer-events-none absolute top-[60%] left-[60%] z-10 h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[65%] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[70%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[85%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

        {/* Left Bottom Glow */}
        <div className="pointer-events-none absolute top-[80%] left-[10%] z-10 h-[180px] w-[180px] rounded-full bg-[#367FC1] blur-[45px] sm:left-[8%] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[5%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[2%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={HeroImg}
            alt="Contact Us Hero"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Content Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex w-full max-w-[1521px] flex-col"
        >
          {/* Header Text */}
          <motion.h1
            variants={itemVariants}
            className="font-poppins mb-6 text-4xl font-bold text-white md:text-6xl lg:text-[50px]"
          >
            Let’s Connect and Get Started
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="font-lexend mb-30 max-w-4xl text-base text-white md:text-[14px]"
          >
            Have a question or need support? We’re here to help you with the right solution for your business
          </motion.p>

          {/* Form Container */}
          <motion.div
            variants={itemVariants}
            className="rounded-[20px] border border-white/20 bg-white/5 p-2 backdrop-blur-[20px]"
          >
            <div className="w-full max-w-[1521px] rounded-[10px] border border-white/20 bg-white/5 p-2 shadow-2xl backdrop-blur-[30px] md:p-4 lg:p-8">
              <div className="mb-10 text-left">
                <h2 className="font-poppins mb-4 text-2xl font-bold text-white md:text-4xl">
                  Send Us Your Requirement
                </h2>
                <p className="font-poppins text-sm text-white/70 md:text-base">
                  Fill in your details and our team will get back to you with clear guidance and next steps.
                </p>
              </div>

              <form className="space-y-8" onSubmit={handleSubmit}>
                {/* Row 1: Name and Phone */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="space-y-3">
                    <label className="font-lexend ml-1 block text-[14px] font-medium text-white/90">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="font-poppins w-full rounded-xl border border-white/30 bg-[#021B2F]/10 px-6 py-4 text-white transition-all placeholder:text-white/30 focus:border-blue-500/50 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="font-lexend ml-1 block text-[14px] font-medium text-white/90">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setFormData({ ...formData, phone: val });
                      }}
                      placeholder="Enter 10 digit number"
                      className="font-poppins w-full rounded-xl border border-white/30 bg-[#021B2F]/10 px-6 py-4 text-white transition-all placeholder:text-white/30 focus:border-blue-500/50 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Custom Dropdowns */}
                <CustomDropdown
                  label="Project Type"
                  placeholder="Select service"
                  value={formData.projectType}
                  onChange={(val) => setFormData({ ...formData, projectType: val })}
                  options={[
                    { label: "Web Design", value: "web" },
                    { label: "App Development", value: "app" },
                    { label: "Branding", value: "branding" },
                    { label: "Marketing", value: "marketing" },
                  ]}
                />


                {/* Row 4: Project Details */}
                <div className="space-y-3">
                  <label className="font-lexend ml-1 block text-[14px] font-medium text-white/90">
                    Project Details
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="Tell us about your project, goals, and requirements..."
                    className="font-poppins w-full resize-none rounded-xl border border-white/30 bg-[#021B2F]/10 px-6 py-4 text-white transition-all placeholder:text-white/30 focus:border-blue-500/50 focus:outline-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="font-poppins w-full rounded-full border border-white/30 bg-[#213A95]/20 py-3 text-lg font-normal text-white shadow-[0_8px_32px_rgba(33, 58, 149,0.15)] backdrop-blur-md transition-all hover:bg-[#213A95]/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending..." : "Get in Touch"}
                </motion.button>

                {status === "success" && (
                  <p className="text-green-400 text-center font-poppins text-sm animate-pulse">
                    Message sent successfully! We'll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-400 text-center font-poppins text-sm">
                    Failed to send message. Please try again or email us directly.
                  </p>
                )}

                {/* Safety Footer */}
                <div className="font-poppins flex items-center justify-center gap-2 text-[12px] text-white/70">
                  <Lock size={12} />
                  <span>Your details are safe with us. No spam.</span>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Location Section */}
      <section className="relative w-full bg-[linear-gradient(180deg,#000000_0%,#367FC1_40%,#367FC1_60%,#ffffff_100%)] py-8 md:py-16">
        <div className="pointer-events-none absolute top-[75%] left-[10%] z-1 h-[160px] w-[160px] rounded-full bg-[#367FC1] blur-[45px] sm:left-[7%] sm:h-[240px] sm:w-[240px] sm:blur-[55px] md:left-[4%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[1%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />
        <div className="relative z-10 mx-auto w-full max-w-[1521px] px-6">
          {/* Header */}
          <div className="mb-12 flex flex-col items-start">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-poppins mb-4 text-[32px] font-bold text-white md:text-[48px]"
            >
              Where we work
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-lexend text-[14px] text-white md:text-[16px]"
            >
              Serving clients from offices across three continents
            </motion.p>
          </div>

          {/* Location Cards */}
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {locations.map((loc) => {
              const isActive = activeId === loc.id;
              return (
                <motion.div
                  key={loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className={`relative cursor-pointer overflow-hidden rounded-[30px] border p-8 transition-all duration-500 ${
                    isActive
                      ? "border-white/30 bg-white/5 shadow-[0_0_40px_rgba(54, 127, 193,0.1)] backdrop-blur-xl"
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <h3 className="font-inter mb-4 text-[24px] font-bold text-white md:text-[32px]">
                    {loc.name}
                  </h3>
                  <p className="font-poppins text-[12px] leading-relaxed text-white">
                    {loc.address}
                  </p>
                  <p className="font-poppins text-[12px] text-white">
                    {loc.email}
                  </p>
                  <p className="font-poppins mb-6 text-[12px] text-white">
                    {loc.phone}
                  </p>
                  <button className="font-lexend flex items-center gap-2 text-[14px] font-medium text-white hover:underline">
                    View map
                  </button>

                  {/* Active Indicator Backdrop */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 -z-10 bg-linear-to-br from-[#367FC1]/5 to-transparent"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-[40px] border border-white/20 bg-white/5 p-2 backdrop-blur-[20px]"
          >
            <div className="aspect-16/7 w-full overflow-hidden rounded-[30px] border border-white/10 shadow-[0_0_60px_rgba(255,255,255,0.1)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="h-full w-full"
                >
                  <iframe
                    title={`Map showing ${activeLocation.name}`}
                    src={activeLocation.mapUrl}
                    width="100%"
                    height="100%"
                    className="h-full w-full brightness-[0.8] contrast-[1.2] grayscale"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </div>
  );
}

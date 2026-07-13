"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Banknote, Users, ShieldCheck } from "lucide-react";

// Import Asset
import TallyHeroBg from "../../../assets/products/tally.png";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/Services/FAQSection";

export default function TallySoftwareClient() {
  const [licenseType, setLicenseType] = useState<"single" | "multi">("single");

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const plans = [
    {
      key: "lifetime",
      period: "Lifetime",
      discountBadge: null,
      pricing: {
        single: {
          price: "22,500",
          originalPrice: null,
          gst: "+18% GST",
          effectivePrice: null,
        },
        multi: {
          price: "67,500",
          originalPrice: null,
          gst: "+18% GST",
          effectivePrice: null,
        }
      },
      yellowPanel: {
        subBadge: "Best ROI Plan",
        assist: "Free expert assistance",
        tss: "Includes 1-year TSS",
        licenseNote: "Lifetime license",
      },
      features: [
        "Fully loaded with all features",
        "Invoicing & accounting",
        "Inventory management",
        "GST and compliance",
        "Banking and cashflow",
        "e-Invoicing and e-way bills",
        "Connected services",
        "Business operation",
      ],
      emiAvailable: true,
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] w-full items-end pb-[100px]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={TallyHeroBg}
            alt="Tally Software Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply" />
        </div>

        <div className="relative z-10 container w-full px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex flex-col"
            >
              <h1 className="font-poppins text-4xl leading-tight font-bold text-white md:text-5xl lg:text-[50px]">
                Complete Tally Solutions <br />
                <span className="text-white">for Your Business</span>
              </h1>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                ...fadeInUp,
                visible: {
                  ...fadeInUp.visible,
                  transition: { ...fadeInUp.visible.transition, delay: 0.2 },
                },
              }}
              className="flex flex-col justify-center"
            >
              <p className="font-lexend max-w-2xl text-[14px] leading-relaxed text-white/80 md:text-[16px] lg:ml-auto">
                Manage your accounting, GST, and business operations easily with reliable Tally solutions designed to simplify daily work, improve accuracy, and give you better control over your finances.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Revolutionary Tally Prime Section */}
      <section className="relative bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-20">
        {/* Small Top Glow */}
        <div className="pointer-events-none absolute top-[10%] left-[22%] h-[80px] w-[80px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[110px] sm:w-[110px] sm:blur-[45px] md:h-[130px] md:w-[130px] md:blur-[55px] lg:h-[150px] lg:w-[150px] lg:blur-[70px]" />

        <div className="container px-4 md:px-6">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="font-poppins mb-8 text-center text-3xl font-bold text-white md:text-[48px]"
          >
            Smart Tally Services for Businesses
          </motion.h2>

          <div className="mb-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-2 max-w-[1520px] mx-auto">
            {/* Description Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-6 text-left"
            >
              <p className="font-lexend text-[13px] sm:text-[14px] leading-relaxed text-white">
                Tally is more than just accounting software, it is the backbone of many businesses. At Dovetail Solutions, we help you use Tally in the right way so your work becomes faster and more organized. From Tally setup and customization to data management, GST filing support, and troubleshooting, we handle everything with care. Our team understands real business challenges, so we focus on practical solutions that save time and reduce errors. Whether you are starting fresh or upgrading your system, we make sure Tally works smoothly for your business needs.
              </p>
            </motion.div>

            {/* Key Features Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                ...fadeInUp,
                visible: {
                  ...fadeInUp.visible,
                  transition: { ...fadeInUp.visible.transition, delay: 0.2 },
                },
              }}
              className="rounded-[23px] border border-white/20 bg-white/5 p-1 backdrop-blur-[2px]"
            >
              <div className="rounded-[19px] border border-white/20 bg-white/80 p-8 shadow-2xl backdrop-blur-md">
                <h3 className="font-poppins mb-2 text-xl font-bold text-black md:text-2xl text-left">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {[
                    {
                      title: "Easy Setup",
                      desc: "Quick and smooth Tally installation with proper configuration for your business needs.",
                    },
                    {
                      title: "Custom Solutions",
                      desc: "Tailor-made Tally customization to match your workflow and reporting requirements.",
                    },
                    {
                      title: "GST Support",
                      desc: "Accurate GST setup and support to ensure compliance and hassle-free returns.",
                    },
                    {
                      title: "Data Security",
                      desc: "Safe handling and backup of your financial data for complete peace of mind.",
                    },
                    {
                      title: "Ongoing Support",
                      desc: "Regular assistance and quick issue resolution whenever you need help.",
                    },
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-left">
                      <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                      <p className="font-poppins text-[11px] text-[#464646] md:text-[12px]">
                        <span className="font-bold text-[#464646]">
                          {item.title}:
                        </span>{" "}
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="font-poppins mt-2 text-[14px] font-semibold text-black text-left">
                  Tally Prime helps make your business get future-ready!
                </p>
              </div>
            </motion.div>
          </div>

          {/* Pricing Toggle Section */}
          <div className="mb-10 text-center">
            {/* User License Toggle */}
            <div className="flex justify-center mb-6">
              <div className="flex w-full max-w-[280px] rounded-lg border border-slate-200 bg-white/5 backdrop-blur-xs p-1 shadow-md">
                <button
                  onClick={() => setLicenseType("single")}
                  className={`flex-1 py-2 text-center text-sm font-bold rounded-md transition-all cursor-pointer ${
                    licenseType === "single"
                      ? "bg-[#367FC1] text-white shadow-sm"
                      : "bg-transparent text-white/70 hover:text-white"
                  }`}
                >
                  Single User
                </button>
                <button
                  onClick={() => setLicenseType("multi")}
                  className={`flex-1 py-2 text-center text-sm font-bold rounded-md transition-all cursor-pointer ${
                    licenseType === "multi"
                      ? "bg-[#367FC1] text-white shadow-sm"
                      : "bg-transparent text-white/70 hover:text-white"
                  }`}
                >
                  Multi User
                </button>
              </div>
            </div>

            {/* Explanatory subtitle based on type */}
            <p className="font-poppins text-white text-[14px] md:text-[16px] max-w-3xl mx-auto font-medium">
              {licenseType === "single"
                ? "TallyPrime Silver - Suitable for businesses that need TallyPrime on a single PC"
                : "TallyPrime Gold - Perfect for businesses needing multi-user access on multiple PCs"}
            </p>
          </div>

          {/* Product Cards Container */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-[850px] mx-auto px-4"
          >
            {plans.map((plan) => {
              const currentPricing = plan.pricing[licenseType];
              return (
                <motion.div
                  key={plan.key}
                  variants={fadeInUp}
                  className="group relative z-10 overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-md p-8 md:p-10 shadow-2xl transition-all duration-500 hover:translate-y-[-4px] hover:shadow-2xl text-slate-800"
                >
                  <div className="flex flex-col md:flex-row md:items-stretch gap-8 lg:gap-12">
                    {/* Left Column: Pricing & Actions */}
                    <div className="flex-1 text-left flex flex-col justify-between">
                      <div>
                        {/* Period Label */}
                        <div className="flex items-center gap-3">
                          <span className="font-poppins text-[22px] font-bold text-white tracking-wide">
                            {plan.period} License
                          </span>
                          <span className="px-3 py-1 text-[11px] font-semibold tracking-wider text-[#367FC1] bg-[#367FC1]/10 border border-[#367FC1]/25 rounded-full uppercase">
                            Popular
                          </span>
                        </div>

                        {/* Price Stack */}
                        <div className="mt-4 flex items-baseline gap-2">
                          {currentPricing.originalPrice && (
                            <span className="font-poppins text-lg text-slate-400 line-through">
                              ₹ {currentPricing.originalPrice}
                            </span>
                          )}
                          <span className="font-poppins text-[44px] font-extrabold text-white leading-none tracking-tight">
                            ₹ {currentPricing.price}
                          </span>
                        </div>

                        {/* GST Note */}
                        <p className="font-poppins text-[13px] text-white/60 mt-2 font-medium">
                          {currentPricing.gst}
                        </p>

                        {/* Cream/Gold Highlight Box */}
                        <div className="bg-[#FEFCE8]/5 p-5 mt-6 rounded-2xl space-y-3.5 text-left border border-yellow-500/10 backdrop-blur-xs">
                          <div className="flex items-center gap-2.5 text-[13px] font-bold text-yellow-100 font-poppins">
                            <Banknote className="h-4 w-4 text-yellow-400" />
                            <span>{plan.yellowPanel.subBadge}</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-[13px] text-slate-300 font-poppins">
                            <Users className="h-4 w-4 text-slate-400" />
                            <span>{plan.yellowPanel.assist}</span>
                          </div>
                          <div className="flex items-center gap-2.5 text-[13px] text-slate-300 font-poppins">
                            <ShieldCheck className="h-4 w-4 text-slate-400" />
                            <span>{plan.yellowPanel.tss}</span>
                          </div>
                          <span className="text-[12px] text-yellow-200/80 italic mt-1 block font-poppins font-medium">
                            ✦ {plan.yellowPanel.licenseNote}
                          </span>
                        </div>
                      </div>

                      {/* Buy Now Button */}
                      <Link href="/contact-us" className="block w-full mt-6">
                        <button className="w-full cursor-pointer rounded-xl bg-[#367FC1] py-3.5 text-center text-sm font-semibold font-poppins text-white transition-all duration-300 hover:bg-[#1E7EC7] hover:scale-[1.02] shadow-lg shadow-[#367FC1]/15">
                          Buy Now ↗
                        </button>
                      </Link>
                    </div>

                    {/* Vertical Divider (Hidden on Mobile) */}
                    <div className="hidden md:block w-px bg-white/10 shrink-0 self-stretch" />

                    {/* Right Column: What you get list */}
                    <div className="flex-1 text-left flex flex-col justify-start">
                      {/* Features Header */}
                      <span className="font-poppins text-lg font-bold text-white mb-4">
                        What you get:
                      </span>

                      {/* Features Checklist */}
                      <ul className="space-y-4">
                        {plan.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3">
                            {/* Premium checkmark */}
                            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <p className="font-poppins text-[13.5px] leading-relaxed text-slate-300">
                              {feature}
                            </p>
                          </li>
                        ))}

                        {plan.emiAvailable && (
                          <li className="flex items-start gap-3 pt-2 border-t border-white/5">
                            {/* Blue Custom Checkmark */}
                            <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <p className="font-poppins text-[13.5px] leading-relaxed text-white font-semibold">
                              Zero cost EMI available
                            </p>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials and Footer */}
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

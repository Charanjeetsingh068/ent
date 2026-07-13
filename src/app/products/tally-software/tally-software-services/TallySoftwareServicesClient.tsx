"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

// Import Asset
import TallyHeroBg from "../../../../assets/products/tally.png";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/Services/FAQSection";

export default function TallySoftwareServicesClient() {
  const [duration, setDuration] = useState<"1year" | "2years">("1year");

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

  const renewalProducts = [
    {
      key: "silver",
      title: "Silver",
      badge: "1 month FREE",
      pricing: {
        "1year": {
          price: "4,500",
          gst: "18% GST (₹ 810)",
          effectivePrice: null,
        },
        "2years": {
          price: "8,100",
          gst: "+18% GST (₹ 1,458)",
          effectivePrice: "Effective price 4,050/Year",
        }
      },
      features: [
        "Free upgrades to all major release",
        "Connected Services for GST, Banking and WhatsApp Business",
        "Anytime, Anywhere Access to reports and TallyPrime",
        "Online Data Sync and consolidation",
      ],
      emiAvailable: true,
    },
    {
      key: "gold",
      title: "Gold",
      badge: "1 month FREE",
      pricing: {
        "1year": {
          price: "13,500",
          gst: "18% GST (₹ 2,430)",
          effectivePrice: null,
        },
        "2years": {
          price: "24,300",
          gst: "+18% GST (₹ 4,374)",
          effectivePrice: "Effective price 12,150/Year",
        }
      },
      features: [
        "Free upgrades to all major release",
        "Connected Services for GST, Banking and WhatsApp Business",
        "Anytime, Anywhere Access to reports and TallyPrime",
        "Online Data Sync and consolidation",
      ],
      emiAvailable: true,
    },
    {
      key: "auditor",
      title: "Auditor",
      badge: "1 month FREE",
      pricing: {
        "1year": {
          price: "6,750",
          gst: "18% GST (₹ 1,215)",
          effectivePrice: null,
        },
        "2years": {
          price: "12,150",
          gst: "+18% GST (₹ 2,187)",
          effectivePrice: "Effective price 6,075/Year",
        }
      },
      features: [
        "Free upgrades to all major release",
        "Connected Services for GST, Banking and WhatsApp Business",
        "Anytime, Anywhere Access to reports and TallyPrime",
        "Online Data Sync and consolidation",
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
                Powerful Upgrades and Connected <span className="text-white">Services for your Growing Business</span>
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
                Tally Software Services (TSS) is a software subscription for a collection of services which add great value to your TallyPrime by giving you the latest developments in technology and statutory laws.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Revolutionary Tally Prime Section */}
      <section className="relative bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-20">
        {/* Small Top Glow */}
        <div className="pointer-events-none absolute top-[10%] left-[22%] h-[80px] w-[80px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[110px] sm:w-[110px] sm:blur-[45px] md:h-[130px] md:w-[130px] md:blur-[55px] lg:h-[150px] lg:w-[150px] lg:blur-[70px]" />

        {/* Large Bottom Glow */}
        <div className="pointer-events-none absolute top-[65%] left-[50%] z-1 h-[200px] w-[200px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[300px] sm:w-[300px] sm:blur-[55px] md:h-[400px] md:w-[400px] md:blur-[65px] lg:h-[500px] lg:w-[500px] lg:blur-[70px]" />
        <div className="container px-4 md:px-6">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="font-poppins mb-8 text-center text-3xl font-bold text-white md:text-[48px]"
          >
            What is TSS?
          </motion.h2>

          <div className="mb-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
            {/* Description Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-6"
            >
              <p className="font-lexend text-[12px] leading-relaxed text-white md:text-[14px]">
                Tally Software Services (TSS) is a software subscription for a collection of services which add great value to your TallyPrime by giving you the latest developments in technology and statutory laws. Enjoy free product upgrades, connected services to file and manage GST returns, banking, data exchange, online reports, and much more, adding more efficiency to your business operations.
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
                <h3 className="font-poppins mb-2 text-xl font-bold text-black md:text-2xl">
                  Key Benefits
                </h3>
                <ul className="space-y-2">
                  {[
                    {
                      title: "Connected Services",
                      desc: "GST, E-Way Bill, E-Invoice.",
                    },
                    {
                      title: "TallyPrime",
                      desc: "Access reports via Web Browser.",
                    },
                    {
                      title: "Free Product",
                      desc: "Operation and Upgrades.",
                    },
                    {
                      title: "Data Security",
                      desc: "Multi-Location Connectivity.",
                    },
                    {
                      title: "Banking",
                      desc: "Connectivity with Banks.",
                    },
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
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
                <p className="font-poppins mt-2 text-[14px] font-semibold text-black">
                  Tally Prime helps make your business get future-ready!
                </p>
              </div>
            </motion.div>
          </div>

          {/* Renew your TSS Section */}
          <div className="mb-10 text-center">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="font-poppins mb-6 text-center text-3xl font-extrabold text-white md:text-[44px]"
            >
              Renew your TSS
            </motion.h2>

            {/* Duration Toggle */}
            <div className="flex justify-center mb-12">
              <div className="flex w-full max-w-[280px] rounded-lg border border-slate-200 bg-white/5 backdrop-blur-sm p-1 shadow-md">
                <button
                  onClick={() => setDuration("1year")}
                  className={`flex-1 py-2 text-center text-sm font-bold rounded-md transition-all cursor-pointer ${
                    duration === "1year"
                      ? "bg-[#367FC1] text-white shadow-sm"
                      : "bg-transparent text-white/70 hover:text-white"
                  }`}
                >
                  1 year
                </button>
                <button
                  onClick={() => setDuration("2years")}
                  className={`flex-1 py-2 text-center text-sm font-bold rounded-md transition-all cursor-pointer ${
                    duration === "2years"
                      ? "bg-[#367FC1] text-white shadow-sm"
                      : "bg-transparent text-white/70 hover:text-white"
                  }`}
                >
                  2 years
                </button>
              </div>
            </div>
          </div>

          {/* Product Cards Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-[1200px] mx-auto"
          >
            {renewalProducts.map((product) => {
              const currentPricing = product.pricing[duration];
              return (
                <motion.div
                  key={product.key}
                  variants={fadeInUp}
                  className="group relative z-10 flex flex-col justify-between overflow-hidden rounded-[24px] border border-slate-200/80 bg-white/5 backdrop-blur-xs p-6 shadow-lg transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl text-slate-800"
                >
                  {/* Badge Ribbon */}
                  {product.badge && (
                    <div className="absolute top-5 right-0 bg-[#288EC7] text-white text-[11px] font-bold py-1.5 px-3 rounded-l-xs shadow-xs flex items-center z-20">
                      {product.badge}
                      {/* Ribbon notch / tail */}
                      <div className="absolute top-0 -left-1.5 w-0 h-0 border-t-14 border-t-transparent border-r-[6px] border-r-[#288EC7] border-b-14 border-b-transparent"></div>
                    </div>
                  )}

                  {/* Header / Pricing */}
                  <div className="text-left">
                    {/* Brand Name */}
                    <span className="font-poppins text-lg font-bold text-white">
                      {product.title}
                    </span>

                    {/* Price */}
                    <div className="mt-2 flex items-baseline">
                      <span className="font-poppins text-[38px] font-bold text-white leading-none">
                        ₹ {currentPricing.price}
                      </span>
                    </div>

                    {/* Effective Price (2 years) */}
                    {currentPricing.effectivePrice && (
                      <p className="font-poppins text-xs font-semibold text-[#288EC7] mt-1">
                        {currentPricing.effectivePrice}
                      </p>
                    )}

                    {/* GST Note */}
                    <p className="font-poppins text-[13px] text-white/70 mt-1">
                      {currentPricing.gst}
                    </p>

                    {/* Renew Now Button */}
                    <Link href="/contact-us" className="block w-full mt-5">
                      <button className="w-full cursor-pointer rounded-lg border border-[#367FC1] bg-white/5 backdrop-blur-sm py-2.5 text-center text-sm font-semibold font-poppins text-white">
                        Renew Now ↗
                      </button>
                    </Link>

                    {/* Features Header */}
                    <span className="font-poppins text-sm font-bold text-white mb-4 mt-6 block">
                      What you get :
                    </span>

                    {/* Features List */}
                    <ul className="space-y-4">
                      {product.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          {/* Black Circle Checkmark */}
                          <svg className="w-4.5 h-4.5 shrink-0 mt-0.5 text-white/70" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <p className="font-poppins text-[13px] leading-snug text-white/70">
                            {feature}
                          </p>
                        </li>
                      ))}

                      {product.emiAvailable && (
                        <li className="flex items-start gap-2.5">
                          {/* Blue Circle Checkmark */}
                          <svg className="w-4.5 h-4.5 shrink-0 mt-0.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <p className="font-poppins text-[13px] leading-snug text-white font-medium">
                            EMI Available
                          </p>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* 2 Years Additional Note */}
                  {duration === "2years" && (
                    <div className="mt-6 pt-4 border-t border-slate-100 text-left">
                      <p className="font-poppins text-[12px] text-white font-semibold">
                        Applicable only for TallyPrime users
                      </p>
                    </div>
                  )}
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

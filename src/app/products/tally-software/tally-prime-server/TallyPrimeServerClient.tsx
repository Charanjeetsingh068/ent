"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

// Import Asset
import TallyHeroBg from "../../../../assets/products/tally.png";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/Services/FAQSection";

export default function TallyPrimeServerClient() {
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

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] w-full items-end pb-[100px]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={TallyHeroBg}
            alt="Tally Prime Server Background"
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
                TallyPrime Server <br />
                <span className="text-white">Enhanced efficiency for businesses</span>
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
                TallyPrime Server offers powerful data server capabilities over the Gold license, providing high speed, security, and advanced monitoring for large businesses.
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
            className="font-poppins mb-12 text-center text-3xl font-bold text-white md:text-[48px]"
          >
            What is TallyPrime Server?
          </motion.h2>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 max-w-[1520px] mx-auto">
            {/* Left Column: Description & Key Features */}
            <div className="space-y-8">
              {/* Description Text */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="space-y-6 text-left"
              >
                <p className="font-lexend text-[13px] sm:text-[14px] leading-relaxed text-white">
                  TallyPrime Server offers powerful data server capabilities over the Gold license. This server-based Data Architecture unleashes greater concurrency, secured data access, and advanced monitoring capabilities. TallyPrime Server is truly an Enterprise Class Product that helps fast-growing medium and large businesses improve their business efficiency.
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
                  <h3 className="font-poppins mb-4 text-xl font-bold text-black md:text-2xl text-left">
                    Key benefits of TallyPrime Server
                  </h3>
                  <ul className="space-y-3">
                    {[
                      {
                        title: "High Concurrency",
                        desc: "Allows multiple users to work simultaneously without any performance lag.",
                      },
                      {
                        title: "Data Security",
                        desc: "Offers restricted access to data for enhanced security and confidentiality.",
                      },
                      {
                        title: "Reliability",
                        desc: "Ensures data is always available and protects against data corruption.",
                      },
                      {
                        title: "Business Efficiency",
                        desc: "Provides advanced tools to monitor user activity and improve productivity.",
                      },
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-left">
                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                        <p className="font-poppins text-[11px] text-[#464646] md:text-[12px] leading-relaxed">
                          <span className="font-bold text-[#464646]">
                            {item.title}:
                          </span>{" "}
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Pricing Product Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                ...fadeInUp,
                visible: {
                  ...fadeInUp.visible,
                  transition: { ...fadeInUp.visible.transition, delay: 0.3 },
                },
              }}
              className="w-full lg:sticky lg:top-8"
            >
              {/* Product Card Container */}
              <div className="group relative z-10 w-full overflow-hidden rounded-[24px] border border-slate-200/80 bg-white/5 backdrop-blur-sm p-8 md:p-10 shadow-lg transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl text-slate-800 text-left">
                {/* Header Title inside Card */}
                <span className="font-poppins text-lg font-bold text-[#288EC7] mb-2 block">
                  TallyPrime Server
                </span>

                {/* Pricing */}
                <div className="mt-2 flex items-baseline">
                  <span className="font-poppins text-[38px] md:text-[42px] font-bold text-white leading-none">
                    ₹2,70,000
                  </span>
                </div>

                {/* Tax Details */}
                <p className="font-poppins text-[14px] text-white/70 mt-2 font-medium">
                  +18% GST (INR 48600)
                </p>

                {/* Product Info Description */}
                <p className="font-poppins text-[14px] sm:text-[15px] text-white/70 mt-4 leading-relaxed font-medium">
                  For medium and large enterprises (TallyPrime Server works with TallyPrime Gold license)
                </p>

                {/* Contact Us Button */}
                <Link href="/contact-us" className="block w-full mt-6">
                  <button className="w-full cursor-pointer rounded-lg border border-[#367FC1] bg-white/5 backdrop-blur-xs py-3 text-center text-sm font-semibold font-poppins text-white">
                    Contact us ↗
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

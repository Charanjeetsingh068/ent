"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Import Asset
import TallyHeroBg from "../../../assets/dovepharma/pharma.webp";
import ArenaLogo from "../../../assets/dovepharma/logo.svg";
import PhoneImage from "../../../assets/dovepharma/phone.png";
import SectionBg from "../../../assets/salesvera/section.png";
import { Check } from "lucide-react";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

const topFeatures = [
  {
    title: "Verified Listings",
    desc: "Every supplier profile is properly structured and checked for accurate business information",
    items: [
      "Genuine Profiles",
      "Checked Suppliers",
      "Accurate Details",
      "Real Companies",
      "Trusted Data",
    ],
  },
  {
    title: "Lead Accuracy",
    desc: "Receive leads that match your selected pharma category and business requirements",
    items: [
      "Relevant Leads",
      "Targeted Matches",
      "Quality Inquiries",
      "Business Focus",
      "Higher Conversions",
    ],
  },
  {
    title: "Fast Workflow",
    desc: "Complete inquiries and responses without delay through a simple guided system",
    items: [
      "Quick Process",
      "Easy Navigation",
      "Instant Actions",
      "Smooth Handling",
      "Time Saving",
    ],
  },
  {
    title: "Business Insights",
    desc: "Understand lead performance and improve conversions using clear platform data",
    items: [
      "Clear Reports",
      "Performance Data",
      "Growth Tracking",
      "Lead Analysis",
      "Better Decisions",
    ],
  },
];

const bottomFeatures = [
  {
    title: "Product Access Made Simple",
    desc: "Find pharma products in structured categories, a fast search function, and very clear listing of suppliers to make the search easy in no time and effort.",
  },
  {
    title: "Lead Flow Management System",
    desc: "Handle incoming leads seamlessly, keep things updated in real time, track them and follow them up in a proper way to boost the business.",
  },
];

const whyChooseData = [
  {
    title: "Verified Access",
    desc: "Work only with verified pharma suppliers for safer and clearer business decisions",
  },
  {
    title: "Lead Quality",
    desc: "Get relevant pharma leads that match your product categories and business needs",
  },
  {
    title: "Easy System",
    desc: "Simple platform design that reduces confusion and improves daily workflow management",
  },
  {
    title: "Faster Results",
    desc: "Quick inquiry handling and faster communication with potential business partners",
  },
  {
    title: "Growth Focus",
    desc: "Designed to support long-term pharma business expansion and better opportunities",
  },
  {
    title: "Clear Control",
    desc: "Complete visibility of leads, suppliers, and inquiries in one system",
  },
];

const simplifySteps = [
  { number: "1", title: "Better Leads" },
  { number: "2", title: "Quick Matching" },
  { number: "3", title: "Safe Workflow" },
  { number: "4", title: "Easy Growth" },
];

export default function DovePharmaBazarClient() {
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

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative flex min-h-screen w-full items-end pb-6 md:pb-10">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={TallyHeroBg}
            alt="Salesvera Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            {/* Logo */}
            <motion.div variants={fadeInUp} className="mb-2 md:mb-4">
              <Image
                src={ArenaLogo}
                alt="SalesVera Logo"
                width={200}
                height={70}
                className="w-56 md:w-72"
              />
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="font-poppins mb-4 text-3xl font-bold text-white md:text-[50px]"
            >
              B2B Pharma Platform for Business Growth
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="font-lexend mb-4 max-w-3xl text-[12px] leading-relaxed text-white md:text-[14px]"
            >
              DovePharma helps businesses connect with trusted pharma suppliers, generate quality leads, and manage sourcing easily through a simple, reliable, and user-friendly digital platform.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-5">
              <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="font-lexend rounded-full border border-white/20 bg-[#1e3a8a]/60 px-10 py-4 font-[14px] text-white backdrop-blur-md transition-all hover:bg-[#1e3a8a]/80"
              >
                Get Started
              </Link>
              <Link
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="font-lexend rounded-full border border-white/30 bg-white/5 px-10 py-4 font-[14px] text-white backdrop-blur-md transition-all hover:bg-white/10"
              >
                Request Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Customizable Section */}
      <section className="relative z-20 overflow-visible bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8 lg:py-16">
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[65%_35%]">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.h2
                variants={fadeInUp}
                className="font-poppins text-4xl leading-tight font-bold text-white md:text-[48px]"
              >
                Connecting Pharma Businesses with  <br />
                Right Opportunities
              </motion.h2>

              <div className="font-lexend max-w-6xl space-y-6 text-[12px] leading-relaxed text-white md:text-sm">
                <motion.p variants={fadeInUp}>
                  The purpose of DovePharma is to provide an easy and secure manner for both pharma sourcing and pharma lead generation. It brings forward verified pharma manufacturers, pc d pharma companies, and third-party suppliers on a smart digital platform to connect with businesses. The clear structure of categories and simple user interface allow users to locate important suppliers and put in questions easily. The platform also has lead management features that enable businesses to track, manage, and convert leads more effectively. All each feature has been developed to save time, make better business connections and make better decisions in the pharma business.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  It also keeps businesses organised, as real-time updates, organised data flow and the visibility of each enquiry is made possible. Users have the ability to more or less easily compare products, respond faster and establish better relationships with suppliers, all in a single effort. This minimizes manual labor, leaves daily tasks running more smoothly and thus lets pharma companies concentrate more on the growth side and less on process management. It also helps to enhance the speed of communication and facilitate the proper coordination among buyers and suppliers.
                </motion.p>
              </div>
            </motion.div>

            {/* Right Content - Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-30 lg:-mt-[200px]"
            >
              <div className="relative">
                {/* Blue glow behind phone */}
                <div className="absolute inset-0 scale-125 rounded-full" />
                <Image
                  src={PhoneImage}
                  alt="SalesVera App Mockup"
                  width={800}
                  height={1200}
                  priority
                  className="relative h-auto w-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative overflow-hidden py-8 lg:py-16">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={SectionBg}
            alt="Section Background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6">
          {/* Top Row: 4 Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {topFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="rounded-[30px] bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] p-8 backdrop-blur-xs"
              >
                <h3 className="font-poppins mb-2 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="font-lexend mb-6 text-xs leading-relaxed text-white/70">
                  {feature.desc}
                </p>
                <ul className="space-y-3">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/30">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="font-lexend text-[11px] text-white/80">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Row: 2 Wider Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {bottomFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="rounded-[30px] bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] p-8 backdrop-blur-xs"
              >
                <h3 className="font-poppins mb-4 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="font-lexend text-xs leading-relaxed text-white/80">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8 lg:py-16">
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-poppins text-3xl font-bold text-white md:text-[48px]">
              Why Businesses Choose DovePharma Bazaar
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {whyChooseData.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="rounded-[30px] bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] p-8 backdrop-blur-xs transition-all duration-300 hover:scale-[1.02]"
              >
                <h3 className="font-poppins mb-4 text-xl font-bold text-[#ADC6FF]">
                  {item.title}
                </h3>
                <p className="font-lexend text-xs leading-relaxed text-[#C2C6D6]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Simplify Section */}
          <div className="mt-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <h2 className="font-poppins text-3xl font-bold text-white md:text-5xl">
                Simplify Daily Business Operations
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative flex flex-col items-center justify-between gap-10 md:flex-row"
            >
              {simplifySteps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <motion.div
                    variants={fadeInUp}
                    className="relative flex h-48 w-48 flex-col items-center justify-center rounded-[30px] bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] p-6 text-center backdrop-blur-xs"
                  >
                    <span className="font-poppins text-6xl font-bold text-[#ADC6FF]">
                      {step.number}
                    </span>
                    <h4 className="font-poppins mt-2 text-sm tracking-widest text-[#DFE2F3]">
                      {step.title}
                    </h4>
                  </motion.div>
                  {idx < simplifySteps.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="hidden h-[2px] flex-1 bg-white/20 md:block"
                    />
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </main>
  );
}

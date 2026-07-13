"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Import Asset
import TallyHeroBg from "../../../assets/salesvera/hero.webp";
import ArenaLogo from "../../../assets/salesvera/arena.svg";
import PhoneImage from "../../../assets/salesvera/phone.png";
import SectionBg from "../../../assets/salesvera/section.png";
import { Check } from "lucide-react";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

const topFeatures = [
  {
    title: "Sales & Finance",
    desc: "Complete financial oversight and sales pipeline management.",
    items: [
      "Sales Orders",
      "Invoice Tracking",
      "Outstanding Reports",
      "Payment Records",
      "Customer History",
    ],
  },
  {
    title: "HR & Operations",
    desc: "Streamline your workforce and daily operational tasks.",
    items: [
      "Attendance Tracking",
      "Leave Management",
      "Expense Records",
      "Meeting Updates",
      "Employee Database",
    ],
  },
  {
    title: "Task Management",
    desc: "Keep projects on track and teams aligned.",
    items: [
      "Task Assignment",
      "Priority Settings",
      "Progress Tracking",
      "Deadline Alerts",
      "Daily Updates",
    ],
  },
  {
    title: "Team Chat & Collaboration",
    desc: "Seamless communication across your entire organization.",
    items: [
      "Direct Messaging",
      "Group Chats",
      "Instant Updates",
      "Team Discussions",
      "Quick Coordination",
    ],
  },
];

const bottomFeatures = [
  {
    title: "Real-Time Updates For Better Control",
    desc: "Get instant notifications for approvals, task updates, sales activities, and important business actions without delays or missed communication.",
  },
  {
    title: "Organized Workflows For Growing Teams",
    desc: "Connect sales, operations, HR and communication all in clearly defined system that maintains an organised and streamlined business.",
  },
];

const whyChooseData = [
  {
    title: "Easy Management",
    desc: "Manage multiple business activities together without switching between different systems or tools.",
  },
  {
    title: "Better Visibility",
    desc: "Track sales, tasks, team activities and operations with clear and organized business insights. ",
  },
  {
    title: "Faster Coordination",
    desc: "Maintain real-time and instant communication and track workflow within teams.",
  },
  {
    title: "Reduced Manual Work",
    desc: "Automate routine activities and reduce repetitive work to save valuable business time. ",
  },
  {
    title: "Clear Decision-Making",
    desc: "Access organized data and reports that help businesses make faster and better decisions.",
  },
  {
    title: "Flexible Workflow",
    desc: "Adjust features and processes according to your business structure and operational needs.",
  },
];

const simplifySteps = [
  { number: "1", title: "Central Dashboard" },
  { number: "2", title: "Real-Time Access" },
  { number: "3", title: "Structured Workflow" },
  { number: "4", title: "Team Alignment" },
];

export default function SalesveraClient() {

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
          <div className="absolute inset-0 bg-black/20" />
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
              Complete Business Management Made Simple
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="font-lexend mb-4 max-w-3xl text-[12px] leading-relaxed text-white md:text-[14px]"
            >
              Manage sales, HR, finance, tasks, and team communication in one organized system designed to improve workflow, save time, and simplify daily business operations.
            </motion.p>

            {/* Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-5">
              <Link
                href="/contact"
                className="rounded-full font-[14px] font-lexend border border-white/20 bg-[#1e3a8a]/60 px-10 py-4 text-white backdrop-blur-md transition-all hover:bg-[#1e3a8a]/80"
              >
                Get Started
              </Link>
              <Link
                href="/contact"
                className="rounded-full font-[14px] font-lexend border border-white/30 bg-white/5 px-10 py-4 text-white backdrop-blur-md transition-all hover:bg-white/10"
              >
                Requested Demo
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Customizable Section */}
      <section className="relative z-20 overflow-visible bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8 lg:py-16">

        <div className="container relative z-10 mx-auto px-4 md:px-6">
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
                className="font-poppins text-4xl font-bold leading-tight text-white md:text-[48px]"
              >
                Better Control Across Every  <br />
                Business Operation
              </motion.h2>

              <div className="max-w-6xl space-y-6 font-lexend text-[12px] leading-relaxed text-white md:text-sm">
                <motion.p variants={fadeInUp}>
                  SalesVera is built for companies who prefer to have everything in a single place as opposed to using multiple disconnected tools. With its simple and easy-to-use platform, it aids in managing sales, financial operations, human resource management, team interaction, tasks, and tracking orders.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Sales orders, employee attendance, task progress and invoicing are all in order and easily accessible. It gives better knowledge of what's going on with your business day-by-day and allows teams to work together and be more efficient without confusion.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Sales Vera integrates all the operations into one system and eradicates manual labor in the process, enabling better interdepartmental coordination. All these features aim to make your work easier and well-organized if you want to keep track of the outstanding payments, to keep the communication with the colleagues organized or to assign jobs and analyze the performance. It is perfect for expanding businesses wanting to add clarity, speed, and enhanced business visibility without adding to complexity. It also keeps your workforce informed, boosts productivity, and streamlines the routine of your business with greater confidence and ease.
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

        <div className="container relative z-10 mx-auto px-4 md:px-6">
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


        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="font-poppins text-3xl font-bold text-white md:text-[48px]">
              Why Businesses Choose Sales Vera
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

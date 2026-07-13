"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import VtigerLogo from "@/assets/crm/vtiger/Group.svg";
import HeroImage from "@/assets/hrms/prajjo/hero.webp";
import Hero2Image from "@/assets/bizanalyst/bg2.webp";
import Icon1 from "@/assets/hrms/prajjo/first.svg";
import Icon2 from "@/assets/hrms/prajjo/second.svg";
import Icon3 from "@/assets/hrms/prajjo/third.svg";
import Icon4 from "@/assets/hrms/prajjo/fourth.svg";

export default function VtigerClient() {

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { 
                duration: 0.8, 
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number] 
            },
        },
    };

    return (
        <main className="min-h-screen bg-[#030712] text-white">
            {/* Hero Section */}
            <section className="relative h-[731px] flex mb-2 items-end overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={HeroImage}
                        alt="HR Management Software"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>

                <div className="container relative z-10 mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeInUp}
                            className="max-w-7xl"
                        >
                            <h1 className="text-[28px] sm:text-3xl md:text-[48px] font-bold font-poppins mb-6 leading-tight">
                                Maximize Business Growth <br />
                                with AI-Driven CRM Solutions
                            </h1>
                            <p className="text-base md:text-[14px] font-lexend mb-10 max-w-4xl">
                                With AI-based Vtiger CRM, you can manage your leads, customers, and any other team activities in a single place that does not make you confused.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                <Link href="/contact-us">
                                    <button className="cursor-pointer px-10 py-2 rounded-full bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 backdrop-blur-md transition-all text-lg shadow-2xl shadow-blue-600/10">
                                        Request Demo
                                    </button>
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="hidden lg:flex justify-end"
                        >
                            <div className="relative w-4/5 max-w-md">
                                <Image
                                    src={VtigerLogo}
                                    alt="SalaryBox HR"
                                    className="w-full h-auto drop-shadow-[0_0_30px_rgba(33, 58, 149,0.3)]"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Overview Section */}
            <section className="py-16 bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="max-w-full"
                    >
                        <h2 className="text-4xl md:text-[48px] font-poppins font-bold mb-8 leading-tight">
                            One Platform for Complete Business Control
                        </h2>
                        
                        <div className="space-y-8 text-base md:text-[14px]">
                            <p>
                                Vtiger CRM reunites your marketing, sales, and support teams on a single platform so that an entire team can work with a shared customer database. Its One View feature will help you view all the interactions, follow the deals, and learn more about your customers. It is easy to use and is easy to set up and it is applicable to businesses of all sizes. Managing leads and campaigns turns into dealing with support tickets, and everything is arranged. Having an inbuilt automation, mobile accessibility, and integration with various tools, it enables you to save time, enhance teamwork, and provide a superior customer experience.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Modules Section */}
            <section className="relative h-[578px] overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={Hero2Image}
                        alt="Prajjo Modules Overview"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>

                <div className="container relative z-10 mx-auto px-6 h-full flex flex-col justify-between py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        {[
                            { name: "Unified Platform", icon: Icon1 },
                            { name: "360° Customer View", icon: Icon2 },
                            { name: "Smart Automation", icon: Icon3 },
                            { name: "Easy Integrations", icon: Icon4 }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="p-6 md:p-8 rounded-[39px] bg-blue-600/30 backdrop-blur-xs border border-white/10 flex flex-col items-center justify-center text-center group transition-all cursor-pointer shadow-2xl shadow-black/20"
                            >
                                <div className="w-12 h-12 md:w-16 md:h-16 mb-4 flex items-center justify-center">
                                    <Image src={item.icon} alt={item.name} width={64} height={64} className="w-full h-auto" />
                                </div>
                                <span className="font-bold text-base md:text-lg lg:text-xl text-white">
                                    {item.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Table Section */}
            <section className="py-20 bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] relative">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
                            Comprehensive Feature Suite
                        </h2>
                        <p className="text-white/70 max-w-2xl mx-auto font-lexend">
                            Everything you need to manage your marketing, sales, and support in one unified platform.
                        </p>
                    </motion.div>

                    <div className="max-w-5xl mx-auto overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            {[
                                "Lead & Contact Management",
                                "Sales Funnels & Pipelines",
                                "Playbooks & Process Designer",
                                "Opportunity & Deal Management",
                                "Quote & CPQ (Pricing)",
                                "Calculus AI (Insights)",
                                "Chatbots & Chatflows",
                                "Forecast & Quota Management",
                                "Email Marketing Automation",
                                "Webforms & Lead Scoring",
                                "Case Management (Helpdesk)",
                                "SLAs & Customer Portal",
                                "Knowledge Base (FAQs)",
                                "Internal Team Collaboration",
                                "Reports & Dashboards",
                                "Calendar & Task Management",
                                "Document Management",
                                "Project Management",
                                "Inventory Management",
                                "SMS & Social Integration"
                            ].map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                                    className={`flex items-center gap-4 p-5 sm:p-6 border-white/5 transition-colors hover:bg-white/10 ${
                                        idx % 2 === 0 ? "md:border-r" : ""
                                    } ${
                                        idx < 18 ? "border-b" : ""
                                    } ${
                                        idx === 18 && "md:border-b-0"
                                    }`}
                                >
                                    <div className="shrink-0 w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                                        <svg 
                                            width="18" 
                                            height="18" 
                                            viewBox="0 0 24 24" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            strokeWidth="3" 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round" 
                                            className="text-blue-400"
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    <span className="text-base sm:text-lg font-poppins font-medium text-white/90">
                                        {feature}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection />
            <Footer />
        </main>
    );
}

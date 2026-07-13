"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

import BizLogo from "@/assets/bizanalyst/biz.png";
import HeroImage from "@/assets/hrms/prajjo/hero.webp";
import Hero2Image from "@/assets/bizanalyst/bg2.webp";
import Icon1 from "@/assets/hrms/prajjo/first.svg";
import Icon2 from "@/assets/hrms/prajjo/second.svg";
import Icon3 from "@/assets/hrms/prajjo/third.svg";
import Icon4 from "@/assets/hrms/prajjo/fourth.svg";

export default function BizanalystClient() {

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
                            <h1 className="text-3xl md:text-[48px] font-bold font-poppins mb-8 leading-tight">
                                Powerful Mobile Solution<br />
                                for Tally Users
                            </h1>
                            <p className="text-base md:text-[14px] font-lexend mb-10 max-w-4xl">
                                Get Tally information on your mobile using Biz Analyst and monitor sales and payments and view business operations anytime, anywhere, without depending on manual updates.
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
                                    src={BizLogo}
                                    alt="Prajjo HR"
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
                            Real-Time Business Tracking Made Simple
                        </h2>
                        
                        <div className="space-y-8 text-base md:text-[14px]">
                            <p>
                                Biz Analyst is a solution that allows companies to manage operations efficiently with greater transparency and quicker decision-making for their daily activities. Staying on top of this data, from sales tracking to outstanding payment processing, all gets simplified and structured. It seamlessly integrates with TallyPrime and Tally ERP to allow you to have access to the latest business data anywhere and anytime. Customer activity can be tracked, pending payments can be followed up and sales team can be more productive without extra effort. Businesses can provide multiple payment reminders via WhatsApp, Email and SMS to minimize payment delays and further improve cash flow. Sales teams can also use the app to track customer visits, set reminders, and get real-time updates.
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
                        alt="Biz Analyst Overview"
                        fill
                        priority
                        className="object-cover"
                    />
                </div>

                <div className="container relative z-10 mx-auto px-6 h-full flex flex-col justify-between py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                        {[
                            { name: "Live Access", icon: Icon1 },
                            { name: "Faster Collections", icon: Icon2 },
                            { name: "Sales Insights", icon: Icon3 },
                            { name: "Team Productivity", icon: Icon4 }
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
                            Biz Analyst Features
                        </h2>
                        <p className="text-white/70 max-w-2xl mx-auto font-lexend">
                            Take control of your business data on the go with our comprehensive mobile solution for Tally users.
                        </p>
                    </motion.div>

                    <div className="max-w-5xl mx-auto overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            {[
                                { title: "Dashboard", detail: "Real-time business overview" },
                                { title: "Party, Inventory", detail: "Manage customers and stock on the go" },
                                { title: "Business Reports", detail: "Instant access to critical data" },
                                { title: "Unlimited companies", detail: "Manage all your businesses in one app" },
                                { title: "Outstanding Reminder", detail: "(Multiple Customer)" },
                                { title: "Automated reminders", detail: "Via Whatsapp, SMS, and Email" },
                                { title: "Automated sharing of invoices", detail: "Send documents instantly" },
                                { title: "Limited Access to Sales Team", detail: "Secure role-based permissions" },
                                { title: "Data Entry", detail: "(8+ types of entries)" },
                                { title: "Check in & Check out", detail: "For sales team tracking" },
                                { title: "Follow Up Reminder", detail: "Never miss a customer touchpoint" }
                            ].map((feature, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                                    className={`flex items-start gap-4 p-5 sm:p-6 border-white/5 transition-colors hover:bg-white/10 ${
                                        idx % 2 === 0 ? "md:border-r" : ""
                                    } ${
                                        idx < 10 ? "border-b" : ""
                                    } ${
                                        idx === 10 && "md:border-b-0"
                                    }`}
                                >
                                    <div className="shrink-0 mt-1 w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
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
                                    <div className="flex flex-col">
                                        <span className="text-base sm:text-lg font-poppins font-semibold text-white/90">
                                            {feature.title}
                                        </span>
                                        <span className="text-xs sm:text-sm font-lexend text-white/50">
                                            {feature.detail}
                                        </span>
                                    </div>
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

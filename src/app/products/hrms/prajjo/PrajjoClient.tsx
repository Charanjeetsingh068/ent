"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, ShieldCheck, Database, Zap, Globe, Settings, CheckCircle2, Clock, BarChart3, LayoutDashboard, Fingerprint } from "lucide-react";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

import PrajjoLogo from "@/assets/hrms/prajjo/prajjo.svg";
import HeroImage from "@/assets/hrms/prajjo/hero.webp";
import Hero2Image from "@/assets/hrms/prajjo/hero2.webp";
import Icon1 from "@/assets/hrms/prajjo/first.svg";
import Icon2 from "@/assets/hrms/prajjo/second.svg";
import Icon3 from "@/assets/hrms/prajjo/third.svg";
import Icon4 from "@/assets/hrms/prajjo/fourth.svg";
import ProductDiagram from "@/assets/hrms/prajjo/image.webp";

export default function PrajjoClient() {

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
                                Future-Ready HR <br />
                                Solutions for Modern <br />
                                Businesses
                            </h1>
                            <p className="text-base md:text-[14px] font-lexend mb-10 max-w-4xl">
                                Manage your employees, payroll, attendance and performance with Prajjo HR, which is built to make simple HR operations, save time and support business growth through smart automation.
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
                                    src={PrajjoLogo}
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
                            Designed for Smooth HR Operations
                        </h2>
                        
                        <div className="space-y-8 text-base md:text-[14px]">
                            <p>
                                Prajjo HR would simplify daily HR tasks and make them stress-free. It helps centralize all of your HR activities on a single platform, which means that you do not have to operate various systems. The records of employees and track of attendance work together harmoniously to the payroll and performance management. The system is scalable, safe, and simple to operate, irrespective of whether you are a startup or a growing business. By using intelligent automation and real-time analytics, you can reduce manual efforts, prevent mistakes, and make superior decisions. It makes your team remain organized, enhances productivity, and keeps your HR process transparent and within control.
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
                            { name: "Core HR", icon: Icon1 },
                            { name: "Operational HR", icon: Icon2 },
                            { name: "Support HR", icon: Icon3 },
                            { name: "Strategic HR", icon: Icon4 }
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

            {/* Diagram Section */}
            <section className="py-16 bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)]">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative rounded-[30px] md:rounded-[61px] overflow-hidden"
                    >
                        <Image
                            src={ProductDiagram}
                            alt="Prajjo HRMS Ecosystem"
                            className="w-full h-auto rounded-[30px] md:rounded-[61px]"
                        />
                    </motion.div>
                </div>
            </section>

            <FAQSection />
            <Footer />
        </main>
    );
}

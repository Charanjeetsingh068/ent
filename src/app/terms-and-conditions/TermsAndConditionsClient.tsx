"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Footer from "@/components/Footer";

export default function TermsAndConditionsClient() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number] 
      },
    },
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#367FC1]/40 text-white selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32 bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)]">
        <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 rounded-full bg-[#367FC1]/20 blur-[120px]" />
        
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-poppins mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-[64px]">
              Terms & <span className="text-[#367FC1]">Conditions</span>
            </h1>
            <p className="font-lexend mx-auto max-w-2xl text-white/60 md:text-lg">
              Everything you need to know about using Dovetail Solutions' services and website.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative w-full bg-[linear-gradient(180deg,#000000_0%,#367FC1_30%,#367FC1_100%)] py-20">
        <div className="container mx-auto max-w-[1000px] px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12 rounded-[40px] border border-white/10 bg-white/5 p-8 md:p-16 backdrop-blur-xl"
          >
            {/* Intro */}
            <motion.div variants={itemVariants} className="prose prose-invert max-w-none">
              <h2 className="font-poppins text-2xl font-bold text-white mb-6">Welcome to Dovetail Solutions</h2>
              <p className="font-poppins text-white/80 leading-relaxed">
                Welcome to Dovetail Solutions. These Terms & Conditions (“Terms”) govern your use of our website, products, and services. By accessing or using our services, you agree to be bound by these Terms. If you do not agree, please do not use our services.
              </p>
            </motion.div>

            {/* Sections */}
            {[
              {
                id: 1,
                title: "Definitions",
                content: (
                  <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li><strong>“Company”, “we”, “us”, or “our”</strong> refers to Dovetail Solutions.</li>
                    <li><strong>“Client”, “you”, or “user”</strong> refers to any individual or entity using our services.</li>
                    <li><strong>“Services”</strong> refers to all IT-related services provided by the Company, including but not limited to software development, IT consulting, system integration, technical support, cloud services, and managed services.</li>
                  </ul>
                ),
              },
              {
                id: 2,
                title: "Use of Services",
                content: (
                  <div className="space-y-4">
                    <p className="text-white/70">You agree to use our services only for lawful purposes and in compliance with all applicable laws and regulations. You must not:</p>
                    <ul className="list-disc pl-6 space-y-2 text-white/70">
                      <li>Use the services for any illegal or unauthorized purpose</li>
                      <li>Attempt to gain unauthorized access to systems or data</li>
                      <li>Introduce viruses, malware, or other harmful code</li>
                      <li>Interfere with or disrupt the integrity or performance of our services</li>
                    </ul>
                    <p className="text-white/70 italic text-sm">We reserve the right to suspend or terminate access if these Terms are violated.</p>
                  </div>
                ),
              },
              {
                id: 3,
                title: "Scope of Services",
                content: <p className="text-white/70">The scope, deliverables, timelines, and fees for our services will be defined in a separate agreement, proposal, or statement of work agreed upon by both parties. Any work outside the agreed scope may require a new agreement or additional fees.</p>,
              },
              {
                id: 4,
                title: "Intellectual Property Rights",
                content: (
                  <div className="space-y-4">
                    <p className="text-white/70">All intellectual property rights related to our website, software, documentation, trademarks, and service materials remain the exclusive property of Dovetail Solutions unless otherwise stated in writing.</p>
                    <ul className="list-disc pl-6 space-y-2 text-white/70">
                      <li>We retain ownership of pre-existing tools, frameworks, and libraries</li>
                      <li>Clients retain ownership of their own data and content</li>
                      <li>Custom deliverables are governed by the specific service agreement</li>
                    </ul>
                    <p className="text-white/70">You may not copy, modify, distribute, or reproduce any content without prior written consent.</p>
                  </div>
                ),
              },
              {
                id: 5,
                title: "Client Responsibilities",
                content: (
                  <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li>Provide accurate and complete information</li>
                    <li>Ensure timely cooperation and approvals</li>
                    <li>Maintain backups of data unless otherwise agreed</li>
                    <li>Use delivered systems according to best practices</li>
                  </ul>
                ),
              },
              {
                id: 6,
                title: "Fees and Payments",
                content: (
                  <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li>All fees are non-refundable unless stated otherwise</li>
                    <li>Payments must be made within the agreed timeframe</li>
                    <li>Late payments may result in service suspension</li>
                    <li>Applicable taxes are the client’s responsibility</li>
                  </ul>
                ),
              },
              {
                id: 7,
                title: "Confidentiality",
                content: <p className="text-white/70">Both parties agree to maintain the confidentiality of any non-public or proprietary information disclosed during the engagement, except where disclosure is required by law.</p>,
              },
              {
                id: 8,
                title: "Data Protection and Privacy",
                content: <p className="text-white/70">We process personal data in accordance with our Privacy Policy and applicable data protection laws. Clients are responsible for ensuring they have legal rights to share data with us.</p>,
              },
              {
                id: 9,
                title: "Warranties and Disclaimers",
                content: <p className="text-white/70">Our services are provided on an “as is” and “as available” basis. We do not guarantee uninterrupted or error-free services or specific business outcomes.</p>,
              },
              {
                id: 10,
                title: "Limitation of Liability",
                content: <p className="text-white/70">To the fullest extent permitted by law, Dovetail Solutions shall not be liable for indirect or consequential damages. Total liability shall not exceed the fees paid for the services giving rise to the claim.</p>,
              },
              {
                id: 11,
                title: "Termination",
                content: <p className="text-white/70">Either party may terminate services as per the applicable agreement. Outstanding fees become immediately payable upon termination.</p>,
              },
              {
                id: 12,
                title: "Force Majeure",
                content: <p className="text-white/70">We are not liable for delays or failures caused by events beyond reasonable control, including natural disasters, cyber incidents, or government actions.</p>,
              },
              {
                id: 13,
                title: "Governing Law and Jurisdiction",
                content: <p className="text-white/70">These Terms shall be governed by the laws of India. Courts located in Zirakpur, Punjab (Chandigarh) shall have exclusive jurisdiction.</p>,
              },
              {
                id: 14,
                title: "Changes to Terms",
                content: <p className="text-white/70">We reserve the right to modify these Terms at any time. Continued use of our services constitutes acceptance of the updated Terms.</p>,
              },
              {
                id: 15,
                title: "Contact Information",
                content: (
                  <div className="space-y-4 text-white/70">
                    <p>If you have questions about these Terms & Conditions, contact us:</p>
                    <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
                      <p className="font-bold text-white mb-2">Dovetail Solutions</p>
                      <p>Email: info@dovetailsolutions.in</p>
                      <p>Address: Office no 203, block A 2nd floor, AK trade centre, Zirakpur, Punjab (Chandigarh) 140603</p>
                    </div>
                  </div>
                ),
              },
            ].map((section) => (
              <motion.div key={section.id} variants={itemVariants} className="space-y-4">
                <h3 className="font-poppins text-xl font-bold text-white flex gap-4">
                  <span className="text-white">{section.id}.</span>
                  {section.title}
                </h3>
                <div className="font-poppins text-[15px] leading-relaxed pl-10">
                  {section.content}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Decoration */}
      <div className="pointer-events-none fixed top-[20%] right-0 h-[300px] w-[300px] rounded-full bg-[#367FC1]/10 blur-[100px]" />
      <div className="pointer-events-none fixed bottom-[10%] left-0 h-[300px] w-[300px] rounded-full bg-blue-500/5 blur-[100px]" />

      <Footer />
    </main>
  );
}

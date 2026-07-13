"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Footer from "@/components/Footer";

export default function PrivacyPolicyClient() {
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
              Privacy <span className="text-[#367FC1]">Policy</span>
            </h1>
            <p className="font-lexend mx-auto max-w-2xl text-white/60 md:text-lg">
              Your privacy matters. Learn how we collect, use, and protect your information.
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
              <h2 className="font-poppins text-2xl font-bold text-white mb-6">Introduction</h2>
              <p className="font-poppins text-white/80 leading-relaxed">
                Dovetail Solutions is dedicated to keeping your information private. When you visit our website or use our services, we gather, use, disclose, and protect your information as described in this privacy policy. You acknowledge and agree to the terms of this privacy statement by using our website and services.
              </p>
            </motion.div>

            {/* Sections */}
            {[
              {
                id: 1,
                title: "Introduction & Scope",
                content: <p className="text-white/70">Dovetail Solutions is a leading IT services provider specializing in web, app, and software development, digital marketing, and is also a certified Tally Prime partner. We value your privacy and comply with all applicable Indian data protection laws, including the Digital Personal Data Protection Act (DPDPA) 2023 and the IT Act 2000. This Privacy Policy applies to all visitors, customers, and service subscribers using our website and services.</p>,
              },
              {
                id: 2,
                title: "Information We Collect",
                content: (
                  <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li><strong>Personal Information:</strong> Name, email, phone number, business details.</li>
                    <li><strong>Financial Information:</strong> Payment details, billing information, transaction records.</li>
                    <li><strong>Technical Information:</strong> IP address, device type, browser, OS, geolocation.</li>
                    <li><strong>Usage Data:</strong> Website interaction details, cookies, tracking data.</li>
                    <li><strong>Communication Data:</strong> Customer support inquiries, feedback, and messages.</li>
                  </ul>
                ),
              },
              {
                id: 3,
                title: "How We Use Your Information",
                content: (
                  <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li>To provide, maintain, and improve our services.</li>
                    <li>To process transactions and manage payments securely.</li>
                    <li>To enhance user experience and website performance.</li>
                    <li>To send marketing, promotional, and service-related updates.</li>
                    <li>To comply with legal requirements and prevent fraud.</li>
                  </ul>
                ),
              },
              {
                id: 4,
                title: "Sharing & Disclosure of Information",
                content: (
                  <div className="space-y-4">
                    <p className="text-white/70">We do not sell your personal data. However, we may share your information with:</p>
                    <ul className="list-disc pl-6 space-y-2 text-white/70">
                      <li>Trusted third-party service providers (e.g., payment processors, hosting providers).</li>
                      <li>Regulatory authorities if required by law.</li>
                      <li>Business partners for collaborative services with user consent.</li>
                    </ul>
                  </div>
                ),
              },
              {
                id: 5,
                title: "Data Storage & Security Measures",
                content: (
                  <ul className="list-disc pl-6 space-y-2 text-white/70">
                    <li>Data encryption during transmission and storage.</li>
                    <li>Secure access controls and authentication protocols.</li>
                    <li>Regular security audits and compliance checks.</li>
                    <li>Firewalls and anti-malware protection.</li>
                  </ul>
                ),
              },
              {
                id: 6,
                title: "Cookies & Tracking Technologies",
                content: <p className="text-white/70">Our website uses cookies, tracking pixels, and analytics tools such as Google Analytics and Facebook Pixel to improve user experience. Users can manage cookie preferences through their browser settings.</p>,
              },
              {
                id: 7,
                title: "User Rights & Choices",
                content: (
                  <div className="space-y-4">
                    <p className="text-white/70">Under Indian data protection laws, users have the right to:</p>
                    <ul className="list-disc pl-6 space-y-2 text-white/70">
                      <li>Access and review personal data.</li>
                      <li>Request data corrections or updates.</li>
                      <li>Withdraw consent for data processing.</li>
                      <li>Opt out of marketing communications.</li>
                    </ul>
                    <p className="text-white/70">To exercise these rights, contact us at 91-9459288867 or email info@dovetailsolutions.in.</p>
                  </div>
                ),
              },
              {
                id: 8,
                title: "Third-Party Links & Services",
                content: <p className="text-white/70">Our website may contain links to third-party websites. We are not responsible for their privacy practices and encourage users to review their privacy policies.</p>,
              },
              {
                id: 9,
                title: "Data Retention Policy",
                content: <p className="text-white/70">We retain personal information as long as necessary to fulfill service obligations or comply with legal requirements. Upon request, we securely delete user data.</p>,
              },
              {
                id: 10,
                title: "Compliance with Indian Data Protection Laws",
                content: <p className="text-white/70">Dovetail Solutions follows the Digital Personal Data Protection Act (DPDPA) 2023 and other IT regulations to ensure lawful data collection, processing, and protection practices.</p>,
              },
              {
                id: 11,
                title: "Updates to This Privacy Policy",
                content: <p className="text-white/70">We may update this Privacy Policy periodically. Users will be notified via email or website alerts. Continued use of our services indicates acceptance of the updated policy.</p>,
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

            <motion.div variants={itemVariants} className="pt-8 border-t border-white/10">
              <p className="font-poppins text-white/60 text-center italic">
                By using our services, you acknowledge that you have read and understood this Privacy Policy.
              </p>
            </motion.div>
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

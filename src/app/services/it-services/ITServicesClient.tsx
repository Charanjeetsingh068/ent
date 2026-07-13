"use client";

import React from 'react';
import Brands from '@/components/Brand';
import TestimonialsSection from '@/components/TestimonialsSection';
import dynamic from "next/dynamic";
const FAQSection = dynamic(() => import('@/components/Services/FAQSection'), { ssr: true });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });
import { motion } from 'framer-motion';
import HeroImage from "../../../assets/services/heroit.webp";
import CTAButton from "@/components/ui/CTAButton";
import Image from "next/image";
// Assets for the new section
import DigiCenter from "../../../assets/services/it.webp";
import FluidGlass from "@/components/FluidGlass";
import Service1 from "../../../assets/home/svg/6.svg";

export default function ITServicesClient() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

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

  const features = [
    {
      title: "Mobile App Development",
      description:
        "We build smooth, user-friendly mobile apps for Android and iOS that improve customer engagement and business accessibility anytime, anywhere.",
      icon: Service1,
    },
    {
      title: "Web Development",
      description:
        "We create responsive, fast-loading websites that help businesses build strong online presence and attract more customers effectively.",
      icon: Service1,
    },
    {
      title: "UI/UX Design",
      description:
        "Our team design clean, simple, and engaging user interfaces that improve user experience and make digital products easy to use.",
      icon: Service1,
    },
    {
      title: "Custom Software Solutions",
      description:
        "With our tailored software systems that match your business needs, improving productivity, control, and daily workflow management.",
      icon: Service1,
    },
  ];

  return (
    <main className="flex flex-col w-full">
      <section className="relative flex min-h-screen w-full flex-col overflow-hidden">
        {/* Hero Background & Overlays */}
        <div className="absolute inset-0 -z-20">
          <Image
            src={HeroImage}
            alt="Hero Background"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>

        {/* Hero Content */}
        <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-center px-6 pt-[150px] pb-8 sm:justify-end sm:px-12 sm:pb-16 md:px-16 md:pt-0 lg:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-6xl"
          >
            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-poppins mb-4 text-3xl leading-[1.3] font-bold tracking-[0.08em] text-white sm:text-4xl md:text-4xl lg:text-[50px]"
            >
              Reliable IT Development Solutions for {" "}
              <br className="hidden sm:block" />
              Business Growth
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              variants={itemVariants}
              className="font-lexend mb-6 max-w-5xl text-[10px] leading-relaxed font-medium tracking-wide text-white sm:text-[12px] lg:text-[12px]"
            >
             At Dovetail Solutions, we build IT systems that help businesses run smooth and fast, without much stress. We focus on making useful digital things like websites, mobile apps, and custom software that actually solve real problems.
              <br />
              We don’t just create technology, we always make tools that make your work easy, improve daily efficiency, and help you grow without confusion. Every project is planned with care, understanding your needs properly, so the final solution feels simple, safe, and easy to use in daily work.
            </motion.p>

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5"
            >
              <CTAButton href="/contact-us" variant="primary">
                Get in Touch
              </CTAButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle Lighting Overlays */}
        <div className="absolute top-0 left-0 -z-10 h-screen w-screen bg-[radial-gradient(circle_at_15%_15%,rgba(33, 58, 149,0.2),transparent_50%)]" />
        <div className="absolute top-0 right-0 -z-10 h-screen w-screen bg-[radial-gradient(circle_at_85%_20%,rgba(8,145,178,0.15),transparent_40%)]" />
      </section>
      <Brands />
      
      {/* NEW SECTION: Innovative Digital Marketing Solutions */}
      <section className="relative flex w-full flex-col items-center bg-[linear-gradient(180deg,#010101_0%,#367FC1_100%)] py-16">
        {/* Glow 1 — Small Top */}
        <div className="pointer-events-none absolute top-[5%] left-[30%] h-[100px] w-[100px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:h-[140px] sm:w-[140px] sm:blur-[50px] md:h-[170px] md:w-[170px] md:blur-[60px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />

        {/* Glow 2 — Large Top Right */}
        <div className="pointer-events-none absolute top-[12%] left-[55%] h-[200px] w-[200px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[60%] sm:h-[300px] sm:w-[300px] sm:blur-[55px] md:left-[63%] md:h-[400px] md:w-[400px] md:blur-[65px] lg:left-[67%] lg:h-[500px] lg:w-[500px] lg:blur-[70px]" />

        {/* Glow 3 — Bottom Center */}
        <div className="pointer-events-none absolute top-[90%] left-[50%] h-[200px] w-[200px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:h-[300px] sm:w-[300px] sm:blur-[60px] md:h-[400px] md:w-[400px] md:blur-[65px] lg:h-[500px] lg:w-[500px] lg:blur-[70px]" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1522px] flex-col items-center px-6">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 flex flex-col items-center text-center"
          >
            <div className="mb-6 inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 backdrop-blur-[10px]">
              <span className="font-poppins text-[12px] font-normal text-white">
                Technology · Innovation · Digital Transformation
              </span>
            </div>
            <h2 className="font-poppins mb-8 text-2xl font-bold tracking-tight text-white md:text-5xl lg:text-[48px] lg:leading-[1.1]">
              Smart Technology For Modern Businesses
            </h2>
            <p className="font-lexend text-[10px] leading-relaxed text-white md:text-[14px]">
              We design and develop IT solutions that support growth, improve workflow, and simplify business management for every type of organization.
            </p>
          </motion.div>

          {/* Framed Centerpiece */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative mx-auto mb-24 w-full max-w-[1521px]"
          >
            <div className="relative w-full drop-shadow-[0_0_60px_rgba(54, 127, 193,0.2)]">
              {/* Center Image (inside frame with p-1) */}
              <div className="p-1 bg-[linear-gradient(180deg,#367FC1_0%,#ffffff_100%)] rounded-[20px] md:rounded-[40px]">
                <div className="relative z-10 min-h-[540px] max-h-[540px] w-full overflow-hidden rounded-[20px] md:rounded-[40px]">
                <Image
                  src={DigiCenter}
                  alt="Marketing Analytics"
                  fill
                  sizes="(max-width: 1521px) 100vw, 1521px"
                  className="object-cover"
                />
              </div>
              </div>
                
              

              {/* Floating Spheres (Replicated from About component) */}
              {/* Large dark sphere top right */}
              <div className="absolute top-[-5%] right-[12%] md:top-[-12%] md:right-[5%] z-30 aspect-square w-[12%] md:w-[8%]">
                <FluidGlass color="#09142e" />
              </div>

              {/* Blue sphere bottom left */}
              <div className="absolute bottom-[10%] left-[-5%] md:bottom-[10%] md:left-[-3%] z-30 aspect-square w-[12%] md:w-[8%]">
                <FluidGlass />
              </div>
            </div>
          </motion.div>

          {/* Features Grid (Stats Component Style) */}
          <div className="mb-16 grid w-full grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="group flex items-center gap-6 rounded-full border border-white/10 bg-white/5 p-2 backdrop-blur-2xl transition-all duration-500 hover:bg-white/10 md:p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-lg backdrop-blur-[2px] transition-all duration-300 group-hover:border-white/30 group-hover:bg-white/10">
                  <div className="relative h-6 w-6 scale-100 transition-all duration-500 group-hover:scale-110">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      fill
                      sizes="24px"
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex flex-col text-left">
                  <h3 className="font-poppins mb-1 text-[14px] font-bold text-white md:mb-2 md:text-[22px]">
                    {feature.title}
                  </h3>
                  <p className="font-poppins text-[8px] text-white md:text-[12px]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mx-auto flex flex-col items-center gap-8"
          >
            <p className="font-poppins text-[12px] leading-[1.8] tracking-wide text-white md:text-[12px]">
              Technology should make life easier, not complicated. That’s the idea behind our IT Devoplment services at Dovetail Solutions. We focus on building systems that are simple to understand, easy to manage, and strong enough to support business growth. Whether it’s a website for your brand, a mobile app for your customers, or custom software for your internal operations, everything is designed with clarity and performance in mind.
            </p>
            <p className="font-poppins text-[12px] leading-[1.8] tracking-wide text-white md:text-[12px]">
              We take time to understand your workflow and challenges before starting any project. We also believe every business works differently, so a one-size solution never fits all. This helps us deliver solutions that truly fit your business. Our goal is to reduce manual work, improve efficiency, and help you run your business with better control and confidence in a digital environment.
            </p>
          </motion.div>
        </div>

        {/* Decorative Blur Spheres */}
        <div className="pointer-events-none absolute top-[8%] left-[-5%] z-0 aspect-square w-[40vw] max-w-[500px] rounded-full bg-[#367FC1] opacity-[0.35] mix-blend-hard-light blur-[120px]" />
        <div className="pointer-events-none absolute bottom-[5%] left-[20%] z-0 aspect-square w-[50vw] max-w-[700px] rounded-full bg-[#367FC1] opacity-[0.25] mix-blend-hard-light blur-[160px]" />
      </section>

      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

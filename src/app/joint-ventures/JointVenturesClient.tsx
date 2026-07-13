"use client";
import React from 'react';
import JointVentureSection from '../../components/Joint-ventures/JointVentureSection';
import JointVentureTrustSection from '../../components/Joint-ventures/JointVentureTrustSection';
import { motion, Variants } from "framer-motion";
import HeroImage from "../../assets/joint-ventures/hero.webp";
import ArenaLogo from "../../assets/joint-ventures/arena.webp";
import Image from "next/image";
import JointVentureDescrySection from '@/components/Joint-ventures/JointVentureDescrySection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';

export default function JointVenturesClient() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <main className="flex flex-col w-full">
      <section className="relative flex h-[644px] w-full flex-col overflow-hidden">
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
        <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-end px-6 pb-16 sm:px-12 sm:pb-24 md:px-10 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-end gap-10 md:flex-row md:justify-between md:items-end"
          >
            {/* Paragraph Content */}
            <motion.div
              variants={itemVariants}
              className="max-w-2xl md:max-w-4xl"
            >
              <p className="font-lexend text-[12px] leading-relaxed font-medium tracking-wide text-white md:text-[14px]">
                At Arena Info Solutions, we provide quality education that helps students build practical skills and real knowledge needed in today’s competitive job market. Our programs cover multiple industries, giving students hands-on training and real project experience. We focus on improving thinking, creativity, and problem-solving skills so students are ready not just for jobs, but for long-term career growth and future stability. By choosing Arena Info Solutions, students and professionals become part of a learning environment that supports growth, confidence, and professional success.
              </p>
            </motion.div>

            {/* Logo on the right */}
            <motion.a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className="shrink-0 cursor-pointer"
            >
              <div className="relative h-24 w-48 md:h-[186px] md:w-[311px]">
                <Image
                  src={ArenaLogo}
                  alt="Arena info solutions"
                  fill
                  sizes="(max-width: 768px) 192px, 311px"
                  className="object-contain"
                />
              </div>
            </motion.a>
          </motion.div>
        </div>

        {/* Dynamic Lighting Highlights */}
        <div className="absolute top-0 left-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_15%_15%,rgba(33, 58, 149,0.25),transparent_50%)]" />
        <div className="absolute top-0 right-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_85%_20%,rgba(8,145,178,0.2),transparent_40%)]" />
      </section>

      <JointVentureSection />
      <JointVentureTrustSection />
      <JointVentureDescrySection />
      <FAQSection />
      <Footer />
    </main>
  );
}

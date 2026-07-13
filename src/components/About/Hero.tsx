"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import CTAButton from "../ui/CTAButton";

export default function Hero() {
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

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden">
      {/* Hero Background & Overlays */}
      <div className="absolute inset-0 -z-20 bg-slate-950">
        <Image
          src="/assets/about-hero.webp"
          alt="Hero Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Hero Content */}
      <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-center px-6 pt-[150px] pb-6 sm:justify-end sm:px-12 sm:pb-12 md:px-16 md:pt-0 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-poppins mb-4 text-3xl leading-[1.3] font-bold tracking-[0.08em] text-white sm:text-4xl md:text-4xl lg:text-[50px]"
          >
            Complete Tally, IT & <br className="hidden sm:block" />
            Digital Marketing Solutions
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            variants={itemVariants}
            className="font-lexend mb-6 max-w-5xl text-[10px] leading-relaxed font-medium tracking-wide text-white sm:text-[12px] lg:text-[12px]"
          >
            We bring everything your business needs under one roof like Tally services, IT development, and digital marketing. Our focus is to simplify your daily operations, improve efficiency, and support steady growth. With the right tools and clear guidance, we help you manage work better and move forward with confidence.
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
  );
}

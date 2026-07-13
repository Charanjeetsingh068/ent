"use client";
import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import ThirdBG from "../../assets/joint-ventures/3rd.webp";
import DescryLogo from "../../assets/joint-ventures/logo.webp";

export default function JointVentureTrustSection() {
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
    <section className="relative flex h-[899px] min-h-[500px] w-full flex-col">
      {/* Background & Blue Tints */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={ThirdBG}
          alt="Descry Foundation Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Content Container */}
      <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-end px-6 pb-16 sm:px-12 sm:pb-24 md:px-10 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-end gap-10 md:flex-row md:items-end md:justify-between"
        >
          {/* Paragraph Content */}
          <motion.div
            variants={itemVariants}
            className="max-w-2xl md:max-w-4xl"
          >
            <p className="font-lexend text-[12px] leading-relaxed font-medium tracking-wide text-white md:text-[14px]">
              Descry Foundation is a trust supported by Dovetail Solutions and
              its parent company, Arena Info Solutions, based in Solan. We have
              played an important role in supporting India’s skill development
              mission through various government projects. In collaboration with
              Skill India, we have reached different communities and helped
              individuals learn vocational skills that support better employment
              opportunities and stable livelihoods.
            </p>
          </motion.div>

          {/* Descry Logo */}
          <motion.div variants={itemVariants} className="shrink-0">
            <div className="relative h-32 w-48 md:h-[231px] md:w-[261px]">
              <Image
                src={DescryLogo}
                alt="DESCRY Foundation Logo"
                fill
                sizes="(max-width: 768px) 192px, 261px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Side Lighting to match brand theme */}
      <div className="pointer-events-none absolute top-[72%] left-[5%] z-1 h-[160px] w-[160px] rounded-full bg-[#367FC1] blur-[50px] sm:left-[4%] sm:h-[220px] sm:w-[220px] sm:blur-[65px] md:left-[2%] md:h-[280px] md:w-[280px] md:blur-[80px] lg:left-[1%] lg:h-[350px] lg:w-[350px] lg:blur-[90px]" />
    </section>
  );
}

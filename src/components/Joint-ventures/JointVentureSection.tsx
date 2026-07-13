"use client";
import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import DoImage from "../../assets/joint-ventures/do.webp";

export default function JointVentureSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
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

  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-12 sm:py-16">
      <div className="relative mx-auto max-w-[1549px] px-6 sm:px-12 md:px-16 lg:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-12"
        >
          {/* Header Content */}
          <div className="max-w-full">
            <motion.h2
              variants={itemVariants}
              className="font-poppins mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[44px]"
            >
              What we do ?
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="font-lexend text-[12px] leading-[1.8] font-normal tracking-wide text-white md:text-[14px]"
            >
              At Arena Info Solutions, we focus on delivering practical and
              skill-based education that matches current industry needs. Our
              training programs are designed across different sectors, helping
              students and professionals to learn through real work experience
              and hands-on practice. We aim to build confidence by improving
              critical thinking, creativity, and problem-solving abilities. Our
              approach ensures students are not only prepared for jobs but are
              also ready to grow in their careers with the right skills, proper
              guidance, and a clear understanding of real-world work
              environments.
            </motion.p>
          </div>

          {/* Central Graphic */}
          <motion.div
            variants={itemVariants}
            className="relative flex w-full justify-center"
          >
            <div className="relative z-2 aspect-16/8 w-full max-w-[1549px]">
              <Image
                src={DoImage}
                alt="Tailored Training, Vocational Skills, and Development"
                fill
                sizes="(max-width: 1549px) 100vw, 1549px"
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Small Top Glow */}
      <div className="pointer-events-none absolute top-[5%] left-[25%] h-[80px] w-[80px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[110px] sm:w-[110px] sm:blur-[45px] md:h-[130px] md:w-[130px] md:blur-[55px] lg:h-[150px] lg:w-[150px] lg:blur-[70px]" />

      {/* Top Right Glow */}
      <div className="pointer-events-none absolute top-[18%] left-[65%] h-[140px] w-[140px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:left-[70%] sm:h-[200px] sm:w-[200px] sm:blur-[50px] md:left-[78%] md:h-[250px] md:w-[250px] md:blur-[60px] lg:left-[85%] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />

      {/* Middle Row — Left */}
      <div className="pointer-events-none absolute top-[42%] left-[20%] h-[160px] w-[160px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[230px] sm:w-[230px] sm:blur-[55px] md:h-[300px] md:w-[300px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Middle Row — Center */}
      <div className="pointer-events-none absolute top-[42%] left-[50%] h-[160px] w-[160px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[230px] sm:w-[230px] sm:blur-[55px] md:h-[300px] md:w-[300px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Middle Row — Right */}
      <div className="pointer-events-none absolute top-[42%] left-[78%] h-[160px] w-[160px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[230px] sm:w-[230px] sm:blur-[55px] md:h-[300px] md:w-[300px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Bottom Cyan Row — Left */}
      <div className="pointer-events-none absolute top-[58%] left-[30%] h-[140px] w-[140px] -translate-x-1/2 rounded-full bg-[#9bffff] blur-[50px] sm:h-[190px] sm:w-[190px] sm:blur-[50px] md:h-[240px] md:w-[240px] md:blur-[60px] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />

      {/* Bottom Cyan Row — Center */}
      <div className="pointer-events-none absolute top-[63%] left-[50%] h-[140px] w-[140px] -translate-x-1/2 rounded-full bg-[#9bffff] blur-[50px] sm:h-[190px] sm:w-[190px] sm:blur-[50px] md:h-[240px] md:w-[240px] md:blur-[60px] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />

      {/* Bottom Cyan Row — Right */}
      <div className="pointer-events-none absolute top-[63%] left-[70%] h-[140px] w-[140px] -translate-x-1/2 rounded-full bg-[#9bffff] blur-[50px] sm:h-[190px] sm:w-[190px] sm:blur-[50px] md:h-[240px] md:w-[240px] md:blur-[60px] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />
    </section>
  );
}

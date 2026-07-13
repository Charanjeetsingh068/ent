"use client";
import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import DescryImage from "../../assets/joint-ventures/descry.webp";

export default function JointVentureDescrySection() {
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
    <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#000000_50%,#367FC1_100%)] py-12 sm:py-16">
      <div className="relative z-10 mx-auto max-w-[1549px] px-6 sm:px-12 md:px-16 lg:px-12">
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
              At the Himachal Pradesh Building and Other Construction Workers
              Welfare Board, we provide vocational training programs focused on
              improving skills and creating better opportunities for
              construction workers. Our courses cover fields like Information
              Technology, Healthcare, Hospitality, and Construction. We follow a
              practical learning approach that also builds soft skills like
              communication and confidence, helping individuals adapt easily to
              real work environments.
              <br />
              With the support of Arena Info Solutions and Dovetail Solutions,
              we run structured training programs based on different needs. Our
              goal is simple to help individuals improve their skills, increase
              job opportunities, and support both employment and self-growth,
              while building confidence for long-term career stability.
            </motion.p>
          </div>

          {/* Central Butterfly Graphic */}
          <motion.div
            variants={itemVariants}
            className="relative flex w-full justify-center"
          >
            <div className="relative aspect-16/10 w-full max-w-[1549px]">
              <Image
                src={DescryImage}
                alt="Descry Foundation Approach"
                fill
                sizes="(max-width: 1549px) 100vw, 1549px"
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Center Main Glow */}
      <div className="pointer-events-none absolute top-[65%] left-[50%] h-[180px] w-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:h-[330px] md:w-[330px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Left Small */}
      <div className="pointer-events-none absolute top-[40%] left-[22%] h-[90px] w-[90px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[130px] sm:w-[130px] sm:blur-[45px] md:h-[170px] md:w-[170px] md:blur-[55px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />

      {/* Right Small */}
      <div className="pointer-events-none absolute top-[40%] left-[78%] h-[90px] w-[90px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[130px] sm:w-[130px] sm:blur-[45px] md:h-[170px] md:w-[170px] md:blur-[55px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />

      {/* Bottom Right */}
      <div className="pointer-events-none absolute top-[60%] left-[85%] h-[90px] w-[90px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[130px] sm:w-[130px] sm:blur-[45px] md:h-[170px] md:w-[170px] md:blur-[55px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />

      {/* Bottom Left */}
      <div className="pointer-events-none absolute top-[60%] left-[15%] h-[90px] w-[90px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[130px] sm:w-[130px] sm:blur-[45px] md:h-[170px] md:w-[170px] md:blur-[55px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />
    </section>
  );
}

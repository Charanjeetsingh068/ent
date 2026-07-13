"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// Import Assets
import MainImage from "../../assets/about/team1.webp";
import Team2 from "../../assets/about/team2.webp";
import Team3 from "../../assets/about/team3.webp";
import Team4 from "../../assets/about/team4.webp";
import Mission from "../../assets/about/mission2.webp";

const stats = [
    { value: "25000+", label: "Projects Completed", icon: "/assets/home/svg/6.svg" },
    { value: "12000+", label: "Happy Clients", icon: "/assets/home/svg/7.svg" },
    { value: "10+", label: "Years of Expertise", icon: "/assets/home/svg/8.svg" },
    { value: "98%", label: "Client Satisfaction Rate", icon: "/assets/home/svg/9.svg" },
];

export default function Aboutinner() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const sliderImages = [MainImage, Team2, Team3, Team4];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % sliderImages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [sliderImages.length]);

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
        },
    };

    const stagger = {
        visible: {
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    return (
      <section className="relative flex w-full flex-col bg-[linear-gradient(180deg,#010101_0%,#367FC1_30%,#010101_70%,#010101_100%)] py-10 lg:py-10">
        <div className="relative z-10 mx-auto w-full max-w-[1549px] px-6 md:px-16 lg:px-4">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-20 flex flex-col items-center text-center"
          >
            <div className="mb-6 inline-block rounded-full border border-white/20 bg-white/5 p-[10px] backdrop-blur-[10px]">
              <span className="font-poppins text-[12px] font-normal text-white">
                Discover our Story
              </span>
            </div>
            <h2 className="font-poppins mb-8 text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-[48px]">
              Welcome to Dovetail Solutions
            </h2>
            <p className="font-lexend max-w-4xl text-[14px] leading-relaxed tracking-wide text-white md:text-[14px]">
              Premium 5-Star Tally Certified Partner & Service Provider
            </p>
          </motion.div>

          <div className="flex w-full flex-col gap-6 pb-10 text-white md:pb-16">
            <p className="font-lexend text-left text-[13px] leading-[1.8] tracking-wide md:text-[14px]">
              At Dovetail Solutions, we understand the real problems businesses
              face daily. That is why we try to give simple and practical
              solutions that help businesses work better and grow fast. Whether
              it is Tally services for smooth accounting, IT development for
              better systems, or digital marketing to improve online presence,
              we make sure everything works properly, without any confusion
            </p>

            <p className="font-lexend text-left text-[13px] leading-[1.8] tracking-wide md:text-[14px]">
              Our way is very simple. First we listen, then we understand your
              actual problems, and after that we suggest solutions that really
              work in daily business life. No extra technical words, no false
              promises, just honest support and clear results. We keep
              everything clear, simple, and just focused on your business needs
              so you get better services.
            </p>

            <p className="font-lexend text-left text-[13px] leading-[1.8] tracking-wide md:text-[14px]">
              Over the past few years, we worked with many different businesses,
              and one thing we see same, every business needs right support at
              right time. That’s exactly what we aim to provide. With us, you
              not only get service, you get a team who really wants your
              business to grow.
            </p>
          </div>

          {/* Background Glow */}

          <div className="relative z-10 mx-auto max-w-full px-4">
            {/* CENTER IMAGE */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative mx-auto w-full max-w-full"
            >
              <div className="relative w-full drop-shadow-[0_0_60px_rgba(54, 127, 193,0.2)]">
                {/* Center Image (inside frame with p-1) */}
                <div className="rounded-[20px] bg-[linear-gradient(130deg,#367FC1_0%,#000000_100%)] p-1 md:rounded-[40px]">
                  <div className="relative z-10 h-[300px] w-full overflow-hidden rounded-[20px] md:h-[540px] md:rounded-[40px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={sliderImages[currentImageIndex]}
                          alt="About Dovetail"
                          fill
                          sizes="(max-width: 1549px) 100vw, 1549px"
                          className="object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* STATS (PILL DESIGN) - Optimized for 100% Width Grid */}
            <div className="relative z-20 mt-12 flex w-full flex-col flex-wrap justify-between gap-3 sm:flex-row lg:mt-24 lg:flex-nowrap xl:gap-5">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group flex flex-1 items-center rounded-full border border-white/20 bg-white/5 p-[8px] pr-4 shadow-[0_4px_24px_rgba(0,0,0,0.1),inset_0_0_12px_rgba(255,255,255,0.05)] backdrop-blur-xl transition-all duration-300 hover:bg-white/10 xl:p-[20px] xl:pr-6"
                >
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-white/30 bg-linear-to-br from-white/20 to-white/5 shadow-[0_4px_10px_rgba(0,0,0,0.1)] xl:h-[54px] xl:w-[54px]">
                    <div className="relative h-[20px] w-[20px] xl:h-[24px] xl:w-[24px]">
                      <Image
                        src={stat.icon}
                        alt={stat.label}
                        fill
                        sizes="24px"
                        className="object-contain drop-shadow-[0_2px_4px_rgba(255,255,255,0.6)]"
                      />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-1 flex-col items-center justify-center text-center">
                    <span className="font-poppins text-[18px] leading-tight font-bold text-white xl:text-[22px]">
                      {stat.value}
                    </span>
                    <span className="font-poppins mt-1.5 text-[10px] leading-none font-normal tracking-wide text-white/90 xl:text-[12px]">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* OUR MISSION SECTION */}
            <div className="mt-20 flex w-full max-w-[1522px] flex-col items-center rounded-[24px] border border-white/20 p-2 backdrop-blur-[1px] md:mt-32 md:rounded-[40px] lg:mt-48">
              <div className="my-4 grid grid-cols-1 gap-10 px-2 md:my-[40px] md:px-0 lg:grid-cols-[2fr_2fr] lg:gap-20">
                {/* Mission Header */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  className="flex flex-col items-center justify-center text-center"
                >
                  <div className="mb-4 inline-block items-center justify-center rounded-full border border-white/20 bg-white/5 px-2.5 py-1 backdrop-blur-[10px]">
                    <span className="font-poppins text-[12px] font-normal text-white">
                      Our Purpose
                    </span>
                  </div>
                  <h2 className="font-poppins text-4xl font-bold text-white md:text-5xl lg:text-[48px]">
                    Our Mission
                  </h2>
                </motion.div>

                {/* Mission Description */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  className="flex flex-col gap-6"
                >
                  <p className="font-lexend text-[12px] leading-[1.8] tracking-wide text-white/80 lg:text-[14px]">
                    Our mission is to make business work simple, smooth, and
                    little less stressful with the right mix of technology and
                    support. We help businesses manage accounting, fix systems,
                    and grow online without feeling too much pressure or
                    confusion.
                  </p>
                  <p className="font-lexend text-[12px] leading-[1.8] tracking-wide text-white/80 lg:text-[14px]">
                    We focus on giving practical Tally solutions, good IT
                    development, and result-based digital marketing services
                    that really make some difference. Our goal is not only to
                    deliver services, but also build long-term relationships
                    where businesses feel supported, understood, and more
                    confident in their growth journey.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative flex w-full justify-center rounded-[33px] border border-white/20 p-2 backdrop-blur-[1px]"
              >
                {/* Mission Graphic Native Image Display */}
                <Image
                  src={Mission}
                  alt="Our Mission Graphic"
                  className="w-full rounded-[25px] object-contain"
                  sizes="100vw"
                />
              </motion.div>
            </div>
          </div>

          {/* Decorative Blur Spheres (Matching Design) */}
          <div className="pointer-events-none absolute top-[0%] left-[20%] h-[150px] w-[150px] rounded-full bg-[#367FC1] blur-[70px]" />
          <div className="pointer-events-none absolute top-[15%] left-[60%] h-[150px] w-[150px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:left-[65%] sm:h-[200px] sm:w-[200px] sm:blur-[50px] md:left-[72%] md:h-[250px] md:w-[250px] md:blur-[60px] lg:left-[80%] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />
          <div className="pointer-events-none absolute top-[37%] left-[7%] hidden h-[350px] w-[350px] rounded-full bg-[#367FC1] blur-[70px] md:block" />
          <div className="pointer-events-none absolute top-[50%] left-[50%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:left-[60%] sm:h-[300px] sm:w-[300px] sm:blur-[60px] md:left-[65%] md:h-[400px] md:w-[400px] md:blur-[70px] lg:left-[70%] lg:h-[500px] lg:w-[500px]" />
          <div className="pointer-events-none absolute top-[60%] left-[5%] hidden h-[300px] w-[300px] rounded-full bg-[#367FC1] blur-[70px] md:block" />
          <div className="pointer-events-none absolute top-[75%] left-[50%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[55%] sm:h-[250px] sm:w-[250px] sm:blur-[55px] md:left-[60%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[65%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />
          <div className="pointer-events-none absolute top-[95%] right-[80%] hidden h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px] md:block" />
        </div>
      </section>
    );
}


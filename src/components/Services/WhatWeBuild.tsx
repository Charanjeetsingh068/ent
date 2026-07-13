"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

// Import Service Icons
import Service1 from "../../assets/services/service1.svg";
import Service2 from "../../assets/services/service2.svg";
import Service3 from "../../assets/services/service3.svg";
import Service4 from "../../assets/services/service4.svg";

const services = [
  {
    title: "Digital Marketing",
    description:
      "Growing online is not just about being present, it’s about being seen by the right people. Our digital marketing services focus on improving your visibility, bringing quality leads, and building a strong brand image. We work on SEO to improve your Google ranking, run targeted ads for quick results, and manage social media to keep your audience engaged. Every strategy is planned based on your business goals, so you get real growth, not just numbers. We believe in clear results, regular updates, and marketing that actually helps your business move forward with long-term consistency and measurable success.",
    tags: ["SEO", "Ads", "Branding"],
    icon: Service1,
    href: "/services/digital-marketing",
  },
  {
    title: "IT Services",
    description:
      "Your business needs systems that work smoothly without creating confusion. Our IT development services are designed to build strong, secure, and easy-to-use solutions for your daily operations. From website development to custom software, we create systems that perfectly match your business needs. We focus on performance, security, and long-term usability so your work stays well organized and efficient. Our team ensures everything runs properly, helping you manage tasks better and improve productivity without any technical stress or unnecessary complications.",
    tags: ["Infrastructure", "Software", "Support"],
    icon: Service2,
    href: "/services/it-services",
  },
  {
    title: "Tally Training",
    description:
      "Tally becomes powerful when you truly know how to use it properly. Our Tally training is designed to give you practical knowledge that you can easily use in real business situations. We don’t just teach theory, we focus on daily accounting tasks, GST, reports, and real-time entries. Whether you are a beginner or already working, our training helps you gain strong confidence in handling accounts independently. The sessions are simple, easy to follow, and clearly focused on making you job-ready with skills that businesses actually need.",
    tags: ["Accounting", "Training", "Support"],
    icon: Service3,
    href: "/services/tally-training",
  },
  {
    title: "Education",
    description:
      "We offer practical learning programs that focus on real skills, not just classroom knowledge. Our education services are designed for students and professionals who want to build a strong career in accounting, tally, and digital marketing. We provide hands-on training, real project exposure, and guidance that helps you understand how work actually happens in the industry. The focus is on making you confident, skilled, and ready for real opportunities, whether you want a job or plan to grow in your current role.",
    tags: ["Skill Development", "Software", "Support"],
    icon: Service4,
    href: "/services/education",
  },
];

const stats = [
  {
    value: "25000+",
    label: "Projects Completed",
    icon: "/assets/home/svg/6.svg",
  },
  { value: "12000+", label: "Happy Clients", icon: "/assets/home/svg/7.svg" },
  { value: "10+", label: "Years of Expertise", icon: "/assets/home/svg/8.svg" },
  {
    value: "98%",
    label: "Client Satisfaction Rate",
    icon: "/assets/home/svg/9.svg",
  },
];

export default function WhatWeBuild() {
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

  return (
    <section className="relative flex w-full flex-col bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8 lg:py-16">
      <div className="relative z-10 mx-auto w-full max-w-[1549px] px-6 sm:px-12 md:px-16 lg:px-12">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16 flex flex-col items-center text-center lg:mb-24"
        >
          <div className="mb-6 inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 backdrop-blur-[10px]">
            <span className="font-poppins text-[12px] font-normal text-white">
              Our Services
            </span>
          </div>
          <h2 className="font-poppins mb-8 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-[48px]">
            What We Help You Build
          </h2>
          <p className="font-lexend max-w-3xl text-[12px] leading-relaxed text-white md:text-[14px]">
            From Tally to digital marketing and IT, we provide everything you
            need in one place.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mb-24 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="relative flex w-full justify-center rounded-[9px] border border-white/20 bg-white/5 p-1 backdrop-blur-[5px]"
            >
              <div className="group relative flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-white/10 bg-white/60 p-4 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 md:p-8">
                {/* Inner Glow Hover */}
                <div className="absolute inset-0 bg-linear-to-br from-[#367FC1]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Icon Container */}
                <div className="relative z-10 mb-8 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>

                {/* Text Content */}
                <div className="relative z-10 flex-1">
                  <h3 className="font-poppins mb-4 text-2xl font-bold text-black group-hover:text-white md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="font-poppins mb-8 text-[12px] leading-relaxed text-black group-hover:text-white md:text-[12px]">
                    {service.description}
                  </p>
                </div>

                {/* Tags & Link */}
                <div className="relative z-10 mt-auto items-center justify-between">
                  <div className="flex gap-2">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-poppins mb-2 text-[11px] text-[#464646] group-hover:text-white/60"
                      >
                        {tag}
                        {tIdx !== service.tags.length - 1 && " · "}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={service.href}
                    className="font-poppins flex items-center gap-2 text-[14px] font-medium text-[#213A95] transition-colors group-hover:text-white"
                  >
                    Explore
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* STATS SECTION (Copied from Aboutinner.tsx logic) */}
        <div className="relative z-20 flex w-full flex-col flex-wrap justify-between gap-3 sm:flex-row lg:flex-nowrap xl:gap-5">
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
      </div>

      {/* Glow 1 — Small Top */}
      <div className="pointer-events-none absolute top-[3%] left-[25%] h-[90px] w-[90px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[120px] sm:w-[120px] sm:blur-[45px] md:h-[140px] md:w-[140px] md:blur-[55px] lg:h-[150px] lg:w-[150px] lg:blur-[70px]" />

      {/* Glow 2 — Top Right Large */}
      <div className="pointer-events-none absolute top-[12%] left-[65%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[70%] sm:h-[250px] sm:w-[250px] sm:blur-[55px] md:left-[73%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[75%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Glow 3 — Left Middle Large */}
      <div className="pointer-events-none absolute top-[28%] left-[20%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[250px] sm:w-[250px] sm:blur-[55px] md:h-[320px] md:w-[320px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Glow 4 — Bottom Left Gradient */}
      <div className="pointer-events-none absolute top-[75%] left-[8%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#4373B9_0%,#416BAA_100%)] blur-[50px] sm:h-[260px] sm:w-[260px] sm:blur-[60px] md:h-[320px] md:w-[320px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />
    </section>
  );
}

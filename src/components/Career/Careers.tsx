"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// SVG Icons from assets
import LocationIcon from "../../assets/career/svg1.svg";
import SalaryIcon from "../../assets/career/svg2.svg";
import ExpIcon from "../../assets/career/svg3.svg";
import CheckIcon from "../../assets/career/svg4.svg";
import ArrowIcon from "../../assets/career/svg5.svg";
import { jobRoles as fallbackJobs } from "@/constants/jobs";
import { Loader2 } from "lucide-react";

const categories = [
  "All Categories",
  "IT",
  "Digital Marketing",
  "Education",
  "Sales",
  "Tally",
];

export default function Careers() {
  const [activeTab, setActiveTab] = useState("All Categories");
  const [currentPage, setCurrentPage] = useState(1);
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    setJobs(fallbackJobs);
    setLoading(false);
  }, []);

  const filteredJobs = jobs.filter(job => 
    activeTab === "All Categories" || job.category === activeTab
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="relative w-full bg-[linear-gradient(180deg,#000000_0%,#367FC1_30%,#367FC1_70%,#ffffff_100%)] py-6">

      <div className="mx-auto max-w-[1521px] px-6 sm:px-12 md:px-16 lg:px-12">
        {/* Header Section */}
        <div className="mb-16 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8 rounded-full border border-white/20 bg-white/5 px-6 py-1.5 backdrop-blur-xl"
          >
            <span className="font-poppins text-xs font-semibold tracking-widest text-white uppercase">
              Open Roles
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-poppins mb-8 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[60px]"
          >
            Explore Exciting Career Opportunities
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-lexend max-w-3xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg"
          >
            Find your dream role and take the next step toward a rewarding and
            impactful career.
          </motion.p>
        </div>

        {/* Categories Tab System */}
        <div className="mb-8 flex justify-center">
          <div className="flex flex-wrap justify-center gap-2 rounded-[32px] md:rounded-full border border-white/20 bg-white/5 p-2 md:p-1 backdrop-blur-[2px] md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`font-poppins cursor-pointer rounded-full border px-4 py-2 text-[13px] backdrop-blur-md transition-all duration-300 ${
                  activeTab === cat
                    ? "border-white/30 bg-[#0F3F63]/70 font-semibold text-white shadow-[0_0_20px_rgba(54, 127, 193,0.3)]"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Career Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-white" size={48} />
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
          >
            {filteredJobs.map((job) => (
            <motion.div
              key={job.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="z-10 rounded-[6px] border border-white/20 bg-white/5 p-1 backdrop-blur-[2px] md:p-2"
            >
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[6px] bg-[linear-gradient(180deg,#367FC1_0%,#ffffff_100%)] p-2 backdrop-blur-xl transition-all duration-500">
                {/* Card Header */}
                <h3 className="font-poppins mb-4 pt-4 text-[22px] font-bold text-black">
                  {job.title}
                </h3>

                {/* Job Info Stats */}
                <div className="mb-6 flex flex-wrap items-center gap-y-3 gap-x-4 md:gap-6 text-black">
                  <div className="flex items-center gap-2">
                    <div className="relative flex h-5 w-5 items-center justify-center">
                      <Image
                        src={LocationIcon}
                        alt="Location"
                        fill
                        sizes="20px"
                        className="object-contain"
                      />
                    </div>
                    <span className="font-poppins text-[12px] font-medium">
                      {job.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative flex h-6 w-6 items-center justify-center">
                      <Image
                        src={SalaryIcon}
                        alt="Salary"
                        fill
                        sizes="24px"
                        className="object-contain"
                      />
                    </div>
                    <span className="font-poppins text-[12px] font-medium">
                      {job.salary}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative flex h-6 w-6 items-center justify-center">
                      <Image
                        src={ExpIcon}
                        alt="Experience"
                        fill
                        sizes="24px"
                        className="object-contain"
                      />
                    </div>
                    <span className="font-poppins text-[12px] font-medium">
                      {job.experience}
                    </span>
                  </div>
                </div>

                {/* Skills/Details List - 3 Column Grid */}
                <div className="mb-6 grid flex-1 grid-cols-1 gap-x-2 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
                  {job.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                        <Image
                          src={CheckIcon}
                          alt="Check"
                          fill
                          sizes="20px"
                          className="object-contain"
                        />
                      </div>
                      <span className="font-poppins text-[12px] leading-tight font-medium text-black/80">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Card Footer Action - Pill Button */}
                <div className="pt-2">
                  <Link
                    href={`/careers/details?id=${job.id}`}
                    className="group/btn flex w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/5 px-2 py-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md transition-all duration-300"
                  >
                    <span className="font-lexend px-2 text-[15px] font-medium text-black">
                      About Vacancy
                    </span>
                    <div className="relative flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-1">
                      <Image
                        src={ArrowIcon}
                        alt="Apply"
                        fill
                        sizes="32px"
                        className="object-contain"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination UI - Hidden for now */}
        {/* <div className="mb-20 flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#4373B9] text-[#4373B9] transition-all duration-300 hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] hover:text-white"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div className="flex items-center gap-3">
            {[1, 2].map((num) => (
              <motion.button
                key={num}
                onClick={() => setCurrentPage(num)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`font-poppins h-12 w-12 rounded-full text-sm font-bold transition-all duration-300 ${
                  currentPage === num
                    ? "border border-[#4373B9] bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] text-white shadow-[0_0_15px_rgba(54, 127, 193,0.3)]"
                    : "border border-[#4373B9] text-[#4373B9] hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] hover:text-white"
                }`}
              >
                {num}
              </motion.button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#4373B9] text-[#4373B9] transition-all duration-300 hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] hover:text-white"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div> */}
      </div>

      {/* Right Bottom Glow */}
      <div className="pointer-events-none absolute top-[78%] left-[55%] z-1 h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[60%] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[63%] md:h-[330px] md:w-[330px] md:blur-[65px] lg:left-[70%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Left Large Glow */}
      <div className="pointer-events-none absolute top-[78%] left-[8%] z-1 h-[200px] w-[200px] rounded-full bg-[#367FC1] blur-[50px] sm:left-[6%] sm:h-[300px] sm:w-[300px] sm:blur-[60px] md:left-[4%] md:h-[400px] md:w-[400px] md:blur-[65px] lg:left-[2%] lg:h-[500px] lg:w-[500px] lg:blur-[70px]" />
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { 
  Award, 
  Briefcase, 
  UserCheck, 
  Users, 
  Megaphone, 
  Code, 
  Layout, 
  Sparkles, 
  ArrowRight, 
  Rocket, 
  Globe, 
  Trophy, 
  Percent,
  Layers
} from "lucide-react";

// Assets
import TeamPhoto from "@/assets/about/team4.webp";

// SVG Grid & Dot pattern component to give that Stripe/Linear feel
const GridDecoration = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
    {/* Grid lines */}
    <svg className="absolute inset-0 h-full w-full stroke-slate-200/50 [mask-image:radial-gradient(100%_100%_at_top_left,white,transparent)]" aria-hidden="true">
      <defs>
        <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse" x="-1" y="-1">
          <path d="M.5 40V.5H40" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
    </svg>
    
    {/* Concentric Circles */}
    <div className="absolute top-1/4 left-0 h-[400px] w-[400px] border border-blue-100/30 rounded-full [mask-image:radial-gradient(100%_100%_at_top_left,white,transparent)] pointer-events-none" />
    <div className="absolute top-1/4 left-0 h-[600px] w-[600px] border border-blue-100/20 rounded-full [mask-image:radial-gradient(100%_100%_at_top_left,white,transparent)] pointer-events-none" />
  </div>
);

export default function About() {
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom ultra-smooth cubic-bezier
      },
    },
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const floatingAnimation = (delay: number) => ({
    animate: {
      y: [0, -6, 0],
    },
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay,
    },
  });

  return (
    <section className="relative flex w-full flex-col bg-white py-[120px] overflow-hidden">
      {/* Background decoration: Very subtle soft blue blurred blobs (8% opacity) and grid lines */}
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] z-0 h-[600px] w-[600px] rounded-full bg-[#EAF4FF] opacity-[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-[-10%] z-0 h-[700px] w-[700px] rounded-full bg-[#EAF4FF] opacity-[0.08] blur-[150px]" />
      <GridDecoration />

      <div className="relative z-10 mx-auto w-full max-w-[1521px] px-6 sm:px-12 md:px-16 lg:px-12">
        {/* Main Content Row: Responsive 2 Columns */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-stretch">
          
          {/* Left Column: Premium Enterprise Composition */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative order-2 lg:order-1 flex justify-start py-10 w-full h-full lg:py-0"
          >
            {/* Outer Wrapper: 10px solid gradient background border, height stretches to match content height */}
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full p-[10px] bg-[linear-gradient(135deg,#213A95_0%,#367FC1_100%)] rounded-[32px] overflow-visible shadow-[0_20px_60px_rgba(33,58,149,0.08)] max-w-[480px] lg:max-w-none mx-auto lg:mx-0">
              {/* Inner Wrapper: White background with padding to create the white space */}
              <div className="w-full h-full bg-white p-[10px] rounded-[22px] overflow-hidden flex flex-col justify-stretch items-stretch">
                {/* Image container */}
                <div className="relative w-full h-full flex-1 rounded-[16px] overflow-hidden bg-slate-50">
                  <Image
                    src={TeamPhoto}
                    alt="EntecMedia Team Strategy Session"
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/5 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* FLOATING GLASS CARDS */}
              
              {/* Card 1: 10+ Years Experience (Top-Left) */}
              <motion.div 
                {...floatingAnimation(0)}
                className="absolute top-[8%] left-2 sm:left-4 md:left-[-12px] lg:left-[-16px] z-20 flex items-center gap-3 rounded-[24px] border border-[#E7EEF7] bg-white/95 p-4 pr-5 shadow-[0_15px_35px_rgba(33,58,149,0.06)] backdrop-blur-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95]">
                  <Award size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-poppins text-lg font-bold leading-none text-[#111827]">10+</span>
                  <span className="font-poppins text-[11px] font-medium text-[#6B7280]">Years Experience</span>
                </div>
              </motion.div>

              {/* Card 2: 250+ Projects Delivered (Middle-Left) */}
              <motion.div 
                {...floatingAnimation(1.5)}
                className="absolute top-[38%] left-2 sm:left-4 md:left-[-20px] lg:left-[-24px] z-20 flex items-center gap-3 rounded-[24px] border border-[#E7EEF7] bg-white/95 p-4 pr-5 shadow-[0_15px_35px_rgba(33,58,149,0.06)] backdrop-blur-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95]">
                  <Briefcase size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-poppins text-lg font-bold leading-none text-[#111827]">250+</span>
                  <span className="font-poppins text-[11px] font-medium text-[#6B7280]">Projects Delivered</span>
                </div>
              </motion.div>

              {/* Card 3: 98% Client Satisfaction (Bottom-Left) */}
              <motion.div 
                {...floatingAnimation(0.8)}
                className="absolute top-[68%] left-2 sm:left-4 md:left-[-12px] lg:left-[-16px] z-20 flex items-center gap-3 rounded-[24px] border border-[#E7EEF7] bg-white/95 p-4 pr-5 shadow-[0_15px_35px_rgba(33,58,149,0.06)] backdrop-blur-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95]">
                  <UserCheck size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-poppins text-lg font-bold leading-none text-[#111827]">98%</span>
                  <span className="font-poppins text-[11px] font-medium text-[#6B7280]">Client Satisfaction</span>
                </div>
              </motion.div>

              {/* Card 4: A Team of 50+ Experts (Bottom-Right Overlap) */}
              <motion.div 
                {...floatingAnimation(2.2)}
                className="absolute bottom-[6%] right-2 sm:right-4 md:right-[-12px] lg:right-[-16px] z-20 flex items-center gap-3.5 rounded-[24px] border border-[#E7EEF7] bg-white/95 p-4 pr-6 shadow-[0_15px_35px_rgba(33,58,149,0.06)] backdrop-blur-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#213A95] text-white">
                  <Users size={22} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-poppins text-[10px] font-semibold text-[#6B7280] uppercase tracking-wide">A Team of</span>
                  <span className="font-poppins text-md font-bold text-[#111827]">50+ Experts</span>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* Right Column: Copy & Highlights Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col order-1 lg:order-2 text-left"
          >
            {/* Top Label Badge */}
            <motion.div variants={fadeInUp} className="mb-6 flex">
              <span className="font-poppins text-[11px] font-bold tracking-widest text-[#213A95] bg-[#EAF4FF] border border-[#E7EEF7] px-4.5 py-1.5 rounded-full shadow-[0_4px_12px_rgba(33,58,149,0.04)]">
                ABOUT ENTECMEDIA
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2 
              variants={fadeInUp}
              className="font-poppins text-[32px] sm:text-[42px] lg:text-[56px] font-bold tracking-tight text-[#111827] leading-[1.1] mb-6"
            >
              Driving Digital Growth<br />
              <span className="text-[#213A95]">With Innovation & Tech</span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              variants={fadeInUp}
              className="font-lexend text-[16px] sm:text-[18px] text-[#6B7280] leading-[32px] max-w-[600px] mb-10"
            >
              At EntecMedia, we build secure, high-performance digital products that streamline operations and accelerate growth. We bridge technology and strategy to deliver results that elevate brands in the digital age.
            </motion.p>

            {/* 2x2 Services Highlight Grid */}
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10"
            >
              {/* Highlight Card 1: Digital Marketing */}
              <motion.div 
                variants={fadeInUp}
                className="group flex flex-col gap-4 rounded-[24px] border border-[#E7EEF7] bg-white p-6 shadow-[0_10px_30px_rgba(33,58,149,0.03)] hover:shadow-[0_20px_45px_rgba(33,58,149,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] transition-colors group-hover:bg-[#213A95] group-hover:text-white">
                  <Megaphone size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-poppins text-[17px] font-bold text-[#111827] mb-1">Digital Marketing</h4>
                  <p className="font-poppins text-[12.5px] leading-relaxed text-[#6B7280]">
                    Data-driven strategies that bring you more traffic, leads & sales.
                  </p>
                </div>
              </motion.div>

              {/* Highlight Card 2: Web Development */}
              <motion.div 
                variants={fadeInUp}
                className="group flex flex-col gap-4 rounded-[24px] border border-[#E7EEF7] bg-white p-6 shadow-[0_10px_30px_rgba(33,58,149,0.03)] hover:shadow-[0_20px_45px_rgba(33,58,149,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] transition-colors group-hover:bg-[#213A95] group-hover:text-white">
                  <Code size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-poppins text-[17px] font-bold text-[#111827] mb-1">Web Development</h4>
                  <p className="font-poppins text-[12.5px] leading-relaxed text-[#6B7280]">
                    High-performing websites and web applications built for scale.
                  </p>
                </div>
              </motion.div>

              {/* Highlight Card 3: UI/UX Design */}
              <motion.div 
                variants={fadeInUp}
                className="group flex flex-col gap-4 rounded-[24px] border border-[#E7EEF7] bg-white p-6 shadow-[0_10px_30px_rgba(33,58,149,0.03)] hover:shadow-[0_20px_45px_rgba(33,58,149,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] transition-colors group-hover:bg-[#213A95] group-hover:text-white">
                  <Layout size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-poppins text-[17px] font-bold text-[#111827] mb-1">UI/UX Design</h4>
                  <p className="font-poppins text-[12.5px] leading-relaxed text-[#6B7280]">
                    Creative designs that build strong and memorable brands.
                  </p>
                </div>
              </motion.div>

              {/* Highlight Card 4: AI Solutions */}
              <motion.div 
                variants={fadeInUp}
                className="group flex flex-col gap-4 rounded-[24px] border border-[#E7EEF7] bg-white p-6 shadow-[0_10px_30px_rgba(33,58,149,0.03)] hover:shadow-[0_20px_45px_rgba(33,58,149,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] transition-colors group-hover:bg-[#213A95] group-hover:text-white">
                  <Sparkles size={20} className="stroke-[2px]" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-poppins text-[17px] font-bold text-[#111827] mb-1">AI Solutions</h4>
                  <p className="font-poppins text-[12.5px] leading-relaxed text-[#6B7280]">
                    Smart automation and machine learning solutions to scale growth.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={fadeInUp} className="flex">
              <Link 
                href="/contact-us"
                className="inline-flex h-[56px] px-8 rounded-full bg-[#213A95] hover:bg-[#367FC1] text-white font-poppins text-sm font-semibold items-center justify-center gap-2.5 transition-all duration-300 shadow-[0_10px_25px_rgba(33,58,149,0.15)] hover:shadow-[0_15px_30px_rgba(54,127,193,0.2)] group"
              >
                <span>Discover Our Journey</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </motion.div>
          </motion.div>

        </div>

        {/* BOTTOM STATS CARD SECTION */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUp}
          className="mt-12 lg:mt-16 relative z-20 w-full rounded-[28px] border border-[#E7EEF7] bg-white p-8 md:p-10 shadow-[0_20px_60px_rgba(33,58,149,0.06)]"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10 divide-y md:divide-y-0 lg:divide-x divide-slate-100">
            
            {/* Stat Column 1: Happy Clients */}
            <div className="flex flex-col items-center text-center pt-6 md:pt-0 lg:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] mb-4.5">
                <Rocket size={20} className="stroke-[2px]" />
              </div>
              <span className="font-poppins text-3xl font-extrabold text-[#111827] mb-1">120+</span>
              <span className="font-poppins text-[12px] font-semibold text-[#6B7280]">Happy Clients</span>
            </div>

            {/* Stat Column 2: Projects */}
            <div className="flex flex-col items-center text-center pt-6 md:pt-0 lg:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] mb-4.5">
                <Layers size={20} className="stroke-[2px]" />
              </div>
              <span className="font-poppins text-3xl font-extrabold text-[#111827] mb-1">300+</span>
              <span className="font-poppins text-[12px] font-semibold text-[#6B7280]">Projects</span>
            </div>

            {/* Stat Column 3: Countries */}
            <div className="flex flex-col items-center text-center pt-6 md:pt-0 lg:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] mb-4.5">
                <Globe size={20} className="stroke-[2px]" />
              </div>
              <span className="font-poppins text-3xl font-extrabold text-[#111827] mb-1">15+</span>
              <span className="font-poppins text-[12px] font-semibold text-[#6B7280]">Countries</span>
            </div>

            {/* Stat Column 4: Awards */}
            <div className="flex flex-col items-center text-center pt-6 md:pt-0 lg:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] mb-4.5">
                <Trophy size={20} className="stroke-[2px]" />
              </div>
              <span className="font-poppins text-3xl font-extrabold text-[#111827] mb-1">20+</span>
              <span className="font-poppins text-[12px] font-semibold text-[#6B7280]">Awards</span>
            </div>

            {/* Stat Column 5: Client Retention */}
            <div className="flex flex-col items-center text-center pt-6 md:pt-0 lg:px-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4FF] text-[#213A95] mb-4.5">
                <Percent size={20} className="stroke-[2px]" />
              </div>
              <span className="font-poppins text-3xl font-extrabold text-[#111827] mb-1">99%</span>
              <span className="font-poppins text-[12px] font-semibold text-[#6B7280]">Client Retention</span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

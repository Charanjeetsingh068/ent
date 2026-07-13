"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

// Assets
import backgroundSrc from "@/assets/home/services.jpg";
import service1Src from "@/assets/home/service1.png";
import service2Src from "@/assets/home/service2.png";
import vectorIcon from "@/assets/home/svg/Vector.svg";
import vector1Icon from "@/assets/home/svg/Vector1.svg";
import vector2Icon from "@/assets/home/svg/Vector2.svg";

const services = [
  {
    id: 1,
    title: "Digital Marketing",
    description: "People collaborating around laptop, analytics on paper, growth discussions Tone: energetic but controlled",
    tags: "SEO · Ads · Branding",
    image: service1Src, // Using provided images
    icon: vector2Icon,
  },
  {
    id: 2,
    title: "IT Services",
    description: "People working with secure systems, focused problem-solving, modern infrastructure",
    tags: "Infrastructure · Software · Support",
    image: service1Src,
    icon: vectorIcon,
  },
  {
    id: 3,
    title: "Tally Training",
    description: "Professionals learning accounting systems, financial accuracy, and compliance practices",
    tags: "Infrastructure · Software · Support",
    image: service2Src,
    icon: vector1Icon,
  },
  {
    id: 4,
    title: "Business Analytics",
    description: "Empowering businesses with data-driven insights and strategic growth planning.",
    tags: "Data · Strategy · Analysis",
    image: service2Src,
    icon: vector2Icon,
  },
];

const servicesCount = services.length;
const extendedServices = [...services, ...services, ...services];

const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(servicesCount);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [cardWidth, setCardWidth] = useState(566);
  const [currentGap, setCurrentGap] = useState(440);
  const [desktopOffset, setDesktopOffset] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setCardWidth(width - 48);
        setCurrentGap(24);
        setDesktopOffset(24);
      } else if (width < 1280) {
        setCardWidth(480);
        setCurrentGap(80);
        setDesktopOffset(48);
      } else {
        setCardWidth(566);
        setCurrentGap(110);
        // Align with a 1280px central container
        setDesktopOffset(Math.max(80, (width - 1280) / 2));
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    if (isTransitioning) return;
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setCurrentIndex((prev) => prev - 1);
  };

  const handleAnimationComplete = () => {
    setIsTransitioning(false);
    if (currentIndex >= servicesCount * 2) {
      setCurrentIndex(servicesCount);
    } else if (currentIndex < servicesCount) {
      setCurrentIndex(servicesCount * 2 - 1);
    }
  };

  const handleDragEnd = (_: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold) nextSlide();
    else if (info.offset.x > threshold) prevSlide();
  };

  return (
    <section className="relative w-full min-h-screen py-24 overflow-x-clip flex flex-col items-center justify-center">
      {/* Background Image - No Overlay as requested */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundSrc}
          alt="Services Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-6 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md"
            >
              <span className="text-white text-sm font-poppins">Our Services</span>
            </motion.div>
          </div>

          <div className="mb-6 w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[28px] md:text-[48px] font-poppins font-bold text-white leading-tight"
            >
              What We Help You Build
            </motion.h2>
          </div>

          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white text-xs md:text-[14px] font-lexend leading-relaxed"
            >
              From digital growth to technology and training, we deliver solutions that create <br className="hidden md:block" /> measurable impact.
            </motion.p>
          </div>
        </div>

        {/* Carousel Controls Container */}
        <div className="w-full flex justify-end items-center mb-12 relative px-4">
          <div className="flex gap-3 relative z-10">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-linear-to-br from-[#367FC1] to-[#002B7A] border border-white/30 backdrop-blur-sm flex items-center justify-center text-white hover:brightness-110 transition-all duration-300 group shadow-[0_0_15px_rgba(0,0,0,0.1)]"
            >
              <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-linear-to-br from-[#367FC1] to-[#FFFFFF] border border-white/30 backdrop-blur-sm flex items-center justify-center text-white hover:brightness-105 transition-all duration-300 group shadow-[0_0_15px_rgba(54, 127, 193,0.2)] focus:outline-none"
            >
              <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full cursor-grab active:cursor-grabbing" ref={containerRef}>
          <motion.div
            className="flex"
            style={{ gap: `${currentGap}px` }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            animate={{
              x: `calc(-${currentIndex} * (${cardWidth}px + ${currentGap}px) + ${desktopOffset}px)`,
            }}
            onAnimationStart={() => setIsTransitioning(true)}
            onAnimationComplete={handleAnimationComplete}
            transition={
              (currentIndex === servicesCount || currentIndex === servicesCount * 2 - 1) && !isTransitioning
                ? { duration: 0 }
                : { type: "spring", stiffness: 150, damping: 25, mass: 0.8 }
            }
          >
            {extendedServices.map((service, index) => (
              <motion.div
                key={`${service.id}-${index}`}
                className="shrink-0"
                style={{ width: `${cardWidth}px` }}
              >
                <div className="relative group perspective-1000 h-[450px] md:h-[500px]">
                  {/* Main Image Card */}
                  <div className="absolute top-0 right-0 w-full h-[300px] md:h-[373px] rounded-[40px] overflow-hidden bg-white/2 backdrop-blur-[2px] border border-white/20">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 480px, 566px"
                      className="object-cover p-1 rounded-[40px] transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Overlapping Glass Card */}
                  <div className="absolute bottom-10 md:bottom-24 lg:bottom-45 right-[-10px] md:right-[-60px] lg:right-[-90px] w-[90%] md:w-[267px] h-[220px] md:h-[255px] rounded-[10px] bg-white/10 backdrop-blur-xl border border-white/30 shadow-2xl p-2 flex flex-col z-20 group-hover:-translate-y-4 transition-transform duration-500">
                  <div className="h-full rounded-[10px] bg-white/50 backdrop-blur-2xl p-[4px]">
                    {/* Icon Circle */}
                    <div className="w-14 h-14 rounded-full p-3 bg-white/1 backdrop-blur-sm flex items-center justify-center border border-white/20">
                      <Image
                        src={service.icon}
                        alt="icon"
                        width={28}
                        height={28}
                        className="object-cover"
                      />
                    </div>

                    <h3 className="text-[22px] font-poppins font-bold text-black mb-1">
                      {service.title}
                    </h3>
                    
                    <p className="text-black text-[12px] font-poppins line-clamp-3 mb-2 grow leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-4 border-t border-black/10 flex flex-col gap-4">
                      <span className="text-[#464646] text-[12px] font-poppins tracking-wider">
                        {service.tags}
                      </span>
                      
                      <button className="flex items-center gap-2 text-[#213A95] font-poppins text-[12px] transition-colors group/btn">
                        Explore <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        .font-lexend { font-family: var(--font-lexend-tera), sans-serif; }
        .font-poppins { font-family: var(--font-poppins), sans-serif; }
      `}</style>
    </section>
  );
};

export default Services;

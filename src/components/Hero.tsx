"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CTAButton from "./ui/CTAButton";
import bannerImg from "@/assets/entechome/banner.jpg";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    title: (
      <>
        Innovative IT Solutions <br className="hidden sm:block" />
        That Power Business Growth
      </>
    ),
    description:
      "Transform your business with modern website design, custom web development, mobile applications, UI/UX design, and scalable software solutions. At EntecMedia, we build secure, high-performance digital products that enhance user experience, streamline operations, and accelerate your business in the digital era.",
    primaryBtnText: "Get in Touch",
    primaryBtnHref: "/contact-us",
    secondaryBtnText: "View Services",
    secondaryBtnHref: "/services",
  },
  {
    title: (
      <>
        Data-Driven Digital Marketing <br className="hidden sm:block" />
        That Delivers Real Results
      </>
    ),
    description:
      "Grow your online presence with strategic SEO, social media management, paid advertising, content marketing, and performance-driven campaigns. Our digital marketing experts help you attract the right audience, generate quality leads, increase conversions, and build long-term brand success.",
    primaryBtnText: "Get in Touch",
    primaryBtnHref: "/contact-us",
    secondaryBtnText: "Our Portfolio",
    secondaryBtnHref: "/portfolio",
  },
  {
    title: (
      <>
        Creative Design & Video Content <br className="hidden sm:block" />
        That Elevates Your Brand
      </>
    ),
    description:
      "Bring your brand to life with eye-catching graphic design, professional video editing, motion graphics, social media creatives, marketing materials, and compelling visual storytelling. We create impactful content that captures attention, strengthens brand identity, and leaves a lasting impression.",
    primaryBtnText: "Get in Touch",
    primaryBtnHref: "/contact-us",
    secondaryBtnText: "Learn More",
    secondaryBtnHref: "/services/tally-training",
  },
];

export default function Hero() {
  const sliderRef = useRef<Slider>(null);
  const [activeSlide, setActiveSlide] = useState(0);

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

  const nextSlide = () => {
    sliderRef.current?.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current?.slickPrev();
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 6000,
    fade: true,
    beforeChange: (current: number, next: number) => setActiveSlide(next),
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center">
      {/* Hero Background & Overlays */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={bannerImg}
          alt="Hero Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Left Navigation Arrow Button (Vertically Centered on Far Left) */}
      <div className="absolute left-2 sm:left-4 md:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30">
        <motion.button
          onClick={prevSlide}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="group relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 cursor-pointer rounded-full flex items-center justify-center overflow-hidden border border-white/20 shadow-[0_8px_32px_rgba(33,58,149,0.25)] outline-none"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#213A95] via-[#367FC1] to-[#213A95] bg-[length:200%_100%] bg-[position:0%_50%] group-hover:bg-[position:100%_50%] transition-all duration-700 ease-in-out" />
          <ChevronLeft size={24} className="relative z-10 text-white group-hover:-translate-x-0.5 transition-transform duration-300" />
        </motion.button>
      </div>

      {/* Right Navigation Arrow Button (Vertically Centered on Far Right) */}
      <div className="absolute right-2 sm:right-4 md:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30">
        <motion.button
          onClick={nextSlide}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="group relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 cursor-pointer rounded-full flex items-center justify-center overflow-hidden border border-white/20 shadow-[0_8px_32px_rgba(33,58,149,0.25)] outline-none"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#213A95] via-[#367FC1] to-[#213A95] bg-[length:200%_100%] bg-[position:0%_50%] group-hover:bg-[position:100%_50%] transition-all duration-700 ease-in-out" />
          <ChevronRight size={24} className="relative z-10 text-white group-hover:translate-x-0.5 transition-transform duration-300" />
        </motion.button>
      </div>

      {/* Hero Content */}
      <div className="relative flex-1 w-full max-w-[1549px] mx-auto px-10 sm:px-16 md:px-0 flex flex-col justify-end pb-[80px] sm:pb-[120px] md:pb-[150px] z-10 pt-[140px] md:pt-[180px]">
        <div className="w-full">
          
          {/* Slide Content */}
          <div className="w-full hero-slider-container">
            <Slider ref={sliderRef} {...settings}>
              {slides.map((slide, idx) => (
                <div key={idx} className="outline-none">
                  {/* We use activeSlide key to trigger staggering animations on slide transitions */}
                  <motion.div
                    key={activeSlide === idx ? `active-${idx}` : `inactive-${idx}`}
                    variants={containerVariants}
                    initial="hidden"
                    animate={activeSlide === idx ? "visible" : "hidden"}
                    className="max-w-4xl"
                  >
                    {/* Heading */}
                    <motion.h1
                      variants={itemVariants}
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-poppins ml-0 md:ml-4 font-bold text-white leading-[1.3] mb-6 tracking-[0.08em]"
                    >
                      {slide.title}
                    </motion.h1>

                    {/* Paragraph */}
                    <motion.p
                      variants={itemVariants}
                      className="text-[10px] sm:text-[12px] lg:text-[14px] ml-0 md:ml-4 font-lexend text-white leading-relaxed max-w-5xl mb-8 tracking-wide font-medium"
                    >
                      {slide.description}
                    </motion.p>

                    {/* Actions */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 ml-0 md:ml-4"
                    >
                      <CTAButton href={slide.primaryBtnHref} variant="primary">
                        {slide.primaryBtnText}
                      </CTAButton>

                      <CTAButton href={slide.secondaryBtnHref} variant="secondary">
                        {slide.secondaryBtnText}
                      </CTAButton>
                    </motion.div>
                  </motion.div>
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </div>
    </section>
  );
}

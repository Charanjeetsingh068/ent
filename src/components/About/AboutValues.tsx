"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Assets
import value1 from "@/assets/about/value1.webp";
import value2 from "@/assets/about/value2.webp";
import value3 from "@/assets/about/value3.webp";
import icon1 from "@/assets/about/value11.webp";
import icon2 from "@/assets/about/value22.webp";
import icon3 from "@/assets/about/value33.webp";

const valuesData = [
  {
    id: 1,
    title: "Honest Work",
    description: "We believe in transparency and always deliver what we commit, without confusion or hidden processes.",
    image: value1,
    icon: icon1,
  },
  {
    id: 2,
    title: "Client First",
    description: "Every decision we make is focused on helping our clients grow and solve their real business challenges.",
    image: value2,
    icon: icon2,
  },
  {
    id: 3,
    title: "Simple Solutions",
    description: "We create solutions that are easy to understand, use, and manage without technical complications.",
    image: value3,
    icon: icon3,
  },
  {
    id: 4,
    title: "Continuous Growth",
    description: "We keep learning, improving, and adapting to new technologies to serve businesses in a better way.",
    image: value2,
    icon: icon2,
  },
];

const AboutValues = () => {
  const sliderRef = useRef<Slider>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [sliderKey, setSliderKey] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
      // Force rebuild to adapt to variableWidth change
      setSliderKey(prev => prev + 1);
    };

    setIsMounted(true);
    updateLayout();

    window.addEventListener("resize", updateLayout);
    return () => {
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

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
    cssEase: "ease-in-out",
    slidesToShow: 1,
    slidesToScroll: 1,
    variableWidth: !isMobile,
    swipeToSlide: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <section className="relative overflow-hidden w-full min-h-[90vh] py-20 flex flex-col justify-center bg-[linear-gradient(180deg,#FFFFFF_0%,#C6E2F7_20%,#E6F4FE_50%,#367FC1_100%)]">

      <div className="relative z-10 container mx-auto px-5 md:px-6 xl:px-0 max-w-7xl w-full">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-2 py-1.5 rounded-full border border-black/10 bg-black/5 backdrop-blur-md"
            >
              <span className="text-[#213A95] text-sm font-poppins">Our Values</span>
            </motion.div>
          </div>

          <div className="mb-6 w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[28px] md:text-[48px] font-poppins font-bold text-[#213A95] leading-tight"
            >
              What We Truly Believe
            </motion.h2>
          </div>

          <div className="w-full">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-black text-xs md:text-[14px] font-lexend leading-relaxed"
            >
              Our values are simple and real. We believe in honest work, clear communication, and always deliver what we promise. We don’t believe in shortcuts or confusing processes. For us, every client matters, and every project is important. We always understand needs and give practical, reliable solutions for your business.
            </motion.p>
          </div>
        </div>

        {/* Carousel Controls Container */}
        <div className="w-full flex justify-end items-center mb-8 relative pr-0">
          <div className="flex gap-3 relative z-10">
            <button
              onClick={prevSlide}
              className="w-10 h-10 md:w-12 md:h-12 hover:bg-linear-to-br hover:from-[#367FC1] hover:to-[#FFFFFF] cursor-pointer rounded-full bg-linear-to-br from-[#367FC1] to-[#002B7A] border border-white/30 backdrop-blur-sm flex items-center justify-center text-white hover:brightness-110 transition-all duration-300 group shadow-[0_0_15px_rgba(0,0,0,0.1)]"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 md:w-12 md:h-12 bg-linear-to-br from-[#367FC1] to-[#002B7A] cursor-pointer rounded-full hover:bg-linear-to-br hover:from-[#367FC1] hover:to-[#FFFFFF] border border-white/30 backdrop-blur-sm flex items-center justify-center text-[#ffffff] hover:brightness-105 transition-all duration-300 group shadow-[0_0_15px_rgba(54, 127, 193,0.2)] focus:outline-none"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className={`relative w-screen left-1/2 -ml-[50vw] transition-opacity duration-700 ease-in-out ${isMounted ? "opacity-100" : "opacity-0"}`}>
          <Slider key={sliderKey} ref={sliderRef} {...settings} className="values-slider">
            {valuesData.map((value, index) => (
              <div
                key={`${value.id}-${index}`}
                className="flex justify-center px-[12px] md:px-[50px] transition-transform duration-500 ease-in-out hover:scale-[1.02]"
              >
                {/* Main Outer Card Wrapper */}
                <div className="relative group mx-auto w-[260px] sm:w-[300px] md:w-[480px] lg:w-[566px] h-[380px] md:h-[450px]">

                  {/* Main Image Box */}
                  <div className="absolute top-0 right-0 left-0 h-[260px] md:h-[360px] rounded-[32px] md:rounded-[40px] overflow-hidden bg-black/5 backdrop-blur-[2px] border border-black/10 p-1 md:p-2">
                    <div className="relative w-full h-full rounded-[28px] md:rounded-[32px] overflow-hidden">
                      <Image
                        src={value.image}
                        alt={value.title}
                        fill
                        sizes="(max-width: 768px) 300px, (max-width: 1024px) 480px, 566px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Overlapping Glass Text Box on Bottom Right */}
                  <div className="absolute bottom-10 md:bottom-[20px] right-2 md:right-[-60px] w-[92%] md:w-[320px] h-[180px] md:h-[230px] rounded-[12px] bg-white/30 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.1)] p-1 z-20 group-hover:-translate-y-2 transition-transform duration-500">
                    <div className="h-full w-full rounded-[10px] bg-[#f8fbfe]/10 backdrop-blur-xl p-4 md:p-6 flex flex-col justify-between shadow-inner">
                      {/* Icon Circle */}
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full p-2 bg-white/10 border border-white/20 backdrop-blur-xl flex items-center justify-center shadow-sm -mt-1 md:-mt-2">
                        <Image
                          src={value.icon}
                          alt="icon"
                          width={24}
                          height={24}
                          className="object-contain drop-shadow-md"
                        />
                      </div>

                      <div className="flex-1 mt-2 md:mt-3">
                        <h3 className="text-[16px] md:text-[20px] font-poppins font-bold text-[#1a2b4c] leading-tight mb-2">
                          {value.title}
                        </h3>
                        <p className="text-[#556987] text-[10px] md:text-[13px] font-poppins line-clamp-3 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <style jsx global>{`
        .font-lexend { font-family: var(--font-lexend-tera), sans-serif; }
        .font-poppins { font-family: var(--font-poppins), sans-serif; }
        
        /* Slick Slider overrides for smooth Layout */
        .values-slider .slick-track {
          display: flex !important;
          align-items: center;
        }
        .values-slider .slick-slide {
          height: auto;
          outline: none !important;
        }
        .values-slider .slick-list {
          padding-left: max(0px, calc((100vw - 1280px) / 2)) !important; 
          overflow: visible !important;
        }
      `}</style>


      <div className="absolute top-[15%] left-[10%] w-[200px] h-[200px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute top-[23%] left-[44%] w-[300px] h-[300px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute top-[70%] left-[65%] w-[300px] h-[300px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
    </section>
  );
};

export default AboutValues;

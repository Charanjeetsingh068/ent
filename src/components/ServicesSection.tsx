"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Using static string paths from public directory to resolve Module not found errors
const service1Src = "/assets/home/service1.webp";
const service2Src = "/assets/home/service2.webp";
const vectorIcon = "/assets/home/svg/it-services.svg";
const vector1Icon = "/assets/home/svg/digital-marketing.svg";
const vector2Icon = "/assets/home/svg/tally-training.svg";

const servicesData = [
  {
    id: 1,
    title: "Digital Marketing",
    description:
      "Improve online visibility, generate quality leads, and grow your brand with smart digital strategies.",
    tags: "SEO · Ads · Branding",
    image: service1Src,
    icon: vector2Icon,
    href: "/services/digital-marketing",
  },
  {
    id: 2,
    title: "IT Services",
    description:
      "Build secure, scalable, and modern IT solutions for your business operations.",
    tags: "Infrastructure · Software · Support",
    image: service1Src,
    icon: vectorIcon,
    href: "/services/it-services",
  },
  {
    id: 3,
    title: "Tally Training",
    description:
      "Learn Tally with practical training for real business accounting and daily tasks.",
    tags: "Infrastructure · Software · Support",
    image: service2Src,
    icon: vector1Icon,
    href: "/services/tally-training",
  },
  {
    id: 4,
    title: "Education",
    description:
      "Practical learning programs with offline and online options for career growth",
    tags: "Data · Strategy · Analysis",
    image: service2Src,
    icon: vector2Icon,
    href: "/services/education",
  },
];

const ServicesSection = () => {
  const sliderRef = useRef<Slider>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [sliderKey, setSliderKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;

      if (width < 768) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }

      // Force rebuild
      setSliderKey((prev) => prev + 1);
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

    variableWidth: !isMobile, // ⭐ key fix

    swipeToSlide: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <section className="relative flex min-h-[70vh] w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] py-10">
      <div className="relative z-10 container mx-auto w-full max-w-7xl px-5 md:px-6 xl:px-0">
        {/* Header Section */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block rounded-full border border-white/20 bg-white/10 px-6 py-1.5 backdrop-blur-md"
            >
              <span className="font-poppins text-sm text-white">
                Our Services
              </span>
            </motion.div>
          </div>

          <div className="mb-6 w-full">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-poppins text-[28px] leading-tight font-bold text-white md:text-[48px]"
            >
              What We Help You Build
            </motion.h2>
          </div>

          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-lexend text-xs leading-relaxed text-white md:text-[14px]"
            >
              From Tally to digital marketing and IT, we provide everything you
              need <br className="hidden md:block" /> in one place.
            </motion.p>
          </div>
        </div>

        {/* Carousel Controls Container */}
        <div className="relative mb-8 flex w-full items-center justify-end pr-0">
          <div className="relative z-10 flex gap-3">
            <button
              onClick={prevSlide}
              className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-linear-to-br from-[#367FC1] to-[#002B7A] text-white shadow-[0_0_15px_rgba(0,0,0,0.1)] backdrop-blur-sm transition-all duration-300 hover:bg-linear-to-br hover:from-[#367FC1] hover:to-[#FFFFFF] hover:brightness-110 md:h-12 md:w-12"
            >
              <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5 md:h-6 md:w-6" />
            </button>
            <button
              onClick={nextSlide}
              className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-linear-to-br from-[#367FC1] to-[#002B7A] text-white shadow-[0_0_15px_rgba(54, 127, 193,0.2)] backdrop-blur-sm transition-all duration-300 hover:bg-linear-to-br hover:from-[#367FC1] hover:to-[#FFFFFF] hover:brightness-105 focus:outline-none md:h-12 md:w-12"
            >
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 md:h-6 md:w-6" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          className={`relative left-1/2 -ml-[50vw] w-screen transition-opacity duration-700 ease-in-out ${isMounted ? "opacity-100" : "opacity-0"}`}
        >
          <Slider
            key={sliderKey}
            ref={sliderRef}
            {...settings}
            className="services-slider"
          >
            {servicesData.map((service, index) => (
              <div
                key={`${service.id}-${index}`}
                className="flex justify-center px-[12px] transition-transform duration-500 ease-in-out hover:scale-[1.02] md:px-[80px]"
              >
                {/* Main Outer Card Wrapper */}
                <div className="group relative mx-auto h-[380px] w-[260px] sm:w-[300px] md:h-[450px] md:w-[480px] lg:w-[566px]">
                  {/* Main Image Box */}
                  <div className="absolute top-0 right-0 left-0 h-[260px] overflow-hidden rounded-[32px] border border-white/20 bg-white/5 p-1 backdrop-blur-[2px] md:h-[360px] md:rounded-[40px] md:p-2">
                    <div className="relative h-full w-full overflow-hidden rounded-[28px] md:rounded-[32px]">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 300px, (max-width: 1024px) 480px, 566px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Overlapping Glass Text Box on Bottom Right */}
                  <div className="absolute right-2 bottom-10 z-20 h-[180px] w-[92%] rounded-[9px] border border-white/40 bg-white/30 p-1 shadow-[0_8px_32px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-2 md:right-[-120px] md:bottom-[150px] md:h-[220px] md:w-[280px]">
                    <div className="flex h-full w-full flex-col justify-between rounded-[6px] bg-[#f8fbfe]/95 p-4 shadow-inner backdrop-blur-3xl md:p-5">
                      {/* Icon Circle */}
                      <div className="-mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white p-2 shadow-sm md:-mt-2 md:h-12 md:w-12">
                        <Image
                          src={service.icon}
                          alt="icon"
                          width={20}
                          height={20}
                          className="object-contain drop-shadow-md"
                        />
                      </div>

                      <div className="mt-2 flex-1 md:mt-3">
                        <h3 className="font-poppins mb-2 text-[16px] leading-tight font-bold text-[#1a2b4c] md:text-[20px]">
                          {service.title}
                        </h3>
                        <p className="font-poppins line-clamp-3 text-[10px] leading-relaxed text-[#556987] md:text-[12px]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-[#e2e8f0] pt-2 md:pt-3">
                        <span className="font-poppins mr-1 truncate text-[9px] tracking-wider text-[#718096] md:text-[10px]">
                          {service.tags}
                        </span>
                        <Link
                          href={service.href}
                          className="font-poppins group/btn flex items-center gap-1 text-[10px] font-medium whitespace-nowrap text-[#0066ff] transition-colors hover:text-[#004bbf] md:text-[11px]"
                        >
                          Explore{" "}
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1 md:h-4 md:w-4" />
                        </Link>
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
        .font-lexend {
          font-family: var(--font-lexend-tera), sans-serif;
        }
        .font-poppins {
          font-family: var(--font-poppins), sans-serif;
        }

        /* Slick Slider overrides for smooth Layout */
        .services-slider .slick-track {
          display: flex !important;
          align-items: center;
        }
        .services-slider .slick-slide {
          height: auto;
          outline: none !important;
        }
        .services-slider .slick-list {
          padding-left: max(
            0px,
            calc((100vw - 1280px) / 2)
          ) !important; /* Left alignment matching container max-w-7xl */
          overflow: visible !important;
        }
      `}</style>

      <div className="pointer-events-none absolute top-[40%] left-[15%] h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px]" />
      <div className="pointer-events-none absolute top-[42%] left-[65%] z-1 h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px]" />
    </section>
  );
};

export default ServicesSection;

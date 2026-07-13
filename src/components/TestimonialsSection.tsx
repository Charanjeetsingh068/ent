"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import LiquidGlass from "liquid-glass-react";
import { ChevronRight } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Assets

const testimonialsData = [
  {
    id: 1,
    company: "Apex Manufacturing",
    quote: "Dovetail Solutions transformed our accounting process. Their Tally customization helped us automate GST filing and inventory management effortlessly. Highly recommended for any growing business!",
    author: "Rajesh Kumar",
    role: "Finance Manager, Apex Manufacturing",
  },
  {
    id: 2,
    company: "Blue Horizon Retail",
    quote: "Our online presence saw a massive jump after partnering with Dovetail for SEO and Google Ads. We started getting quality leads within the first month. Their strategy is data-driven and results-oriented.",
    author: "Anita Sharma",
    role: "Marketing Head, Blue Horizon Retail",
  },
  {
    id: 3,
    company: "TechFlow Systems",
    quote: "Their team built a robust IT infrastructure for our office. From server setup to custom software development, everything was handled with extreme professionalism and technical expertise.",
    author: "Vikram Singh",
    role: "CTO, TechFlow Systems",
  },
  {
    id: 4,
    company: "Sunrise Enterprises",
    quote: "The Tally training provided by Dovetail was very practical. Our staff learned how to handle complex accounting tasks with confidence. The hands-on approach made all the difference.",
    author: "Meera Gupta",
    role: "HR Manager, Sunrise Enterprises",
  },
];

const TestimonialsSection = () => {
  const sliderRef = useRef<Slider>(null);
  const [isMounted, setIsMounted] = useState(false);
const [sliderKey, setSliderKey] = useState(0);
const [slidesToShow, setSlidesToShow] = useState(2);

  useEffect(() => {
  const updateSlides = () => {
    const width = window.innerWidth;

    if (width < 1024) {
      setSlidesToShow(1); // Mobile + Tablet
    } else {
      setSlidesToShow(2); // Desktop
    }

    // Force slider re-init
    setSliderKey(prev => prev + 1);
  };

  setIsMounted(true);

  updateSlides();

  window.addEventListener("resize", updateSlides);

  return () => {
    window.removeEventListener("resize", updateSlides);
  };
}, []);

  const nextSlide = () => {
    sliderRef.current?.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current?.slickPrev();
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,

    appendDots: (dots: any) => (
      <div className="mt-10">
        <ul className="flex justify-start gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: (i: number) => (
      <div className="w-2 h-2 rounded-full bg-[#213A95]/20 hover:bg-[#213A95]/60 transition-colors duration-300 slick-dot-custom" />
    )
  };

  return (
    <section className="relative w-full py-8 md:py-16 bg-[linear-gradient(180deg,#367FC1_0%,#FFFFFF_100%)]">

      <div className="relative z-10 w-full max-w-[1521px] px-6 mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Heading Content */}
          <div className="w-full lg:w-[40%] flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full border border-[#213A95]/20 bg-[#213A95]/5 backdrop-blur-xl mb-6 shadow-sm"
            >
              <span className="text-white text-[10px] md:text-[12px] font-poppins font-medium">
                Testimonials
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[32px] md:text-[60px] font-bold text-white mb-6 font-inter leading-tight"
            >
              What clients say
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-white text-sm md:text-[20px] font-opensans font-light leading-relaxed max-w-md"
            >
              Real experiences from businesses we work with
            </motion.p>
          </div>

          {/* Right Column: Slider */}
          <div className={`w-full lg:w-[60%] transition-opacity duration-1000 ${isMounted ? "opacity-100" : "opacity-0"}`}>
            {isMounted && (
              <Slider key={sliderKey} ref={sliderRef} {...settings} className="testimonials-slider -mx-4">
                {testimonialsData.map((t) => (
                  <div key={t.id} className="px-4 py-6">
                    <motion.div 
                      whileHover={{ y: -5 }}
                      className="flex flex-col min-h-[380px] md:h-[420px] rounded-[32px] p-6 md:p-10 relative group overflow-hidden"
                    >
                      <div className="absolute inset-0 -z-10 w-full h-full pointer-events-none">
                        <LiquidGlass
                          className="testimonials-glass-container w-full h-full"
                          displacementScale={64}
                          blurAmount={0.1}
                          saturation={130}
                          aberrationIntensity={2}
                          elasticity={0.35}
                          cornerRadius={32}
                          style={{ position: "absolute", top: "50%", left: "50%", width: "100%", height: "100%" }}
                        >
                          <div className="w-full h-full" />
                        </LiquidGlass>
                      </div>
                      {/* Company Header */}
                      {/* <div className="flex items-center gap-2 mb-8">
                         <div className="w-6 h-6 bg-[#213A95] rounded-md flex items-center justify-center">
                           <div className="w-3 h-3 bg-white transform rotate-45" />
                         </div>
                         <span className="text-white font-semibold font-opensans text-lg">{t.company}</span>
                      </div> */}
  
                      {/* Testimonial Quote */}
                      <p className="text-white text-[16px] md:text-[18px] font-opensans leading-relaxed mb-auto">
                        "{t.quote}"
                      </p>
  
                      {/* Author Info */}
                      <div className="flex flex-col mt-8">
                        <span className="text-white font-bold font-opensans text-[15px]">{t.author}</span>
                        <span className="text-white font-opensans text-[12px]">{t.role}</span>
                      </div>
  

                    </motion.div>
                  </div>
                ))}
              </Slider>
            )}

            {/* Custom Navigation */}
            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={prevSlide}
                className="w-10 h-10 md:w-12 md:h-12 cursor-pointer rounded-full bg-[#213A95]/5 border border-[#213A95]/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-[#213A95]/10 transition-all group scale-x-[-1]"
              >
                <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 md:w-12 md:h-12 cursor-pointer rounded-full bg-[#213A95]/5 border border-[#213A95]/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-[#213A95]/10 transition-all group"
              >
                <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .testimonials-slider .slick-dots li {
          width: auto;
          height: auto;
          margin: 0;
        }
        .testimonials-slider .slick-dots li.slick-active .slick-dot-custom {
          background-color: #ffffff;
          width: 24px;
          border-radius: 4px;
        }
        .font-poppins { font-family: var(--font-poppins), sans-serif; }
        .font-inter { font-family: var(--font-inter), sans-serif; }
        .font-opensans { font-family: var(--font-open-sans), sans-serif; }
      `}</style>

      <div className="absolute top-[30%] left-[10%] w-[250px] h-[250px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute hidden md:block z-1 top-[80%] left-[50%] w-[350px] h-[350px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
    </section>
  );
};

export default TestimonialsSection;

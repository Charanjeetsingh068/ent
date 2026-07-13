"use client";

import Link from "next/link";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { blogPosts } from "@/constants/blogs";


const BlogsSection = () => {
  const sliderRef = useRef<Slider>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [sliderKey, setSliderKey] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [blogsData, setBlogsData] = useState<any[]>([]);

  useEffect(() => {
    setIsMounted(true);
    setBlogsData(blogPosts);

    const updateSlides = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSlidesToShow(1);
      } else if (w < 1024) {
        setSlidesToShow(2);
      } else if (w < 1280) {
        setSlidesToShow(3);
      } else {
        setSlidesToShow(4);
      }

      // Force slick re-init
      setSliderKey((prev) => prev + 1);
    };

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
    autoplaySpeed: 4000,
    pauseOnHover: true,

    appendDots: (dots: any) => (
      <div className="mt-10">
        <ul className="ml-2 flex justify-start gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: (i: number) => (
      <div className="slick-dot-custom h-2 w-2 rounded-full bg-white/30 transition-colors duration-300 hover:bg-white/60" />
    ),
  };

  return (
    <section className="relative overflow-x-hidden flex w-full flex-col items-center bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8 md:py-16">
      <div className="relative w-full max-w-[1521px] px-6">
        {/* Header Section */}
        <div className="mb-10 flex flex-col items-start justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <div className="flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mb-6 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 backdrop-blur-xl"
            >
              <span className="font-poppins text-[10px] font-medium tracking-widest text-white/80 uppercase md:text-[12px]">
                Blog
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-poppins mb-4 text-[28px] leading-[1.1] font-bold text-white md:text-[48px]"
            >
              Latest Insights & <br /> Business Trends
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-lexend text-sm font-light text-white md:text-[14px]"
            >
              Stay ahead with our expert analysis on digital marketing, technology, and business growth strategies.
            </motion.p>
          </div>

          <Link href="/blogs">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-poppins cursor-pointer group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-medium text-white backdrop-blur-xl transition-all hover:bg-white/10"
            >
              View All
            </motion.button>
          </Link>
        </div>

        {/* Carousel Container */}
        <div
          className={`relative z-1 transition-opacity duration-1000 ${isMounted ? "opacity-100" : "opacity-0"}`}
        >
          {isMounted && (
            <Slider
              key={sliderKey}
              ref={sliderRef}
              {...settings}
              className="blog-slider -mx-4"
            >
              {blogsData.map((blog) => (
                <div key={blog.id} className="px-4 py-6">
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="group flex min-h-[480px] flex-col overflow-hidden rounded-[32px] border border-white/10 md:h-[520px]"
                  >
                    {/* Image Container (Top Pane) */}
                    <div className="relative h-[240px] w-full overflow-hidden">
                      <div className="rounded-[24px 24px 0 0] relative h-full w-full overflow-hidden bg-slate-900">
                        <Image
                          src={blog.blogImage || "/assets/blog/placeholder.webp"}
                          alt={blog.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Content Container (Bottom Pane) */}
                    <div className="flex flex-1 flex-col bg-white/5 p-5 backdrop-blur-[1px] md:p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="font-poppins rounded-full border border-white bg-white/1 px-3 py-1 text-[10px] tracking-wider text-white">
                          {blog.tags ? blog.tags.split(',')[0] : 'Blog'}
                        </span>
                        <span className="font-poppins text-[10px] text-white">
                          {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : 'New'}
                        </span>
                      </div>

                      <h3 className="font-opensans mb-4 line-clamp-3 text-[18px] leading-tight font-bold text-white md:text-[22px]">
                        {blog.title}
                      </h3>

                      <p className="font-lexend mb-auto line-clamp-3 text-xs font-light text-white md:text-[14px]">
                        {blog.description}
                      </p>

                      <Link href={`/blogs/${blog.blogLink || blog.id}`}>
                        <button className="font-poppins group/btn mt-6 flex w-fit cursor-pointer items-center gap-2 text-sm font-medium text-white">
                          Read more{" "}
                          <ChevronRight
                            size={18}
                            className="transition-transform group-hover/btn:translate-x-1"
                          />
                        </button>
                      </Link>
                    </div>
                  </motion.div>
                </div>
              ))}
            </Slider>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 flex justify-end gap-4">
            <button
              onClick={prevSlide}
              className="group cursor-pointer flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-linear-to-br from-[#367FC1] to-[#002B7A] text-white/80 hover:bg-linear-to-br hover:from-[#367FC1] hover:to-[#FFFFFF] shadow-lg transition-all hover:text-white"
            >
              <ChevronLeft
                size={24}
                className="transition-transform group-hover:-translate-x-0.5"
              />
            </button>
            <button
              onClick={nextSlide}
              className="group cursor-pointer flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-linear-to-br from-[#367FC1] to-[#002B7A] hover:bg-linear-to-br hover:from-[#367FC1] hover:to-[#FFFFFF] text-white shadow-lg transition-all hover:brightness-110"
            >
              <ChevronRight
                size={24}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .blog-slider .slick-dots li {
          width: auto;
          height: auto;
          margin: 0;
        }
        .blog-slider .slick-dots li.slick-active .slick-dot-custom {
          background-color: white;
          width: 32px;
          border-radius: 4px;
        }
        .font-poppins {
          font-family: var(--font-poppins), sans-serif;
        }
        .font-lexend {
          font-family: var(--font-lexend-tera), sans-serif;
        }
      `}</style>

      {/* Right Large Glow */}
      <div className="pointer-events-none absolute top-[25%] left-[60%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[65%] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[68%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[70%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Center Glow */}
      <div className="pointer-events-none absolute top-[50%] left-[50%] h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:h-[170px] sm:w-[170px] sm:blur-[50px] md:h-[210px] md:w-[210px] md:blur-[60px] lg:h-[250px] lg:w-[250px] lg:blur-[70px]" />
    </section>
  );
};

export default BlogsSection;

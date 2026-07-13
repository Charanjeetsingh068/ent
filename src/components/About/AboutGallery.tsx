"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Assets
import img1 from "@/assets/about/5.webp";
import img2 from "@/assets/about/1.webp";
import img3 from "@/assets/about/2.webp";
import img4 from "@/assets/about/3.webp";
import img5 from "@/assets/about/4.webp";

const allImages = [
  { src: img1, alt: "About Moment 1" },
  { src: img2, alt: "About Moment 2" },
  { src: img3, alt: "About Moment 3" },
  { src: img4, alt: "About Moment 4" },
  { src: img5, alt: "About Moment 5" },
];

const AboutGallery = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev! + 1) % allImages.length);
    }
  }, [selectedIdx]);

  const handlePrev = useCallback(() => {
    if (selectedIdx !== null) {
      setSelectedIdx(
        (prev) => (prev! - 1 + allImages.length) % allImages.length,
      );
    }
  }, [selectedIdx]);

  const handleClose = useCallback(() => {
    setSelectedIdx(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIdx, handleNext, handlePrev, handleClose]);

  // Prevent scroll when lightbox is open
  useEffect(() => {
    if (selectedIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedIdx]);

  return (
    <section className="relative flex h-auto w-full flex-col items-center bg-[linear-gradient(180deg,#010101_0%,#010101_30%,#FFFFFF_100%)] pt-[100px] pb-[100px] md:h-auto">
      <div className="z-10 mx-auto flex w-full max-w-[1522px] flex-col items-center px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-6 inline-block rounded-full border border-black/10 bg-black/5 px-5 py-1.5 backdrop-blur-xl"
          >
            <span className="font-poppins rounded-full border border-white/20 p-2 text-[10px] text-white/70 md:text-[12px]">
              Our Vision
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-poppins mb-6 text-[26px] font-bold tracking-tight text-white md:text-[48px]"
          >
            Building Strong Business Future
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-lexend mx-auto text-sm leading-relaxed font-light text-white md:text-[14px]"
          >
            Our vision is to become a trusted name where businesses can find
            complete growth solutions under one roof. We want to help businesses
            move ahead with clear thinking, better systems, and strong digital
            presence. We feel every business, small or growing, deserve right
            support and tools. We keep learning new trends and try to give
            solutions that really help businesses grow.
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {/* 2x2 Grid of Smaller Images */}
          <div
            className="grid w-full gap-3 md:gap-6 lg:w-[50%]"
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)" }}
          >
            {allImages.slice(1).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[160px] cursor-pointer overflow-hidden rounded-[20px] border border-black/10 shadow-xl md:h-[240px] md:rounded-[28px] lg:h-[290px]"
                style={{ minHeight: "160px" }}
                onClick={() => setSelectedIdx(idx + 1)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                    <div className="flex h-5 w-5 items-center justify-center rounded-sm border-2 border-white text-[8px] text-white">
                      +
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Main Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="group relative h-[300px] w-full cursor-pointer overflow-hidden rounded-[20px] border border-black/10 shadow-2xl md:h-[500px] md:rounded-[28px] lg:h-[600px] lg:w-[50%]"
            onClick={() => setSelectedIdx(0)}
          >
            <Image
              src={allImages[0].src}
              alt={allImages[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md">
                <div className="flex h-6 w-6 items-center justify-center rounded-sm border-2 border-white text-[10px] text-white">
                  +
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 px-4 backdrop-blur-xl md:px-10"
            onClick={handleClose}
          >
            {/* Close Button */}
            <button
              className="absolute top-10 right-10 z-110 text-white/70 transition-colors hover:text-white"
              onClick={handleClose}
            >
              <X size={40} />
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-4 z-110 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/10 hover:text-white md:left-10 md:h-16 md:w-16"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
            >
              <ChevronLeft size={32} />
            </button>

            <button
              className="absolute right-4 z-110 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-white/10 hover:text-white md:right-10 md:h-16 md:w-16"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
            >
              <ChevronRight size={32} />
            </button>

            {/* Image Container */}
            <div
              className="relative flex aspect-video w-full max-w-5xl items-center justify-center md:aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={allImages[selectedIdx].src}
                    alt={allImages[selectedIdx].alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Image Counter */}
              <div className="font-poppins absolute bottom-[-40px] left-1/2 -translate-x-1/2 text-sm text-white/50">
                {selectedIdx + 1} / {allImages.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .font-poppins {
          font-family: var(--font-poppins), sans-serif;
        }
        .font-lexend {
          font-family: var(--font-lexend-tera), sans-serif;
        }
      `}</style>

      {/* Glow 1 — Top Right */}
      <div className="pointer-events-none absolute top-[10%] left-[60%] h-[150px] w-[150px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:left-[65%] sm:h-[200px] sm:w-[200px] sm:blur-[50px] md:left-[70%] md:h-[250px] md:w-[250px] md:blur-[60px] lg:left-[75%] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />

      {/* Glow 2 — Middle Right */}
      <div className="pointer-events-none absolute top-[45%] left-[65%] h-[160px] w-[160px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[70%] sm:h-[210px] sm:w-[210px] sm:blur-[55px] md:left-[75%] md:h-[260px] md:w-[260px] md:blur-[65px] lg:left-[80%] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />

      {/* Glow 3 — Bottom Right */}
      <div className="pointer-events-none z-1 absolute top-[80%] left-[55%] h-[170px] w-[170px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[60%] sm:h-[230px] sm:w-[230px] sm:blur-[55px] md:left-[63%] md:h-[280px] md:w-[280px] md:blur-[65px] lg:left-[65%] lg:h-[300px] lg:w-[300px] lg:blur-[70px]" />
    </section>
  );
};

export default AboutGallery;

"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Assets
import gallery1 from "@/assets/gallery/26/20260503_113916.webp";
import gallery2 from "@/assets/gallery/26/20260503_114108.webp";
import gallery3 from "@/assets/gallery/26/IMG-20260504-WA0011.webp";
import gallery4 from "@/assets/gallery/26/IMG-20260504-WA0051.webp";
import gallery5 from "@/assets/gallery/26/IMG-20260504-WA0064.webp"; // Note: Filename has a typo in the asset folder

const allImages = [
  { src: gallery1, alt: "Gallery Moment 1" },
  { src: gallery2, alt: "Gallery Moment 2" },
  { src: gallery3, alt: "Gallery Moment 3" },
  { src: gallery4, alt: "Gallery Moment 4" },
  { src: gallery5, alt: "Gallery Moment 5" },
];

const Gallery = () => {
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
    <section className="relative flex h-auto w-full flex-col items-center bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] pt-[64px] pb-[80px]">
      <div className="z-10 flex w-full max-w-7xl flex-col items-center px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-5 py-1.5 backdrop-blur-xl"
          >
            <span className="font-poppins text-[10px] font-medium tracking-widest text-white/60 uppercase md:text-[12px]">
              Our Gallery
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-poppins mb-4 text-[26px] font-bold tracking-tight text-white md:text-[48px]"
          >
            Our Moments
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-lexend mx-auto max-w-3xl text-sm leading-relaxed font-light text-white md:text-[14px]"
          >
            Real smiles, candid memories, and moments that truly reflect our
            journey together
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {/* Main Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="group relative h-[320px] w-full cursor-pointer overflow-hidden rounded-[20px] border border-white/20 shadow-2xl md:h-[500px] md:rounded-[40px] lg:h-[600px] lg:w-[50%]"
            onClick={() => setSelectedIdx(0)}
          >
            <Image
              src={allImages[0].src}
              alt={allImages[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-[20px] object-cover p-1 transition-transform duration-700 group-hover:scale-105 md:rounded-[40px] md:p-2"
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

          {/* 2x2 Grid of Smaller Images */}
          <div
            className="grid w-full gap-4 md:gap-6 lg:w-[50%]"
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)" }}
          >
            {allImages.slice(1).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative h-[160px] cursor-pointer overflow-hidden rounded-[20px] border border-white/20 shadow-xl md:h-[240px] md:rounded-[40px] lg:h-[290px]"
                style={{ minHeight: "160px" }}
                onClick={() => setSelectedIdx(idx + 1)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="rounded-[20px] object-cover p-1 transition-transform duration-700 group-hover:scale-110 md:rounded-[40px] md:p-2"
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

      {/* Bottom Left Large Glow */}
      <div className="pointer-events-none absolute bottom-[8%] left-[20%] z-1 h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[15%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Bottom Middle Glow */}
      <div className="pointer-events-none absolute bottom-[8%] left-[60%] h-[100px] w-[100px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[140px] sm:w-[140px] sm:blur-[45px] md:h-[170px] md:w-[170px] md:blur-[55px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />

      {/* Bottom Right Glow */}
      <div className="pointer-events-none absolute bottom-[28%] left-[70%] h-[100px] w-[100px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[140px] sm:w-[140px] sm:blur-[45px] md:left-[75%] md:h-[170px] md:w-[170px] md:blur-[55px] lg:h-[200px] lg:w-[200px] lg:blur-[70px]" />
    </section>
  );
};

export default Gallery;

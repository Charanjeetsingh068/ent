"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Footer from "@/components/Footer";

// Assets for Hero
import HeroImage from "@/assets/home/ring.webp"; // Using a premium asset for background

// Gallery Images from folders
// 2026
import gallery26_1 from "@/assets/gallery/26/20260503_113916.webp";
import gallery26_2 from "@/assets/gallery/26/20260503_114108.webp";
import gallery26_3 from "@/assets/gallery/26/IMG-20260504-WA0011.webp";
import gallery26_4 from "@/assets/gallery/26/IMG-20260504-WA0051.webp";
import gallery26_5 from "@/assets/gallery/26/IMG-20260504-WA0064.webp";
import gallery26_6 from "@/assets/gallery/26/1.webp";
import gallery26_7 from "@/assets/gallery/26/2.webp";

// 2025
import gallery25_1 from "@/assets/gallery/25/ekgrah1.webp";
import gallery25_2 from "@/assets/gallery/25/ekgrah2.webp";
import gallery25_3 from "@/assets/gallery/25/ekgrah3.webp";
import gallery25_4 from "@/assets/gallery/25/ekgrah4.webp";

// 2024
import gallery24_1 from "@/assets/gallery/24/10.webp";
import gallery24_2 from "@/assets/gallery/24/11.webp";
import gallery24_3 from "@/assets/gallery/24/12.webp";
import gallery24_4 from "@/assets/gallery/24/13.webp";
import gallery24_5 from "@/assets/gallery/24/2.webp";
import gallery24_6 from "@/assets/gallery/24/4.webp";
import gallery24_7 from "@/assets/gallery/24/5.webp";
import gallery24_8 from "@/assets/gallery/24/9.webp";

const galleryData = [
  {
    year: "2026",
    title: "Current Milestones",
    description:
      "Capturing the latest growth and professional achievements of 2026.",
    images: [
      { src: gallery26_1, alt: "Professional Moment 1" },
      { src: gallery26_2, alt: "Professional Moment 2" },
      { src: gallery26_3, alt: "Professional Moment 3" },
      { src: gallery26_4, alt: "Professional Moment 4" },
      { src: gallery26_5, alt: "Professional Moment 5" },
      { src: gallery26_6, alt: "Professional Moment 6" },
      { src: gallery26_7, alt: "Professional Moment 7" },
    ],
  },
  {
    year: "2025",
    title: "Innovation & Events",
    description:
      "Reliving the breakthrough events and team collaborations of 2025.",
    images: [
      { src: gallery25_1, alt: "Event Highlights 1" },
      { src: gallery25_2, alt: "Event Highlights 2" },
      { src: gallery25_3, alt: "Event Highlights 3" },
      { src: gallery25_4, alt: "Event Highlights 4" },
    ],
  },
  {
    year: "2024",
    title: "Foundation & Journey",
    description:
      "Looking back at the memories that shaped our foundational success in 2024.",
    images: [
      { src: gallery24_1, alt: "Journey 1" },
      { src: gallery24_2, alt: "Journey 2" },
      { src: gallery24_3, alt: "Journey 3" },
      { src: gallery24_4, alt: "Journey 4" },
      { src: gallery24_5, alt: "Journey 5" },
      { src: gallery24_6, alt: "Journey 6" },
      { src: gallery24_7, alt: "Journey 7" },
      { src: gallery24_8, alt: "Journey 8" },
    ],
  },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<{
    src: any;
    alt: string;
    index: number;
    yearIdx: number;
  } | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const handleNext = useCallback(() => {
    if (selectedImage) {
      const year = galleryData[selectedImage.yearIdx];
      const nextIdx = (selectedImage.index + 1) % year.images.length;
      setSelectedImage({
        ...year.images[nextIdx],
        index: nextIdx,
        yearIdx: selectedImage.yearIdx,
      });
    }
  }, [selectedImage]);

  const handlePrev = useCallback(() => {
    if (selectedImage) {
      const year = galleryData[selectedImage.yearIdx];
      const prevIdx =
        (selectedImage.index - 1 + year.images.length) % year.images.length;
      setSelectedImage({
        ...year.images[prevIdx],
        index: prevIdx,
        yearIdx: selectedImage.yearIdx,
      });
    }
  }, [selectedImage]);

  const handleClose = useCallback(() => {
    setSelectedImage(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, handleNext, handlePrev, handleClose]);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  return (
    <main className="flex w-full flex-col bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] text-white">
      {/* Hero Section */}
      <section className="relative flex h-[50vh] w-full flex-col items-center justify-end overflow-hidden bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] sm:h-[60vh]">
        <div className="absolute inset-0 -z-10">
          <Image
            src={HeroImage}
            alt="Gallery Hero"
            fill
            className="object-cover opacity-60"
            priority
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 px-6 text-center"
        >
          <span className="font-poppins mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-6 py-2 text-[12px] font-medium tracking-widest text-blue-400 uppercase backdrop-blur-xl">
            Visual Journey
          </span>
          <h1 className="font-poppins mb-6 text-5xl leading-tight font-bold tracking-tight text-white sm:text-7xl sm:leading-none lg:text-[100px]">
            Gallery
          </h1>
          <p className="font-lexend mx-auto max-w-2xl px-4 text-xs font-light text-white/70 sm:px-0 sm:text-sm md:text-lg">
            Explore the milestones, achievements, and memorable moments that
            define Dovetail Solutions through the years.
          </p>
        </motion.div>
      </section>

      {/* Gallery Sections by Year */}
      <section className="relative w-full bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-20">
        <div className="mx-auto max-w-[1500px] px-6 sm:px-12 md:px-16">
          {galleryData.map((yearSection, yearIdx) => (
            <div key={yearSection.year} className="mb-32 last:mb-0">
              <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="font-poppins text-6xl leading-none font-black text-white/10 sm:text-9xl">
                    {yearSection.year}
                  </h2>
                  <h3 className="font-poppins -mt-6 text-2xl font-bold text-white sm:-mt-8 sm:text-4xl">
                    {yearSection.title}
                  </h3>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="font-lexend max-w-md px-1 text-xs text-white/50 sm:px-0 sm:text-sm"
                >
                  {yearSection.description}
                </motion.p>
              </div>

              {/* Grid System styled like Gallery.tsx */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {yearSection.images.map((img, imgIdx) => (
                  <motion.div
                    key={imgIdx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: imgIdx * 0.05 }}
                    className="group relative h-[250px] cursor-pointer overflow-hidden rounded-[20px] border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-blue-500/50 sm:h-[300px] sm:rounded-[24px]"
                    onClick={() =>
                      setSelectedImage({ ...img, index: imgIdx, yearIdx })
                    }
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="rounded-[24px] object-cover p-2 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="bg-linear-gradient-to-t absolute inset-0 flex items-end from-black/80 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500">
                          <PlusIcon />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-white/80 uppercase">
                          View Moment
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 px-4 backdrop-blur-2xl"
            onClick={handleClose}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 z-110 text-white/50 transition-colors hover:text-white sm:top-10 sm:right-10"
              onClick={handleClose}
            >
              <X size={32} className="sm:h-[40px] sm:w-[40px]" />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-2 z-110 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-all hover:bg-white/10 hover:text-white sm:left-10 sm:h-20 sm:w-20"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
            >
              <ChevronLeft size={30} className="sm:h-[40px] sm:w-[40px]" />
            </button>

            <button
              className="absolute right-2 z-110 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-all hover:bg-white/10 hover:text-white sm:right-10 sm:h-20 sm:w-20"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
            >
              <ChevronRight size={30} className="sm:h-[40px] sm:w-[40px]" />
            </button>

            {/* Image Container */}
            <div
              className="relative flex h-[80vh] w-full max-w-6xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedImage.yearIdx}-${selectedImage.index}`}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    className="object-contain"
                  />

                  {/* Info Overlay in Modal */}
                  <div className="absolute -bottom-16 left-1/2 w-full -translate-x-1/2 text-center">
                    <p className="font-poppins mb-1 text-lg font-bold text-white">
                      {galleryData[selectedImage.yearIdx].year} • Moment{" "}
                      {selectedImage.index + 1}
                    </p>
                    <p className="font-lexend text-sm tracking-widest text-white/40 uppercase">
                      Moment {selectedImage.index + 1} /{" "}
                      {galleryData[selectedImage.yearIdx].images.length}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />

      <style jsx global>{`
        .font-poppins {
          font-family: var(--font-poppins), sans-serif;
        }
        .font-lexend {
          font-family: var(--font-lexend-tera), sans-serif;
        }
      `}</style>
    </main>
  );
}

function PlusIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 1V13M1 7H13"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

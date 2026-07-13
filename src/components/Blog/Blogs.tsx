"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { blogPosts } from "@/constants/blogs";

const categories = [
  "All Research",
  "IT Services",
  "Digital Marketing",
  "Education",
];

export default function Blogs() {
  const [activeTab, setActiveTab] = React.useState("All Research");
  const [currentPage, setCurrentPage] = React.useState(1);
  const POSTS_PER_PAGE = 9;

  const filteredBlogs = activeTab === "All Research" 
    ? blogPosts 
    : blogPosts.filter(post => post.tags?.includes(activeTab));

  // Reset to first page when category changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);
  const currentBlogs = filteredBlogs.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8">
      {/* Dynamic Background Blobs */}
      <div className="pointer-events-none absolute top-[10%] -left-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[10%] h-[700px] w-[700px] rounded-full bg-cyan-600/10 blur-[180px]" />
      <div className="pointer-events-none absolute top-[40%] left-[20%] h-[500px] w-[500px] rounded-full bg-indigo-600/5 blur-[120px]" />

      <div className="mx-auto max-w-[1521px] px-6 sm:px-12 md:px-16 lg:px-12">
        {/* Header Section */}
        <div className="mb-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-6 flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 backdrop-blur-xl"
          >
            <span className="font-poppins p-1 text-[10px] font-semibold text-white sm:text-xs">
              Our Blogs
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-poppins mb-8 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[48px]"
          >
            Explore Tally, IT, and Digital Marketing Insights
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-lexend max-w-4xl text-[12px] leading-relaxed font-medium text-white sm:text-[14px] lg:text-[14px]"
          >
            Stay updated with fresh insights, expert tips, and useful knowledge
            related to Tally, IT services, and digital marketing trends.
          </motion.p>
        </div>

        {/* Categories Tab System */}
        <div className="mb-20 flex flex-wrap justify-center gap-3 px-2 md:gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`font-poppins rounded-full border px-6 py-2.5 text-xs font-medium backdrop-blur-md transition-all duration-300 ${
                activeTab === cat
                  ? "font-poppins scale-105 cursor-pointer border-white bg-[#021B2F] text-[12px] font-bold text-white shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                  : "font-poppins cursor-pointer border-white/10 bg-white/5 text-[12px] font-bold text-white hover:border-white/20 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Interactive Grid */}
        {currentBlogs.length > 0 ? (
          <motion.div
            key={`grid-${activeTab}-${currentPage}-${currentBlogs.length}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-3"
          >
            {currentBlogs.map((post) => (
              <motion.div
                key={post.id}
                variants={itemVariants}
                whileHover={{ y: -12 }}
                className="z-1 rounded-[6px] border border-white/20 bg-white/5 p-1 backdrop-blur-[2px]"
              >
                <Link
                  href={`/blogs/${post.blogLink || post.id}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[6px] border border-white/10 bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_50%,#367FC1_100%)] p-2 backdrop-blur-sm transition-all duration-500 hover:border-white/20"
                >
                  {/* Image Container with Overlay Features */}
                  <div className="relative h-[260px] w-full overflow-hidden bg-slate-900">
                    <Image
                      src={post.blogImage || "/assets/blog/placeholder.webp"}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0a0f1d] via-transparent to-transparent opacity-60" />

                    {/* Category Interaction Pill */}
                    <div className="absolute top-5 left-5">
                      <span className="rounded-full border border-white/20 bg-[#021B2F]/40 px-3.5 py-1.5 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                        {post.tags ? post.tags.split(',')[0] : 'Blog'}
                      </span>
                    </div>
                  </div>

                  {/* Enhanced Content Body */}
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-poppins line-clamp-2 pt-6 text-[22px] leading-[1.3] font-bold text-black transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="font-poppins line-clamp-3 text-[12px] leading-relaxed font-medium text-[#434653]">
                      {post.description}
                    </p>

                    {/* Aesthetic Card Footer */}
                    <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-6">
                      <div className="flex flex-col">
                        <span className="font-poppins text-[12px] font-bold text-[#464646]">
                          {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'New'}
                        </span>
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center text-[#213A95]">
                        <ChevronRight size={22} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="py-20 text-center text-white/50 text-xl font-medium">
            {blogPosts.length === 0 ? "Loading latest insights..." : "No blogs found in this category."}
          </div>
        )}

        {/* Premium Pagination Component */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2.5 pb-4 sm:gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/5 text-white transition-all duration-300 ${
                currentPage === 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)]"
              }`}
            >
              <ChevronLeft size={22} />
            </motion.button>

            <div className="flex items-center gap-2 sm:gap-3">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <motion.button
                  key={num}
                  onClick={() => setCurrentPage(num)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`font-poppins h-12 w-12 rounded-full text-[15px] font-semibold transition-all duration-500 ${
                    currentPage === num
                      ? "scale-110 bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] text-white shadow-[0_0_25px_rgba(33, 58, 149,0.5)]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {num}
                </motion.button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/5 text-white transition-all duration-300 ${
                currentPage === totalPages ? "opacity-30 cursor-not-allowed" : "hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)]"
              }`}
            >
              <ChevronRight size={22} />
            </motion.button>
          </div>
        )}
      </div>

      {/* Small Top Left */}
      <div className="pointer-events-none absolute top-[6%] left-[18%] z-1 h-[80px] w-[80px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[35px] sm:h-[110px] sm:w-[110px] sm:blur-[45px] md:h-[130px] md:w-[130px] md:blur-[55px] lg:h-[150px] lg:w-[150px] lg:blur-[70px]" />

      {/* Large Top Right */}
      <div className="pointer-events-none absolute top-[15%] left-[55%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:left-[60%] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[68%] md:h-[330px] md:w-[330px] md:blur-[65px] lg:left-[85%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

      {/* Bottom Center Glow */}
      <div className="pointer-events-none absolute top-[60%] left-[60%] h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[45px] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:h-[330px] md:w-[330px] md:blur-[65px] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />
    </section>
  );
}

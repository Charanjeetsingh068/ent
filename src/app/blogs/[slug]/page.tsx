"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Footer from "@/components/Footer";
import { useParams } from "next/navigation";
import { blogPosts } from "@/constants/blogs";

// Assets
import HeroImage from "../../../assets/joint-ventures/hero.webp";

export default function BlogDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;

  const blog = blogPosts.find((p) => p.blogLink === slug);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  if (!blog) {
    return (
      <main className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] text-white">
        <h1 className="font-poppins text-4xl font-bold">Blog Not Found</h1>
        <p className="text-white/80">
          The blog you are looking for does not exist or has been removed.
        </p>
      </main>
    );
  }

  return (
    <main className="flex w-full flex-col overflow-hidden text-white">
      {/* Hero Section */}
      <section className="relative flex h-screen w-full flex-col overflow-hidden sm:h-[763px]">
        <div className="absolute inset-0 -z-20">
          <Image
            src={blog.coverImage || blog.blogImage || HeroImage}
            alt={blog.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-end px-6 pb-16 sm:px-12 sm:pb-10 md:px-10 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[1520px]"
          >
            <motion.div variants={itemVariants} className="mb-4">
              <span className="font-poppins inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-md">
                {blog.tags ? blog.tags.split(",")[0] : "Blog"}
              </span>
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="font-poppins mb-6 max-w-4xl text-3xl leading-tight font-bold sm:mb-8 sm:text-5xl lg:text-[48px]"
            >
              {blog.title}
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="font-poppins mb-4 line-clamp-3 max-w-5xl text-sm leading-relaxed text-white/80 sm:text-[14px]"
            >
              {blog.description}
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-4"
            >
              <span className="font-poppins text-[12px] font-bold tracking-widest text-white uppercase">
                {blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString()
                  : "New"}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-8 sm:py-16">
        {/* Decorative Background Globs */}
        <div className="pointer-events-none absolute top-[5%] left-[5%] h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px]" />
        <div className="pointer-events-none absolute top-[15%] left-[75%] h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px]" />
        <div className="pointer-events-none absolute top-[30%] left-[5%] h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px]" />
        <div className="pointer-events-none absolute top-[50%] left-[85%] h-[400px] w-[400px] rounded-full bg-[#367FC1] blur-[70px]" />

        <div className="relative z-10 mx-auto max-w-[1500px] px-2 sm:px-4">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="prose prose-invert prose-lg font-poppins max-w-none text-white/90"
          >
            <div
              className="quill-content space-y-6"
              dangerouslySetInnerHTML={{
                __html: (
                  blog.content || "<p>No content available.</p>"
                ).replace(/&nbsp;/g, " "),
              }}
            />
          </motion.article>
        </div>

        {/* Custom CSS for Quill content rendering */}
        <style jsx global>{`
          .quill-content, 
          .quill-content * { 
            color: white !important; 
          }
          .quill-content h1 { font-size: 2.5rem; font-weight: bold; margin-top: 2rem; }
          .quill-content h2 { font-size: 2rem; font-weight: bold; margin-top: 2rem; }
          .quill-content h3 { font-size: 1rem; font-weight: normal; margin-top: 1rem; }
          .quill-content p, .quill-content div { font-size: 16px; line-height: 1.8; margin-bottom: 1.2rem; }
          .quill-content ul { list-style-type: disc; padding-left: 2rem; margin-bottom: 1.2rem; }
          .quill-content ol { list-style-type: decimal; padding-left: 2rem; margin-bottom: 1.2rem; }
          .quill-content li { margin-bottom: 0.5rem; }
          .quill-content a, .quill-content a * { color: #3b82f6 !important; text-decoration: underline; }
          .quill-content img { border-radius: 12px; max-width: 100%; height: auto; margin: 2rem 0; }
          .quill-content blockquote { border-left: 4px solid #3b82f6; padding-left: 1rem; font-style: italic; opacity: 0.8; }
        `}</style>
      </section>

      <Footer />
    </main>
  );
}

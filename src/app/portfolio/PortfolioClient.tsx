"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { ChevronLeft, ChevronRight } from "lucide-react";

// Import Asset
import HeroBg from "../../assets/portfolio/hero.webp";
import TallyDemo from "../../assets/portfolio/demo/tally.png";

// Import Real Project Images
import PharmaDoveImg from "../../assets/projects/dovepharma.png";
import NeerajImg from "../../assets/projects/ntc.png";
import SidigiqorImg from "../../assets/projects/sidigiqor.png";
import SouttImg from "../../assets/projects/soutt.png";
import BioposhImg from "../../assets/projects/bioposh.png";
import IagsImg from "../../assets/projects/iags.png";
import KharifImg from "../../assets/projects/kharif.png";
import VeneziaImg from "../../assets/projects/venezia.png";
import MeadowviewImg from "../../assets/projects/meadow.png";
import DermiaImg from "../../assets/projects/dermia.png";
import BohoblissImg from "../../assets/projects/bohobliss.png";
import CavalryImg from "../../assets/projects/cavalry.png";
import DrishtiImg from "../../assets/projects/drishti.png";
import GhungreesImg from "../../assets/projects/ghungrees.png";
import ScaleeImg from "../../assets/projects/scalee.png";
import SmtImg from "../../assets/projects/smt.png";
import YogImg from "../../assets/projects/yog.png";
import ApnaImg from "../../assets/projects/apnaghar.webp";
import BioImg from "../../assets/projects/biobot.webp";
import CBImg from "../../assets/projects/cb.webp";
import DaviaImg from "../../assets/projects/davia.webp";
import SkyImg from "../../assets/projects/sky.webp";
import BollywoodImg from "../../assets/projects/bollywood.png"

import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/Services/FAQSection";
import CTAButton from "@/components/ui/CTAButton";
import Brands from "@/components/Brand";

const categories = ["All Projects", "IT", "Digital Marketing"];

const projectsData = [
  {
    id: 1,
    title: "Pharma Dove Bazaar",
    description:
      "A comprehensive pharmaceutical e-commerce platform designed for seamless B2B and B2C medical supply distribution with integrated inventory management.",
    image: PharmaDoveImg,
    category: "IT",
    details: "E-Commerce & Pharmaceutical Distribution",
    link: "#",
  },
  {
    id: 2,
    title: "Shimla Manali Tourism",
    description:
      "Shimla Manali Tourism is a trusted Himachal-based travel platform dedicated to creating authentic and memorable mountain experiences. With deep local expertise, personalized tour planning, and complete travel assistance, the company offers carefully curated journeys across Shimla, Manali, and other scenic destinations of Himachal Pradesh.",
    image: SmtImg,
    category: "IT",
    details: "Enterprise Tech Solutions",
    link: "#",
  },
  {
    id: 3,
    title: "Kharif Stores",
    description:
      "Kharif is a premium agro-product ecommerce brand specialising in high-quality rice and tea sourced from trusted Indian farms. Their offerings include aromatic basmati and non-basmati rice varieties alongside refreshing herbal, green, and classic teas — all selected for purity and flavour.",
    image: KharifImg,
    category: "IT",
    details: "Organic Marketplace & International Export",
    link: "#",
  },
  {
    id: 4,
    title: "Venezia Jewels",
    description:
      "Venezia Jewels is an online luxury jewellery store inspired by global craftsmanship and elegant design. It offers curated rings, earrings, pendants, and accessories crafted with diamonds, gold, and precious stones, combining tradition with modern aesthetics.",
    image: VeneziaImg,
    category: "IT",
    details: "Luxury Jewelry E-Commerce & Retail",
    link: "#",
  },
  {
    id: 5,
    title: "Sidigiqor Technology",
    description:
      "Sidigiqor Technologies is a professionally designed corporate technology website developed to showcase the company’s expertise in IT infrastructure, cybersecurity, software development, AI/ML solutions, blockchain, chatbot development, and digital transformation services.",
    image: SidigiqorImg,
    category: "IT",
    details: "IT Infrastructure, Cybersecurity & Web Development",
    link: "#",
  },
  {
    id: 6,
    title: "Soutt Networking",
    description:
      "Soutt Technologies stands at the forefront of intelligent system integration by creating secure, scalable, and high-performance technology ecosystems tailored for evolving business environments.",
    image: SouttImg,
    category: "IT",
    details: "Next-Gen Networking & Technology Solutions",
    link: "#",
  },
  {
    id: 7,
    title: "Neeraj Trading",
    description:
      "The website was created with a clean, modern, and user-friendly interface to effectively highlight the company’s products, services, industry experience, and technology solutions. From attendance management systems and security solutions to client-focused service offerings, the platform delivers a structured and informative digital presence optimized for mobile, tablet, and desktop devices.",
    image: NeerajImg,
    category: "IT",
    details: "Global Trading & Supply Chain Management",
    link: "#",
  },
  {
    id: 8,
    title: "IAGS Export",
    description:
      "The website was developed with a clean, elegant, and nature-inspired design approach to reflect the authenticity and heritage of the brand. From highlighting handpicked tea collections and quality rice products to presenting the brand story, values, and sustainable farming practices, the platform delivers a seamless and engaging digital experience across all devices.",
    image: IagsImg,
    category: "IT",
    details: "Export Management & Food Supply Chain",
    link: "#",
  },
  {
    id: 9,
    title: "Meadow View",
    description:
      "The website was designed with a calm, elegant, and user-friendly interface that reflects the peaceful atmosphere of the homestay and its surrounding mountain landscapes. From showcasing cozy accommodations and scenic views to highlighting the homestay experience, amenities, and local surroundings, the platform creates a warm and immersive digital presence for travelers seeking comfort and relaxation in nature.",
    image: MeadowviewImg,
    category: "IT",
    details: "Hospitality, Homestays & Tourism",
    link: "#",
  },
  {
    id: 10,
    title: "Dermia Conticare",
    description:
      "Dermia Conticare is a skincare & personal care brand offering products for dermal health, beauty, and everyday self-care. Their range includes cleansers, moisturisers, serums, and targeted treatments.",
    image: DermiaImg,
    category: "IT",
    details: "Skincare, Healthcare & Cosmetics",
    link: "#",
  },
  {
    id: 11,
    title: "Bioposh",
    description:
      "A healthcare and wellness platform dedicated to promoting healthy lifestyles through premium products and integrated wellness tracking.",
    image: BioposhImg,
    category: "IT",
    details: "Healthcare, Wellness & Fitness",
    link: "#",
  },
  {
    id: 12,
    title: "BohoBliss",
    description:
      "Boho Bliss offers a unique off-road camping experience near Solan at Ashwini Khad, surrounded by mountains, rivers, and untouched nature. The website captures the thrill of adventure while showcasing off-road trails, campsite facilities, food offerings, and hospitality.",
    image: BohoblissImg,
    category: "IT",
    details: "Social Media Strategy & Brand Identity",
    link: "#",
  },
  {
    id: 13,
    title: "Cavalry",
    description:
      "By Cavalry is a premium perfume brand offering thoughtfully crafted fragrances designed for modern lifestyles. The website highlights signature scents, detailed fragrance notes, and a refined brand identity that reflects elegance and confidence. We developed a visually rich and conversion-focused platform to enhance product discovery, storytelling, and seamless online purchasing.",
    image: CavalryImg,
    category: "IT",
    details: "Brand Building & Digital Outreach",
    link: "#",
  },
  {
    id: 14,
    title: "Drishti",
    description:
      "Drishti Industries Private Limited is a leading manufacturer and wholesaler of roofing and construction solutions. We specialize in color-coated roofing sheets designed to enhance aesthetics while offering strong protection against harsh weather. Our product range includes color-coated coils, L corners, gutters, and crimping sheets, all crafted for durability and precision.",
    image: DrishtiImg,
    category: "IT",
    details: "Performance Marketing & SEO",
    link: "#",
  },
  {
    id: 15,
    title: "Ghungrees",
    description:
      "Ghungree’s Hotel is a scenic hospitality destination nestled in the lower Shivalik hills of Kandaghat, Himachal Pradesh, along the popular Chail road. Located close to Shimla, Chandigarh, and the historic Kandaghat Heritage Railway Station, the hotel offers both convenience and natural charm.",
    image: GhungreesImg,
    category: "IT",
    details: "Content Marketing & Influencer",
    link: "#",
  },
  {
    id: 16,
    title: "Scalee",
    description:
      "Scalee Technologies is a next-generation sales and implementation engine for B2B software organizations. The company manages the entire software lifecycle — from sales enablement and implementation to post-deployment support.",
    image: ScaleeImg,
    category: "IT",
    details: "Growth Hacking & Lead Generation",
    link: "#",
  },
  {
    id: 17,
    title: "Yog Yatra",
    description:
      "Yog Yatra is a wellness platform dedicated to promoting holistic health through yoga and mindful living. Offering carefully designed courses for beginners and experienced practitioners, the brand focuses on balance, strength, and inner peace.",
    image: YogImg,
    category: "IT",
    details: "Community Engagement",
    link: "#",
  },
  {
    id: 18,
    title: "Apnaa Ghar",
    description:
      "We manage social media and lead generation for ApnaGhar, focusing on increasing brand visibility and generating high-quality property inquiries. Our strategy includes project-focused content, listings highlights, and consistent audience engagement. Through targeted lead campaigns, we attract genuine buyers and investors.",
    image: ApnaImg,
    category: "Digital Marketing",
    details: "Community Engagement",
    link: "#",
  },
  {
    id: 19,
    title: "Biobot Lifesciences",
    description:
      "We manage SEO for BioBot Lifescience to improve online visibility and organic search rankings in the pharmaceutical sector. Our strategy includes keyword optimization, on-page improvements, and technical SEO enhancements. By creating SEO-focused content and optimizing site structure, we attract relevant and high-intent traffic.",
    image: BioImg,
    category: "Digital Marketing",
    details: "Community Engagement",
    link: "#",
  },
  {
    id: 20,
    title: "SkyWays Healthcare",
    description:
      "We manage digital marketing for Skyways Healthcare to strengthen their presence in the pharmaceutical sector and promote their PCD franchise and third-party manufacturing services through strategic campaigns. Our services include Meta Ads management, social media marketing, creative reels, product-focused post creatives, and targeted lead generation strategies.",
    image: SkyImg,
    category: "Digital Marketing",
    details: "Community Engagement",
    link: "#",
  },
  {
    id: 21,
    title: "Daviate Healthcare",
    description:
      "We manage digital marketing for Daviate Healthcare to promote their third-party pharmaceutical manufacturing services and strengthen their brand presence in the healthcare industry. Our strategy includes Meta Ads management, social media marketing, creative reels, product-focused post creatives, and targeted lead generation campaigns.",
    image: DaviaImg,
    category: "Digital Marketing",
    details: "Community Engagement",
    link: "#",
  },
  {
    id: 22,
    title: "C.B. Healthcare",
    description:
      "We manage digital marketing for CB Healthcare to enhance their pharmaceutical brand presence and promote their third-party manufacturing services through targeted digital campaigns. Our services include Meta Ads management, social media marketing, creative reels, product-based post creatives, and lead generation strategies tailored for the pharma sector.",
    image: CBImg,
    category: "Digital Marketing",
    details: "Community Engagement",
    link: "#",
  },
  {
    id: 23,
    title: "Bollywood Spices",
    description:
      "We manage social media marketing for Bollywood Spices to strengthen their digital presence and maintain a visually engaging brand identity across platforms. Our services include social media management, page grid planning, highlight management, creative post designs, reel content strategies, and overall account management activities.",
    image: BollywoodImg,
    category: "Digital Marketing",
    details: "Community Engagement",
    link: "#",
  },
];

export default function PortfolioClient() {
  const [activeTab, setActiveTab] = useState("All Projects");
  const [currentPage, setCurrentPage] = useState(1);
  const [focusedProject, setFocusedProject] = useState(projectsData[0]);
  const PROJECTS_PER_PAGE = 5;

  const filteredProjects =
    activeTab === "All Projects"
      ? projectsData
      : projectsData.filter((project) => project.category === activeTab);

  // Reset to first page and reset focus when category changes
  React.useEffect(() => {
    setCurrentPage(1);
    if (filteredProjects.length > 0) {
      setFocusedProject(filteredProjects[0]);
    }
  }, [activeTab]);

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const currentProjects = filteredProjects.slice(
    (currentPage - 1) * PROJECTS_PER_PAGE,
    currentPage * PROJECTS_PER_PAGE,
  );

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    const pageProjects = filteredProjects.slice(
      (clamped - 1) * PROJECTS_PER_PAGE,
      clamped * PROJECTS_PER_PAGE,
    );
    if (pageProjects.length > 0) setFocusedProject(pageProjects[0]);
  };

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

  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative flex min-h-screen w-full flex-col overflow-hidden">
        {/* Hero Background & Overlays */}
        <div className="absolute inset-0">
          <Image
            src={HeroBg}
            alt="Hero Background"
            fill
            sizes="100vw"
            className="object-cover"
            priority
            loading="eager"
          />
        </div>

        {/* Hero Content */}
        <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-center px-6 pt-[150px] pb-8 sm:justify-end sm:px-12 sm:pb-16 md:px-16 md:pt-0 lg:px-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-poppins mb-4 text-3xl leading-[1.3] font-bold tracking-[0.08em] text-white sm:text-4xl md:text-4xl lg:text-[50px]"
            >
              Showcasing Innovation, Creativity & Digital Excellence
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              variants={itemVariants}
              className="font-lexend mb-6 max-w-5xl text-[10px] leading-relaxed font-medium tracking-wide text-white sm:text-[12px] lg:text-[12px]"
            >
              Explore our portfolio of cutting-edge digital solutions crafted to
              help businesses grow, innovate, and lead in the modern digital
              era. From enterprise software and HRMS platforms to pharma
              solutions, ERP systems, education technology, and modern web
              experiences every project reflects our commitment to performance,
              design, and innovation.
            </motion.p>

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5"
            >
              <CTAButton href="/contact-us" variant="primary">
                Get in Touch
              </CTAButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <Brands />

      {/* Project Showcase Section */}
      <section
        id="portfolio-showcase"
        className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] py-16"
      >
        <div className="relative z-10 mx-auto max-w-[1521px] px-6 sm:px-12 md:px-16 lg:px-12">
          {/* Section Header */}
          <div className="mb-16 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1 backdrop-blur-xl"
            >
              <span className="font-poppins text-[10px] font-semibold tracking-wider text-white uppercase">
                Featured Projects
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-poppins mb-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            >
              Innovative Solutions Designed for Real Business Impact
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-lexend max-w-full text-[12px] leading-relaxed text-white sm:text-[14px]"
            >
              Explore a collection of modern digital solutions crafted to solve
              real-world business challenges across multiple industries. From
              HRMS platforms and ERP systems to pharma solutions, education
              technology, and enterprise software — each project reflects our
              focus on innovation, performance, scalability, and user
              experience.
            </motion.p>
          </div>

          {/* Category Filters */}
          <div className="mb-12 flex flex-wrap justify-center gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`font-poppins rounded-full border px-6 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  activeTab === cat
                    ? "border-white bg-[#021B2F] text-white shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                    : "border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Grid */}
          <div className="relative mx-auto flex w-full max-w-[1370px] justify-center rounded-[20px] border border-white/20 bg-white/5 p-2 backdrop-blur-[5px]">
            <div className="grid grid-cols-1 gap-2 lg:grid-cols-12">
              {/* Large Focused Card */}
              <div className="col-span-1 lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.a
                    href={focusedProject.link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={focusedProject.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="group relative flex h-full min-h-[350px] flex-col overflow-hidden rounded-[20px] border border-white/20 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-white/40 sm:min-h-[500px] lg:min-h-[650px]"
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-4 p-5 sm:mb-6 sm:p-8 lg:mb-8 lg:p-12">
                        <h3 className="font-poppins mb-3 text-xl leading-tight font-bold text-white sm:text-3xl sm:mb-4 lg:text-5xl">
                          {focusedProject.title}
                        </h3>
                        <p className="font-opensans max-w-xl text-[12px] text-white sm:text-[14px] lg:text-[16px]">
                          {focusedProject.description}
                        </p>
                      </div>

                      <div className="rounded-[0 0 20px 20px] relative mt-auto h-[180px] w-full overflow-hidden shadow-2xl sm:h-[300px] lg:h-[600px]">
                        <Image
                          src={focusedProject.image}
                          alt={focusedProject.title}
                          fill
                          priority
                          loading="eager"
                          className="object-cover object-top transition-all duration-4000 ease-in-out group-hover:object-bottom"
                        />
                      </div>
                    </div>
                  </motion.a>
                </AnimatePresence>
              </div>

              {/* Smaller Cards Grid */}
              <div className="col-span-1 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-6 lg:grid-rows-2">
                {currentProjects
                  .filter((p) => p.id !== focusedProject.id)
                  .map((project, idx) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ y: -8, scale: 1.02 }}
                      onClick={() => {
                        setFocusedProject(project);
                        document
                          .getElementById("portfolio-showcase")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10"
                    >
                      <div className="mb-2 p-3 sm:mb-4 sm:p-4 lg:mb-6 lg:p-6">
                        <h4 className="font-poppins mb-1 text-xs font-bold text-white transition-colors group-hover:text-blue-300 sm:mb-2 sm:text-sm lg:mb-3 lg:text-xl">
                          {project.title}
                        </h4>
                        <p className="font-opensans line-clamp-2 text-[10px] leading-relaxed text-white sm:text-[12px]">
                          {project.details}
                        </p>
                      </div>
                      <div className="rounded-[0 0 20px 20px] relative mt-auto h-[100px] w-full overflow-hidden shadow-lg sm:h-[150px] lg:h-[250px]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          priority
                          loading="eager"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/0" />
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3 sm:mt-16 sm:gap-4 lg:mt-24">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white transition-all duration-300 sm:h-12 sm:w-12 ${
                  currentPage === 1
                    ? "cursor-not-allowed opacity-20"
                    : "hover:border-white hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)]"
                }`}
              >
                <ChevronLeft size={18} className="sm:hidden" />
                <ChevronLeft size={22} className="hidden sm:block" />
              </motion.button>

              <div className="flex items-center gap-2 sm:gap-3">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <motion.button
                      key={num}
                      onClick={() => goToPage(num)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`font-poppins h-9 w-9 rounded-full text-[13px] font-semibold transition-all duration-500 sm:h-12 sm:w-12 sm:text-[15px] ${
                        currentPage === num
                          ? "scale-110 bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)] text-white shadow-[0_0_25px_rgba(33, 58, 149,0.5)]"
                          : "border border-white/5 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {num}
                    </motion.button>
                  ),
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white transition-all duration-300 sm:h-12 sm:w-12 ${
                  currentPage === totalPages
                    ? "cursor-not-allowed opacity-20"
                    : "hover:border-white hover:bg-[linear-gradient(180deg,#367FC1_0%,#000000_100%)]"
                }`}
              >
                <ChevronRight size={18} className="sm:hidden" />
                <ChevronRight size={22} className="hidden sm:block" />
              </motion.button>
            </div>
          )}
        </div>
      </section>

      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

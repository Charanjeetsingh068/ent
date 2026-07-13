"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

// Import Logo Assets
import logo1 from "../assets/home/svg/1.png";
import logo2 from "../assets/home/svg/2.png";
import logo3 from "../assets/home/svg/3.png";
import logo4 from "../assets/home/svg/4.png";
import logo5 from "../assets/home/svg/5.png";
import logo6 from "../assets/home/svg/6.png";
import logo7 from "../assets/home/svg/7.png";
import logo8 from "../assets/home/svg/8.png";
import logo9 from "../assets/home/svg/9.png";
import logo10 from "../assets/home/svg/10.png";
import logo11 from "../assets/home/svg/11.png";
import logo12 from "../assets/home/svg/12.png";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = dynamic<any>(() => import("react-slick"), {
  ssr: false,
});

const baseLogos = [
  {
    logo: logo1,
    name: "MIA : MOU (Memorandum of Understanding)",
    desc: "We have an established Memorandum of Understanding (MOU) with MIA, through which we collaborate to enhance student development, skill-building, and industry exposure. This partnership enables us to structure training programs, workshops, and practical learning experiences that prepare students for real-world professional environments. Our joint initiatives focus on bridging academic knowledge with industry requirements, ensuring students gain hands-on skills that support their career growth.",
  },
  {
    logo: logo2,
    name: "Navodhaya",
    desc: "Navodaya is a government-supported residential education system in which students are selected after completing the 5th class and are provided full sponsorship by the government until the 12th class. This initiative ensures that deserving students receive quality education, accommodation, and holistic development at no cost. We have also provided training under an official MOU (Memorandum of Understanding), enabling us to deliver skill-based programs that support student growth and career readiness. The system is designed to uplift students from rural and underprivileged backgrounds by offering strong academic foundations and a supportive learning environment.",
  },
  {
    logo: logo3,
    name: "ITI",
    desc: "Industrial Training Institutes (ITI) offer practical, skill-focused vocational courses immediately after the 10th class, covering trades such as plumbing, electrical work, and various technical disciplines. These programs typically span one to two years and are considered equivalent to pursuing 12th in terms of future opportunities. Students securing 70% and above generally qualify for 30–40 allocated seats in specialized trades. We have signed an MOU (Memorandum of Understanding) with ITI institutions as well, allowing us to provide structured skill-development training that enhances employability and prepares students for industry-ready roles.",
  },
  {
    logo: logo4,
    name: "SSA Punjab & Haryana",
    desc: "Under the SSA program, both Punjab and Haryana implemented a mission-mode accounting system that replaced traditional, scattered record-keeping. By centralizing all financial data through Tally, long-standing issues related to data fragmentation, delayed reporting, and inconsistencies were fully resolved. The departments now benefit from real-time financial visibility, accurate dashboards, and a unified system that supports faster audits, transparent fund utilization, and seamless coordination across districts.",
  },
  {
    logo: logo5,
    name: "Punjab Education Board",
    desc: "The Punjab Education Board was facing serious challenges at district levels due to book-purchase mis-records and inaccurate stock entries. To address this, a specially customized Tally solution was developed to bring complete clarity to inventory data. This solution provided real-time stock status, minimized manual errors, streamlined book distribution, and enabled the board to maintain accurate records across all district offices with improved accountability.",
  },
  {
    logo: logo6,
    name: "Haryana State Warehousing Corporation",
    desc: "Previously, much of the operational communication and coordination within the corporation was dependent on WhatsApp-based informal processes, leading to inefficiency and lack of proper documentation. Through system-driven workflow structuring and improved data handling mechanisms, operations were transformed into a more organized, transparent, and trackable process—reducing dependencies on manual follow-ups and ensuring smoother coordination between departments.",
  },
  {
    logo: logo7,
    name: "Women & Child Welfare Department",
    desc: "The department faced challenges with data synchronization and visibility across multiple units. A simple yet powerful Tally-based syncing tool was deployed to automate reporting and consolidate scattered information. This enabled smooth inter-departmental coordination, accurate data tracking, and faster report generation, ensuring that welfare schemes and initiatives could be monitored more effectively.",
  },
  {
    logo: logo8,
    name: "CGC Landran",
    desc: "In CGC Landran, we regularly conduct training batches aimed at building students’ domain-specific and professional skills. Our modules cover practical learning, hands-on tools, communication development, and job-oriented training, ensuring students receive the right exposure to excel in various career paths. The focus remains on delivering value through interactive sessions and industry-aligned teaching methods.",
  },
  {
    logo: logo9,
    name: "Arena Info Solutions",
    desc: "Our collaboration with Arena Info Solutions focuses on delivering skill-based training programs across multiple platforms, ensuring students receive a strong foundation in digital tools, creative software, marketing technologies, and industry-relevant applications. The training modules are designed to enhance practical knowledge and provide hands-on learning experiences, helping students become career-ready with specialized, future-focused skills.",
  },
  {
    logo: logo10,
    name: "Himachal Pradesh University",
    desc: "In Himachal, we provide comprehensive 45-day training programs designed to equip students with essential technical, marketing, and professional skills. These programs are structured to offer a blend of practical knowledge, industry insights, and hands-on project experience. The training helps participants develop confidence, improve employability, and gain the expertise needed to start their careers effectively.",
  },
  {
    logo: logo11,
    name: "Chitkara University (8 Years of BBA Skill Development)",
    desc: "For the past eight years, Entec Media has been actively working with Chitkara University to upgrade the skills of BBA students through practical training and industry-oriented sessions. Our long-term association focuses on building students’ competencies in marketing, sales, digital skills, communication, and corporate readiness. Through regular workshops, live projects, and performance-driven modules, we help students gain confidence, industry exposure, and the capabilities required to excel in the competitive professional world.",
  },
  {
    logo: logo12,
    name: "Chandigarh University (MOU-Based Batches)",
    desc: "At Chandigarh University, we operate dedicated MOU-based batches where we provide structured training programs aligned with the university’s academic vision. These batches include sessions on marketing, digital media, communication, sales, and professional development, helping students gain essential skills beyond classroom learning. Our collaborative approach ensures that students are prepared to meet industry expectations with confidence and competence.",
  },
];

const logos = [...baseLogos, ...baseLogos, ...baseLogos];

export default function Brands() {
  const [slidesToShow, setSlidesToShow] = React.useState(10);
  const [selectedBrand, setSelectedBrand] = React.useState<any>(null);

  React.useEffect(() => {
    const updateSlides = () => {
      const width = window.innerWidth;
      if (width < 480) setSlidesToShow(2);
      else if (width < 768) setSlidesToShow(3);
      else if (width < 1024) setSlidesToShow(5);
      else if (width < 1440) setSlidesToShow(7);
      else setSlidesToShow(8);
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => {
      window.removeEventListener("resize", updateSlides);
    };
  }, []);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 5000, // Smooth continuous speed
    cssEase: "linear",
    pauseOnHover: true,
  };

  return (
    <section className="relative overflow-hidden bg-white pt-20 pb-[120px]">
      
      {/* Heading Title & Subheading */}
      <div className="mb-14 px-6 text-center max-w-[800px] mx-auto">
        <h3 className="font-poppins text-[28px] sm:text-[36px] font-bold text-[#111827] tracking-tight mb-3">
          Trusted By Businesses Worldwide
        </h3>
        <p className="font-poppins text-[14px] sm:text-[16px] text-[#6B7280] leading-relaxed">
          Helping startups, SMEs and enterprises scale digitally with reliable solutions.
        </p>
      </div>

      {/* Marquee Slider Wrapper */}
      <div className="brands-slider-wrapper w-full px-6 max-w-[1440px] mx-auto">
        <div className="py-4 select-none">
          <Slider {...settings}>
            {logos.map((brand, index) => (
              <div key={index} className="px-3">
                <div
                  className="flex h-[110px] items-center justify-center rounded-[20px] bg-slate-50/50 hover:bg-slate-50 border border-[#E7EEF7] cursor-pointer transition-all duration-300"
                  onClick={() => setSelectedBrand(brand)}
                >
                  <div className="relative h-[55px] w-[140px]">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      fill
                      sizes="140px"
                      className="object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-500"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Premium White-Themed Brand Detail Modal */}
      <AnimatePresence>
        {selectedBrand && (
          <div className="fixed inset-0 z-999 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBrand(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[760px] max-h-[85vh] overflow-y-auto rounded-[32px] border border-[#E7EEF7] bg-white p-6 shadow-[0_30px_70px_rgba(33,58,149,0.15)] sm:p-8 md:p-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedBrand(null)}
                className="absolute top-5 right-5 z-10 cursor-pointer rounded-full border border-slate-200/80 bg-slate-50 p-2.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-300"
              >
                <X size={16} />
              </button>

              <div className="flex flex-col gap-6 md:gap-8">
                {/* Header: Logo and Title */}
                <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left sm:gap-6 pt-4 sm:pt-0">
                  {/* Logo Container */}
                  <div className="flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-[24px] bg-slate-50 border border-[#E7EEF7] p-5 shadow-sm sm:h-[140px] sm:w-[140px]">
                    <div className="relative h-full w-full">
                      <Image
                        src={selectedBrand.logo}
                        alt={selectedBrand.name}
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-poppins text-xl font-bold leading-tight text-[#111827] sm:text-2xl md:text-3xl tracking-tight">
                    {selectedBrand.name}
                  </h3>
                </div>

                {/* Description */}
                <div className="rounded-[24px] border border-[#E7EEF7] bg-[#F7FAFF] p-6 md:p-8">
                  <p className="font-poppins text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#6B7280]">
                    {selectedBrand.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

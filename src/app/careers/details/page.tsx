"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  Calendar,
  MapPin,
  Wallet,
  Clock,
  Briefcase,
  Building2,
  GraduationCap,
  UserCircle,
  Loader2,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { jobRoles } from "@/constants/jobs";

// Assets
import HeroImage from "../../../assets/joint-ventures/hero.webp";
import FAQSection from "@/components/Services/FAQSection";

function CareerDetailsContent() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("id");
  const [job, setJob] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!jobId) return;
    const foundJob = jobRoles.find((j) => j.id === Number(jobId));
    if (foundJob) {
      setJob(foundJob);
    }
    setLoading(false);
  }, [jobId]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <Loader2 className="animate-spin text-white" size={48} />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-black text-white">
        <h2 className="text-2xl font-bold mb-4">Job Not Found</h2>
        <Link href="/careers" className="text-blue-400 hover:underline">Back to Careers</Link>
      </div>
    );
  }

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

  const iconMap: Record<string, React.ReactNode> = {
    Calendar: <Calendar size={18} />,
    Briefcase: <Briefcase size={18} />,
    MapPin: <MapPin size={18} />,
    Building2: <Building2 size={18} />,
    Wallet: <Wallet size={18} />,
    GraduationCap: <GraduationCap size={18} />,
    Clock: <Clock size={18} />,
    UserCircle: <UserCircle size={18} />,
  };

  const processSteps = [
    {
      id: "01",
      title: "Application Process",
      desc: "Send your CV to our email or fill out the form on this website.",
    },
    {
      id: "02",
      title: "Assessment Review",
      desc: "Our HR experts will examine your CV and contact you soon.",
    },
    {
      id: "03",
      title: "Interview Process",
      desc: "We will invite you for an interview offline or online.",
    },
    {
      id: "04",
      title: "Employment Process",
      desc: "You will receive a job offer and the terms of the probation period.",
    },
  ];

  return (
    <main className="flex w-full flex-col text-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[763px] w-full flex-col overflow-hidden">
        <div className="absolute inset-0 -z-20">
          <Image
            src={HeroImage}
            alt="Hero Background"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1549px] flex-1 flex-col justify-end px-6 pt-24 pb-16 sm:px-12 md:px-10 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-[1520px]"
            >
              <motion.h1
                variants={itemVariants}
                className="font-poppins mb-8 text-4xl leading-tight font-bold sm:text-5xl lg:text-[48px]"
              >
                {job.title}
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="font-lexend mb-10 max-w-4xl text-[12px] leading-relaxed text-white sm:text-[14px]"
              >
                {job.description}
              </motion.p>
              <motion.div variants={itemVariants}>
                <Link
                  href="/contact-us"
                  className="font-lexend inline-block cursor-pointer rounded-full bg-[#213A95] px-[30px] py-[14px] text-[14px] text-white shadow-[0_0_20px_rgba(33, 58, 149,0.4)] transition-all duration-300"
                >
                  Apply Now
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full rounded-[6px] border border-white/20 bg-white/5 p-1 backdrop-blur-[15px] lg:w-[582px]"
            >
              <div className="group relative overflow-hidden rounded-[6px] border border-white/20 bg-white/5 p-8 backdrop-blur-sm">
                <div className="pointer-events-none absolute inset-0" />
                <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  {job.stats.map((stat, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="rounded-lg p-2 text-white">
                        {iconMap[stat.icon]}
                      </div>
                      <div>
                        <p className="font-poppins mb-1 text-[12px] text-white">
                          {stat.label}
                        </p>
                        <p className="font-lexend text-[14px] font-semibold text-white">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Job Description Section */}
      <section className="relative w-full bg-[linear-gradient(180deg,#000000_0%,#367FC1_20%,#367FC1_70%,#ffffff_100%)] py-24">
        {/* Left Bottom Large Glow */}
        <div className="pointer-events-none absolute top-[75%] left-[10%] z-1 h-[180px] w-[180px] rounded-full bg-[#367FC1] blur-[45px] sm:left-[8%] sm:h-[260px] sm:w-[260px] sm:blur-[55px] md:left-[6%] md:h-[320px] md:w-[320px] md:blur-[65px] lg:left-[5%] lg:h-[400px] lg:w-[400px] lg:blur-[70px]" />

        {/* Right Bottom Small Glow */}
        <div className="pointer-events-none absolute top-[75%] left-[60%] z-1 h-[120px] w-[120px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:left-[65%] sm:h-[170px] sm:w-[170px] sm:blur-[50px] md:left-[70%] md:h-[210px] md:w-[210px] md:blur-[60px] lg:left-[75%] lg:h-[250px] lg:w-[250px] lg:blur-[70px]" />

        <div className="mx-auto max-w-[1521px] px-6 sm:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h2 className="font-poppins mb-8 text-4xl font-bold sm:text-[48px]">
              Job Description
            </h2>
            <p className="font-lexend max-w-full text-base text-white sm:text-[14px]">
              {job.longDescription}
            </p>
          </motion.div>

          {/* Process Timeline */}
          <div className="mb-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="rounded-full border border-white/20 bg-white/5 p-1 backdrop-blur-[15px]"
              >
                <div className="rounded-full border border-white/10 bg-white/80 px-[30px] py-[15px] transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <span className="text-[22px] font-bold text-[#213A95]">
                      {step.id}
                    </span>
                    <h3 className="font-poppins text-[16px] font-bold text-black md:text-[18px]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="font-poppins text-[12px] leading-relaxed text-[#464646]">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Content Cards */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Responsibilities */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="z-2 rounded-[23px] border border-white/20 bg-white/5 p-1 backdrop-blur-[15px]"
            >
              <div className="group relative overflow-hidden rounded-[19px] border border-white/10 bg-white/80 p-4 sm:p-6">
                <h3 className="font-poppins mb-2 text-[22px] font-bold text-black">
                  Key Responsibilities
                </h3>
                <ul className="space-y-1">
                  {job.responsibilities.map((item, i) => (
                    <li
                      key={i}
                      className="font-poppins flex items-start gap-4 text-[12px] text-white/80"
                    >
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                      <span className="text-[#464646]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="z-2 rounded-[23px] border border-white/20 bg-white/5 p-1 backdrop-blur-[15px]"
            >
              <div className="group relative overflow-hidden rounded-[19px] border border-white/10 bg-white/80 p-4 sm:p-6">
                <h3 className="font-poppins mb-2 text-[22px] font-bold text-black">
                  Skills & Experience
                </h3>
                <ul className="space-y-1">
                  {job.requirements.map((item, i) => (
                    <li
                      key={i}
                      className="font-poppins flex items-start gap-4 text-[12px] text-white/80"
                    >
                      <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                      <span className="text-[#464646]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </main>
  );
}

export default function CareerDetailsPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center bg-black text-white">Loading...</div>}>
      <CareerDetailsContent />
    </Suspense>
  );
}

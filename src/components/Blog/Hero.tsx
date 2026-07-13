"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import CTAButton from "./../ui/CTAButton";
import HeroImage from "../../assets/blog/hero.webp";

export default function Hero() {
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
        <section className="relative min-h-screen w-full overflow-hidden flex flex-col">
            {/* Hero Background & Overlays */}
            <div className="absolute inset-0 -z-20 bg-slate-950">
                <Image
                    src={HeroImage}
                    alt="Latest Blogs"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                />
            </div>

            {/* Hero Content */}
            <div className="relative flex-1 w-full max-w-[1549px] mx-auto px-6 sm:px-12 md:px-16 lg:px-12 pt-[180px] md:pt-0 flex flex-col justify-center sm:justify-end pb-8 sm:pb-16">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl"
                >
                    {/* Heading */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-3xl sm:text-4xl md:text-4xl lg:text-[50px] font-poppins font-bold text-white leading-[1.3] mb-4 tracking-tight md:tracking-[0.08em]"
                    >
                        Latest Blogs & Industry <br className="hidden sm:block" />
                        Updates
                    </motion.h1>

                    {/* Paragraph */}
                    <motion.p
                        variants={itemVariants}
                        className="text-[10px] sm:text-[12px] lg:text-[12px] font-lexend text-white leading-relaxed max-w-5xl mb-6 tracking-wide font-medium"
                    >
                        Our blogs are written to make things simple and useful for you. We share practical tips on Tally, digital marketing, IT services, and business growth strategies. We help you with business challenges in mind, so you can learn, apply, and see results without confusion.
                    </motion.p>

                    {/* Actions */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5"
                    >
                        <CTAButton href="/contact-us" variant="primary">
                            Get in Touch
                        </CTAButton>
                    </motion.div>
                </motion.div>
            </div>

            {/* Subtle Lighting Overlays */}
            <div className="absolute top-0 left-0 -z-10 h-screen w-screen bg-[radial-gradient(circle_at_15%_15%,rgba(33, 58, 149,0.2),transparent_50%)]" />
            <div className="absolute top-0 right-0 -z-10 h-screen w-screen bg-[radial-gradient(circle_at_85%_20%,rgba(8,145,178,0.15),transparent_40%)]" />
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import CTAButton from "../ui/CTAButton";

export default function NeedHelpSection() {
  return (
    <section className="w-full relative z-20 pt-20 pb-32 px-6 flex flex-col items-center justify-center bg-[linear-gradient(180deg,#FFFFFF_0%,#C6E2F7_20%,#E6F4FE_50%,#367FC1_100%)]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col items-center text-center"
      >
        <h2 className="text-3xl md:text-[40px] font-poppins font-bold text-white mb-4 tracking-tight leading-tight">
          Need more help?
        </h2>
        <p className="text-[14px] md:text-[15px] font-lexend text-white/70 mb-10 tracking-wide">
          We're here to help you solve your problem.
        </p>

        <div className="flex items-center justify-center gap-4">
          <CTAButton href="/contact" className="px-8! py-3!">
            Get a demo
          </CTAButton>
          <CTAButton href="/pricing" variant="secondary" className="px-8! py-3!">
            Pricing
          </CTAButton>
        </div>
      </motion.div>
    </section>
  );
}

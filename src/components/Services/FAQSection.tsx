"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What services does Dovetail Solutions provide?",
    answer:
      "We offer complete business support including Tally services, IT development, digital marketing, and training. Everything is designed to help you manage work better and grow your business smoothly.",
  },
  {
    question: "How can Tally services help my business grow?",
    answer:
      "Tally helps you handle accounts, GST, stock, saves time, and makes work more easy. With proper setup, you will get better control of money, and fewer mistakes happen, which is very important for any business.",
  },
  {
    question: "Do you provide Tally training for beginners?",
    answer:
      "Yes, we provide practical Tally training for beginners and professionals. You will learn practical things, not just theory, so it becomes easier to do daily tasks without confusion.",
  },
  {
    question: "Why is digital marketing important for my business?",
    answer:
      "Digital marketing helps your business reach more people online, generate quality leads, and increase sales. It builds your brand visibility and keeps you ahead of competitors.",
  },
  {
    question: "Can you create a custom website for my business?",
    answer:
      "Yes, we build custom websites based on your business needs. Our websites are fast, user-friendly, and designed to attract customers and improve your online presence.",
  },
  {
    question: "How do your IT solutions improve business operations?",
    answer:
      "Our IT solutions simplify daily work by automating tasks, improving data management, and making systems more efficient. This helps you save time and focus on business growth.",
  },
  {
    question: "Do you help with lead generation for businesses?",
    answer:
      "Yes, we run targeted marketing campaigns that bring genuine leads. Our focus is on quality leads that can convert into real customers for your business.",
  },
  {
    question: "What makes your Tally services different from others?",
    answer:
      "We don’t just install Tally. We understand your business needs, customize solutions, provide ongoing support, and ensure everything runs smoothly without confusion.",
  },
  {
    question: "Can small businesses also benefit from your services?",
    answer:
      "Absolutely. Our services are designed for startups, small businesses, and growing companies. We provide simple and cost-effective solutions that fit your business size.",
  },
  {
    question: "How can I get started with Dovetail Solutions?",
    answer:
      "Getting started is simple. Just connect with us, share your business needs, what you require and our team will guide you with the right solutions step-by-step.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split into left and right columns
  const leftCol = faqs.filter((_, i) => i % 2 === 0);
  const rightCol = faqs.filter((_, i) => i % 2 !== 0);

  return (
    <section className="w-full relative pt-8 md:pt-16 pb-12 px-6 sm:px-12 md:px-16 lg:px-2 mx-auto bg-[linear-gradient(180deg,#ffffff_0%,#367FC1_100%)]">
      {/* Header */}
      <div className="flex flex-col max-w-[1522px] mx-auto items-center text-center mb-8 md:mb-16">
        <h2 className="text-3xl md:text-[60px] font-inter font-bold text-[#213A95] mb-6 tracking-tight">
          Questions
        </h2>
        <p className="text-[13px] md:text-[20px] font-opensans text-[#213A95] max-w-3xl leading-relaxed">
          Find answers to the most commonly asked questions about our products.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 xl:gap-x-20 gap-y-6  max-w-[1522px] mx-auto">
        {/* Left Column */}
        <div className="flex flex-col">
          {leftCol.map((faq, i) => {
            const index = i * 2;
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-t border-white/20 last:border-b-0 py-6">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left focus:outline-none group"
                >
                  <h3 className="text-[15px] xl:text-[22px] font-poppins font-semibold text-[#213A95] transition-colors pr-6">
                    {faq.question}
                  </h3>
                  <span className="text-[#213A95] transition-colors text-xl font-light w-5 h-5 flex items-center justify-center shrink-0">
                    {isOpen ? "-" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-[13px] xl:text-[18px] font-opensans text-[#213A95] leading-[1.8] pr-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="flex flex-col">
          {rightCol.map((faq, i) => {
            const index = i * 2 + 1;
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-t border-white/20 last:border-b-0 py-6">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left focus:outline-none group"
                >
                  <h3 className="text-[15px] xl:text-[22px] font-poppins font-semibold text-[#213A95] transition-colors pr-6">
                    {faq.question}
                  </h3>
                  <span className="text-[#213A95] transition-colors text-xl font-light w-5 h-5 flex items-center justify-center shrink-0">
                    {isOpen ? "-" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-[13px] xl:text-[18px] font-opensans text-[#213A95] leading-[1.8] pr-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      {/* Help Block */}
              <div className="pt-16 flex flex-col items-center text-center">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="font-poppins mb-4 text-[32px] font-bold text-white md:text-[48px]"
                >
                  Need more help?
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-lexend mb-8 text-sm text-white md:text-[14px]"
                >
                  Still have questions? Let's talk
                </motion.p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link href="/contact-us">
                    <button className="cursor-pointer font-poppins rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm text-white backdrop-blur-md transition-all hover:bg-white/10">
                      Get in Touch
                    </button>
                  </Link>
                  <Link href="/services">
                    <button className="cursor-pointer font-poppins rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm text-white backdrop-blur-md transition-all hover:bg-white/10">
                      View Services
                    </button>
                  </Link>
                </div>
              </div>
    </section>
  );
}

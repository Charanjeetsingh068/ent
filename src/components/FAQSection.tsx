"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus } from "lucide-react";

const faqData = [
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

const AccordionItem = ({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <div className="border-t border-white/20 py-6 first:border-t-0">
      <button
        onClick={onClick}
        className="group flex w-full items-center justify-between text-left"
      >
        <span
          className={`font-poppins text-[16px] font-bold transition-colors md:text-[22px] ${isOpen ? "text-white" : "text-white/80 group-hover:text-white"}`}
        >
          {question}
        </span>
        <div
          className={`rounded-full p-1 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        >
          <ChevronDown size={20} className="text-white/60" />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="font-opensans mt-4 max-w-2xl text-[14px] leading-relaxed text-white md:text-[18px]">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Splitting data into two columns for desktop
  const leftCol = faqData.slice(0, 5);
  const rightCol = faqData.slice(5, 10);

  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#367FC1_0%,#367FC1_100%)] py-8 md:py-16">

      <div className="relative z-10 mx-auto w-full max-w-[1522px] px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col items-center text-center md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-inter mb-4 text-[32px] leading-tight font-bold text-white md:text-[60px]"
          >
            Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-opensans max-w-2xl text-[14px] text-white md:text-[20px]"
          >
            Clear answers to your common business questions
          </motion.p>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 items-start gap-x-16 gap-y-0 lg:grid-cols-2">
          <div className="flex flex-col">
            {leftCol.map((item, idx) => (
              <AccordionItem
                key={idx}
                {...item}
                isOpen={openIndex === idx}
                onClick={() => toggleAccordion(idx)}
              />
            ))}
          </div>
          <div className="flex flex-col">
            {rightCol.map((item, idx) => (
              <AccordionItem
                key={idx + 5}
                {...item}
                isOpen={openIndex === idx + 5}
                onClick={() => toggleAccordion(idx + 5)}
              />
            ))}
          </div>
        </div>

        {/* Help Block */}
        <div className="mt-12 flex flex-col items-center text-center md:mt-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-inter mb-4 text-[32px] font-bold text-white md:text-[48px]"
          >
            Need more help?
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-lexend mb-10 text-sm text-white md:text-[14px]"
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
      </div>

      <style jsx global>{`
        .font-inter {
          font-family: var(--font-inter), sans-serif;
        }
        .font-opensans {
          font-family: var(--font-open-sans), sans-serif;
        }
        .font-poppins {
          font-family: var(--font-poppins), sans-serif;
        }
      `}</style>
    </section>
  );
};

export default FAQSection;

"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface CTAButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
}

export default function CTAButton({
  href,
  onClick,
  children,
  className = "",
  variant = "primary",
}: CTAButtonProps) {
  const content = (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`relative px-8 nav:px-6 compact:px-8 py-5 nav:py-4 compact:py-4.5 rounded-[50px] flex items-center justify-center overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Glass Container (The features provided) */}
      <div 
        className={`absolute inset-0 rounded-[50px] transition-all duration-700 ease-in-out
          ${variant === "primary" 
            ? "bg-gradient-to-r from-[#213A95] via-[#367FC1] to-[#213A95] bg-[length:200%_100%] bg-[position:0%_50%] group-hover:bg-[position:100%_50%] shadow-[0_8px_32px_rgba(33,58,149,0.25)] border border-white/20" 
            : "bg-white/2 border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-[10px]"
          }
        `}
      />

      <span className="relative z-10 text-white font-lexend font-normal text-[10px] md:text-[14px] nav:text-[12px] compact:text-[12px] tracking-wide whitespace-nowrap">
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="group shrink-0" onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className="group shrink-0 outline-none">
      {content}
    </button>
  );
}

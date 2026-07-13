"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const announcements = [
  "Welcome to Dovetail Solutions! Discover our cutting-edge IT services.",
  "New Product Launch: Experience the future with Salesvera.",
  "Check out our latest Joint Ventures for exciting opportunities."
];

export default function AnnouncementBar() {
  const pathname = usePathname();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-60 hidden sm:flex h-[40px] items-center justify-center bg-[#367FC1] px-4 overflow-hidden shadow-md">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute font-lexend text-[11px] sm:text-[13px] md:text-[14px] text-white text-center font-medium tracking-wide w-full px-6 leading-tight line-clamp-1"
        >
          {announcements[currentIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasLoadedInitially, setHasLoadedInitially] = useState(false);

  useEffect(() => {
    // Check if we've already loaded in this session
    const hasLoaded = sessionStorage.getItem("hasLoadedInitially");
    
    if (hasLoaded) {
      setLoading(false);
      setHasLoadedInitially(true);
      return;
    }

    // Start loading state
    setLoading(true);
    setProgress(0);

    // Initial delay to show the transition - significantly reduced
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setLoading(false);
              setHasLoadedInitially(true);
              sessionStorage.setItem("hasLoadedInitially", "true");
            }, 200); // Faster exit
            return 100;
          }
          // Much faster progress
          const increment = Math.max(5, Math.floor(Math.random() * 20) + 10);
          const next = prev + increment;
          return next > 100 ? 100 : next;
        });
      }, 30); // Faster interval

      return () => clearInterval(interval);
    }, 50); // Minimal start delay

    return () => clearTimeout(timer);
  }, []); // Only run once on mount, not on every pathname change

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
          }}
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-[#010101]"
        >
          {/* Animated Background Gradients */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 50, 0],
                y: [0, -50, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[#367FC1] rounded-full blur-[120px]"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -30, 0],
                y: [0, 40, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-[#213A95] rounded-full blur-[120px]"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo placeholder or Brand Name */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mb-8"
            >
              <span className="text-white/20 text-xs font-poppins uppercase tracking-[0.5em]">Dovetail Solutions</span>
            </motion.div>

            {/* Percentage Text with Reveal Effect */}
            <div className="relative h-[120px] md:h-[200px] flex items-center justify-center overflow-hidden">
               <motion.span 
                 className="text-[100px] md:text-[180px] font-poppins font-bold text-white/5 tracking-tighter"
                 style={{ 
                   fontVariantNumeric: 'tabular-nums'
                 }}
               >
                 {progress}%
               </motion.span>
               
               {/* Filling Percentage */}
               <motion.div 
                 className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
                 style={{ 
                   clipPath: `inset(${100 - progress}% 0 0 0)`,
                   transition: 'clip-path 0.2s cubic-bezier(0.22, 1, 0.36, 1)'
                 }}
               >
                 <span className="text-[100px] md:text-[180px] font-poppins font-bold text-white tracking-tighter"
                       style={{ fontVariantNumeric: 'tabular-nums' }}>
                   {progress}%
                 </span>
               </motion.div>
            </div>

            {/* Creative Progress Bar */}
            <div className="mt-12 flex flex-col items-center gap-4">
              <div className="relative w-[240px] h-1px bg-white/10 overflow-hidden">
                <motion.div 
                  className="absolute inset-0 bg-linear-to-r from-transparent via-[#367FC1] to-transparent"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <motion.div 
                  className="absolute inset-0 bg-[#367FC1]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scaleY: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                    className="w-[2px] h-[10px] bg-[#367FC1] rounded-full"
                  />
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16"
            >
               <p className="text-white/30 text-[10px] font-lexend uppercase tracking-widest flex items-center gap-3">
                 <span>Innovating</span>
                 <span className="w-1 h-1 rounded-full bg-white/20" />
                 <span>Integrating</span>
                 <span className="w-1 h-1 rounded-full bg-white/20" />
                 <span>Scaling</span>
               </p>
            </motion.div>
          </div>

          {/* Liquid Mask Reveal Effect (Extra "Creative" touch) */}
          <motion.div 
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 bg-[#367FC1] origin-bottom z-20 pointer-events-none"
            style={{ display: progress === 100 ? 'block' : 'none' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

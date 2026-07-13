"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import LiquidGlass from "liquid-glass-react";
import figma from "@/assets/home/svg/figma.svg";
import ps from "@/assets/home/svg/ps.svg";
import ai from "@/assets/home/svg/ai.svg";
import canva from "@/assets/home/svg/canva.svg";
import ae from "@/assets/home/svg/ae.svg";
import react from "@/assets/home/svg/react.svg";
import flutter from "@/assets/home/svg/flutter.svg";
import swift from "@/assets/home/svg/swift.svg";
import kotlin from "@/assets/home/svg/kotlin.svg";
import tally from "@/assets/home/svg/tally.jpg";
import google from "@/assets/home/svg/googleads.svg";
import facebook from "@/assets/home/svg/facebookads.svg";
import insta from "@/assets/home/svg/insta.svg";
import analytics from "@/assets/home/svg/analytics.svg";
import seo from "@/assets/home/svg/seo.svg";
import shopify from "@/assets/home/svg/shopify.svg";
import woocomerce from "@/assets/home/svg/woocommerce.svg";
import magento from "@/assets/home/svg/magento.svg";
import wordpress from "@/assets/home/svg/wordpress.svg";
import aws from "@/assets/home/svg/aws.svg";
import next from "@/assets/home/svg/nextjs.svg";
import node from "@/assets/home/svg/nodejs.svg";
import express from "@/assets/home/svg/expressjs.svg";
import mongodb from "@/assets/home/svg/mongodb.svg";
import mysql from "@/assets/home/svg/mysql.svg";
import redux from "@/assets/home/svg/redux.svg";

import {
  Layout,
  Smartphone,
  BarChart3,
  Target,
  ShoppingCart,
  Code2,
  Image as ImageIcon,
} from "lucide-react";

const domains = [
  {
    id: 0,
    name: "UI/UX",
    icon: Layout,
    tools: [
      { name: "Figma", icon: figma },
      { name: "Photoshop", icon: ps },
      { name: "Illustrator", icon: ai },
      { name: "Canva", icon: canva },
      { name: "After-Effect", icon: ae },
    ],
  },
  {
    id: 1,
    name: "Mobile App",
    icon: Smartphone,
    tools: [
      { name: "React Native", icon: react },
      { name: "Flutter", icon: flutter },
      { name: "Swift", icon: swift },
      { name: "Kotlin", icon: kotlin },
    ],
  },
  {
    id: 2,
    name: "Tally",
    icon: BarChart3,
    tools: [{ name: "Tally Prime", icon: tally }],
  },
  {
    id: 3,
    name: "Digital Marketing",
    icon: Target,
    tools: [
      { name: "Google Ads", icon: google },
      { name: "Facebook Ads", icon: facebook },
      { name: "Instagram Ads", icon: insta },
      { name: "Analytics", icon: analytics },
      { name: "SEO", icon: seo },
    ],
  },
  {
    id: 4,
    name: "Ecommerce",
    icon: ShoppingCart,
    tools: [
      { name: "Shopify", icon: shopify },
      { name: "Woocomerce", icon: woocomerce },
      { name: "Magento", icon: magento },
      { name: "Wordpress", icon: wordpress },
      { name: "AWS", icon: aws },
    ],
  },
  {
    id: 5,
    name: "Frontend/Backend Development",
    icon: Code2,
    tools: [
      { name: "Reactjs", icon: react },
      { name: "Nextjs", icon: next },
      { name: "Nodejs", icon: node },
      { name: "Expressjs", icon: express },
      { name: "Mongodb", icon: mongodb },
      { name: "Mysql", icon: mysql },
      { name: "Redux", icon: redux },
    ],
  },
];

const RADIUS_DESKTOP = 330;
const RADIUS_MOBILE = 130;

const TechnologyStack = () => {
  const [activeDomain, setActiveDomain] = useState<number | null>(null);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-rotation effect
  useEffect(() => {
    let rotationTimer: NodeJS.Timeout;
    if (autoRotate) {
      rotationTimer = setInterval(() => {
        setRotationAngle((prev) => (prev + 0.15) % 360);
      }, 50);
    }
    return () => clearInterval(rotationTimer);
  }, [autoRotate]);

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = isMobile ? RADIUS_MOBILE : RADIUS_DESKTOP;
    const radian = (angle * Math.PI) / 180;

    const x = Number((radius * Math.cos(radian)).toFixed(2));
    const y = Number((radius * Math.sin(radian)).toFixed(2));

    // Fade out nodes that are in the "back"
    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Number(
      Math.max(
        0.4,
        Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2)),
      ).toFixed(3),
    );

    return { x, y, angle, zIndex, opacity };
  };

  return (
    <section
      ref={containerRef}
      className="relative flex h-auto w-full flex-col items-center overflow-hidden bg-[linear-gradient(180deg,#000000_0%,#367FC1_100%)] pt-6 pb-12 md:h-[1300px] md:pt-[60px] md:pb-[150px]"
    >
      <div className="relative flex h-full w-full max-w-[1600px] flex-col items-center px-6">
        {/* Header */}
        <div className="mb-[40px] text-center md:mb-[60px]">
          <div className="mb-6 inline-block rounded-full border border-white/10 bg-white/5 px-5 py-1.5 backdrop-blur-xl">
            <span className="font-poppins text-[10px] font-medium tracking-widest text-white uppercase md:text-[12px]">
              Discover our Story
            </span>
          </div>

          <h2 className="font-poppins mb-4 text-[32px] font-bold tracking-tight text-white md:mb-6 md:text-[56px]">
            Technology Stack
          </h2>
          <p className="font-lexend mx-auto max-w-4xl text-[12px] leading-relaxed font-light text-white md:text-[16px]">
            We work with modern tools and technologies to build fast, secure,
            scalable solutions that support your business growth.
          </p>
        </div>

        {/* Orbital Showcase */}
        <div className="relative mt-6 mb-6 flex h-[380px] w-full items-center justify-center md:mt-24 md:h-[800px]">
          {/* Central Blue Ring Hub - CSS Based */}
          <div className="pointer-events-none absolute flex h-[320px] w-[320px] items-center justify-center md:h-[1200px] md:w-[1200px]">
            {/* The Orbit Path (Replaces ring.png) */}
            <div className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-white/20 opacity-50 shadow-[0_0_50px_rgba(54, 127, 193,0.3)] md:h-[650px] md:w-[650px]" />

            {/* The Glowing Hub (Replaces effect.png) */}
            <div className="pointer-events-none absolute flex h-[100px] w-[100px] items-center justify-center md:h-[200px] md:w-[200px]">
              {/* Inner Glow */}
              <div className="absolute inset-0 rounded-full bg-[#367FC1] opacity-70 blur-2xl md:blur-[80px]" />

              {/* Solid White Core Ring */}
              <div className="relative h-[80%] w-[80%] rounded-full border-8 border-white/90 shadow-[0_0_40px_rgba(255,255,255,0.7),inset_0_0_40px_rgba(255,255,255,0.7)] md:border-20" />
            </div>
          </div>

          {/* Orbiting Domains */}
          <div className="relative flex h-full w-full items-center justify-center">
            {/* Mobile Centralized Tooltip */}
            <div className="absolute bottom-[-60px] left-1/2 z-300 w-[90vw] max-w-[380px] -translate-x-1/2 md:hidden">
              <AnimatePresence mode="wait">
                {activeDomain !== null &&
                  domains.find((d) => d.id === activeDomain)?.tools.length! >
                    0 && (
                    <motion.div
                      key={activeDomain}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="flex w-full flex-wrap items-center justify-center gap-4 px-4 py-4 overflow-hidden"
                    >
                      <div className="absolute inset-0 -z-10 w-full h-full pointer-events-none">
                        <LiquidGlass
                          className="toolkit-glass-container w-full h-full"
                          displacementScale={64}
                          blurAmount={0.1}
                          saturation={130}
                          aberrationIntensity={2}
                          elasticity={0.35}
                          cornerRadius={12}
                          style={{ position: "absolute", top: "50%", left: "50%", width: "100%", height: "100%" }}
                        >
                          <div className="w-full h-full" />
                        </LiquidGlass>
                      </div>
                      {domains
                        .find((d) => d.id === activeDomain)
                        ?.tools.map((tool, idx) => (
                          <motion.div
                            key={tool.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex flex-col items-center gap-1.5"
                          >
                            <div className="relative flex h-5 w-5 items-center justify-center">
                              <Image
                                src={tool.icon}
                                alt={tool.name}
                                fill
                                sizes="20px"
                                className="object-contain"
                              />
                            </div>
                            <span className="text-center text-[8px] font-bold tracking-widest whitespace-nowrap text-white/90 uppercase">
                              {tool.name}
                            </span>
                          </motion.div>
                        ))}
                    </motion.div>
                  )}
              </AnimatePresence>
            </div>

            {domains.map((domain, index) => {
              const pos = calculateNodePosition(index, domains.length);
              const isSelected = activeDomain === domain.id;

              return (
                <div
                  key={domain.id}
                  className="absolute cursor-pointer transition-all duration-700 ease-out"
                  style={{
                    transform: `translate(${pos.x}px, ${pos.y}px)`,
                    zIndex: isSelected ? 200 : pos.zIndex,
                    opacity: isSelected ? 1 : pos.opacity,
                  }}
                  onMouseEnter={() => {
                    setActiveDomain(domain.id);
                    setAutoRotate(false);
                  }}
                  onMouseLeave={() => {
                    setActiveDomain(null);
                    setAutoRotate(true);
                  }}
                >
                  <div className="group relative flex flex-col items-center">
                    {/* circular container */}
                    <div
                      className={`relative flex h-14 w-14 items-center justify-center rounded-full border-4 backdrop-blur-3xl transition-all duration-700 md:h-24 md:w-24 ${isSelected ? "scale-125 border-white/60 bg-white/20 shadow-[0_0_60px_rgba(255,255,255,0.4)]" : "border-white/20 bg-black/40 shadow-2xl group-hover:scale-105 group-hover:border-white/40"}`}
                    >
                      <domain.icon
                        className={`h-6 w-6 text-white transition-all duration-700 md:h-10 md:w-10 ${isSelected ? "drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" : "opacity-90 group-hover:opacity-100"}`}
                        strokeWidth={1.5}
                      />

                      {/* CONTEXTUAL TOOLKIT (Desktop: Exactly below icon) */}
                      <div className="hidden md:block">
                        <AnimatePresence>
                          {isSelected && domain.tools.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              className="absolute top-[120%] left-1/2 z-300 flex w-max origin-top -translate-x-1/2 items-center justify-center gap-2 px-4 py-3 md:top-[125%] md:gap-4 md:px-7 md:py-4 overflow-hidden"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="absolute inset-0 -z-10 w-full h-full pointer-events-none">
                                <LiquidGlass
                                  className="toolkit-glass-container w-full h-full"
                                  displacementScale={64}
                                  blurAmount={0.1}
                                  saturation={130}
                                  aberrationIntensity={2}
                                  elasticity={0.35}
                                  cornerRadius={24}
                                  style={{ position: "absolute", top: "50%", left: "50%", width: "100%", height: "100%" }}
                                >
                                  <div className="w-full h-full" />
                                </LiquidGlass>
                              </div>
                              {domain.tools.map((tool, idx) => (
                                <motion.div
                                  key={tool.name}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: idx * 0.05 }}
                                  className="flex flex-col items-center gap-1.5 md:gap-2.5"
                                >
                                  <div className="relative flex h-3 w-3 items-center justify-center md:h-5 md:w-5">
                                    <Image
                                      src={tool.icon}
                                      alt={tool.name}
                                      fill
                                      sizes="20px"
                                      className="object-contain"
                                    />
                                  </div>
                                  <span className="text-center text-[6px] font-bold tracking-widest whitespace-nowrap text-white/90 uppercase md:text-[8px]">
                                    {tool.name}
                                  </span>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* label below circle */}
                    <div
                      className={`mt-4 text-center transition-all duration-500 md:mt-8 ${isSelected ? "pointer-events-none scale-95 opacity-0" : "opacity-90 group-hover:opacity-100"}`}
                    >
                      <span className="font-poppins block max-w-[150px] text-[10px] leading-tight tracking-tight text-white uppercase md:max-w-[200px] md:text-[22px]">
                        {domain.name}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .font-main {
          font-family: var(--font-lexend-tera), sans-serif;
        }
        .font-poppins {
          font-family: var(--font-poppins), sans-serif;
        }
      `}</style>

      <div className="pointer-events-none absolute top-[6%] left-[15%] h-[120px] w-[120px] -translate-x-1/2 rounded-full bg-[#367FC1] blur-[50px] sm:h-[160px] sm:w-[160px] sm:blur-[50px] md:top-[8%] md:left-[10%] md:h-[250px] md:w-[250px] md:blur-[60px] lg:h-[350px] lg:w-[350px] lg:blur-[70px]" />
    </section>
  );
};

export default TechnologyStack;

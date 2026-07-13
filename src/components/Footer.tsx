"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import EntecLogo from "@/assets/entechome/enteclogo.svg";

const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
    hoverClass: "hover:bg-gradient-to-tr hover:from-[#f9ce3f] hover:via-[#e1306c] hover:to-[#833ab4] hover:shadow-[0_0_15px_rgba(225,48,108,0.6)]",
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    hoverClass: "hover:bg-[#1877F2] hover:shadow-[0_0_15px_rgba(24,119,242,0.6)]",
  },
  {
    name: "Youtube",
    href: "#",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
      </svg>
    ),
    hoverClass: "hover:bg-[#FF0000] hover:shadow-[0_0_15px_rgba(255,0,0,0.6)]",
  },
  {
    name: "Linkedin",
    href: "#",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
    hoverClass: "hover:bg-[#0077B5] hover:shadow-[0_0_15px_rgba(0,119,181,0.6)]",
  },
];


const footerLinks = [
  {
    title: "Services",
    links: [
      { name: "Tally Training", href: "/services/tally-training" },
      { name: "IT Services", href: "/services/it-services" },
      { name: "Digital Marketing", href: "/services/digital-marketing" },
      { name: "Education", href: "/services/education" },
      { name: "About Us", href: "/about" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Tally Software", href: "/products/tally-software" },
      { name: "Salesvera", href: "/products/salesvera" },
      { name: "Dove Pharma Bazaar", href: "/products/dovepharma-bazaar" },
      { name: "HRMS", href: "/products/hrms" },
      { name: "Joint Ventures", href: "/joint-ventures" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Our Team", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Blogs", href: "/blogs" },
      { name: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms & Conditions", href: "/terms-and-conditions" },
      { name: "Contact Us", href: "/contact-us" },
      { name: "+91-9459288867", href: "tel:+919459288867" },
    ],
  },
  {
    title: "Locations",
    links: [
      { name: "Main Head Office: 1st Floor, Sahni Complex Near Hari Mandir, Rajgarh Road, Kotlanala, Solan", href: "#" },
      { name: "Corporate Branch: Dovetail Solutions, Office No 203, Block A 2nd Floor AK Trade Center Zirakpur Punjab (Chandigarh) 140603", href: "#" },
    ],
  },
];

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full py-8 md:py-20 overflow-hidden bg-[linear-gradient(180deg,#367FC1_0%,#0A1E30_100%)] pb-8 md:pb-10">

      <div className="relative z-10 w-full max-w-[1792px] px-4 sm:px-6 mx-auto">
        <div className="w-full rounded-[32px] md:rounded-[48px] border border-white/10 bg-white/5 backdrop-blur-sm p-5 sm:p-6 md:p-[24px] lg:p-[30px] shadow-2xl">

          {/* Top Section: Newsletter */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 md:mb-12">
            <div className="flex flex-col">
              <h3 className="text-white text-[15px] sm:text-[16px] md:text-[20px] font-opensans font-bold mb-1 sm:mb-2">
                Stay in the loop
              </h3>
              <p className="text-white/80 text-[13px] sm:text-[14px] md:text-[18px] font-opensans font-light">
                Get insights delivered straight to your inbox
              </p>
            </div>

            <div className="w-full lg:w-auto flex justify-start lg:justify-end gap-3">
              <Link href="/services" className="w-full sm:w-auto">
                <button className="cursor-pointer w-full sm:w-auto px-6 py-2.5 rounded-full border border-white text-white font-lexend text-[11px] sm:text-[12px] transition-all hover:bg-white hover:text-blue-900">
                  View Services
                </button>
              </Link>
            </div>
          </div>

          <div className="w-full h-px bg-white/10 mb-8 md:mb-12" />

          {/* Middle Section: Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 sm:gap-10 mb-8 md:mb-12">
            {footerLinks.map((section, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col gap-4 sm:gap-6 ${
                  section.title === "Locations" 
                    ? "col-span-2 md:col-span-2 lg:col-span-2" 
                    : "col-span-1"
                }`}
              >
                <h4 className="text-white font-opensans font-semibold text-[15px] sm:text-[16px] md:text-[18px]">
                  {section.title}
                </h4>
                <ul className="flex flex-col gap-2.5 sm:gap-4">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link
                        href={link.href}
                        className="text-white/60 hover:text-white transition-colors text-[13px] sm:text-[14px] md:text-[16px] font-opensans leading-relaxed block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                {section.title === "Locations" && (
                  <div className="mt-4 sm:mt-6">
                    <h5 className="text-white/80 font-opensans font-semibold text-[13px] sm:text-[14px] md:text-[15px] mb-3">
                      Connect With Us
                    </h5>
                    <div className="flex gap-3 items-center">
                      {socialLinks.map((social, sIdx) => {
                        return (
                          <a
                            key={sIdx}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-white/30 flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:scale-110 shadow-sm ${social.hoverClass}`}
                            aria-label={social.name}
                          >
                            {social.icon}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="w-full h-px bg-white/10 mb-8 md:mb-10" />

          {/* Bottom Section: Branding & Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link href="/" className="flex items-center shrink-0">
              <div className="relative w-[150px] h-[23px] md:w-[220px] md:h-[34px] lg:w-[240px] lg:h-[37px]">
                <Image
                  src={EntecLogo}
                  alt="Entec Logo"
                  fill
                  sizes="(max-width: 768px) 150px, (max-width: 1024px) 220px, 240px"
                  className="object-contain brightness-0 invert"
                  priority
                />
              </div>
            </Link>

            <p className="text-white/40 text-[12px] sm:text-[14px] font-opensans text-center">
              © 2026 Dovetail Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[linear-gradient(135deg,#367FC1_0%,#0A4A8A_100%)] border border-white/20 shadow-[0_4px_24px_rgba(54, 127, 193,0.5)] flex items-center justify-center text-white transition-all duration-500 hover:scale-110 hover:shadow-[0_6px_32px_rgba(54, 127, 193,0.75)] hover:brightness-110 group ${
          showScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        <svg
          className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      <style jsx global>{`
        .font-poppins { font-family: var(--font-poppins), sans-serif; }
        .font-opensans { font-family: var(--font-open-sans), sans-serif; }
        .font-lexend { font-family: var(--font-lexend-tera), sans-serif; }
      `}</style>
    </footer>
  );
};

export default Footer;

"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation"; // ✅ added
import Link from "next/link";
import Image from "next/image";
import EntecLogo from "@/assets/entechome/enteclogo.svg";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import CTAButton from "./ui/CTAButton";
import ContactPopup from "./ContactPopup";

interface NavigationItem {
  name: string;
  href: string;
  children?: NavigationItem[];
}

const navigation: NavigationItem[] = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Joint Ventures", href: "/joint-ventures" },
  {
    name: "Products",
    href: "#",
    children: [
      { name: "Salesvera", href: "/products/salesvera" },
      { name: "Dove Pharma Bazaar", href: "/products/dovepharma-bazaar" },
      { name: "Biz Analyst", href: "/products/biz-analyst" },
      {
        name: "HRMS",
        href: "#",
        children: [
          { name: "Prajjo", href: "/products/hrms/prajjo" },
          { name: "Salary Box", href: "/products/hrms/salary-box" },
          { name: "Tankha Pay", href: "/products/hrms/tankhapay" },
        ],
      },
      {
        name: "CRM",
        href: "/products/crm",
        children: [{ name: "Vtiger", href: "/products/crm/v-tiger" }],
      },
      {
        name: "Tally",
        href: "#",
        children: [
          {
            name: "Tally Prime",
            href: "/products/tally-software",
          },
          {
            name: "Tally Prime Server",
            href: "/products/tally-software/tally-prime-server",
          },
          {
            name: "Tally Software Services",
            href: "/products/tally-software/tally-software-services",
          },
          {
            name: "Tally on Cloud",
            href: "/products/tally-software/tally-on-cloud",
          },
          {
            name: "Tally Customizations",
            href: "/products/tally-software/tally-customizations",
          },
        ],
      },
    ],
  },
  { name: "Portfolio", href: "/portfolio" },
];

export default function Navbar() {
  const pathname = usePathname();

  // Do not show navbar on admin pages
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoveredSubItem, setHoveredSubItem] = useState<string | null>(null);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (name: string) => {
    setExpandedItems((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name],
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setExpandedItems([]);
  }, [pathname]);

  return (
    <div className="nav:px-[20px] fixed top-0 right-0 left-0 z-50 flex justify-center px-3 sm:px-4 md:px-6">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`relative mt-4 w-full max-w-[1852px] rounded-[32px] border border-white/20 bg-white/90 px-[30px] shadow-[0_4px_47.4px_rgba(0,0,0,0.18),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-[50px] transition-all duration-500 md:mt-8 md:rounded-[60px] lg:mt-[42px] lg:rounded-[103px] ${
          scrolled
            ? "mt-2 h-[56px] sm:h-[60px] md:mt-4 md:h-[80px] lg:mt-6 lg:h-[100px]"
            : "h-[64px] sm:h-[72px] md:h-[100px] lg:h-[126px]"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1549px] items-center justify-between px-0">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center">
            <div className="nav:h-[40px] nav:w-[260px] compact:h-[45px] compact:w-[290px] relative h-[28px] w-[180px] sm:h-[32px] sm:w-[200px] md:h-[50px] md:w-[320px]">
              <Image
                src={EntecLogo}
                alt="Entec Logo"
                fill
                sizes="(max-width: 768px) 200px, (max-width: 1024px) 260px, 320px"
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="nav:flex hidden items-center gap-1 compact:gap-4 2xl:gap-10">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => {
                  setHoveredItem(null);
                  setHoveredSubItem(null);
                }}
              >
                {item.children ? (
                  <button
                    className={`font-lexend nav:text-[12px] compact:text-[14px] flex items-center gap-1 text-[10px] font-medium transition-all sm:text-[10px] md:text-[14px] ${
                      pathname.startsWith(item.href) && item.href !== "#"
                        ? "text-[#213A95]"
                        : "text-black hover:text-[#213A95]"
                    }`}
                  >
                    {item.name}
                    <motion.div
                      animate={{ rotate: hoveredItem === item.name ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown size={14} />
                    </motion.div>
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`font-lexend nav:text-[12px] compact:text-[14px] text-[10px] font-medium transition-all hover:scale-105 sm:text-[10px] md:text-[14px] ${
                      pathname === item.href
                        ? "text-[#213A95]"
                        : "text-black hover:text-[#213A95]"
                    }`}
                  >
                    {item.name}
                  </Link>
                )}

                {/* First Level Dropdown */}
                <AnimatePresence>
                  {item.children && hoveredItem === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-0 pt-4"
                    >
                      <div className="w-64 overflow-visible rounded-2xl border border-white/20 bg-[#021B2F]/95 p-2 shadow-2xl backdrop-blur-xl">
                        {item.children.map((child) => (
                          <div
                            key={child.name}
                            className="relative"
                            onMouseEnter={() =>
                              child.children && setHoveredSubItem(child.name)
                            }
                            onMouseLeave={() =>
                              child.children && setHoveredSubItem(null)
                            }
                          >
                            {child.children ? (
                              <>
                                <Link
                                  href={child.href}
                                  className="group flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-[14px] text-white/80 transition-all hover:bg-white/10 hover:text-white"
                                >
                                  <span>{child.name}</span>
                                  <ChevronDown
                                    size={14}
                                    className="-rotate-90 transition-transform group-hover:translate-x-1"
                                  />
                                </Link>

                                {/* Second Level Dropdown */}
                                <AnimatePresence>
                                  {hoveredSubItem === child.name && (
                                    <motion.div
                                      initial={{ opacity: 0, x: 10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: 10 }}
                                      className="absolute top-0 left-full pl-2"
                                    >
                                      <div className="w-56 rounded-2xl border border-white/20 bg-[#021B2F]/95 p-2 shadow-2xl backdrop-blur-xl">
                                        {child.children.map((subChild) => (
                                          <Link
                                            key={subChild.name}
                                            href={subChild.href}
                                            className="block rounded-xl px-4 py-3 text-[14px] text-white/80 transition-all hover:bg-white/10 hover:text-white"
                                          >
                                            {subChild.name}
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </>
                            ) : (
                              <Link
                                href={child.href}
                                className="block rounded-xl px-4 py-3 text-[14px] text-white/80 transition-all hover:bg-white/10 hover:text-white"
                              >
                                {child.name}
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-2">
            <div className="nav:block hidden">
              <CTAButton href="/contact-us">Get in Touch</CTAButton>
            </div>

            {/* Mobile Button */}
            <div className="nav:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-black/80 hover:text-black"
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="nav:hidden absolute top-[calc(100%+0.75rem)] right-2 left-2 rounded-[24px] border border-white/20 bg-black/95 p-4 backdrop-blur-2xl sm:right-4 sm:left-4 sm:rounded-[32px] sm:p-6"
            >
              <div className="mobile-menu-scroll flex max-h-[70vh] flex-col gap-4 overflow-y-auto">
                {navigation.map((item) => (
                  <div key={item.name} className="flex flex-col">
                    {item.children ? (
                      <>
                        <button
                          onClick={() => toggleExpanded(item.name)}
                          className="flex items-center justify-between py-2 text-lg text-white/80"
                        >
                          {item.name}
                          <motion.div
                            animate={{
                              rotate: expandedItems.includes(item.name)
                                ? 180
                                : 0,
                            }}
                          >
                            <ChevronDown size={20} />
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {expandedItems.includes(item.name) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-2 flex flex-col gap-3 border-l border-white/10 pt-2 pb-4 pl-4">
                                {item.children.map((child) => (
                                  <div
                                    key={child.name}
                                    className="flex flex-col"
                                  >
                                    {child.children ? (
                                      <>
                                        <div className="flex items-center justify-between py-1">
                                          <Link
                                            href={child.href}
                                            className="flex-1 text-white/70 hover:text-white"
                                            onClick={() => setIsOpen(false)}
                                          >
                                            {child.name}
                                          </Link>
                                          <button
                                            onClick={() =>
                                              toggleExpanded(child.name)
                                            }
                                            className="p-2 text-white/70 hover:text-white"
                                          >
                                            <motion.div
                                              animate={{
                                                rotate: expandedItems.includes(
                                                  child.name,
                                                )
                                                  ? 180
                                                  : 0,
                                              }}
                                            >
                                              <ChevronDown size={16} />
                                            </motion.div>
                                          </button>
                                        </div>
                                        <AnimatePresence>
                                          {expandedItems.includes(
                                            child.name,
                                          ) && (
                                            <motion.div
                                              initial={{
                                                height: 0,
                                                opacity: 0,
                                              }}
                                              animate={{
                                                height: "auto",
                                                opacity: 1,
                                              }}
                                              exit={{ height: 0, opacity: 0 }}
                                              className="overflow-hidden"
                                            >
                                              <div className="ml-2 flex flex-col gap-2 border-l border-white/10 pt-1 pb-2 pl-4">
                                                {child.children.map(
                                                  (subChild) => (
                                                    <Link
                                                      key={subChild.name}
                                                      href={subChild.href}
                                                      className="py-1 text-white/50 hover:text-white"
                                                      onClick={() =>
                                                        setIsOpen(false)
                                                      }
                                                    >
                                                      {subChild.name}
                                                    </Link>
                                                  ),
                                                )}
                                              </div>
                                            </motion.div>
                                          )}
                                        </AnimatePresence>
                                      </>
                                    ) : (
                                      <Link
                                        href={child.href}
                                        className="py-1 text-white/60 hover:text-white"
                                        onClick={() => setIsOpen(false)}
                                      >
                                        {child.name}
                                      </Link>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={`sm:text-l py-2 text-base ${
                          pathname === item.href
                            ? "text-[#367FC1]"
                            : "text-white/80"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}

                <div className="pt-4">
                  <CTAButton
                    href="/contact-us"
                    onClick={() => setIsOpen(false)}
                  >
                    Get in Touch
                  </CTAButton>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Contact Popup */}
      <ContactPopup
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

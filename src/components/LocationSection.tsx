"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Mail, Phone, ExternalLink } from "lucide-react";

const locations = [
  {
    id: "hp",
    name: "Himachal Pradesh",
    city: "Solan Office",
    address: "1st Floor, Sahni Complex Near Hari Mandir, Rajgarh Road, Kotlanala, Solan",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    // Solan location
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.298516086884!2d77.10390287532386!3d30.906167474495574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f81fb09b6fa05%3A0xb7acff17eccdee00!2sSahni%20Eye%20Care!5e0!3m2!1sen!2sin!4v1714458467432!5m2!1sen!2sin",
  },
  {
    id: "pb",
    name: "Punjab",
    city: "Zirakpur Office",
    address: "Dovetail Solutions, Office No 203, Block A 2nd Floor AK Trade Center Zirakpur Punjab (Chandigarh) 140603",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    // Zirakpur location (Dovetail Solutions focus)
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.880556209587!2d76.81929037537!3d30.64285357462791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feb38ee550551%3A0x518d26e8e1bebaaf!2sAK%20TRADE%20CENTRE!5e0!3m2!1sen!2sin!4v1746001906000!5m2!1sen!2sin",
  },
  {
    id: "hr",
    name: "Ambala",
    city: "Ambala Office",
    address: "Office No-3, 1st Floor, Building No - 91, Near Vishal Mega Mart, Prem Nagar, Ambala City -134003, Haryana",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    // Ambala location
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.219832663953!2d76.78496667531398!3d30.367846874762883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fc91ed8252655%3A0x7423bb5c62a75dfb!2sVishal%20Mega%20Mart!5e0!3m2!1sen!2sin!4v1714458531189!5m2!1sen!2sin",
  },
  {
    id: "ggn",
    name: "Gurugram",
    city: "Gurugram Office",
    address:
      "7th Floor Welldone Tech Park, Unit No-701, Worxspace Coworking LLP, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    email: "info@dovetailsolutions.in",
    phone: "+91-9459288867",
    // Gurugram location
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.00494498357!2d77.03550647549298!3d28.418667175780287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d237ffd22d529%3A0x369479440227aa45!2sWorxspace%20Coworking!5e0!3m2!1sen!2sin!4v1746014742790!5m2!1sen!2sin",
  },
];

const LocationSection = () => {
  const [activeId, setActiveId] = useState("hp");
  const activeLocation = locations.find((l) => l.id === activeId) || locations[0];

  return (
    <section className="relative w-full py-8 md:py-16 overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#367FC1_100%)]">
      {/* Decorative Blur Spheres - Softened for light theme */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[50vw] max-w-[700px] aspect-square bg-[#367FC1] opacity-[0.05] blur-[150px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-[10%] right-[-10%] w-[45vw] max-w-[600px] aspect-square bg-[#367FC1] opacity-[0.05] blur-[140px] rounded-full mix-blend-multiply" />
      </div>

      <div className="relative z-10 w-full max-w-[1521px] px-6 mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full border border-[#213A95]/20 bg-[#213A95]/5 backdrop-blur-xl mb-6 shadow-sm"
          >
            <span className="text-[#213A95] text-[10px] md:text-[12px] font-poppins font-medium">
              Presence
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[28px] md:text-[48px] font-bold text-[#213A95] mb-6 font-inter leading-tight"
          >
            Where we work
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-black text-[12px] md:text-[14px] font-lexend font-light"
          >
            Serving clients with trust and consistent results
          </motion.p>
        </div>

        {/* Content Content Container */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch min-h-[500px]">
          
          {/* Left: Location Selection Cards */}
          <div className="w-full lg:w-[35%] flex flex-col gap-4">
            {locations.map((loc) => {
              const isActive = activeId === loc.id;
              return (
                <motion.div
                  key={loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className={`
                    relative cursor-pointer transition-all duration-500 rounded-[24px] p-6 border overflow-hidden
                    ${isActive 
                      ? "bg-white/5 border-white/30 shadow-lg scale-[1.02]" 
                      : "border-black/5 opacity-60 hover:opacity-100 hover:bg-white/5 hover:border-black/10 hover:scale-[1.01]"
                    }
                  `}
                >
                  <div className="relative z-10">
                    <h3 className={`text-[20px] md:text-[32px] font-bold mb-3 font-inter text-[#213A95]`}>
                      {loc.name}
                    </h3>
                    <div className="flex flex-col gap-2">
                       <p className={`text-[12px] md:text-[14px] font-poppins leading-relaxed ${isActive ? "text-white" : "text-[#213A95]"}`}>
                         {loc.address}
                       </p>
                       {isActive && (
                         <motion.div 
                           initial={{ opacity: 0, height: 0 }}
                           animate={{ opacity: 1, height: "auto" }}
                           className="mt-4 pt-4 border-t border-[#213A95]/10 flex flex-col gap-2"
                         >
                           <div className="flex items-center gap-2 text-white text-[12px] md:text-[13px] font-poppins">
                             <Mail size={14} className="text-white" />
                             {loc.email}
                           </div>
                           <div className="flex items-center gap-2 text-white text-[12px] md:text-[13px] font-poppins">
                             <Phone size={14} className="text-white" />
                             {loc.phone}
                           </div>
                           <button className="flex items-center gap-2 text-[#213A95] font-poppins font-medium text-[12px] mt-2 group/btn">
                             View map <ExternalLink size={12} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                           </button>
                         </motion.div>
                       )}
                    </div>
                  </div>

                  {/* Fluid Glass Effect (Active highlights) */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeGlass"
                      className="absolute inset-0 bg-linear-to-br from-[#213A95]/10 to-transparent pointer-events-none"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right: Map Container */}
          <div className="w-full lg:w-[65%] rounded-[32px] overflow-hidden border border-black/5 relative bg-black/2 backdrop-blur-xl shadow-xl min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full relative"
              >
                <iframe
                  title={`Map showing ${activeLocation.name}`}
                  src={activeLocation.mapUrl}
                  width="100%"
                  height="100%"
                  className="w-full h-full min-h-[400px] brightness-[0.9] contrast-[1.1] hue-rotate-180"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                {/* Subtle Overlay to blend the map slightly with theme */}
                <div className="absolute inset-0 pointer-events-none" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .font-poppins { font-family: var(--font-poppins), sans-serif; }
        .font-inter { font-family: var(--font-inter), sans-serif; }
        .font-opensans { font-family: var(--font-open-sans), sans-serif; }
        .font-lexend { font-family: var(--font-lexend-tera), sans-serif; }
      `}</style>

      <div className="absolute top-[20%] left-[10%] w-[250px] h-[250px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute top-[20%] left-[40%] w-[250px] h-[250px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute top-[70%] left-[2%] w-[400px] h-[400px] bg-[#367FC1] rounded-full blur-[70px] pointer-events-none" />
    </section>
  );
};

export default LocationSection;

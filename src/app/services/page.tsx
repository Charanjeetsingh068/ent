import React from 'react';
import type { Metadata } from "next";
import Footer from '@/components/Footer';
import Brands from '@/components/Brand';
import Hero from '@/components/Services/Hero';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/Services/FAQSection';
import WhatWeBuild from '@/components/Services/WhatWeBuild';

export const metadata: Metadata = {
  title: {
    absolute: "Complete IT & Digital Marketing Services | Entec Media",
  },
  description: "Explore complete IT, digital marketing & Tally services in India. Find the right solutions to grow, automate, and scale your business.",
  keywords: ["Tally Services", "digital marketing services", "tally services", "IT solutions company", "business services provider"],
};

export default function ServicesPage() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <Brands />
      <WhatWeBuild />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

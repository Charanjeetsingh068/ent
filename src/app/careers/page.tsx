import type { Metadata } from "next";
import Brands from '@/components/Brand';
import Hero from '@/components/Career/Hero';
import Footer from '@/components/Footer';
import FAQSection from '@/components/Services/FAQSection';
import Careers from '@/components/Career/Careers';
import React from 'react';


export const metadata: Metadata = {
  title: {
    absolute: "Build Your Career with Entec Media | Careers",
  },
  description: "Explore exciting career opportunities at Entec Media. Join our team and grow in IT, digital marketing, and visual content production.",
  keywords: ["career in India", "job opportunities in digital marketing", "IT jobs in India", "join our team", "career growth opportunities"],
};

export default function CareersPage() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <Brands />
      <Careers />
      <FAQSection />
      <Footer />
    </main>
  );
}
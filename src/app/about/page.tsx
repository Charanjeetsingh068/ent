import React from 'react';
import type { Metadata } from "next";
import Hero from "../../components/About/Hero";
import Brands from "../../components/Brand";
import Aboutinner from "../../components/About/Aboutinner";
import AboutGallery from "../../components/About/AboutGallery";
import AboutValues from "../../components/About/AboutValues";
import Footer from '@/components/Footer';
import FAQSection from '@/components/FAQSection';

export const metadata: Metadata = {
  title: {
    absolute: "Trusted IT & Digital Marketing Agency | About Entec Media",
  },
  description: "Learn about Entec Media, a trusted agency delivering custom IT solutions, digital marketing, and visual content production.",
  keywords: ["IT solutions company in India", "digital transformation company", "business solutions provider", "IT consulting services", "tally software company"],
};

export default function AboutPage() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <Brands />
      <Aboutinner />
      <AboutGallery />
      <AboutValues />
      <FAQSection />
      <Footer />
    </main>
  );
}

import React from 'react';
import type { Metadata } from "next";
import Hero from '@/components/Blog/Hero';
import Brands from '@/components/Brand';
import Blogs from '@/components/Blog/Blogs';
import Footer from '@/components/Footer';
import FAQSection from '@/components/FAQSection';

export const metadata: Metadata = {
  title: {
    absolute: "Latest Digital Marketing, IT & Tally Blogs | Expert Insights",
  },
  description: "Explore the latest blogs on digital marketing, IT, and Tally. Get expert tips, trends, and strategies to grow your business online.",
  keywords: ["Blogs", "SEO tips", "Tally tutorials", "marketing trends", "business growth tips"],
};

export default function BlogsPage() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <Brands />
      <Blogs />
      <FAQSection />
      <Footer />
    </main>
  );
}

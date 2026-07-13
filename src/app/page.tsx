import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "../components/Hero";
import Brands from "../components/Brand";
import About from "../components/About";
import ServicesSection from "../components/ServicesSection";

const TechnologyStack = dynamic(() => import("../components/TechnologyStack"), { ssr: true });
const Gallery = dynamic(() => import("@/components/Gallery"), { ssr: true });
const BlogsSection = dynamic(() => import("@/components/BlogsSection"), { ssr: true });
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"), { ssr: true });
const LocationSection = dynamic(() => import("@/components/LocationSection"), { ssr: true });
const FAQSection = dynamic(() => import("@/components/FAQSection"), { ssr: true });
const Footer = dynamic(() => import("../components/Footer"), { ssr: true });

export const metadata: Metadata = {
  title: {
    absolute: "Entec Media | IT and Digital Marketing Agency",
  },
  description: "Entec Media offers IT, digital marketing, web development & branding services. Get smart, scalable solutions to grow your business faster.",
  keywords: ["entec media", "digital marketing services", "IT services company", "business automation solutions"],
};

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <Hero />
      <About />
      <Brands />
      <ServicesSection />
      <TechnologyStack />
      <Gallery />
      <BlogsSection />
      <TestimonialsSection />
      <LocationSection />
      <FAQSection />
      <Footer />
    </main>
  );
}

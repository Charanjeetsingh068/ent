import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: {
    absolute: "Innovative IT Projects & Digital Portfolio | Entec Media",
  },
  description: "Explore our diverse portfolio of high-impact IT solutions, custom Tally integrations, and data-driven digital marketing campaigns designed for modern businesses.",
  keywords: [
    "IT projects showcase",
    "software development portfolio",
    "Tally customization showcase",
    "digital marketing portfolio",
    "e-commerce platforms",
    "Entec Media portfolio",
    "enterprise applications",
  ],
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}

import type { Metadata } from "next";
import DigitalMarketingClient from "./DigitalMarketingClient";

export const metadata: Metadata = {
  title: {
    absolute: "Result-Driven Digital Marketing Services | Entec Media",
  },
  description: "Drive real growth with result-driven digital marketing services in India. Expert SEO, social media & Google Ads to boost traffic and leads fast",
  keywords: ["digital marketing services in India", "SEO services", "social media marketing", "Google Ads services", "online marketing company"],
};

export default function DigitalMarketingPage() {
  return <DigitalMarketingClient />;
}

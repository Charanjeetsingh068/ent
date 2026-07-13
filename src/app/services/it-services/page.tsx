import type { Metadata } from "next";
import ITServicesClient from "./ITServicesClient";

export const metadata: Metadata = {
  title: {
    absolute: "Reliable & Scalable IT Services | Entec Media",
  },
  description: "Choose a reliable IT services company in India offering scalable solutions, consulting, and support to streamline your business operations.",
  keywords: ["IT services company in India", "managed IT services", "software solutions", "IT consulting services", "business IT support"],
};

export default function ITServicesPage() {
  return <ITServicesClient />;
}

import type { Metadata } from "next";
import DovePharmaBazarClient from "./DovePharmaBazarClient";

export const metadata: Metadata = {
  title: {
    absolute: "Advanced Pharma Management Software in India | DovePharmaBazaar",
  },
  description: "Manage billing, inventory & sales with DovePharmaBazar, a powerful pharma management software in India built for pharmacies, distributors & businesses.",
  keywords: ["pharma management software", "pharmacy billing software", "pharma CRM software", "pharmaceutical software"],
};

export default function DovePharmaBazarPage() {
  return <DovePharmaBazarClient />;
}

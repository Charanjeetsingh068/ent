import type { Metadata } from "next";
import TallyTrainingClient from "./TallyTrainingClient";

export const metadata: Metadata = {
  title: {
    absolute: "Tally Training Expert in India | Certified & Trusted Partner",
  },
  description: "Get expert Tally services in India from certified professionals. Customization, support & ERP solutions to simplify your accounting.",
  keywords: ["tally training", "tally customization", "tally support services", "tally ERP solutions", "GST accounting software", "tally on cloud"],
};

export default function TallyTrainingPage() {
  return <TallyTrainingClient />;
}

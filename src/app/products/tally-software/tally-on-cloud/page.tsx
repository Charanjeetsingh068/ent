import type { Metadata } from "next";
import TallyonCloudClient from "./TallyonCloudClient";

export const metadata: Metadata = {
  title: {
    absolute: "Tally on Cloud - Run Tally Prime Online Anywhere | Entec Media",
  },
  description: "Access your Tally Prime data from anywhere, anytime with Tally on Cloud. Secure, reliable, and high-performance cloud hosting for Tally by Entec Media.",
  keywords: ["tally on cloud", "tally prime online", "remote tally access", "tally cloud hosting", "entec media"],
};

export default function TallyOnCloudPage() {
  return <TallyonCloudClient />;
}
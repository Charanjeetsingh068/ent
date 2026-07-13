import type { Metadata } from "next";
import JointVenturesClient from "./JointVenturesClient";

export const metadata: Metadata = {
  title: {
    absolute: "Strategic Joint Ventures | Entec Media & Arena",
  },
  description: "Explore our strategic IT joint venture with Arena Info Solutions, delivering innovative solutions through strong technology partnerships.",
  keywords: ["joint venture company in India", "tally trainers", "collaboration company", "IT solutions partner", "strategic alliances"],
};

export default function JointVenturesPage() {
  return <JointVenturesClient />;
}

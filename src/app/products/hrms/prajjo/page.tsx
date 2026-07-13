import type { Metadata } from "next";
import PrajjoClient from "./PrajjoClient";

export const metadata: Metadata = {
  title: {
    absolute: "Prajjo | Enterprise HRMS Solution in India",
  },
  description: "Experience premium HR management with Prajjo. A complete enterprise HRMS solution for modern businesses in India.",
  keywords: ["Prajjo HRMS", "enterprise HR software", "HRMS solutions", "employee management", "Prajjo Dovetail"],
};

export default function PrajjoPage() {
  return <PrajjoClient />;
}

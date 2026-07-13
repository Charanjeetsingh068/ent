import type { Metadata } from "next";
import SalesveraClient from "./SalesveraClient";

export const metadata: Metadata = {
  title: {
    absolute: "All-in-One Sales & HR Management Software in India | SalesVera",
  },
  description: "Streamline your business with SalesVera, an all-in-one sales and HR management software in India. Manage leads, employees & growth in one place.",
  keywords: ["Sales management software", "Sales management", "Hr management", "sales automation software", "business management software"],
};

export default function SalesveraPage() {
  return <SalesveraClient />;
}

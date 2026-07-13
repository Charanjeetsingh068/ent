import type { Metadata } from "next";
import VtigerClient from "./VtigerClient";

export const metadata: Metadata = {
  title: {
    absolute: "Vtiger CRM | Comprehensive Customer Relationship Management",
  },
  description: "Streamline your sales, marketing, and support with Vtiger CRM. The all-in-one CRM solution for growing businesses.",
  keywords: ["Vtiger CRM", "CRM software", "customer relationship management", "Vtiger Dovetail", "sales automation"],
};

export default function VtigerPage() {
  return <VtigerClient />;
}

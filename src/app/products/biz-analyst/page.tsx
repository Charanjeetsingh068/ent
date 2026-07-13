import type { Metadata } from "next";
import BizanalystClient from "./BizanalystClient";

export const metadata: Metadata = {
  title: {
    absolute: "Biz Analyst - Business Intelligence for Tally | Entec Media",
  },
  description: "Get real-time business intelligence and reports from your Tally data with Biz Analyst. Manage your business on the go with our mobile app.",
  keywords: ["biz analyst", "tally mobile app", "business intelligence", "tally reports on mobile"],
};

export default function BizAnalystPage() {
  return <BizanalystClient />;
}

import type { Metadata } from "next";
import TankhaPayClient from "./TankhaPayClient";

export const metadata: Metadata = {
  title: {
    absolute: "Tankha Pay | Advanced Payroll & Attendance Software",
  },
  description: "Simplify payroll and attendance with Tankha Pay. The leading automated payroll solution for businesses in India.",
  keywords: ["Tankha Pay HRMS", "payroll software", "attendance management", "Tankha Pay Dovetail", "salary management software"],
};

export default function TankhaPayPage() {
  return <TankhaPayClient />;
}

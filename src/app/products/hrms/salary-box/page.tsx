import type { Metadata } from "next";
import SalaryBoxClient from "./SalaryBoxClient";

export const metadata: Metadata = {
  title: {
    absolute: "Salary Box | Advanced Payroll & Attendance Software",
  },
  description: "Simplify payroll and attendance with Salary Box. The leading automated payroll solution for businesses in India.",
  keywords: ["Salary Box HRMS", "payroll software", "attendance management", "Salary Box Dovetail", "salary management software"],
};

export default function SalaryBoxPage() {
  return <SalaryBoxClient />;
}

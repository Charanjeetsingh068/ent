import type { Metadata } from "next";
import EducationClient from "./EducationClient";

export const metadata: Metadata = {
  title: {
    absolute: "Top Tally Training Institute in India | Job-Ready Courses",
  },
  description: "Join a top Tally training institute in India. Learn accounting, GST & get certified with practical, job-ready courses for your career.",
  keywords: ["tally training institute in India", "tally course", "accounting training institute", "GST training course", "tally classes"],
};

export default function EducationPage() {
  return <EducationClient />;
}

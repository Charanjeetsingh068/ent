import type { Metadata } from "next";
import TallySoftwareServicesClient from "./TallySoftwareServicesClient";

export const metadata: Metadata = {
  title: {
    absolute: "Powerful Tally Software Solutions in India | Smart Accounting",
  },
  description: "Get powerful Tally software solutions in India including TallyPrime for accounting, GST billing, and business management with ease.",
  keywords: ["Tally software solutions", "TallyPrime software", "accounting software India", "GST billing software", "Tally ERP solutions"],
};

export default function TallySoftwareServicesPage() {
  return <TallySoftwareServicesClient />;
}

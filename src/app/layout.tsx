import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import PageLoader from "../components/ui/PageLoader";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "Entec Media | %s",
    default: "Entec Media | IT and Digital Marketing Agency",
  },
  description: "Entec Media is a full-service IT and Digital Marketing Agency specializing in software development, cybersecurity, and digital solutions. Trusted by businesses across sectors for reliability and innovation.",
  icons: {
    icon: "/favicon.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-black dark:text-slate-100"
        suppressHydrationWarning
      >
        <PageLoader />
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}

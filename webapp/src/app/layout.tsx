import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: "Nourish Nexus | Integrated Learning & Impact Platform",
  description:
    "Enterprise LMS, ERP, CRM, and AI orchestration platform serving learners in Sudan and worldwide with inclusive, privacy-first design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cairo.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}

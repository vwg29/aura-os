import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AURA OS — Multi-Branch Management Platform",
  description: "Centralized operating system for companies with multiple branches, agencies, and locations. Complete HQ visibility and control.",
  keywords: [
    "multi-branch management software",
    "HQ management software",
    "branch management system",
    "franchise management software",
    "centralized inventory management",
    "restaurant chain management",
    "retail chain management",
    "نظام إدارة الفروع",
    "نظام إدارة الشركات متعددة الفروع",
    "الإدارة المركزية للفروع",
  ],
  authors: [{ name: "AURA OS" }],
  openGraph: {
    title: "AURA OS — Your Entire Company. One Intelligent HQ.",
    description: "Centralized control over branches, agencies, employees, inventory, and operations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LinqAI | AI-Powered Business Automation Platform",
  description:
    "LinqAI is a scalable AI-powered platform designed to automate workflows, streamline operations, and deliver intelligent insights. Built for performance, security, and real-world deployment.",
  keywords: [
    "LinqAI",
    "AI automation platform",
    "SaaS",
    "workflow automation",
    "business intelligence",
    "Next.js SaaS",
  ],
  authors: [{ name: "LinqAI Team" }],
  creator: "LinqAI",
  metadataBase: new URL("https://yourdomain.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
    </ClerkProvider>
  );
}

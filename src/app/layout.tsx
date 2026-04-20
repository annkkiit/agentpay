import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgentPay — One balance, access to every API on the internet",
  description:
    "Give your AI agents instant access to 300+ premium APIs. No subscriptions. No API keys. Just pay per request with micropayments.",
  openGraph: {
    title: "AgentPay — One balance, access to every API on the internet",
    description:
      "Give your AI agents instant access to 300+ premium APIs. No subscriptions. No API keys. Just pay per request.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

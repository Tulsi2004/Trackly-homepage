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
  title: "Trackly — Workforce Intelligence Platform",
  description:
    "Trackly helps businesses monitor productivity, track work hours, analyze workforce performance, and make smarter operational decisions through real-time insights and analytics.",
  keywords: [
    "workforce intelligence",
    "employee productivity",
    "workforce monitoring",
    "time tracking",
    "team analytics",
    "performance analytics",
  ],
  openGraph: {
    title: "Trackly — Workforce Intelligence Platform",
    description:
      "Track every hour. Understand every team. Improve every outcome.",
    siteName: "Trackly",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-white">
        {children}
      </body>
    </html>
  );
}

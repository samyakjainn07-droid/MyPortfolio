import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { personalData } from "@/data/personal";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${personalData.name} — Full Stack Software Engineer & Systems Builder`,
  description: personalData.introduction,
  keywords: [
    "Samyak Jain",
    "Software Engineer",
    "Full Stack",
    "Next.js",
    "React",
    "TypeScript",
    "Distributed Systems",
    "Frontend",
    "Backend",
    "Go",
    "Python",
  ],
  authors: [{ name: personalData.name, url: "https://samyakjain.dev" }],
  creator: personalData.name,
  openGraph: {
    title: `${personalData.name} — Full Stack Software Engineer`,
    description: personalData.shortTagline,
    type: "website",
    locale: "en_US",
    siteName: `${personalData.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalData.name} — Full Stack Software Engineer`,
    description: personalData.shortTagline,
    creator: "@samyakjain",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-slate-100 font-sans selection:bg-cyan-500/20 selection:text-cyan-300 min-h-screen`}
      >
        <CustomCursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

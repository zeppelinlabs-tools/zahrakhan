import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zahra Khan | Data Scientist & Machine Learning Engineer",
  description: "Professional portfolio of Zahra Khan, MS in Data Science and Engineering candidate at City College of New York (CCNY) and BS in Computer Science graduate from Lehman College. Exploring machine learning, analytics, and software engineering.",
  keywords: ["Zahra Khan", "Data Science", "Machine Learning", "Computer Science", "Portfolio", "Data Analyst", "New York"],
  authors: [{ name: "Zahra Khan" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-zinc-100 selection:bg-violet-500/30 selection:text-violet-200">
        <Navbar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

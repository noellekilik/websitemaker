import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { HydrateProvider } from "@/components/layout/HydrateProvider";
import { Navbar } from "@/components/layout/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CaseCraft Mastery | Learn Case Interviews",
  description:
    "An original, IXL-style mastery-learning platform for consulting case interview prep: skill map, adaptive practice, mastery scoring, case gym, and more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#f7f8fa] text-slate-900">
        <HydrateProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </HydrateProvider>
      </body>
    </html>
  );
}

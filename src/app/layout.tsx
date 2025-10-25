import type { Metadata } from "next";
import { Syne } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Toaster } from "sonner";
import "./globals.css";

gsap.registerPlugin(ScrollTrigger);

const syneSans = Syne({
  variable: "--font-syne-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prem's Portfolio",
  description:
    "Explore Prem's creative works, projects, and experience in design and development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${syneSans.variable} antialiased`}>
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}

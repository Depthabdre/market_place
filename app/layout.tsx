import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar"; // Note: Points to root components

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ReTex Market | AASTU Group 4",
  description: "Recycled PET Textile Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

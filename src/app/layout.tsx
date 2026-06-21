import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeRegistry from "@/components/ThemeRegistry";
import "./globals.css";
import toast, { Toaster } from 'react-hot-toast';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SVIC Group Of Companies",
  description: "Official portal for SVIC Group Of Companies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      style={{ height: "100%", scrollBehavior: "smooth" }}
    >
      <body style={{ minHeight: "100%", display: "flex", flexDirection: "column", backgroundColor: "#f8fafc" }}>
        <ThemeRegistry>
          {children}
          <Toaster position="top-right" reverseOrder={false} />
        </ThemeRegistry>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishwaraj Kamble — Backend / Full Stack Engineer",
  description:
    "Software engineer with 3+ years building scalable backend systems, APIs, and cloud infrastructure. Open to full-time opportunities.",
  authors: [{ name: "Vishwaraj Kamble" }],
  openGraph: {
    title: "Vishwaraj Kamble — Backend / Full Stack Engineer",
    description:
      "Software engineer with 3+ years building scalable backend systems, APIs, and cloud infrastructure.",
    siteName: "Vishwaraj Kamble",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body className="bg-[#f9f9f9] text-[#1a1c1c] antialiased">
        {children}
      </body>
    </html>
  );
}
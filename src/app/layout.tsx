import type { Metadata, Viewport } from "next";
import { DM_Sans, Martian_Mono } from "next/font/google";
import "./globals.css";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

const dmSans = DM_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-main",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#062e2d",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Iniubong Udofot | Product Engineer & Senior Software Engineer",
  description:
    "Product Engineer and Senior Software Engineer building production applications across climate technology, healthcare, mobility, AI, and education.",
  keywords: [
    "Fullstack Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Software Engineer",
    "Frontend Specialist",
    "Iniubong Udofot",
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "IU Portfolio",
  },
  openGraph: {
    title: "Iniubong Udofot | Product Engineer & Senior Software Engineer",
    description:
      "From product idea to production: architecture, frontend systems, full-stack delivery, testing, and launch.",
    type: "website",
    url: "https://gloriouslive.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${martianMono.variable}`}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.svg" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

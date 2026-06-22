import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const { name, role, tagline, socials } = portfolioData.personalInfo;

export const metadata: Metadata = {
  title: `${name} | ${role}`,
  description: tagline,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  keywords: [
    "Full-Stack Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Framer Motion",
    "Tailwind CSS Portfolio",
  ],
  authors: [{ name: name }],
  creator: name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://seisen.vercel.app", // Canonical placeholder, change to production domain
    title: `${name} | ${role}`,
    description: tagline,
    siteName: `${name} Portfolio`,
    images: [
      {
        url: "/images/portrait.png",
        width: 800,
        height: 1000,
        alt: `${name} Portrait`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${name} | ${role}`,
    description: tagline,
    images: ["/images/portrait.png"],
    creator: "@Seisen88",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data Schema for Person/Developer
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": name,
    "jobTitle": role,
    "description": tagline,
    "url": "https://seisen.vercel.app",
    "sameAs": [
      socials.github || "",
      socials.linkedin || "",
      socials.twitter || "",
    ].filter(Boolean),
    "knowsAbout": [
      "Software Engineering",
      "Web Development",
      "User Interface Design",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-black selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}

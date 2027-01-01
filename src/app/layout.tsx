import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.url),
  title: {
    default: `${PROFILE.name} — Applied AI, RAG & ML Systems Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.subheadline,
  keywords: [
    "Anmol Srivastava",
    "Dragz",
    "AI Engineer",
    "ML Engineer",
    "RAG",
    "Computer Vision",
    "Vision Mamba",
    "OpenVINO",
    "HeteroInfer",
    "IIIT Nagpur",
    "AdaptEd_Shifu",
    "BUGSage",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.url }],
  creator: PROFILE.name,
  alternates: {
    canonical: PROFILE.url,
  },
  openGraph: {
    type: "website",
    url: PROFILE.url,
    title: `${PROFILE.name} — Applied AI, RAG & ML Systems Engineer`,
    description: PROFILE.subheadline,
    siteName: PROFILE.domain,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@anmol1140w",
    title: `${PROFILE.name} — Applied AI, RAG & ML Systems Engineer`,
    description: PROFILE.subheadline,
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
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    url: PROFILE.url,
    email: `mailto:${PROFILE.email}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.institution,
    },
    sameAs: [
      PROFILE.socials.github,
      PROFILE.socials.huggingface,
      PROFILE.socials.linkedin,
      PROFILE.socials.leetcode,
      PROFILE.socials.x,
      PROFILE.socials.bluesky,
    ],
    jobTitle: "AI / ML Engineer (Undergraduate)",
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#090b10] text-[#f4f4f6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

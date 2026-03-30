import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { CursorGlow } from "@/components/CursorGlow";
import { seo, siteProfile } from "@/data/resume";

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

const metadataBase = new URL(seo.siteUrl);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: seo.title,
    template: `%s | ${siteProfile.fullName}`,
  },
  description: seo.description,
  keywords: [
    "Backend Engineer",
    "Java",
    "Spring Boot",
    "TypeScript",
    "Node.js",
    "AWS",
    "Distributed Systems",
  ],
  authors: [{ name: siteProfile.fullName }],
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: metadataBase,
    siteName: siteProfile.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    site: seo.twitterSite,
    creator: seo.twitterCreator,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <Providers>
          <CursorGlow />
          {children}
        </Providers>
      </body>
    </html>
  );
}

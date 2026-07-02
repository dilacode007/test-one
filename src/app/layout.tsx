import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brand Pilot Agency | Social Media Growth Services",
  description: "Professional Social Media Marketing Agency providing Facebook, Instagram, YouTube and TikTok Followers, Likes, Views and Subscribers. Real, high-quality engagement for creators and brands.",
  keywords: [
    "social media growth",
    "facebook followers",
    "facebook likes",
    "instagram followers",
    "instagram likes",
    "instagram views",
    "youtube subscribers",
    "youtube views",
    "tiktok followers",
    "tiktok likes",
    "tiktok views",
    "brand pilot agency",
    "sri lanka boosting agency"
  ],
  authors: [{ name: "Brand Pilot Agency" }],
  openGraph: {
    title: "Brand Pilot Agency | Social Media Growth Services",
    description: "Professional Social Media Marketing Agency providing Facebook, Instagram, YouTube and TikTok Followers, Likes, Views and Subscribers.",
    type: "website",
    url: "https://brandpilotagency.com",
    siteName: "Brand Pilot Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Pilot Agency | Social Media Growth Services",
    description: "Grow your social media presence with real high-quality engagement.",
  },
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-bg-dark text-foreground font-sans min-h-screen relative overflow-x-hidden selection:bg-neon-blue/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}

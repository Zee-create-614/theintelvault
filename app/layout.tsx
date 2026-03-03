import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Intel Vault — Breaking News & Global Intelligence",
  description: "Real-time breaking news, geopolitical intelligence, and global security updates. No spin. No delay. Just intel.",
  openGraph: {
    title: "The Intel Vault",
    description: "Breaking News & Global Intelligence",
    url: "https://theintelvault.com",
    siteName: "The Intel Vault",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@TheIntelVault",
    creator: "@TheIntelVault",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

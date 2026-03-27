import type { Metadata, Viewport } from "next";
import { Cinzel, Sora } from "next/font/google";
import { getMetadataBase } from "@/lib/metadata";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1a1028",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Duet Night Codex",
    template: "%s · Duet Night Codex",
  },
  description:
    "Community-driven, open-source Duet Night Abyss database and wiki — characters, weapons, timelines, and more.",
  openGraph: {
    title: "Duet Night Codex",
    description: "Community-driven Duet Night Abyss database and codex.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${cinzel.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

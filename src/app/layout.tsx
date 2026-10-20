import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { IconDefs } from "@/components/icons";
import { profile } from "@/content";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description = `${profile.title} · ${profile.tagline}. ${profile.bio}`;

export const metadata: Metadata = {
  title: `${profile.name} · ${profile.title}`,
  description,
  openGraph: { title: profile.name, description, type: "website" },
  twitter: { card: "summary_large_image", title: profile.name, description },
};

export const viewport: Viewport = { themeColor: "#0b0f1e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <IconDefs />
        {children}
      </body>
    </html>
  );
}

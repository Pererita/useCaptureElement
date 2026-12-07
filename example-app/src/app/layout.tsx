import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const title = "useCaptureElement — Captura elementos del DOM en React";
const description =
  "Hook de React y Next.js para capturar cualquier elemento HTML como PNG, JPEG, WEBP, SVG o PDF, con marca de agua, scroll completo y copia al portapapeles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "React",
    "Next.js",
    "hook",
    "captura de pantalla",
    "screenshot",
    "html-to-image",
    "PDF",
    "SVG",
  ],
  authors: [{ name: "Jesús Alfonso Perera Angel", url: "https://github.com/Pererita" }],
  openGraph: {
    title,
    description,
    url: "https://github.com/Pererita/useCaptureElement",
    siteName: "useCaptureElement",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "Preview de useCaptureElement",
      },
    ],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

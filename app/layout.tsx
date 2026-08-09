import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Accessibility AI — Accessibility, fixed with context.",
  description: "Accessibility AI is an AI accessibility engineer that understands webpage context, generates production-ready accessibility patches, and keeps you in control.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#2563EB" />
        {/* Favicon / Title tags already handled by Next.js metadata */}
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

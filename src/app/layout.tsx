import React from "react";
import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Mono } from "next/font/google";
import { BotanicalAtmosphere } from "@/components/ui/botanical-atmosphere";
import "./globals.css";

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(_){}})();`;

const title = "Darío Martínez Kostyuk (Vukio) | Linktree - Rust, Kubernetes y Linux";
const description =
  "Linktree de Darío Martínez Kostyuk (Vukio): Ingeniería Informática en la UCO, Rust, Kubernetes, Linux, self-hosting y coordinador del SalmorejoTech 2026.";

export const metadata: Metadata = {
  metadataBase: new URL("https://linktree.vukio.dev"),
  title,
  description,
  authors: [{ name: "Darío Martínez Kostyuk", url: "https://linktree.vukio.dev" }],
  creator: "Darío Martínez Kostyuk (Vukio)",
  keywords: [
    "Darío Martínez Kostyuk",
    "Dario Martinez Kostyuk",
    "Darío Martínez",
    "Dario Martinez",
    "Darío Kostyuk",
    "Dario Kostyuk",
    "Vukio",
    "000Volk000",
    "Linktree",
    "LinkTree",
    "Linktree Vukio",
    "Linktree Darío Martínez Kostyuk",
    "Linktree Dario Martinez Kostyuk",
    "Rust",
    "Kubernetes",
    "Linux",
    "UCO",
    "SalmorejoTech",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Linktree - Vukio",
    locale: "es_ES",
    firstName: "Darío",
    lastName: "Martínez Kostyuk",
    username: "Vukio",
    title,
    description,
  },
  twitter: { card: "summary", creator: "@000Volk000" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09100c" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${redHatDisplay.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="relative flex min-h-dvh flex-col overflow-x-hidden bg-canvas font-sans text-foreground">
        <BotanicalAtmosphere />
        <div className="relative z-10 flex min-h-dvh flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

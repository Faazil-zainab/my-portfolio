import type { Metadata, Viewport } from "next";
import { Sora, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personal } from "@/lib/data";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://mohamedfaazil.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} — AI & Data Science Engineer`,
    template: `%s — ${personal.name}`,
  },
  description: personal.bio,
  keywords: [
    "Mohamed Faazil",
    "AI Engineer",
    "Data Science",
    "Machine Learning Engineer",
    "Generative AI Developer",
    "Full Stack Developer",
    "LLM",
    "RAG",
    "Azure",
    "Portfolio",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${personal.name} — AI & Data Science Engineer`,
    description: personal.bio,
    siteName: `${personal.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} — AI & Data Science Engineer`,
    description: personal.bio,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00E5FF"/><stop offset="1" stop-color="#7B61FF"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="#050816"/><text x="50" y="68" font-size="58" font-family="Arial" font-weight="bold" text-anchor="middle" fill="url(#g)">F</text></svg>`
          ),
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${syne.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased bg-background text-white">
        {children}
      </body>
    </html>
  );
}

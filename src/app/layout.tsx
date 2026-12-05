import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono, Noto_Sans_SC } from "next/font/google";
import { Providers } from "@/components/Providers";
import { TopNav } from "@/components/TopNav";
import { zhContent } from "@/content/zh";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-noto-sc",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: zhContent.meta.title,
    template: "%s | Yangyang Gao",
  },
  description: zhContent.meta.description,
  openGraph: {
    title: zhContent.meta.title,
    description: zhContent.meta.description,
    type: "website",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    siteName: "Yangyang Gao Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: zhContent.meta.title,
    description: zhContent.meta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${inter.variable} ${notoSansSc.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Providers>
          <TopNav />
          <div className="pt-[72px]">{children}</div>
        </Providers>
      </body>
    </html>
  );
}

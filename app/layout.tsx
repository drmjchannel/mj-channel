import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mjchannel.net"),
  title: { default: "MJ Channel｜施敏婕醫師：皮膚・免疫・兒童成長", template: "%s｜MJ Channel 施敏婕醫師" },
  description: "施敏婕醫師說明皮膚、免疫與兒童成長的常見疑問：可能原因、日常照顧、中西醫各能幫什麼，以及什麼時候該就醫。",
  openGraph: {
    siteName: "MJ Channel",
    locale: "zh_TW",
    type: "website",
    images: [{ url: "/images/dr-shih-hero.jpg", width: 2400, height: 1193, alt: "施敏婕醫師" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@700;900&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MJ Channel | 皮膚、免疫與實證整合醫學",
  description:
    "由醫師主導的醫學衛教平台，聚焦皮膚疾病、過敏免疫與實證整合醫學。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant-TW">
      <body>{children}</body>
    </html>
  );
}

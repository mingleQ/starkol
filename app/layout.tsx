import type { Metadata } from "next";
import "./globals.css";
import DemoChrome from "@/components/DemoChrome";

export const metadata: Metadata = {
  title: "星纪鲤 STAR KOI · AI 商业化中台",
  description:
    "AI 经纪人驱动的体育营销平台 · 撮合 / 提案 / 沟通 / 履约 / 复盘 · 数据沉淀为平台资产",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700;800;900&family=Archivo+Black&family=Archivo:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <DemoChrome />
      </body>
    </html>
  );
}

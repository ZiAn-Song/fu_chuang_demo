import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "数据管理平台",
  description: "AI驱动的数据管理系统",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}
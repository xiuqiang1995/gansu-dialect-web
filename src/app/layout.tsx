import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "甘肃话转换器",
  description: "规则引擎版甘肃味梗转换器：把普通中文整成西北土味网络梗。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}

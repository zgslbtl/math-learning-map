import type { Metadata } from "next";
import "./globals.css";
import "./dark-theme.css";
import "./responsive.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "初中数学，其实是一张网。｜Math Learning Map",
    template: "%s｜Math Learning Map",
  },
  description:
    "从一个知识点出发，看见它的来路与去向。探索初中数学知识关系，寻找可能需要复习的起点。",
  openGraph: {
    title: "Math is a network, not a list.",
    description: "初中数学知识地图 · OPEN LAB 001",
    images: ["/opengraph-image"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          跳到主要内容
        </a>
        {children}
      </body>
    </html>
  );
}

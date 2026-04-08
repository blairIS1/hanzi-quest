import type { Metadata } from "next";
import { ZCOOL_KuaiLe } from "next/font/google";
import "./globals.css";

const kuaile = ZCOOL_KuaiLe({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = { title: "汉字大冒险 Hanzi Quest" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body className={kuaile.className}>{children}</body></html>;
}

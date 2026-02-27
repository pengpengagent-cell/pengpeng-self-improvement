import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PengPeng Self-Improvement Dashboard",
  description: "PengPeng自律改善ダッシュボード — パフォーマンス分析・改善提案・予測分析",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className="dark">
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}

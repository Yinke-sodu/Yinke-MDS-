import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { siteContent } from '@/content/site';
import { Footer } from '@/sections/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: `${siteContent.name} · ${siteContent.tagline}`,
  description: siteContent.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        {/* MiSans 可变字体：单一文件覆盖 100–700 字重，未安装时回退系统字体 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/misans@5.0.0/lib/Normal/MiSansVF.min.css"
        />
      </head>
      <body className="min-h-screen bg-bg">
        <Header />
        <div className="flex h-[calc(100vh-56px)] overflow-hidden">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col bg-surface overflow-y-auto">
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}

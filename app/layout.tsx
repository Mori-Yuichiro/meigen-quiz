import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import Header from '../components/layout/Header';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '偉人の言葉クイズ',
  description: '偉人たちの名言を学びながら挑戦するクイズアプリ。カテゴリ別に10問出題！',
  openGraph: {
    title: '偉人の言葉クイズ',
    description: '偉人たちの名言を学びながら挑戦するクイズアプリ。カテゴリ別に10問出題！',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="max-w-5xl mx-auto px-4 py-6 pb-20 sm:pb-6">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}

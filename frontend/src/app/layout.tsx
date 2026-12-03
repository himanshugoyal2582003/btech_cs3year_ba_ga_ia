import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor, ScrollProgress } from '@/components/ui/ScrollProgress';
import { AiConcierge } from '@/components/ui/AiConcierge';
import { PageTransition } from '@/components/layout/PageTransition';

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const sansFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'The Angaar Labs — Websites & Digital Products Forged in Fire',
    template: '%s | The Angaar Labs',
  },
  description:
    'The Angaar Labs is a flagship web development and digital product studio building high-converting websites, e-commerce stores, CRMs, and SaaS platforms.',
  openGraph: {
    title: 'The Angaar Labs — Websites & Digital Products Forged in Fire',
    description:
      'Flagship web-dev studio crafting bold UI, 60fps motion, and production full-stack software.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'The Angaar Labs',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="min-h-screen bg-base text-ink antialiased selection:bg-ember selection:text-white">
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <AiConcierge />
      </body>
    </html>
  );
}

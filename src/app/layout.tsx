import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Abdul Rafay | Senior AI Engineer & Full-Stack Developer',
    template: '%s | Abdul Rafay',
  },
  description:
    'Portfolio of Abdul Rafay — Senior Full-Stack & AI Engineer building performant Next.js, TypeScript, and Gemini AI applications.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased selection:bg-neon-pink/15 selection:text-neon-pink-dark">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

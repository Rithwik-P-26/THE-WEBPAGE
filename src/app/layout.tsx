import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import { PageTransitionProvider } from '@/components/navigation/PageTransition';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DADC — Digital Arts & Design Club',
  description:
    'DADC is a creative collective pushing the boundaries of digital arts, design, film, and interactive media.',
  openGraph: {
    title: 'DADC — Digital Arts & Design Club',
    description: 'A creative collective for digital arts and design.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="bg-bg font-sans text-text antialiased">
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </body>
    </html>
  );
}

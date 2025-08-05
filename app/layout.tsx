import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Your Name - Social Links Hub',
  description: 'Connect with me across all platforms - Portfolio, social media, and professional networks.',
  keywords: 'portfolio, social media, links, developer, designer',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Name - Social Links Hub',
    description: 'Connect with me across all platforms',
    type: 'profile',
    images: [
      {
        url: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&dpr=2',
        width: 1200,
        height: 630,
        alt: 'Your Name Profile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name - Social Links Hub',
    description: 'Connect with me across all platforms',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
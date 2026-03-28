import type { Metadata } from 'next';
import './globals.css';
import { Geist } from 'next/font/google';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Alex Rivera — Full-Stack Engineer',
  description:
    'Portfolio of Alex Rivera, a full-stack engineer based in San Francisco.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn('font-sans', geist.variable)}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}

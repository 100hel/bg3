import type { Metadata } from 'next';

import './globals.css';
import { cn } from '@/utils/className.ts';
import { cardoSans, geistSans } from '@/utils/fonts';

export const metadata: Metadata = {
  title: "Baldur's Gate 3",
  description: "Baldur's Gate 3 helper",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full">
      <body className={cn(geistSans.variable, cardoSans.variable, 'h-full w-full p-2 antialiased md:p-10')}>
        {children}
      </body>
    </html>
  );
}

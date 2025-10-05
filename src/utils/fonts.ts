import { Geist, Cardo } from 'next/font/google';

export const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const cardoSans = Cardo({
  variable: '--font-cardo-sans',
  weight: ['400', '700'],
  subsets: ['latin'],
});

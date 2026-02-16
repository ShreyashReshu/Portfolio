import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-heading' });

export const metadata: Metadata = {
  title: 'Shreyash Reshu | Full Stack Developer Portfolio',
  description: 'Portfolio of Shreyash Reshu, an experienced Full Stack Developer specializing in Spring Boot, React, Angular, and Cloud technologies.',
  keywords: ['Shreyash Reshu', 'Full Stack Developer', 'Java', 'Spring Boot', 'React', 'Angular', 'AWS', 'Portfolio'],
  authors: [{ name: 'Shreyash Reshu', url: 'https://github.com/shreyashreshu' }],
  creator: 'Shreyash Reshu',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://shreyash-reshu-portfolio.vercel.app/', // Placeholder
    title: 'Shreyash Reshu | Full Stack Developer',
    description: 'Explore the projects and skills of Shreyash Reshu, a passionate developer building scalable web applications.',
    siteName: 'Shreyash Reshu Portfolio',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LogoAI Studio - AI-Powered Logo Generator',
  description: 'Create professional logos in seconds with AI. Input your brand name and get multiple logo designs instantly. Free to start, no design skills required.',
  keywords: ['logo maker', 'AI logo generator', 'logo design', 'brand identity', 'free logo maker'],
  openGraph: {
    title: 'LogoAI Studio - AI-Powered Logo Generator',
    description: 'Create professional logos in seconds with AI.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LogoAI Studio - AI-Powered Logo Generator',
    description: 'Create professional logos in seconds with AI.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950 text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}

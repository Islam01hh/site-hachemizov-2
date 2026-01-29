import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { Providers } from '@/components/layout/providers';

export const metadata: Metadata = {
  title: {
    default: 'Сердце Адыгеи',
    template: '%s | Сердце Адыгеи',
  },
  description: 'Маршруты, природа и секретные места Адыгеи для души. Ваш гид по Кавказским горам.',
  openGraph: {
    title: 'Сердце Адыгеи',
    description: 'Откройте для себя Адыгею: маршруты, достопримечательности, советы и интерактивная карта.',
    type: 'website',
    locale: 'ru_RU',
    url: 'https://adygea-explorer.example.com',
    siteName: 'Сердце Адыгеи',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        <Providers>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}

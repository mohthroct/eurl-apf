import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Toaster } from '@/components/ui/sonner';
import { locales, localeDirection } from '@/i18n/config';
import '../globals.css';

export const metadata: Metadata = {
  title: 'EURL APF - Ayadi Porte et Fenêtre',
  description:
    'EURL APF - Ayadi Porte et Fenêtre, fabrication de portes et fenêtres en aluminium de haute qualité à Tlemcen, Algérie.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'EURL APF - Ayadi Porte et Fenêtre',
    description: 'Fabrication de portes et fenêtres en aluminium de haute qualité à Tlemcen, Algérie.',
    type: 'website',
  },
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!locales.includes(locale as typeof locales[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = localeDirection[locale as keyof typeof localeDirection];

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
          <Toaster position={dir === 'rtl' ? 'top-left' : 'top-right'} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

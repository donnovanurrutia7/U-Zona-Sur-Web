import type { Metadata } from 'next';
import { Barlow_Condensed, Manrope } from 'next/font/google';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import './globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-barlow',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: {
    default: 'Escuelas Oficiales Universidad de Chile · Zona Sur',
    template: '%s · Escuelas Oficiales Universidad de Chile Zona Sur',
  },
  description:
    'Escuelas Oficiales de Universidad de Chile en San Bernardo, Paine, Pirque y Buin. Niveles de Iniciación, Tecnificación y Centro de Formación y Perfeccionamiento para Futbolistas.',
  metadataBase: new URL('https://www.escuelasudechilezonasur.cl'),
  openGraph: {
    title: 'Escuelas Oficiales Universidad de Chile · Zona Sur',
    description:
      '¡Únete a la Familia Azul! Aprende, entrena, compite y vive el fútbol en San Bernardo, Paine, Pirque y Buin.',
    url: 'https://www.escuelasudechilezonasur.cl',
    siteName: 'Escuelas Oficiales Universidad de Chile Zona Sur',
    locale: 'es_CL',
    type: 'website',
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${barlowCondensed.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <div className="fixed right-[18px] bottom-[18px] min-[651px]:right-[26px] min-[651px]:bottom-[26px] z-50 flex flex-col items-center gap-3">
          <WhatsAppFloat />
          <ScrollToTopButton />
        </div>
      </body>
    </html>
  );
}
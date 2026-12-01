import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Warden',
  description: 'Calificación de riesgo cibernético basada en información pasiva.',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png', sizes: '128x128' }],
    shortcut: '/favicon.png',
    apple: '/pulpoLogoMark.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

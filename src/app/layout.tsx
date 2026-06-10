import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteName = 'MEDIXA — Enterprise Hospital Management';
const siteDescription = 'Premium enterprise-grade hospital management system for modern healthcare organizations.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F172A',
};

export const metadata: Metadata = {
  title: { default: siteName, template: '%s — MEDIXA' },
  description: siteDescription,
  openGraph: { type: 'website', siteName, title: siteName, description: siteDescription },
  twitter: { card: 'summary', title: siteName, description: siteDescription },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

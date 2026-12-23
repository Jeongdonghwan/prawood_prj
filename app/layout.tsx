import type { Metadata } from 'next';
import './globals.css';
import { SITE_URL, SITE_NAME, NAVER_VERIFY, GOOGLE_VERIFY } from '../lib/site';
import { Header, Footer } from '../components/Common';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  alternates: { types: { 'application/rss+xml': `${SITE_URL}/rss.xml` } },
  icons: { icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.png', type: 'image/png', sizes: '192x192' }], apple: '/apple-icon.png' },
  verification: { google: GOOGLE_VERIFY || undefined, other: NAVER_VERIFY ? { 'naver-site-verification': NAVER_VERIFY } : undefined },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="ko"><body><Header /><main>{children}</main><Footer /></body></html>);
}

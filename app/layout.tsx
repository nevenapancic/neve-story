import type { Metadata, Viewport } from 'next';
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import VisitAnalytics from './components/VisitAnalytics';
import './globals.css';

const serif = Newsreader({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['Iowan Old Style', 'Georgia', 'serif'],
});

const sans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const description =
  'Nevena Pančić is a biologist and software engineer in Amsterdam, working at the intersection of environmental research, data and technology: freshwater biological monitoring, ecological fieldwork, environmental management and full-stack software.';

export const metadata: Metadata = {
  metadataBase: new URL('https://neve-story.vercel.app'),
  title: 'Nevena Pančić | Biology, ecology & software engineering',
  description,
  authors: [{ name: 'Nevena Pančić' }],
  openGraph: {
    title: 'Nevena Pančić | Understanding the environment. Building tools for change.',
    description,
    url: '/',
    siteName: 'Nevena Pančić',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: { card: 'summary', title: 'Nevena Pančić', description },
};

export const viewport: Viewport = {
  themeColor: '#F4F1EA',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <VisitAnalytics />
      </body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agent IA Facebook',
  description: 'Agent IA pour votre page Facebook',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial, Helvetica, Apple Color Emoji, Segoe UI Emoji' }}>
        {children}
      </body>
    </html>
  );
}

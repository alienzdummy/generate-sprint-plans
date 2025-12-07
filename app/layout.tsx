import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'generate-sprint-plans',
  description: 'Generate Sprint Plans',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

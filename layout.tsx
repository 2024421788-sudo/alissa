import type { Metadata } from 'next';
import { ReactNode } from 'react';
import '../index.css';

export const metadata: Metadata = {
  title: 'Alissa Nabila Portfolio',
  description: 'Interactive professional accounting and financial advisory portfolio for Alissa Nabila, featuring academic milestones, core skillsets, featured audit/tax projects, honors, resume viewer, and contact channel.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#faf9fc] text-[#1a1c1e] antialiased">
        {children}
      </body>
    </html>
  );
}

// app/layout.tsx
export const dynamic = 'force-dynamic';
import { Jost } from 'next/font/google';
import './globals.css'; // Make sure the path is correct

const brandFont = Jost({
  subsets: ['latin'],
  weight: ['300', '600', '800'], // 900 is that thick Futura look
  variable: '--font-brand',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={brandFont.variable}>
      <body className="bg-charcoal text-offwhite antialiased">{children}</body>
    </html>
  );
}

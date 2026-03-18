import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'מרכז הידע - גליל מזרחי | צ׳אטבוט נתונים',
  description: 'ממשק שיחה לשאילתות נתונים ציבוריים ישראליים מ-data.gov.il והלמ"ס',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className="h-full dark">
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 font-hebrew antialiased">
        {children}
      </body>
    </html>
  );
}

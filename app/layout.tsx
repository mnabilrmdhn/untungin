import { Suspense } from 'react';
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Import pembungkus pintar yang baru kita buat
import AppLayout from "../components/layout/AppLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Untungin - Kalkulator Harga UMKM",
  description: "Aplikasi bantu penjual tentukan harga jual",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-untungin-bg text-gray-800`}>
        {/* Serahkan urusan tata letak ke komponen klien */}
        <Suspense fallback={null}>
          <AppLayout>
          {children}
          </AppLayout>
        </Suspense>
      </body>
    </html>
  );
}
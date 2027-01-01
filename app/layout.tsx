// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "./globals.css";
// // Path disesuaikan karena Sidebar ada di root/components
// import Sidebar from "../components/layout/Sidebar";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Untungin - Kalkulator Harga UMKM",
//   description: "Aplikasi bantu penjual tentukan harga jual",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="id">
//       <body className={`${inter.className} bg-untungin-bg text-gray-800`}>
//         <div className="flex min-h-screen">
//           <Sidebar />
//           <main className="flex-1 ml-64 p-8">
//             {children}
//           </main>
//         </div>
//       </body>
//     </html>
//   );
// }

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
        <AppLayout>
          {children}
        </AppLayout>
      </body>
    </html>
  );
}
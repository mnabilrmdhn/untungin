// 'use client'

// import { usePathname } from 'next/navigation';
// import Sidebar from './Sidebar';

// export default function AppLayout({ children }: { children: React.ReactNode }) {
//   const pathname = usePathname();
  
//   // Daftarkan semua URL yang tidak boleh menampilkan Sidebar
//   const isAuthPage = ['/login', '/forgot-password', '/reset-password'].includes(pathname);

//   // Jika berada di salah satu halaman auth, tampilkan polosan tanpa Sidebar
//   if (isAuthPage) {
//     return <main className="min-h-screen">{children}</main>;
//   }

//   // Jika di halaman lain (Dashboard, Produk, dll), tampilkan tata letak normal dengan Sidebar
//   return (
//     <div className="flex min-h-screen">
//       <Sidebar />
//       <main className="flex-1 ml-64 p-8">
//         {children}
//       </main>
//     </div>
//   );
// }

'use client'

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Daftarkan semua URL yang tidak boleh menampilkan Sidebar
  const isAuthPage = ['/login', '/forgot-password', '/reset-password'].includes(pathname);

  // Jika berada di salah satu halaman auth, tampilkan polosan tanpa Sidebar
  if (isAuthPage) {
    return <main className="min-h-screen">{children}</main>;
  }

  // Jika di halaman lain (Dashboard, Produk, dll), tampilkan tata letak normal dengan Sidebar
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-0 md:ml-64 p-4 pt-20 md:p-8 md:pt-8 min-w-0">
        {children}
      </main>
    </div>
  );
}
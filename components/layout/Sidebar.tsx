// 'use client'

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { Home, Package, Receipt, BarChart2, Zap, Target, FileText, Settings, MessageSquare } from 'lucide-react';

// export default function Sidebar() {
//   const pathname = usePathname();

//   const menuItems = [
//     { name: 'Dashboard', icon: Home, href: '/' },
//     { name: 'Produk', icon: Package, href: '/products' },
//     { name: 'Transaksi', icon: Receipt, href: '/transactions' },
//     { name: 'Analisis', icon: BarChart2, href: '/analysis' },
//     { name: 'Simulasi', icon: Zap, href: '/simulation' },
//     { name: 'Target & BEP', icon: Target, href: '/targets' },
//     { name: 'Laporan', icon: FileText, href: '/reports' },
//     { name: 'Tanya Untungin', icon: MessageSquare, href: '/assistant', badge: 'Beta' },
//     { name: 'Pengaturan', icon: Settings, href: '/settings' },
//   ];

//   return (
//     <aside className="w-64 bg-untungin-dark text-white h-screen fixed left-0 top-0 flex flex-col">
//       <div className="p-6 font-bold text-2xl flex items-center gap-2">
//         <div className="flex items-center gap-2 mb-2">
//           <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//           </svg>
//           <span className="text-3xl font-extrabold text-white tracking-tight">Untungin</span>
//         </div>
//       </div>
      
//       <nav className="flex-1 mt-4 flex flex-col gap-1 px-4 overflow-y-auto pb-4">
//         <p className="text-xs text-gray-400 mb-2 px-2">Menu Utama</p>
//         {menuItems.map((item) => {
//           const isActive = pathname === item.href;
//           return (
//             <Link 
//               key={item.name} 
//               href={item.href}
//               className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
//                 isActive ? 'bg-untungin-primary text-white' : 'hover:bg-white/10 text-gray-200'
//               }`}
//             >
//               <div className="flex items-center gap-3">
//                 <item.icon size={20} />
//                 <span className="text-sm font-medium">{item.name}</span>
//               </div>
//               {item.badge && (
//                 <span className="bg-white/20 text-[10px] px-2 py-0.5 rounded-full text-white">
//                   {item.badge}
//                 </span>
//               )}
//             </Link>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// }

'use client'

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, Package, Receipt, BarChart2, Zap, Target, 
  FileText, Settings, MessageSquare, Menu, X 
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', icon: Home, href: '/' },
    { name: 'Produk', icon: Package, href: '/products' },
    { name: 'Transaksi', icon: Receipt, href: '/transactions' },
    { name: 'Analisis', icon: BarChart2, href: '/analysis' },
    { name: 'Simulasi', icon: Zap, href: '/simulation' },
    { name: 'Target & BEP', icon: Target, href: '/targets' },
    { name: 'Laporan', icon: FileText, href: '/reports' },
    { name: 'Tanya Untungin', icon: MessageSquare, href: '/assistant', badge: 'Beta' },
    { name: 'Pengaturan', icon: Settings, href: '/settings' },
  ];

  return (
    <>
      {/* TOP BAR KHUSUS HP (Hanya muncul di layar kecil / di bawah md) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-untungin-dark text-white flex items-center justify-between px-4 z-40 shadow-sm">
        <div className="flex items-center gap-2">
          <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span className="text-xl font-extrabold text-white tracking-tight">Untungin</span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* OVERLAY GELAP SAAT MENU DIBUKA DI HP */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* SIDEBAR UTAMA */}
      <aside className={`w-64 bg-untungin-dark text-white h-screen fixed left-0 top-0 flex flex-col z-50 transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0`}>
        <div className="p-6 font-bold text-2xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            <span className="text-3xl font-extrabold text-white tracking-tight">Untungin</span>
          </div>
          {/* Tombol tutup di dalam drawer khusus HP */}
          <button 
            onClick={() => setIsOpen(false)} 
            className="md:hidden text-gray-300 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>
        
        <nav className="flex-1 mt-4 flex flex-col gap-1 px-4 overflow-y-auto pb-4">
          <p className="text-xs text-gray-400 mb-2 px-2">Menu Utama</p>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                onClick={() => setIsOpen(false)} // Otomatis tutup menu setelah klik di HP
                className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-untungin-primary text-white' : 'hover:bg-white/10 text-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} />
                  <span className="text-sm font-medium">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="bg-white/20 text-[10px] px-2 py-0.5 rounded-full text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
// 'use client'

// import { useState } from 'react';
// import { registerUser, loginUser } from '../actions';
// import { Eye, EyeOff, Mail, Lock, Store, ArrowRight } from 'lucide-react';

// export default function LoginPage() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [showPassword, setShowPassword] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 md:p-12">
//       {/* Container utama: Dibatasi maksimal max-w-4xl (bukan max-w-5xl) agar tidak kebesaran, 
//           dan menggunakan padding yang lebih pas */}
//       <div className="bg-white rounded-3xl shadow-xl border border-gray-100 max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[520px]">
        
//         {/* KOLOM KIRI: Ilustrasi & Identitas (Skala Diperkecil & 3 Bulat Warna Dihapus) */}
//         <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-b from-emerald-50/70 to-teal-50/20 border-r border-gray-50 relative">
          
//           {/* Tiga bulatan dekorasi yang sebelumnya ada di sini sudah DIHAPUS */}

//           <div>
//             {/* Logo Untungin */}
//             <div className="flex items-center gap-2 mb-2">
//               <svg className="w-7 h-7 text-untungin-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
//               </svg>
//               <span className="text-2xl font-extrabold text-untungin-dark tracking-tight">Untungin</span>
//             </div>
//             <p className="text-sm text-gray-600 font-medium">Kelola usaha, raih keuntungan!</p>
//           </div>

//           {/* Kutipan & Ilustrasi dengan Jarak/Scale Lebih Kompak */}
//           <div className="my-6 space-y-4 flex flex-col items-center">
//             <p className="text-xs font-semibold text-gray-600 italic text-center max-w-[240px] leading-relaxed">
//               "Keputusan bisnis yang baik berawal dari data yang tepat."
//             </p>
            
//             {/* Ilustrasi Toko (Skala dari w-64/h-64 diturunkan menjadi w-48/h-48) */}
//             <div className="relative w-48 h-48 flex items-center justify-center">
//               <div className="absolute inset-0 bg-white/40 rounded-full blur-xl"></div>
//               {/* representasi visual dari gambar toko */}
//               <svg className="w-36 h-36 relative z-10" viewBox="0 0 200 200" fill="none">
//                 <rect x="40" y="90" width="120" height="80" rx="8" fill="#F8FAFC" stroke="#0B4D46" strokeWidth="4" />
//                 <path d="M30 90 L100 35 L170 90 Z" fill="#FCD34D" stroke="#0B4D46" strokeWidth="4" />
//                 <path d="M30 90 L170 90" stroke="#0B4D46" strokeWidth="4" />
//                 <rect x="70" y="120" width="28" height="50" rx="3" fill="#34D399" stroke="#0B4D46" strokeWidth="4" />
//                 <rect x="115" y="115" width="30" height="30" rx="3" fill="#94A3B8" stroke="#0B4D46" strokeWidth="4" />
//                 <circle cx="55" cy="155" r="10" fill="#F59E0B" />
//                 <circle cx="65" cy="165" r="8" fill="#F59E0B" />
//                 <rect x="140" y="125" width="20" height="45" rx="2" fill="#FBBF24" stroke="#0B4D46" strokeWidth="2" />
//               </svg>
//             </div>
//           </div>

//           <p className="text-[10px] text-gray-400 text-center font-medium">
//             © 2026 Untungin. All rights reserved.
//           </p>
//         </div>

//         {/* KOLOM KANAN: Formulir Login/Registrasi (Ukuran Input & Teks Dibuat Lebih Ramping) */}
//         <div className="p-8 md:p-10 flex flex-col justify-center">
//           <div className="max-w-sm w-full mx-auto space-y-4">
            
//             <div>
//               <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">
//                 {isLogin ? 'Selamat Datang di Untungin!' : 'Daftar Akun Baru!'}
//               </h2>
//               <p className="text-xs text-gray-500 mt-1">
//                 {isLogin ? 'Masuk untuk melanjutkan ke dashboard Anda.' : 'Mulailah kelola keuangan usaha Anda sekarang.'}
//               </p>
//             </div>

//             <form action={isLogin ? loginUser : registerUser} className="space-y-3">
//               {!isLogin && (
//                 <div>
//                   <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nama Bisnis / Toko</label>
//                   <div className="relative">
//                     <span className="absolute left-3 top-2.5 text-gray-400">
//                       <Store size={16} />
//                     </span>
//                     <input 
//                       name="name" 
//                       type="text" 
//                       required 
//                       placeholder="Nama Toko Anda" 
//                       className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-4 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
//                     />
//                   </div>
//                 </div>
//               )}

//               <div>
//                 <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email Anda</label>
//                 <div className="relative">
//                   <span className="absolute left-3 top-2.5 text-gray-400">
//                     <Mail size={16} />
//                   </span>
//                   <input 
//                     name="email" 
//                     type="email" 
//                     required 
//                     placeholder="nama@email.com" 
//                     className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-4 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-1">
//                   <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider">Password</label>
//                   {isLogin && (
//                     <a href="#" className="text-[10px] font-bold text-untungin-primary hover:underline">
//                       Lupa password?
//                     </a>
//                   )}
//                 </div>
//                 <div className="relative">
//                   <span className="absolute left-3 top-2.5 text-gray-400">
//                     <Lock size={16} />
//                   </span>
//                   <input 
//                     name="password" 
//                     type={showPassword ? 'text' : 'password'} 
//                     required 
//                     placeholder="••••••••" 
//                     className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-9 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
//                   />
//                   <button 
//                     type="button" 
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
//                   >
//                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                   </button>
//                 </div>
//               </div>

//               {isLogin && (
//                 <div className="flex items-center">
//                   <input id="remember-me" name="remember-me" type="checkbox" className="h-3 w-3 text-untungin-primary focus:ring-untungin-primary border-gray-300 rounded" />
//                   <label htmlFor="remember-me" className="ml-2 block text-[10px] font-semibold text-gray-500">Ingat saya</label>
//                 </div>
//               )}

//               <button 
//                 type="submit" 
//                 className="w-full bg-untungin-primary hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 text-xs mt-1"
//               >
//                 {isLogin ? 'Masuk' : 'Daftar Sekarang'}
//                 <ArrowRight size={14} />
//               </button>
//             </form>

//             {/* Alternatif Separator */}
//             <div className="relative flex py-1 items-center">
//               <div className="flex-grow border-t border-gray-200"></div>
//               <span className="flex-shrink mx-3 text-gray-400 text-[10px] font-semibold">atau</span>
//               <div className="flex-grow border-t border-gray-200"></div>
//             </div>

//             {/* Tombol Oauth (Ukurannya juga dibuat lebih padat) */}
//             <div className="space-y-2">
//               <button className="w-full border border-gray-250 bg-white hover:bg-gray-55 text-gray-750 font-bold py-2 px-3 rounded-lg text-xs transition-all flex items-center justify-center gap-2">
//                 <svg className="w-4 h-4" viewBox="0 0 24 24">
//                   <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.187 4.114-3.578 0-6.48-2.906-6.48-6.48s2.902-6.48 6.48-6.48c1.62 0 3.09.59 4.23 1.57l3.042-3.04C19.162 1.956 15.932 1 12.24 1 5.922 1 1 5.92 1 12.24s4.922 11.24 11.24 11.24c6.64 0 11.24-4.66 11.24-11.24 0-.78-.08-1.5-.2-2.185H12.24z"/>
//                 </svg>
//                 Masuk dengan Google
//               </button>
              
//               <button className="w-full bg-black hover:bg-zinc-900 text-white font-bold py-2 px-3 rounded-lg text-xs transition-all flex items-center justify-center gap-2">
//                 <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
//                   <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.68-1.12 1.82-.98 2.93.1.08 2.14-.5 2.81-1.32z"/>
//                 </svg>
//                 Masuk dengan Apple
//               </button>
//             </div>

//             {/* Tautan ganti */}
//             <div className="text-center pt-1">
//               <button 
//                 type="button" 
//                 onClick={() => setIsLogin(!isLogin)} 
//                 className="text-[10px] text-gray-500 font-semibold"
//               >
//                 {isLogin ? 'Belum punya akun? ' : 'Sudah punya akun? '}
//                 <span className="text-untungin-primary hover:underline font-bold">
//                   {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
//                 </span>
//               </button>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

'use client'

import { useState } from 'react';
import { registerUser, loginUser } from '../actions';
import { Eye, EyeOff, Mail, Lock, Store, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // 1. TAMBAHAN: State untuk error dan loading
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // 2. TAMBAHAN: Fungsi perantara untuk menangkap error dari Server Action
  const handleAction = async (formData: FormData) => {
    setErrorMessage(''); // Reset error setiap kali tombol ditekan
    setLoading(true);

    try {
      // Pilih action berdasarkan tab (Login atau Register)
      const action = isLogin ? loginUser : registerUser;
      const res = await action(formData);

      // Jika Server Action mengembalikan objek error, tampilkan
      if (res?.error) {
        setErrorMessage(res.error);
      }
    } catch (error) {
      setErrorMessage('Terjadi kesalahan pada sistem. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 md:p-12">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[520px]">
        
        {/* KOLOM KIRI: Ilustrasi & Identitas */}
        <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-b from-emerald-50/70 to-teal-50/20 border-r border-gray-50 relative">
          <div>
            {/* Logo Untungin (Tetap menggunakan warna gelap asli sesuai kode Anda) */}
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-7 h-7 text-untungin-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <span className="text-2xl font-extrabold text-untungin-dark tracking-tight">Untungin</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Kelola usaha, raih keuntungan!</p>
          </div>

          {/* Kutipan & Ilustrasi */}
          <div className="my-6 space-y-4 flex flex-col items-center">
            <p className="text-xs font-semibold text-gray-600 italic text-center max-w-[240px] leading-relaxed">
              "Keputusan bisnis yang baik berawal dari data yang tepat."
            </p>
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div className="absolute inset-0 bg-white/40 rounded-full blur-xl"></div>
              <svg className="w-36 h-36 relative z-10" viewBox="0 0 200 200" fill="none">
                <rect x="40" y="90" width="120" height="80" rx="8" fill="#F8FAFC" stroke="#0B4D46" strokeWidth="4" />
                <path d="M30 90 L100 35 L170 90 Z" fill="#FCD34D" stroke="#0B4D46" strokeWidth="4" />
                <path d="M30 90 L170 90" stroke="#0B4D46" strokeWidth="4" />
                <rect x="70" y="120" width="28" height="50" rx="3" fill="#34D399" stroke="#0B4D46" strokeWidth="4" />
                <rect x="115" y="115" width="30" height="30" rx="3" fill="#94A3B8" stroke="#0B4D46" strokeWidth="4" />
                <circle cx="55" cy="155" r="10" fill="#F59E0B" />
                <circle cx="65" cy="165" r="8" fill="#F59E0B" />
                <rect x="140" y="125" width="20" height="45" rx="2" fill="#FBBF24" stroke="#0B4D46" strokeWidth="2" />
              </svg>
            </div>
          </div>

          <p className="text-[10px] text-gray-400 text-center font-medium">
            © 2026 Untungin. All rights reserved.
          </p>
        </div>

        {/* KOLOM KANAN: Formulir Login/Registrasi */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-4">
            
            <div>
              <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight">
                {isLogin ? 'Selamat Datang di Untungin!' : 'Daftar Akun Baru!'}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {isLogin ? 'Masuk untuk melanjutkan ke dashboard Anda.' : 'Mulailah kelola keuangan usaha Anda sekarang.'}
              </p>
            </div>

            {/* 3. TAMBAHAN: Kotak peringatan merah yang muncul jika ada error */}
            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-xs font-medium text-center">
                {errorMessage}
              </div>
            )}

            {/* 4. UBAHAN: action diarahkan ke handleAction, bukan langsung ke Server Action */}
            <form action={handleAction} className="space-y-3">
              {!isLogin && (
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Nama Bisnis / Toko</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                      <Store size={16} />
                    </span>
                    <input 
                      name="name" 
                      type="text" 
                      required 
                      placeholder="Nama Toko Anda" 
                      className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-4 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email Anda</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400">
                    <Mail size={16} />
                  </span>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    placeholder="nama@email.com" 
                    className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-4 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider">Password</label>
                  {isLogin && (
                    // <a href="#" className="text-[10px] font-bold text-untungin-primary hover:underline">
                    //   Lupa password?
                    // </a>
                    <Link href="/forgot-password" className="text-[10px] font-bold text-untungin-primary hover:underline">
                      Lupa password?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-gray-400">
                    <Lock size={16} />
                  </span>
                  <input 
                    name="password" 
                    type={showPassword ? 'text' : 'password'} 
                    required 
                    placeholder="••••••••" 
                    className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-9 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary focus:border-transparent transition-all"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center">
                  <input id="remember-me" name="remember-me" type="checkbox" className="h-3 w-3 text-untungin-primary focus:ring-untungin-primary border-gray-300 rounded" />
                  <label htmlFor="remember-me" className="ml-2 block text-[10px] font-semibold text-gray-500">Ingat saya</label>
                </div>
              )}

              {/* 5. UBAHAN: Tombol di-disable dan teksnya berubah saat loading */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-untungin-primary hover:bg-emerald-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 text-xs mt-1"
              >
                {loading ? 'Memproses...' : (isLogin ? 'Masuk' : 'Daftar Sekarang')}
                {!loading && <ArrowRight size={14} />}
              </button>
            </form>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-3 text-gray-400 text-[10px] font-semibold">atau</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <div className="space-y-2">
              <button className="w-full border border-gray-250 bg-white hover:bg-gray-50 text-gray-700 font-bold py-2 px-3 rounded-lg text-xs transition-all flex items-center justify-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.187 4.114-3.578 0-6.48-2.906-6.48-6.48s2.902-6.48 6.48-6.48c1.62 0 3.09.59 4.23 1.57l3.042-3.04C19.162 1.956 15.932 1 12.24 1 5.922 1 1 5.92 1 12.24s4.922 11.24 11.24 11.24c6.64 0 11.24-4.66 11.24-11.24 0-.78-.08-1.5-.2-2.185H12.24z"/>
                </svg>
                Masuk dengan Google
              </button>
              
              <button className="w-full bg-black hover:bg-zinc-900 text-white font-bold py-2 px-3 rounded-lg text-xs transition-all flex items-center justify-center gap-2">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.68-1.12 1.82-.98 2.93.1.08 2.14-.5 2.81-1.32z"/>
                </svg>
                Masuk dengan Apple
              </button>
            </div>

            <div className="text-center pt-1">
              <button 
                type="button" 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMessage(''); // Hapus error jika ganti tab
                }} 
                className="text-[10px] text-gray-500 font-semibold"
              >
                {isLogin ? 'Belum punya akun? ' : 'Sudah punya akun? '}
                <span className="text-untungin-primary hover:underline font-bold">
                  {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
                </span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

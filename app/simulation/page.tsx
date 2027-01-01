import { prisma } from '../../lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { unstable_noStore as noStore } from 'next/cache';
import { revalidatePath } from 'next/cache';
import { Lock, Star, Sliders, Calculator, Zap } from 'lucide-react';
import SimulasiInteraktif from './SimulasiInteraktif'; // Import alat simulasi di atas

export default async function SimulasiPage() {
  noStore();
  
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) redirect('/login');

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) redirect('/login');

  // --- SERVER ACTION: Fungsi Simulasi Pembayaran (Untuk Testing) ---
  async function simulasiUpgradePro() {
    'use server'
    const cookieStore = await cookies();
    const uid = cookieStore.get('userId')?.value;
    
    await prisma.user.update({
      where: { id: uid },
      data: { subscription: 'PREMIUM' }
    });
    revalidatePath('/simulasi');
  }

  // =========================================================================
  // TAMPILAN 1: JIKA USER MASIH GRATIS (TAMPILKAN PAYWALL)
  // =========================================================================
  if (user.subscription === 'FREE') {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Simulasi Bisnis</h1>
          <p className="text-gray-500 mt-1">Uji berbagai skenario perubahan harga dan biaya tanpa resiko.</p>
        </div>

        <div className="relative bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm min-h-[500px]">
          {/* Latar Belakang Buram */}
          <div className="absolute inset-0 p-8 filter blur-[8px] opacity-30 pointer-events-none select-none">
            <div className="grid grid-cols-2 gap-8">
              <div className="h-64 bg-gray-200 rounded-xl"></div>
              <div className="h-64 bg-gray-300 rounded-xl"></div>
            </div>
          </div>

          {/* Kotak Pesan Premium */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Lock className="text-indigo-500" size={36} />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Fitur Terkunci</h2>
              <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                Akses kalkulator <b>Skenario Bisnis Lanjutan</b> dan temukan strategi harga terbaik dengan <span className="font-bold text-untungin-primary">Untungin Pro</span>.
              </p>

              <form action={simulasiUpgradePro}>
                <button type="submit" className="w-full bg-gradient-to-r from-untungin-dark to-untungin-primary hover:from-untungin-primary hover:to-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 transform hover:scale-[1.02]">
                  <Star size={20} className="fill-current text-amber-300" />
                  Coba Gratis
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TAMPILAN 2: JIKA USER PREMIUM (TAMPILKAN KALKULATOR ASLI)
  // =========================================================================
  const products = await prisma.product.findMany({
    where: { userId: user.id },
    include: { costs: true }
  });

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl font-bold text-gray-800">Laboratorium Simulasi</h1>
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
              <Star size={12} className="fill-current" /> PREMIUM
            </span>
          </div>
          <p className="text-gray-500 mt-1">Gunakan slider di bawah untuk menguji dampak kenaikan biaya atau perubahan harga jual terhadap laba Anda.</p>
        </div>
      </div>

      {/* Menampilkan Komponen Klien Interaktif yang baru dibuat */}
      <SimulasiInteraktif products={products} />
      
    </div>
  );
}
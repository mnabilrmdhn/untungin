import { prisma } from '../../lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { unstable_noStore as noStore } from 'next/cache';
import { revalidatePath } from 'next/cache';
import { User, Shield, CreditCard, AlertTriangle, Save, Star, LogOut } from 'lucide-react';
import { logoutUser } from '../../app/actions'; // Pastikan path ini sesuai dengan lokasi file actions.ts Anda

export default async function PengaturanPage() {
  noStore();
  
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) redirect('/login');

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) redirect('/login');

  async function toggleLangganan() {
    'use server'
    const cookieStore = await cookies();
    const uid = cookieStore.get('userId')?.value;
    const currentUser = await prisma.user.findUnique({ where: { id: uid } });
    
    const newStatus = currentUser?.subscription === 'FREE' ? 'PREMIUM' : 'FREE';
    await prisma.user.update({ where: { id: uid }, data: { subscription: newStatus } });
    revalidatePath('/pengaturan');
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Pengaturan Akun</h1>
        <p className="text-gray-500 mt-1">Kelola profil usaha, keamanan, dan paket langganan Anda.</p>
      </div>

      <div className="space-y-6">
        {/* Bagian 1: Profil Usaha */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-50 pb-4">
            <User className="text-gray-400" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Profil Usaha</h2>
          </div>
          <form className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pemilik / Toko</label>
                <input 
                  type="text" 
                  defaultValue={user.name} 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:border-untungin-primary outline-none bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Terdaftar</label>
                <input 
                  type="email" 
                  defaultValue={user.email} 
                  disabled
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 bg-gray-100 text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>
            <button type="button" className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm">
              <Save size={16} /> Simpan Perubahan
            </button>
          </form>
        </div>

        {/* Bagian 2: Paket Langganan */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-50 pb-4">
            <CreditCard className="text-gray-400" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Paket Langganan</h2>
          </div>
          <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div>
              <p className="text-sm text-gray-500 mb-1">Status Akun Saat Ini</p>
              {user.subscription === 'PREMIUM' ? (
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-800">Untungin Pro</span>
                  <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-sm">
                    <Star size={10} className="fill-current" /> AKTIF
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-800">Untungin Basic</span>
                  <span className="bg-gray-200 text-gray-600 text-xs font-bold px-2 py-0.5 rounded">GRATIS</span>
                </div>
              )}
            </div>
            <form action={toggleLangganan}>
              <button type="submit" className={`px-4 py-2 rounded-lg font-medium transition-colors shadow-sm ${user.subscription === 'PREMIUM' ? 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50' : 'bg-untungin-dark hover:bg-gray-800 text-white flex items-center gap-2'}`}>
                {user.subscription === 'PREMIUM' ? 'Batalkan Langganan' : 'Upgrade ke Premium'}
              </button>
            </form>
          </div>
        </div>

        {/* Bagian 3: Keamanan & Sesi Akun */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-50 pb-4">
            <Shield className="text-gray-400" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Keamanan & Sesi</h2>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <form className="space-y-4 max-w-md w-full">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password Baru</label>
                <input type="password" placeholder="••••••••" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:border-untungin-primary outline-none" />
              </div>
              <button type="button" className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                Perbarui Password
              </button>
            </form>

            {/* Tombol Logout */}
            <div className="w-full md:w-auto md:border-l md:border-gray-100 md:pl-6">
              <p className="text-sm text-gray-500 mb-3">Keluar dari perangkat ini</p>
              <form action={logoutUser}>
                <button 
                  type="submit" 
                  className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:text-red-600 transition-colors font-medium shadow-sm"
                >
                  <LogOut size={18} />
                  Keluar Akun
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bagian 4: Danger Zone */}
        <div className="bg-red-50 p-6 rounded-xl border border-red-100 mt-8">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="text-red-500" size={20} />
            <h2 className="text-lg font-semibold text-red-700">Zona Berbahaya</h2>
          </div>
          <p className="text-sm text-red-600/80 mb-4">Menghapus akun akan memusnahkan semua data produk, transaksi, dan riwayat laporan Anda secara permanen. Tindakan ini tidak dapat dibatalkan.</p>
          <button type="button" className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
            Hapus Akun Permanen
          </button>
        </div>
      </div>
    </div>
  );
}
import { prisma } from '../lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { logoutUser } from './actions'; // Import fungsi logout
import { LogOut } from 'lucide-react';

export default async function Dashboard() {
  // 1. CEK COOKIE: Apakah ada user yang sedang login?
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  // Jika tidak ada tiket login, usir ke halaman login
  if (!userId) {
    redirect('/login');
  }

  // 2. Ambil data User yang sedang login
  const currentUser = await prisma.user.findUnique({
    where: { id: userId }
  });

  // 3. Ambil transaksi HANYA MILIK USER INI
  const transactions = await prisma.transaction.findMany({
    where: { userId: userId },
    include: {
      product: { include: { costs: true } }
    },
    orderBy: { date: 'desc' }
  });

  let totalPenjualan = 0;
  let totalBiaya = 0;

  transactions.forEach(trx => {
    totalPenjualan += trx.totalPrice;
    const hppSatuan = trx.product.costs.reduce((sum, cost) => sum + cost.amount, 0);
    totalBiaya += (hppSatuan * trx.quantity);
  });

  const labaBersih = totalPenjualan - totalBiaya;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header Dashboard & Tombol Logout */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Halo, {currentUser?.name}! 👋</h1>
          <p className="text-gray-500 mt-1">Status Akun: <span className="font-semibold text-untungin-primary">{currentUser?.subscription}</span></p>
        </div>
        
        
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-emerald-500">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Penjualan (Omset)</p>
          <p className="text-3xl font-bold text-gray-800">Rp {totalPenjualan.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-500">
          <p className="text-sm font-medium text-gray-500 mb-1">Total Modal Keluar (HPP)</p>
          <p className="text-3xl font-bold text-gray-800">Rp {totalBiaya.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500">
          <p className="text-sm font-medium text-gray-500 mb-1">Laba Bersih</p>
          <p className={`text-3xl font-bold ${labaBersih >= 0 ? 'text-blue-600' : 'text-red-500'}`}>
            Rp {labaBersih.toLocaleString('id-ID')}
          </p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Penjualan Terakhir</h2>
        {transactions.length === 0 ? (
          <div className="h-32 flex items-center justify-center text-gray-400">Belum ada penjualan.</div>
        ) : (
          <div className="space-y-4">
            {transactions.slice(0, 5).map(trx => (
              <div key={trx.id} className="flex justify-between items-center pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div>
                  <p className="font-medium text-gray-800">{trx.product.name}</p>
                  <p className="text-xs text-gray-500">{trx.quantity} pcs terjual</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-untungin-primary">Rp {trx.totalPrice.toLocaleString('id-ID')}</p>
                  <p className="text-xs text-gray-400">{trx.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
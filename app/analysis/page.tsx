import { prisma } from '../../lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { unstable_noStore as noStore } from 'next/cache';
import { revalidatePath } from 'next/cache';
import { Lock, Star, TrendingUp, PieChart, BarChart3, Package, ArrowUpRight, Percent, ShoppingCart } from 'lucide-react';
import RevenueChart from './RevenueChart'; // Import grafik yang baru dibuat

export default async function AnalisisPage() {
  noStore();
  
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) redirect('/login');

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) redirect('/login');

  async function simulasiUpgradePro() {
    'use server'
    const cookieStore = await cookies();
    const uid = cookieStore.get('userId')?.value;
    
    await prisma.user.update({
      where: { id: uid },
      data: { subscription: 'PREMIUM' }
    });
    revalidatePath('/analisis');
  }

  // --- TAMPILAN PAYWALL (GRATIS) ---
  if (user.subscription === 'FREE') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Analisis Bisnis Pintar</h1>
          <p className="text-gray-500 mt-1">Dapatkan wawasan mendalam tentang performa dan tren penjualan Anda.</p>
        </div>

        <div className="relative bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm min-h-[600px]">
          <div className="absolute inset-0 p-8 filter blur-[6px] opacity-40 pointer-events-none select-none">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="h-32 bg-gray-200 rounded-xl"></div>
              <div className="h-32 bg-gray-200 rounded-xl"></div>
              <div className="h-32 bg-gray-200 rounded-xl"></div>
            </div>
            <div className="h-64 bg-gray-200 rounded-xl mb-8"></div>
          </div>

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Lock className="text-amber-500" size={36} />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Fitur Terkunci</h2>
              <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                Tingkatkan ke <span className="font-bold text-untungin-primary">Untungin Pro</span> untuk membuka kunci <b>Analisis Lanjutan, Grafik Tren</b>, dan <b>Metrik Mendalam</b>.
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

  // --- TAMPILAN PREMIUM ASLI (DENGAN GRAFIK & ANALISIS MENDALAM) ---
  
  // Ambil transaksi (diurutkan dari terlama ke terbaru untuk grafik)
  const transactions = await prisma.transaction.findMany({
    where: { userId: user.id },
    include: { product: { include: { costs: true } } },
    orderBy: { date: 'asc' } 
  });

  // 1. Variabel untuk metrik mendalam
  let totalRevenue = 0;
  let totalProfit = 0;
  let totalItemsSold = 0;
  
  const productStats: Record<string, { name: string, qty: number, revenue: number, profit: number }> = {};
  const chartDataMap: Record<string, number> = {}; // Untuk menampung omset per tanggal

  // 2. Loop perhitungan tingkat lanjut
  transactions.forEach(trx => {
    const hppSatuan = trx.product.costs.reduce((sum, cost) => sum + cost.amount, 0);
    const profit = trx.totalPrice - (hppSatuan * trx.quantity);

    totalRevenue += trx.totalPrice;
    totalProfit += profit;
    totalItemsSold += trx.quantity;

    // Hitung stat produk untuk tabel peringkat
    if (!productStats[trx.productId]) {
      productStats[trx.productId] = { name: trx.product.name, qty: 0, revenue: 0, profit: 0 };
    }
    productStats[trx.productId].qty += trx.quantity;
    productStats[trx.productId].revenue += trx.totalPrice;
    productStats[trx.productId].profit += profit;

    // Kelompokkan pendapatan berdasarkan tanggal untuk Grafik Recharts
    const dateStr = trx.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    if (!chartDataMap[dateStr]) chartDataMap[dateStr] = 0;
    chartDataMap[dateStr] += trx.totalPrice;
  });

  // 3. Finalisasi Data
  const topProducts = Object.values(productStats).sort((a, b) => b.qty - a.qty);
  const chartData = Object.keys(chartDataMap).map(date => ({
    date,
    revenue: chartDataMap[date]
  }));
  
  // Metrik Bisnis Lanjutan
  const profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : "0";
  const averageOrderValue = transactions.length > 0 ? (totalRevenue / transactions.length) : 0;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl font-bold text-gray-800">Analisis Bisnis Pro</h1>
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
              <Star size={12} className="fill-current" /> PREMIUM
            </span>
          </div>
          <p className="text-gray-500 mt-1">Wawasan eksklusif dan metrik mendalam untuk eskalasi bisnis Anda.</p>
        </div>
      </div>

      {/* Baris 1: Metrik Kesehatan Bisnis Mendalam */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
            <Percent size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Margin Laba Bersih</p>
            <p className="text-2xl font-bold text-gray-800">{profitMargin}%</p>
            <p className="text-xs text-gray-400 mt-1">Efisiensi keuntungan dari omset</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
          <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
            <ShoppingCart size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Rata-rata Nilai Transaksi</p>
            <p className="text-2xl font-bold text-gray-800">Rp {averageOrderValue.toLocaleString('id-ID', { maximumFractionDigits: 0 })}</p>
            <p className="text-xs text-gray-400 mt-1">Pengeluaran rata-rata per pembeli</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
          <div className="p-3 bg-orange-50 rounded-xl text-orange-600">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Volume Penjualan</p>
            <p className="text-2xl font-bold text-gray-800">{totalItemsSold} <span className="text-sm text-gray-500 font-medium">pcs</span></p>
            <p className="text-xs text-gray-400 mt-1">Total unit berhasil terjual</p>
          </div>
        </div>
      </div>

      {/* Baris 2: Grafik Tren Penjualan */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="text-untungin-primary" size={20} />
          <h2 className="text-lg font-semibold text-gray-800">Tren Pendapatan Harian</h2>
        </div>
        <p className="text-sm text-gray-500 mb-6">Pergerakan omset bisnis Anda berdasarkan tanggal transaksi.</p>
        
        {/* Panggil Grafik Recharts */}
        <RevenueChart data={chartData} />
      </div>

      {/* Baris 3: Tabel Analisis Produk Paling Laris */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <BarChart3 size={20} className="text-gray-400" /> Kinerja Produk & Profitabilitas
          </h2>
        </div>
        
        {topProducts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Catat transaksi penjualan terlebih dahulu untuk melihat analisis ini.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-medium w-16 text-center">Rank</th>
                  <th className="p-4 font-medium">Nama Produk</th>
                  <th className="p-4 font-medium">Terjual (Qty)</th>
                  <th className="p-4 font-medium">Total Omset</th>
                  <th className="p-4 font-medium">Laba Bersih Dihasilkan</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={index} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 text-center">
                      <span className={`inline-flex w-7 h-7 rounded-full items-center justify-center text-xs font-bold ${index === 0 ? 'bg-amber-100 text-amber-600 ring-4 ring-amber-50' : index === 1 ? 'bg-gray-200 text-gray-600' : index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-gray-50 text-gray-400'}`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-gray-800">{product.name}</td>
                    <td className="p-4 text-gray-600 font-medium">{product.qty} pcs</td>
                    <td className="p-4 text-gray-600">Rp {product.revenue.toLocaleString('id-ID')}</td>
                    <td className="p-4 font-bold text-untungin-primary flex items-center gap-1">
                      Rp {product.profit.toLocaleString('id-ID')}
                      <ArrowUpRight size={16} className="text-emerald-400" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
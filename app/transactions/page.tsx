import Link from 'next/link';
import { Plus, Receipt, Search, Filter } from 'lucide-react';
import { prisma } from '../../lib/prisma'; 
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function DaftarTransaksi(props: {
  searchParams?: Promise<{ [key: string]: string | undefined }>;
}) {
  // Await searchParams untuk menyesuaikan dengan aturan Next.js 15
  const searchParams = await props.searchParams;

  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) {
    redirect('/login');
  }

  // --- 1. AMBIL PARAMETER DARI URL ---
  const currentPage = Number(searchParams?.page) || 1;
  const searchQuery = searchParams?.search || "";
  const filterMonth = searchParams?.month || "";
  const LIMIT = 15; // Batas maksimal baris yang tampil di layar
  const skip = (currentPage - 1) * LIMIT;

  // --- 2. BANGUN ATURAN FILTER DATABASE ---
  let whereClause: any = { userId: userId };

  // Fitur Cari (mencari berdasarkan nama produk)
  if (searchQuery) {
    whereClause.OR = [
      { product: { name: { contains: searchQuery } } }
    ];
  }

  // Fitur Filter Bulan
  if (filterMonth) {
    const startDate = new Date(`${filterMonth}-01`);
    const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 1);
    
    whereClause.date = {
      gte: startDate,
      lt: endDate,
    };
  }

  // --- 3. AMBIL DATA DARI DATABASE SECARA BERSAMAAN ---
  const [transactions, totalRecords] = await Promise.all([
    // Ambil maksimal 15 transaksi untuk tabel
    prisma.transaction.findMany({
      where: whereClause,
      take: LIMIT,
      skip: skip,
      orderBy: { date: 'desc' },
      include: { product: true } 
    }),
    // Hitung total seluruh transaksi (untuk membuat tombol halaman)
    prisma.transaction.count({
      where: whereClause,
    })
  ]);

  const totalPages = Math.ceil(totalRecords / LIMIT);

  return (
    <div className="max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Riwayat Transaksi</h1>
          <p className="text-gray-500 mt-1">Catat dan pantau semua pemasukan Anda.</p>
        </div>
        <Link 
          href="/transactions/create" 
          className="bg-untungin-primary hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 font-medium shadow-sm w-full sm:w-auto whitespace-nowrap shrink-0"
        >
          <Plus size={20} /> Catat Penjualan
        </Link>
      </div>

      {/* FILTER & PENCARIAN */}
      <form method="GET" action="/transactions" className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            name="search"
            defaultValue={searchQuery}
            placeholder="Cari nama produk terjual..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-untungin-primary focus:border-untungin-primary text-sm"
          />
        </div>
        
        <div className="relative w-full sm:w-48">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter size={18} className="text-gray-400" />
          </div>
          <input 
            type="month" 
            name="month" 
            defaultValue={filterMonth}
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:ring-untungin-primary focus:border-untungin-primary text-sm"
          />
        </div>

        <button type="submit" className="bg-gray-800 hover:bg-gray-700 text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors">
          Terapkan
        </button>
      </form>

      {/* TABEL TRANSAKSI */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        {transactions.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Receipt size={32} className="text-untungin-primary" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Tidak ada data ditemukan</h3>
            <p className="text-gray-500 mb-6">Coba ubah filter pencarian atau catat penjualan baru.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
                  <th className="p-4 font-medium whitespace-nowrap">Tanggal</th>
                  <th className="p-4 font-medium whitespace-nowrap">Produk Terjual</th>
                  <th className="p-4 font-medium whitespace-nowrap">Qty</th>
                  <th className="p-4 font-medium whitespace-nowrap">Total Harga</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((trx) => (
                  <tr key={trx.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 text-sm text-gray-600 whitespace-nowrap">
                      {trx.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="p-4 font-medium text-gray-800 min-w-[150px]">{trx.product.name}</td>
                    <td className="p-4 text-sm text-gray-600 whitespace-nowrap">{trx.quantity} x</td>
                    <td className="p-4 font-bold text-untungin-primary whitespace-nowrap">
                      Rp {trx.totalPrice.toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* NAVIGASI PAGINASI */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            Menampilkan halaman <span className="font-semibold text-gray-800">{currentPage}</span> dari {totalPages}
          </p>
          
          <div className="flex gap-2">
            {currentPage > 1 ? (
              <Link
                href={`/transactions?search=${searchQuery}&month=${filterMonth}&page=${currentPage - 1}`}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 font-medium text-gray-700 transition-colors"
              >
                Sebelumnya
              </Link>
            ) : (
              <button disabled className="px-4 py-2 text-sm border border-gray-100 rounded-lg text-gray-400 bg-gray-50 cursor-not-allowed">
                Sebelumnya
              </button>
            )}

            {currentPage < totalPages ? (
              <Link
                href={`/transactions?search=${searchQuery}&month=${filterMonth}&page=${currentPage + 1}`}
                className="px-4 py-2 text-sm border border-transparent rounded-lg bg-untungin-primary text-white hover:bg-emerald-600 font-medium transition-colors"
              >
                Selanjutnya
              </Link>
            ) : (
              <button disabled className="px-4 py-2 text-sm border border-gray-100 rounded-lg text-gray-400 bg-gray-50 cursor-not-allowed">
                Selanjutnya
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
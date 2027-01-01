import { prisma } from '../../lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { FileText, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import ExportButton from './ExportButton';
import Link from 'next/link';

// Di Next.js 15, searchParams adalah Promise
export default async function LaporanPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) redirect('/login');

  // 1. Await searchParams sesuai aturan Next.js 15
  const searchParams = await props.searchParams;
  
  // 2. Setup Pagination (10 data per halaman)
  const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page) : 1;
  const itemsPerPage = 10;
  const skip = (page - 1) * itemsPerPage;

  // 3. Ambil data dengan Pagination
  const transactions = await prisma.transaction.findMany({
    where: { userId: userId },
    orderBy: { date: 'desc' },
    skip: skip,
    take: itemsPerPage,
    include: { product: { include: { costs: true } } }
  });

  // 4. Hitung total halaman
  const totalTransactions = await prisma.transaction.count({
    where: { userId: userId }
  });
  const totalPages = Math.ceil(totalTransactions / itemsPerPage);

  // 5. Untuk Kartu Ringkasan (Omset, Modal, Laba), 
  // kita harus menghitung dari KESELURUHAN data bulan ini, bukan cuma halaman ini.
  const allTransactions = await prisma.transaction.findMany({
    where: { userId: userId },
    include: { product: { include: { costs: true } } }
  });

  let totalOmset = 0;
  let totalModal = 0;

  allTransactions.forEach(trx => {
    totalOmset += trx.totalPrice;
    const hppSatuan = trx.product.costs.reduce((sum, cost) => sum + cost.amount, 0);
    totalModal += (hppSatuan * trx.quantity);
  });

  const totalLaba = totalOmset - totalModal;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Laporan Keuangan</h1>
          <p className="text-gray-500 mt-1">Rekapitulasi omset, modal, dan laba bersih bisnis Anda.</p>
        </div>
        
        {/* Tombol Download CSV mengekspor SEMUA data, bukan cuma halaman saat ini */}
        {allTransactions.length > 0 && (
          <div className="w-full sm:w-auto shrink-0">
            <ExportButton data={allTransactions} />
          </div>
        )}
      </div>

      {/* Tiga Kartu Ringkasan (Omset, Modal, Laba) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Wallet size={20} /></div>
            <p className="text-sm font-semibold text-gray-500">Total Omset (Kotor)</p>
          </div>
          <p className="text-2xl font-bold text-gray-800">Rp {totalOmset.toLocaleString('id-ID')}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><ArrowDownRight size={20} /></div>
            <p className="text-sm font-semibold text-gray-500">Total Modal (HPP)</p>
          </div>
          <p className="text-2xl font-bold text-gray-800">Rp {totalModal.toLocaleString('id-ID')}</p>
        </div>

        <div className="bg-gradient-to-br from-untungin-dark to-untungin-primary p-6 rounded-xl shadow-md text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg"><ArrowUpRight size={20} /></div>
            <p className="text-sm font-medium text-emerald-100">Total Laba Bersih</p>
          </div>
          <p className="text-3xl font-bold text-white">Rp {totalLaba.toLocaleString('id-ID')}</p>
        </div>
      </div>

      {/* Tabel Detail Transaksi */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-gray-500" />
            <h2 className="font-semibold text-gray-700">Rincian Buku Besar</h2>
          </div>
          <span className="text-sm text-gray-500">Halaman {page} dari {totalPages || 1}</span>
        </div>
        
        {transactions.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            Belum ada transaksi untuk dilaporkan.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-y border-gray-100">
                    <th className="p-4 font-medium">Tanggal</th>
                    <th className="p-4 font-medium">Produk</th>
                    <th className="p-4 font-medium">Qty</th>
                    <th className="p-4 font-medium text-right">Omset</th>
                    <th className="p-4 font-medium text-right">Modal</th>
                    <th className="p-4 font-medium text-right">Laba Bersih</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((trx) => {
                    const hppSatuan = trx.product.costs.reduce((sum, cost) => sum + cost.amount, 0);
                    const totalModalTrx = hppSatuan * trx.quantity;
                    const labaTrx = trx.totalPrice - totalModalTrx;

                    return (
                      <tr key={trx.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 text-sm text-gray-600 whitespace-nowrap">
                          {trx.date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                        <td className="p-4 font-medium text-gray-800">{trx.product.name}</td>
                        <td className="p-4 text-gray-600">{trx.quantity}</td>
                        <td className="p-4 text-gray-800 text-right">Rp {trx.totalPrice.toLocaleString('id-ID')}</td>
                        <td className="p-4 text-red-500 text-right">Rp {totalModalTrx.toLocaleString('id-ID')}</td>
                        <td className="p-4 font-bold text-untungin-primary text-right">Rp {labaTrx.toLocaleString('id-ID')}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Kontrol Pagination */}
            {totalPages > 1 && (
              <div className="p-5 border-t border-gray-100 flex justify-between items-center bg-gray-50/30">
                <p className="text-sm text-gray-500">
                  Menampilkan {skip + 1} - {Math.min(skip + itemsPerPage, totalTransactions)} dari {totalTransactions} riwayat.
                </p>
                <div className="flex gap-2">
                  <Link 
                    href={`/reports?page=${page - 1}`}
                    className={`px-4 py-2 border border-gray-200 text-sm font-medium rounded-lg transition-colors ${page <= 1 ? 'pointer-events-none opacity-50 bg-gray-100' : 'bg-white hover:bg-gray-50 text-gray-700'}`}
                  >
                    Sebelumnya
                  </Link>
                  <Link 
                    href={`/reports?page=${page + 1}`}
                    className={`px-4 py-2 border border-gray-200 text-sm font-medium rounded-lg transition-colors ${page >= totalPages ? 'pointer-events-none opacity-50 bg-gray-100' : 'bg-white hover:bg-gray-50 text-gray-700'}`}
                  >
                    Selanjutnya
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
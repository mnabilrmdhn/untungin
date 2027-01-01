import { prisma } from '../../lib/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import DeleteButton from './DeleteButton';

// 1. Fungsi penghapus diletakkan di luar komponen utama
async function hapusProduk(productId: string) {
  'use server'
  
  // a. Hapus rincian biaya (modal/HPP)
  await prisma.costComponent.deleteMany({ where: { productId: productId } });
  
  // b. Hapus riwayat transaksi (PERINGATAN: Di dunia nyata, ini tidak disarankan jika sudah ada data keuangan. Namun sesuai kode Anda, tetap dijalankan).
  await prisma.transaction.deleteMany({ where: { productId: productId } });
  
  // c. Hapus produk utama
  await prisma.product.delete({ where: { id: productId } });
  
  // d. Segarkan halaman
  revalidatePath('/products');
  revalidatePath('/transactions');
  revalidatePath('/analisis');
  revalidatePath('/laporan');
}

export default async function ProductsPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) redirect('/login');

  const products = await prisma.product.findMany({
    where: { userId: userId },
    orderBy: { createdAt: 'desc' }, // Menampilkan produk terbaru di atas
    include: { costs: true }
  });

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Daftar Produk</h1>
          <p className="text-gray-500 mt-1">Kelola barang jualan Anda dan rincian modalnya.</p>
        </div>
        <Link href="/products/create" className="bg-untungin-primary hover:bg-emerald-600 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm">
          <Plus size={18} /> Tambah Produk
        </Link>
      </div> */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Daftar Produk</h1>
          <p className="text-gray-500 mt-1">Kelola barang jualan Anda dan rincian modalnya.</p>
        </div>
        <Link 
          href="/products/create" 
          className="bg-untungin-primary hover:bg-emerald-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors shadow-sm w-full sm:w-auto whitespace-nowrap shrink-0"
        >
          <Plus size={18} /> Tambah Produk
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {products.length === 0 ? (
          <div className="p-12 text-center text-gray-500">Belum ada produk. Silakan tambah produk baru.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
                  <th className="p-4 font-medium">Nama Produk</th>
                  <th className="p-4 font-medium">Total Modal (HPP)</th>
                  <th className="p-4 font-medium">Harga Jual</th>
                  <th className="p-4 font-medium text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => {
                  const totalModal = product.costs.reduce((sum, cost) => sum + cost.amount, 0);
                  
                  return (
                    <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="p-4 font-semibold text-gray-800">{product.name}</td>
                      <td className="p-4 text-gray-600">Rp {totalModal.toLocaleString('id-ID')}</td>
                      <td className="p-4 text-untungin-primary font-medium">Rp {product.sellingPrice.toLocaleString('id-ID')}</td>
                      <td className="p-4 flex justify-center items-center gap-3">
                        {/* Tombol EDIT yang baru ditambahkan */}
                        <Link 
                          href={`/products/edit/${product.id}`}
                          className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                          title="Edit Produk"
                        >
                          <Edit size={18} />
                        </Link>
                        
                        {/* Tombol HAPUS yang sudah ada */}
                        <DeleteButton productId={product.id} deleteAction={hapusProduk} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
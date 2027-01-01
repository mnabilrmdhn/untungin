import { prisma } from '../../../lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { cookies } from 'next/headers';
import { unstable_noStore as noStore, revalidatePath } from 'next/cache';
import POSForm from './POSForm';

export default async function TambahTransaksi() {
  noStore(); 

  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;
  if (!userId) redirect('/login');

  const products = await prisma.product.findMany({
    where: { userId: userId }
  });

  // Server Action untuk memproses banyak produk sekaligus (POS)
  async function simpanBanyakTransaksi(cartItems: any[]) {
    'use server'
    const serverCookies = await cookies();
    const currentUserId = serverCookies.get('userId')?.value;
    if (!currentUserId) return;

    // Siapkan array data untuk disimpan sekaligus
    const dataToInsert = cartItems.map(item => ({
      userId: currentUserId,
      productId: item.productId,
      quantity: item.quantity,
      totalPrice: item.actualPrice * item.quantity,
    }));

    // Simpan semuanya secara bulk ke database
    await prisma.transaction.createMany({
      data: dataToInsert
    });

    revalidatePath('/transactions');
    revalidatePath('/analisis');
    revalidatePath('/dashboard');
    redirect('/transactions');
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/transactions" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
          <ArrowLeft size={20} className="text-gray-600" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Sistem Kasir (POS)</h1>
      </div>

      {products.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500">
          Anda belum memiliki produk. Silakan tambahkan produk terlebih dahulu.
        </div>
      ) : (
        <POSForm key={new Date().getTime()} products={products} simpanAction={simpanBanyakTransaksi} />
      )}
    </div>
  );
}
import { prisma } from '../../lib/prisma';
import BEPCalculator from './BEPCalculator';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function TargetPage() {
  // 1. Ambil ID user yang sedang login dari Cookie
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) {
    redirect('/login');
  }

  // 2. Ambil data produk beserta detail biaya HPP-nya HANYA milik user ini
  const products = await prisma.product.findMany({
    where: { userId: userId },
    include: { costs: true }
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-gray-800">Target & BEP (Titik Impas)</h1>
        <p className="text-gray-500 mt-1">Simulasikan berapa banyak yang harus terjual untuk menutup biaya operasional dan mencapai target keuntungan Anda.</p>
      </div>
      
      {/* Memanggil komponen kalkulator interaktif */}
      <BEPCalculator products={products} />
    </div>
  );
}
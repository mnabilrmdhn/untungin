import { prisma } from '../../../../lib/prisma';
import { redirect } from 'next/navigation';
import EditProductClient from './EditProductClient';
import { cookies } from 'next/headers';

// Halaman Server untuk mengambil data produk lama
export default async function EditProductPage(props: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) redirect('/login');

  const params = await props.params;
  
  // Ambil data produk berdasarkan ID beserta biayanya
  const product = await prisma.product.findUnique({
    where: { 
      id: params.id,
      userId: userId // Pastikan hanya bisa edit produk miliknya sendiri
    },
    include: { costs: true }
  });

  if (!product) {
    redirect('/products');
  }

  return <EditProductClient product={product} />;
}
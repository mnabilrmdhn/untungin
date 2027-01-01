'use client'

import { Trash2, Loader2 } from 'lucide-react';
import { useTransition } from 'react';

export default function DeleteButton({ 
  productId, 
  deleteAction 
}: { 
  productId: string, 
  deleteAction: (id: string) => Promise<void> 
}) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    // Tampilkan peringatan konfirmasi sebelum menghapus
    if (window.confirm('Yakin ingin menghapus produk ini? PERINGATAN: Semua riwayat transaksi dari produk ini juga akan ikut terhapus!')) {
      startTransition(async () => {
        await deleteAction(productId);
      });
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center"
      title="Hapus Produk"
    >
      {isPending ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
    </button>
  );
}
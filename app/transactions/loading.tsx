// app/transactions/loading.tsx
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full">
      {/* Ikon berputar dengan warna hijau tema Untungin Anda */}
      <Loader2 className="w-10 h-10 animate-spin text-untungin-primary mb-4" />
      <p className="text-gray-500 font-medium animate-pulse">
        Memuat riwayat transaksi...
      </p>
    </div>
  );
}
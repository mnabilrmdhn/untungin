// 'use client'

// import { Download } from 'lucide-react';

// export default function ExportButton({ data }: { data: any[] }) {
//   const exportToCSV = () => {
//     // 1. Buat Judul Kolom (Header)
//     const headers = ['Tanggal,Nama Produk,Qty,Harga Satuan,Total Omset,Total Modal (HPP),Laba Bersih'];
    
//     // 2. Petakan Data Transaksi ke dalam Baris CSV
//     const rows = data.map(trx => {
//       const date = new Date(trx.date).toLocaleDateString('id-ID');
//       const product = trx.product.name;
//       const qty = trx.quantity;
//       const hargaSatuan = trx.totalPrice / trx.quantity;
//       const omset = trx.totalPrice;
      
//       // Hitung modal (HPP) dan laba
//       const modalSatuan = trx.product.costs.reduce((sum: number, cost: any) => sum + cost.amount, 0);
//       const totalModal = modalSatuan * qty;
//       const laba = omset - totalModal;

//       // Gabungkan dengan koma
//       return `${date},"${product}",${qty},${hargaSatuan},${omset},${totalModal},${laba}`;
//     });

//     // 3. Konversi ke Format File CSV dan Unduh
//     const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
//     const encodedUri = encodeURI(csvContent);
    
//     const link = document.createElement("a");
//     link.setAttribute("href", encodedUri);
//     link.setAttribute("download", `Laporan_Keuangan_Untungin.csv`);
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   return (
//     <button 
//       onClick={exportToCSV} 
//       className="bg-untungin-dark hover:bg-gray-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm"
//     >
//       <Download size={18} /> Unduh Excel (CSV)
//     </button>
//   );
// }

'use client'

import { Download } from 'lucide-react';

export default function ExportButton({ data }: { data: any[] }) {
  const exportToCSV = () => {
    // 1. Buat Judul Kolom (Header)
    const headers = ['Tanggal,Nama Produk,Qty,Harga Satuan,Total Omset,Total Modal (HPP),Laba Bersih'];
    
    // ==========================================
    // TAMBAHAN BARU: Paksa urutkan data dari tanggal terbaru ke terlama
    // ==========================================
    const sortedData = [...data].sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    // 2. Petakan Data Transaksi ke dalam Baris CSV (Menggunakan sortedData)
    const rows = sortedData.map(trx => {
      const date = new Date(trx.date).toLocaleDateString('id-ID');
      const product = trx.product.name;
      const qty = trx.quantity;
      const hargaSatuan = trx.totalPrice / trx.quantity;
      const omset = trx.totalPrice;
      
      // Hitung modal (HPP) dan laba
      const modalSatuan = trx.product.costs.reduce((sum: number, cost: any) => sum + cost.amount, 0);
      const totalModal = modalSatuan * qty;
      const laba = omset - totalModal;

      // Gabungkan dengan koma
      return `${date},"${product}",${qty},${hargaSatuan},${omset},${totalModal},${laba}`;
    });

    // 3. Konversi ke Format File CSV menggunakan Blob
    const csvContent = headers.concat(rows).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    // 4. Buat nama file unik
    const timeStamp = new Date().getTime();
    
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Laporan_Keuangan_Untungin_${timeStamp}.csv`);
    document.body.appendChild(link);
    link.click();
    
    // 5. Pembersihan
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button 
      onClick={exportToCSV} 
      className="bg-untungin-dark hover:bg-gray-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm"
    >
      <Download size={18} /> Unduh Excel (CSV)
    </button>
  );
}
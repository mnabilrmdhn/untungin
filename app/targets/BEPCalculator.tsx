// 'use client'

// import { useState } from 'react';
// import { Target, TrendingUp, AlertTriangle } from 'lucide-react';

// export default function BEPCalculator({ products }: { products: any[] }) {
//   const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
//   const [biayaTetap, setBiayaTetap] = useState<number>(1000000); 
//   const [targetLaba, setTargetLaba] = useState<number>(1000000); 

//   const selectedProduct = products.find(p => p.id === selectedProductId);

//   let hpp = 0;
//   let margin = 0;
//   let bepUnit = 0;
//   let targetUnit = 0;

//   if (selectedProduct) {
//     hpp = selectedProduct.costs.reduce((sum: number, cost: any) => sum + cost.amount, 0);
//     margin = selectedProduct.sellingPrice - hpp;
    
//     if (margin > 0) {
//       bepUnit = Math.ceil(biayaTetap / margin);
//       targetUnit = Math.ceil((biayaTetap + targetLaba) / margin);
//     }
//   }

//   // Fungsi cerdas untuk memformat angka yang diketik menjadi format mata uang
//   const handleUangInput = (value: string, setter: (val: number) => void) => {
//     // Membuang semua karakter selain angka (misal menghapus titik yang sudah ada)
//     const cleanNumber = value.replace(/[^0-9]/g, '');
//     // Menyimpan kembali sebagai angka asli untuk keperluan perhitungan matematika
//     setter(Number(cleanNumber));
//   };

//   if (products.length === 0) {
//     return (
//       <div className="bg-white p-8 rounded-xl border border-gray-100 text-center shadow-sm">
//         <p className="text-gray-500">Silakan tambahkan produk terlebih dahulu di menu Produk.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
//       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
//         <h2 className="text-lg font-semibold border-b pb-2 text-gray-800">Variabel Perhitungan</h2>
        
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Produk</label>
//           <select 
//             value={selectedProductId}
//             onChange={(e) => setSelectedProductId(e.target.value)}
//             className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-untungin-primary outline-none bg-white"
//           >
//             {products.map(p => (
//               <option key={p.id} value={p.id}>{p.name}</option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Biaya Tetap Bulanan</label>
//           <p className="text-xs text-gray-500 mb-2">Contoh: Sewa ruko, gaji karyawan tetap, listrik.</p>
//           <div className="relative">
//             <span className="absolute left-4 top-3 text-gray-500 font-medium">Rp</span>
//             <input 
//               type="text" 
//               // Menampilkan format titik. Jika nilainya 0, kosongkan kotak agar mudah diketik ulang.
//               value={biayaTetap === 0 ? '' : biayaTetap.toLocaleString('id-ID')}
//               onChange={(e) => handleUangInput(e.target.value, setBiayaTetap)}
//               className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 focus:border-untungin-primary outline-none"
//             />
//           </div>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Target Keuntungan</label>
//           <p className="text-xs text-gray-500 mb-2">Berapa laba bersih yang ingin dicapai bulan ini?</p>
//           <div className="relative">
//             <span className="absolute left-4 top-3 text-gray-500 font-medium">Rp</span>
//             <input 
//               type="text" 
//               value={targetLaba === 0 ? '' : targetLaba.toLocaleString('id-ID')}
//               onChange={(e) => handleUangInput(e.target.value, setTargetLaba)}
//               className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 focus:border-untungin-primary outline-none"
//             />
//           </div>
//         </div>
//       </div>

//       <div className="space-y-6">
//         {margin <= 0 ? (
//           <div className="bg-red-50 text-red-700 p-6 rounded-xl flex items-start gap-4 border border-red-100">
//             <AlertTriangle size={24} className="flex-shrink-0" />
//             <div>
//               <h3 className="font-bold">Perhatian: Produk Merugi!</h3>
//               <p className="text-sm mt-1">Harga jual produk ini (Rp {selectedProduct?.sellingPrice.toLocaleString('id-ID')}) sama dengan atau lebih rendah dari HPP (Rp {hpp.toLocaleString('id-ID')}). Silakan naikkan harga jual Anda.</p>
//             </div>
//           </div>
//         ) : (
//           <>
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-orange-400">
//               <div className="flex items-center gap-3 mb-2">
//                 <Target className="text-orange-400" size={24} />
//                 <h3 className="font-semibold text-gray-800">Titik Impas (BEP)</h3>
//               </div>
//               <p className="text-sm text-gray-500 mb-4">Jumlah yang harus terjual bulan ini agar <b>tutup modal (tidak rugi, tidak untung)</b>.</p>
//               <p className="text-4xl font-bold text-gray-800">{bepUnit} <span className="text-lg font-medium text-gray-500">pcs / porsi</span></p>
//               <p className="text-xs text-gray-400 mt-3">Atau setara omset Rp {(bepUnit * selectedProduct!.sellingPrice).toLocaleString('id-ID')}</p>
//             </div>

//             <div className="bg-untungin-dark text-white p-6 rounded-xl shadow-lg">
//               <div className="flex items-center gap-3 mb-2">
//                 <TrendingUp className="text-untungin-primary" size={24} />
//                 <h3 className="font-semibold">Target Penjualan</h3>
//               </div>
//               <p className="text-sm text-gray-300 mb-4">Jumlah yang harus terjual untuk mencapai target laba bersih <b>Rp {targetLaba.toLocaleString('id-ID')}</b>.</p>
//               <p className="text-4xl font-bold text-untungin-primary">{targetUnit} <span className="text-lg font-medium text-gray-300">pcs / porsi</span></p>
//               <p className="text-xs text-white/50 mt-3">Atau setara omset Rp {(targetUnit * selectedProduct!.sellingPrice).toLocaleString('id-ID')}</p>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

'use client'

import { useState } from 'react';
import { Target, TrendingUp, AlertTriangle, Layers, Box } from 'lucide-react';

export default function BEPCalculator({ products }: { products: any[] }) {
  const [mode, setMode] = useState<'single' | 'multi'>('single');
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [biayaTetap, setBiayaTetap] = useState<number>(1000000); 
  const [targetLaba, setTargetLaba] = useState<number>(1000000); 

  // State untuk menyimpan rasio kelarisan masing-masing produk (default: 1)
  const [salesMix, setSalesMix] = useState<Record<string, number>>({});

  const handleUangInput = (value: string, setter: (val: number) => void) => {
    const cleanNumber = value.replace(/[^0-9]/g, '');
    setter(Number(cleanNumber));
  };

  const handleMixChange = (id: string, value: string) => {
    const num = Math.max(1, parseInt(value) || 1);
    setSalesMix(prev => ({ ...prev, [id]: num }));
  };

  const getMix = (id: string) => salesMix[id] || 1;

  if (products.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl border border-gray-100 text-center shadow-sm mt-6">
        <p className="text-gray-500">Silakan tambahkan produk terlebih dahulu di menu Produk.</p>
      </div>
    );
  }

  // ==========================================
  // LOGIKA 1: MODE SINGLE PRODUCT (Fokus 1 Produk)
  // ==========================================
  const selectedProduct = products.find(p => p.id === selectedProductId);
  let hppSingle = 0;
  let marginSingle = 0;
  let bepUnitSingle = 0;
  let targetUnitSingle = 0;

  if (selectedProduct) {
    hppSingle = selectedProduct.costs.reduce((sum: number, cost: any) => sum + cost.amount, 0);
    marginSingle = selectedProduct.sellingPrice - hppSingle;
    
    if (marginSingle > 0) {
      bepUnitSingle = Math.ceil(biayaTetap / marginSingle);
      targetUnitSingle = Math.ceil((biayaTetap + targetLaba) / marginSingle);
    }
  }

  // ==========================================
  // LOGIKA 2: MODE MULTI PRODUCT (Bauran Porsi Menu)
  // ==========================================
  let totalMixWeight = 0;
  products.forEach(p => {
    totalMixWeight += getMix(p.id);
  });

  let weightedMargin = 0; // Margin rata-rata tertimbang
  products.forEach(p => {
    const hpp = p.costs.reduce((sum: number, cost: any) => sum + cost.amount, 0);
    const margin = p.sellingPrice - hpp;
    const weightRatio = getMix(p.id) / totalMixWeight;
    weightedMargin += (margin * weightRatio);
  });

  let totalBepUnitsMulti = 0;
  let totalTargetUnitsMulti = 0;

  if (weightedMargin > 0) {
    totalBepUnitsMulti = Math.ceil(biayaTetap / weightedMargin);
    totalTargetUnitsMulti = Math.ceil((biayaTetap + targetLaba) / weightedMargin);
  }

  return (
    <div className="mt-6 space-y-6">
      
      {/* TOMBOL PEMILIHAN MODE */}
      <div className="flex bg-gray-100 p-1 rounded-lg w-full max-w-md mx-auto md:mx-0">
        <button 
          onClick={() => setMode('single')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-md transition-all ${mode === 'single' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <Box size={16} /> 1 Produk Saja
        </button>
        <button 
          onClick={() => setMode('multi')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-md transition-all ${mode === 'multi' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <Layers size={16} /> Gabungan (Banyak Menu)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* KOLOM KIRI: INPUT VARIABEL */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-lg font-semibold border-b pb-2 text-gray-800">Variabel Perhitungan</h2>
          
          {mode === 'single' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Produk</label>
              <select 
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-untungin-primary outline-none bg-white"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skala Kelarisan Produk</label>
              <p className="text-xs text-gray-500 mb-3">Isi angka perbandingan. Misal: Produk A lebih laris 3x lipat dari Produk B, isi 3 dan 1.</p>
              <div className="bg-gray-50 border border-gray-200 rounded-lg max-h-56 overflow-y-auto p-3 space-y-3">
                {products.map(p => {
                  return (
                    <div key={p.id} className="flex justify-between items-center text-sm border-b border-gray-200 pb-2 last:border-0 last:pb-0">
                      <span className="font-medium text-gray-700 truncate pr-2">{p.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">Skala:</span>
                        <input 
                          type="number"
                          min="1"
                          value={getMix(p.id)}
                          onChange={(e) => handleMixChange(p.id, e.target.value)}
                          className="w-16 border border-gray-300 rounded-md px-2 py-1 text-center focus:border-untungin-primary outline-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Biaya Tetap Bulanan</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-500 font-medium">Rp</span>
              <input 
                type="text" 
                value={biayaTetap === 0 ? '' : biayaTetap.toLocaleString('id-ID')}
                onChange={(e) => handleUangInput(e.target.value, setBiayaTetap)}
                className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 focus:border-untungin-primary outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Target Keuntungan</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-500 font-medium">Rp</span>
              <input 
                type="text" 
                value={targetLaba === 0 ? '' : targetLaba.toLocaleString('id-ID')}
                onChange={(e) => handleUangInput(e.target.value, setTargetLaba)}
                className="w-full border border-gray-300 rounded-lg pl-12 pr-4 py-3 focus:border-untungin-primary outline-none"
              />
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: HASIL KALKULATOR */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* HASIL MODE SINGLE (TETAP SAMA SEPERTI SEBELUMNYA) */}
          {mode === 'single' && (
            marginSingle <= 0 ? (
              <div className="bg-red-50 text-red-700 p-6 rounded-xl flex items-start gap-4 border border-red-100">
                <AlertTriangle size={24} className="flex-shrink-0" />
                <div>
                  <h3 className="font-bold">Perhatian: Produk Merugi!</h3>
                  <p className="text-sm mt-1">Harga jual produk ini sama atau lebih rendah dari modal/HPP.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-orange-400">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="text-orange-400" size={24} />
                    <h3 className="font-semibold text-gray-800">Titik Impas (BEP)</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">Harus terjual bulan ini agar <b>tutup modal</b>.</p>
                  <p className="text-4xl font-bold text-gray-800">{bepUnitSingle.toLocaleString('id-ID')} <span className="text-lg font-medium text-gray-500">pcs / porsi</span></p>
                </div>

                <div className="bg-untungin-dark text-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="text-untungin-primary" size={24} />
                    <h3 className="font-semibold">Target Penjualan</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-4">Harus terjual untuk mencapai laba bersih <b>Rp {targetLaba.toLocaleString('id-ID')}</b>.</p>
                  <p className="text-4xl font-bold text-untungin-primary">{targetUnitSingle.toLocaleString('id-ID')} <span className="text-lg font-medium text-gray-300">pcs / porsi</span></p>
                </div>
              </>
            )
          )}

          {/* HASIL MODE MULTI DENGAN RINCIAN PORSI */}
          {mode === 'multi' && (
            weightedMargin <= 0 ? (
              <div className="bg-red-50 text-red-700 p-6 rounded-xl flex items-start gap-4 border border-red-100">
                <AlertTriangle size={24} className="flex-shrink-0" />
                <div>
                  <h3 className="font-bold">Margin Bisnis Minus!</h3>
                  <p className="text-sm mt-1">Rata-rata modal HPP seluruh produk Anda lebih tinggi daripada harga jualnya.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="bg-untungin-dark text-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="text-untungin-primary" size={24} />
                    <h3 className="font-semibold">Rincian Target Laba: Rp {targetLaba.toLocaleString('id-ID')}</h3>
                  </div>
                  <p className="text-sm text-gray-300 mb-6 border-b border-gray-700 pb-4">
                    Berdasarkan rasio kelarisan, berikut porsi yang harus terjual dari masing-masing menu:
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {products.map(p => {
                      const weightRatio = getMix(p.id) / totalMixWeight;
                      const productTarget = Math.round(totalTargetUnitsMulti * weightRatio);
                      
                      return (
                        <div key={p.id} className="bg-white/10 p-4 rounded-lg flex flex-col justify-between">
                          <span className="text-sm text-gray-300 mb-1">{p.name}</span>
                          <span className="text-2xl font-bold text-white">{productTarget.toLocaleString('id-ID')} <span className="text-sm font-normal text-gray-400">porsi</span></span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-orange-400">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="text-orange-400" size={24} />
                    <h3 className="font-semibold text-gray-800">Syarat Titik Impas (Tutup Modal)</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">Jika ditotal dari semua menu, Anda minimal harus menjual <b>{totalBepUnitsMulti.toLocaleString('id-ID')} porsi gabungan</b> bulan ini agar tidak rugi.</p>
                </div>
              </>
            )
          )}
          
        </div>
      </div>
    </div>
  );
}
'use client'

import { useState } from 'react';
import { Sliders, TrendingUp, TrendingDown, ArrowRight, AlertTriangle } from 'lucide-react';

export default function SimulasiInteraktif({ products }: { products: any[] }) {
  const [selectedId, setSelectedId] = useState(products[0]?.id || '');
  const [perubahanHarga, setPerubahanHarga] = useState<number>(0); // Persentase -50% s/d 100%
  const [perubahanModal, setPerubahanModal] = useState<number>(0); // Persentase -50% s/d 100%

  if (products.length === 0) {
    return <div className="p-8 text-center text-gray-500 bg-white rounded-xl border border-gray-100">Belum ada produk untuk disimulasikan.</div>;
  }

  const selectedProduct = products.find(p => p.id === selectedId) || products[0];
  
  // Data Asli
  const modalAsli = selectedProduct.costs.reduce((sum: number, cost: any) => sum + cost.amount, 0);
  const hargaAsli = selectedProduct.sellingPrice;
  const labaAsli = hargaAsli - modalAsli;
  const marginAsli = (labaAsli / hargaAsli) * 100;

  // Data Simulasi (Setelah diubah persentasenya)
  const modalSimulasi = modalAsli + (modalAsli * (perubahanModal / 100));
  const hargaSimulasi = hargaAsli + (hargaAsli * (perubahanHarga / 100));
  const labaSimulasi = hargaSimulasi - modalSimulasi;
  const marginSimulasi = hargaSimulasi > 0 ? (labaSimulasi / hargaSimulasi) * 100 : 0;
  
  const selisihLaba = labaSimulasi - labaAsli;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* KOTAK KONTROL (KIRI) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-8">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">1. Pilih Produk</label>
          <select 
            value={selectedId}
            onChange={(e) => {
              setSelectedId(e.target.value);
              setPerubahanHarga(0);
              setPerubahanModal(0);
            }}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-untungin-primary outline-none bg-gray-50 font-medium"
          >
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <div className="flex justify-between items-end mb-4">
            <label className="block text-sm font-bold text-gray-700">2. Skenario Modal / HPP</label>
            <span className={`text-sm font-bold px-2 py-1 rounded ${perubahanModal > 0 ? 'bg-red-100 text-red-600' : perubahanModal < 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-600'}`}>
              {perubahanModal > 0 ? '+' : ''}{perubahanModal}%
            </span>
          </div>
          <input 
            type="range" min="-50" max="100" step="5"
            value={perubahanModal}
            onChange={(e) => setPerubahanModal(Number(e.target.value))}
            className="w-full accent-untungin-primary h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
            <span>Turun 50%</span>
            <span>Tetap</span>
            <span>Naik 100%</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <div className="flex justify-between items-end mb-4">
            <label className="block text-sm font-bold text-gray-700">3. Skenario Harga Jual</label>
            <span className={`text-sm font-bold px-2 py-1 rounded ${perubahanHarga > 0 ? 'bg-emerald-100 text-emerald-600' : perubahanHarga < 0 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
              {perubahanHarga > 0 ? '+' : ''}{perubahanHarga}%
            </span>
          </div>
          <input 
            type="range" min="-50" max="100" step="5"
            value={perubahanHarga}
            onChange={(e) => setPerubahanHarga(Number(e.target.value))}
            className="w-full accent-untungin-primary h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
            <span>Diskon 50%</span>
            <span>Tetap</span>
            <span>Naik 100%</span>
          </div>
        </div>
      </div>

      {/* KOTAK HASIL (KANAN) */}
      <div className="space-y-6">
        <div className="bg-untungin-dark text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
          {/* Dekorasi Background */}
          <div className="absolute -right-10 -top-10 text-white/5">
            <Sliders size={160} />
          </div>

          <h3 className="text-white/70 text-sm font-semibold mb-4 relative z-10">Proyeksi Laba Bersih Satuan</h3>
          <div className="flex items-end gap-4 relative z-10 mb-6">
            <p className="text-4xl font-bold text-emerald-400">Rp {labaSimulasi.toLocaleString('id-ID')}</p>
            {selisihLaba !== 0 && (
              <span className={`flex items-center text-sm font-bold pb-1 ${selisihLaba > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {selisihLaba > 0 ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
                Rp {Math.abs(selisihLaba).toLocaleString('id-ID')}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 relative z-10">
            <div>
              <p className="text-white/50 text-xs mb-1">Modal Baru</p>
              <p className="font-semibold text-lg text-white">Rp {modalSimulasi.toLocaleString('id-ID')}</p>
            </div>
            <div>
              <p className="text-white/50 text-xs mb-1">Harga Jual Baru</p>
              <p className="font-semibold text-lg text-white">Rp {hargaSimulasi.toLocaleString('id-ID')}</p>
            </div>
          </div>
        </div>

        {labaSimulasi <= 0 ? (
          <div className="bg-red-50 text-red-700 p-5 rounded-xl flex items-start gap-4 border border-red-100">
            <AlertTriangle size={24} className="flex-shrink-0" />
            <div>
              <h4 className="font-bold">Peringatan: Risiko Kerugian!</h4>
              <p className="text-sm mt-1">Skenario ini menyebabkan Anda <b>Rugi Rp {Math.abs(labaSimulasi).toLocaleString('id-ID')}</b> per produk. Jangan terapkan harga ini di dunia nyata.</p>
            </div>
          </div>
        ) : (
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm font-medium">Margin Keuntungan</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-bold text-gray-800">{marginSimulasi.toFixed(1)}%</span>
                <span className="text-xs text-gray-400 line-through">Awalnya {marginAsli.toFixed(1)}%</span>
              </div>
            </div>
            <div className={`p-3 rounded-full ${marginSimulasi > marginAsli ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'}`}>
              {marginSimulasi > marginAsli ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
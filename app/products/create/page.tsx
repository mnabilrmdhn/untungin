'use client'

import { useState, useEffect } from 'react';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { simpanProdukKeDB } from '../../actions'; // Pastikan path ini benar sesuai struktur Anda

export default function TambahProduk() {
  const [namaProduk, setNamaProduk] = useState('');
  const [kategori, setKategori] = useState('Minuman');
  const [margin, setMargin] = useState(30);
  const [loading, setLoading] = useState(false);
  
  // State baru untuk menyimpan harga jual kustom dari ketikan pengguna
  const [hargaJualAkhir, setHargaJualAkhir] = useState<number>(0);
  
  const [biaya, setBiaya] = useState([
    { id: 1, nama: 'Bahan Baku (cth: Kopi)', nominal: '', tipe: 'MATERIAL' }
  ]);

  const tambahBiaya = () => {
    setBiaya([...biaya, { id: Date.now(), nama: '', nominal: '', tipe: 'MATERIAL' }]);
  };

  const hapusBiaya = (id: number) => {
    setBiaya(biaya.filter(b => b.id !== id));
  };

  const updateBiaya = (id: number, field: string, value: string) => {
    setBiaya(biaya.map(b => b.id === id ? { ...b, [field]: value } : b));
  };

  // Kalkulasi Otomatis Rekomendasi
  const totalBiaya = biaya.reduce((sum, item) => sum + (Number(item.nominal) || 0), 0);
  const keuntunganRekomendasi = totalBiaya * (margin / 100);
  const rekomendasiHarga = totalBiaya + keuntunganRekomendasi;

  // Sinkronisasi Harga Jual Akhir dengan Rekomendasi (jika belum diubah manual oleh pengguna)
  // Jadi setiap pengguna ngetik HPP, harga jual bawah ngikutin otomatis
  useEffect(() => {
    if (totalBiaya > 0) {
      setHargaJualAkhir(rekomendasiHarga);
    } else {
      setHargaJualAkhir(0);
    }
  }, [rekomendasiHarga, totalBiaya]);

  // Kalkulasi Keuntungan Riil berdasarkan Harga Jual Ketikan Pengguna
  const labaRiil = hargaJualAkhir - totalBiaya;

  // Fungsi cerdas format input mata uang untuk kotak Harga Jual Akhir
  const handleUangInput = (value: string) => {
    const cleanNumber = value.replace(/[^0-9]/g, '');
    setHargaJualAkhir(Number(cleanNumber));
  };

  const handleSimpan = async () => {
    if (!namaProduk) return alert("Nama produk harus diisi!");
    if (totalBiaya === 0) return alert("Komponen biaya tidak boleh kosong!");
    if (hargaJualAkhir <= 0) return alert("Harga jual akhir harus lebih dari 0!");
    if (labaRiil <= 0) {
      const lanjut = window.confirm("Perhatian: Harga jual yang Anda tetapkan sama atau lebih rendah dari HPP (Merugi). Yakin ingin menyimpan?");
      if (!lanjut) return;
    }
    
    setLoading(true);
    try {
      // PERUBAHAN PENTING: Yang dikirim ke server action (MySQL) sekarang adalah hargaJualAkhir
      await simpanProdukKeDB({
        namaProduk,
        kategori,
        biaya,
        rekomendasiHarga: hargaJualAkhir // Menggunakan key yang sama seperti kode Anda sebelumnya agar tidak error di action
      });
      // Jika server action menggunakan nama key 'hargaJual' di database, 
      // pastikan Anda menyesuaikan key di atas atau di dalam server action Anda.
    } catch (error: any) {
      if (error?.message?.includes('NEXT_REDIRECT') || error?.digest?.includes('NEXT_REDIRECT')) {
        throw error; 
      }
      console.error(error);
      alert("Gagal menyimpan produk ke database.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/products" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
          <ArrowLeft size={20} className="text-gray-600" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Tambah Produk Baru</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Kolom Kiri */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 border-b pb-2">Informasi Produk</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk</label>
                <input 
                  type="text" 
                  value={namaProduk}
                  onChange={(e) => setNamaProduk(e.target.value)}
                  placeholder="Contoh: Matcha Latte" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:border-untungin-primary outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <select 
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none"
                >
                  <option value="Makanan">Makanan</option>
                  <option value="Minuman">Minuman</option>
                  <option value="Kerajinan">Kerajinan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 border-b pb-2">Kalkulator Biaya (HPP)</h2>
            <div className="space-y-3">
              {biaya.map((item) => (
                <div key={item.id} className="flex gap-3 items-start">
                  <div className="flex-1">
                    <input 
                      type="text" 
                      placeholder="Nama Biaya"
                      value={item.nama}
                      onChange={(e) => updateBiaya(item.id, 'nama', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none"
                    />
                  </div>
                  <div className="w-1/3 relative">
                    <span className="absolute left-3 top-2 text-gray-500 text-sm">Rp</span>
                    <input 
                      type="text" 
                      inputMode="numeric"
                      placeholder="0"
                      value={!item.nominal ? '' : Number(item.nominal).toLocaleString('id-ID')}
                      onChange={(e) => {
                        const angkaSaja = e.target.value.replace(/\D/g, '');
                        updateBiaya(item.id, 'nominal', angkaSaja);
                      }}
                      className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm outline-none"
                    />
                  </div>
                  <select 
                    value={item.tipe}
                    onChange={(e) => updateBiaya(item.id, 'tipe', e.target.value)}
                    className="border border-gray-300 rounded-lg px-2 py-2 text-sm outline-none"
                  >
                    <option value="MATERIAL">Bahan</option>
                    <option value="PACKAGING">Kemasan</option>
                    <option value="LABOR">Pekerja</option>
                    <option value="OPERATIONAL">Lainnya</option>
                  </select>
                  <button 
                    type="button" 
                    onClick={() => hapusBiaya(item.id)} 
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <button 
              type="button" 
              onClick={tambahBiaya} 
              className="mt-4 flex items-center gap-2 text-untungin-primary font-medium text-sm hover:underline"
            >
              <Plus size={16} /> Tambah Komponen Biaya
            </button>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-6">
          <div className="bg-untungin-dark text-white p-6 rounded-xl shadow-lg">
            <h2 className="font-semibold mb-4 border-b border-white/20 pb-2">Simulasi Harga</h2>
            
            <div className="space-y-3 mb-5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-300">Total Modal (HPP)</span>
                <span className="font-medium">Rp {totalBiaya.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Saran Margin (%)</span>
                <input 
                  type="number" 
                  value={margin}
                  onChange={(e) => setMargin(Number(e.target.value))}
                  className="w-16 bg-white/10 border border-white/20 rounded px-2 py-1 text-right text-white outline-none"
                />
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Rekomendasi Harga</span>
                <span>Rp {rekomendasiHarga.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <div className="bg-white/10 p-4 rounded-lg border border-white/20">
              <label className="block text-sm text-emerald-100 font-medium mb-2">
                Tentukan Harga Jual Akhir
              </label>
              <div className="relative mb-3">
                <span className="absolute left-3 top-2.5 text-white/50">Rp</span>
                <input 
                  type="text" 
                  value={hargaJualAkhir === 0 ? '' : hargaJualAkhir.toLocaleString('id-ID')}
                  onChange={(e) => handleUangInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/30 rounded-lg pl-10 pr-3 py-2 text-xl font-bold text-white focus:border-untungin-primary outline-none"
                />
              </div>
              
              <div className="flex justify-between items-center text-sm pt-2 border-t border-white/10">
                <span className="text-gray-300">Laba Bersih per item:</span>
                <span className={`font-bold ${labaRiil > 0 ? 'text-untungin-primary' : 'text-red-400'}`}>
                  Rp {labaRiil.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            
          </div>

          <button 
            type="button"
            onClick={handleSimpan}
            disabled={loading}
            className="w-full bg-untungin-primary hover:bg-emerald-600 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-xl shadow-sm transition-colors"
          >
            {loading ? 'Menyimpan...' : 'Simpan Produk'}
          </button>
        </div>
      </div>
    </div>
  );
}
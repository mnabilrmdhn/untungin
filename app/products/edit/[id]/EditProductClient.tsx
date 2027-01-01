'use client'

import { useState } from 'react';
import { Plus, Trash2, ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
// Pastikan Anda membuat fungsi updateProdukDiDB di file actions Anda!
import { updateProdukDiDB } from '../../../actions'; 

export default function EditProductClient({ product }: { product: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // 1. Masukkan data lama dari database ke dalam state
  const [namaProduk, setNamaProduk] = useState(product.name || '');
  const [kategori, setKategori] = useState(product.category || 'Minuman');
  const [margin, setMargin] = useState(30); 
  
  // Harga Jual Akhir diisi langsung dari harga jual yang tersimpan di database
  const [hargaJualAkhir, setHargaJualAkhir] = useState<number>(product.sellingPrice || 0);
  
  // Memetakan biaya lama dari database ke format form
  const [biaya, setBiaya] = useState(
    product.costs && product.costs.length > 0 
      ? product.costs.map((c: any) => ({
          id: c.id,
          nama: c.name || '',
          nominal: c.amount ? c.amount.toString() : '',
          tipe: c.type || 'MATERIAL'
        }))
      : [{ id: Date.now(), nama: '', nominal: '', tipe: 'MATERIAL' }]
  );

  const tambahBiaya = () => {
    setBiaya([...biaya, { id: Date.now(), nama: '', nominal: '', tipe: 'MATERIAL' }]);
  };

  const hapusBiaya = (id: number) => {
    setBiaya(biaya.filter((b: any) => b.id !== id));
  };

  const updateBiaya = (id: number, field: string, value: string) => {
    setBiaya(biaya.map((b: any) => b.id === id ? { ...b, [field]: value } : b));
  };

  // Kalkulasi Otomatis
  const totalBiaya = biaya.reduce((sum: number, item: any) => sum + (Number(item.nominal) || 0), 0);
  const keuntunganRekomendasi = totalBiaya * (margin / 100);
  const rekomendasiHarga = totalBiaya + keuntunganRekomendasi;
  const labaRiil = hargaJualAkhir - totalBiaya;

  const handleUangInput = (value: string) => {
    const cleanNumber = value.replace(/[^0-9]/g, '');
    setHargaJualAkhir(Number(cleanNumber));
  };

  const handleUpdate = async () => {
    if (!namaProduk) return alert("Nama produk harus diisi!");
    if (totalBiaya === 0) return alert("Komponen biaya tidak boleh kosong!");
    if (hargaJualAkhir <= 0) return alert("Harga jual akhir harus lebih dari 0!");
    if (labaRiil <= 0) {
      const lanjut = window.confirm("Perhatian: Harga jual sama atau lebih rendah dari HPP (Merugi). Yakin ingin menyimpan?");
      if (!lanjut) return;
    }
    
    setLoading(true);
    try {
      // Mengirim ID produk dan data baru ke server action
      await updateProdukDiDB({
        id: product.id,
        namaProduk,
        kategori,
        biaya,
        rekomendasiHarga: hargaJualAkhir // Ingat, ini adalah harga riil dari ketikan Anda
      });
      
      alert("Produk berhasil diperbarui!");
      router.push('/products');
      router.refresh(); // Memaksa Next.js mengambil data terbaru dari database
    } catch (error: any) {
      if (error?.message?.includes('NEXT_REDIRECT') || error?.digest?.includes('NEXT_REDIRECT')) {
        throw error; 
      }
      console.error(error);
      alert("Gagal memperbarui produk.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/products" className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50">
          <ArrowLeft size={20} className="text-gray-600" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Edit Produk: {product.name}</h1>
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
              {biaya.map((item: any) => (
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
            onClick={handleUpdate}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
          >
            <Save size={20} />
            {loading ? 'Memperbarui...' : 'Perbarui Produk'}
          </button>
        </div>
      </div>
    </div>
  );
}
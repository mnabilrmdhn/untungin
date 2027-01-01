'use client'

import { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';

export default function POSForm({ products, simpanAction }: { products: any[], simpanAction: any }) {
  const [cart, setCart] = useState([
    { id: Date.now(), productId: '', quantity: 1, actualPrice: 0 }
  ]);
  const [loading, setLoading] = useState(false);

  const tambahBaris = () => {
    setCart([...cart, { id: Date.now(), productId: '', quantity: 1, actualPrice: 0 }]);
  };

  const hapusBaris = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateCart = (id: number, field: string, value: any) => {
    setCart(cart.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

//   const handleProductChange = (id: number, productId: string) => {
//     const selected = products.find(p => p.id === productId);
//     updateCart(id, 'productId', productId);
//     if (selected) {
//       updateCart(id, 'actualPrice', selected.sellingPrice);
//     }
//   };
const handleProductChange = (id: number, productId: string) => {
    const selected = products.find(p => p.id === productId);
    
    // Perbarui productId dan actualPrice secara bersamaan dalam satu fungsi
    setCart(cart.map(item => 
      item.id === id 
        ? { 
            ...item, 
            productId: productId, 
            actualPrice: selected ? selected.sellingPrice : 0 
          } 
        : item
    ));
  };

  const totalTransaksi = cart.reduce((sum, item) => sum + (item.actualPrice * item.quantity), 0);

//   const handleSimpan = async () => {
//     const validItems = cart.filter(item => item.productId !== '');
//     if (validItems.length === 0) return alert("Pilih minimal 1 produk!");
    
//     setLoading(true);
//     try {
//       await simpanAction(validItems);
//     } catch (error) {
//       console.error(error);
//       alert("Gagal menyimpan transaksi.");
//       setLoading(false);
//     }
//   };

const handleSimpan = async () => {
    const validItems = cart.filter(item => item.productId !== '');
    if (validItems.length === 0) return alert("Pilih minimal 1 produk!");
    
    setLoading(true);
    try {
      await simpanAction(validItems);
    } catch (error: any) {
      // 1. Biarkan Next.js mengeksekusi pindah halaman (redirect)
      if (error?.message?.includes('NEXT_REDIRECT') || error?.digest?.includes('NEXT_REDIRECT')) {
        throw error;
      }

      // 2. Jika murni error database, baru munculkan pop-up
      console.error(error);
      alert("Gagal menyimpan transaksi.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div key={item.id} className="flex flex-col md:flex-row gap-3 items-end border-b pb-4 border-gray-50">
              <div className="w-full md:w-2/5">
                <label className="block text-xs font-medium text-gray-500 mb-1">Produk</label>
                <select 
                  value={item.productId}
                  onChange={(e) => handleProductChange(item.id, e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none bg-white"
                >
                  <option value="">-- Pilih --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="w-full md:w-1/4">
                <label className="block text-xs font-medium text-gray-500 mb-1">Harga Satuan</label>
                <input 
                  type="text" 
                  inputMode="numeric"
                  value={!item.actualPrice ? '' : item.actualPrice.toLocaleString('id-ID')}
                  onChange={(e) => {
                    const angkaSaja = e.target.value.replace(/\D/g, '');
                    updateCart(item.id, 'actualPrice', parseInt(angkaSaja, 10) || 0);
                  }}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none"
                />
              </div>

              <div className="w-full md:w-24">
                <label className="block text-xs font-medium text-gray-500 mb-1">Qty</label>
                <input 
                  type="number" 
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateCart(item.id, 'quantity', Number(e.target.value) || 1)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none text-center"
                />
              </div>

              <div className="w-full md:flex-1 text-right">
                <label className="block text-xs font-medium text-gray-500 mb-1">Subtotal</label>
                <div className="px-3 py-2 font-semibold text-gray-700">
                  Rp {(item.actualPrice * item.quantity).toLocaleString('id-ID')}
                </div>
              </div>

              <button 
                onClick={() => hapusBaris(item.id)}
                className="p-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                disabled={cart.length === 1}
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <button 
          type="button" 
          onClick={tambahBaris}
          className="mt-4 flex items-center gap-2 text-untungin-primary font-medium text-sm hover:underline"
        >
          <Plus size={16} /> Tambah Produk Lain
        </button>
      </div>

      <div className="bg-untungin-dark text-white p-6 rounded-xl shadow-lg flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-300 mb-1">Total Tagihan Kasir</p>
          <p className="text-3xl font-bold text-untungin-primary">Rp {totalTransaksi.toLocaleString('id-ID')}</p>
        </div>
        <button 
          onClick={handleSimpan}
          disabled={loading}
          className="bg-untungin-primary hover:bg-emerald-600 disabled:bg-gray-500 text-white font-bold py-3 px-8 rounded-xl shadow-sm transition-colors flex items-center gap-2"
        >
          <Save size={20} /> {loading ? 'Menyimpan...' : 'Bayar Transaksi'}
        </button>
      </div>
    </div>
  );
}
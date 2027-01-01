'use client'

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { requestPasswordReset } from '../actions'; 

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleAction = async (formData: FormData) => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const res = await requestPasswordReset(formData);
      if (res?.error) {
        setMessage({ type: 'error', text: res.error });
      } else if (res?.success) {
        setMessage({ type: 'success', text: "Tautan reset password telah dikirim ke email Anda (Silakan cek console untuk sementara)." });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Terjadi kesalahan sistem.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 max-w-md w-full p-8">
        
        {/* Tombol Kembali */}
        <Link href="/login" className="inline-flex items-center text-xs text-gray-500 hover:text-untungin-primary mb-6 transition-colors">
          <ArrowLeft size={14} className="mr-1" /> Kembali ke Login
        </Link>

        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Lupa Password?</h2>
          <p className="text-xs text-gray-500 mt-1 mb-6">
            Masukkan email yang terdaftar. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda.
          </p>
        </div>

        {/* Kotak Pesan (Error / Sukses) */}
        {message.text && (
          <div className={`p-3 rounded-lg text-xs font-medium text-center mb-4 ${message.type === 'error' ? 'bg-red-50 border border-red-200 text-red-600' : 'bg-emerald-50 border border-emerald-200 text-emerald-600'}`}>
            {message.text}
          </div>
        )}

        <form action={handleAction} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email Anda</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <Mail size={16} />
              </span>
              <input 
                name="email" 
                type="email" 
                required 
                placeholder="nama@email.com" 
                className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-4 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary transition-all"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-untungin-primary hover:bg-emerald-600 disabled:bg-gray-400 text-white font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 text-xs"
          >
            {loading ? 'Memproses...' : 'Kirim Tautan Reset'}
            {!loading && <ArrowRight size={14} />}
          </button>
        </form>

      </div>
    </div>
  );
}
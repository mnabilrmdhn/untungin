'use client'

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { resetPassword } from '../actions';
import Link from 'next/link';

// Komponen form utama
function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const router = useRouter();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Jika di URL tidak ada token sama sekali
  if (!token) {
    return (
      <div className="text-center space-y-4">
        <p className="text-red-500 text-sm font-medium">Tautan tidak valid. Token tidak ditemukan.</p>
        <Link href="/forgot-password" className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg text-xs transition-all">
          Minta Tautan Baru
        </Link>
      </div>
    );
  }

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Cek apakah password dan konfirmasi sama
    if (password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Password tidak cocok!' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('token', token);
    formData.append('password', password);

    try {
      const res = await resetPassword(formData);
      if (res?.error) {
        setMessage({ type: 'error', text: res.error });
      } else if (res?.success) {
        setMessage({ type: 'success', text: 'Password berhasil diubah! Mengarahkan ke halaman login...' });
        // Tunggu 2 detik agar user sempat membaca pesan sukses, lalu pindah ke login
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Terjadi kesalahan sistem.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleReset} className="space-y-4">
      {message.text && (
        <div className={`p-3 rounded-lg text-xs font-medium text-center ${message.type === 'error' ? 'bg-red-50 border border-red-200 text-red-600' : 'bg-emerald-50 border border-emerald-200 text-emerald-600'}`}>
          {message.text}
        </div>
      )}

      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Password Baru</label>
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-gray-400">
            <Lock size={16} />
          </span>
          <input 
            type={showPassword ? 'text' : 'password'} 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 8 karakter" 
            className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-9 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary transition-all"
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Konfirmasi Password Baru</label>
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-gray-400">
            <Lock size={16} />
          </span>
          <input 
            type={showPassword ? 'text' : 'password'} 
            required 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ketik ulang password" 
            className="w-full border border-gray-250 bg-gray-50/50 rounded-lg pl-9 pr-9 py-2 text-xs outline-none focus:bg-white focus:ring-2 focus:ring-untungin-primary transition-all"
          />
        </div>
      </div>

      <button type="submit" disabled={loading} className="w-full bg-untungin-primary hover:bg-emerald-600 disabled:bg-gray-400 text-white font-bold py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 text-xs mt-2">
        {loading ? 'Menyimpan...' : 'Simpan Password Baru'}
        {!loading && <ArrowRight size={14} />}
      </button>
    </form>
  );
}

// Wrapper Halaman (Wajib ada Suspense agar Next.js tidak error saat membaca URL params)
export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 max-w-md w-full p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Buat Password Baru</h2>
          <p className="text-xs text-gray-500 mt-1">
            Silakan masukkan kata sandi baru untuk akun Anda.
          </p>
        </div>
        
        <Suspense fallback={<div className="text-center text-xs text-gray-500">Memuat data...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
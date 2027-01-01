'use client'

import { useState } from 'react';

export default function RupiahInput({ name }: { name: string }) {
  const [tampilan, setTampilan] = useState('');
  const [nilaiAsli, setNilaiAsli] = useState('');

  return (
    <>
      {/* 1. Input yang dilihat pengguna di layar (ada titiknya) */}
      <input
        type="text"
        inputMode="numeric"
        placeholder="Contoh: 10000"
        value={tampilan}
        onChange={(e) => {
          const angkaSaja = e.target.value.replace(/\D/g, '');
          const nominal = parseInt(angkaSaja, 10) || 0;
          
          if (angkaSaja === '') {
            setTampilan('');
            setNilaiAsli('');
          } else {
            setTampilan(nominal.toLocaleString('id-ID'));
            setNilaiAsli(nominal.toString());
          }
        }}
        required
        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-untungin-primary outline-none"
      />
      
      {/* 2. Input rahasia yang tidak terlihat, tapi menyimpan angka murni untuk dikirim ke database */}
      <input type="hidden" name={name} value={nilaiAsli} />
    </>
  );
}
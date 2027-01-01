import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Fungsi utama satpam (Middleware)
export function middleware(request: NextRequest) {
  // 1. Ambil URL atau rute yang sedang ingin diakses pengguna
  const path = request.nextUrl.pathname;

  // 2. Daftarkan halaman-halaman yang BOLEH diakses tanpa login (Halaman Publik)
  const isPublicPath = ['/login', '/forgot-password', '/reset-password'].includes(path);

  // 3. Cek saku pengguna, apakah dia punya tiket/tanda pengenal? (Cookie 'userId')
  const token = request.cookies.get('userId')?.value || '';

  // 4. ATURAN 1: Tamu tak diundang
  // Jika dia mau masuk ke halaman dalam (bukan publik) TAPI tidak punya token (belum login)
  // -> Usir ke halaman /login
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.nextUrl));
  }

  // 5. ATURAN 2: Orang dalam yang nyasar
  // Jika dia mau buka halaman login/forgot-password TAPI dia sudah punya token (sudah login)
  // -> Suruh balik ke halaman Dashboard (/)
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/', request.nextUrl));
  }

  // Jika tidak melanggar aturan di atas, silakan lewat!
  return NextResponse.next();
}

// Konfigurasi area penjagaan satpam
export const config = {
  matcher: [
    /*
     * Satpam akan mencegat semua halaman KECUALI rute sistem di bawah ini:
     * - api (jalur data server)
     * - _next/static (file CSS, JS, Font)
     * - _next/image (gambar)
     * - favicon.ico (ikon tab browser)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
// 'use server'

// import { prisma } from '../lib/prisma';
// import { redirect } from 'next/navigation';
// import { compare, hash } from 'bcryptjs';
// import { cookies } from 'next/headers';
// import { revalidatePath } from 'next/cache'; 
// import crypto from 'crypto';
// import nodemailer from 'nodemailer';

// // ==========================================
// // 1. FUNGSI SIMPAN PRODUK BARU
// // ==========================================
// export async function simpanProdukKeDB(data: any) {
//   const cookieStore = await cookies();
//   const loggedInUserId = cookieStore.get('userId')?.value;
  
//   let finalUserId = loggedInUserId;

//   if (!finalUserId) {
//     let user = await prisma.user.findFirst();
//     if (!user) {
//       user = await prisma.user.create({
//         data: {
//           name: "Pemilik Usaha",
//           email: "admin@untungin.com",
//           passwordHash: "dummy123" 
//         }
//       });
//     }
//     finalUserId = user.id;
//   }

//   // Simpan data produk beserta komponen biayanya ke MySQL
//   await prisma.product.create({
//     data: {
//       userId: finalUserId,
//       name: data.namaProduk,
//       category: data.kategori,
//       sellingPrice: data.rekomendasiHarga, // Menggunakan harga kustom dari form
//       costs: {
//         create: data.biaya.map((item: any) => ({
//           name: item.nama || 'Biaya',
//           amount: Number(item.nominal) || 0,
//           type: item.tipe
//         }))
//       }
//     }
//   });

//   revalidatePath('/products');
//   redirect('/products');
// }

// // ==========================================
// // 2. FUNGSI UPDATE PRODUK (TAMBAHAN BARU)
// // ==========================================
// export async function updateProdukDiDB(data: any) {
//   const cookieStore = await cookies();
//   const userId = cookieStore.get('userId')?.value;

//   if (!userId) {
//     throw new Error('Unauthorized');
//   }

//   // Lakukan Update Produk
//   await prisma.product.update({
//     where: { 
//       id: data.id, 
//       userId: userId // Keamanan tambahan, pastikan user hanya bisa edit miliknya sendiri
//     },
//     data: {
//       name: data.namaProduk,
//       category: data.kategori,
//       sellingPrice: data.rekomendasiHarga, // Harga Jual Akhir dari form Edit
//       // Hapus rincian biaya yang lama, lalu masukkan yang baru
//       costs: {
//         deleteMany: {}, 
//         create: data.biaya.map((item: any) => ({
//           name: item.nama || 'Biaya',
//           amount: Number(item.nominal) || 0,
//           type: item.tipe
//         }))
//       }
//     }
//   });

//   // Hapus cache agar data yang tampil di tabel langsung berubah
//   revalidatePath('/products');
// }

// // ==========================================
// // FUNGSI AUTENTIKASI (LOGIN & REGISTER)
// // ==========================================
// export async function registerUser(formData: FormData) {
//   const name = formData.get('name') as string;
//   const email = formData.get('email') as string;
//   const password = formData.get('password') as string;

//   const existingUser = await prisma.user.findUnique({ where: { email } });
  
//   if (existingUser) return { error: "Email sudah terdaftar!" };

//   const hashedPassword = await hash(password, 10);

//   const user = await prisma.user.create({
//     data: {
//       name,
//       email,
//       passwordHash: hashedPassword,
//       subscription: 'FREE' 
//     }
//   });

//   const cookieStore = await cookies();
//   cookieStore.set('userId', user.id, { httpOnly: true, maxAge: 60 * 60 * 24 * 7 }); 

//   redirect('/');
// }

// export async function loginUser(formData: FormData) {
//   const email = formData.get('email') as string;
//   const password = formData.get('password') as string;

//   const user = await prisma.user.findUnique({ where: { email } });
  
//   if (!user) return { error: "Akun tidak ditemukan!" };

//   const isPasswordValid = await compare(password, user.passwordHash);
  
//   if (!isPasswordValid) return { error: "Password salah!" };

//   const cookieStore = await cookies();
//   cookieStore.set('userId', user.id, { 
//     httpOnly: true, 
//     maxAge: 60 * 60 * 24 * 7 
//   });

//   redirect('/');
// }

// export async function logoutUser() {
//   const cookieStore = await cookies();
//   cookieStore.delete('userId');
//   redirect('/login');
// }

// // ==========================================
// // FUNGSI RESET PASSWORD
// // ==========================================
// // export async function requestPasswordReset(formData: FormData) {
// //   const email = formData.get('email') as string;

// //   if (!email) return { error: "Email wajib diisi!" };

// //   try {
// //     const user = await prisma.user.findUnique({ where: { email } });
    
// //     if (!user) {
// //       return { error: "Email tidak terdaftar di sistem kami." };
// //     }

// //     const resetToken = crypto.randomBytes(32).toString('hex');
// //     const resetTokenExpiry = new Date(Date.now() + 3600 * 1000); 

// //     await prisma.user.update({
// //       where: { email },
// //       data: {
// //         resetToken: resetToken,
// //         resetTokenExpiry: resetTokenExpiry,
// //       }
// //     });

// //     const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

// //     console.log("\n=========================================");
// //     console.log("📩 SIMULASI EMAIL RESET PASSWORD 📩");
// //     console.log("Kepada   :", email);
// //     console.log("Tautan   :", resetLink);
// //     console.log("=========================================\n");

// //     return { success: true };
// //   } catch (error) {
// //     console.error("Error di requestPasswordReset:", error);
// //     return { error: "Terjadi kesalahan pada server. Coba lagi nanti." };
// //   }
// // }
// export async function requestPasswordReset(formData: FormData) {
//   const email = formData.get('email') as string;

//   if (!email) return { error: "Email wajib diisi!" };

//   try {
//     // 1. Cari user berdasarkan email
//     const user = await prisma.user.findUnique({ where: { email } });
    
//     if (!user) {
//       return { error: "Email tidak terdaftar di sistem kami." };
//     }

//     // 2. Buat token acak dan waktu kedaluwarsa (1 jam)
//     const resetToken = crypto.randomBytes(32).toString('hex');
//     const resetTokenExpiry = new Date(Date.now() + 3600 * 1000);

//     // 3. Simpan token ke database user
//     await prisma.user.update({
//       where: { email },
//       data: {
//         resetToken: resetToken,
//         resetTokenExpiry: resetTokenExpiry,
//       }
//     });

//     // 4. Buat tautan pemulihan
//     const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
//     const resetLink = `${baseUrl}/reset-password?token=${resetToken}`;

//     // 5. KONFIGURASI PENGIRIM EMAIL (NODEMAILER)
//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     // 6. KIRIM EMAIL SUNGGUHAN KE KOTAK MASUK PENGGUNA
//     await transporter.sendMail({
//       from: `"Untungin App" <${process.env.EMAIL_USER}>`,
//       to: email,
//       subject: 'Reset Password Akun Untungin Anda',
//       html: `
//         <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
//           <h2 style="color: #10b981;">Permintaan Reset Password</h2>
//           <p>Halo <strong>${user.name}</strong>,</p>
//           <p>Kami menerima permintaan untuk mengatur ulang kata sandi akun Untungin Anda. Silakan klik tombol di bawah ini untuk membuat kata sandi baru:</p>
//           <a href="${resetLink}" style="display: inline-block; padding: 12px 24px; margin: 16px 0; background-color: #10b981; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
//             Reset Password Sekarang
//           </a>
//           <p style="font-size: 12px; color: #666;">Tautan ini hanya berlaku selama 1 jam. Jika Anda tidak merasa meminta reset password, abaikan saja email ini.</p>
//         </div>
//       `,
//     });

//     return { success: true };
//   } catch (error) {
//     console.error("Error di requestPasswordReset:", error);
//     return { error: "Gagal mengirim email pemulihan. Pastikan konfigurasi email sudah benar." };
//   }
// }

// export async function resetPassword(formData: FormData) {
//   const token = formData.get('token') as string;
//   const password = formData.get('password') as string;

//   if (!token || !password) return { error: "Data tidak lengkap!" };

//   try {
//     const user = await prisma.user.findFirst({
//       where: {
//         resetToken: token,
//         resetTokenExpiry: { gt: new Date() }
//       }
//     });

//     if (!user) {
//       return { error: "Tautan reset password tidak valid atau sudah kedaluwarsa." };
//     }

//     const hashedPassword = await hash(password, 10);

//     await prisma.user.update({
//       where: { id: user.id },
//       data: {
//         passwordHash: hashedPassword,
//         resetToken: null,
//         resetTokenExpiry: null,
//       }
//     });

//     return { success: true };
//   } catch (error) {
//     console.error("Error di resetPassword:", error);
//     return { error: "Terjadi kesalahan sistem. Coba lagi nanti." };
//   }
// }

'use server'

import { prisma } from '../lib/prisma';
import { redirect } from 'next/navigation';
import { compare, hash } from 'bcryptjs';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

// ==========================================
// 1. FUNGSI SIMPAN PRODUK BARU
// ==========================================
export async function simpanProdukKeDB(data: any) {
  const cookieStore = await cookies();
  const loggedInUserId = cookieStore.get('userId')?.value;

  let finalUserId = loggedInUserId;

  if (!finalUserId) {
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: 'Pemilik Usaha',
          email: 'admin@untungin.com',
          passwordHash: 'dummy123',
        },
      });
    }
    finalUserId = user.id;
  }

  await prisma.product.create({
    data: {
      userId: finalUserId,
      name: data.namaProduk,
      category: data.kategori,
      sellingPrice: data.rekomendasiHarga,
      costs: {
        create: data.biaya.map((item: any) => ({
          name: item.nama || 'Biaya',
          amount: Number(item.nominal) || 0,
          type: item.tipe,
        })),
      },
    },
  });

  revalidatePath('/products');
  redirect('/products');
}

// ==========================================
// 2. FUNGSI UPDATE PRODUK
// ==========================================
export async function updateProdukDiDB(data: any) {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;

  if (!userId) {
    throw new Error('Unauthorized');
  }

  await prisma.product.update({
    where: {
      id: data.id,
      userId: userId,
    },
    data: {
      name: data.namaProduk,
      category: data.kategori,
      sellingPrice: data.rekomendasiHarga,
      costs: {
        deleteMany: {},
        create: data.biaya.map((item: any) => ({
          name: item.nama || 'Biaya',
          amount: Number(item.nominal) || 0,
          type: item.tipe,
        })),
      },
    },
  });

  revalidatePath('/products');
}

// ==========================================
// 3. FUNGSI AUTENTIKASI (LOGIN, REGISTER, LOGOUT)
// ==========================================
export async function registerUser(formData: FormData) {
  const name = (formData.get('name') as string)?.trim();
  const email = (formData.get('email') as string)?.trim().toLowerCase();
  const password = formData.get('password') as string;

  if (!name || !email || !password) {
    return { error: 'Semua data wajib diisi!' };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) return { error: 'Email sudah terdaftar!' };

  const hashedPassword = await hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashedPassword,
      subscription: 'FREE',
    },
  });

  const cookieStore = await cookies();
  cookieStore.set('userId', user.id, { httpOnly: true, maxAge: 60 * 60 * 24 * 7 });

  redirect('/');
}

export async function loginUser(formData: FormData) {
  const email = (formData.get('email') as string)?.trim().toLowerCase();
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email dan password wajib diisi!' };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: 'Akun tidak ditemukan!' };

  const isPasswordValid = await compare(password, user.passwordHash);
  if (!isPasswordValid) return { error: 'Password salah!' };

  const cookieStore = await cookies();
  cookieStore.set('userId', user.id, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect('/');
}

export async function logoutUser() {
  const cookieStore = await cookies();
  cookieStore.delete('userId');
  redirect('/login');
}

// ==========================================
// 4. FUNGSI RESET PASSWORD (VALIDASI KETAT)
// ==========================================
export async function requestPasswordReset(formData: FormData) {
  const rawEmail = formData.get('email') as string;
  const email = rawEmail?.trim().toLowerCase();

  if (!email) {
    return { error: 'Email wajib diisi!' };
  }

  try {
    // 1. Wajib cek apakah email benar-benar terdaftar di tabel User
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return { error: 'Email tersebut tidak terdaftar di sistem Untungin.' };
    }

    // 2. Buat token acak dan waktu kedaluwarsa (1 jam)
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600 * 1000);

    // 3. Simpan token ke database menggunakan user.id yang sudah tervalidasi
    await prisma.user.update({
      where: { id: user.id },
      data: {
        resetToken: resetToken,
        resetTokenExpiry: resetTokenExpiry,
      },
    });

    // 4. Buat tautan pemulihan dinamis (otomatis ikut domain Vercel / localhost)
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const resetLink = `${baseUrl}/reset-password?token=${resetToken}`;

    // 5. Konfigurasi Nodemailer (Gmail)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 6. Kirim email HANYA ke user.email resmi dari database
    await transporter.sendMail({
      from: `"Untungin App" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: 'Reset Password Akun Untungin Anda',
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #10b981;">Permintaan Reset Password</h2>
          <p>Halo <strong>${user.name}</strong>,</p>
          <p>Kami menerima permintaan untuk mengatur ulang kata sandi akun Untungin Anda. Silakan klik tombol di bawah ini untuk membuat kata sandi baru:</p>
          <a href="${resetLink}" style="display: inline-block; padding: 12px 24px; margin: 16px 0; background-color: #10b981; color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">
            Reset Password Sekarang
          </a>
          <p style="font-size: 12px; color: #666;">Tautan ini hanya berlaku selama 1 jam. Jika Anda tidak merasa meminta reset password, abaikan saja email ini.</p>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error('Error di requestPasswordReset:', error);
    return { error: 'Gagal mengirim email pemulihan. Pastikan konfigurasi email sudah benar.' };
  }
}

export async function resetPassword(formData: FormData) {
  const token = formData.get('token') as string;
  const password = formData.get('password') as string;

  if (!token || !password) return { error: 'Data tidak lengkap!' };

  try {
    const user = await prisma.user.findFirst({
      where: {
        resetToken: token,
        resetTokenExpiry: { gt: new Date() },
      },
    });

    if (!user) {
      return { error: 'Tautan reset password tidak valid atau sudah kedaluwarsa.' };
    }

    const hashedPassword = await hash(password, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        passwordHash: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null,
      },
    });

    return { success: true };
  } catch (error) {
    console.error('Error di resetPassword:', error);
    return { error: 'Terjadi kesalahan sistem. Coba lagi nanti.' };
  }
}
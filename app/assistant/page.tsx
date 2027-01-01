import { prisma } from "../../lib/prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { unstable_noStore as noStore } from "next/cache";
import { revalidatePath } from "next/cache";
import { Lock, Star, MessageSquare, ArrowDownCircle } from "lucide-react";
import ChatInterface from "./ChatInterface";
// 1. Tambahkan import Google Generative AI
import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function AsistenPage() {
  noStore();

  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  if (!userId) redirect("/login");

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) redirect("/login");

  async function simulasiUpgradePro() {
    "use server";
    const cookieStore = await cookies();
    const uid = cookieStore.get("userId")?.value;
    await prisma.user.update({
      where: { id: uid },
      data: { subscription: "PREMIUM" },
    });
    revalidatePath("/asisten");
  }

  async function simulasiDowngradeFree() {
    "use server";
    const cookieStore = await cookies();
    const uid = cookieStore.get("userId")?.value;
    await prisma.user.update({
      where: { id: uid },
      data: { subscription: "FREE" },
    });
    revalidatePath("/asisten");
  }

  // =========================================================================
  // MESIN OTAK AI SUNGGUHAN (MENGGUNAKAN GOOGLE GEMINI)
  // =========================================================================
  // async function tanggapanAI(pertanyaan: string) {
  //   "use server";

  //   // Pastikan API Key sudah dipasang di file .env
  //   const apiKey = process.env.GEMINI_API_KEY;
  //   if (!apiKey) {
  //     return "Maaf, API Key Gemini belum dipasang di file .env Anda. Silakan pasang terlebih dahulu.";
  //   }

  //   try {
  //     // 2. Inisialisasi AI menggunakan model Gemini yang super cepat
  //     const genAI = new GoogleGenerativeAI(apiKey);
  //     const model = genAI.getGenerativeModel({ model: "gemini-3.8-flash" });

  //     // 3. Berikan "Kepribadian" pada AI (Prompt Engineering)
  //     const promptKepribadian = `
  //       Kamu adalah "Untungin AI", seorang konsultan bisnis dan keuangan ahli khusus untuk UMKM (Usaha Mikro Kecil Menengah) di Indonesia. 
  //       Gaya bahasamu profesional, ramah, dan sangat praktis. 
  //       Tugasmu menjawab pertanyaan ini dengan sangat baik, ringkas (maksimal 3 paragraf), dan berikan solusi yang bisa langsung diterapkan.
  //       Jangan gunakan kata-kata terlalu akademis, gunakan bahasa yang mudah dimengerti pedagang.

  //       Pertanyaan Pengguna: "${pertanyaan}"
  //     `;

  //     // 4. Minta Gemini berpikir dan menghasilkan jawaban
  //     const result = await model.generateContent(promptKepribadian);
  //     const response = await result.response;

  //     // 5. Kembalikan teks hasilnya ke layar chat
  //     return response.text();

  //     // } catch (error) {
  //     //   console.error("Gagal memanggil AI:", error);
  //     //   return "Maaf, otak AI saya sedang mengalami gangguan koneksi. Silakan coba tanyakan lagi dalam beberapa detik.";
  //     // }
  //   } catch (error: any) {
  //     // Tambahkan : any di sini
  //     console.error("Detail lengkap error AI:", error);

  //     // Kembalikan pesan aslinya ke layar chat
  //     return `Gagal terhubung ke Google API. Pesan sistem: ${error.message || "Unknown Error"}`;
  //   }
  // }

  async function tanggapanAI(pertanyaan: string) {
  "use server";

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return "Maaf, API Key Gemini belum dipasang di file .env Anda.";
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const instruksiSistem =
    'Kamu adalah "Untungin AI", seorang konsultan bisnis dan keuangan ahli khusus untuk UMKM di Indonesia. Gaya bahasamu profesional, ramah, dan sangat praktis. Jawab langsung ke inti solusi dalam maksimal 2-3 paragraf singkat atau poin-poin ringkas dengan bahasa sehari-hari yang mudah dipahami pelaku usaha.';

  const daftarModel = ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-helium"];

  for (const namaModel of daftarModel) {
    try {
      const model = genAI.getGenerativeModel({
        model: namaModel,
        systemInstruction: instruksiSistem,
        generationConfig: {
          maxOutputTokens: 450,
          temperature: 0.7,
        },
      });

      const result = await model.generateContent(pertanyaan);
      return result.response.text();
    } catch (error: any) {
      console.warn(`Model ${namaModel} sibuk/gagal:`, error.message);
      if (namaModel === daftarModel[daftarModel.length - 1]) {
        return "Maaf, server AI sedang mengalami antrean tinggi saat ini. Silakan tunggu beberapa detik lalu kirim ulang pertanyaan Anda.";
      }
    }
  }

  return "Maaf, tidak ada respons dari asisten. Silakan coba lagi.";
}

  // --- TAMPILAN PAYWALL (GRATIS) ---
  if (user.subscription === "FREE") {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Tanya Untungin (AI)
          </h1>
          <p className="text-gray-500 mt-1">
            Dapatkan saran strategi bisnis langsung dari kecerdasan buatan.
          </p>
        </div>

        <div className="relative bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm min-h-[500px]">
          <div className="absolute inset-0 p-8 filter blur-[6px] opacity-30 pointer-events-none select-none flex flex-col gap-4">
            <div className="w-3/4 h-20 bg-gray-200 rounded-2xl rounded-tl-none self-start"></div>
            <div className="w-2/3 h-16 bg-untungin-primary/40 rounded-2xl rounded-tr-none self-end"></div>
          </div>

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/50 backdrop-blur-sm p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-teal-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <MessageSquare className="text-untungin-primary" size={36} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Fitur Terkunci
              </h2>
              <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                Butuh saran bisnis? Tingkatkan ke{" "}
                <span className="font-bold text-untungin-primary">
                  Untungin Pro
                </span>{" "}
                untuk mengobrol sepuasnya dengan Asisten Bisnis AI kami.
              </p>
              <form action={simulasiUpgradePro}>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-untungin-dark to-untungin-primary hover:from-untungin-primary hover:to-emerald-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 transform hover:scale-[1.02]"
                >
                  <Star size={20} className="fill-current text-amber-300" />
                  Coba Gratis
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- TAMPILAN PREMIUM (CHAT ASLI) ---
  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex justify-between items-end mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl font-bold text-gray-800">Tanya Untungin</h1>
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
              <Star size={12} className="fill-current" /> PREMIUM
            </span>
          </div>
          <p className="text-gray-500 mt-1">
            Ketik masalah bisnis Anda, dan AI kami akan memberikan solusi
            instan.
          </p>
        </div>

        <form action={simulasiDowngradeFree}>
          <button
            type="submit"
            className="flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors"
          >
            <ArrowDownCircle size={16} />
            Kembali ke Gratis (Test)
          </button>
        </form>
      </div>

      <ChatInterface userName={user.name} askAI={tanggapanAI} />
    </div>
  );
}


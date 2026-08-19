import { GoogleGenAI } from '@google/genai';

let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { password, mode, level, topic, customPrompt, studentInfo } = req.body || {};

    if (password !== 'bajuri39') {
      return res.status(401).json({
        success: false,
        message: 'Akses Ditolak. Silakan masukkan password keamanan yang benar untuk menggunakan Algorimath Generator Engine.',
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({
        success: false,
        message: 'GEMINI_API_KEY belum dikonfigurasi di Environment Variables Vercel. Silakan tambahkan GEMINI_API_KEY pada menu Settings > Environment Variables di dashboard Vercel jika ingin menggunakan fitur AI Kustom.',
      });
    }

    const ai = getGenAI();

    const systemPrompt = `Anda adalah "Algorimath Generator Engine", sistem kecerdasan buatan pembuat materi, contoh soal bertahap, dan lembar kerja matematika berjenjang ala Kumon (Level 6A sampai Level O, plus Level X).

PANDUAN UTAMA:
- Hasilkan dokumen HTML MANDIRI (standalone HTML) lengkap (<!DOCTYPE html> ... </html>) yang siap cetak / simpan PDF.
- JANGAN PERNAH menampilkan atau menyebutkan password apa pun di dalam HTML, header, footer, maupun teks.
- Footer WAJIB di setiap halaman dan tampilan:
  <div class="footer">@Copyright by. Pak GuruAI</div>
- Gunakan styling CSS minimalis khas Kumon: font 'Segoe UI', Arial, sans-serif, border tipis bersih, nomor soal tebal, kotak contoh berlatar abu-abu muda (#f8f9fa), grid 2 kolom untuk soal.
- Tombol cetak dengan class="btn-print" dalam div class="no-print".
- Kunci jawaban otomatis pindah halaman baru saat dicetak menggunakan class="page-break" dengan CSS page-break-before: always.

JENIS OUTPUT:
1. MODUL PRETEST / PLACEMENT TEST:
   - 15-20 soal diagnostik bertingkat (dari sangat mudah ke kompleks).
   - Dilengkapi Panduan Penentuan Level berdasarkan skor di bagian Kunci Jawaban.
2. MODUL LEMBAR KERJA HARIAN (WORKSHEET):
   - TEPAT 20 SOAL LATIHAN bergradasi dari MUDAH ke SULIT.
   - Header Algorimath & Identitas Siswa (Nama: ${studentInfo?.name || '________________'}, Tanggal: ${studentInfo?.date || '________________'}, Waktu Mulai: ________, Waktu Selesai: ________, Skor: ________/100).
   - Bagian Contoh Soal & Panduan Pengerjaan Bertahap (Step-by-Step Example) yang sangat jelas sebelum masuk soal 1-20.
   - Kunci Jawaban Lengkap dengan pembahasan ringkas di halaman baru (page-break).

FORMATTING MATEMATIKA:
Gunakan penulisan pecahan yang rapi dengan span/div CSS atau horizontal fraction (misal <span class="frac"><span class="top">a</span><span class="bottom">b</span></span>), pangkat (sup), akar (&radic; atau CSS radical), simbol matematika jelas (&times;, &divide;, &plusmn;, &pi;, &int;, &sum;, dll.).`;

    const userPrompt = `Buat lembar ${mode === 'pretest' ? 'PRETEST / PLACEMENT TEST' : 'LEMBAR KERJA HARIAN (WORKSHEET)'} matematika untuk:
- Level: ${level}
- Topik: ${topic || 'Sesuai kurikulum level'}
- Catatan Khusus: ${customPrompt || 'Buat bergradasi rapi sesuai standar Kumon'}
- Format: HTML Standalone lengkap. Langsung berikan kode HTML lengkap mulai dari <!DOCTYPE html> hingga </html>.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2,
      },
    });

    let htmlContent = response.text || '';
    if (htmlContent.startsWith('```html')) {
      htmlContent = htmlContent.replace(/^```html\s*/i, '').replace(/```\s*$/i, '');
    } else if (htmlContent.startsWith('```')) {
      htmlContent = htmlContent.replace(/^```\s*/i, '').replace(/```\s*$/i, '');
    }

    return res.status(200).json({ success: true, html: htmlContent.trim() });
  } catch (error: any) {
    console.error('Error generating AI sheet:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal menghasilkan lembar kerja dengan AI. Silakan coba lagi atau gunakan mesin builder internal.',
      error: error.message,
    });
  }
}

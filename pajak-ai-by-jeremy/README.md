# Pajak AI by Jeremy 🇮🇩

**Asisten Pajak Indonesia bertenaga AI untuk UMKM & Freelancer**

Kalkulator pajak (PPh 21, PPh Final UMKM, PPN) + konsultasi AI berbasis hukum pajak Indonesia terbaru (UU HPP 2021, PMK 2024), didukung **Google Gemini AI**.

---

## ✨ Fitur

- 🧮 **Kalkulator PPh 21** — Hitung pajak karyawan dengan tarif progresif terbaru (5%–35%)
- 📊 **Kalkulator PPh Final UMKM** — Termasuk deteksi bebas PPh Rp 500 juta (UU HPP)
- 🧾 **Kalkulator PPN** — Hitung PPN 11% sesuai regulasi terbaru
- 🤖 **Konsultasi AI** — Tanya jawab pajak dengan Google Gemini (gratis 1.500 req/hari)
- 📚 **Database Hukum** — UU HPP No.7/2021, PMK 168/2023, PER-2/PJ/2024
- 📱 **Responsive** — Mobile-first design dengan navigasi mobile

---

## 🚀 Deploy ke Vercel (5 menit)

### 1. Dapatkan Gemini API Key (GRATIS)

1. Buka [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Klik **"Create API Key"**
3. Copy API key-nya
4. (Opsional) Aktifkan billing di Google Cloud Console jika free tier tidak cukup

### 2. Push ke GitHub

```bash
# Ekstrak file ini, lalu di dalam folder project:
git init
git add .
git commit -m "feat: Pajak AI by Jeremy"
git branch -M main
git remote add origin https://github.com/USERNAME/pajak-ai-by-jeremy.git
git push -u origin main
```

### 3. Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com) → Login dengan GitHub
2. Klik **"New Project"** → Import repo `pajak-ai-by-jeremy`
3. Di bagian **"Environment Variables"**, tambahkan:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: (API key dari langkah 1)
4. (Opsional) Tambahkan `GEMINI_MODEL` = `gemini-2.0-flash` (atau model lain)
5. Klik **"Deploy"** → Tunggu 1-2 menit
6. ✅ Selesai! Akses URL Vercel yang diberikan

> **Tip:** Pilih region **US East (Washington)** atau **US West** di Vercel untuk kompatibilitas terbaik dengan Gemini API.

---

## 💻 Development Lokal

```bash
# 1. Install dependencies
npm install
# atau: bun install / pnpm install / yarn install

# 2. Buat file .env.local
cp .env.example .env.local
# Edit .env.local dan isi GEMINI_API_KEY Anda

# 3. Jalankan development server
npm run dev
# Buka http://localhost:3000
```

---

## 🏗️ Arsitektur

```
pajak-ai-by-jeremy/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout + metadata
│   │   ├── page.tsx                # Landing + navigasi (Beranda/Kalkulator/Konsultasi)
│   │   ├── globals.css             # Tailwind v4 + brand colors + prose styling
│   │   └── api/chat/route.ts       # Gemini API route
│   ├── components/pajak-ai/
│   │   ├── calculator.tsx          # Kalkulator PPh 21 / UMKM / PPN
│   │   └── consultation.tsx        # Chat AI interface
│   └── lib/
│       └── tax-knowledge.ts        # Database hukum pajak Indonesia + fungsi kalkulator
├── .env.example
├── .env.local                      # (gitignored) API key Anda
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── README.md
```

### Tech Stack

| Komponen | Teknologi | Biaya |
|----------|-----------|-------|
| Frontend | Next.js 16 + React 19 + Tailwind CSS v4 | Gratis |
| AI Model | Google Gemini 2.0 Flash | Gratis (1.500 req/hari) |
| Hosting | Vercel | Gratis (Free tier) |
| Database | Embedded di kode | - |

---

## 🔧 Environment Variables

| Variable | Wajib | Deskripsi |
|----------|-------|-----------|
| `GEMINI_API_KEY` | ✅ Ya | API key dari Google AI Studio |
| `GEMINI_MODEL` | ❌ Tidak | Model Gemini (default: `gemini-2.0-flash`) |

---

## 📋 Database Hukum Pajak

Knowledge base sudah mencakup:

- **PPh 21**: Tarif progresif 5-35%, PTKP terbaru, biaya jabatan
- **PPh Badan**: Tarif 22%, fasilitas Pasal 31E, PP 23/2018
- **PPN**: Tarif 11%, mekanisme kredit pajak, BKP/JKP
- **UMKM**: Threshold Rp 500 juta bebas PPh, PP 23/2018
- **SPT**: Deadline, e-Filing, e-Billing, sanksi

Untuk update regulasi, edit `src/lib/tax-knowledge.ts` bagian `TAX_KNOWLEDGE_BASE`.

---

## 🛠️ Troubleshooting

### "Kuota Gemini API habis" (429)
- Free tier Gemini: 15 request/menit, 1.500/hari
- Tunggu beberapa menit lalu coba lagi
- Atau aktifkan billing di Google Cloud Console untuk quota lebih besar

### "API key not valid" (401)
- Periksa kembali API key di `.env.local` / Vercel Environment Variables
- Buat key baru di [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### "User location is not supported"
- Region server tidak didukung Gemini
- Di Vercel: pilih region US (Washington/Oregon) atau EU
- Region Asia (Singapore/Tokyo) umumnya didukung, tapi cek dokumentasi terbaru

---

## 📝 Disclaimer

Informasi yang disediakan Pajak AI by Jeremy bersifat **edukatif dan estimasi**. Untuk kepastian hukum, konsultasikan ke:

- Konsultan Pajak terdaftar (IKPI)
- Kantor Pelayanan Pajak (KPP) terdekat
- Website resmi DJP: [pajak.go.id](https://www.pajak.go.id)

---

## 📄 Lisensi

MIT License — bebas digunakan dan dimodifikasi.

---

Dibuat dengan ❤️ untuk UMKM Indonesia oleh **Jeremy**.

# ❓ FAQ - Pertanyaan yang Sering Ditanyakan

Jawaban untuk pertanyaan umum tentang Video Generator AI.

## 📋 Daftar Isi

1. [Umum](#-umum)
2. [Instalasi & Setup](#-instalasi--setup)
3. [Penggunaan](#-penggunaan)
4. [API & Token](#-api--token)
5. [Troubleshooting](#-troubleshooting)
6. [Deployment](#-deployment)
7. [Biaya & Limit](#-biaya--limit)

---

## 🌟 Umum

### Apa itu Video Generator AI?
Aplikasi web yang memungkinkan Anda membuat video dari deskripsi teks menggunakan teknologi AI. Cukup tulis deskripsi, dan AI akan menghasilkan video sesuai deskripsi Anda.

### Teknologi apa yang digunakan?
- **Next.js 14+** - Framework React
- **TypeScript** - Programming language
- **Tailwind CSS** - Styling
- **Replicate API** - AI video generation
- **Zeroscope V2 XL** - AI model untuk text-to-video

### Apakah gratis?
Aplikasi ini gratis untuk digunakan. Namun, untuk menggunakan AI generation yang sebenarnya, Anda perlu API token dari Replicate yang memiliki biaya per penggunaan.

### Apakah bisa digunakan tanpa API token?
Ya! Aplikasi akan berjalan dalam mode demo dan menggunakan video contoh. Cocok untuk testing dan development.

---

## 🔧 Instalasi & Setup

### Bagaimana cara install aplikasi?
```bash
cd video-generator
npm install
npm run dev
```

### Apa saja yang dibutuhkan?
- Node.js 18.17 atau lebih baru
- npm atau yarn
- Browser modern (Chrome, Firefox, Safari, Edge)
- Koneksi internet

### Kenapa install lama?
Install dependencies membutuhkan waktu karena mengunduh banyak package. Ini normal dan hanya dilakukan sekali.

### Apakah perlu database?
Tidak. Aplikasi ini tidak menggunakan database. Semua proses dilakukan real-time via API.

---

## 💻 Penggunaan

### Bagaimana cara membuat video?
1. Jalankan aplikasi (`npm run dev`)
2. Buka http://localhost:3000
3. Tulis deskripsi video di textarea
4. Klik "Buat Video"
5. Tunggu proses selesai
6. Download atau buat video baru

### Berapa lama proses pembuatan video?
- **Mode Demo**: ~2 detik (menggunakan video contoh)
- **Mode Production**: 2-5 menit (generate video baru dengan AI)

### Apakah bisa membuat video panjang?
Model AI saat ini menghasilkan video pendek (3-5 detik). Ini adalah limitasi dari model AI yang digunakan.

### Bahasa apa yang didukung untuk prompt?
Bahasa Indonesia dan Bahasa Inggris. Namun, Bahasa Inggris biasanya memberikan hasil lebih baik karena model AI dilatih dengan data Bahasa Inggris.

### Apakah bisa upload gambar untuk dijadikan video?
Saat ini aplikasi hanya mendukung text-to-video. Fitur image-to-video bisa ditambahkan dengan menggunakan model AI yang berbeda.

### Format video apa yang dihasilkan?
Video dihasilkan dalam format MP4, yang kompatibel dengan hampir semua device dan platform.

---

## 🔑 API & Token

### Bagaimana cara mendapatkan API token?
1. Daftar di [Replicate.com](https://replicate.com)
2. Verifikasi email Anda
3. Masuk ke [Account Settings](https://replicate.com/account/api-tokens)
4. Klik "Create Token"
5. Copy token yang muncul

### Di mana menyimpan API token?
Buat file `.env.local` di root project dan tambahkan:
```env
REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Apakah API token aman?
Ya, selama Anda:
- Tidak commit `.env.local` ke git
- Tidak share token ke orang lain
- Simpan di environment variables saat deployment

### Bagaimana jika token expired?
Generate token baru di Replicate dashboard dan update di `.env.local`.

### Apakah bisa menggunakan API lain?
Ya, Anda bisa modifikasi `app/api/generate-video/route.ts` untuk menggunakan API lain seperti Stability AI, RunwayML, dll.

---

## 🔧 Troubleshooting

### Error: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 3000 already in use"
```bash
# Gunakan port lain
PORT=3001 npm run dev

# Atau kill process di port 3000
lsof -ti:3000 | xargs kill -9
```

### Error: "Failed to compile"
```bash
# Clean build
rm -rf .next
npm run build
```

### Video tidak muncul setelah generate
1. Cek console browser (F12) untuk error
2. Cek network tab untuk melihat response API
3. Pastikan koneksi internet stabil
4. Coba refresh browser

### Loading terlalu lama
- AI generation memang membutuhkan waktu 2-5 menit
- Jangan tutup tab browser saat proses
- Pastikan koneksi internet stabil
- Cek status Replicate API di [status.replicate.com](https://status.replicate.com)

### Error: "Gagal membuat video"
Kemungkinan penyebab:
1. API token tidak valid atau expired
2. Koneksi internet bermasalah
3. Replicate API sedang down
4. Prompt terlalu kompleks atau tidak valid

Solusi:
- Cek API token di `.env.local`
- Coba prompt yang lebih sederhana
- Tunggu beberapa menit dan coba lagi

### Build error di production
```bash
# Pastikan semua dependencies terinstall
npm install

# Build dengan verbose
npm run build -- --debug

# Cek TypeScript errors
npx tsc --noEmit
```

---

## 🚀 Deployment

### Platform apa yang didukung?
- Vercel (Recommended)
- Netlify
- Railway
- Render
- AWS Amplify
- Google Cloud Run
- Heroku

### Bagaimana deploy ke Vercel?
1. Push code ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. Tambahkan environment variable `REPLICATE_API_TOKEN`
4. Deploy!

### Apakah perlu konfigurasi khusus?
Tidak untuk Vercel. Platform lain mungkin perlu konfigurasi build command:
```bash
npm run build
npm start
```

### Bagaimana set environment variable di production?
Setiap platform punya cara berbeda:
- **Vercel**: Settings > Environment Variables
- **Netlify**: Site settings > Environment variables
- **Railway**: Variables tab
- **Render**: Environment tab

### Apakah bisa deploy tanpa API token?
Ya, aplikasi akan berjalan dalam mode demo.

---

## 💰 Biaya & Limit

### Berapa biaya menggunakan aplikasi ini?
Aplikasi ini gratis. Biaya hanya dari Replicate API jika Anda menggunakan AI generation.

### Berapa biaya Replicate API?
Replicate menggunakan sistem pay-per-use:
- Model Zeroscope V2 XL: ~$0.01-0.05 per video
- Harga bisa berubah, cek [Replicate Pricing](https://replicate.com/pricing)

### Apakah ada free tier?
Replicate memberikan credit gratis untuk user baru. Cek dashboard Anda untuk detail.

### Apakah ada limit penggunaan?
Limit tergantung pada:
1. Credit/balance Replicate Anda
2. Rate limit API (biasanya cukup untuk penggunaan normal)
3. Tidak ada limit dari aplikasi ini

### Bagaimana cara monitor penggunaan?
Login ke [Replicate Dashboard](https://replicate.com/account) untuk melihat:
- Usage statistics
- Remaining credit
- Billing history

### Apakah bisa set limit budget?
Ya, Anda bisa set spending limit di Replicate dashboard untuk menghindari biaya berlebih.

---

## 🎨 Customization

### Bagaimana mengubah tampilan?
Edit file `app/page.tsx` dan ubah Tailwind CSS classes.

### Bagaimana menambah fitur baru?
1. Untuk UI: Edit `app/page.tsx`
2. Untuk API: Edit `app/api/generate-video/route.ts`
3. Untuk styling: Edit `app/globals.css`

### Bagaimana menggunakan model AI lain?
Edit `app/api/generate-video/route.ts` dan ganti model ID:
```typescript
const output = await replicate.run(
  "model-name:version-hash",  // Ganti ini
  { input: { prompt } }
)
```

### Apakah bisa menambah fitur image-to-video?
Ya, gunakan model seperti `stability-ai/stable-video-diffusion` yang mendukung image input.

---

## 🔒 Keamanan & Privacy

### Apakah data saya aman?
Ya. Aplikasi tidak menyimpan data Anda. Semua proses dilakukan real-time dan tidak ada database.

### Apakah video saya disimpan?
Video disimpan sementara di server Replicate dan akan dihapus setelah beberapa waktu. Anda bisa download untuk menyimpan secara permanen.

### Apakah prompt saya private?
Prompt dikirim ke Replicate API untuk processing. Baca [Replicate Privacy Policy](https://replicate.com/privacy) untuk detail.

### Bagaimana melindungi API token?
1. Jangan commit `.env.local` ke git
2. Jangan share token ke orang lain
3. Gunakan environment variables di production
4. Regenerate token jika tercurigai bocor

---

## 📱 Kompatibilitas

### Browser apa yang didukung?
- Chrome/Edge (Recommended)
- Firefox
- Safari
- Opera
- Browser modern lainnya dengan JavaScript enabled

### Apakah bisa di mobile?
Ya! Aplikasi fully responsive dan bekerja di:
- iOS (Safari, Chrome)
- Android (Chrome, Firefox)
- Tablet

### Apakah perlu internet?
Ya, aplikasi membutuhkan koneksi internet untuk:
- Komunikasi dengan API
- Load dependencies
- Download video

---

## 🆘 Bantuan Lebih Lanjut

### Di mana mencari bantuan?
1. Baca dokumentasi:
   - [README.md](./README.md) - Overview
   - [PANDUAN.md](./PANDUAN.md) - Panduan lengkap
   - [CARA-PAKAI.md](./CARA-PAKAI.md) - Quick start

2. Cek resources:
   - [Next.js Docs](https://nextjs.org/docs)
   - [Replicate Docs](https://replicate.com/docs)
   - [Tailwind CSS Docs](https://tailwindcss.com/docs)

3. Debug:
   - Cek console browser (F12)
   - Cek network tab untuk API errors
   - Cek terminal untuk build errors

### Bagaimana melaporkan bug?
1. Cek apakah bug sudah diketahui
2. Catat langkah-langkah reproduce bug
3. Screenshot error message
4. Buat issue di repository (jika ada)

### Bagaimana request fitur baru?
1. Cek apakah fitur sudah ada
2. Jelaskan use case Anda
3. Buat feature request di repository (jika ada)

---

## 📊 Performance

### Kenapa aplikasi lambat?
Kemungkinan penyebab:
1. Koneksi internet lambat
2. AI generation memang butuh waktu
3. Server Replicate sedang sibuk
4. Device Anda low-spec

### Bagaimana meningkatkan performance?
1. Gunakan koneksi internet yang stabil
2. Close aplikasi lain yang tidak perlu
3. Gunakan browser modern
4. Clear browser cache

### Apakah bisa di-optimize?
Ya, beberapa cara:
1. Implement caching
2. Optimize images
3. Code splitting
4. Use CDN untuk static assets

---

## 🎓 Learning Resources

### Saya pemula, dari mana mulai?
1. Baca [CARA-PAKAI.md](./CARA-PAKAI.md)
2. Coba jalankan aplikasi
3. Eksperimen dengan berbagai prompt
4. Baca [CONTOH-PROMPT.md](./CONTOH-PROMPT.md)

### Bagaimana belajar Next.js?
- [Next.js Tutorial](https://nextjs.org/learn)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)

### Bagaimana belajar Tailwind CSS?
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs/installation)

### Bagaimana belajar AI video generation?
- [Replicate Documentation](https://replicate.com/docs)
- [Stable Diffusion Guide](https://stability.ai/stable-diffusion)
- Eksperimen dengan berbagai model

---

## 💡 Tips & Tricks

### Tip #1: Gunakan Prompt yang Detail
Semakin detail prompt, semakin baik hasil video.

### Tip #2: Eksperimen dengan Style
Coba berbagai style: cinematic, documentary, artistic, dll.

### Tip #3: Perhatikan Pencahayaan
Sebutkan jenis pencahayaan untuk hasil yang lebih baik.

### Tip #4: Simpan Prompt Favorit
Buat file untuk menyimpan prompt yang menghasilkan video bagus.

### Tip #5: Gunakan Template
Gunakan template prompt dari [CONTOH-PROMPT.md](./CONTOH-PROMPT.md).

---

**Masih ada pertanyaan?**

Cek dokumentasi lengkap di [PANDUAN.md](./PANDUAN.md) atau baca source code untuk memahami cara kerja aplikasi.

---

**Last Updated:** November 2, 2025

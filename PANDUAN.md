# Panduan Lengkap Video Generator AI

## 📋 Daftar Isi
1. [Pengenalan](#pengenalan)
2. [Instalasi](#instalasi)
3. [Konfigurasi](#konfigurasi)
4. [Cara Menggunakan](#cara-menggunakan)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

## 🎬 Pengenalan

Video Generator AI adalah aplikasi web yang memungkinkan Anda membuat video berkualitas tinggi dari deskripsi teks menggunakan teknologi AI. Aplikasi ini dibangun dengan:

- **Next.js 14+** dengan App Router
- **TypeScript** untuk type safety
- **Tailwind CSS** untuk styling modern
- **Replicate API** untuk AI video generation

## 🚀 Instalasi

### Prasyarat
- Node.js 18.17 atau lebih baru
- npm atau yarn

### Langkah Instalasi

1. **Masuk ke direktori project:**
   ```bash
   cd video-generator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Verifikasi instalasi:**
   ```bash
   npm run build
   ```

## ⚙️ Konfigurasi

### Mode Demo (Tanpa API Token)

Aplikasi dapat berjalan tanpa API token dan akan menggunakan video demo. Tidak perlu konfigurasi tambahan.

### Mode Production (Dengan API Token)

Untuk menggunakan AI video generation yang sebenarnya:

1. **Daftar di Replicate:**
   - Kunjungi [https://replicate.com](https://replicate.com)
   - Buat akun gratis

2. **Dapatkan API Token:**
   - Masuk ke [Account Settings](https://replicate.com/account/api-tokens)
   - Copy API token Anda

3. **Setup Environment Variable:**
   
   Buat file `.env.local` di root project:
   ```env
   REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

   **Penting:** Jangan commit file `.env.local` ke git!

## 💻 Cara Menggunakan

### Development Mode

```bash
npm run dev
```

Aplikasi akan berjalan di [http://localhost:3000](http://localhost:3000)

### Production Mode

```bash
npm run build
npm start
```

### Menggunakan Aplikasi

1. **Buka aplikasi** di browser
2. **Masukkan deskripsi video** di textarea (sudah ada contoh default)
3. **Klik tombol "Buat Video"**
4. **Tunggu proses generation** (2-5 menit untuk mode production)
5. **Preview video** akan muncul setelah selesai
6. **Download video** dengan klik tombol "Download Video"

### Tips Membuat Deskripsi Video yang Baik

✅ **Baik:**
- "Beberapa anak kucing bermain dengan 1 kotak tisu berwarna putih di lantai, isinya berserakan ekspresi ceria, pencahayaan terang dan suasana gembira"
- "A golden retriever running through a field of flowers at sunset, slow motion, cinematic lighting"
- "A robot dancing in a futuristic city with neon lights, night scene, vibrant colors"

❌ **Kurang Baik:**
- "Kucing" (terlalu singkat)
- "Video tentang apa saja" (tidak spesifik)
- Deskripsi yang terlalu panjang (>200 kata)

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

1. **Push code ke GitHub**

2. **Import project di Vercel:**
   - Kunjungi [vercel.com](https://vercel.com)
   - Klik "New Project"
   - Import repository Anda

3. **Tambahkan Environment Variable:**
   - Di Vercel dashboard, masuk ke Settings > Environment Variables
   - Tambahkan `REPLICATE_API_TOKEN` dengan value token Anda

4. **Deploy:**
   - Vercel akan otomatis build dan deploy aplikasi

### Deploy ke Platform Lain

Aplikasi ini adalah Next.js standard dan dapat di-deploy ke:
- Netlify
- Railway
- Render
- AWS Amplify
- Google Cloud Run

Pastikan untuk set environment variable `REPLICATE_API_TOKEN` di platform yang Anda pilih.

## 🔧 Troubleshooting

### Build Error

**Problem:** Error saat `npm run build`

**Solution:**
```bash
# Hapus cache dan reinstall
rm -rf node_modules .next
npm install
npm run build
```

### API Error

**Problem:** "Gagal membuat video" atau error 500

**Solution:**
1. Cek apakah `REPLICATE_API_TOKEN` sudah diset dengan benar
2. Verifikasi token masih valid di Replicate dashboard
3. Cek console browser untuk error detail
4. Pastikan koneksi internet stabil

### Video Tidak Muncul

**Problem:** Video player tidak menampilkan video

**Solution:**
1. Cek network tab di browser developer tools
2. Pastikan URL video valid
3. Coba browser lain (Chrome/Firefox recommended)
4. Clear browser cache

### Slow Generation

**Problem:** Video generation terlalu lama

**Solution:**
- Generation video dengan AI memang membutuhkan waktu 2-5 menit
- Ini normal untuk model AI yang kompleks
- Pastikan tidak menutup tab browser saat proses berjalan

## 📝 Struktur Project

```
video-generator/
├── app/
│   ├── api/
│   │   └── generate-video/
│   │       └── route.ts          # API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── public/                       # Static assets
├── .env.local                    # Environment variables (local)
├── .gitignore                    # Git ignore rules
├── next.config.ts                # Next.js config
├── package.json                  # Dependencies
├── README.md                     # Documentation
├── PANDUAN.md                    # Panduan lengkap (file ini)
└── tsconfig.json                 # TypeScript config
```

## 🎨 Customization

### Mengubah Model AI

Edit file `app/api/generate-video/route.ts`:

```typescript
const output = await replicate.run(
  "model-name:version-hash",  // Ganti dengan model lain
  {
    input: {
      prompt: prompt,
      // Parameter sesuai model
    }
  }
)
```

Model alternatif:
- `stability-ai/stable-video-diffusion`
- `deforum/deforum_stable_diffusion`

### Mengubah Styling

Edit file `app/page.tsx` untuk mengubah UI. Aplikasi menggunakan Tailwind CSS, jadi Anda bisa langsung edit class names.

## 📞 Support

Jika mengalami masalah:
1. Cek dokumentasi Replicate: [https://replicate.com/docs](https://replicate.com/docs)
2. Cek Next.js docs: [https://nextjs.org/docs](https://nextjs.org/docs)
3. Review error messages di console

## 📄 Lisensi

MIT License - Bebas digunakan untuk project pribadi maupun komersial.

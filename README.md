# Video Generator AI - Ci.dezth

Aplikasi web untuk membuat video berkualitas tinggi dari deskripsi teks menggunakan AI.

## 🎯 Fitur Utama

- 🎬 **Generate Video dari Teks** - Buat video berkualitas tinggi hanya dengan deskripsi
- 🎨 **UI Modern & Responsif** - Design cantik dengan Tailwind CSS
- 📱 **Mobile Friendly** - Bekerja sempurna di semua device
- 🎥 **Video Player** - Preview video dengan kontrol lengkap
- 💾 **Download Video** - Simpan video hasil generate
- ⚡ **Fast & Reliable** - Built with Next.js 14+ dan TypeScript

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup API Token (Opsional)

Untuk menggunakan AI video generation, Anda perlu API token dari Replicate:

1. Daftar di [Replicate](https://replicate.com)
2. Dapatkan API token dari [Account Settings](https://replicate.com/account/api-tokens)
3. Buat file `.env.local` dan tambahkan:

```env
REPLICATE_API_TOKEN=your_token_here
```

**Catatan:** Jika tidak menggunakan API token, aplikasi akan menggunakan video demo.

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 4. Build untuk Production

```bash
npm run build
npm start
```

## 📖 Dokumentasi Lengkap

Lihat [PANDUAN.md](./PANDUAN.md) untuk dokumentasi lengkap termasuk:
- Instalasi detail
- Konfigurasi
- Cara penggunaan
- Deployment
- Troubleshooting
- Customization

## 🎬 Contoh Penggunaan

### Deskripsi Default (Bahasa Indonesia)
```
Beberapa anak kucing bermain dengan 1 kotak tisu berwarna putih di lantai, 
isinya berserakan ekspresi ceria, pencahayaan terang dan suasana gembira.
```

### Contoh Lainnya
```
A beautiful sunset over the ocean with waves crashing on the beach, 
cinematic lighting, golden hour
```

```
A robot dancing in a futuristic city with neon lights, 
night scene, vibrant colors, cyberpunk style
```

## 🛠️ Teknologi yang Digunakan

- **Next.js 14+** - React framework dengan App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Modern styling
- **Replicate API** - AI video generation
- **React** - UI library

## 📁 Struktur Project

```
/vercel/sandbox/
├── app/
│   ├── api/
│   │   └── generate-video/
│   │       └── route.ts          # API endpoint untuk video generation
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page dengan UI
├── public/                       # Static assets
├── .env.local                    # Environment variables (tidak di-commit)
├── .gitignore                    # Git ignore rules
├── next.config.ts                # Next.js configuration
├── package.json                  # Dependencies
├── PANDUAN.md                    # Panduan lengkap (Bahasa Indonesia)
├── README.md                     # File ini
└── tsconfig.json                 # TypeScript configuration
```

## 🎨 Cara Kerja

1. **User Input** - User memasukkan deskripsi video dalam textarea
2. **API Request** - Aplikasi mengirim request ke `/api/generate-video`
3. **AI Processing** - API menggunakan Replicate untuk generate video
4. **Video Display** - Video hasil generate ditampilkan dengan player
5. **Download** - User dapat download video atau membuat video baru

## 🌐 Deployment

### Deploy ke Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push code ke GitHub
2. Import project di Vercel
3. Tambahkan environment variable `REPLICATE_API_TOKEN`
4. Deploy!

### Platform Lain

Aplikasi ini dapat di-deploy ke:
- Netlify
- Railway
- Render
- AWS Amplify
- Google Cloud Run

## 💡 Tips untuk Hasil Terbaik

✅ **Gunakan deskripsi yang detail dan spesifik**
- Sebutkan subjek, aksi, setting, dan mood
- Tambahkan detail pencahayaan dan suasana

✅ **Gunakan bahasa yang jelas**
- Bahasa Indonesia atau Inggris
- Hindari kalimat yang terlalu kompleks

✅ **Bersabar**
- Proses generation membutuhkan 2-5 menit
- Jangan tutup tab browser saat proses berjalan

## 🔧 Troubleshooting

### Build Error
```bash
rm -rf node_modules .next
npm install
npm run build
```

### API Error
- Cek `REPLICATE_API_TOKEN` sudah diset dengan benar
- Verifikasi token masih valid
- Cek console browser untuk error detail

### Video Tidak Muncul
- Cek network tab di browser developer tools
- Coba browser lain (Chrome/Firefox recommended)
- Clear browser cache

Lihat [PANDUAN.md](./PANDUAN.md) untuk troubleshooting lengkap.

## 📄 Lisensi

MIT License - Bebas digunakan untuk project pribadi maupun komersial.

## 🙏 Credits

- **Next.js** - [https://nextjs.org](https://nextjs.org)
- **Replicate** - [https://replicate.com](https://replicate.com)
- **Tailwind CSS** - [https://tailwindcss.com](https://tailwindcss.com)

---

**Dibuat untuk Ci.dezth** - Meningkatkan dan membuat semua dari text dan gambar menjadi video berkualitas tinggi

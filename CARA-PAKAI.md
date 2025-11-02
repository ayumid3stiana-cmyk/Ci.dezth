# 🎬 Cara Pakai Video Generator AI

Panduan singkat untuk menggunakan aplikasi Video Generator AI.

## 🚀 Langkah Cepat

### 1️⃣ Jalankan Aplikasi

```bash
# Jika belum install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka browser dan akses: **http://localhost:3000**

### 2️⃣ Buat Video

1. **Lihat deskripsi default** yang sudah ada di textarea:
   ```
   Beberapa anak kucing bermain dengan 1 kotak tisu berwarna putih 
   di lantai, isinya berserakan ekspresi ceria, pencahayaan terang 
   dan suasana gembira.
   ```

2. **Klik tombol "Buat Video"** (warna ungu/pink)

3. **Tunggu proses selesai**:
   - Mode Demo (tanpa API token): ~2 detik
   - Mode Production (dengan API token): ~2-5 menit

4. **Video akan muncul** di bawah form dengan player

5. **Download video** dengan klik tombol "Download Video"

### 3️⃣ Buat Video Baru

- Klik tombol **"Buat Video Baru"** untuk reset
- Atau edit deskripsi dan klik **"Buat Video"** lagi

## 📝 Tips Menulis Deskripsi

### ✅ Contoh Bagus

**Bahasa Indonesia:**
```
Seekor anjing golden retriever berlari di taman bunga saat matahari 
terbenam, gerakan lambat, pencahayaan sinematik, suasana hangat
```

**Bahasa Inggris:**
```
A robot dancing in a futuristic city with neon lights, night scene, 
vibrant colors, cyberpunk style, cinematic camera movement
```

### ❌ Hindari

- Deskripsi terlalu singkat: "Kucing"
- Terlalu umum: "Video tentang apa saja"
- Terlalu panjang: >200 kata

## 🔑 Setup API Token (Opsional)

Untuk menggunakan AI generation yang sebenarnya:

### Langkah 1: Daftar di Replicate
1. Buka [https://replicate.com](https://replicate.com)
2. Klik "Sign Up" dan buat akun
3. Verifikasi email Anda

### Langkah 2: Dapatkan API Token
1. Login ke Replicate
2. Buka [https://replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)
3. Klik "Create Token"
4. Copy token yang muncul (format: `r8_xxxxx...`)

### Langkah 3: Setup di Aplikasi
1. Buat file `.env.local` di root project
2. Tambahkan baris ini:
   ```env
   REPLICATE_API_TOKEN=r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. Ganti `r8_xxxxx...` dengan token Anda
4. Restart aplikasi (Ctrl+C lalu `npm run dev` lagi)

## 🎯 Mode Aplikasi

### Mode Demo (Default)
- ✅ Tidak perlu API token
- ✅ Langsung bisa digunakan
- ⚠️ Menggunakan video contoh (Big Buck Bunny)
- ⚠️ Tidak generate video baru

### Mode Production (Dengan API Token)
- ✅ Generate video baru dengan AI
- ✅ Hasil sesuai deskripsi Anda
- ⚠️ Perlu API token dari Replicate
- ⚠️ Proses lebih lama (2-5 menit)

## 🖥️ Tampilan Aplikasi

```
┌─────────────────────────────────────────┐
│      Video Generator AI                 │
│  Buat video berkualitas tinggi dari     │
│       deskripsi teks                    │
├─────────────────────────────────────────┤
│                                         │
│  Deskripsi Video:                       │
│  ┌───────────────────────────────────┐ │
│  │ Beberapa anak kucing bermain...   │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │        Buat Video                 │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [Status: Membuat video...]            │
│                                         │
├─────────────────────────────────────────┤
│  Video Anda Siap!                       │
│  ┌───────────────────────────────────┐ │
│  │                                   │ │
│  │      [Video Player]               │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [Download Video] [Buat Video Baru]    │
└─────────────────────────────────────────┘
```

## 🎨 Fitur UI

- **Gradient Background** - Warna ungu, pink, dan biru yang cantik
- **Responsive Design** - Bekerja di desktop, tablet, dan mobile
- **Loading Animation** - Spinner saat proses generation
- **Progress Messages** - Update status real-time
- **Error Handling** - Pesan error yang jelas
- **Smooth Transitions** - Animasi yang halus

## 🔧 Troubleshooting Cepat

### Aplikasi tidak jalan
```bash
# Hapus dan install ulang
rm -rf node_modules
npm install
npm run dev
```

### Port 3000 sudah dipakai
```bash
# Gunakan port lain
PORT=3001 npm run dev
```

### Video tidak muncul
- Refresh browser (F5)
- Clear cache (Ctrl+Shift+Delete)
- Coba browser lain

### Error saat build
```bash
# Clean build
rm -rf .next
npm run build
```

## 📱 Keyboard Shortcuts

- **Ctrl + Enter** - Submit form (saat focus di textarea)
- **Esc** - Clear error message
- **F5** - Refresh page

## 🌟 Best Practices

1. **Deskripsi Spesifik** - Semakin detail, semakin baik
2. **Sabar** - AI generation butuh waktu
3. **Eksperimen** - Coba berbagai deskripsi
4. **Save Token** - Jangan share API token Anda

## 📞 Butuh Bantuan?

- Baca [README.md](./README.md) untuk overview
- Baca [PANDUAN.md](./PANDUAN.md) untuk dokumentasi lengkap
- Cek console browser (F12) untuk error detail

---

**Selamat mencoba! 🎉**

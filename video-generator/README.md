# Video Generator AI

Aplikasi web untuk membuat video berkualitas tinggi dari deskripsi teks menggunakan AI.

## Fitur

- 🎬 Generate video dari deskripsi teks
- 🎨 UI modern dan responsif dengan Tailwind CSS
- 📱 Fully responsive design
- 🎥 Video player dengan kontrol lengkap
- 💾 Download video hasil generate
- ⚡ Built with Next.js 14+ dan TypeScript

## Cara Menggunakan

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

## Teknologi yang Digunakan

- **Next.js 14+** - React framework dengan App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Replicate API** - AI video generation
- **React** - UI library

## Cara Kerja

1. User memasukkan deskripsi video dalam bahasa Indonesia atau Inggris
2. Aplikasi mengirim request ke API endpoint
3. API menggunakan Replicate untuk generate video dengan AI model
4. Video hasil generate ditampilkan dengan video player
5. User dapat download atau membuat video baru

## Model AI yang Digunakan

Aplikasi ini menggunakan model `zeroscope-v2-xl` dari Replicate untuk text-to-video generation. Model ini dapat menghasilkan video pendek berkualitas tinggi dari deskripsi teks.

## Contoh Prompt

- "Beberapa anak kucing bermain dengan 1 kotak tisu berwarna putih di lantai, isinya berserakan ekspresi ceria, pencahayaan terang dan suasana gembira"
- "A beautiful sunset over the ocean with waves crashing on the beach"
- "A robot dancing in a futuristic city with neon lights"

## Lisensi

MIT

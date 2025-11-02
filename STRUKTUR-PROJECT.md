# 📁 Struktur Project Video Generator AI

Dokumentasi lengkap struktur file dan folder dalam project ini.

## 🌳 Tree Structure

```
/vercel/sandbox/
│
├── 📁 app/                          # Next.js App Router
│   ├── 📁 api/                      # API Routes
│   │   └── 📁 generate-video/       
│   │       └── route.ts             # Endpoint untuk video generation
│   │
│   ├── favicon.ico                  # Icon aplikasi
│   ├── globals.css                  # Global CSS styles
│   ├── layout.tsx                   # Root layout component
│   └── page.tsx                     # Main page (Homepage)
│
├── 📁 public/                       # Static assets
│   ├── file.svg                     # Icon file
│   ├── globe.svg                    # Icon globe
│   ├── next.svg                     # Next.js logo
│   ├── vercel.svg                   # Vercel logo
│   └── window.svg                   # Icon window
│
├── 📁 node_modules/                 # Dependencies (auto-generated)
├── 📁 .next/                        # Build output (auto-generated)
├── 📁 .git/                         # Git repository
│
├── .env.local                       # Environment variables (local)
├── .gitignore                       # Git ignore rules
├── eslint.config.mjs                # ESLint configuration
├── next-env.d.ts                    # Next.js TypeScript declarations
├── next.config.ts                   # Next.js configuration
├── package.json                     # Project dependencies & scripts
├── package-lock.json                # Locked dependencies versions
├── postcss.config.mjs               # PostCSS configuration
├── tsconfig.json                    # TypeScript configuration
│
├── 📄 README.md                     # Project overview (English)
├── 📄 PANDUAN.md                    # Panduan lengkap (Bahasa Indonesia)
├── 📄 CARA-PAKAI.md                 # Quick start guide
└── 📄 STRUKTUR-PROJECT.md           # File ini
```

## 📝 Penjelasan File Penting

### 🎯 Core Application Files

#### `app/page.tsx`
**Main page component** - Halaman utama aplikasi
- UI untuk input deskripsi video
- Form handling dan state management
- Video player dan download functionality
- Loading states dan error handling

**Key Features:**
```typescript
- useState untuk state management
- Fetch API untuk komunikasi dengan backend
- Video player dengan controls
- Download functionality
- Responsive design dengan Tailwind CSS
```

#### `app/api/generate-video/route.ts`
**API endpoint** - Backend logic untuk video generation
- Menerima POST request dengan prompt
- Integrasi dengan Replicate API
- Error handling
- Fallback ke demo video jika tidak ada API token

**Key Features:**
```typescript
- NextRequest/NextResponse handling
- Replicate SDK integration
- Environment variable handling
- Error handling dengan fallback
```

#### `app/layout.tsx`
**Root layout** - Layout wrapper untuk seluruh aplikasi
- HTML structure
- Font loading (Geist Sans & Mono)
- Metadata configuration
- Global styles import

#### `app/globals.css`
**Global styles** - CSS global untuk aplikasi
- Tailwind CSS import
- CSS variables untuk theming
- Dark mode support
- Font family definitions

### ⚙️ Configuration Files

#### `package.json`
**Project manifest** - Definisi project dan dependencies

**Scripts:**
```json
{
  "dev": "next dev",           // Development server
  "build": "next build",       // Production build
  "start": "next start",       // Production server
  "lint": "next lint"          // Linting
}
```

**Dependencies:**
- `next` - Next.js framework
- `react` - React library
- `react-dom` - React DOM
- `replicate` - Replicate API client
- `axios` - HTTP client
- `tailwindcss` - CSS framework
- `typescript` - TypeScript support

#### `next.config.ts`
**Next.js configuration** - Konfigurasi Next.js

**Key Settings:**
```typescript
{
  // Konfigurasi untuk remote images
  // Optimization settings
  // Environment variables
}
```

#### `tsconfig.json`
**TypeScript configuration** - Konfigurasi TypeScript

**Key Settings:**
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "paths": {
      "@/*": ["./*"]  // Path alias
    }
  }
}
```

#### `.env.local`
**Environment variables** - Variabel environment lokal

**Variables:**
```env
REPLICATE_API_TOKEN=your_token_here
```

**⚠️ PENTING:** File ini tidak di-commit ke git!

### 📚 Documentation Files

#### `README.md`
- Project overview
- Quick start guide
- Features list
- Technology stack
- Deployment instructions

#### `PANDUAN.md`
- Dokumentasi lengkap dalam Bahasa Indonesia
- Instalasi detail
- Konfigurasi
- Troubleshooting
- Customization guide

#### `CARA-PAKAI.md`
- Quick start guide
- Step-by-step instructions
- Tips dan tricks
- Troubleshooting cepat

#### `STRUKTUR-PROJECT.md`
- File ini
- Penjelasan struktur project
- Dokumentasi setiap file

## 🔄 File Flow

### Request Flow
```
User Input (page.tsx)
    ↓
POST /api/generate-video (route.ts)
    ↓
Replicate API
    ↓
Video URL Response
    ↓
Display Video (page.tsx)
```

### Build Flow
```
Source Files (*.tsx, *.ts)
    ↓
TypeScript Compilation
    ↓
Next.js Build
    ↓
Optimized Output (.next/)
    ↓
Production Ready
```

## 📦 Dependencies Breakdown

### Production Dependencies
```json
{
  "next": "^16.0.1",           // Framework
  "react": "^19.0.0",          // UI Library
  "react-dom": "^19.0.0",      // React DOM
  "replicate": "^0.x.x",       // AI API Client
  "axios": "^1.x.x"            // HTTP Client
}
```

### Development Dependencies
```json
{
  "typescript": "^5.x.x",              // TypeScript
  "@types/node": "^20.x.x",            // Node types
  "@types/react": "^19.x.x",           // React types
  "@types/react-dom": "^19.x.x",       // React DOM types
  "@tailwindcss/postcss": "^4.x.x",    // Tailwind PostCSS
  "tailwindcss": "^4.x.x",             // Tailwind CSS
  "eslint": "^9.x.x",                  // Linter
  "eslint-config-next": "^16.x.x"      // Next.js ESLint config
}
```

## 🎨 Styling Architecture

### Tailwind CSS
- Utility-first CSS framework
- Configured via `postcss.config.mjs`
- Custom theme in `globals.css`
- Responsive design utilities

### CSS Variables
```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}
```

### Dark Mode Support
```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

## 🔐 Security

### Environment Variables
- Stored in `.env.local`
- Not committed to git
- Accessed via `process.env`

### API Security
- API token validation
- Error handling
- Rate limiting (via Replicate)

## 🚀 Deployment Files

### Vercel (Recommended)
- Auto-detected Next.js project
- Environment variables via dashboard
- Automatic builds on git push

### Other Platforms
- `package.json` scripts for build
- `.env.local` for local development
- Environment variables via platform settings

## 📊 File Size Reference

```
app/page.tsx              ~6 KB    # Main UI component
app/api/.../route.ts      ~2 KB    # API endpoint
app/globals.css           ~1 KB    # Global styles
package.json              ~1 KB    # Dependencies
README.md                 ~5 KB    # Documentation
PANDUAN.md               ~10 KB    # Full guide
```

## 🔍 Finding Files

### By Purpose

**UI Components:**
- `app/page.tsx` - Main page
- `app/layout.tsx` - Layout wrapper

**API Endpoints:**
- `app/api/generate-video/route.ts` - Video generation

**Styling:**
- `app/globals.css` - Global styles
- `tailwind.config.*` - Tailwind config (if exists)

**Configuration:**
- `next.config.ts` - Next.js config
- `tsconfig.json` - TypeScript config
- `.env.local` - Environment variables

**Documentation:**
- `README.md` - Overview
- `PANDUAN.md` - Full guide
- `CARA-PAKAI.md` - Quick start

## 🛠️ Modifying Files

### To Change UI
Edit: `app/page.tsx`

### To Change API Logic
Edit: `app/api/generate-video/route.ts`

### To Change Styles
Edit: `app/globals.css` or Tailwind classes in components

### To Add New Page
Create: `app/new-page/page.tsx`

### To Add New API Endpoint
Create: `app/api/new-endpoint/route.ts`

## 📝 Notes

- **Don't edit:** `node_modules/`, `.next/`, `next-env.d.ts`
- **Don't commit:** `.env.local`, `node_modules/`, `.next/`
- **Always commit:** Source files, configuration, documentation

---

**Last Updated:** November 2, 2025

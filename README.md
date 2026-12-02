# KanjiMocha

Kuis bahasa Jepang dan ensiklopedia kanji serta bunpou untuk level JLPT N5, N4, dan N3.

## Fitur

- Kuis Kanji, Hiragana, Katakana, dan bunpou dengan tiga pilihan kecepatan.
- Ensiklopedia Kanji dengan pencarian, filter level, detail bacaan, dan audio browser.
- Ensiklopedia Bunpou dengan pencarian, filter kategori, contoh kalimat, dan audio browser.
- Dashboard untuk mengelola entri Kanji dan Bunpou.
- Tema terang dan gelap.

## Arah visual

KanjiMocha memakai arah playful RPG dengan ENERGY 2, RHYTHM 2, dan MOTION 1. Warna parchment dan cocoa mengikat nama produk dengan materi belajar, sementara lanskap pixel memberi suasana RPG tanpa animasi latar yang terus bergerak. Nunito dipakai untuk teks antarmuka yang ramah dibaca, sedangkan Noto Sans JP menangani teks Jepang.

## Menjalankan proyek

Gunakan Node.js dan pnpm. Siapkan `DATABASE_URL` sebelum menjalankan fitur yang terhubung ke database.

```bash
pnpm install
pnpm exec prisma db push
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000).

Untuk production:

```bash
pnpm build
pnpm start
```

## Stack

- Next.js 16 dengan App Router
- React 19 dan TypeScript
- Tailwind CSS v4
- Prisma dan PostgreSQL
- Web Speech API untuk audio browser

## Struktur utama

```text
app/
  api/                 API routes
  bunpou/              Ensiklopedia bunpou
  kanji/               Ensiklopedia kanji
  styles/              Token, komponen, tema, dan breakpoint
components/
  bunpou/              Komponen bunpou
  dashboard/           Pengelola data
  kanji/               Komponen kanji
  ui/                  Komponen antarmuka bersama
data/
  bunpou/              Data kuis bunpou
  bunpouDictionary/    Data ensiklopedia bunpou
  kanji/               Data kuis kanji
  kanjiDictionary/     Data ensiklopedia kanji
hooks/                 State dan interaksi
lib/                   Utilitas server dan validasi
prisma/                Skema database
```

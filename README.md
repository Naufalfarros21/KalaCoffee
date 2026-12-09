# Kala Coffee

Landing page satu halaman untuk **Kala Coffee**, kedai kopi specialty fiktif.
Tagline: *“Ngopi Pelan, Waktu Berhenti.”* — “Kala” berarti waktu: kopi untuk
melambat sejenak di tengah hari yang berjalan terlalu cepat.

> **Catatan:** Kala Coffee ini fiktif, dibuat hanya untuk iseng. Alamat,
> Instagram, dan WhatsApp yang tampil di halaman ini sengaja dummy
> (Jl. Contoh No. 00, Kota Fiktif; @kalacoffee.contoh; +62 800-0000-0000)
> dan bukan data asli. Foto-foto berasal dari Unsplash (foto stok gratis).

Demo: https://muse.ai/s/kala-coffee-qi6xw4x0i0cm0/5YOqdIuOUuFX7wU9maYhBdhzTnLu-0tOOrdBY70rTi4

## Fitur

- Hero “Ngopi Pelan, Waktu Berhenti.” dengan kartu “Seduhan Minggu Ini”
- Marquee berjalan (Single Origin, Manual Brew, Freshly Roasted, …)
- Section Tentang dengan kartu nilai: Biji Pilihan, Roast Sendiri, Diseduh Pelan
- Menu Andalan (6 item) dengan filter Semua / Panas / Dingin / Non-Kopi
- Cara menyeduh (3 langkah), galeri foto, testimoni
- Section Lokasi & Jam dengan panel “Peta Contoh” (lokasi fiktif)
- Tombol WhatsApp mengambang, navbar sticky dengan menu mobile
- Semua copy berbahasa Indonesia, harga dalam Rupiah

## Teknologi

- React 19 + Vite 6
- Tailwind CSS v4
- lucide-react (ikon)
- Google Fonts: Fraunces (display) + Manrope (body)

## Menjalankan lokal

Butuh Node.js 18+ dan npm.

```bash
npm install
npm run dev      # jalan di http://localhost:5173
```

Perintah lain:

```bash
npm run build    # hasil build ke folder dist/
npm run preview  # pratinjau hasil build
```

## Deploy

Hasil `npm run build` (folder `dist/`) adalah situs statis — bisa di-deploy
gratis, misalnya:

- **Vercel** (paket Hobby gratis) — import repo ini, framework terdeteksi otomatis
- **Netlify** — drag folder `dist/` ke Netlify Drop, atau hubungkan repo ini
- **GitHub Pages / Cloudflare Pages** — juga gratis

Domain sendiri (mis. kalacoffee.com) berbayar dan opsional.

## Struktur

```
index.html          # judul, meta, font
src/
  main.jsx          # entry point React
  App.jsx           # seluruh landing page
  index.css         # Tailwind + gaya kustom
vite.config.js      # konfigurasi Vite
```

## Lisensi

MIT — lihat `LICENSE`.

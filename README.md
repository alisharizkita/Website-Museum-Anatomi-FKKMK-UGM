# Museum Anatomi FKKMK UGM — Website

Website resmi Museum Anatomi Fakultas Kedokteran, Kesehatan Masyarakat, dan
Keperawatan (FKKMK), Universitas Gadjah Mada. Website ini menampilkan profil
museum, koleksi spesimen anatomi, virtual tour 360°, informasi kunjungan, dan
kontak.

Website ini adalah **static site** (tanpa backend/database) — seluruh konten
(teks, data koleksi, path gambar) disimpan langsung di dalam kode sumber
(`src/data/`), bukan lewat CMS/admin panel.

## Fitur

- Profil & sejarah museum
- Katalog koleksi spesimen anatomi beserta halaman detail per koleksi
- Virtual tour 360° (foto panorama) menggunakan Photo Sphere Viewer
- Informasi kunjungan dengan peta lokasi (Leaflet)
- Halaman kontak

## Tools & Teknologi

- **React 19** + **TypeScript** — UI
- **Vite** — build tool & dev server
- **React Router** — routing antar halaman
- **Tailwind CSS** — styling
- **@photo-sphere-viewer/core** — viewer foto 360°/panorama
- **Leaflet** + **react-leaflet** — peta lokasi museum
- **lucide-react** — ikon
- **ESLint** — linting

## Menjalankan Project di Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) versi 20 ke atas
- npm (sudah termasuk saat instal Node.js)

### Langkah-langkah

1. Clone repo ini:
   ```bash
   git clone https://github.com/alisharizkita/Website-Museum-Anatomi-FKKMK-UGM.git
   cd Website-Museum-Anatomi-FKKMK-UGM
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Jalankan development server:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` di browser.

### Perintah lain yang tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan development server dengan hot-reload |
| `npm run build` | Build production ke folder `dist/` |
| `npm run preview` | Menjalankan preview lokal dari hasil `npm run build` |
| `npm run lint` | Menjalankan ESLint untuk cek kualitas kode |

## Struktur Konten

Kalau ingin mengubah isi/konten website (bukan tampilan), file yang relevan:

- `src/data/collections.ts` — data koleksi museum
- `src/data/siteImages.ts` — path gambar tiap halaman
- `src/pages/` — isi teks tiap halaman
- `public/images/`, `public/panoramas/` — file gambar & foto 360°

Setelah mengubah konten, jalankan `npm run build` untuk menghasilkan versi
production terbaru di folder `dist/`, yang kemudian di-deploy ke server
hosting.

from fpdf import FPDF
from fpdf.enums import XPos, YPos

FONT_PATH = "/Users/alisharizkita/Library/Fonts/Montserrat-VariableFont_wght.ttf"
OUTPUT = "/Users/alisharizkita/museum-app/docs/penjelasan-proyek-museum-app.pdf"

NAVY_DARK = (20, 40, 64)
NAVY = (30, 58, 95)
WHITE = (255, 255, 255)
GRAY = (80, 80, 80)
LIGHT_GRAY = (240, 242, 244)
CODE_BLUE = (30, 50, 80)

class PDF(FPDF):
    def header(self):
        self.set_fill_color(*NAVY_DARK)
        self.rect(0, 0, 210, 14, "F")
        self.set_font("M", size=8)
        self.set_text_color(*WHITE)
        self.set_xy(10, 4)
        self.cell(0, 6, "Museum Anatomi FKKMK UGM  |  Dokumentasi Proyek Skripsi", align="L")
        self.set_text_color(0, 0, 0)
        self.ln(10)

    def footer(self):
        self.set_y(-12)
        self.set_font("M", size=8)
        self.set_text_color(130, 130, 130)
        self.cell(0, 6, f"Halaman {self.page_no()}", align="C")
        self.set_text_color(0, 0, 0)

    def section_title(self, title):
        self.set_fill_color(*NAVY_DARK)
        self.set_text_color(*WHITE)
        self.set_font("MB", size=12)
        self.ln(4)
        self.cell(0, 9, f"  {title}", fill=True, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.set_text_color(0, 0, 0)
        self.ln(2)

    def sub_title(self, title):
        self.set_font("MB", size=11)
        self.set_text_color(*NAVY)
        self.ln(2)
        self.cell(0, 7, title, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.set_text_color(0, 0, 0)

    def body_text(self, text, indent=0):
        self.set_font("M", size=10)
        self.set_text_color(*GRAY)
        if indent:
            self.set_x(self.l_margin + indent)
        self.multi_cell(0, 6, text, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.set_text_color(0, 0, 0)

    def bullet(self, label, desc="", indent=6):
        self.set_x(self.l_margin + indent)
        self.set_font("MB", size=10)
        self.set_text_color(*NAVY)
        self.cell(0, 6, f"*  {label}", new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        if desc:
            self.set_font("M", size=10)
            self.set_text_color(*GRAY)
            self.set_x(self.l_margin + indent + 6)
            self.multi_cell(0, 6, desc, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.set_text_color(0, 0, 0)
        self.ln(1)

    def table_header(self, col1, col2):
        self.set_fill_color(*NAVY)
        self.set_text_color(*WHITE)
        self.set_font("MB", size=10)
        col1_w = 62
        col2_w = self.epw - col1_w
        self.cell(col1_w, 8, f" {col1}", border=1, fill=True)
        self.cell(col2_w, 8, f" {col2}", border=1, fill=True, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.set_text_color(0, 0, 0)

    def table_row(self, col1, col2, alt=False):
        if alt:
            self.set_fill_color(246, 248, 250)
        else:
            self.set_fill_color(255, 255, 255)
        self.set_font("M", size=10)
        self.set_text_color(*GRAY)
        col1_w = 62
        col2_w = self.epw - col1_w
        x, y = self.get_x(), self.get_y()
        # measure height
        self.set_xy(x, y)
        self.multi_cell(col1_w, 6, f" {col1}", border=1, fill=True, new_x=XPos.RIGHT, new_y=YPos.TOP)
        self.set_xy(x + col1_w, y)
        self.multi_cell(col2_w, 6, f" {col2}", border=1, fill=True, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.set_text_color(0, 0, 0)

    def code_block(self, text):
        self.set_fill_color(*LIGHT_GRAY)
        self.set_font("Courier", size=8.5)
        self.set_text_color(*CODE_BLUE)
        self.ln(1)
        for line in text.strip().split("\n"):
            self.set_x(self.l_margin)
            self.cell(0, 5.2, line if line.strip() else " ", fill=True, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        self.ln(2)
        self.set_text_color(0, 0, 0)


pdf = PDF()
pdf.set_auto_page_break(auto=True, margin=18)
pdf.set_margins(15, 18, 15)
pdf.add_font("M",  fname=FONT_PATH)
pdf.add_font("MB", fname=FONT_PATH)

# ── COVER ──────────────────────────────────────────────────────────────────────
pdf.add_page()
pdf.set_fill_color(*NAVY_DARK)
pdf.rect(0, 0, 210, 297, "F")

pdf.set_y(75)
pdf.set_font("MB", size=22)
pdf.set_text_color(*WHITE)
pdf.cell(0, 13, "Dokumentasi Proyek Skripsi", align="C", new_x=XPos.LMARGIN, new_y=YPos.NEXT)
pdf.ln(3)
pdf.set_font("MB", size=15)
pdf.set_text_color(170, 198, 226)
pdf.cell(0, 10, "Museum Anatomi FKKMK UGM", align="C", new_x=XPos.LMARGIN, new_y=YPos.NEXT)
pdf.cell(0, 10, "Website Profil & Virtual Tour 360 derajat", align="C", new_x=XPos.LMARGIN, new_y=YPos.NEXT)

pdf.ln(18)
pdf.set_fill_color(30, 58, 95)
pdf.set_x(30)
pdf.cell(150, 0.5, "", fill=True, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
pdf.ln(10)

pdf.set_font("M", size=11)
pdf.set_text_color(150, 180, 210)
pdf.cell(0, 8, "Penjelasan Struktur, Isi, dan Alur Proyek", align="C", new_x=XPos.LMARGIN, new_y=YPos.NEXT)
pdf.ln(3)
pdf.set_font("M", size=10)
pdf.set_text_color(110, 145, 180)
pdf.cell(0, 7, "Disiapkan untuk Sidang Skripsi", align="C", new_x=XPos.LMARGIN, new_y=YPos.NEXT)

# stack info
pdf.set_y(230)
for line in ["React 19  +  TypeScript  +  Vite  +  Tailwind CSS", "Photo Sphere Viewer  +  React Leaflet  +  Lucide React"]:
    pdf.set_font("M", size=9)
    pdf.set_text_color(90, 125, 160)
    pdf.cell(0, 7, line, align="C", new_x=XPos.LMARGIN, new_y=YPos.NEXT)

# ── PAGE 1: GAMBARAN & STACK ───────────────────────────────────────────────────
pdf.add_page()

pdf.section_title("1. Gambaran Besar Proyek")
pdf.body_text(
    "Proyek ini adalah website resmi Museum Anatomi FKKMK UGM -- sebuah website profil museum "
    "yang bisa dikunjungi publik melalui browser. Fitur utamanya adalah Tur Virtual 360 derajat "
    "berupa foto panorama interaktif dari berbagai titik di dalam museum. Website ini dibuat "
    "sebagai proyek skripsi berbasis web modern menggunakan teknologi React."
)
pdf.ln(2)
pdf.body_text(
    "Website ini bersifat static (tidak ada backend/database). Semua data koleksi, teks, dan "
    "rute panorama disimpan langsung di dalam kode (hardcoded), sehingga bisa di-deploy ke "
    "hosting statis seperti Vercel atau Netlify tanpa perlu server khusus."
)

pdf.section_title("2. Stack Teknologi")

tech = [
    ("Teknologi", "Fungsi"),
    ("React 19", "Library UI -- semua halaman dibangun dengan komponen React"),
    ("TypeScript", "Superset JavaScript dengan type safety (pengecekan tipe data saat coding)"),
    ("Vite", "Build tool modern pengganti Webpack, lebih cepat untuk development dan build"),
    ("React Router v7", "Navigasi antar halaman tanpa reload (Single Page Application / SPA)"),
    ("Tailwind CSS", "Utility-first CSS -- styling dengan class langsung di HTML, tidak perlu tulis CSS manual"),
    ("Photo Sphere Viewer", "Render foto 360 derajat equirectangular menjadi tampilan bola interaktif"),
    ("React Leaflet + Leaflet", "Peta interaktif berbasis OpenStreetMap, dipakai di halaman Visit"),
    ("Lucide React", "Library ikon siap pakai (panah, zoom, menu, hamburger, dll.)"),
]

pdf.table_header(tech[0][0], tech[0][1])
for i, (a, b) in enumerate(tech[1:]):
    pdf.table_row(a, b, alt=(i % 2 == 0))

# ── PAGE 2: STRUKTUR FOLDER ────────────────────────────────────────────────────
pdf.add_page()
pdf.section_title("3. Struktur Folder Proyek")

pdf.code_block(
"""museum-app/
|-- public/
|   |-- panoramas/        <- 17 foto 360 derajat museum (01 s.d. 17)
|   |-- logo-ugm.png
|   +-- favicon.svg
|
|-- src/
|   |-- main.tsx          <- Entry point: mount React ke index.html
|   |-- App.tsx           <- Root component: hanya pasang RouterProvider
|   |-- routes.tsx        <- Daftar semua URL dan page-nya
|   |
|   |-- pages/            <- Satu file = satu halaman website
|   |   |-- HomePage.tsx
|   |   |-- AboutPage.tsx
|   |   |-- CollectionsPage.tsx
|   |   |-- CollectionDetailPage.tsx
|   |   |-- VisitPage.tsx
|   |   |-- VirtualTourPage.tsx
|   |   +-- ContactPage.tsx
|   |
|   |-- components/       <- Komponen yang dipakai ulang di banyak halaman
|   |   |-- Header.tsx        <- Navbar sticky di atas
|   |   |-- Footer.tsx
|   |   |-- Hero.tsx          <- Banner besar di homepage
|   |   |-- Highlights.tsx
|   |   |-- Collections.tsx
|   |   +-- EducationalPrograms.tsx
|   |
|   |-- data/             <- Data statis (bukan dari API/database)
|   |   |-- collections.ts    <- 7 koleksi anatomi + deskripsi
|   |   +-- siteImages.ts     <- Mapping nama ke path foto museum
|   |
|   +-- styles/
|       +-- globals.css       <- CSS variable warna, font, utility class
|
|-- docs/
|   +-- sitemap-website-museum-anatomi.svg
|
+-- dist/                 <- Hasil build siap deploy (digenerate oleh Vite)"""
)

pdf.ln(2)
pdf.body_text(
    "Catatan penting:\n"
    "- Folder public/ berisi file yang bisa diakses langsung dari browser "
    "(contoh: /panoramas/01-halaman-1.jpg).\n"
    "- Folder src/ adalah source code yang diproses Vite sebelum jadi website.\n"
    "- Folder dist/ adalah hasil akhir setelah npm run build dijalankan -- ini yang di-upload ke hosting."
)

# ── PAGE 3: PENJELASAN HALAMAN ─────────────────────────────────────────────────
pdf.add_page()
pdf.section_title("4. Penjelasan Tiap Halaman (7 Halaman)")

pages = [
    (
        "1.  HomePage  --  URL: /",
        "Landing page utama. Terdiri dari komponen-komponen yang disusun berurutan dari atas ke bawah: "
        "Hero (banner besar dengan foto museum), Highlights (highlight fitur/fakta museum), Collections "
        "(preview 7 koleksi anatomi), EducationalPrograms (info program edukasi), dan section CTA "
        "(Call-to-Action) dengan tombol menuju halaman Visit dan Contact."
    ),
    (
        "2.  AboutPage  --  URL: /about",
        "Halaman profil museum. Berisi sejarah museum (diresmikan 28 Oktober 2024 oleh Rektor UGM "
        "Prof. dr. Ova Emilia bersama Dekan FKKMK Prof. dr. Yodi Mahendradhata), misi edukasi, dan "
        "tiga kategori target pengunjung: mahasiswa kedokteran, peneliti & tenaga pengajar, serta masyarakat umum."
    ),
    (
        "3.  CollectionsPage  --  URL: /collections",
        "Daftar 7 koleksi anatomi dengan dua fitur interaktif: (1) Filter by category -- tombol tab "
        "untuk menyaring berdasarkan kategori anatomi, dan (2) Search bar -- filter real-time berdasarkan "
        "nama atau deskripsi koleksi. Setiap kartu koleksi bisa diklik menuju halaman detail."
    ),
    (
        "4.  CollectionDetailPage  --  URL: /collections/:id",
        "Halaman detail tiap koleksi. Membaca parameter URL (:id) menggunakan hook useParams() dari "
        "React Router, lalu mencari data dari objek collectionData yang hardcoded di dalam file. "
        "Menampilkan: gambaran umum, bagian yang ditampilkan, peran di tubuh, nilai edukasi, dan "
        "topik terkait. Jika id tidak ditemukan, tampilkan pesan 'Koleksi tidak ditemukan'."
    ),
    (
        "5.  VisitPage  --  URL: /visit",
        "Halaman info kunjungan. Berisi jam operasional (Senin-Jumat 08.00-15.00 WIB), peta interaktif "
        "menggunakan library Leaflet dengan titik koordinat museum: [-7.7678278, 110.3759074] -- klik "
        "peta otomatis membuka Google Maps di tab baru. Juga ada panduan cara berkunjung (individu / "
        "rombongan / akses penelitian) dan daftar larangan pengunjung."
    ),
    (
        "6.  VirtualTourPage  --  URL: /virtual-tour",
        "Fitur paling teknis di proyek ini. Menggunakan library Photo Sphere Viewer untuk render foto "
        "equirectangular 360 derajat. Ada 17 titik panorama berurutan dari halaman depan hingga dalam "
        "museum. Kontrol yang tersedia: tombol Next/Back untuk pindah antar titik, Zoom In/Out, "
        "Fullscreen (layar penuh), dan tombol Help (panduan penggunaan). Transisi antar panorama "
        "menggunakan efek fade selama 800ms."
    ),
    (
        "7.  ContactPage  --  URL: /contact",
        "Halaman kontak museum. Berisi alamat lengkap, nomor telepon, email, dan WhatsApp. "
        "Tidak menggunakan form online -- semua komunikasi diarahkan langsung ke "
        "email/telp/WA agar lebih praktis dan terarah."
    ),
]

for title, desc in pages:
    pdf.sub_title(title)
    pdf.body_text(desc)
    pdf.ln(1)

# ── PAGE 4: ALUR KERJA & DATA ──────────────────────────────────────────────────
pdf.add_page()
pdf.section_title("5. Alur Cara Kerja Aplikasi")

pdf.body_text("Berikut alur dari saat pengguna membuka browser hingga halaman berhasil tampil:")
pdf.ln(2)
pdf.code_block(
"""Browser buka URL (misal: https://museum-anatomi.com/virtual-tour)
         |
         v
index.html dimuat oleh browser
         |
         v
main.tsx dieksekusi:
  createRoot(document.getElementById('root')).render(<App />)
  (CSS Leaflet juga di-import di sini)
         |
         v
App.tsx dirender:
  return <RouterProvider router={router} />
         |
         v
routes.tsx: cocokkan URL "/virtual-tour" --> VirtualTourPage
         |
         v
VirtualTourPage dirender:
  <Header />   (sticky navbar, deteksi halaman aktif via useLocation())
  + konten Virtual Tour
  + <Footer />"""
)

pdf.ln(2)
pdf.section_title("6. Alur Data (Data Flow) -- Tidak Ada Backend")

pdf.body_text(
    "Proyek ini tidak memiliki backend atau database. Semua data bersifat statis dan "
    "hardcoded langsung di dalam kode TypeScript:"
)
pdf.ln(2)

sources = [
    ("src/data/collections.ts",
     "Data 7 koleksi anatomi: nama, kategori, deskripsi, link gambar. "
     "Dipakai oleh CollectionsPage untuk ditampilkan sebagai kartu, "
     "dan menjadi dasar filter kategori & search."),
    ("src/data/siteImages.ts",
     "Mapping nama section ke path foto museum. Contoh: siteImages.about.header -> "
     "'/images/museum/IMG_5580.jpg'. Dipakai oleh semua halaman untuk foto background header."),
    ("CollectionDetailPage.tsx",
     "Data detail tiap koleksi (gambaran umum, bagian yang ditampilkan, fungsi, nilai edukasi) "
     "ada langsung di dalam file ini sebagai objek collectionData."),
    ("VirtualTourPage.tsx",
     "Array TOUR_SCENES berisi 17 titik panorama (judul + path file JPG) "
     "ada langsung di dalam file ini."),
]

for label, desc in sources:
    pdf.bullet(label, desc)

pdf.ln(2)
pdf.section_title("7. Cara Menjalankan Proyek (npm commands)")
pdf.code_block(
"""# Install semua dependencies (library)
npm install

# Jalankan development server -- buka http://localhost:5173 di browser
npm run dev

# Build untuk production -- hasilnya ada di folder dist/
npm run build

# Preview hasil build sebelum upload ke hosting
npm run preview"""
)

# ── PAGE 5: POIN SIDANG ────────────────────────────────────────────────────────
pdf.add_page()
pdf.section_title("8. Poin Penting untuk Sidang Skripsi")

poin = [
    (
        "SPA (Single Page Application)",
        "React Router menangani navigasi di browser TANPA reload halaman penuh. Saat pengguna "
        "klik link, URL di browser berubah tapi server tetap hanya serve satu index.html. "
        "JavaScript yang mengganti konten halaman di sisi klien (client-side routing)."
    ),
    (
        "Fitur Unggulan: Virtual Tour 360 derajat",
        "Menggunakan foto equirectangular -- foto 360 derajat yang di-unwrap (dibentangkan) "
        "menjadi persegi panjang. Library Photo Sphere Viewer kemudian me-render ulang gambar "
        "itu menjadi tampilan bola interaktif yang bisa diputar ke segala arah. "
        "Ada 17 titik yang bisa dinagivasi berurutan menggunakan tombol Next/Back."
    ),
    (
        "Responsive Design",
        "Semua halaman menggunakan Tailwind CSS dengan breakpoint: sm: (>=640px), md: (>=768px), "
        "lg: (>=1024px). Tampilan otomatis menyesuaikan di HP maupun desktop. Header punya "
        "hamburger menu (ikon tiga garis) yang muncul khusus untuk tampilan mobile."
    ),
    (
        "CSS Custom Properties (Variable Warna Brand)",
        "Warna brand didefinisikan di globals.css sebagai CSS variable: "
        "--color-primary: #1e3a5f (navy), --color-primary-dark: #142840, dll. "
        "Dipakai konsisten di seluruh proyek via style={{ color: 'var(--color-primary)' }}."
    ),
    (
        "TypeScript untuk Type Safety",
        "Setiap struktur data punya tipe yang terdefinisi. Contoh: CollectionItem di "
        "collections.ts mendefinisikan bahwa setiap koleksi harus punya id, name, category, "
        "description, image, dan specimenCount. Ini mencegah bug karena salah akses property "
        "dan mempermudah debugging."
    ),
    (
        "Komponen Reusable (Dapat Dipakai Ulang)",
        "Header dan Footer dibuat sekali sebagai komponen terpisah dan dipakai ulang di "
        "semua 7 halaman. Jika ada perubahan navbar (misal: tambah menu baru), cukup edit "
        "satu file Header.tsx dan otomatis berubah di semua halaman."
    ),
    (
        "Tidak Ada Backend / Database",
        "Website ini sepenuhnya static. Tidak ada API call ke server, tidak ada database "
        "SQL/NoSQL. Kelebihan: mempermudah deployment -- bisa di-host di mana saja seperti "
        "Vercel, Netlify, atau GitHub Pages tanpa biaya server."
    ),
    (
        "Peta Interaktif dengan Leaflet + OpenStreetMap",
        "Halaman Visit menggunakan peta gratis berbasis OpenStreetMap via library Leaflet. "
        "Marker dipasang di koordinat [-7.7678278, 110.3759074] (lokasi Museum Anatomi UGM). "
        "Klik peta membuka Google Maps di tab baru via window.open()."
    ),
]

for title, desc in poin:
    pdf.sub_title(f"[*]  {title}")
    pdf.body_text(desc)
    pdf.ln(1)

# ── PAGE 6: TABEL RINGKASAN ────────────────────────────────────────────────────
pdf.add_page()
pdf.section_title("9. Ringkasan Halaman & URL")

pdf.table_header("URL", "Halaman / Deskripsi Singkat")
rows = [
    ("/", "HomePage -- Landing page utama museum"),
    ("/about", "AboutPage -- Profil dan sejarah museum"),
    ("/collections", "CollectionsPage -- Daftar 7 koleksi anatomi (bisa filter & search)"),
    ("/collections/:id", "CollectionDetailPage -- Detail satu koleksi (misal: /collections/cardiovascular)"),
    ("/visit", "VisitPage -- Jam buka, peta interaktif, cara berkunjung, panduan pengunjung"),
    ("/virtual-tour", "VirtualTourPage -- Tur Virtual 360 derajat dengan 17 titik panorama"),
    ("/contact", "ContactPage -- Alamat, telepon, email, WhatsApp museum"),
    ("/education", "Redirect otomatis ke /virtual-tour"),
]
for i, (a, b) in enumerate(rows):
    pdf.table_row(a, b, alt=(i % 2 == 0))

pdf.ln(6)
pdf.section_title("10. Tujuh Koleksi Anatomi")

pdf.table_header("ID / URL", "Nama & Keterangan Singkat")
colls = [
    ("/collections/musculoskeletas", "Koleksi Musculoskeletas -- Tulang dan otot tubuh manusia"),
    ("/collections/embryologi",      "Koleksi Embryologi -- Tahap awal perkembangan manusia"),
    ("/collections/gastrointestinal","Koleksi Gastrointestinal -- Organ pencernaan"),
    ("/collections/cardiovascular",  "Koleksi Cardiovascular -- Jantung dan pembuluh darah"),
    ("/collections/respiratory",     "Koleksi Respiratory -- Sistem pernapasan dan paru-paru"),
    ("/collections/genitourinary",   "Koleksi Genitourinary -- Organ kemih dan reproduksi"),
    ("/collections/neurosensory",    "Koleksi Neurosensory -- Otak, saraf, dan organ indera"),
]
for i, (a, b) in enumerate(colls):
    pdf.table_row(a, b, alt=(i % 2 == 0))

pdf.ln(6)
pdf.section_title("11. Tujuh Belas Titik Panorama Virtual Tour")

panoramas = [
    "01 -- Halaman Depan 1",
    "02 -- Halaman Depan 2",
    "03 -- Halaman Depan 3",
    "04 -- Pintu Lobby",
    "05 -- Lobby",
    "06 -- Meja Resepsionis",
    "07 -- Koridor 1",
    "08 -- Pertigaan",
    "09 -- Koridor 2",
    "10 -- Pintu Museum",
    "11 -- Masuk Museum",
    "12 -- Masuk 1",
    "13 -- Masuk 2",
    "14 -- Tengah Museum",
    "15 -- Keluar 1",
    "16 -- Keluar 2",
    "17 -- Titik Akhir",
]

pdf.set_font("M", size=10)
pdf.set_text_color(*GRAY)
col_w = pdf.epw / 2 - 3
start_y = pdf.get_y()
start_x = pdf.l_margin
mid_x = pdf.l_margin + col_w + 6
cut = 9

for i, name in enumerate(panoramas):
    if i < cut:
        pdf.set_xy(start_x, start_y + i * 7)
    else:
        pdf.set_xy(mid_x, start_y + (i - cut) * 7)
    pdf.set_text_color(*NAVY)
    pdf.cell(4, 6, "*")
    pdf.set_text_color(*GRAY)
    pdf.cell(col_w - 4, 6, name)

pdf.set_y(start_y + cut * 7 + 4)
pdf.set_text_color(0, 0, 0)

pdf.output(OUTPUT)
print(f"\nPDF berhasil dibuat di:\n{OUTPUT}")

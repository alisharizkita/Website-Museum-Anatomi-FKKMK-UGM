import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Clock, MapPin, Info, Users, Camera, BookOpen } from 'lucide-react';
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { siteImages } from '../data/siteImages';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const MUSEUM_COORDINATES: [number, number] = [-7.7678278, 110.3759074];
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=-7.7678278,110.3759074';

const museumMarkerIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function OpenGoogleMapsOnMapClick() {
  useMapEvents({
    click: () => {
      window.open(GOOGLE_MAPS_URL, '_blank', 'noopener,noreferrer');
    },
  });

  return null;
}

export default function VisitPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header */}
        <section
          className="py-16 sm:py-20 page-intro"
          style={{
            backgroundImage:
              `linear-gradient(rgba(20, 40, 64, 0.72), rgba(30, 58, 95, 0.68)), url('${siteImages.visit.header}')`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 page-intro-title">
              Plan Your Visit
            </h1>
            <p className="text-lg max-w-3xl page-intro-subtitle">
              Essential information for visiting Museum Anatomi FKKMK UGM
            </p>
          </div>
        </section>

        {/* Main Info Grid */}
        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Opening Hours */}
              <div className="bg-neutral-50 p-8 rounded-lg border border-neutral-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock size={24} className="text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold text-neutral-900">
                    Jam Operasional
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                    <span className="text-neutral-700 font-medium">Senin-Jumat</span>
                    <span className="text-neutral-900 font-semibold">08.00-15.00 WIB</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                    <span className="text-neutral-700 font-medium">Sabtu</span>
                    <span className="text-neutral-600">Tutup</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-neutral-200">
                    <span className="text-neutral-700 font-medium">Minggu</span>
                    <span className="text-neutral-600">Tutup</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-neutral-700 font-medium">Libur Nasional</span>
                    <span className="text-neutral-600">Tutup</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-md">
                  <p className="text-sm text-amber-900">
                    <strong>Note:</strong> Kedatangan terakhir pukul 14:30 WIB. Mohon sesuaikan rencana kunjungan Anda.
                  </p>
                </div>
                <div className="mt-4 grid sm:grid-cols-2 gap-3">
                  <div className="bg-white border border-neutral-200 rounded-md p-3">
                    <p className="text-xs text-neutral-500 mb-1">Estimasi Durasi Kunjungan</p>
                    <p className="text-sm text-neutral-800 font-medium">45 - 60 menit</p>
                    <p className="text-xs text-neutral-600">Untuk kunjungan reguler per sesi</p>
                  </div>
                  <div className="bg-white border border-neutral-200 rounded-md p-3">
                    <p className="text-xs text-neutral-500 mb-1">Rekomendasi Waktu Kedatangan</p>
                    <p className="text-sm text-neutral-800 font-medium">08.00 - 10.00 WIB</p>
                    <p className="text-xs text-neutral-600">Untuk menghindari antrean di jam sibuk </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-neutral-50 p-8 rounded-lg border border-neutral-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold text-neutral-900">
                    Lokasi
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-2">Alamat</h3>
                    <p className="text-neutral-700 leading-relaxed">
                      Museum Anatomi, Gedung T.Jacob<br />
                      Fakultas Kedokteran Kesehatan Masyarakat dan Keperawatan<br />
                      Universitas Gadjah Mada<br />
                      Jl. Farmako, Sekip Utara<br />
                      Yogyakarta 55281, Indonesia
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900 mb-2">Catatan Lokasi</h3>
                    <p className="text-neutral-700 text-sm leading-relaxed">
                      Lokasi museum berada di area akademik FKKMK UGM dengan akses paling mudah melalui gerbang Sekip Utara.
                      Petugas keamanan kampus siap membantu arahan lokasi saat jam operasional.
                    </p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                    <h3 className="text-sm font-semibold text-blue-900 mb-2">Cara Menuju Museum</h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Dapat diakses dengan kendaraan pribadi atau layanan antar seperti ojek online</li>
                      <li>• Parkir tersedia di area parkir fakultas FKKMK UGM (gunakan area parkir resmi kampus)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-neutral-50 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
              Peta Lokasi Museum
            </h2>
            <div className="h-96 rounded-lg overflow-hidden border border-neutral-200 cursor-pointer">
              <MapContainer
                center={MUSEUM_COORDINATES}
                zoom={17}
                scrollWheelZoom={false}
                className="h-full w-full"
              >
                <OpenGoogleMapsOnMapClick />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={MUSEUM_COORDINATES} icon={museumMarkerIcon}>
                  <Popup>
                    <strong>Museum Anatomi FKKMK UGM</strong>
                    <br />
                    Jl. Farmako, Sekip Utara, Yogyakarta
                    <br />
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium"
                    >
                      Open in Google Maps
                    </a>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
            <p className="text-sm text-neutral-600 mt-4">
              Klik area peta untuk membuka lokasi Museum Anatomi FKKMK UGM di Google Maps.
            </p>
          </div>
        </section>

        {/* How to Visit */}
        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-8">
              Cara Berkunjung
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg border" style={{ backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary-light)' }}>
                <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center mb-4">
                  <Users size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Pengunjung Individu
                </h3>
                <p className="text-sm text-slate-200 mb-4 leading-relaxed">
                  Kunjungan langsung tanpa reservasi dipersilakan selama jam operasional. Silakan daftar di meja depan saat tiba. Masuk gratis untuk mahasiswa dan staf UGM dengan kartu identitas yang masih berlaku.
                </p>
                <p className="text-sm font-medium text-white">
                  Tidak perlu janji temu
                </p>
              </div>

              <div className="p-6 rounded-lg border" style={{ backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary-light)' }}>
                <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Kunjungan Rombongan
                </h3>
                <p className="text-sm text-slate-200 mb-4 leading-relaxed">
                  Rombongan edukasi, kelas mahasiswa, atau tim studi wajib melakukan pemesanan terlebih dahulu. Tur dengan pendamping tersedia untuk rombongan minimal 10 orang.
                </p>
                <p className="text-sm font-medium text-white">
                  Wajib reservasi sebelumnya
                </p>
              </div>

              <div className="p-6 rounded-lg border" style={{ backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary-light)' }}>
                <div className="w-12 h-12 bg-white/15 rounded-lg flex items-center justify-center mb-4">
                  <Info size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Akses Penelitian
                </h3>
                <p className="text-sm text-slate-200 mb-4 leading-relaxed">
                  Peneliti dan mahasiswa pascasarjana yang membutuhkan akses spesimen secara lebih mendalam perlu mengajukan permohonan resmi beserta tujuan penelitian dan persetujuan pembimbing.
                </p>
                <p className="text-sm font-medium text-white">
                  Perlu persetujuan terlebih dahulu
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button className="bg-primary text-white px-8 py-3.5 rounded-md hover:bg-primary-light transition-colors font-medium">
                Jadwalkan Kunjungan
              </button>
            </div>
          </div>
        </section>

        {/* Visitor Guidelines */}
        <section className="bg-neutral-50 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-8">
                Panduan Pengunjung
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white p-8 rounded-lg border border-neutral-200">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                    Yang Dianjurkan
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-700 text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Bersikap Sopan dan Menghargai</h4>
                        <p className="text-sm text-neutral-600">
                          Jaga suasana tetap tenang dan hormati seluruh koleksi yang dipamerkan.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-700 text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Ikuti Arahan Petugas</h4>
                        <p className="text-sm text-neutral-600">
                          Jika membutuhkan bantuan saat berkunjung, silakan bertanya kepada petugas museum.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-700 text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Simpan Tas Berukuran Besar</h4>
                        <p className="text-sm text-neutral-600">
                          Gunakan area penitipan untuk ransel besar atau barang bawaan yang berukuran besar.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-700 text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Jaga Jarak Aman dari Display</h4>
                        <p className="text-sm text-neutral-600">
                          Berdirilah pada jarak yang aman dari vitrin dan area pamer untuk menjaga koleksi tetap terlindungi.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-green-700 text-sm">✓</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Gunakan Suara Pelan</h4>
                        <p className="text-sm text-neutral-600">
                          Berbicaralah dengan volume yang wajar agar pengunjung lain tetap nyaman belajar dan mengamati koleksi.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-lg border border-neutral-200">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                    Yang Tidak Boleh
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-red-700 text-sm">✕</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Jangan Menyentuh Spesimen</h4>
                        <p className="text-sm text-neutral-600">
                          Spesimen dan vitrin hanya untuk diamati, kecuali ada pendampingan resmi dari petugas.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                        <Camera size={14} className="text-red-700" />
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Jangan Gunakan Flash</h4>
                        <p className="text-sm text-neutral-600">
                          Fotografi dengan flash dan pengambilan gambar untuk tujuan komersial tidak diperbolehkan tanpa izin.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-red-700 text-sm">✕</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Jangan Membawa Makanan atau Minuman</h4>
                        <p className="text-sm text-neutral-600">
                          Makanan dan minuman tidak diperbolehkan di dalam area pameran.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-red-700 text-sm">✕</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Jangan Berlari atau Bercanda Berlebihan</h4>
                        <p className="text-sm text-neutral-600">
                          Hindari berlari, dorong-dorongan, atau perilaku yang dapat mengganggu keamanan dan kenyamanan pengunjung lain.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mt-1">
                        <span className="text-red-700 text-sm">✕</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-neutral-900 mb-1">Jangan Memindahkan Properti Pameran</h4>
                        <p className="text-sm text-neutral-600">
                          Jangan memindahkan kursi, rambu, atau perlengkapan pameran tanpa arahan petugas museum.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">
                  Ada Pertanyaan atau Kebutuhan Khusus?
                </h3>
                <p className="text-sm text-blue-800 mb-4">
                  Jika Anda memiliki kebutuhan aksesibilitas, membutuhkan pendampingan khusus, atau memiliki pertanyaan sebelum berkunjung, silakan hubungi kami terlebih dahulu.
                </p>
                <a href="/contact" className="text-primary hover:text-primary-light font-medium text-sm">
                  Hubungi Staf Museum →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

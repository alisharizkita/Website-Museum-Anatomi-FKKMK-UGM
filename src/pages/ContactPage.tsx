import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { siteImages } from '../data/siteImages';

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header */}
        <section
          className="py-16 sm:py-20 page-intro"
          style={{
            backgroundImage:
              `linear-gradient(rgba(20, 40, 64, 0.72), rgba(30, 58, 95, 0.68)), url('${siteImages.contact.header}')`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 page-intro-title">
              Hubungi Kami
            </h1>
            <p className="text-lg max-w-3xl page-intro-subtitle">
              Silakan hubungi Museum Anatomi FKKMK UGM untuk pertanyaan umum, rencana kunjungan, atau kolaborasi.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
                  Informasi Kontak
                </h2>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <MapPin size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-neutral-900 mb-2">Alamat</h3>
                        <p className="text-sm text-neutral-700 leading-relaxed">
                          Museum Anatomi<br />
                          Fakultas Kedokteran, Kesehatan Masyarakat,<br />
                          dan Keperawatan (FKKMK)<br />
                          Universitas Gadjah Mada<br />
                          Jl. Farmako, Sekip Utara<br />
                          Yogyakarta 55281<br />
                          Indonesia
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Phone size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-neutral-900 mb-2">Telepon</h3>
                        <a href="tel:+62274588688" className="text-sm text-neutral-700 hover:text-primary">
                          +62 274 588 688
                        </a>
                        <p className="text-xs text-neutral-500 mt-1">
                          Buka Senin-Jumat pukul 08.00-15.00 WIB. Sabtu dan Minggu tutup. Hari Libur Nasional tutup.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Mail size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-neutral-900 mb-2">Email</h3>
                        <a href="mailto:museum@ugm.ac.id" className="text-sm text-neutral-700 hover:text-primary mb-2 inline-block">
                          museum@ugm.ac.id
                        </a>
                        <p className="text-xs text-neutral-500">
                          Biasanya kami merespons dalam 1-2 hari kerja.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Institutional Affiliation */}
                <div className="mt-10 p-6 bg-neutral-50 rounded-lg border border-neutral-200">
                  <h3 className="font-semibold text-neutral-900 mb-3">
                    Afiliasi Institusi
                  </h3>
                  <p className="text-sm text-neutral-700 leading-relaxed mb-3">
                    Museum Anatomi merupakan bagian dari FKKMK Universitas Gadjah Mada, salah satu perguruan tinggi riset terkemuka di Indonesia.
                  </p>
                  <div className="pt-3 border-t border-neutral-200">
                    <p className="text-xs font-medium text-neutral-600 mb-1">
                      Situs Fakultas
                    </p>
                    <a
                      href="https://fk.ugm.ac.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:text-primary-light"
                    >
                      fk.ugm.ac.id
                    </a>
                  </div>
                  <div className="pt-3 border-t border-neutral-200 mt-3">
                    <p className="text-xs font-medium text-neutral-600 mb-1">
                      Situs Universitas
                    </p>
                    <a
                      href="https://ugm.ac.id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:text-primary-light"
                    >
                      ugm.ac.id
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Methods */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
                  Pilih Cara Menghubungi Kami
                </h2>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <a
                    href="mailto:museum@ugm.ac.id?subject=Pertanyaan%20Museum%20Anatomi"
                    className="bg-white p-6 rounded-lg border border-neutral-200 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-neutral-900 mb-2">Email Resmi</h3>
                    <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                      Cocok untuk pertanyaan umum, administrasi kunjungan, dan kebutuhan dokumen resmi.
                    </p>
                    <span className="text-primary font-medium text-sm">Kirim Email →</span>
                  </a>

                  <a
                    href="tel:+62274588688"
                    className="bg-white p-6 rounded-lg border border-neutral-200 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-neutral-900 mb-2">Telepon Langsung</h3>
                    <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                      Untuk kebutuhan cepat terkait jam layanan, lokasi, dan konfirmasi kedatangan.
                    </p>
                    <span className="text-primary font-medium text-sm">Hubungi Sekarang →</span>
                  </a>

                  <a
                    href="https://wa.me/62274588688"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-6 rounded-lg border border-neutral-200 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-neutral-900 mb-2">WhatsApp Layanan</h3>
                    <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                      Praktis untuk menanyakan informasi singkat sebelum Anda datang ke museum.
                    </p>
                    <span className="text-primary font-medium text-sm">Buka WhatsApp →</span>
                  </a>

                  <div className="bg-white p-6 rounded-lg border border-neutral-200">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageCircle size={18} className="text-primary" />
                      <h3 className="font-semibold text-neutral-900">Jam Respons</h3>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      Tim kami aktif merespons pada hari kerja. Pesan yang masuk di luar jam layanan akan ditindaklanjuti pada hari operasional berikutnya.
                    </p>
                  </div>
                </div>

                <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200 mb-4">
                  <h3 className="font-semibold text-neutral-900 mb-3">Format Pesan yang Disarankan</h3>
                  <div className="space-y-2 text-sm text-neutral-700">
                    <p>1. Nama lengkap dan asal instansi/sekolah (jika ada).</p>
                    <p>2. Keperluan utama: kunjungan, edukasi, atau kolaborasi.</p>
                    <p>3. Rencana tanggal kunjungan dan jumlah peserta (untuk rombongan).</p>
                    <p>4. Kontak yang bisa dihubungi kembali.</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800 leading-relaxed">
                    Halaman ini tidak menggunakan formulir online. Untuk saat ini, seluruh komunikasi dilakukan melalui email, telepon, atau WhatsApp agar respons lebih terarah.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="bg-neutral-50 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg border border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-3">
                  Tur Virtual
                </h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  Jelajahi museum dari jarak jauh melalui tur virtual 360° yang menampilkan titik-titik utama museum.
                </p>
                <a href="/virtual-tour" className="text-primary hover:text-primary-light font-medium text-sm">
                  Mulai Tur Virtual →
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg border border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-3">
                  Informasi Kunjungan
                </h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  Lihat jam operasional, panduan kunjungan, serta aturan selama berada di area museum.
                </p>
                <a href="/visit" className="text-primary hover:text-primary-light font-medium text-sm">
                  Lihat Info Kunjungan →
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg border border-neutral-200">
                <h3 className="font-semibold text-neutral-900 mb-3">
                  Kolaborasi Penelitian
                </h3>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  Untuk pengajuan akses penelitian atau kolaborasi akademik, silakan kirim ringkasan kebutuhan Anda melalui email resmi museum.
                </p>
                <a
                  href="mailto:museum@ugm.ac.id?subject=Pengajuan%20Kolaborasi%20Penelitian"
                  className="text-primary hover:text-primary-light font-medium text-sm"
                >
                  Kirim Pengajuan via Email →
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

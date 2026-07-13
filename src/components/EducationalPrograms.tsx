import { GraduationCap, Users, FileText, Calendar } from 'lucide-react';
import { Link } from 'react-router';

const educationalPrograms = [
  {
    icon: GraduationCap,
    title: 'Tur Terpandu',
    description: 'Tur edukatif untuk mahasiswa kedokteran dan kelompok akademik, dipandu oleh fasilitator berpengalaman yang siap menjawab setiap pertanyaan.'
  },
  {
    icon: Users,
    title: 'Akses Riset',
    description: 'Akses spesimen bagi peneliti dan mahasiswa pascasarjana yang memenuhi kualifikasi, untuk mendukung penelitian ilmiah yang terstandarisasi.'
  },
  {
    icon: FileText,
    title: 'Sumber Belajar',
    description: 'Katalog lengkap, panduan studi, dan materi pembelajaran yang disusun untuk memperdalam pemahaman anatomis secara mandiri maupun terstruktur.'
  },
  {
    icon: Calendar,
    title: 'Program Khusus',
    description: 'Workshop, seminar, dan kegiatan edukatif yang diselenggarakan sepanjang tahun akademik — ruang belajar yang dinamis di luar kelas.'
  }
];

export function EducationalPrograms() {
  return (
    <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold mb-4" style={{ color: 'var(--color-primary-dark)' }}>
              Lebih dari Sekadar Museum
            </h3>
            <p className="text-base text-neutral-600 mb-8 leading-relaxed">
              Kami percaya bahwa pemahaman mendalam tentang anatomi adalah fondasi dari praktik medis yang baik. Museum ini menghadirkan berbagai program dan sumber belajar yang dirancang khusus untuk mahasiswa, tenaga pengajar, dan peneliti — memberikan pengalaman belajar yang langsung, kontekstual, dan bermakna.
            </p>

            <div className="space-y-6">
              {educationalPrograms.map((program, index) => {
                const Icon = program.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg-accent)' }}>
                      <Icon size={20} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-neutral-900 mb-1">
                        {program.title}
                      </h4>
                      <p className="text-sm text-neutral-600">
                        {program.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Info Box */}
          <div className="rounded-lg border p-8 lg:p-10 section-navy section-navy-border">
            <h4 className="text-xl font-semibold section-navy-title mb-6">
              Informasi Kunjungan
            </h4>
            
            <div className="space-y-6">
              <div>
                <div className="text-sm font-medium text-white mb-1">
                  Lokasi
                </div>
                <div className="text-sm section-navy-text">
                  Fakultas Kedokteran Kesehatan Masyarakat dan Keperawatan<br />
                  Universitas Gadjah Mada<br />
                  Yogyakarta, Indonesia
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-white mb-1">
                  Jam Operasional
                </div>
                <div className="text-sm section-navy-text">
                  Buka Senin-Jumat pukul 08.00-15.00 WIB<br />
                  Sabtu dan Minggu: Tutup<br />
                  Hari Libur Nasional: Tutup
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-white mb-1">
                  Admisi
                </div>
                <div className="text-sm section-navy-text">
                  Gratis untuk mahasiswa, tenaga kependidikan, dan staff UGM<br />
                  Kunjungan kelompok harap melakukan reservasi sebelumnya
                </div>
              </div>

              <div className="pt-4 border-t border-white/20">
                <Link to="/visit" className="w-full px-6 py-3 rounded-md transition-colors font-medium block text-center bg-white hover:bg-slate-100" style={{ color: 'var(--color-primary-dark)' }}>
                  Jadwalkan Kunjungan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

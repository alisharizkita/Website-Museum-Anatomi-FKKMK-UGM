import { Book, Users, Award, Clock } from 'lucide-react';

const highlights = [
  {
    icon: Book,
    number: '50+',
    label: 'Spesimen Anatomi',
    description: 'Koleksi Komprehensif untuk Pembelajaran'
  },
  {
    icon: Users,
    number: '300+',
    label: 'Pengunjung',
    description: 'Pelajar, Edukator, dan Peneliti'
  },
  {
    icon: Award,
    number: '37+',
    label: 'Tahun telah unggul',
    description: 'Hadir untuk Pendidikan Kedokteran'
  },
  {
    icon: Clock,
    number: 'Senin-Jumat',
    label: '',
    description: '08.00-15.00 WIB\nSabtu-Minggu tutup\nLibur nasional tutup'
  }
];

export function Highlights() {
  return (
    <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-4" style={{ color: 'var(--color-primary-dark)' }}>
            Fasilitas Edukasi Terdepan di Bidang Anatomi
          </h3>
          <p className="text-base text-neutral-600">
            Museum Anatomi FKKMK UGM hadir sebagai fasilitas edukasi yang menjadi tulang punggung pembelajaran ilmu anatomi. Di sini, mahasiswa, peneliti, dan masyarakat umum dapat belajar langsung melalui pengalaman yang autentik — bukan sekadar membaca, tetapi benar-benar memahami.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-lg border transition-colors"
                style={{ 
                  backgroundColor: 'var(--color-primary)',
                  borderColor: 'var(--color-primary-light)'
                }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-white/15">
                  <Icon size={24} className="text-white" />
                </div>
                <div className="text-3xl font-semibold text-white mb-1">
                  {highlight.number}
                </div>
                {highlight.label && (
                  <div className="text-base font-medium text-white mb-2">
                    {highlight.label}
                  </div>
                )}
                <div className="text-sm text-slate-200 whitespace-pre-line">
                  {highlight.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

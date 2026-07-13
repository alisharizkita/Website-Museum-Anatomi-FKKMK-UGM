import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Target, Users, BookOpen, Award } from 'lucide-react';
import { siteImages } from '../data/siteImages';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header */}
        <section
          className="py-16 sm:py-20 page-intro"
          style={{
            backgroundImage:
              `linear-gradient(rgba(20, 40, 64, 0.72), rgba(30, 58, 95, 0.68)), url('${siteImages.about.header}')`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 page-intro-title">
              Museum Anatomi FKKMK UGM
            </h1>
            <p className="text-lg max-w-3xl page-intro-subtitle">
              Pusat Unggulan Pendidikan dan Penelitian Anatomi di Universitas Gadjah Mada
            </p>
          </div>
        </section>

        {/* Museum Overview - Two Column */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-6">
                  Mengenal Museum Anatomi FKKMK UGM
                </h2>
                <div className="space-y-4 text-base text-neutral-700 leading-relaxed">
                  <p>
                    Museum Anatomi FKKMK UGM resmi dibuka pada 28 Oktober 2024, diresmikan oleh Rektor UGM Prof. dr. Ova Emilia bersama Dekan FKKMK UGM Prof. dr. Yodi Mahendradhata. Revitalisasi ini terwujud atas dukungan Bapak Haryanto Adikoesoemo selaku filantropis di balik transformasi museum. Lebih dari sekadar pembaruan fisik, peresmian ini mencerminkan komitmen FKKMK UGM dalam memajukan ilmu pengetahuan dan memperkuat warisan intelektual di bidang kedokteran.
                  </p>
                  <p>
                    Museum Anatomi hadir untuk mendukung pembelajaran anatomi secara langsung dan kontekstual, bukan dari halaman buku, melainkan melalui spesimen nyata yang memperlihatkan kompleksitas tubuh manusia. Museum ini terbuka bagi mahasiswa, peneliti, maupun masyarakat umum, menjadikannya ruang edukasi yang inklusif dan relevan lintas profesi.
                  </p>
                  <p>
                    Museum ini menyajikan koleksi anatomi manusia secara menyeluruh, mulai dari sistem rangka dan otot hingga organ dalam, serta koleksi embriologi berukuran asli yang memperlihatkan tahapan perkembangan manusia. Pengalaman eksplorasi semakin diperkaya dengan fasilitas 3D Anatomi berbasis digital yang dapat dioperasikan langsung oleh pengunjung, memadukan pendekatan konvensional dengan teknologi modern dalam satu ruang.
                  </p>
                </div>
              </div>
              <div className="relative h-96 lg:h-full rounded-lg overflow-hidden">
                <img
                  src={siteImages.about.overview}
                  alt="Museum interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission - Two Column Reversed */}
        <section className="bg-neutral-50 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="order-2 lg:order-1 relative h-96 lg:h-full rounded-lg overflow-hidden">
                <img
                  src={siteImages.about.mission}
                  alt="Students in learning environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-6">
                  Misi Edukasi
                </h2>
                <div className="space-y-4 text-base text-neutral-700 leading-relaxed mb-8">
                  <p>
                    Museum Anatomi FKKMK UGM hadir untuk menghadirkan pembelajaran anatomi yang menyeluruh melalui pengamatan dan kajian langsung terhadap spesimen yang telah dipreservasi. Kami berkomitmen untuk mendukung pengembangan wawasan ilmiah pengunjung dengan memberikan pengalaman belajar yang nyata — melengkapi pemahaman teoritis dengan observasi langsung yang tidak tergantikan.
                  </p>
                  <p>
Museum ini memfasilitasi pembelajaran berbasis pengalaman, kegiatan riset, dan edukasi publik seputar anatomi manusia. Dengan menjaga standar preservasi spesimen tertinggi, kami memastikan bahwa pengetahuan anatomi dapat diakses secara bertanggung jawab oleh beragam kalangan, dari mahasiswa hingga masyarakat umum.                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Target size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">
                        Keunggulan Edukasi
                      </h3>
                      <p className="text-sm text-neutral-600">
                        Mendukung pembelajaran anatomi melalui kajian spesimen secara langsung dan terstruktur, sebagai pelengkap yang esensial bagi pemahaman ilmu yang bersifat teoritis.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">
                        Dukungan Riset
                      </h3>
                      <p className="text-sm text-neutral-600">
                        Memfasilitasi penelitian anatomi dan kegiatan akademik dengan menyediakan akses ke koleksi spesimen yang terdokumentasi dan terstandarisasi secara ilmiah.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Award size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">
                        Standar Profesional
                      </h3>
                      <p className="text-sm text-neutral-600">
                        Menjaga praktik preservasi spesimen yang etis, bertanggung jawab, dan sesuai dengan standar keilmuan demi keberlanjutan koleksi dan integritas museum.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Target Visitors */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-4">
                Museum Ini Hadir untuk Semua!
              </h2>
              <p className="text-base text-neutral-600 max-w-3xl mx-auto">
                Museum Anatomi FKKMK UGM membuka kesempatan bagi siapa saja yang datang dengan semangat belajar dan keinginan untuk memahami anatomi manusia lebih dalam.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-lg border" style={{ backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary-light)' }}>
                <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center mb-4">
                  <Users size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Mahasiswa Kedokteran
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Mahasiswa program sarjana maupun pascasarjana yang mempelajari anatomi manusia, fisiologi, dan patologi sebagai bagian dari kurikulum akademik mereka.
                </p>
              </div>

              <div className="p-8 rounded-lg border" style={{ backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary-light)' }}>
                <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center mb-4">
                  <BookOpen size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Peneliti & Tenaga Pengajar
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Peneliti akademik, dosen, dan tenaga profesional di bidang kesehatan yang menjalankan riset anatomi atau mengembangkan materi pembelajaran berbasis ilmu kedokteran.
                </p>
              </div>

              <div className="p-8 rounded-lg border" style={{ backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary-light)' }}>
                <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center mb-4">
                  <Users size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  Masyarakat Umum
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Siapa saja yang memiliki ketertarikan terhadap anatomi manusia, edukasi kesehatan, atau pembelajaran sains dapat mengunjungi museum melalui tur terpandu dan program edukatif yang tersedia.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Museum Display Image */}
        <section className="bg-neutral-50 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
              <img
                src={siteImages.about.display}
                alt="Anatomical displays in museum"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-center text-sm text-neutral-600 mt-4">
              Spesimen anatomi yang ditampilkan dilengkapi dengan informasi edukatif dan pelabelan yang mendetail.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

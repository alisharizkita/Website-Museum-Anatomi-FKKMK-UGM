import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Highlights } from '../components/Highlights';
import { Collections } from '../components/Collections';
import { EducationalPrograms } from '../components/EducationalPrograms';
import { Footer } from '../components/Footer';
import { Link } from 'react-router';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Collections />
        <EducationalPrograms />
        <section className="section-navy py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="section-navy-title text-2xl sm:text-3xl font-semibold mb-4">
                Mulai Perjalanan Anda di Museum Anatomi
              </h2>
              <p className="section-navy-text text-base sm:text-lg mb-8 leading-relaxed">
                Bagi pengunjung baru, kami menyediakan panduan kunjungan yang jelas, opsi eksplorasi virtual, dan akses langsung untuk menghubungi staf museum — agar pengalaman pertama Anda bermakna sejak langkah awal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/visit"
                  className="px-6 py-3.5 rounded-md font-medium text-center transition-colors bg-white"
                  style={{ color: 'var(--color-primary-dark)' }}
                >
                  Jadwalkan Kunjunganmu
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-3.5 rounded-md font-medium text-center text-white border border-white/30 hover:bg-white/10 transition-colors"
                >
                  Kontak Museum
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

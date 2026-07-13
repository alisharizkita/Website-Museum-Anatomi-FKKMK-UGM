import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-sm font-semibold text-primary mb-2">404</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-3">
          Halaman tidak ditemukan
        </h1>
        <p className="text-neutral-600 mb-6">
          Halaman yang kamu cari mungkin sudah dipindahkan atau tidak tersedia.
        </p>
        <Link
          to="/"
          className="text-primary hover:text-primary-light font-medium inline-flex items-center gap-2"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </Link>
      </main>
      <Footer />
    </div>
  );
}

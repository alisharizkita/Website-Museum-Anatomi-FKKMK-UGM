import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Link } from 'react-router';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { categories, collections } from '../data/collections';
import { siteImages } from '../data/siteImages';

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Semua Koleksi');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCollections = collections.filter((item) => {
    const matchesCategory = selectedCategory === 'Semua Koleksi' || item.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section
          className="py-16 sm:py-20 page-intro"
          style={{
            backgroundImage:
              `linear-gradient(rgba(20, 40, 64, 0.72), rgba(30, 58, 95, 0.68)), url('${siteImages.collections.header}')`,
            backgroundPosition: 'center 62%',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 page-intro-title">
              Koleksi Museum Anatomi
            </h1>
            <p className="text-lg max-w-3xl page-intro-subtitle">
              Jelajahi koleksi anatomi unggulan Museum Anatomi FKKMK UGM untuk memperkaya pemahaman Anda secara menyeluruh.
            </p>
          </div>
        </section>

        <section className="bg-white py-8 border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
                <input
                  type="text"
                  placeholder="Cari koleksi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors border ${
                      isSelected
                        ? 'text-white'
                        : 'bg-neutral-100 text-neutral-700 border-transparent hover:bg-neutral-200'
                    }`}
                    style={
                      isSelected
                        ? { backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary)' }
                        : undefined
                    }
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-neutral-50 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <p className="text-sm text-neutral-600">
                Menampilkan {filteredCollections.length} {filteredCollections.length === 1 ? 'koleksi' : 'koleksi'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCollections.map((item) => (
                <Link
                  key={item.id}
                  to={`/collections/${item.id}`}
                  className="bg-white rounded-lg overflow-hidden border border-neutral-200 hover:shadow-lg transition-shadow group"
                >
                  <div className="relative h-48 bg-neutral-200 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-medium text-accent mb-2 uppercase tracking-wide">
                      {item.category}
                    </div>
                    <h3 className="text-base font-semibold text-neutral-900 mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="text-xs text-neutral-500">
                      {item.specimenCount}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredCollections.length === 0 && (
              <div className="text-center py-12">
                <p className="text-neutral-600">
                  Koleksi yang kamu cari belum ditemukan.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

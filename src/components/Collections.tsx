import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { collections } from '../data/collections';

const previewCollections = collections.slice(0, 4);

export function Collections() {
  return (
    <section className="py-16 sm:py-20" id="collections" style={{ backgroundColor: 'var(--color-bg-tertiary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-4" style={{ color: 'var(--color-primary-dark)' }}>
            Jelajahi Koleksi Kami
          </h3>
          <p className="text-base text-neutral-600 max-w-3xl">
            Temukan ragam spesimen anatomi yang telah dipreservasi dengan teliti dan dikatalogkan secara sistematis — setiap koleksi adalah jendela pengetahuan yang terbuka lebar untuk keperluan akademik dan riset.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {previewCollections.map((collection) => (
            <Link
              to={`/collections/${collection.id}`}
              key={collection.id}
              className="rounded-lg overflow-hidden border hover:shadow-lg transition-shadow group"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                borderColor: 'var(--color-divider)'
              }}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden" style={{ backgroundColor: 'var(--color-neutral-200)' }}>
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-medium mb-2 uppercase tracking-wide" style={{ color: 'var(--color-accent)' }}>
                  {collection.specimenCount}
                </div>
                <h4 className="text-xl font-semibold text-neutral-900 mb-3">
                  {collection.name}
                </h4>
                <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
                  {collection.description}
                </p>
                <span className="font-medium text-sm flex items-center gap-2 transition-colors" style={{ color: 'var(--color-primary)' }}>
                  Lihat Koleksi
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

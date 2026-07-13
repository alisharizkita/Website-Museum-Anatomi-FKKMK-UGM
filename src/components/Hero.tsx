import { Eye, Video } from 'lucide-react';
import { Link } from 'react-router';
import { siteImages } from '../data/siteImages';

export function Hero() {
  return (
    <section className="relative pt-6 sm:pt-8 md:pt-10" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-0 min-h-[500px] lg:min-h-[600px]">
          {/* Left Content */}
          <div className="flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-12 md:py-16">
            <div className="max-w-xl">
              <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-accent)' }}>
                Pusat Sumber Daya Pendidikan - FKKMK UGM
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-900 mb-6 leading-tight">
                Mendukung Pembelajaran Anatomi Melalui Pengalaman yang Nyata dan Komprehensif
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 mb-8 leading-relaxed">
                Koleksi spesimen anatomi dan sumber daya pembelajaran yang komprehensif, dirancang untuk mendukung pendidikan kedokteran, penelitian ilmiah, dan pemahaman publik terhadap tubuh manusia.


              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/collections" className="text-white px-6 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 font-medium" style={{ backgroundColor: 'var(--color-primary)' }}>
                  <Eye size={20} />
                  Eksplor Museum 
                </Link>
                <Link to="/virtual-tour" className="bg-white px-6 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 font-medium border" style={{ color: 'var(--color-primary)', borderColor: 'var(--color-divider-dark)' }}>
                  <Video size={20} />
                  360° Virtual Tour
                </Link>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-[350px] md:h-auto">
            <img
            src={siteImages.home.hero}
            alt="Anatomical specimens in museum"
            className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 md:hidden" style={{ background: 'linear-gradient(to right, var(--color-bg-secondary), transparent, transparent)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
